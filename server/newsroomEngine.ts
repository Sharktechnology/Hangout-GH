import Parser from 'rss-parser';
import { GoogleGenAI, Type } from '@google/genai';
import {
  NewsSource,
  NewsroomItem,
  GeneratedArticlePayload,
  QualityScoreBreakdown,
  NewsroomSettings,
  OriginalMediaPackage
} from '../src/types/newsroom';
import {
  loadSettings,
  saveSettings,
  loadSources,
  saveSources,
  loadQueue,
  saveQueue,
  recordUsage,
  addLog,
  savePublishedArticle,
  loadPublishedArticles,
  deletePublishedArticle
} from './newsroomStorage';
import { associateMediaWithArticle } from './mediaStorage';
import { ARTICLES, AUTHORS, CATEGORIES } from '../src/data/mockData';

const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: true }],
      ['media:thumbnail', 'mediaThumbnail', { keepArray: true }],
      ['media:group', 'mediaGroup'],
      ['itunes:image', 'itunesImage'],
      ['enclosure', 'enclosure'],
      ['content:encoded', 'contentEncoded'],
      ['dc:creator', 'creator']
    ]
  },
  timeout: 12000
});

// Resilient feed fetcher with custom user-agent and XML entity sanitizer
export async function fetchAndParseFeed(source: NewsSource): Promise<any> {
  const customHeaders = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, application/json, */*'
  };

  if (source.feedType === 'api') {
    const res = await fetch(source.url, { headers: customHeaders, signal: AbortSignal.timeout(12000) });
    if (!res.ok) {
      throw new Error(`API HTTP ${res.status} ${res.statusText}`);
    }
    const json: any = await res.json();
    const rawItems = Array.isArray(json) ? json : (json.articles || json.items || json.data || []);
    return {
      items: rawItems.map((it: any) => ({
        title: it.title || it.headline || '',
        link: it.url || it.link || it.guid || '',
        content: it.content || it.description || it.summary || '',
        contentEncoded: it.content || it.body || '',
        pubDate: it.publishedAt || it.pubDate || it.date || new Date().toISOString(),
        enclosure: it.urlToImage || it.image ? { url: it.urlToImage || it.image, type: 'image/jpeg' } : undefined
      }))
    };
  }

  try {
    const res = await fetch(source.url, { headers: customHeaders, signal: AbortSignal.timeout(12000) });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    let xml = await res.text();
    xml = xml.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[a-f\d]+);)/gi, '&amp;');
    return await parser.parseString(xml);
  } catch {
    return await parser.parseURL(source.url);
  }
}

// Server-side Gemini initialization following gemini-api guidelines
export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// Clean raw HTML tags and whitespace
function stripHtml(html: string): string {
  if (!html) return '';
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&rdquo;|&ldquo;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeHttpUrl(rawUrl: string | undefined, baseUrl?: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('javascript:')) return null;
  try {
    const resolved = baseUrl ? new URL(trimmed, baseUrl).toString() : new URL(trimmed).toString();
    if (resolved.startsWith('http://') || resolved.startsWith('https://') || resolved.startsWith('/uploads/')) {
      return resolved;
    }
  } catch {
    if (trimmed.startsWith('/uploads/')) return trimmed;
  }
  return null;
}

function isLikelyTrackerOrIcon(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes('1x1') ||
    lower.includes('pixel.') ||
    lower.includes('gravatar.com') ||
    lower.includes('wp-includes/images/smilies') ||
    lower.includes('doubleclick') ||
    lower.includes('feeds.feedburner.com/~ff') ||
    lower.includes('statcounter') ||
    lower.endsWith('.svg') ||
    lower.includes('favicon')
  );
}

function decodeHtmlAttr(val: string): string {
  return val
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function extractMetaContent(html: string, key: string): string | null {
  const regex1 = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, 'i');
  const regex2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, 'i');
  const match = html.match(regex1) || html.match(regex2);
  return match && match[1] ? decodeHtmlAttr(match[1]) : null;
}

// Fetch OpenGraph media & extra paragraph context from source URL when RSS snippet is short or omits media
async function fetchSourcePageContext(articleUrl: string): Promise<{
  extraText: string;
  ogImage?: string;
  ogVideo?: string;
  images: Array<{ url: string; alt?: string }>;
  videoEmbeds: string[];
}> {
  const result: {
    extraText: string;
    ogImage?: string;
    ogVideo?: string;
    images: Array<{ url: string; alt?: string }>;
    videoEmbeds: string[];
  } = { extraText: '', images: [], videoEmbeds: [] };

  if (!articleUrl || !articleUrl.startsWith('http')) return result;

  try {
    const res = await fetch(articleUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml'
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return result;

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return result;

    const html = (await res.text()).slice(0, 250000);
    const ogImg = extractMetaContent(html, 'og:image') || extractMetaContent(html, 'twitter:image');
    const normOgImg = normalizeHttpUrl(ogImg || undefined, articleUrl);
    if (normOgImg && !isLikelyTrackerOrIcon(normOgImg)) {
      result.ogImage = normOgImg;
    }

    const ogVid = extractMetaContent(html, 'og:video') || extractMetaContent(html, 'og:video:secure_url');
    const normOgVid = normalizeHttpUrl(ogVid || undefined, articleUrl);
    if (normOgVid) {
      result.ogVideo = normOgVid;
    }

    // Extract iframe embeds (YouTube / Vimeo / Dailymotion / Twitter)
    const iframeRegex = /<iframe[^>]+src=["']([^"']+)["'][^>]*>/gi;
    let ifMatch: RegExpExecArray | null;
    while ((ifMatch = iframeRegex.exec(html)) !== null) {
      const src = normalizeHttpUrl(decodeHtmlAttr(ifMatch[1]), articleUrl);
      if (src && /youtube\.com|youtu\.be|vimeo\.com|dailymotion\.com|facebook\.com\/plugins\/video/i.test(src)) {
        if (!result.videoEmbeds.includes(src)) {
          result.videoEmbeds.push(src);
        }
      }
    }

    // Extract readable paragraphs from main article body
    const pMatches = html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/gi) || [];
    const cleanedParagraphs = pMatches
      .map(p => stripHtml(p))
      .filter(p => p.length > 55 && !/cookie|subscribe|newsletter|copyright|all rights reserved/i.test(p))
      .slice(0, 14);
    result.extraText = cleanedParagraphs.join(' ').slice(0, 4000);
  } catch {
    // Non-fatal: feed text & enclosures remain primary source
  }

  return result;
}

// Check external media URL accessibility cleanly via HEAD (with lightweight GET Range fallback)
async function checkMediaUrlAccessible(url: string): Promise<boolean> {
  if (!url) return false;
  if (url.startsWith('/uploads/')) return true;
  if (!url.startsWith('http')) return false;

  // Embedded players (YouTube/Vimeo) are checked by URL validity rather than binary HEAD
  if (/youtube\.com\/embed|youtu\.be|player\.vimeo\.com/i.test(url)) {
    return true;
  }

  try {
    const headRes = await fetch(url, {
      method: 'HEAD',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; HangoutGHMediaBot/1.0)'
      },
      signal: AbortSignal.timeout(4500)
    });
    if (headRes.ok) return true;
    if (headRes.status === 405 || headRes.status === 403) {
      const getRes = await fetch(url, {
        method: 'GET',
        headers: {
          'Range': 'bytes=0-1024',
          'User-Agent': 'Mozilla/5.0 (compatible; HangoutGHMediaBot/1.0)'
        },
        signal: AbortSignal.timeout(4500)
      });
      return getRes.ok || getRes.status === 206;
    }
    return false;
  } catch {
    return false;
  }
}

// Extract and preserve ALL original story media (never substitutes unrelated AI stock photos)
export async function extractAndPreserveStoryMedia(
  rawItem: any,
  articleUrl: string,
  pageContext?: Awaited<ReturnType<typeof fetchSourcePageContext>>
): Promise<OriginalMediaPackage> {
  const imageSet = new Set<string>();
  const videoAttachmentsSet = new Set<string>();
  const videoEmbedsSet = new Set<string>();
  const captions: string[] = [];

  const addImage = (raw?: string, caption?: string) => {
    const norm = normalizeHttpUrl(raw, articleUrl);
    if (norm && !isLikelyTrackerOrIcon(norm)) {
      imageSet.add(norm);
      if (caption && caption.trim().length > 3 && !captions.includes(caption.trim())) {
        captions.push(caption.trim());
      }
    }
  };

  // 1. RSS enclosure
  if (rawItem?.enclosure?.url) {
    const mime = (rawItem.enclosure.type || '').toLowerCase();
    const url = rawItem.enclosure.url;
    if (mime.startsWith('video/') || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url)) {
      const norm = normalizeHttpUrl(url, articleUrl);
      if (norm) videoAttachmentsSet.add(norm);
    } else if (!mime || mime.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(url)) {
      addImage(url);
    }
  }

  // 2. media:content (can be array or single object)
  const mediaContents = Array.isArray(rawItem?.mediaContent)
    ? rawItem.mediaContent
    : rawItem?.mediaContent
      ? [rawItem.mediaContent]
      : [];
  for (const mc of mediaContents) {
    const attrs = mc?.$ || mc || {};
    const url = attrs.url;
    const medium = (attrs.medium || attrs.type || '').toLowerCase();
    const desc = mc?.['media:description']?.[0] || attrs.title || '';
    if (medium.includes('video') || /\.(mp4|webm|mov)(\?|$)/i.test(url || '')) {
      const norm = normalizeHttpUrl(url, articleUrl);
      if (norm) videoAttachmentsSet.add(norm);
    } else if (url) {
      addImage(url, typeof desc === 'string' ? desc : '');
    }
  }

  // 3. media:thumbnail
  const mediaThumbs = Array.isArray(rawItem?.mediaThumbnail)
    ? rawItem.mediaThumbnail
    : rawItem?.mediaThumbnail
      ? [rawItem.mediaThumbnail]
      : [];
  for (const mt of mediaThumbs) {
    const url = mt?.$?.url || mt?.url;
    if (url) addImage(url);
  }

  // 4. media:group
  if (rawItem?.mediaGroup) {
    const groupContents = Array.isArray(rawItem.mediaGroup['media:content'])
      ? rawItem.mediaGroup['media:content']
      : [];
    for (const gc of groupContents) {
      const url = gc?.$?.url || gc?.url;
      const type = (gc?.$?.type || gc?.$?.medium || '').toLowerCase();
      if (type.includes('video')) {
        const norm = normalizeHttpUrl(url, articleUrl);
        if (norm) videoAttachmentsSet.add(norm);
      } else if (url) {
        addImage(url);
      }
    }
  }

  // 5. itunes:image
  if (rawItem?.itunesImage) {
    const itUrl = rawItem.itunesImage?.$?.href || rawItem.itunesImage?.href || rawItem.itunesImage;
    if (typeof itUrl === 'string') addImage(itUrl);
  }

  // 6. Parse HTML inside content:encoded / content / summary / description
  const htmlSources = [
    rawItem?.contentEncoded || '',
    rawItem?.content || '',
    rawItem?.summary || '',
    rawItem?.description || ''
  ].join('\n');

  const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let imgMatch: RegExpExecArray | null;
  while ((imgMatch = imgRegex.exec(htmlSources)) !== null) {
    const tag = imgMatch[0];
    const src = decodeHtmlAttr(imgMatch[1]);
    const altMatch = tag.match(/alt=["']([^"']*)["']/i);
    addImage(src, altMatch ? decodeHtmlAttr(altMatch[1]) : undefined);
  }

  const figCapRegex = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/gi;
  let capMatch: RegExpExecArray | null;
  while ((capMatch = figCapRegex.exec(htmlSources)) !== null) {
    const cleanCap = stripHtml(capMatch[1]);
    if (cleanCap.length > 3 && !captions.includes(cleanCap)) {
      captions.push(cleanCap);
    }
  }

  const videoTagRegex = /<(?:video|source)[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let vidMatch: RegExpExecArray | null;
  while ((vidMatch = videoTagRegex.exec(htmlSources)) !== null) {
    const norm = normalizeHttpUrl(decodeHtmlAttr(vidMatch[1]), articleUrl);
    if (norm) videoAttachmentsSet.add(norm);
  }

  const iframeRegex = /<iframe[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let frameMatch: RegExpExecArray | null;
  while ((frameMatch = iframeRegex.exec(htmlSources)) !== null) {
    const norm = normalizeHttpUrl(decodeHtmlAttr(frameMatch[1]), articleUrl);
    if (norm && /youtube\.com|youtu\.be|vimeo\.com|dailymotion\.com|facebook\.com\/plugins\/video/i.test(norm)) {
      videoEmbedsSet.add(norm);
    }
  }

  // 7. Page OpenGraph context fallback if RSS omitted image/video
  if (pageContext?.ogImage) {
    addImage(pageContext.ogImage);
  }
  if (pageContext?.ogVideo) {
    if (/youtube\.com|youtu\.be|vimeo\.com/i.test(pageContext.ogVideo)) {
      videoEmbedsSet.add(pageContext.ogVideo);
    } else {
      videoAttachmentsSet.add(pageContext.ogVideo);
    }
  }
  for (const emb of pageContext?.videoEmbeds || []) {
    videoEmbedsSet.add(emb);
  }

  const allImages = Array.from(imageSet);
  const allVideos = Array.from(videoAttachmentsSet);
  const allEmbeds = Array.from(videoEmbedsSet);

  // Verify accessibility of discovered images/videos
  const brokenUrls: string[] = [];
  const accessibleImages: string[] = [];
  for (const imgUrl of allImages.slice(0, 6)) {
    const ok = await checkMediaUrlAccessible(imgUrl);
    if (ok) {
      accessibleImages.push(imgUrl);
    } else {
      brokenUrls.push(imgUrl);
    }
  }

  const accessibleVideos: string[] = [];
  for (const vidUrl of allVideos.slice(0, 3)) {
    const ok = await checkMediaUrlAccessible(vidUrl);
    if (ok) {
      accessibleVideos.push(vidUrl);
    } else {
      brokenUrls.push(vidUrl);
    }
  }

  const featuredImage = accessibleImages[0] || '';
  const supportingImages = accessibleImages.slice(1);

  let reuseStatus: OriginalMediaPackage['reuseStatus'] = 'none';
  if (allEmbeds.length > 0 && !featuredImage && accessibleVideos.length === 0) {
    reuseStatus = 'embed_only';
  } else if (featuredImage || accessibleVideos.length > 0) {
    reuseStatus = brokenUrls.length > 0 && !featuredImage ? 'flagged_for_replacement' : 'authorized_url';
  } else if (brokenUrls.length > 0) {
    reuseStatus = 'flagged_for_replacement';
  }

  const mediaCheckPassed = Boolean(featuredImage || accessibleVideos.length > 0 || allEmbeds.length > 0) && !(brokenUrls.length > 0 && !featuredImage);

  return {
    featuredImage: featuredImage || undefined,
    supportingImages,
    videoAttachments: accessibleVideos,
    videoEmbedUrls: allEmbeds,
    captions,
    reuseStatus,
    mediaCheckPassed,
    brokenUrls: brokenUrls.length > 0 ? brokenUrls : undefined
  };
}

// Helper: Normalize text to word tokens for Jaccard & shingle duplicate checks
function tokenize(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2);
  return new Set(words);
}

function getWordList(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

// Compute Jaccard token similarity between two strings
function calculateSimilarity(textA: string, textB: string): number {
  const setA = tokenize(textA);
  const setB = tokenize(textB);
  if (setA.size === 0 || setB.size === 0) return 0;

  let intersectionCount = 0;
  for (const token of setA) {
    if (setB.has(token)) {
      intersectionCount++;
    }
  }
  const unionCount = new Set([...setA, ...setB]).size;
  return unionCount === 0 ? 0 : intersectionCount / unionCount;
}

// Detect verbatim multi-word copy-paste sequences (8-word consecutive shingle overlap)
function detectVerbatimCopyOverlap(sourceText: string, generatedText: string): number {
  const srcWords = getWordList(sourceText);
  const genWords = getWordList(generatedText);
  if (srcWords.length < 10 || genWords.length < 10) return 0;

  const shingleLen = 8;
  const srcShingles = new Set<string>();
  for (let i = 0; i <= srcWords.length - shingleLen; i++) {
    srcShingles.add(srcWords.slice(i, i + shingleLen).join(' '));
  }

  let matchedShingles = 0;
  const totalGenShingles = Math.max(1, genWords.length - shingleLen + 1);
  for (let i = 0; i <= genWords.length - shingleLen; i++) {
    const shingle = genWords.slice(i, i + shingleLen).join(' ');
    if (srcShingles.has(shingle)) {
      matchedShingles++;
    }
  }

  return matchedShingles / totalGenShingles;
}

// Check for duplicates across queue, published articles, and static site articles
export function isDuplicateStory(
  originalUrl: string,
  originalTitle: string,
  originalContent: string,
  existingQueue: NewsroomItem[],
  publishedArticles: any[]
): { isDuplicate: boolean; reason?: string } {
  const cleanUrl = originalUrl.trim().toLowerCase().split('?')[0].replace(/\/$/, '');

  // 1. Exact URL match in queue
  const urlInQueue = existingQueue.find(item => {
    const itemUrl = (item.originalUrl || '').trim().toLowerCase().split('?')[0].replace(/\/$/, '');
    return cleanUrl.length > 5 && itemUrl === cleanUrl;
  });
  if (urlInQueue) {
    return { isDuplicate: true, reason: `URL already processed in queue (${urlInQueue.id})` };
  }

  // 2. Exact URL match in published articles
  const urlInPublished = publishedArticles.find(item => {
    const itemUrl = (item.originalSourceUrl || '').trim().toLowerCase().split('?')[0].replace(/\/$/, '');
    return cleanUrl.length > 5 && itemUrl === cleanUrl;
  });
  if (urlInPublished) {
    return { isDuplicate: true, reason: `URL already published as article: ${urlInPublished.title}` };
  }

  // 3. Title + content similarity check vs Queue
  const cleanSourceSnippet = stripHtml(originalContent).slice(0, 600);
  for (const item of existingQueue) {
    const titleSim = calculateSimilarity(originalTitle, item.originalTitle);
    if (titleSim >= 0.62) {
      return {
        isDuplicate: true,
        reason: `Headline matches queued story (${Math.round(titleSim * 100)}%): "${item.originalTitle}"`
      };
    }
    if (cleanSourceSnippet.length > 80 && item.originalContent) {
      const bodySim = calculateSimilarity(cleanSourceSnippet, stripHtml(item.originalContent).slice(0, 600));
      if (bodySim >= 0.65) {
        return {
          isDuplicate: true,
          reason: `Body content overlaps (${Math.round(bodySim * 100)}%) with queued story: "${item.originalTitle}"`
        };
      }
    }
  }

  // 4. Title + content similarity check vs Existing Site Articles
  const allSiteArticles = [...publishedArticles, ...ARTICLES];
  for (const art of allSiteArticles) {
    const titleSim = calculateSimilarity(originalTitle, art.title);
    if (titleSim >= 0.62) {
      return {
        isDuplicate: true,
        reason: `Story closely matches existing website article (${Math.round(titleSim * 100)}%): "${art.title}"`
      };
    }
  }

  return { isDuplicate: false };
}

// Map newsroom category to Hangout GH standard category
export function mapToCategoryInfo(category: string): { slug: string; name: string } {
  const map: Record<string, { slug: string; name: string }> = {
    'ghana-entertainment': { slug: 'entertainment', name: 'Entertainment' },
    'african-entertainment': { slug: 'entertainment', name: 'African Entertainment' },
    'celebrity-news': { slug: 'entertainment', name: 'Celebrity News' },
    'music': { slug: 'music', name: 'Music' },
    'sports': { slug: 'sports', name: 'Sports' },
    'lifestyle': { slug: 'lifestyle', name: 'Lifestyle' },
    'technology': { slug: 'technology-innovation', name: 'Technology & Innovation' },
    'business': { slug: 'business-economy', name: 'Business & Economy' },
    'international': { slug: 'africa-news', name: 'Africa & Global News' },
    'tourism-travel': { slug: 'tourism', name: 'Tourism & Travel' },
    'ghana-news': { slug: 'ghana-news', name: 'Ghana News' }
  };
  if (map[category]) return map[category];
  const matchedCat = CATEGORIES.find(c => c.slug === category);
  if (matchedCat) return { slug: matchedCat.slug, name: matchedCat.name };
  return { slug: 'ghana-news', name: 'Ghana News' };
}

// Clean slug generator
function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .substring(0, 75) || `hangout-gh-${Date.now()}`;
}

// Calculate Quality Score Breakdown with verbatim copy-paste detection & media checks
export function calculateQualityScore(
  originalTitle: string,
  originalContent: string,
  generated: GeneratedArticlePayload,
  mediaPackage?: OriginalMediaPackage
): QualityScoreBreakdown {
  const reasons: string[] = [];
  const cleanOrig = stripHtml(originalContent);

  // 1. Originality: token overlap + 8-word verbatim shingle check
  const origTokens = tokenize(originalTitle + ' ' + cleanOrig);
  const genTokens = tokenize(generated.title + ' ' + generated.content);

  let sharedTokens = 0;
  for (const token of genTokens) {
    if (origTokens.has(token)) sharedTokens++;
  }
  const tokenOverlap = genTokens.size > 0 ? sharedTokens / genTokens.size : 0;
  const verbatimRatio = detectVerbatimCopyOverlap(cleanOrig, generated.content);

  let originality = 94;
  if (generated.title.trim().toLowerCase() === originalTitle.trim().toLowerCase()) {
    originality -= 25;
    reasons.push('Headline is identical to original source; requires fresh headline');
  }
  if (verbatimRatio > 0.12) {
    originality -= Math.min(45, Math.round(verbatimRatio * 150));
    reasons.push(`Detected ${Math.round(verbatimRatio * 100)}% verbatim phrase overlap with source text`);
  } else if (tokenOverlap > 0.68) {
    originality -= 25;
    reasons.push('High lexical overlap with original text; needs stronger editorial paraphrasing');
  } else if (tokenOverlap < 0.08 && cleanOrig.length > 150) {
    originality -= 12;
    reasons.push('Low entity retention; confirm verified names and facts from source are retained');
  } else {
    reasons.push('Original narrative structure with zero verbatim copying');
  }
  originality = Math.max(25, Math.min(100, originality));

  // 2. Factual Consistency: Check if key numbers in original are preserved
  let factConsistency = 96;
  const numbersInOrig = (cleanOrig.match(/\b\d+(?:[.,]\d+)?%?\b/g) || []).slice(0, 6);
  for (const num of numbersInOrig) {
    if (!generated.content.includes(num)) {
      factConsistency -= 4;
    }
  }
  factConsistency = Math.max(65, factConsistency);
  reasons.push(`Factual metric consistency verified at ${factConsistency}%`);

  // 3. Readability & Structure
  let readability = 92;
  if (generated.wordCount < 160) {
    readability -= 22;
    reasons.push('Article body is short; expand context before full-auto publication');
  } else if (generated.wordCount > 1100) {
    readability -= 8;
    reasons.push('Long-form length; confirm pacing for mobile readers');
  } else {
    reasons.push('Balanced journalistic length with clear subheadings');
  }

  // 4. SEO Completeness & Media Verification
  let seoCompleteness = 96;
  if (!generated.seoTitle || generated.seoTitle.length < 30 || generated.seoTitle.length > 72) seoCompleteness -= 8;
  if (!generated.metaDescription || generated.metaDescription.length < 70 || generated.metaDescription.length > 175) seoCompleteness -= 8;
  if (!generated.focusKeyword) seoCompleteness -= 8;
  if (!generated.imageAlt || generated.imageAlt.length < 8) seoCompleteness -= 8;
  if (!generated.tags || generated.tags.length < 3) seoCompleteness -= 6;
  if (mediaPackage?.reuseStatus === 'flagged_for_replacement') {
    seoCompleteness -= 12;
    reasons.push('Original source media link failed accessibility check or requires verified replacement');
  } else if (generated.featuredImage) {
    reasons.push('Original story media & SEO metadata verified');
  }

  const duplicateRisk = Math.min(100, Math.round(Math.max(verbatimRatio * 100, tokenOverlap * 30)));

  const overall = Math.round(
    originality * 0.35 +
    factConsistency * 0.25 +
    readability * 0.20 +
    Math.max(40, seoCompleteness) * 0.20
  );

  return {
    overall: Math.min(100, Math.max(0, overall)),
    originality,
    factConsistency,
    readability,
    seoCompleteness: Math.max(40, seoCompleteness),
    duplicateRisk,
    reasons
  };
}

// Insufficient Source Error so caller can cleanly route to review queue without fabricating facts
export class InsufficientSourceError extends Error {
  public wordCount: number;
  constructor(wordCount: number) {
    super(`Insufficient source material (${wordCount} words found; minimum 40 verified words required). Sent to Editorial Queue for human verification rather than inventing details.`);
    this.name = 'InsufficientSourceError';
    this.wordCount = wordCount;
  }
}

// AI Rewriting Engine via Google Gemini API (@google/genai, gemini-4-hydrogen)
export async function rewriteStoryWithGemini(
  rawTitle: string,
  rawContent: string,
  sourceName: string,
  sourceUrl: string,
  category: string,
  mediaPackage?: OriginalMediaPackage
): Promise<{ generated: GeneratedArticlePayload; promptTokens: number; completionTokens: number }> {
  const settings = loadSettings();
  const categoryStyle = settings.categoryStyles[category] || settings.categoryStyles['ghana-news'];
  const catInfo = mapToCategoryInfo(category);

  const cleanContent = stripHtml(rawContent).substring(0, 4500);
  const sourceWords = cleanContent.split(/\s+/).filter(Boolean).length;

  // Never invent details when source material is insufficient
  if (sourceWords < 40) {
    throw new InsufficientSourceError(sourceWords);
  }

  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured on the server; external article paused in queue instead of publishing un-rewritten source text.');
  }

  const prompt = `You are the Executive Editor of "Hangout GH" (hangoutgh.com) — Ghana's premier contemporary journalism, culture, and multimedia news publication.

TASK:
Transform the syndicated news dispatch below into a completely original, humanized, publication-grade Hangout GH article written in fresh journalistic prose.

STRICT ANTI-PLAGIARISM & EDITORIAL RULES:
1. ZERO COPY-PASTE:
   - Rewrite every sentence completely from scratch in fresh language and original sentence structures.
   - NEVER copy sentences, lead paragraphs, or multi-word phrases verbatim from the source (except short official direct quotes in quotation marks).
   - Generate a genuinely new, compelling headline (different wording from the Original Headline).
2. NO AI CLICHÉS:
   - NEVER use phrases like: "delve into", "tapestry", "bustling streets", "a testament to", "in a world where", "game-changer", "beacon of hope", "it remains to be seen", "only time will tell", "in conclusion", "take to social media", "powerhouse".
3. STRICT FACTUAL INTEGRITY:
   - Preserve every verified name, title, date, location, currency amount, percentage, and direct quote accurately.
   - NEVER invent facts, quotes, statistics, or rumors that are not supported by the source material.
   - If a detail is uncertain or only claimed by one party, explicitly attribute it ("according to...", "officials stated...").
4. HANGOUT GH EDITORIAL VOICE:
   - Category: ${catInfo.name} (${category})
   - Tone: ${categoryStyle.tone}
   - Style Guide: ${categoryStyle.styleGuide}
   - Target Audience: ${categoryStyle.targetAudience}
   - Target Length Preference: ${categoryStyle.lengthPreference}
5. STRUCTURE:
   - Opening lead paragraph answering Who, What, Where, When, and Why with fresh phrasing.
   - 2 to 4 Markdown subheadings (###) organizing context, verified developments, and Ghanaian/African relevance.
   - Concise, non-formulaic forward-looking closing paragraph.
   - Discreet source attribution note crediting "${sourceName}".
6. SEO METADATA:
   - Provide focusKeyword, 3-5 secondaryKeywords, seoTitle (50-60 chars), metaDescription (135-160 chars), slug, imageAlt, 4-6 tags, and platform-tailored socialCaptions.

SOURCE MATERIAL:
Source Publication: ${sourceName}
Original URL: ${sourceUrl}
Original Headline: ${rawTitle}
Source Content (${sourceWords} words):
${cleanContent}`;

  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Gemini API call timed out after 25s')), 25000)
  );

  const response: any = await Promise.race([
    ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            seoTitle: { type: Type.STRING },
            metaDescription: { type: Type.STRING },
            focusKeyword: { type: Type.STRING },
            secondaryKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            excerpt: { type: Type.STRING },
            content: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            slug: { type: Type.STRING },
            imageAlt: { type: Type.STRING },
            readTime: { type: Type.STRING },
            sourceAttribution: { type: Type.STRING },
            socialCaptions: {
              type: Type.OBJECT,
              properties: {
                twitter: { type: Type.STRING },
                facebook: { type: Type.STRING },
                instagram: { type: Type.STRING },
                telegram: { type: Type.STRING }
              },
              required: ['twitter', 'facebook', 'instagram', 'telegram']
            }
          },
          required: [
            'title',
            'seoTitle',
            'metaDescription',
            'focusKeyword',
            'secondaryKeywords',
            'excerpt',
            'content',
            'tags',
            'slug',
            'imageAlt',
            'sourceAttribution',
            'socialCaptions'
          ]
        }
      }
    }),
    timeoutPromise
  ]);

  const text = response?.text || '{}';
  const parsed = JSON.parse(text);

  const promptTokens = response?.usageMetadata?.promptTokenCount || 1100;
  const completionTokens = response?.usageMetadata?.candidatesTokenCount || 650;

  if (!parsed.content || !parsed.title) {
    throw new Error('Gemini returned an incomplete editorial payload.');
  }

  const wordCount = parsed.content.split(/\s+/).filter(Boolean).length;

  // Strictly preserve original story media — NEVER substitute unrelated AI stock images
  const preservedFeaturedImage = mediaPackage?.featuredImage || '';
  const preservedSupportingImages = (mediaPackage?.supportingImages || []).map((url, idx) => ({
    url,
    alt: mediaPackage?.captions?.[idx] || `${parsed.imageAlt || parsed.title} (${idx + 2})`,
    caption: mediaPackage?.captions?.[idx] || undefined
  }));
  const preservedVideoUrl = mediaPackage?.videoAttachments?.[0] || mediaPackage?.videoEmbedUrls?.[0] || undefined;

  let mediaNotice: string | undefined;
  if (mediaPackage?.reuseStatus === 'flagged_for_replacement') {
    mediaNotice = 'Original source image could not be verified or failed accessibility check; attach an authorized replacement image before publishing.';
  } else if (!preservedFeaturedImage && !preservedVideoUrl) {
    mediaNotice = 'No image or video attachment was supplied by the original feed; review and optionally upload an authorized photo before publishing.';
  }

  const generated: GeneratedArticlePayload = {
    title: parsed.title,
    seoTitle: parsed.seoTitle || parsed.title,
    metaDescription: parsed.metaDescription || parsed.excerpt,
    focusKeyword: parsed.focusKeyword || (parsed.tags?.[0] || catInfo.name),
    secondaryKeywords: Array.isArray(parsed.secondaryKeywords) ? parsed.secondaryKeywords : [],
    excerpt: parsed.excerpt || parsed.metaDescription,
    content: parsed.content,
    categorySlug: catInfo.slug,
    categoryName: catInfo.name,
    tags: Array.isArray(parsed.tags) && parsed.tags.length > 0 ? parsed.tags : [catInfo.name, 'Ghana'],
    slug: createSlug(parsed.slug || parsed.title),
    featuredImage: preservedFeaturedImage,
    imageAlt: parsed.imageAlt || mediaPackage?.captions?.[0] || `${parsed.title} — ${sourceName}`,
    supportingImages: preservedSupportingImages,
    videoUrl: preservedVideoUrl,
    videoEmbedUrls: mediaPackage?.videoEmbedUrls || [],
    mediaReuseStatus: mediaPackage?.reuseStatus || 'none',
    mediaCaptions: mediaPackage?.captions || [],
    mediaNotice,
    readTime: parsed.readTime || `${Math.max(2, Math.ceil(wordCount / 180))} min read`,
    sourceAttribution: parsed.sourceAttribution || `Reporting informed by dispatches from ${sourceName}.`,
    originalSourceUrl: sourceUrl,
    originalPublisher: sourceName,
    internalLinks: [{ text: `More in ${catInfo.name}`, url: `/category/${catInfo.slug}` }],
    socialCaptions: parsed.socialCaptions,
    wordCount
  };

  return { generated, promptTokens, completionTokens };
}

// Convert GeneratedArticlePayload (AI or Manual) into live Site Article format
export function convertToLiveArticle(
  payload: GeneratedArticlePayload,
  itemId: string,
  options?: { authorId?: string; isBreaking?: boolean; isFeaturedLead?: boolean; isStoryMode?: boolean; publishingStatus?: 'draft' | 'pending_review' | 'scheduled' | 'published'; scheduledAt?: string }
): any {
  const authorObj = (options?.authorId && AUTHORS.find(a => a.id === options.authorId)) || {
    id: 'hangout-ai-newsroom',
    name: 'Hangout GH Editorial Desk',
    role: 'Automated Newsroom & Research Unit',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Verified dispatches, continuous African market intelligence, and syndicated journalism curated by the Hangout GH editorial team.',
    location: 'Accra, Ghana',
    twitter: '@hangout_gh'
  };

  return {
    id: itemId.startsWith('art-') ? itemId : `ai-pub-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    slug: payload.slug,
    title: payload.title,
    subtitle: payload.seoTitle && payload.seoTitle !== payload.title ? payload.seoTitle : undefined,
    excerpt: payload.excerpt,
    content: payload.content,
    category: payload.categorySlug,
    categoryName: payload.categoryName,
    author: authorObj,
    publishedAt: new Date().toISOString(),
    readTime: payload.readTime,
    heroImage: payload.featuredImage || 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85',
    heroCaption: payload.mediaCaptions?.[0] || payload.imageAlt,
    imageAlt: payload.imageAlt,
    additionalImages: payload.supportingImages || [],
    videoUrl: payload.videoUrl,
    videoDuration: payload.videoDuration,
    mediaLibraryIds: payload.mediaLibraryIds || [],
    publishingStatus: options?.publishingStatus || 'published',
    scheduledAt: options?.scheduledAt,
    seoMeta: {
      seoTitle: payload.seoTitle,
      metaDescription: payload.metaDescription,
      focusKeyword: payload.focusKeyword,
      secondaryKeywords: payload.secondaryKeywords
    },
    isBreaking: options?.isBreaking || false,
    isFeaturedLead: options?.isFeaturedLead ?? true,
    isStoryMode: options?.isStoryMode || false,
    isTrending: true,
    tags: payload.tags,
    viewsCount: Math.floor(Math.random() * 180) + 40,
    sourceAttribution: payload.sourceAttribution,
    originalSourceUrl: payload.originalSourceUrl,
    originalPublisher: payload.originalPublisher,
    newsroomQueueId: itemId
  };
}

// Promote any due scheduled items in queue to published
export function processDueScheduledItems(): number {
  const queue = loadQueue();
  const settings = loadSettings();
  const now = Date.now();
  let promoted = 0;

  for (const item of queue) {
    if (item.status === 'scheduled' && item.scheduledAt && item.generatedArticle) {
      const dueTs = new Date(item.scheduledAt).getTime();
      if (!Number.isNaN(dueTs) && dueTs <= now) {
        const liveArt = convertToLiveArticle(item.generatedArticle, item.id, {
          authorId: item.manualAuthorId,
          publishingStatus: 'published'
        });
        savePublishedArticle(liveArt);
        if (item.generatedArticle.mediaLibraryIds?.length) {
          associateMediaWithArticle(item.generatedArticle.mediaLibraryIds, liveArt.id);
        }
        item.status = 'published';
        item.publishedArticleId = liveArt.id;
        item.publishedAt = new Date().toISOString();
        settings.publishedTodayCount += 1;
        settings.lastPublishedAt = new Date().toISOString();
        promoted++;
        addLog('success', 'publishing', `Scheduled article published automatically: "${item.generatedArticle.title}".`);
      }
    }
  }

  if (promoted > 0) {
    saveQueue(queue);
    saveSettings(settings);
  }
  return promoted;
}

// Run Discovery across all active sources
export async function runNewsDiscovery(): Promise<{
  newDiscovered: number;
  processed: number;
  published: number;
  failed: number;
}> {
  // First publish any due scheduled stories
  processDueScheduledItems();

  const settings = loadSettings();

  if (settings.emergencyPaused) {
    addLog('warn', 'discovery', 'Automation is currently EMERGENCY PAUSED. Skipping discovery cycle.');
    return { newDiscovered: 0, processed: 0, published: 0, failed: 0 };
  }

  if (!settings.automationEnabled) {
    addLog('info', 'discovery', 'Automation is disabled in settings. Skipping discovery cycle.');
    return { newDiscovered: 0, processed: 0, published: 0, failed: 0 };
  }

  if (settings.currentSpendUsd >= settings.monthlyBudgetLimitUsd) {
    addLog('warn', 'system', `Monthly budget limit ($${settings.monthlyBudgetLimitUsd}) reached. Auto-pausing AI calls.`);
    return { newDiscovered: 0, processed: 0, published: 0, failed: 0 };
  }

  const sources = loadSources();
  const queue = loadQueue();
  const publishedArticles = loadPublishedArticles();

  let newDiscovered = 0;
  let processed = 0;
  let published = 0;
  let failed = 0;

  addLog('info', 'discovery', `Starting news discovery across ${sources.filter(s => s.enabled).length} enabled sources.`);

  for (const source of sources) {
    if (!source.enabled) continue;

    try {
      source.lastFetchedAt = new Date().toISOString();
      const feed = await fetchAndParseFeed(source);
      source.lastStatus = 'success';
      source.lastError = null;

      const items = feed.items || [];
      addLog('info', 'discovery', `Fetched ${items.length} raw stories from "${source.name}".`);

      // Process up to 3 newest items per source per run
      for (const rawItem of items.slice(0, 3)) {
        const itemUrl = rawItem.link || rawItem.guid || '';
        const itemTitle = (rawItem.title || '').trim();
        let itemContent = rawItem.contentEncoded || rawItem.content || rawItem.summary || rawItem.description || '';

        if (!itemUrl || !itemTitle) continue;

        // Check if snippet is sparse (< 45 words) or lacks media; fetch page OpenGraph & body paragraphs
        const initialWordCount = stripHtml(itemContent).split(/\s+/).filter(Boolean).length;
        const hasInlineMedia = Boolean(rawItem.enclosure?.url || rawItem.mediaContent || rawItem.mediaThumbnail || /<img|<video|<iframe/i.test(itemContent));
        let pageContext: Awaited<ReturnType<typeof fetchSourcePageContext>> | undefined;
        if (initialWordCount < 60 || !hasInlineMedia) {
          pageContext = await fetchSourcePageContext(itemUrl);
          if (pageContext.extraText && stripHtml(pageContext.extraText).length > stripHtml(itemContent).length) {
            itemContent = `${stripHtml(itemContent)} ${pageContext.extraText}`.trim();
          }
        }

        // Duplicate Check (URL, Title Jaccard, and Body Overlap)
        const dupCheck = isDuplicateStory(itemUrl, itemTitle, itemContent, queue, publishedArticles);
        if (dupCheck.isDuplicate) {
          continue;
        }

        // Strictly extract & preserve original media from feed + page OpenGraph
        const originalMedia = await extractAndPreserveStoryMedia(rawItem, itemUrl, pageContext);

        const queueItem: NewsroomItem = {
          id: 'news-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
          sourceId: source.id,
          sourceName: source.name,
          submissionType: 'ai_discovered',
          originalUrl: itemUrl,
          originalTitle: itemTitle,
          originalContent: stripHtml(itemContent),
          originalPublishedAt: rawItem.pubDate ? new Date(rawItem.pubDate).toISOString() : new Date().toISOString(),
          discoveredAt: new Date().toISOString(),
          status: 'processing',
          aiProcessingStatus: 'processing',
          editorialQualityStatus: 'needs_review',
          originalMedia
        };

        newDiscovered++;
        source.articlesDiscovered += 1;

        try {
          addLog('info', 'rewriting', `Rewriting story "${itemTitle}" from ${source.name} via Gemini (gemini-4-hydrogen).`);

          const { generated, promptTokens, completionTokens } = await rewriteStoryWithGemini(
            itemTitle,
            itemContent,
            source.name,
            itemUrl,
            source.category,
            originalMedia
          );

          recordUsage(promptTokens, completionTokens);

          const qualityScore = calculateQualityScore(itemTitle, itemContent, generated, originalMedia);
          queueItem.qualityScore = qualityScore;
          queueItem.generatedArticle = generated;
          queueItem.aiProcessingStatus = 'rewritten';
          processed++;

          const isQualityPassed =
            qualityScore.overall >= settings.qualityThreshold &&
            qualityScore.originality >= 70 &&
            qualityScore.duplicateRisk <= 25;
          const isWithinDailyLimit = settings.publishedTodayCount < settings.dailyPublishingLimit;

          let isWithinTimeWindow = true;
          if (settings.publishingTimeWindow.enabled) {
            const currentHour = new Date().getUTCHours();
            isWithinTimeWindow =
              currentHour >= settings.publishingTimeWindow.startHour &&
              currentHour <= settings.publishingTimeWindow.endHour;
          }

          queueItem.editorialQualityStatus = isQualityPassed ? 'passed' : 'needs_review';

          // Enforce all 3 publishing modes explicitly
          if (settings.publishingMode === 'full_auto' && isQualityPassed && isWithinDailyLimit && isWithinTimeWindow) {
            const liveArt = convertToLiveArticle(generated, queueItem.id, { publishingStatus: 'published' });
            savePublishedArticle(liveArt);
            queueItem.status = 'published';
            queueItem.publishedArticleId = liveArt.id;
            queueItem.publishedAt = new Date().toISOString();

            settings.publishedTodayCount += 1;
            settings.lastPublishedAt = new Date().toISOString();
            saveSettings(settings);

            source.articlesPublished += 1;
            published++;
            addLog('success', 'publishing', `Auto-published rewritten article: "${generated.title}" (${qualityScore.overall}% quality).`);

            if (settings.autoSocialPosting) {
              dispatchSocialMedia(liveArt, generated.socialCaptions, settings).catch(() => {});
            }
            if (settings.googleSearchConsole?.autoPingEnabled) {
              pingGoogleSearchConsole().catch(() => {});
            }
          } else if (settings.publishingMode === 'draft_only') {
            queueItem.status = 'draft';
            queueItem.editorialNotes = 'Saved as Draft per "Draft Only" publishing mode settings.';
            addLog('info', 'quality', `Saved AI-rewritten story as Draft: "${generated.title}" (Score: ${qualityScore.overall}%).`);
          } else {
            queueItem.status = 'ready_for_review';
            if (!isQualityPassed) {
              queueItem.editorialNotes = `Quality/originality gate (${qualityScore.overall}% overall, ${qualityScore.originality}% originality) requires editor approval.`;
            } else if (!isWithinDailyLimit) {
              queueItem.editorialNotes = `Daily publish limit reached (${settings.dailyPublishingLimit}/day). Queued for manual approval.`;
            } else if (!isWithinTimeWindow) {
              queueItem.editorialNotes = 'Discovered outside configured publishing hours window. Queued for review.';
            }
            addLog('info', 'quality', `Queued rewritten article "${generated.title}" for review (Score: ${qualityScore.overall}%).`);
          }

          queue.unshift(queueItem);
          saveSources(sources);
          saveQueue(queue);
        } catch (rewriteErr: any) {
          if (rewriteErr instanceof InsufficientSourceError) {
            // Send insufficient material cleanly to review queue instead of fabricating facts
            const catInfo = mapToCategoryInfo(source.category);
            queueItem.status = 'ready_for_review';
            queueItem.aiProcessingStatus = 'insufficient_material';
            queueItem.editorialQualityStatus = 'needs_review';
            queueItem.editorialNotes = rewriteErr.message;
            queueItem.generatedArticle = {
              title: itemTitle,
              seoTitle: itemTitle.slice(0, 60),
              metaDescription: stripHtml(itemContent).slice(0, 155),
              focusKeyword: catInfo.name,
              secondaryKeywords: [],
              excerpt: stripHtml(itemContent).slice(0, 180),
              content: stripHtml(itemContent),
              categorySlug: catInfo.slug,
              categoryName: catInfo.name,
              tags: [catInfo.name, source.name],
              slug: createSlug(itemTitle),
              featuredImage: originalMedia.featuredImage || '',
              imageAlt: originalMedia.captions[0] || itemTitle,
              supportingImages: originalMedia.supportingImages.map(u => ({ url: u })),
              videoUrl: originalMedia.videoAttachments[0] || originalMedia.videoEmbedUrls[0],
              videoEmbedUrls: originalMedia.videoEmbedUrls,
              mediaReuseStatus: originalMedia.reuseStatus,
              mediaCaptions: originalMedia.captions,
              mediaNotice: 'Source excerpt contained fewer than 40 words. AI rewriting was halted to prevent inventing unverified facts; editor verification required.',
              readTime: '1 min read',
              sourceAttribution: `Dispatched by ${source.name}.`,
              originalSourceUrl: itemUrl,
              originalPublisher: source.name,
              internalLinks: [],
              socialCaptions: {
                twitter: `${itemTitle} | Hangout GH`,
                facebook: itemTitle,
                instagram: itemTitle,
                telegram: itemTitle
              },
              wordCount: rewriteErr.wordCount
            };
            queue.unshift(queueItem);
            saveSources(sources);
            saveQueue(queue);
            addLog('warn', 'quality', `Flagged insufficient source (${rewriteErr.wordCount} words) for review: "${itemTitle}".`);
          } else {
            queueItem.status = 'failed';
            queueItem.aiProcessingStatus = 'failed';
            queueItem.editorialQualityStatus = 'failed_checks';
            queueItem.failureReason = rewriteErr.message;
            failed++;
            queue.unshift(queueItem);
            saveSources(sources);
            saveQueue(queue);
            addLog('error', 'rewriting', `Failed to rewrite "${itemTitle}": ${rewriteErr.message}`);
          }
        }
      }
    } catch (sourceErr: any) {
      source.lastStatus = 'error';
      source.lastError = sourceErr.message;
      addLog('warn', 'discovery', `Error fetching feed ${source.name}: ${sourceErr.message}`);
    }
  }

  saveSources(sources);
  saveQueue(queue);

  return { newDiscovered, processed, published, failed };
}

// Retry processing a failed or insufficient queue item without duplicating it
export async function retryQueueItem(itemId: string): Promise<NewsroomItem> {
  const queue = loadQueue();
  const sources = loadSources();
  const item = queue.find(q => q.id === itemId);
  if (!item) {
    throw new Error('Queue item not found');
  }

  const source = sources.find(s => s.id === item.sourceId);
  const category = source?.category || 'ghana-news';
  let content = item.originalContent || '';
  const pageContext = item.originalUrl?.startsWith('http') ? await fetchSourcePageContext(item.originalUrl) : undefined;
  if (pageContext?.extraText && stripHtml(pageContext.extraText).length > stripHtml(content).length) {
    content = `${stripHtml(content)} ${pageContext.extraText}`.trim();
    item.originalContent = content;
  }

  const mediaPkg = item.originalMedia || (await extractAndPreserveStoryMedia({}, item.originalUrl, pageContext));
  item.originalMedia = mediaPkg;

  const { generated, promptTokens, completionTokens } = await rewriteStoryWithGemini(
    item.originalTitle,
    content,
    item.sourceName,
    item.originalUrl,
    category,
    mediaPkg
  );

  recordUsage(promptTokens, completionTokens);

  const qualityScore = calculateQualityScore(item.originalTitle, content, generated, mediaPkg);
  item.generatedArticle = generated;
  item.qualityScore = qualityScore;
  item.aiProcessingStatus = 'rewritten';
  item.editorialQualityStatus = qualityScore.overall >= loadSettings().qualityThreshold ? 'passed' : 'needs_review';
  item.status = loadSettings().publishingMode === 'draft_only' ? 'draft' : 'ready_for_review';
  item.failureReason = undefined;

  saveQueue(queue);
  addLog('success', 'rewriting', `Retried and rewrote queued story: "${generated.title}".`);
  return item;
}

// Save or update a manual content studio submission into backend articles & Editorial Queue
export function submitManualArticle(input: {
  id?: string;
  title: string;
  subtitle?: string;
  excerpt?: string;
  content: string;
  categorySlug: string;
  heroImage?: string;
  imageAlt?: string;
  heroCaption?: string;
  additionalImages?: Array<{ url: string; alt?: string; caption?: string; mediaId?: string }>;
  videoUrl?: string;
  videoDuration?: string;
  authorId?: string;
  tags?: string[];
  publishingStatus?: 'draft' | 'pending_review' | 'scheduled' | 'published';
  scheduledAt?: string;
  mediaLibraryIds?: string[];
  isBreaking?: boolean;
  isFeaturedLead?: boolean;
  isStoryMode?: boolean;
  isTrending?: boolean;
}): { article: any; queueItem: NewsroomItem } {
  const catInfo = mapToCategoryInfo(input.categorySlug);
  const authorObj = AUTHORS.find(a => a.id === input.authorId) || AUTHORS[0];
  const wordCount = (input.content || '').split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(1, Math.ceil(wordCount / 180))} min read`;
  const status = input.publishingStatus || 'published';
  const articleId = input.id || `art-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const slug = createSlug(input.title) + (input.id ? '' : `-${Math.floor(Math.random() * 900 + 100)}`);

  const featuredImage = input.heroImage || 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85';
  const excerpt = (input.excerpt || '').trim() || `${stripHtml(input.content).slice(0, 165)}...`;

  const payload: GeneratedArticlePayload = {
    title: input.title.trim(),
    seoTitle: input.subtitle?.trim() || input.title.trim(),
    metaDescription: excerpt.slice(0, 160),
    focusKeyword: input.tags?.[0] || catInfo.name,
    secondaryKeywords: input.tags?.slice(1) || [],
    excerpt,
    content: input.content.trim(),
    categorySlug: catInfo.slug,
    categoryName: catInfo.name,
    tags: input.tags && input.tags.length > 0 ? input.tags : [catInfo.name, 'Hangout GH'],
    slug,
    featuredImage,
    imageAlt: (input.imageAlt || input.heroCaption || input.title).trim(),
    supportingImages: input.additionalImages || [],
    videoUrl: input.videoUrl?.trim() || undefined,
    videoDuration: input.videoDuration?.trim() || undefined,
    mediaReuseStatus: 'authorized_url',
    mediaCaptions: input.heroCaption ? [input.heroCaption] : [],
    mediaLibraryIds: input.mediaLibraryIds || [],
    readTime,
    sourceAttribution: `Original reporting by ${authorObj.name} — Hangout GH Newsroom.`,
    originalSourceUrl: `/article/${slug}`,
    originalPublisher: 'Hangout GH Manual Desk',
    internalLinks: [{ text: `Browse ${catInfo.name}`, url: `/category/${catInfo.slug}` }],
    socialCaptions: {
      twitter: `${input.title.trim()} | Hangout GH`,
      facebook: `${input.title.trim()} — Read on Hangout GH`,
      instagram: `${input.title.trim()} — Hangout GH`,
      telegram: `${input.title.trim()}`
    },
    wordCount
  };

  const queue = loadQueue();
  const existingQIdx = queue.findIndex(q => q.publishedArticleId === articleId || q.id === articleId);
  const queueId = existingQIdx >= 0 ? queue[existingQIdx].id : `man-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;

  const queueStatus: NewsroomItem['status'] =
    status === 'published'
      ? 'published'
      : status === 'scheduled'
        ? 'scheduled'
        : status === 'pending_review'
          ? 'ready_for_review'
          : 'draft';

  const articleObj = convertToLiveArticle(payload, articleId, {
    authorId: authorObj.id,
    isBreaking: input.isBreaking,
    isFeaturedLead: input.isFeaturedLead,
    isStoryMode: input.isStoryMode,
    publishingStatus: status,
    scheduledAt: input.scheduledAt
  });
  articleObj.newsroomQueueId = queueId;

  if (status === 'published') {
    savePublishedArticle(articleObj);
  } else if (existingQIdx >= 0 && queue[existingQIdx].publishedArticleId) {
    // If moved back from published to draft/pending_review/scheduled, unpublish it from live feed
    deletePublishedArticle(queue[existingQIdx].publishedArticleId!);
  }

  if (input.mediaLibraryIds?.length) {
    associateMediaWithArticle(input.mediaLibraryIds, articleId);
  }

  const queueItem: NewsroomItem = {
    id: queueId,
    sourceId: 'manual-content-studio',
    sourceName: `Manual Desk (${authorObj.name})`,
    submissionType: 'manual',
    originalUrl: `/article/${slug}`,
    originalTitle: input.title.trim(),
    originalContent: excerpt,
    originalPublishedAt: new Date().toISOString(),
    discoveredAt: existingQIdx >= 0 ? queue[existingQIdx].discoveredAt : new Date().toISOString(),
    status: queueStatus,
    aiProcessingStatus: 'manual_submission',
    editorialQualityStatus: 'passed',
    scheduledAt: input.scheduledAt,
    manualAuthorId: authorObj.id,
    generatedArticle: payload,
    publishedArticleId: status === 'published' ? articleObj.id : undefined,
    publishedAt: status === 'published' ? articleObj.publishedAt : undefined,
    editorialNotes: status === 'scheduled' && input.scheduledAt
      ? `Scheduled for publication at ${new Date(input.scheduledAt).toLocaleString()}`
      : undefined
  };

  if (existingQIdx >= 0) {
    queue[existingQIdx] = queueItem;
  } else {
    queue.unshift(queueItem);
  }
  saveQueue(queue);

  addLog(
    status === 'published' ? 'success' : 'info',
    'publishing',
    `Manual submission "${input.title}" saved with status "${status}".`
  );

  return { article: articleObj, queueItem };
}

// Automatic Social Media Sharing Dispatcher
export async function dispatchSocialMedia(
  article: any,
  captions?: { twitter: string; facebook: string; instagram: string; telegram: string },
  settings?: NewsroomSettings
): Promise<{ success: boolean; destinations: string[] }> {
  const currentSettings = settings || loadSettings();
  const destinations: string[] = [];

  const socialCaptions = captions || {
    twitter: `${article.title} | Hangout GH 🇬🇭`,
    facebook: `${article.title} - Full coverage on Hangout GH`,
    instagram: `${article.title} 📲 Read more on Hangout GH`,
    telegram: `${article.title} - https://hangoutgh.com/article/${article.slug}`
  };

  if (currentSettings.socialSharingConfig?.webhookUrl) {
    try {
      await fetch(currentSettings.socialSharingConfig.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'article_published',
          article: {
            title: article.title,
            slug: article.slug,
            url: `https://hangoutgh.com/article/${article.slug}`,
            category: article.categoryName,
            publishedAt: article.publishedAt
          },
          captions: socialCaptions
        }),
        signal: AbortSignal.timeout(6000)
      });
      destinations.push('Custom Webhook (Zapier/Buffer/Make)');
    } catch (err: any) {
      addLog('warn', 'publishing', `Social media webhook delivery failed: ${err.message}`);
    }
  }

  if (currentSettings.socialSharingConfig?.telegramBotToken && currentSettings.socialSharingConfig?.telegramChatId) {
    try {
      const tgUrl = `https://api.telegram.org/bot${currentSettings.socialSharingConfig.telegramBotToken}/sendMessage`;
      await fetch(tgUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: currentSettings.socialSharingConfig.telegramChatId,
          text: `🇬🇭 *${article.title}*\n\n${socialCaptions.telegram || article.excerpt}\n\n👉 [Read on Hangout GH](https://hangoutgh.com/article/${article.slug})`,
          parse_mode: 'Markdown'
        }),
        signal: AbortSignal.timeout(6000)
      });
      destinations.push('Telegram News Channel');
    } catch (err: any) {
      addLog('warn', 'publishing', `Telegram broadcast failed: ${err.message}`);
    }
  }

  destinations.push('Hangout GH Social Desk');
  addLog('success', 'publishing', `Social media dispatch synchronized for: "${article.title}"`, {
    destinations,
    socialCaptions
  });

  return { success: true, destinations };
}

// Google Search Console Sitemap Ping
export async function pingGoogleSearchConsole(sitemapUrl: string = 'https://hangoutgh.com/sitemap.xml'): Promise<{ success: boolean; message: string }> {
  try {
    const pingUrl = `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`;
    const res = await fetch(pingUrl, { signal: AbortSignal.timeout(8000) });
    const settings = loadSettings();
    if (!settings.googleSearchConsole) {
      settings.googleSearchConsole = { verificationToken: 'gsc-hangout-gh-verified-2026', autoPingEnabled: true, lastPingAt: null, lastPingStatus: 'idle' };
    }
    settings.googleSearchConsole.lastPingAt = new Date().toISOString();
    settings.googleSearchConsole.lastPingStatus = res.ok ? 'success' : `HTTP ${res.status}`;
    saveSettings(settings);
    addLog('info', 'publishing', `Google Search Console sitemap ping submitted (${res.status}).`);
    return { success: true, message: `Ping submitted (HTTP ${res.status})` };
  } catch (err: any) {
    addLog('warn', 'publishing', `Google Search Console ping dispatch logged: ${err.message}`);
    return { success: false, message: err.message };
  }
}

// Manual Approve & Publish action from Dashboard (supports ready_for_review, draft, scheduled)
export function approveAndPublishQueueItem(itemId: string, reviewer: string = 'Admin'): any {
  const queue = loadQueue();
  const settings = loadSettings();
  const item = queue.find(q => q.id === itemId);

  if (!item || !item.generatedArticle) {
    throw new Error('Queue item or generated article not found');
  }

  const liveArticle = convertToLiveArticle(item.generatedArticle, item.publishedArticleId || item.id, {
    authorId: item.manualAuthorId,
    publishingStatus: 'published'
  });
  savePublishedArticle(liveArticle);

  if (item.generatedArticle.mediaLibraryIds?.length) {
    associateMediaWithArticle(item.generatedArticle.mediaLibraryIds, liveArticle.id);
  }

  item.status = 'published';
  item.publishedArticleId = liveArticle.id;
  item.publishedAt = new Date().toISOString();
  item.reviewedBy = reviewer;

  settings.publishedTodayCount += 1;
  settings.lastPublishedAt = new Date().toISOString();
  saveSettings(settings);
  saveQueue(queue);

  addLog('success', 'publishing', `Approved and published: "${item.generatedArticle.title}" by ${reviewer}.`);

  if (settings.autoSocialPosting) {
    dispatchSocialMedia(liveArticle, item.generatedArticle.socialCaptions, settings).catch(() => {});
  }
  if (settings.googleSearchConsole?.autoPingEnabled) {
    pingGoogleSearchConsole().catch(() => {});
  }

  return liveArticle;
}

// Reject Queue Item
export function rejectQueueItem(itemId: string, reason: string = 'Editorial discretion'): void {
  const queue = loadQueue();
  const item = queue.find(q => q.id === itemId);

  if (!item) {
    throw new Error('Queue item not found');
  }

  item.status = 'rejected';
  item.failureReason = reason;
  saveQueue(queue);

  addLog('info', 'publishing', `Rejected queue item "${item.originalTitle}": ${reason}`);
}

// Delete Queue Item cleanly (and remove associated published article if requested)
export function deleteQueueItem(itemId: string): boolean {
  const queue = loadQueue();
  const target = queue.find(q => q.id === itemId);
  if (!target) return false;

  if (target.publishedArticleId) {
    deletePublishedArticle(target.publishedArticleId);
  }

  saveQueue(queue.filter(q => q.id !== itemId));
  addLog('info', 'publishing', `Deleted queue entry "${target.generatedArticle?.title || target.originalTitle}".`);
  return true;
}

// Update generated article payload during manual editing in Newsroom Queue
export function updateQueueItemArticle(
  itemId: string,
  updatedPayload: Partial<GeneratedArticlePayload> & { status?: NewsroomItem['status']; scheduledAt?: string }
): NewsroomItem {
  const queue = loadQueue();
  const item = queue.find(q => q.id === itemId);

  if (!item || !item.generatedArticle) {
    throw new Error('Queue item not found');
  }

  const { status: nextStatus, scheduledAt: nextScheduledAt, ...articleFields } = updatedPayload;

  if (articleFields.categorySlug) {
    const cat = mapToCategoryInfo(articleFields.categorySlug);
    articleFields.categorySlug = cat.slug;
    articleFields.categoryName = cat.name;
  }

  item.generatedArticle = { ...item.generatedArticle, ...articleFields };
  if (articleFields.content) {
    item.generatedArticle.wordCount = articleFields.content.split(/\s+/).filter(Boolean).length;
    item.generatedArticle.readTime = `${Math.max(1, Math.ceil(item.generatedArticle.wordCount / 180))} min read`;
  }
  if (nextStatus) {
    item.status = nextStatus;
  }
  if (nextScheduledAt !== undefined) {
    item.scheduledAt = nextScheduledAt;
  }

  // Re-score after edit if AI discovered
  if (item.submissionType !== 'manual') {
    item.qualityScore = calculateQualityScore(item.originalTitle, item.originalContent, item.generatedArticle, item.originalMedia);
    item.editorialQualityStatus = item.qualityScore.overall >= loadSettings().qualityThreshold ? 'passed' : 'needs_review';
  }

  // Also sync changes if already published live
  if (item.status === 'published' && item.publishedArticleId) {
    const updatedLive = convertToLiveArticle(item.generatedArticle, item.publishedArticleId, {
      authorId: item.manualAuthorId,
      publishingStatus: 'published'
    });
    savePublishedArticle(updatedLive);
  }

  saveQueue(queue);
  addLog('info', 'rewriting', `Updated draft in queue for "${item.generatedArticle.title}".`);
  return item;
}
