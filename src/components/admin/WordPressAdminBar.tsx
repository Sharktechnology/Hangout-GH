import React from 'react';
import { 
  Sliders, 
  Plus, 
  Edit3, 
  LogOut, 
  ExternalLink, 
  Eye, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  Lock, 
  CheckCircle2,
  FileText,
  Bot
} from 'lucide-react';
import { ViewType, Article } from '../../types';
import { HangoutLogo } from '../layout/HangoutLogo';

interface WordPressAdminBarProps {
  currentView: ViewType;
  currentArticle?: Article;
  onNavigate: (view: ViewType, param?: string) => void;
  onOpenAdminDrawer: () => void;
  onOpenEditModal: (article?: Article) => void;
  onSignOut: () => void;
  liveVisitors?: number;
}

export const WordPressAdminBar: React.FC<WordPressAdminBarProps> = ({
  currentView,
  currentArticle,
  onNavigate,
  onOpenAdminDrawer,
  onOpenEditModal,
  onSignOut,
  liveVisitors = 2486
}) => {
  return (
    <div className="bg-[#1D2327] text-[#c3c4c7] border-b border-[#3c434a] text-xs h-9 px-4 flex items-center justify-between sticky top-0 z-50 font-sans shadow-md select-none">
      {/* Left section: WordPress Branding & Contextual Edit Tools */}
      <div className="flex items-center gap-4">
        {/* WordPress / Hangout GH Site Identity */}
        <div className="flex items-center gap-2 pr-3 border-r border-[#3c434a]">
          <HangoutLogo className="w-4 h-4 shrink-0" />
          <span className="font-bold text-white text-[11px] tracking-tight">Hangout GH</span>
          <span className="text-[9px] font-mono bg-orange-600/40 text-orange-400 px-1.5 py-0.2 rounded font-bold">
            ADMIN
          </span>
        </div>

        {/* Dashboard Link */}
        <button
          onClick={() => onNavigate('dashboard')}
          className={`flex items-center gap-1.5 px-2 py-1 rounded transition-colors text-[11px] ${
            currentView === 'dashboard'
              ? 'bg-[#2271b1] text-white font-bold'
              : 'hover:text-white hover:bg-white/10'
          }`}
          title="Open WordPress Executive CMS Dashboard"
        >
          <Sliders className="w-3 h-3 text-orange-400" />
          <span>Dashboard</span>
        </button>

        {/* Dedicated HANGOUT GH AI NEWSROOM Button */}
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#FF5A1F]/20 hover:bg-[#FF5A1F]/30 text-orange-400 hover:text-orange-300 font-bold transition-all text-[11px] border border-orange-500/30"
          title="Open HANGOUT GH AI NEWSROOM - Automated Discovery & Editorial Engine"
        >
          <Bot className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
          <span>AI Newsroom</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
        </button>

        {/* Quick Settings Drawer */}
        <button
          onClick={onOpenAdminDrawer}
          className="hover:text-white hover:bg-white/10 px-2 py-1 rounded transition-colors text-[11px] flex items-center gap-1"
          title="Customize modules, ads, and breaking ticker"
        >
          <span>Customize Site</span>
        </button>

        {/* + New Post / Story */}
        <button
          onClick={() => onNavigate('dashboard')}
          className="hover:text-white hover:bg-white/10 px-2 py-1 rounded transition-colors text-[11px] flex items-center gap-1 text-emerald-400 font-semibold"
          title="Create New Post with All Categories & Media"
        >
          <Plus className="w-3 h-3" />
          <span>New Post</span>
        </button>

        {/* DYNAMIC EDIT CURRENT PAGE / STORY BUTTON */}
        {currentView === 'article' && currentArticle && (
          <button
            onClick={() => onOpenEditModal(currentArticle)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#2271b1] hover:bg-[#135e96] text-white font-bold text-[11px] transition-colors shadow-xs animate-pulse"
            title="Edit this article title, category, image, video, and content live on the front-end"
          >
            <Edit3 className="w-3 h-3" />
            <span>Edit This Story (Front-End)</span>
          </button>
        )}

        {currentView === 'home' && (
          <button
            onClick={() => onOpenEditModal(currentArticle)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-semibold text-[11px] transition-colors"
            title="Edit the front page lead story live"
          >
            <Edit3 className="w-3 h-3 text-orange-400" />
            <span>Edit Front Page Story</span>
          </button>
        )}
      </div>

      {/* Right section: Live Telemetry & Admin Profile / Sign Out */}
      <div className="flex items-center gap-3">
        {/* Live Readers Badge */}
        <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>{liveVisitors.toLocaleString()} Live</span>
        </div>

        {/* Admin User Info */}
        <span className="hidden md:inline text-[11px] text-[#8c8f94]">
          Howdy, <strong className="text-white">David Ocloo</strong>
        </span>

        {/* Sign Out / Exit Admin Mode */}
        <button
          onClick={onSignOut}
          className="flex items-center gap-1 px-2 py-1 rounded text-[11px] text-neutral-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
          title="Sign out of staff session and lock CMS from public view"
        >
          <LogOut className="w-3 h-3" />
          <span>Exit Admin</span>
        </button>
      </div>
    </div>
  );
};
