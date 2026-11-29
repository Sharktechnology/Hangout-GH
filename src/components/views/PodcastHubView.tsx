import React, { useState } from 'react';
import { Headphones, Play, Clock, Rss, Check, Share2 } from 'lucide-react';
import { PodcastEpisode } from '../../types';
import { PODCASTS } from '../../data/mockData';

interface PodcastHubViewProps {
  onPlayEpisode: (episode: PodcastEpisode) => void;
  onNavigateToEpisode: (slug: string) => void;
}

export const PodcastHubView: React.FC<PodcastHubViewProps> = ({
  onPlayEpisode,
  onNavigateToEpisode
}) => {
  const [copiedRss, setCopiedRss] = useState(false);

  const handleCopyRss = () => {
    navigator.clipboard?.writeText('https://hangout.gh/feed/podcast/');
    setCopiedRss(true);
    setTimeout(() => setCopiedRss(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-12">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
            <Headphones className="w-4 h-4" />
            <span>HANGOUT LISTEN · AUDIO DISPATCHES & DIALOGUES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-neutral-950">
            Original African Podcasts & Daily Briefings
          </h1>
          <p className="text-sm text-neutral-600 mt-2 max-w-2xl leading-relaxed">
            From the 15-minute essential Hangout Daily Brief to long-form cultural dialogues and founder deep dives, experience Africa's top audio programming.
          </p>
        </div>

        <button
          onClick={handleCopyRss}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-300 hover:border-black text-xs font-bold text-neutral-800 transition-colors shrink-0"
        >
          {copiedRss ? <Check className="w-4 h-4 text-emerald-600" /> : <Rss className="w-4 h-4 text-orange-500" />}
          <span>{copiedRss ? 'RSS Feed Copied!' : 'Copy Podcast RSS Feed'}</span>
        </button>
      </div>

      {/* Shows Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'The Hangout Daily Brief', desc: '15-minute daily morning dispatches on politics, markets, and continental culture.', badge: 'DAILY' },
          { title: 'Accra Beats & Banter', desc: 'Curated deep dives into West African music, fashion, and visual arts.', badge: 'WEEKLY' },
          { title: 'AfriTech Unfiltered', desc: 'Candid conversations with founders, operators, and venture investors.', badge: 'BI-WEEKLY' }
        ].map((show, i) => (
          <div key={i} className="p-6 rounded-2xl bg-white border border-black/10 shadow-sm space-y-2">
            <span className="text-[10px] font-bold tracking-widest uppercase bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
              {show.badge}
            </span>
            <h3 className="font-bold text-lg font-display text-neutral-900">{show.title}</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">{show.desc}</p>
          </div>
        ))}
      </div>

      {/* Episodes List */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold font-display text-neutral-950 border-b border-black/10 pb-3">
          Latest Episodes Across All Shows
        </h2>

        <div className="space-y-4">
          {PODCASTS.map((episode) => (
            <div
              key={episode.id}
              className="group p-5 rounded-2xl bg-white border border-black/10 hover:border-black/30 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all"
            >
              <div className="flex items-center gap-4">
                <img
                  src={episode.artworkUrl}
                  alt={episode.showName}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-black/5"
                />

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                    <span className="font-bold text-orange-600 uppercase">{episode.showName}</span>
                    <span>·</span>
                    <span>Season {episode.season}, Ep {episode.episode}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {episode.duration}</span>
                  </div>

                  <h3 
                    onClick={() => onNavigateToEpisode(episode.slug)}
                    className="font-bold text-sm sm:text-base text-neutral-950 group-hover:text-orange-600 cursor-pointer transition-colors leading-snug"
                  >
                    {episode.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-1 max-w-2xl">
                    {episode.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-end">
                <button
                  onClick={() => onNavigateToEpisode(episode.slug)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors"
                >
                  Show Notes
                </button>

                <button
                  onClick={() => onPlayEpisode(episode)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-transform hover:scale-105"
                >
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  <span>Play ({episode.duration})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
