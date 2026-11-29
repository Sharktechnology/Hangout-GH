import React from 'react';
import { Play, Tv, ArrowRight, Eye, Clock } from 'lucide-react';
import { VideoPost } from '../../types';

interface HangoutWatchCarouselProps {
  videos: VideoPost[];
  onPlayVideo: (video: VideoPost) => void;
  onNavigateToWatchHub: () => void;
}

export const HangoutWatchCarousel: React.FC<HangoutWatchCarouselProps> = ({
  videos,
  onPlayVideo,
  onNavigateToWatchHub
}) => {
  return (
    <section className="my-16 bg-[#121316] text-white rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden relative border border-white/10">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 relative z-10 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F] mb-1">
            <Tv className="w-4 h-4" />
            <span>HANGOUT WATCH · ORIGINAL MULTIMEDIA</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">
            Documentaries, Reports & Cultural Dispatches
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-2xl">
            Cinematic video journalism exploring African creative frontiers, technology hubs, and investigative narratives.
          </p>
        </div>

        <button
          onClick={onNavigateToWatchHub}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white shrink-0 transition-colors"
        >
          <span>Explore Video Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {videos.map(video => (
          <div
            key={video.id}
            onClick={() => onPlayVideo(video)}
            className="group cursor-pointer flex flex-col justify-between bg-white/5 hover:bg-white/10 border border-white/5 hover:border-orange-500/50 rounded-2xl overflow-hidden transition-all duration-300"
          >
            {/* Poster & Play Button */}
            <div className="relative aspect-video overflow-hidden bg-black">
              <img
                src={video.posterUrl}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
              <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[11px] font-mono text-white font-medium flex items-center gap-1">
                <Clock className="w-3 h-3" /> {video.duration}
              </span>
            </div>

            {/* Video Meta */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400 block mb-1">
                  {video.category}
                </span>
                <h3 className="font-bold text-sm text-white group-hover:text-orange-300 transition-colors line-clamp-2 leading-snug">
                  {video.title}
                </h3>
              </div>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/10 text-[11px] text-neutral-400">
                <span>{video.author.name}</span>
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {video.views}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
