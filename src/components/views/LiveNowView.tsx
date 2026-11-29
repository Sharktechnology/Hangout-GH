import React, { useState } from 'react';
import { Radio, Users, Calendar, ArrowRight, Share2, Check, Clock, MessageSquare, Send } from 'lucide-react';
import { LiveBroadcast } from '../../types';
import { LIVE_BROADCAST } from '../../data/mockData';

interface LiveNowViewProps {
  broadcast: LiveBroadcast;
  onNavigateToCoverage: () => void;
}

export const LiveNowView: React.FC<LiveNowViewProps> = ({
  broadcast,
  onNavigateToCoverage
}) => {
  const [copied, setCopied] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ user: string; text: string; time: string }>>([
    { user: 'Kweku A.', text: 'Streaming loud and clear from Kumasi! Huge turnout at the Grand Arena.', time: '07:12' },
    { user: 'Esi London', text: 'Watching from Brixton. Amazing to see diaspora funds being deployed into local creative infrastructure.', time: '07:14' },
    { user: 'Malik Lagos', text: 'Accra and Lagos creative sectors collaborating is the real AfCFTA win.', time: '07:16' }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages([
      ...chatMessages,
      { user: 'You (Audience)', text: inputMsg.trim(), time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setInputMsg('');
  };

  return (
    <div className="bg-[#0F1014] text-white min-h-screen py-8 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600 text-[10px] font-black uppercase tracking-wider text-white shadow-sm">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>ON AIR NOW</span>
              </span>
              <span className="text-xs text-neutral-400 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-red-400" />
                <span>{broadcast.viewersCount}</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-display text-white">
              {broadcast.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateToCoverage}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
            >
              Live-Blog Timeline
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-xl border border-white/20 text-neutral-300 hover:text-white transition-colors"
              title="Share Stream"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Video Player & Live Chat Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Broadcast Player (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl overflow-hidden bg-black aspect-video border border-red-500/30 shadow-2xl relative">
              <video
                controls
                autoPlay
                poster={broadcast.posterUrl}
                src={broadcast.streamUrl}
                className="w-full h-full object-contain"
              >
                Your browser does not support HTML5 video.
              </video>
              <div className="absolute top-4 left-4 bg-red-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                <Radio className="w-3 h-3 animate-pulse" />
                <span>LIVE FEED · ACCRA AICC</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <h3 className="font-bold text-base text-white">Broadcast Overview</h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
                {broadcast.description}
              </p>
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-orange-400" /> Started at 08:00 GMT</span>
                <span>·</span>
                <span>Direct Feed: High Definition 1080p HLS</span>
                <span>·</span>
                <span>Broadcasting from Accra, Ghana</span>
              </div>
            </div>
          </div>

          {/* Live Chat & Audience Hub (Col 4) */}
          <div className="lg:col-span-4 bg-white/5 rounded-2xl border border-white/10 p-5 flex flex-col h-[520px]">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-orange-400" />
                <h3 className="font-bold text-xs uppercase tracking-wider text-white">Live Audience Chat</h3>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>

            {/* Chat stream */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs space-y-0.5">
                  <div className="flex items-center justify-between text-[10px] text-neutral-400">
                    <span className="font-bold text-orange-400">{msg.user}</span>
                    <span>{msg.time}</span>
                  </div>
                  <p className="text-neutral-200">{msg.text}</p>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendChat} className="pt-3 border-t border-white/10 flex gap-2">
              <input
                type="text"
                placeholder="Join the live conversation..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 bg-black/60 border border-white/20 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-[#FF5A1F] hover:bg-orange-600 text-white"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Upcoming Plenary Schedule */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
            <Calendar className="w-4 h-4 text-orange-400" />
            <span>Upcoming Sessions Today</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-[10px] text-orange-400 font-mono">11:30 GMT</span>
              <h4 className="font-bold text-white">Panel: AfCFTA Intellectual Property & Sovereign Royalties</h4>
              <p className="text-neutral-400 text-[11px]">Featuring ministers of trade from Ghana, Nigeria, and Kenya.</p>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-[10px] text-orange-400 font-mono">14:00 GMT</span>
              <h4 className="font-bold text-white">Keynote: The Sovereign African AI Cloud</h4>
              <p className="text-neutral-400 text-[11px]">Showcasing localized compute clusters and indigenous models.</p>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-[10px] text-orange-400 font-mono">16:30 GMT</span>
              <h4 className="font-bold text-white">Closing Gala: The Black Star Cultural Honors</h4>
              <p className="text-neutral-400 text-[11px]">Live musical performances and lifetime achievement presentations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
