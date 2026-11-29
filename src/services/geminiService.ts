import { Article, VideoPost, PodcastEpisode } from '../types';
import { ARTICLES, VIDEOS, PODCASTS } from '../data/mockData';

export interface DiscoveryResult {
  query: string;
  articles: Article[];
  videos: VideoPost[];
  podcasts: PodcastEpisode[];
  curatedPath?: {
    pathTitle: string;
    pathDescription: string;
    steps: Array<{
      stepNumber: number;
      title: string;
      itemType: 'article' | 'video' | 'podcast';
      id: string;
      reason: string;
    }>;
  };
  aiSynthesizedTheme?: string;
  source: 'semantic-local' | 'gemini-augmented';
}

export async function searchContent(query: string, filterType: 'all' | 'articles' | 'videos' | 'podcasts' = 'all'): Promise<DiscoveryResult> {
  const q = query.trim().toLowerCase();
  
  // Local semantic & editorial scoring
  const scoredArticles = ARTICLES.map(art => {
    let score = 0;
    if (art.title.toLowerCase().includes(q)) score += 10;
    if (art.excerpt.toLowerCase().includes(q)) score += 6;
    if (art.categoryName.toLowerCase().includes(q)) score += 5;
    if (art.content.toLowerCase().includes(q)) score += 3;
    art.tags.forEach(t => {
      if (t.toLowerCase().includes(q)) score += 8;
    });
    return { item: art, score };
  }).filter(res => q === '' || res.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(res => res.item);

  const scoredVideos = VIDEOS.map(vid => {
    let score = 0;
    if (vid.title.toLowerCase().includes(q)) score += 10;
    if (vid.description.toLowerCase().includes(q)) score += 6;
    if (vid.category.toLowerCase().includes(q)) score += 5;
    vid.tags.forEach(t => {
      if (t.toLowerCase().includes(q)) score += 8;
    });
    return { item: vid, score };
  }).filter(res => q === '' || res.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(res => res.item);

  const scoredPodcasts = PODCASTS.map(pod => {
    let score = 0;
    if (pod.title.toLowerCase().includes(q)) score += 10;
    if (pod.description.toLowerCase().includes(q)) score += 6;
    if (pod.showName.toLowerCase().includes(q)) score += 5;
    pod.tags.forEach(t => {
      if (t.toLowerCase().includes(q)) score += 8;
    });
    return { item: pod, score };
  }).filter(res => q === '' || res.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(res => res.item);

  // Check if we can enhance via server-side Gemini API adapter
  let aiPath = undefined;
  let aiTheme = undefined;
  let source: 'semantic-local' | 'gemini-augmented' = 'semantic-local';

  if (q.length > 2) {
    try {
      const response = await fetch('/api/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q })
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.curatedPath) {
          aiPath = data.curatedPath;
          aiTheme = data.aiSynthesizedTheme;
          source = 'gemini-augmented';
        }
      }
    } catch {
      // Fallback seamlessly to local path synthesis
    }
  }

  // If server-side wasn't triggered or failed, provide curated editorial reading path
  if (!aiPath && (scoredArticles.length > 0 || scoredVideos.length > 0)) {
    aiPath = {
      pathTitle: `Curated Reading Path: ${query ? `Exploring "${query}"` : 'African Cultural & Tech Renaissance'}`,
      pathDescription: 'Recommended sequential narrative to understand foundational context, policy impact, and cultural resonance.',
      steps: [
        {
          stepNumber: 1,
          title: scoredArticles[0]?.title || 'Beyond the Return in Accra',
          itemType: 'article',
          id: scoredArticles[0]?.slug || 'accra-cultural-capital-story-mode',
          reason: 'Provides essential historical and diaspora background.'
        },
        {
          stepNumber: 2,
          title: scoredVideos[0]?.title || 'Inside Accra Sound Labs',
          itemType: 'video',
          id: scoredVideos[0]?.slug || 'inside-accra-sound-labs',
          reason: 'Visual & auditory documentation of the creative process.'
        },
        {
          stepNumber: 3,
          title: scoredPodcasts[0]?.title || 'The Hangout Daily Brief',
          itemType: 'podcast',
          id: scoredPodcasts[0]?.slug || 'the-hangout-brief-ep-42',
          reason: 'Daily analytical synthesis from our senior correspondents.'
        }
      ]
    };
  }

  return {
    query,
    articles: filterType === 'podcasts' || filterType === 'videos' ? [] : scoredArticles,
    videos: filterType === 'articles' || filterType === 'podcasts' ? [] : scoredVideos,
    podcasts: filterType === 'articles' || filterType === 'videos' ? [] : scoredPodcasts,
    curatedPath: aiPath,
    aiSynthesizedTheme: aiTheme,
    source
  };
}
