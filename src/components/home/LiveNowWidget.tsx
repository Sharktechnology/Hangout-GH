import React from 'react';
import { Radio, Users, ArrowRight, Play } from 'lucide-react';
import { LiveBroadcast } from '../../types';

interface LiveNowWidgetProps {
  broadcast: LiveBroadcast;
  onNavigateToLive: () => void;
  onNavigateToCoverage: () => void;
}

export const LiveNowWidget: React.FC<LiveNowWidgetProps> = ({
  broadcast,
  onNavigateToLive,
  onNavigateToCoverage
}) => {
  if (broadcast.status !== 'live') return null;

  return (
    <div className="my-10 bg-gradient-to-r from-red-950 via-neutral-900 to-black rounded-2xl p-4 sm:p-6 text-white border border-red-500/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="relative shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-black border border-white/20">
          <img 
            src={broadcast.posterUrl} 
            alt={broadcast.title} 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center animate-pulse">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-600 text-[10px] font-black uppercase tracking-wider text-white">
              <Radio className="w-3 h-3 animate-pulse" />
              LIVE BROADCAST
            </span>
            <span className="text-xs text-neutral-300 flex items-center gap-1">
              <Users className="w-3 h-3 text-red-400" />
              {broadcast.viewersCount}
            </span>
          </div>

          <h3 className="font-bold text-sm sm:text-base text-white line-clamp-1">
            {broadcast.title}
          </h3>

          <p className="text-xs text-neutral-400 line-clamp-1">
            Latest update: {broadcast.liveUpdates[0]?.title} ({broadcast.liveUpdates[0]?.timeAgo})
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto justify-end">
        <button
          onClick={onNavigateToCoverage}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
        >
          Live-Blog Updates
        </button>

        <button
          onClick={onNavigateToLive}
          className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white flex items-center gap-1.5 shadow-lg transition-transform hover:scale-102"
        >
          <span>Watch Live Feed</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
