import React from 'react';
import { Headphones, Play, ArrowRight, Clock, Radio } from 'lucide-react';
import { PodcastEpisode } from '../../types';

interface HangoutListenSectionProps {
  podcasts: PodcastEpisode[];
  onPlayEpisode: (episode: PodcastEpisode) => void;
  onNavigateToListenHub: () => void;
}

export const HangoutListenSection: React.FC<HangoutListenSectionProps> = ({
  podcasts,
  onPlayEpisode,
  onNavigateToListenHub
}) => {
  return (
    <section className="my-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-black/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-600 mb-1">
            <Headphones className="w-4 h-4" />
            <span>HANGOUT LISTEN · PODCASTS & BRIEFINGS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-neutral-950 tracking-tight">
            Original Audio Dispatches & In-Depth Conversations
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-2xl">
            Listen to daily pan-African news briefings, venture dialogues, and cultural debates anywhere.
          </p>
        </div>

        <button
          onClick={onNavigateToListenHub}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 hover:bg-black text-xs font-bold text-white shrink-0 transition-colors"
        >
          <span>All Podcast Shows</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {podcasts.map(episode => (
          <div
            key={episode.id}
            className="group flex flex-col justify-between p-5 rounded-2xl bg-white border border-black/10 hover:border-black/30 shadow-sm transition-all"
          >
            <div>
              {/* Artwork & Show badge */}
              <div className="relative aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-neutral-100">
                <img
                  src={episode.artworkUrl}
                  alt={episode.showName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-sm text-white px-2.5 py-1 rounded text-[11px] font-bold tracking-wider uppercase">
                  {episode.showName}
                </div>
                <button
                  onClick={() => onPlayEpisode(episode)}
                  className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-[#FF5A1F] hover:bg-orange-600 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                  title="Play Episode"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-2">
                <span>Ep {episode.episode}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {episode.duration}</span>
                <span aria-hidden="true">·</span>
                <span>Host: {episode.host.name}</span>
              </div>

              <h3 className="font-bold text-base text-neutral-900 group-hover:text-orange-600 transition-colors line-clamp-2 leading-snug mb-2 font-display">
                {episode.title}
              </h3>

              <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                {episode.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-between">
              <button
                onClick={() => onPlayEpisode(episode)}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1.5"
              >
                <Radio className="w-3.5 h-3.5" />
                <span>Listen Now</span>
              </button>
              <span className="text-[11px] text-neutral-400">MP3 Streaming</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
