import React, { useState } from 'react';
import { ArrowLeft, Play, Clock, Share2, Check, FileText, ShieldCheck } from 'lucide-react';
import { PodcastEpisode } from '../../types';
import { ArticleShareBar } from '../common/ArticleShareBar';
import { SocialFollowBar } from '../common/SocialFollowBar';

interface PodcastSingleViewProps {
  episode: PodcastEpisode;
  onBack: () => void;
  onPlayEpisode: (episode: PodcastEpisode) => void;
}

export const PodcastSingleView: React.FC<PodcastSingleViewProps> = ({
  episode,
  onBack,
  onPlayEpisode
}) => {
  const [copied, setCopied] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn space-y-8">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Listen Hub</span>
      </button>

      {/* Episode Hero */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm flex flex-col sm:flex-row items-center gap-8">
        <img
          src={episode.artworkUrl}
          alt={episode.showName}
          className="w-44 h-44 rounded-2xl object-cover shrink-0 shadow-lg border border-black/10"
        />

        <div className="space-y-3 flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-neutral-500">
            <span className="font-bold text-orange-600 uppercase tracking-wider">{episode.showName}</span>
            <span>·</span>
            <span>Season {episode.season}, Episode {episode.episode}</span>
            <span>·</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {episode.duration}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black font-display text-neutral-950 leading-tight">
            {episode.title}
          </h1>

          <p className="text-xs text-neutral-600">
            Hosted by <strong>{episode.host.name}</strong> ({episode.host.role})
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
            <button
              onClick={() => onPlayEpisode(episode)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-transform hover:scale-105"
            >
              <Play className="w-4 h-4 fill-current ml-0.5" />
              <span>Listen Now ({episode.duration})</span>
            </button>

            <ArticleShareBar 
              title={episode.title} 
              excerpt={episode.description} 
              variant="inline" 
            />
          </div>

          {/* Host Server Audio Optimization Badge */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2 border-t border-black/5 text-[11px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Host Disk: {episode.storageInfo?.originServerDiskUsed || '11.4 MB (Raw WAV purged)'}</span>
            </span>
            <span>·</span>
            <span>{episode.storageInfo?.codec || '96k Voice MP3'} ({episode.storageInfo?.resolutionOrBitrate || '96 kbps'})</span>
            <span>·</span>
            <span className="text-emerald-700 font-medium">
              -{episode.storageInfo?.percentSaved || 93}% Server Space Used
            </span>
          </div>
        </div>
      </div>

      {/* Show Notes */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/10 shadow-sm space-y-6">
        <h2 className="text-lg font-bold font-display text-neutral-950 border-b border-black/10 pb-3">
          Episode Overview & Show Notes
        </h2>

        <div className="text-sm text-neutral-700 leading-relaxed font-sans space-y-4">
          <p>{episode.description}</p>
          <p>
            In this edition of {episode.showName}, {episode.host.name} unpacks key policy nuances, cultural intersections, and audience questions submitted through the Hangout GH newsroom.
          </p>
        </div>

        {/* Transcript Box */}
        <div className="pt-6 border-t border-neutral-200 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-orange-600" />
              <span>Full Audio Transcript & Chapters</span>
            </h3>
            <button
              onClick={() => setShowTranscript(!showTranscript)}
              className="text-xs text-orange-600 hover:underline"
            >
              {showTranscript ? 'Hide' : 'Show'}
            </button>
          </div>

          {showTranscript && (
            <pre className="whitespace-pre-wrap font-mono text-xs text-neutral-700 leading-relaxed bg-[#FAF8F5] p-5 rounded-2xl border border-neutral-200 max-h-72 overflow-y-auto">
              {episode.transcript || 'Episode transcript is being processed.'}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
