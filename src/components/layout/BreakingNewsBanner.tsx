import React, { useState } from 'react';
import { Flame, X, ArrowRight } from 'lucide-react';
import { SiteSettings } from '../../types';

interface BreakingNewsBannerProps {
  settings: SiteSettings;
  onNavigateToStory: (slug: string) => void;
}

export const BreakingNewsBanner: React.FC<BreakingNewsBannerProps> = ({ 
  settings, 
  onNavigateToStory 
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (!settings.breakingNewsActive || dismissed || !settings.breakingNewsHeadline) {
    return null;
  }

  return (
    <aside 
      className="bg-[#121316] text-white border-b border-white/10 relative z-30 transition-all"
      aria-label="Breaking News Alert"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-black tracking-widest uppercase bg-[#FF5A1F] text-white shrink-0 shadow-sm animate-pulse">
            <Flame className="w-3.5 h-3.5 fill-current" />
            <span>{settings.breakingNewsTag || 'BREAKING'}</span>
          </div>

          <button
            onClick={() => onNavigateToStory(settings.breakingNewsUrl)}
            className="text-xs sm:text-sm font-medium text-neutral-100 hover:text-white truncate flex items-center gap-1.5 group text-left transition-colors"
          >
            <span className="truncate">{settings.breakingNewsHeadline}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 text-orange-400 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <button 
          onClick={() => setDismissed(true)}
          className="text-neutral-400 hover:text-white p-1 rounded-sm shrink-0 transition-colors"
          aria-label="Dismiss alert"
          title="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
