import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Compass, 
  ShieldCheck, 
  Play, 
  Headphones, 
  Layers, 
  Calendar, 
  ExternalLink, 
  Sparkles,
  Share2,
  Mail,
  CheckCircle2,
  Info
} from 'lucide-react';
import { 
  StorySphereCollection, 
  StorySphereMediaItem, 
  VideoPost, 
  PodcastEpisode 
} from '../../types';
import { getRelatedStorySpheres } from '../../services/storySphereService';
import { StorySphereTimeline } from '../storysphere/StorySphereTimeline';
import { StorySphereMediaDrawer } from '../storysphere/StorySphereMediaDrawer';
import { ArticleShareBar } from '../common/ArticleShareBar';
import { addSubscriber } from '../../services/storageService';

interface StorySphereDetailViewProps {
  collection: StorySphereCollection;
  onBack: () => void;
  onSelectCollection: (slug: string) => void;
  onSelectArticle: (slug: string) => void;
  onPlayVideo: (video: VideoPost) => void;
  onPlayPodcast: (podcast: PodcastEpisode) => void;
}

export const StorySphereDetailView: React.FC<StorySphereDetailViewProps> = ({
  collection,
  onBack,
  onSelectCollection,
  onSelectArticle,
  onPlayVideo,
  onPlayPodcast
}) => {
  const [isPlayingFeatured, setIsPlayingFeatured] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedMessage, setSubscribedMessage] = useState<string | null>(null);

  const relatedCollections = getRelatedStorySpheres(collection.slug, 2);

  const handleMediaNavigation = (item: StorySphereMediaItem) => {
    if (item.type === 'video' && item.sourceRefSlug) {
      onPlayVideo({
        id: item.id,
        slug: item.sourceRefSlug,
        title: item.title,
        description: item.description,
        category: 'StorySphere Original',
        videoUrl: item.mediaUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        posterUrl: item.thumbnailUrl,
        duration: item.durationOrReadTime || '14:00',
        publishedAt: collection.publishedAt,
        author: collection.author,
        views: '84K views',
        tags: collection.tags
      });
    } else if (item.type === 'podcast' && item.sourceRefSlug) {
      onPlayPodcast({
        id: item.id,
        slug: item.sourceRefSlug,
        title: item.title,
        showName: 'StorySphere Audio Brief',
        description: item.description,
        audioUrl: item.mediaUrl || 'https://cdn.freesound.org/previews/381/381382_7037-lq.mp3',
        duration: item.durationOrReadTime || '30:00',
        publishedAt: collection.publishedAt,
        host: collection.author,
        artworkUrl: item.thumbnailUrl,
        tags: collection.tags
      });
    } else if (item.sourceRefSlug) {
      onSelectArticle(item.sourceRefSlug);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addSubscriber(newsletterEmail.trim(), ['Hangout StorySphere Dispatches', 'Hangout Daily Brief']);
    setSubscribedMessage('Subscribed to Hangout GH StorySphere Dispatches!');
    setNewsletterEmail('');
    setTimeout(() => setSubscribedMessage(null), 3500);
  };

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn space-y-12">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-black/10">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to StorySphere Hub</span>
        </button>

        <div className="flex items-center gap-3">
          <ArticleShareBar
            title={`Hangout GH StorySphere: ${collection.title}`}
            excerpt={collection.dek}
            variant="inline"
          />
        </div>
      </div>

      {/* Hero Header Area */}
      <div className="space-y-6">
        {/* Geographic & Status Pill Strip */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 text-white font-bold tracking-wider text-[11px] uppercase">
            <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>{collection.geographicContext.locationSummary}</span>
          </span>

          <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-900 font-mono font-bold text-[11px]">
            {collection.readingTimeMinutes} MIN STORY SPHERE
          </span>

          <span className="text-neutral-400 font-mono text-xs">
            Coordinates: {collection.geographicContext.coordinates?.[0]}°N, {collection.geographicContext.coordinates?.[1]}°W
          </span>
        </div>

        {/* Title & Dek */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display text-neutral-950 tracking-tight leading-tight">
          {collection.title}
        </h1>

        <p className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-sans max-w-4xl">
          {collection.dek}
        </p>

        {/* Author & Timestamp Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-neutral-200 text-xs text-neutral-600">
          <div className="flex items-center gap-3">
            <img
              src={collection.author.avatar}
              alt={collection.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <span className="font-bold text-sm text-neutral-900 block">{collection.author.name}</span>
              <span className="text-xs text-neutral-500">{collection.author.role} · {collection.author.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-neutral-500">
            <span>Published: {new Date(collection.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            {collection.updatedAt && (
              <>
                <span>·</span>
                <span className="text-emerald-700 font-semibold">Updated: {new Date(collection.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </>
            )}
          </div>
        </div>

        {/* Sponsored Editorial Disclosure (if applicable) */}
        {collection.isSponsored && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider block">
                Sponsored Editorial Partnership · {collection.sponsorName}
              </span>
              <p className="mt-0.5 text-amber-900 leading-relaxed">
                {collection.sponsorMessage || 'Hangout GH maintains complete editorial independence. This story collection is supported by a partner aligned with pan-African reporting.'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Featured Lead Media Showcase */}
      <div className="relative rounded-3xl overflow-hidden bg-neutral-950 border border-black/10 shadow-2xl">
        {isPlayingFeatured ? (
          <div className="aspect-video w-full bg-black flex items-center justify-center">
            {collection.featuredMedia.type === 'video' ? (
              <video
                src={collection.featuredMedia.mediaUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="p-8 text-center space-y-4">
                <audio
                  src={collection.featuredMedia.mediaUrl}
                  controls
                  autoPlay
                  className="w-full max-w-lg mx-auto"
                />
                <p className="text-xs text-neutral-400 font-mono">
                  Playing: {collection.featuredMedia.title}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
            <img
              src={collection.coverImage}
              alt={collection.title}
              className="w-full h-full object-cover filter brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

            {/* Play trigger overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-4">
              <button
                onClick={() => setIsPlayingFeatured(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF5A1F] hover:bg-orange-600 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 group"
                aria-label="Play featured story media"
              >
                {collection.featuredMedia.type === 'audio' ? (
                  <Headphones className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 fill-current ml-1" />
                )}
              </button>

              <div className="max-w-xl">
                <span className="text-[10px] font-mono uppercase font-bold text-orange-400 tracking-widest block mb-1">
                  FEATURED STORYSPHERE MEDIA · {collection.featuredMedia.duration || 'ORIGINAL'}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold font-display text-white">
                  {collection.featuredMedia.title}
                </h3>
              </div>
            </div>
          </div>
        )}

        {collection.coverImageCaption && (
          <div className="p-3 bg-neutral-900/90 text-xs text-neutral-400 border-t border-white/10 italic">
            {collection.coverImageCaption}
          </div>
        )}
      </div>

      {/* Editorial Overview Prose */}
      <div className="bg-white rounded-3xl p-6 sm:p-12 border border-neutral-200 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-600">
          <Compass className="w-4 h-4" />
          <span>COMPREHENSIVE EDITORIAL DISPATCH</span>
        </div>

        <div className="prose text-base sm:text-lg text-neutral-800 leading-relaxed font-sans space-y-6">
          <p className="font-semibold text-xl sm:text-2xl text-neutral-950 leading-relaxed">
            {collection.overview}
          </p>
        </div>
      </div>

      {/* Chronological Verified Story Timeline */}
      <StorySphereTimeline timeline={collection.timeline} />

      {/* Multimedia Asset Connections Drawer */}
      <StorySphereMediaDrawer
        items={collection.multimediaItems}
        onNavigateToItem={handleMediaNavigation}
      />

      {/* Audience Engagement: Social Sharing & Newsletter */}
      <div className="p-8 sm:p-12 rounded-3xl bg-neutral-950 text-white border border-white/10 shadow-xl space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#FF5A1F]">
            ENGAGE & SHARE
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
            Share This StorySphere or Receive Weekly Living Dossiers
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Every StorySphere collection updates dynamically as verified developments and field investigations emerge.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-white/10">
          <ArticleShareBar
            title={`Hangout GH StorySphere: ${collection.title}`}
            excerpt={collection.dek}
            variant="banner"
            className="w-full sm:w-auto"
          />

          <form onSubmit={handleSubscribe} className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#FF5A1F] hover:bg-orange-600 rounded-xl text-xs font-bold text-white shrink-0 shadow-md transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>

        {subscribedMessage && (
          <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4" /> {subscribedMessage}
          </p>
        )}
      </div>

      {/* Related StorySphere Collections Discovery */}
      {relatedCollections.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-black/10">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-600 block">
                RELATED STORYSPHERES
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-display text-neutral-950">
                Explore Neighboring Territories & Themes
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedCollections.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectCollection(rel.slug)}
                className="group cursor-pointer rounded-2xl bg-white border border-neutral-200 hover:border-black/30 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-900">
                  <img
                    src={rel.coverImage}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-white text-[11px] font-bold flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#FF5A1F]" />
                    {rel.geographicContext.locationSummary}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h4 className="font-bold text-sm text-neutral-900 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {rel.title}
                  </h4>
                  <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-orange-600 font-semibold">
                    <span>Enter StorySphere &rarr;</span>
                    <span className="font-mono text-neutral-400">{rel.readingTimeMinutes}m read</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
