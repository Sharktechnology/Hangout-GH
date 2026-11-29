import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Volume2, 
  VolumeX, 
  X, 
  FileText, 
  Maximize2 
} from 'lucide-react';
import { PodcastEpisode } from '../../types';

interface AudioPlayerBarProps {
  currentTrack: PodcastEpisode | null;
  onClose: () => void;
  onNavigateToEpisode?: (slug: string) => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  currentTrack,
  onClose,
  onNavigateToEpisode
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(100);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = playbackSpeed;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [currentTrack]);

  if (!currentTrack) return null;

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const skipTime = (seconds: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(audioRef.current.currentTime + seconds, duration));
    }
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextIdx];
    setPlaybackSpeed(newSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        preload="metadata"
      />

      {/* Transcript Drawer Modal */}
      {showTranscript && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">Audio Transcript</span>
                <h3 className="font-bold text-gray-900 text-lg leading-snug">{currentTrack.title}</h3>
              </div>
              <button 
                onClick={() => setShowTranscript(false)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-4 overflow-y-auto space-y-4 text-sm text-gray-700 leading-relaxed font-mono">
              <pre className="whitespace-pre-wrap font-sans text-gray-800 text-sm">
                {currentTrack.transcript || 'Full transcript currently being processed by the Hangout GH audio editorial desk.'}
              </pre>
            </div>
            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowTranscript(false)}
                className="px-4 py-2 text-xs font-semibold rounded bg-gray-900 text-white"
              >
                Close Transcript
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sticky Player Bar */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#121316] text-white border-t border-white/10 shadow-2xl px-4 py-3"
        role="region"
        aria-label="Hangout Listen Audio Player"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Episode Info */}
          <div className="flex items-center gap-3 w-full sm:w-1/3 min-w-0">
            <img 
              src={currentTrack.artworkUrl} 
              alt={currentTrack.showName} 
              className="w-12 h-12 rounded object-cover shrink-0 border border-white/10 shadow-sm"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] text-orange-400 font-semibold tracking-wider uppercase">
                <span>{currentTrack.showName}</span>
                {currentTrack.episode && <span>· Ep {currentTrack.episode}</span>}
              </div>
              <p 
                onClick={() => onNavigateToEpisode && onNavigateToEpisode(currentTrack.slug)}
                className="text-xs sm:text-sm font-bold text-white truncate cursor-pointer hover:underline"
                title={currentTrack.title}
              >
                {currentTrack.title}
              </p>
            </div>
          </div>

          {/* Central Playback Controls */}
          <div className="flex flex-col items-center w-full sm:w-2/5 gap-1.5">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => skipTime(-15)}
                className="text-gray-400 hover:text-white p-1 transition-colors"
                title="Rewind 15 seconds"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-[#FF5A1F] hover:bg-orange-600 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>

              <button 
                onClick={() => skipTime(15)}
                className="text-gray-400 hover:text-white p-1 transition-colors"
                title="Forward 15 seconds"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            {/* Scrubber & Time */}
            <div className="w-full flex items-center gap-2 text-[11px] text-gray-400 font-mono">
              <span>{formatTime(currentTime)}</span>
              <input 
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#FF5A1F]"
              />
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Utility Tools */}
          <div className="flex items-center justify-end gap-3 w-full sm:w-1/4">
            <button
              onClick={cycleSpeed}
              className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-gray-200 transition-colors"
              title="Playback Speed"
            >
              {playbackSpeed}x
            </button>

            <button
              onClick={() => setShowTranscript(true)}
              className="text-gray-400 hover:text-white p-1 transition-colors"
              title="View Transcript"
            >
              <FileText className="w-4 h-4" />
            </button>

            <button
              onClick={toggleMute}
              className="text-gray-400 hover:text-white p-1 transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {onNavigateToEpisode && (
              <button
                onClick={() => onNavigateToEpisode(currentTrack.slug)}
                className="text-gray-400 hover:text-white p-1 transition-colors"
                title="Episode Page"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-1 transition-colors ml-2"
              title="Close player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
