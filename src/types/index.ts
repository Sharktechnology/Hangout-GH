export type EditorialCategory = 
  | 'ghana-news'
  | 'africa-news'
  | 'diaspora'
  | 'politics-governance'
  | 'business-economy'
  | 'technology-innovation'
  | 'entertainment'
  | 'music'
  | 'film-tv'
  | 'culture'
  | 'lifestyle'
  | 'tourism'
  | 'travel-tourism'
  | 'sports'
  | 'investigations'
  | 'opinion';

export interface CategoryInfo {
  slug: string;
  name: string;
  description: string;
  color?: string;
  featuredInNav: boolean;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  twitter?: string;
  location: string;
  articlesCount?: number;
}

export interface StoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'gallery';
  mediaCaption?: string;
  pullQuote?: {
    text: string;
    attribution?: string;
  };
  timelineData?: Array<{
    year: string;
    title: string;
    description: string;
  }>;
  dataMetric?: {
    number: string;
    label: string;
    context: string;
  };
}

export interface AdditionalArticleImage {
  url: string;
  alt?: string;
  caption?: string;
  mediaId?: string;
}

export interface MediaLibraryItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  mediaType: 'image' | 'video';
  sizeBytes: number;
  url: string;
  altText?: string;
  caption?: string;
  articleId?: string;
  uploadedAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string;
  category: EditorialCategory;
  categoryName: string;
  author: Author;
  publishedAt: string;
  readTime: string;
  heroImage: string;
  heroCaption?: string;
  imageAlt?: string;
  additionalImages?: AdditionalArticleImage[];
  videoUrl?: string;
  videoDuration?: string;
  publishingStatus?: 'draft' | 'pending_review' | 'scheduled' | 'published';
  scheduledAt?: string;
  mediaLibraryIds?: string[];
  seoMeta?: {
    seoTitle?: string;
    metaDescription?: string;
    focusKeyword?: string;
    secondaryKeywords?: string[];
  };
  sourceAttribution?: string;
  originalSourceUrl?: string;
  originalPublisher?: string;
  newsroomQueueId?: string;
  isBreaking?: boolean;
  isStoryMode?: boolean;
  isFeaturedLead?: boolean;
  isEditorsPick?: boolean;
  isTrending?: boolean;
  isMostRead?: boolean;
  isLongRead?: boolean;
  tags: string[];
  chapters?: StoryChapter[];
  audioNarrationUrl?: string;
  audioDuration?: string;
  relatedArticleIds?: string[];
  viewsCount?: number;
  sponsored?: boolean;
  sponsorName?: string;
}

export interface MediaStorageInfo {
  storageStrategy: 'external_cdn' | 'transcoded_stream' | 'voice_optimized';
  originalSizeMb: number;
  compressedSizeMb: number;
  diskSavedMb: number;
  percentSaved: number;
  codec: string;
  resolutionOrBitrate: string;
  originServerDiskUsed: string;
}

export interface VideoPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  publishedAt: string;
  author: Author;
  views: string;
  transcript?: string;
  isLive?: boolean;
  isFeatured?: boolean;
  tags: string[];
  storageInfo?: MediaStorageInfo;
}

export interface PodcastEpisode {
  id: string;
  slug: string;
  title: string;
  showName: string;
  season?: number;
  episode?: number;
  description: string;
  audioUrl: string;
  duration: string;
  publishedAt: string;
  host: Author;
  artworkUrl: string;
  transcript?: string;
  showNotes?: string;
  tags: string[];
  storageInfo?: MediaStorageInfo;
}

export interface LiveUpdate {
  id: string;
  timestamp: string;
  timeAgo: string;
  title: string;
  body: string;
  author: string;
  tag?: 'Breaking' | 'Official Statement' | 'Analysis' | 'Key Moment' | 'Update';
  imageUrl?: string;
}

export interface LiveBroadcast {
  id: string;
  title: string;
  description: string;
  status: 'live' | 'upcoming' | 'ended';
  scheduledStart: string;
  streamUrl?: string;
  posterUrl: string;
  category: string;
  viewersCount?: string;
  liveUpdates: LiveUpdate[];
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  editions: string[];
  subscribedAt: string;
  consentGiven: boolean;
}

export interface AdPlacement {
  id: string;
  slot: 'header_leaderboard' | 'sidebar_mpu' | 'in_article_native' | 'footer_billboard';
  title: string;
  sponsorName: string;
  imageUrl: string;
  targetUrl: string;
  dimensions: string;
  isActive: boolean;
}

export interface MediaStorageSettings {
  videoOptimizationMode: 'external_stream' | 'auto_transcode' | 'hybrid';
  videoMaxResolution: '720p' | '1080p';
  videoTargetCrf: number;
  autoDeleteOriginalVideo: boolean;
  audioCompressionBitrate: 64 | 96 | 128;
  autoDeleteOriginalWav: boolean;
  autoWebpArtwork: boolean;
  pruneDuplicateThumbnails: boolean;
  purgeTempChunksDaily: boolean;
}

export interface SecuritySettings {
  wafEnabled: boolean;
  strictRateLimiting: boolean;
  disableXmlRpc: boolean;
  blockRestUserEnumeration: boolean;
  honeypotCanaryActive: boolean;
  obfuscateWpVersion: boolean;
  securityHeadersActive: boolean;
  loginMaxAttempts: number;
  lockoutDurationMinutes: number;
}

export interface SiteSettings {
  tagline: string;
  accentColor: string;
  breakingNewsActive: boolean;
  breakingNewsHeadline: string;
  breakingNewsUrl: string;
  breakingNewsTag: string;
  enabledModules: {
    hero: boolean;
    breaking: boolean;
    trending: boolean;
    ghanaToday: boolean;
    watchCarousel: boolean;
    storyModeFeature: boolean;
    africaDiaspora: boolean;
    listenSpotlight: boolean;
    interactiveStories: boolean;
    businessTech: boolean;
    editorsPicks: boolean;
    tourism: boolean;
    storySphere: boolean;
    newsletter: boolean;
    storeMerch?: boolean;
  };
  adsEnabled: boolean;
  mediaStorage?: MediaStorageSettings;
  security?: SecuritySettings;
}

export type ViewType = 
  | 'home'
  | 'article'
  | 'story-mode'
  | 'storysphere-hub'
  | 'storysphere-single'
  | 'breaking-archive'
  | 'category'
  | 'search'
  | 'author'
  | 'topic-hub'
  | 'watch-hub'
  | 'video-single'
  | 'listen-hub'
  | 'podcast-single'
  | 'live-now'
  | 'live-coverage'
  | 'photo-essay'
  | 'newsletter'
  | 'about'
  | 'contact'
  | 'editorial-standards'
  | 'privacy-policy'
  | 'terms-of-use'
  | '404'
  | 'discover'
  | 'wp-exporter'
  | 'store'
  | 'store-jewelry'
  | 'product-single'
  | 'checkout'
  | 'order-confirmation'
  | 'dashboard';

export * from './storySphere';

