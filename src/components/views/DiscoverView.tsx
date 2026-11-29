import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  BookOpen, 
  Tv, 
  Headphones, 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Layers 
} from 'lucide-react';
import { searchContent, DiscoveryResult } from '../../services/geminiService';
import { ViewType, EditorialCategory } from '../../types';
import { ARTICLES, VIDEOS, PODCASTS } from '../../data/mockData';

interface DiscoverViewProps {
  initialQuery?: string;
  onNavigate: (view: ViewType, slug?: string) => void;
  onPlayVideo: (video: any) => void;
  onPlayPodcast: (podcast: any) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  initialQuery = '',
  onNavigate,
  onPlayVideo,
  onPlayPodcast
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<DiscoveryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Tech Ecosystem', 'Cultural Renaissance']);

  const INTERESTS = [
    'Tech Ecosystem',
    'Cultural Renaissance',
    'Diaspora Reverse Migration',
    'Afrobeats & Sound',
    'Green Energy Transition',
    'Cocoa & Agriculture',
    'Contemporary Art',
    'Tourism & Scenic Landmarks',
    'Sports & Football'
  ];

  const handleSearch = async (searchTerm: string) => {
    setLoading(true);
    const res = await searchContent(searchTerm);
    setResults(res);
    setLoading(false);
  };

  useEffect(() => {
    handleSearch(query || 'African Cultural & Tech Renaissance');
  }, []);

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      const updated = [...selectedInterests, interest];
      setSelectedInterests(updated);
      handleSearch(updated.join(' '));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-neutral-950 via-[#181922] to-neutral-900 rounded-3xl p-6 sm:p-12 text-white border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F]">
            <Sparkles className="w-4 h-4" />
            <span>HANGOUT DISCOVER · INTELLIGENT DISCOVERY ENGINE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white leading-tight">
            Explore Africa's Stories Across Formats
          </h1>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
            Cross-format semantic exploration combining deep articles, video documentaries, and podcast dialogues into cohesive thematic reading journeys.
          </p>

          {/* Search bar */}
          <div className="pt-4 flex flex-col sm:flex-row gap-2 max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-neutral-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                placeholder="Search topics (e.g. Accra creative economy, venture capital, kente weavers...)"
                className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-orange-500"
              />
            </div>
            <button
              onClick={() => handleSearch(query)}
              className="px-6 py-3 bg-[#FF5A1F] hover:bg-orange-600 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-lg shrink-0 transition-transform hover:scale-102"
            >
              Discover
            </button>
          </div>

          <div className="flex items-center gap-2 pt-2 text-[11px] text-neutral-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Privacy-First: Zero invasive tracking cookies. Real editorial metadata & verified indexing.</span>
          </div>
        </div>
      </div>

      {/* Reader Interests Segmented Buttons */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-orange-600" />
            <span>Filter by Your Specific Editorial Interests:</span>
          </h3>
          <span className="text-[11px] text-neutral-500">{selectedInterests.length} selected</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {INTERESTS.map(interest => {
            const isSelected = selectedInterests.includes(interest);
            return (
              <button
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-neutral-900 text-white font-bold shadow-sm'
                    : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                }`}
              >
                {isSelected && '✓ '}
                {interest}
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated Suggested Reading Path */}
      {results?.curatedPath && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/10 shadow-sm space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 block mb-1">
                CURATED READING JOURNEY
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-display text-neutral-950">
                {results.curatedPath.pathTitle}
              </h2>
              <p className="text-xs text-neutral-600 mt-1">
                {results.curatedPath.pathDescription}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold shrink-0">
              3 Steps
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {results.curatedPath.steps.map((step) => (
              <div 
                key={step.stepNumber}
                className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-mono font-bold text-orange-600">Step 0{step.stepNumber}</span>
                    <span className="text-[10px] uppercase font-bold text-neutral-400">{step.itemType}</span>
                  </div>
                  <h4 className="font-bold text-sm text-neutral-900 leading-snug mb-1">
                    {step.title}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {step.reason}
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-200">
                  <button
                    onClick={() => {
                      if (step.itemType === 'video') onNavigate('video-single', step.id);
                      else if (step.itemType === 'podcast') onNavigate('podcast-single', step.id);
                      else onNavigate('story-mode', step.id);
                    }}
                    className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 group"
                  >
                    <span>Open in {step.itemType}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cross-Format Search Results */}
      <div className="space-y-8">
        <h3 className="text-lg font-bold font-display text-neutral-950 border-b border-black/10 pb-3">
          Cross-Format Results ({results?.articles.length || 0} Articles, {results?.videos.length || 0} Videos, {results?.podcasts.length || 0} Podcasts)
        </h3>

        {loading ? (
          <div className="py-12 text-center text-xs text-neutral-500">
            Synthesizing topic cross-references and media items...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Articles Column */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-orange-600" />
                <span>Articles & Long Reads</span>
              </h4>
              <div className="space-y-3">
                {results?.articles.map(art => (
                  <div
                    key={art.id}
                    onClick={() => art.isStoryMode ? onNavigate('story-mode', art.slug) : onNavigate('article', art.slug)}
                    className="group cursor-pointer p-4 rounded-xl bg-white border border-neutral-200 hover:border-black/30 shadow-sm transition-all"
                  >
                    <span className="text-[10px] font-bold uppercase text-orange-600 block mb-1">
                      {art.categoryName}
                    </span>
                    <h5 className="font-bold text-xs text-neutral-900 group-hover:text-orange-600 leading-snug line-clamp-2">
                      {art.title}
                    </h5>
                    <span className="text-[10px] text-neutral-400 mt-2 block">{art.author.name} · {art.readTime}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Videos Column */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
                <Tv className="w-4 h-4 text-orange-600" />
                <span>Hangout Watch (Video)</span>
              </h4>
              <div className="space-y-3">
                {results?.videos.map(vid => (
                  <div
                    key={vid.id}
                    onClick={() => onPlayVideo(vid)}
                    className="group cursor-pointer p-4 rounded-xl bg-white border border-neutral-200 hover:border-black/30 shadow-sm transition-all"
                  >
                    <span className="text-[10px] font-bold uppercase text-neutral-500 block mb-1">
                      {vid.category}
                    </span>
                    <h5 className="font-bold text-xs text-neutral-900 group-hover:text-orange-600 leading-snug line-clamp-2">
                      {vid.title}
                    </h5>
                    <span className="text-[10px] text-neutral-400 mt-2 block">{vid.duration} · {vid.views}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Podcasts Column */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-2">
                <Headphones className="w-4 h-4 text-orange-600" />
                <span>Hangout Listen (Audio)</span>
              </h4>
              <div className="space-y-3">
                {results?.podcasts.map(pod => (
                  <div
                    key={pod.id}
                    onClick={() => onPlayPodcast(pod)}
                    className="group cursor-pointer p-4 rounded-xl bg-white border border-neutral-200 hover:border-black/30 shadow-sm transition-all"
                  >
                    <span className="text-[10px] font-bold uppercase text-neutral-500 block mb-1">
                      {pod.showName}
                    </span>
                    <h5 className="font-bold text-xs text-neutral-900 group-hover:text-orange-600 leading-snug line-clamp-2">
                      {pod.title}
                    </h5>
                    <span className="text-[10px] text-neutral-400 mt-2 block">{pod.duration} · Host: {pod.host.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
