/**
 * Hangout GH — WordPress Standard Content Management & Smart Auto-Categorization Engine
 * Manages live articles, custom category routing, media attachments, and automated publishing.
 */

import { Article, CategoryInfo, Author, MediaLibraryItem } from '../types';
import { ARTICLES, CATEGORIES, AUTHORS } from '../data/mockData';

const ARTICLES_STORAGE_KEY = 'hangout_gh_live_articles_v2';

export interface CategoryAnalysisResult {
  categorySlug: string;
  categoryName: string;
  confidence: number;
  matchedKeywords: string[];
  suggestedTags: string[];
  suggestedSlug: string;
  suggestedHeroImage: string;
  suggestedExcerpt: string;
  wordCount: number;
  estimatedReadTime: string;
}

// Curated high-res editorial image bank per category for automatic fallback
const CATEGORY_EDITORIAL_IMAGES: Record<string, string> = {
  'ghana-news': 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85',
  'africa-news': 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1600&q=85',
  'diaspora': 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85',
  'business-economy': 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=85',
  'technology-innovation': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=85',
  'entertainment': 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=85',
  'music': 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=85',
  'tourism': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
  'culture': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&q=85',
  'investigations': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
  'sports': 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=85'
};

// Rich Category Taxonomy Keyword Dictionary
const TAXONOMY_RULES: Record<string, { weight: number; keywords: string[] }> = {
  'sports': {
    weight: 1.3,
    keywords: [
      'black stars', 'football', 'soccer', 'premier league', 'afcon', 'fifa', 'world cup',
      'kudus', 'mohammed kudus', 'partey', 'thomas partey', 'jordan ayew', 'otto addo',
      'inaki williams', 'asante kotoko', 'hearts of oak', 'caf', 'champions league',
      'goal', 'penalty', 'referee', 'stadium', 'bukom', 'boxing', 'athletics', 'gfa',
      'match', 'qualifier', 'transfer', 'arsenal', 'west ham', 'coach', 'tactics'
    ]
  },
  'music': {
    weight: 1.25,
    keywords: [
      'music', 'afrobeats', 'highlife', 'asakaa', 'amapiano', 'drill', 'album', 'single',
      'ep', 'stream', 'spotify', 'apple music', 'boomplay', 'grammy', 'stonebwoy',
      'shatta wale', 'sarkodie', 'black sherif', 'king promise', 'burna boy', 'wizkid',
      'davido', 'rema', 'soundtrack', 'record label', 'concert', 'afrochella', 'afrofuture',
      'lyrics', 'producer', 'dj', 'verse', 'vocals', 'billboard'
    ]
  },
  'business-economy': {
    weight: 1.2,
    keywords: [
      'cedi', 'bank of ghana', 'bog', 'inflation', 'gdp', 'afcfta', 'trade', 'economy',
      'economic', 'finance', 'fintech', 'revenue', 'gra', 'customs', 'tax', 'imf', 'world bank',
      'stock exchange', 'gse', 'treasury bills', 'interest rate', 'dollar', 'forex', 'ghs',
      'cocoa', 'cocobod', 'gold', 'mining', 'oil', 'petroleum', 'tor', 'export', 'import',
      'investor', 'capital', 'bonds', 'debt', 'banking', 'commercial bank'
    ]
  },
  'technology-innovation': {
    weight: 1.25,
    keywords: [
      'technology', 'tech', 'ai', 'artificial intelligence', 'startup', 'software',
      'coding', 'developer', 'algorithm', 'machine learning', 'app', 'mobile app',
      'cloud', 'telecom', 'mtn', 'telecel', 'at ghana', 'fiber', 'data center', 'incubator',
      'y combinator', 'venture capital', 'vc funding', 'seed round', 'fintech app',
      'mobile money api', 'cybersecurity', 'broadband', 'satellites'
    ]
  },
  'tourism': {
    weight: 1.2,
    keywords: [
      'tourism', 'travel', 'tourist', 'tourists', 'kakum', 'canopy walkway', 'cape coast castle',
      'elmina castle', 'mole national park', 'wli waterfalls', 'boti falls', 'lake bosomtwe',
      'busua beach', 'shai hills', 'safari', 'waterfall', 'resort', 'hotel', 'hospitality',
      'ghana tourism authority', 'gta', 'destination', 'heritage tour', 'vacation', 'eco-tourism'
    ]
  },
  'diaspora': {
    weight: 1.2,
    keywords: [
      'diaspora', 'diasporan', 'returnee', 'returnees', 'beyond the return', 'year of return',
      'dual citizenship', 'black diaspora', 'african diaspora', 'london', 'atlanta', 'new york',
      'washington', 'toronto', 'birmingham', 'caribbean', 'jamaica', 'repatriation',
      'ancestry', 'heritage trip', 'african american', 'black briton', 'expatriate'
    ]
  },
  'entertainment': {
    weight: 1.15,
    keywords: [
      'entertainment', 'movie', 'film', 'cinema', 'nollywood', 'ghallywood', 'actress', 'actor',
      'red carpet', 'premiere', 'awards', 'amvca', 'comedy', 'comedian', 'skit', 'celebrity',
      'celebrities', 'influencer', 'viral video', 'tiktok', 'reality tv', 'showbiz'
    ]
  },
  'investigations': {
    weight: 1.3,
    keywords: [
      'investigation', 'investigative', 'probe', 'expose', 'corruption', 'fraud', 'scandal',
      'leaked', 'secret recording', 'whistleblower', 'audit', 'forensic', 'embezzlement',
      'special prosecutor', 'osp', 'anas aremeyaw', 'tiger eye', 'undercover', 'bribery'
    ]
  },
  'culture': {
    weight: 1.15,
    keywords: [
      'culture', 'kente', 'adinkra', 'art', 'arts', 'contemporary art', 'gallery', 'museum',
      'sculpture', 'chieftaincy', 'chief', 'king', 'otumfuo', 'durbar', 'homowo', 'hogbetsotso',
      'aboakyer', 'chale wote', 'folklore', 'heritage', 'tradition', 'indigenous', 'customary'
    ]
  },
  'africa-news': {
    weight: 1.15,
    keywords: [
      'ecowas', 'african union', 'au', 'sahel', 'west africa', 'continental', 'nigeria',
      'senegal', 'cote d\'ivoire', 'ivory coast', 'kenya', 'rwanda', 'south africa',
      'addis ababa', 'continental trade', 'cross-border', 'peacekeeping', 'drc', 'somalia'
    ]
  },
  'ghana-news': {
    weight: 1.0,
    keywords: [
      'ghana', 'accra', 'kumasi', 'tamale', 'takoradi', 'parliament', 'government',
      'presidency', 'jubilee house', 'president', 'vice president', 'bawumia', 'mahama',
      'npp', 'ndc', 'electoral commission', 'election', 'elections', 'minister', 'ministry',
      'supreme court', 'chief justice', 'attorney general', 'police', 'inspector general',
      'bill', 'constitution', 'civic', 'assembly', 'mayor'
    ]
  }
};

/**
 * Retrieve all live articles (merges initial mock data with newly created/edited items)
 */
export function getLiveArticles(): Article[] {
  try {
    const raw = localStorage.getItem(ARTICLES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to read articles from localStorage', e);
  }
  return ARTICLES;
}

/**
 * Persist articles list
 */
export function saveArticles(articles: Article[]): void {
  try {
    localStorage.setItem(ARTICLES_STORAGE_KEY, JSON.stringify(articles));
    window.dispatchEvent(new CustomEvent('hangout_articles_updated', { detail: articles }));
  } catch (e) {
    console.error('Failed to save articles to localStorage', e);
  }
}

/**
 * Intelligent NLP & Taxonomy Analyzer
 * Evaluates title and content against the newsroom category rules
 */
export function autoAnalyzeAndCategorize(title: string, content: string = ''): CategoryAnalysisResult {
  const combinedText = `${title} ${content}`.toLowerCase();
  const words = combinedText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const readMinutes = Math.max(1, Math.round(wordCount / 180));
  const estimatedReadTime = `${readMinutes} min read`;

  let bestCategorySlug = 'ghana-news';
  let highestScore = 0;
  let bestMatchedKeywords: string[] = [];

  for (const [catSlug, rule] of Object.entries(TAXONOMY_RULES)) {
    let score = 0;
    const matched: string[] = [];

    for (const kw of rule.keywords) {
      if (combinedText.includes(kw)) {
        score += kw.includes(' ') ? 4 : 2;
        if (!matched.includes(kw)) matched.push(kw);
      }
    }

    const weightedScore = score * rule.weight;
    if (weightedScore > highestScore) {
      highestScore = weightedScore;
      bestCategorySlug = catSlug;
      bestMatchedKeywords = matched;
    }
  }

  // Calculate confidence percentage (normalized between 75% and 99%)
  const confidence = Math.min(99, Math.max(78, Math.round(75 + Math.min(24, highestScore * 2.5))));

  // Find Category info
  const catInfo = CATEGORIES.find(c => c.slug === bestCategorySlug) || CATEGORIES[0];

  // Generate SEO slug
  const suggestedSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 75);

  // Suggested excerpt
  const cleanSnippet = content
    ? content.replace(/[#*`_]/g, '').slice(0, 160).trim() + '...'
    : `${title}. Full breaking coverage and analysis from Hangout GH correspondents.`;

  // Fallback Hero Image
  const suggestedHeroImage = CATEGORY_EDITORIAL_IMAGES[bestCategorySlug] || CATEGORY_EDITORIAL_IMAGES['ghana-news'];

  // Suggested tags
  const suggestedTags = [
    catInfo.name,
    ...bestMatchedKeywords.slice(0, 4).map(k => k.charAt(0).toUpperCase() + k.slice(1))
  ];
  if (suggestedTags.length < 3) {
    suggestedTags.push('Ghana', 'Hangout GH Exclusive');
  }

  return {
    categorySlug: bestCategorySlug,
    categoryName: catInfo.name,
    confidence,
    matchedKeywords: bestMatchedKeywords,
    suggestedTags,
    suggestedSlug,
    suggestedHeroImage,
    suggestedExcerpt: cleanSnippet,
    wordCount,
    estimatedReadTime
  };
}

/**
 * Publish a new article directly into the live site (localStorage + backend sync)
 */
export function publishArticle(data: {
  title: string;
  content: string;
  categorySlug: string;
  subtitle?: string;
  excerpt?: string;
  heroImage?: string;
  imageAlt?: string;
  heroCaption?: string;
  additionalImages?: Array<{ url: string; alt?: string; caption?: string; mediaId?: string }>;
  videoUrl?: string;
  videoDuration?: string;
  audioNarrationUrl?: string;
  tags?: string[];
  publishingStatus?: 'draft' | 'pending_review' | 'scheduled' | 'published';
  scheduledAt?: string;
  mediaLibraryIds?: string[];
  isBreaking?: boolean;
  isStoryMode?: boolean;
  isFeaturedLead?: boolean;
  isTrending?: boolean;
  isEditorsPick?: boolean;
  authorId?: string;
}): Article {
  const currentArticles = getLiveArticles();
  const author = AUTHORS.find(a => a.id === data.authorId) || AUTHORS[0];
  const catInfo = CATEGORIES.find(c => c.slug === data.categorySlug) || CATEGORIES[0];

  const wordCount = data.content.split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(1, Math.round(wordCount / 180))} min read`;

  const slug = data.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 75) + '-' + Math.floor(Math.random() * 900 + 100);

  const heroImage = data.heroImage || CATEGORY_EDITORIAL_IMAGES[data.categorySlug] || CATEGORY_EDITORIAL_IMAGES['ghana-news'];
  const status = data.publishingStatus || 'published';

  const newArticle: Article = {
    id: `art-${Date.now()}`,
    slug,
    title: data.title,
    subtitle: data.subtitle || '',
    excerpt: data.excerpt || data.content.slice(0, 160) + '...',
    content: data.content,
    category: data.categorySlug as any,
    categoryName: catInfo.name,
    author,
    publishedAt: new Date().toISOString(),
    readTime,
    heroImage,
    imageAlt: data.imageAlt || data.heroCaption || data.title,
    heroCaption: data.heroCaption || `${data.title}. Hangout GH Newsroom.`,
    additionalImages: data.additionalImages || [],
    videoUrl: data.videoUrl || undefined,
    videoDuration: data.videoDuration || undefined,
    publishingStatus: status,
    scheduledAt: data.scheduledAt,
    mediaLibraryIds: data.mediaLibraryIds || [],
    isBreaking: data.isBreaking || false,
    isStoryMode: data.isStoryMode || false,
    isFeaturedLead: data.isFeaturedLead || false,
    isTrending: true,
    tags: data.tags && data.tags.length > 0 ? data.tags : [catInfo.name, 'Hangout GH'],
    audioNarrationUrl: data.audioNarrationUrl || '',
    audioDuration: '5:12',
    viewsCount: 142
  };

  if (status === 'published') {
    let updatedArticles = [...currentArticles];
    if (data.isFeaturedLead) {
      updatedArticles = updatedArticles.map(a => ({ ...a, isFeaturedLead: false }));
    }
    updatedArticles = [newArticle, ...updatedArticles];
    saveArticles(updatedArticles);
  }
  return newArticle;
}

/**
 * Submit or update a manual article on the backend server (persists to published_articles.json + Editorial Queue + Media Library)
 */
export async function submitManualArticleToServer(data: {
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
  tags?: string[];
  publishingStatus?: 'draft' | 'pending_review' | 'scheduled' | 'published';
  scheduledAt?: string;
  mediaLibraryIds?: string[];
  isBreaking?: boolean;
  isFeaturedLead?: boolean;
  isStoryMode?: boolean;
  isTrending?: boolean;
  authorId?: string;
}): Promise<{ success: boolean; article?: Article; queueItem?: any; error?: string }> {
  try {
    const endpoint = data.id ? `/api/articles/manual/${encodeURIComponent(data.id)}` : '/api/articles/manual';
    const method = data.id ? 'PUT' : 'POST';
    const res = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      return { success: false, error: json.error || 'Failed to save article on server.' };
    }

    // Sync localStorage & live React listeners when published
    if ((data.publishingStatus || 'published') === 'published' && json.article) {
      const current = getLiveArticles().filter(a => a.id !== json.article.id && a.slug !== json.article.slug);
      saveArticles([json.article, ...current]);
    } else if (data.id) {
      // Remove from live front-end list if moved back to draft/pending_review/scheduled
      const current = getLiveArticles().filter(a => a.id !== data.id);
      saveArticles(current);
    }

    return { success: true, article: json.article, queueItem: json.queueItem };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Network error while saving article.' };
  }
}

/**
 * Delete an article (localStorage + backend server)
 */
export function deleteArticle(articleId: string): Article[] {
  const currentArticles = getLiveArticles();
  const filtered = currentArticles.filter(a => a.id !== articleId);
  saveArticles(filtered);
  fetch(`/api/articles/${encodeURIComponent(articleId)}`, { method: 'DELETE' }).catch(() => {});
  return filtered;
}

/**
 * Update an existing article (Live Front-End and Back-End Editing)
 */
export function updateArticle(articleId: string, updates: Partial<Article>): Article | null {
  const currentArticles = getLiveArticles();
  let updatedItem: Article | null = null;

  const updatedArticles = currentArticles.map(a => {
    if (a.id === articleId || a.slug === articleId) {
      let categoryName = a.categoryName;
      if (updates.category) {
        const cat = CATEGORIES.find(c => c.slug === updates.category);
        if (cat) categoryName = cat.name;
      }

      updatedItem = {
        ...a,
        ...updates,
        categoryName,
        id: a.id
      };
      return updatedItem;
    }
    return a;
  });

  if (updatedItem) {
    saveArticles(updatedArticles);
  }
  return updatedItem;
}

// ------------------------------------------------------------------
// WORDPRESS MEDIA LIBRARY REAL UPLOAD & MANAGEMENT HELPERS
// ------------------------------------------------------------------

export const ALLOWED_IMAGE_ACCEPT = 'image/jpeg,image/jpg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif';
export const ALLOWED_VIDEO_ACCEPT = 'video/mp4,video/webm,video/quicktime,video/ogg,.mp4,.webm,.mov,.m4v,.ogg';

export async function fetchMediaLibrary(): Promise<MediaLibraryItem[]> {
  try {
    const res = await fetch('/api/media');
    if (res.ok) {
      const json = await res.json();
      return Array.isArray(json.items) ? json.items : [];
    }
  } catch (err) {
    console.error('Failed to fetch media library:', err);
  }
  return [];
}

export function uploadMediaFiles(
  files: File[],
  options?: {
    altText?: string;
    caption?: string;
    articleId?: string;
    onProgress?: (percent: number) => void;
  }
): Promise<{ success: boolean; items: MediaLibraryItem[]; error?: string }> {
  return new Promise((resolve) => {
    if (!files || files.length === 0) {
      resolve({ success: false, items: [], error: 'No files selected.' });
      return;
    }

    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file);
    }
    if (options?.altText) formData.append('altText', options.altText);
    if (options?.caption) formData.append('caption', options.caption);
    if (options?.articleId) formData.append('articleId', options.articleId);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/media/upload');

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && options?.onProgress) {
        const pct = Math.min(99, Math.round((event.loaded / event.total) * 100));
        options.onProgress(pct);
      }
    };

    xhr.onload = () => {
      try {
        const parsed = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && parsed.success) {
          options?.onProgress?.(100);
          resolve({ success: true, items: parsed.items || (parsed.item ? [parsed.item] : []) });
        } else {
          resolve({ success: false, items: [], error: parsed.error || `Upload rejected (HTTP ${xhr.status})` });
        }
      } catch {
        resolve({ success: false, items: [], error: 'Unexpected server response during media upload.' });
      }
    };

    xhr.onerror = () => {
      resolve({ success: false, items: [], error: 'Network connection error while uploading file.' });
    };

    xhr.send(formData);
  });
}

export async function deleteMediaLibraryItem(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/media/${encodeURIComponent(id)}`, { method: 'DELETE' });
    return res.ok;
  } catch {
    return false;
  }
}

