import React from 'react';
import { 
  Play, 
  Headphones, 
  FileText, 
  Camera, 
  ArrowRight, 
  Layers, 
  Clock, 
  ExternalLink 
} from 'lucide-react';
import { StorySphereMediaItem } from '../../types';

interface StorySphereMediaDrawerProps {
  items: StorySphereMediaItem[];
  onNavigateToItem: (item: StorySphereMediaItem) => void;
}

export const StorySphereMediaDrawer: React.FC<StorySphereMediaDrawerProps> = ({
  items,
  onNavigateToItem
}) => {
  const getIcon = (type: StorySphereMediaItem['type']) => {
    switch (type) {
      case 'video':
        return <Play className="w-3.5 h-3.5 fill-current" />;
      case 'podcast':
        return <Headphones className="w-3.5 h-3.5" />;
      case 'photo':
        return <Camera className="w-3.5 h-3.5" />;
      case 'article':
      default:
        return <FileText className="w-3.5 h-3.5" />;
    }
  };

  const getTypeLabel = (type: StorySphereMediaItem['type']) => {
    switch (type) {
      case 'video':
        return 'HANGOUT WATCH (VIDEO)';
      case 'podcast':
        return 'HANGOUT LISTEN (AUDIO)';
      case 'photo':
        return 'PHOTO ARCHIVE GALLERY';
      case 'article':
      default:
        return 'LONG-FORM DISPATCH';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-black/10">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-orange-600 block">
            MULTIMEDIA CONNECTIONS
          </span>
          <h3 className="text-xl sm:text-2xl font-black font-display text-neutral-950">
            Connected Dispatches, Tapes & Galleries
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-md">
          {items.length} Media Assets
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigateToItem(item)}
            className="group cursor-pointer rounded-2xl bg-white border border-neutral-200 hover:border-black/30 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            {/* Visual Thumbnail */}
            <div className="relative aspect-video bg-neutral-900 overflow-hidden">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Type Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm text-white text-[10px] font-bold tracking-wider uppercase">
                <span className="text-orange-400">{getIcon(item.type)}</span>
                <span>{getTypeLabel(item.type)}</span>
              </div>

              {/* Duration / Metric Pill */}
              {item.durationOrReadTime && (
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-[11px] font-bold">
                  {item.durationOrReadTime}
                </div>
              )}
            </div>

            {/* Content & Metadata */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                {item.authorName && (
                  <span className="text-[11px] text-neutral-500 block mb-1">
                    Reported by {item.authorName}
                  </span>
                )}
                <h4 className="font-bold text-base font-display text-neutral-950 group-hover:text-orange-600 transition-colors leading-snug line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-neutral-600 line-clamp-2 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-orange-600 font-bold group-hover:underline">
                <span>
                  {item.type === 'video' ? 'Watch Full Video' : item.type === 'podcast' ? 'Listen to Episode' : 'Read Article'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
