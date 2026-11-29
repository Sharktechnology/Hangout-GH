export type NewsroomCategory = 
  | 'ghana-entertainment'
  | 'african-entertainment'
  | 'celebrity-news'
  | 'music'
  | 'sports'
  | 'lifestyle'
  | 'technology'
  | 'business'
  | 'international'
  | 'tourism-travel'
  | 'ghana-news';

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  feedType: 'rss' | 'atom' | 'api';
  category: string;
  categoryLabel: string;
  fetchIntervalMinutes: number;
  enabled: boolean;
  lastFetchedAt: string | null;
  lastStatus: 'success' | 'error' | 'idle';
  lastError: string | null;
  articlesDiscovered: number;
  articlesPublished: number;
  reliabilityScore: number;
}

export interface QualityScoreBreakdown {
  overall: number; // 0 - 100
  originality: number; // 0 - 100
  factConsistency: number; // 0 - 100
  readability: number; // 0 - 100
  seoCompleteness: number; // 0 - 100
  duplicateRisk: number; // 0 - 100 (lower is better, e.g. 5%)
  reasons: string[];
}

export interface OriginalMediaPackage {
  featuredImage?: string;
  supportingImages: string[];
  videoAttachments: string[];
  videoEmbedUrls: string[];
  captions: string[];
  reuseStatus: 'authorized_url' | 'embed_only' | 'flagged_for_replacement' | 'none';
  mediaCheckPassed: boolean;
  brokenUrls?: string[];
}

export interface GeneratedArticlePayload {
  title: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyword?: string;
  secondaryKeywords?: string[];
  excerpt: string;
  content: string;
  categorySlug: string;
  categoryName: string;
  tags: string[];
  slug: string;
  featuredImage: string;
  imageAlt: string;
  supportingImages?: Array<{ url: string; alt?: string; caption?: string; mediaId?: string }>;
  videoUrl?: string;
  videoDuration?: string;
  videoEmbedUrls?: string[];
  mediaReuseStatus?: 'authorized_url' | 'embed_only' | 'flagged_for_replacement' | 'none';
  mediaCaptions?: string[];
  mediaNotice?: string;
  mediaLibraryIds?: string[];
  readTime: string;
  sourceAttribution: string;
  originalSourceUrl: string;
  originalPublisher: string;
  internalLinks: Array<{ text: string; url: string }>;
  socialCaptions: {
    twitter: string;
    facebook: string;
    instagram: string;
    telegram: string;
  };
  wordCount: number;
}

export type QueueItemStatus = 
  | 'discovered' 
  | 'processing' 
  | 'ready_for_review' 
  | 'draft'
  | 'scheduled'
  | 'published' 
  | 'rejected' 
  | 'failed';

export interface NewsroomItem {
  id: string;
  sourceId: string;
  sourceName: string;
  submissionType?: 'ai_discovered' | 'manual';
  originalUrl: string;
  originalTitle: string;
  originalContent: string;
  originalPublishedAt: string;
  discoveredAt: string;
  status: QueueItemStatus;
  aiProcessingStatus?: 'pending' | 'processing' | 'rewritten' | 'insufficient_material' | 'failed' | 'manual_submission';
  editorialQualityStatus?: 'passed' | 'needs_review' | 'failed_checks';
  originalMedia?: OriginalMediaPackage;
  scheduledAt?: string;
  manualAuthorId?: string;
  failureReason?: string;
  qualityScore?: QualityScoreBreakdown;
  generatedArticle?: GeneratedArticlePayload;
  publishedArticleId?: string;
  publishedAt?: string;
  reviewedBy?: string;
  editorialNotes?: string;
}

export interface NewsroomSettings {
  automationEnabled: boolean;
  emergencyPaused: boolean;
  publishingMode: 'full_auto' | 'draft_only' | 'manual_approval';
  dailyPublishingLimit: number;
  publishedTodayCount: number;
  lastPublishedAt: string | null;
  minPublishIntervalMinutes: number;
  publishingTimeWindow: {
    enabled: boolean;
    startHour: number; // 0-23
    endHour: number;   // 0-23
    timezone: string;  // 'GMT'
  };
  checkIntervalMinutes: number;
  qualityThreshold: number; // e.g. 75
  categoryLimits: Record<string, number>;
  categoryStyles: Record<string, {
    tone: string;
    styleGuide: string;
    targetAudience: string;
    lengthPreference: 'short' | 'standard' | 'in-depth';
  }>;
  autoSocialPosting: boolean;
  socialSharingConfig?: {
    webhookUrl?: string;
    telegramBotToken?: string;
    telegramChatId?: string;
    autoShareOnPublish: boolean;
  };
  googleSearchConsole?: {
    verificationToken?: string;
    autoPingEnabled?: boolean;
    lastPingAt?: string | null;
    lastPingStatus?: string | null;
  };
  monthlyBudgetLimitUsd: number;
  currentSpendUsd: number;
}

export interface AIUsageMetrics {
  totalRequests: number;
  totalPromptTokens: number;
  totalCompletionTokens: number;
  estimatedCostUsd: number;
  todayRequests: number;
  todaySpendUsd: number;
  lastResetDate: string;
}

export interface NewsroomLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  category: 'discovery' | 'rewriting' | 'quality' | 'publishing' | 'system';
  message: string;
  details?: Record<string, any>;
}

export interface NewsroomDashboardData {
  settings: NewsroomSettings;
  sources: NewsSource[];
  queue: NewsroomItem[];
  usage: AIUsageMetrics;
  logs: NewsroomLog[];
  stats: {
    totalDiscovered: number;
    totalPublished: number;
    pendingReview: number;
    failedTasks: number;
    todayPublished: number;
    activeSources: number;
    avgQualityScore: number;
  };
}
