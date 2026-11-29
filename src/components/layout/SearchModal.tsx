import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Sparkles, BookOpen, Tv, Headphones, ShieldCheck, ShieldAlert } from 'lucide-react';
import { searchContent, DiscoveryResult } from '../../services/geminiService';
import { inspectAndSanitizeInput } from '../../services/securityService';
import { ViewType } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewType, slug?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DiscoveryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [wafAlert, setWafAlert] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults(null);
      setWafAlert(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim()) {
        // Run input through Web Application Firewall
        const inspection = inspectAndSanitizeInput(query, 'search');
        if (!inspection.safe) {
          setWafAlert(`WAF Neutralized: ${inspection.threatDetected}. Query sanitized.`);
        } else {
          setWafAlert(null);
        }

        setLoading(true);
        const res = await searchContent(inspection.sanitized);
        setResults(res);
        setLoading(false);
      } else {
        setResults(null);
        setWafAlert(null);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-24 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-neutral-200 flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-neutral-200 flex items-center gap-3 bg-[#FAF8F5]">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Ghana news, entertainment, tech, videos, podcasts..."
            className="flex-1 bg-transparent text-sm sm:text-base text-neutral-900 placeholder-neutral-400 focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="text-neutral-400 hover:text-neutral-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700"
          >
            Esc
          </button>
          {/* Invisible honeypot trap for automated scraper bots */}
          <input type="text" name="waf_bot_trap" className="hidden" tabIndex={-1} autoComplete="off" />
        </div>

        {/* WAF Shield Alert Banner */}
        {wafAlert && (
          <div className="bg-neutral-950 text-emerald-400 text-xs px-4 py-2 border-b border-emerald-500/30 flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-mono text-[11px]">{wafAlert}</span>
            </div>
            <span className="text-[10px] bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              Protected by WAF
            </span>
          </div>
        )}

        {/* Results Body */}
        <div className="overflow-y-auto p-4 flex-1">
          {loading && (
            <div className="py-8 text-center text-xs text-neutral-500">
              Searching across Hangout GH articles, video reports, and audio...
            </div>
          )}

          {!loading && !query && (
            <div className="py-6 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">Popular Searches in Ghana & Diaspora</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Year of Return 2026', 'Afrobeats producers', 'Ghana Venture Capital', 'Kumasi Weavers', 'Lake Volta Solar', 'Black Stars'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-700 font-medium transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && results && (
            <div className="space-y-6">
              {/* AI Discover Prompt */}
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-600" />
                  <span className="text-xs font-bold text-orange-950">
                    Want an AI curated reading path for "{query}"?
                  </span>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onNavigate('discover', query);
                  }}
                  className="px-3 py-1 bg-orange-600 hover:bg-orange-700 rounded-md text-xs font-bold text-white shrink-0"
                >
                  Explore in Discover
                </button>
              </div>

              {/* Articles Section */}
              {results.articles.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Articles ({results.articles.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {results.articles.slice(0, 4).map(art => (
                      <button
                        key={art.id}
                        onClick={() => {
                          onClose();
                          if (art.isStoryMode) {
                            onNavigate('story-mode', art.slug);
                          } else {
                            onNavigate('article', art.slug);
                          }
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-neutral-100 flex items-start gap-3 transition-colors group"
                      >
                        <img 
                          src={art.heroImage} 
                          alt="" 
                          className="w-12 h-12 rounded object-cover shrink-0 mt-0.5" 
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase text-orange-600 block">
                            {art.categoryName}
                          </span>
                          <p className="text-xs font-bold text-neutral-900 group-hover:text-orange-600 truncate">
                            {art.title}
                          </p>
                          <span className="text-[11px] text-neutral-500">{art.author.name} · {art.readTime}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Videos Section */}
              {results.videos.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                    <Tv className="w-3.5 h-3.5" />
                    <span>Videos ({results.videos.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {results.videos.slice(0, 2).map(vid => (
                      <button
                        key={vid.id}
                        onClick={() => {
                          onClose();
                          onNavigate('video-single', vid.slug);
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-neutral-100 flex items-start gap-3 transition-colors group"
                      >
                        <img 
                          src={vid.posterUrl} 
                          alt="" 
                          className="w-12 h-12 rounded object-cover shrink-0 mt-0.5" 
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                            {vid.category}
                          </span>
                          <p className="text-xs font-bold text-neutral-900 group-hover:text-orange-600 truncate">
                            {vid.title}
                          </p>
                          <span className="text-[11px] text-neutral-500">{vid.duration} · {vid.views}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Podcasts Section */}
              {results.podcasts.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                    <Headphones className="w-3.5 h-3.5" />
                    <span>Podcasts ({results.podcasts.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {results.podcasts.slice(0, 2).map(pod => (
                      <button
                        key={pod.id}
                        onClick={() => {
                          onClose();
                          onNavigate('podcast-single', pod.slug);
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-neutral-100 flex items-start gap-3 transition-colors group"
                      >
                        <img 
                          src={pod.artworkUrl} 
                          alt="" 
                          className="w-12 h-12 rounded object-cover shrink-0 mt-0.5" 
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                            {pod.showName}
                          </span>
                          <p className="text-xs font-bold text-neutral-900 group-hover:text-orange-600 truncate">
                            {pod.title}
                          </p>
                          <span className="text-[11px] text-neutral-500">{pod.duration} · Host: {pod.host.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.articles.length === 0 && results.videos.length === 0 && results.podcasts.length === 0 && (
                <div className="py-8 text-center text-xs text-neutral-500">
                  No matching editorial items found for "{query}". Try checking categories or explore in Hangout Discover.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
