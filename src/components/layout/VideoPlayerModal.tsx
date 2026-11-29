import React, { useState } from 'react';
import { X, Play, Clock, Eye, FileText, Share2, Check } from 'lucide-react';
import { VideoPost } from '../../types';

interface VideoPlayerModalProps {
  video: VideoPost | null;
  onClose: () => void;
  onNavigateToVideoPage?: (slug: string) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  onClose,
  onNavigateToVideoPage
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'transcript'>('info');
  const [copied, setCopied] = useState(false);

  if (!video) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.origin + '/watch/' + video.slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#121316] text-white rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col my-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#FF5A1F] px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20">
              HANGOUT WATCH
            </span>
            <span className="text-xs text-neutral-400">· {video.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Close video"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Player Area */}
        <div className="relative w-full bg-black aspect-video">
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

        {/* Video Meta & Tabs */}
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display leading-tight text-white mb-2">
                {video.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {video.duration}</span>
                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {video.views}</span>
                <span>By {video.author.name}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Link Copied' : 'Share'}</span>
              </button>
              {onNavigateToVideoPage && (
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToVideoPage(video.slug);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#FF5A1F] hover:bg-orange-600 text-xs font-semibold text-white transition-colors"
                >
                  Full Video Page
                </button>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 pt-4 border-b border-white/10 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('info')}
              className={`pb-2 border-b-2 transition-colors ${activeTab === 'info' ? 'border-[#FF5A1F] text-white' : 'border-transparent text-neutral-400 hover:text-white'}`}
            >
              Overview & Details
            </button>
            <button
              onClick={() => setActiveTab('transcript')}
              className={`pb-2 border-b-2 transition-colors ${activeTab === 'transcript' ? 'border-[#FF5A1F] text-white' : 'border-transparent text-neutral-400 hover:text-white'}`}
            >
              Full Transcript & Timestamps
            </button>
          </div>

          <div className="pt-4 text-sm text-neutral-300 leading-relaxed max-h-48 overflow-y-auto">
            {activeTab === 'info' ? (
              <div>
                <p>{video.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {video.tags.map(tag => (
                    <span key={tag} className="text-xs text-neutral-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <pre className="whitespace-pre-wrap font-sans text-xs text-neutral-200 leading-loose">
                {video.transcript || 'Transcript currently undergoing linguistic verification.'}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
