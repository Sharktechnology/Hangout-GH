import React from 'react';
import { 
  Article, 
  VideoPost, 
  PodcastEpisode, 
  LiveBroadcast, 
  SiteSettings, 
  ViewType 
} from '../../types';
import { ARTICLES, VIDEOS, PODCASTS, LIVE_BROADCAST, AD_PLACEMENTS } from '../../data/mockData';
import { HeroCinematic } from '../home/HeroCinematic';
import { HangoutWatchCarousel } from '../home/HangoutWatchCarousel';
import { HangoutListenSection } from '../home/HangoutListenSection';
import { StoryModePreview } from '../home/StoryModePreview';
import { LiveNowWidget } from '../home/LiveNowWidget';
import { GhanaTodaySection } from '../home/GhanaTodaySection';
import { TourismTravelSection } from '../home/TourismTravelSection';
import { StorySphereSection } from '../home/StorySphereSection';
import { StoreMerchSpotlight } from '../home/StoreMerchSpotlight';
import { STORE_PRODUCTS } from '../../data/storeData';
import { AdSlot } from '../layout/AdSlot';
import { ArrowRight, Flame, Clock, Sparkles, Edit3 } from 'lucide-react';

interface HomepageViewProps {
  settings: SiteSettings;
  onNavigate: (view: ViewType, param?: string) => void;
  onSelectArticle: (slug: string) => void;
  onOpenStoryMode: (slug: string) => void;
  onPlayVideo: (video: VideoPost) => void;
  onPlayPodcast: (podcast: PodcastEpisode) => void;
  onOpenIntro?: () => void;
  articles?: Article[];
  isStaffAuthenticated?: boolean;
  onEditArticle?: (article: Article) => void;
}

export const HomepageView: React.FC<HomepageViewProps> = ({
  settings,
  onNavigate,
  onSelectArticle,
  onOpenStoryMode,
  onPlayVideo,
  onPlayPodcast,
  onOpenIntro,
  articles,
  isStaffAuthenticated = false,
  onEditArticle
}) => {
  const allArticles = articles && articles.length > 0 ? articles : ARTICLES;
  const leadStory = allArticles.find(a => a.isFeaturedLead) || allArticles[0];
  const sideStories = allArticles.filter(a => a.id !== leadStory.id);
  const ghanaArticles = allArticles.filter(a => a.category === 'culture' || a.category === 'technology-innovation' || a.category === 'business-economy' || a.category === 'ghana-news');
  const diasporaArticles = allArticles.filter(a => a.tags.includes('Diaspora') || a.category === 'culture' || a.category === 'diaspora');
  const entertainmentArticles = allArticles.filter(a => a.category === 'music' || a.category === 'entertainment');

  const billboardAd = AD_PLACEMENTS.find(ad => ad.slot === 'header_leaderboard') || AD_PLACEMENTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fadeIn space-y-12">
      {/* Optional Top Leaderboard Ad */}
      {settings.adsEnabled && <AdSlot ad={billboardAd} className="my-4" />}

      {/* 1. Live Now Broadcast Status Banner */}
      <LiveNowWidget
        broadcast={LIVE_BROADCAST}
        onNavigateToLive={() => onNavigate('live-now')}
        onNavigateToCoverage={() => onNavigate('live-coverage')}
      />

      {/* Front-End Admin Live Quick Edit Ribbon */}
      {isStaffAuthenticated && onEditArticle && (
        <div className="p-3.5 rounded-2xl bg-[#1D2327] text-white border border-[#3c434a] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-orange-600/30 text-orange-400 border border-orange-500/40">
              <Edit3 className="w-4 h-4" />
            </span>
            <div>
              <span className="text-xs font-bold text-white block">
                Front-End Live Editing Active
              </span>
              <span className="text-[11px] text-neutral-400">
                You are viewing the front page as an Administrator. You can edit any headline, category, image, or story live.
              </span>
            </div>
          </div>

          <button
            onClick={() => onEditArticle(leadStory)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2271b1] hover:bg-[#135e96] text-white text-xs font-bold transition-all shadow-xs shrink-0 self-start sm:self-auto"
            title="Edit front page lead story live"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Lead Story ("{leadStory.title.slice(0, 24)}...")</span>
          </button>
        </div>
      )}

      {/* 2. Cinematic Lead Story Section */}
      {settings.enabledModules.hero && (
        <HeroCinematic
          leadStory={leadStory}
          sideStories={sideStories}
          onSelectArticle={onSelectArticle}
          onOpenStoryMode={onOpenStoryMode}
        />
      )}

      {/* 3. Ghana Today: 16 Regions Coverage */}
      {settings.enabledModules.ghanaToday && (
        <GhanaTodaySection
          articles={ghanaArticles}
          onSelectArticle={onSelectArticle}
          onNavigateToCategory={(cat) => onNavigate('category', cat)}
        />
      )}

      {/* 4. Hangout Watch: Original Video Carousel (Dark Immersive Tray) */}
      {settings.enabledModules.watchCarousel && (
        <HangoutWatchCarousel
          videos={VIDEOS}
          onPlayVideo={onPlayVideo}
          onNavigateToWatchHub={() => onNavigate('watch-hub')}
        />
      )}

      {/* 5. Signature Hangout Story Mode Spotlight */}
      {settings.enabledModules.storyModeFeature && (
        <StoryModePreview
          story={leadStory}
          onOpenStoryMode={onOpenStoryMode}
          onOpenStandardArticle={onSelectArticle}
        />
      )}

      {/* 6. Hangout Listen: Podcasts & Audio Dispatches */}
      {settings.enabledModules.listenSpotlight && (
        <HangoutListenSection
          podcasts={PODCASTS}
          onPlayEpisode={onPlayPodcast}
          onNavigateToListenHub={() => onNavigate('listen-hub')}
        />
      )}

      {/* 7. Hangout GH StorySphere: Interactive Living Story Dossiers */}
      {(settings.enabledModules.storySphere ?? true) && (
        <StorySphereSection
          onSelectStorySphere={(slug) => onNavigate('storysphere-single', slug)}
          onNavigateToHub={() => onNavigate('storysphere-hub')}
        />
      )}

      {/* 8. Tourism & Travel: Cultural & Scenic Landmarks Showcase */}
      {(settings.enabledModules.tourism ?? true) && (
        <TourismTravelSection
          articles={ARTICLES}
          onSelectArticle={onSelectArticle}
          onNavigateToCategory={(cat) => onNavigate('category', cat)}
        />
      )}

      {/* 9. Hangout GH Official Store Merch Spotlight */}
      {(settings.enabledModules.storeMerch ?? true) && (
        <StoreMerchSpotlight
          products={STORE_PRODUCTS}
          onNavigateToStore={() => onNavigate('store')}
          onSelectProduct={(slug) => onNavigate('product-single', slug)}
        />
      )}

      {/* 8. Entertainment, Music & Creative Arts Tray */}
      <section className="my-16">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-orange-600 block">
              ENTERTAINMENT & CULTURAL MOVEMENTS
            </span>
            <h2 className="text-2xl font-black font-display text-neutral-950 tracking-tight">
              Sound, Cinema & Style: The African Wave
            </h2>
          </div>

          <button
            onClick={() => onNavigate('category', 'entertainment')}
            className="text-xs font-bold text-neutral-900 hover:text-orange-600 flex items-center gap-1 transition-colors"
          >
            <span>More Entertainment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entertainmentArticles.concat(ARTICLES.slice(1, 3)).slice(0, 3).map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article.slug)}
              className="group cursor-pointer flex flex-col justify-between bg-white rounded-2xl border border-black/10 hover:border-black/30 overflow-hidden shadow-sm transition-all"
            >
              <div className="relative aspect-video overflow-hidden bg-neutral-100">
                <img
                  src={article.heroImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-white/90 text-neutral-900 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {article.categoryName}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-neutral-500 block mb-2">{article.readTime}</span>
                  <h3 className="font-bold text-base font-display text-neutral-950 group-hover:text-orange-600 leading-snug mb-2 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-100 text-xs text-orange-600 font-semibold group-hover:underline">
                  Read Dispatch &rarr;
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Investigations & Long Reads Section */}
      <section className="my-16 bg-[#16171E] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#FF5A1F] block mb-1">
              FORENSIC INVESTIGATIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">
              Deep Investigations & Long Reads
            </h2>
            <p className="text-xs text-neutral-400 mt-1 max-w-xl">
              Rigorous, months-long investigations tracking public accountability, natural resources, and continental institutions.
            </p>
          </div>

          <button
            onClick={() => onNavigate('category', 'investigations')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white shrink-0 transition-colors"
          >
            <span>Investigations Desk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ARTICLES.filter(a => a.category === 'investigations' || a.isLongRead).concat(ARTICLES.slice(0, 1)).slice(0, 2).map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectArticle(item.slug)}
              className="group cursor-pointer p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono text-orange-400 block mb-2">LONG-READ SPECIAL · {item.readTime}</span>
                <h3 className="text-lg sm:text-xl font-bold font-display text-white group-hover:text-orange-300 leading-snug mb-3">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-300 line-clamp-3 leading-relaxed">
                  {item.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
                <span>By {item.author.name}</span>
                <span className="text-[#FF5A1F] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Read Investigation &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
