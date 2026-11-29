import React, { useState } from 'react';
import { Tv, Play, Clock, Eye, Filter } from 'lucide-react';
import { VideoPost } from '../../types';
import { VIDEOS } from '../../data/mockData';

interface VideoHubViewProps {
  onPlayVideo: (video: VideoPost) => void;
  onNavigateToVideoPage: (slug: string) => void;
}

export const VideoHubView: React.FC<VideoHubViewProps> = ({
  onPlayVideo,
  onNavigateToVideoPage
}) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filtered = selectedFilter === 'all' 
    ? VIDEOS 
    : VIDEOS.filter(v => v.category.toLowerCase().includes(selectedFilter.toLowerCase()));

  const featured = VIDEOS[0];

  return (
    <div className="bg-[#0F1014] text-white min-h-screen py-10 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hub Header */}
        <div className="border-b border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F] mb-2">
              <Tv className="w-4 h-4" />
              <span>HANGOUT WATCH · STREAMING DESK</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white">
              African Visual Journalism & Original Documentaries
            </h1>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl leading-relaxed">
              In-depth video features capturing cultural movements, technological leaps, and investigative stories across Ghana, the continent, and the global diaspora.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 p-1 bg-white/10 rounded-xl overflow-x-auto">
            {['all', 'Music', 'Documentary', 'Innovation', 'Arts'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedFilter === tab ? 'bg-[#FF5A1F] text-white' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {tab === 'all' ? 'All Videos' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Cinematic Showcase */}
        {featured && (
          <div className="relative rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 aspect-video sm:aspect-[21/9] shadow-2xl group">
            <img
              src={featured.posterUrl}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 opacity-70 filter brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F] mb-2">
                FEATURED ORIGINAL MINI-DOC · {featured.category}
              </span>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-black font-display text-white max-w-3xl mb-4 leading-tight">
                {featured.title}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl line-clamp-2 mb-6">
                {featured.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onPlayVideo(featured)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                  <span>Play Documentary ({featured.duration})</span>
                </button>

                <button
                  onClick={() => onNavigateToVideoPage(featured.slug)}
                  className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  View Details & Transcript
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Video Grid */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold font-display text-white border-b border-white/10 pb-3">
            All Video Dispatches ({filtered.length})
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(video => (
              <div
                key={video.id}
                onClick={() => onPlayVideo(video)}
                className="group cursor-pointer flex flex-col justify-between bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <div className="relative aspect-video overflow-hidden bg-black">
                  <img
                    src={video.posterUrl}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                    {video.duration}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-orange-400 block mb-1">
                      {video.category}
                    </span>
                    <h4 className="font-bold text-xs sm:text-sm text-white group-hover:text-orange-300 line-clamp-2 leading-snug">
                      {video.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/10 text-[10px] text-neutral-400">
                    <span>{video.author.name}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {video.views}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
