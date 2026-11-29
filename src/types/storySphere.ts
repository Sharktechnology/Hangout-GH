import { EditorialCategory, Author } from './index';

export type TimelineEventStatus = 'confirmed' | 'developing' | 'official-statement' | 'correction';

export interface StoryTimelineEvent {
  id: string;
  timestamp: string; // e.g. "2026-10-10 14:30 GMT"
  displayDate: string; // e.g. "Oct 10, 2026"
  title: string;
  body: string;
  status: TimelineEventStatus;
  sourceLabel?: string;
  sourceUrl?: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'document';
}

export interface StorySphereMediaItem {
  id: string;
  type: 'article' | 'video' | 'podcast' | 'photo' | 'explainer' | 'data-graphic';
  title: string;
  description: string;
  thumbnailUrl: string;
  mediaUrl?: string;
  durationOrReadTime?: string;
  sourceRefSlug?: string; // Links to existing article or video or podcast
  authorName?: string;
}

export interface GeographicContext {
  country: string; // "Ghana", "Nigeria", "Kenya", "Rwanda"
  region?: string; // "Greater Accra", "Central Region", "Ashanti", "Volta", "Savannah"
  city?: string; // "Accra", "Cape Coast", "Kumasi", "Ho", "Tamale"
  coordinates?: [number, number]; // [lat, lng]
  locationSummary: string;
}

export interface StorySphereCollection {
  id: string;
  slug: string;
  title: string;
  dek: string; // Subtitle / editorial lead
  overview: string; // Comprehensive editorial context
  coverImage: string;
  coverImageCaption?: string;
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  status: 'published' | 'draft' | 'under-review';
  isSponsored?: boolean;
  sponsorName?: string;
  sponsorMessage?: string;
  geographicContext: GeographicContext;
  primaryCategory: EditorialCategory;
  tags: string[];
  featuredMedia: {
    type: 'video' | 'audio' | 'gallery' | 'interactive';
    title: string;
    mediaUrl: string;
    thumbnailUrl?: string;
    duration?: string;
    caption?: string;
  };
  timeline: StoryTimelineEvent[];
  multimediaItems: StorySphereMediaItem[];
  relatedCollectionSlugs?: string[];
  readingTimeMinutes: number;
}
