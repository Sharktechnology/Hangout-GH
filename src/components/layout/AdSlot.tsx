import React from 'react';
import { AdPlacement } from '../../types';

interface AdSlotProps {
  ad: AdPlacement;
  className?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ ad, className = '' }) => {
  if (!ad.isActive) return null;

  return (
    <div className={`my-8 bg-[#FAF8F5] border border-black/10 rounded-lg p-3 text-center overflow-hidden ${className}`}>
      <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-2 px-1">
        <span>Sponsor Spotlight</span>
        <span>{ad.sponsorName}</span>
      </div>
      <a 
        href={ad.targetUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="group block relative overflow-hidden rounded bg-neutral-900"
      >
        <img 
          src={ad.imageUrl} 
          alt={ad.title} 
          className="w-full h-28 sm:h-36 object-cover opacity-80 group-hover:opacity-90 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 text-left">
          <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">{ad.sponsorName}</span>
          <p className="text-sm font-semibold text-white group-hover:underline line-clamp-1">{ad.title}</p>
        </div>
      </a>
      <span className="text-[9px] text-neutral-400 block mt-1">Advertisement complies with Hangout GH Editorial Charter</span>
    </div>
  );
};
