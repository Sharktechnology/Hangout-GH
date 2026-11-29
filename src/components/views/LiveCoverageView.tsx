import React, { useState } from 'react';
import { Radio, Clock, Filter, ArrowLeft, RefreshCw, Share2, Check } from 'lucide-react';
import { LiveBroadcast } from '../../types';

interface LiveCoverageViewProps {
  broadcast: LiveBroadcast;
  onBack: () => void;
  onNavigateToLiveStream: () => void;
}

export const LiveCoverageView: React.FC<LiveCoverageViewProps> = ({
  broadcast,
  onBack,
  onNavigateToLiveStream
}) => {
  const [filterTag, setFilterTag] = useState<string>('all');
  const [copied, setCopied] = useState(false);

  const updates = broadcast.liveUpdates || [];
  const filteredUpdates = filterTag === 'all'
    ? updates
    : updates.filter(u => u.tag === filterTag);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-8">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <button
          onClick={onNavigateToLiveStream}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
        >
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Watch Live Video Stream</span>
        </button>
      </div>

      {/* Live Coverage Header */}
      <div className="p-6 sm:p-10 rounded-3xl bg-[#0F1014] text-white border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-red-500">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping inline-block mr-1"></span>
          <span>LIVE COVERAGE BLOG · VERIFIED DESK</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black font-display text-white">
          {broadcast.title}
        </h1>

        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
          Chronological real-time dispatches from Hangout GH correspondents stationed at the Accra International Conference Centre.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-neutral-400">
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
            <span>Feed automatically syncs in real-time</span>
          </span>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 text-neutral-300 hover:text-white"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share Live-Blog'}</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
        <span className="text-neutral-500 flex items-center gap-1 text-[11px] uppercase mr-2">
          <Filter className="w-3 h-3" /> Filter:
        </span>
        {['all', 'Breaking', 'Key Moment', 'Update'].map(tag => (
          <button
            key={tag}
            onClick={() => setFilterTag(tag)}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              filterTag === tag 
                ? 'bg-neutral-900 text-white font-bold' 
                : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-50'
            }`}
          >
            {tag === 'all' ? 'All Updates' : tag}
          </button>
        ))}
      </div>

      {/* Chronological Stream */}
      <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-neutral-200">
        {filteredUpdates.map((item) => (
          <div key={item.id} className="relative pl-9 space-y-2 group">
            {/* Timeline dot */}
            <span className="absolute left-2 top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#FF5A1F] group-hover:scale-125 transition-transform"></span>

            <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                    {item.timestamp}
                  </span>
                  <span className="text-neutral-400">({item.timeAgo})</span>
                </div>

                {item.tag && (
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    item.tag === 'Breaking' ? 'bg-red-100 text-red-700' : 'bg-neutral-100 text-neutral-700'
                  }`}>
                    {item.tag}
                  </span>
                )}
              </div>

              <h3 className="font-bold text-base text-neutral-900 font-display">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans">
                {item.body}
              </p>

              <div className="pt-3 border-t border-neutral-100 text-[11px] text-neutral-400">
                Dispatched by <strong>{item.author}</strong> · On-site Accra Press Gallery
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
