import React, { useState } from 'react';
import { ArrowLeft, Clock, Eye, Share2, Check, FileText, ShieldCheck, HardDrive } from 'lucide-react';
import { VideoPost } from '../../types';
import { VIDEOS } from '../../data/mockData';
import { YouTubeIcon } from '../common/SocialIcons';
import { SocialFollowBar } from '../common/SocialFollowBar';
import { ArticleShareBar } from '../common/ArticleShareBar';
import { HANGOUT_SOCIAL_LINKS } from '../../data/socialLinks';

interface VideoSingleViewProps {
  video: VideoPost;
  onBack: () => void;
  onSelectVideo: (slug: string) => void;
}

export const VideoSingleView: React.FC<VideoSingleViewProps> = ({
  video,
  onBack,
  onSelectVideo
}) => {
  const [copied, setCopied] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const related = VIDEOS.filter(v => v.id !== video.id);

  return (
    <div className="bg-[#0F1014] text-white min-h-screen py-8 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Video Hub</span>
        </button>

        {/* Video Player */}
        <div className="rounded-2xl overflow-hidden bg-black aspect-video border border-white/10 shadow-2xl">
          <video
            controls
            autoPlay
            poster={video.posterUrl}
            src={video.videoUrl}
            className="w-full h-full object-contain"
          >
            Your browser does not support HTML5 video.
          </video>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Info (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-white/10 pb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F] block mb-2">
                {video.category} · HANGOUT WATCH ORIGINAL
              </span>
              <h1 className="text-2xl sm:text-4xl font-black font-display text-white mb-4 leading-tight">
                {video.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {video.duration}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {video.views}</span>
                  <span>·</span>
                  <span>Reported by {video.author.name}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={HANGOUT_SOCIAL_LINKS.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FF0000] hover:bg-red-700 text-white font-bold text-xs transition-transform hover:scale-102 shadow-md"
                    title="Subscribe to Hangout GH on YouTube"
                    aria-label="Subscribe to Hangout GH on YouTube (opens in new tab)"
                  >
                    <YouTubeIcon className="w-3.5 h-3.5" />
                    <span>Subscribe @hangoutgh</span>
                  </a>

                  <ArticleShareBar 
                    title={video.title} 
                    excerpt={video.description} 
                    variant="inline" 
                  />
                </div>
              </div>

              {/* Host Server Disk Conservation Badge */}
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 font-semibold text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Host Disk Footprint: {video.storageInfo?.originServerDiskUsed || '0 MB (CDN Edge)'}</span>
                </span>
                <span className="text-neutral-500">·</span>
                <span className="text-neutral-400 text-[11px] font-mono">
                  Codec: {video.storageInfo?.codec || 'H.264 FastStart'} ({video.storageInfo?.resolutionOrBitrate || '1080p'})
                </span>
                <span className="text-neutral-500">·</span>
                <span className="text-emerald-400/90 text-[11px]">
                  {video.storageInfo?.diskSavedMb ? `${video.storageInfo.diskSavedMb} MB Server Disk Preserved` : 'Direct Edge Stream'}
                </span>
              </div>
            </div>

            <div className="text-sm text-neutral-300 leading-relaxed font-sans space-y-4">
              <p>{video.description}</p>
            </div>

            {/* Transcript Drawer */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-orange-400" />
                  <span>Verified Video Transcript & Timestamps</span>
                </h3>
                <button
                  onClick={() => setShowTranscript(!showTranscript)}
                  className="text-xs text-orange-400 hover:underline"
                >
                  {showTranscript ? 'Collapse' : 'Expand'}
                </button>
              </div>

              {showTranscript && (
                <pre className="whitespace-pre-wrap font-mono text-xs text-neutral-300 leading-relaxed bg-black/40 p-4 rounded-xl border border-white/5 max-h-60 overflow-y-auto">
                  {video.transcript || 'Video transcript is currently being finalized.'}
                </pre>
              )}
            </div>
          </div>

          {/* Related Videos (Col 4) */}
          <aside className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 border-b border-white/10 pb-2">
              More on Hangout Watch
            </h3>
            <div className="space-y-4">
              {related.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => onSelectVideo(rel.slug)}
                  className="group cursor-pointer flex gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
                >
                  <img
                    src={rel.posterUrl}
                    alt=""
                    className="w-24 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase text-orange-400 block">
                      {rel.category}
                    </span>
                    <h4 className="font-bold text-xs text-white group-hover:text-orange-300 line-clamp-2">
                      {rel.title}
                    </h4>
                    <span className="text-[10px] text-neutral-400">{rel.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
