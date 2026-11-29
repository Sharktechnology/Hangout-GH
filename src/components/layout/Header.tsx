import React, { useState } from 'react';
import { 
  Search, 
  Menu, 
  X, 
  Tv, 
  Headphones, 
  Radio, 
  Sparkles, 
  Sliders, 
  Download, 
  Globe, 
  BookOpen,
  Compass,
  ShoppingBag,
  ShieldCheck,
  Mail,
  Gem
} from 'lucide-react';
import { SiteSettings, ViewType, CategoryInfo } from '../../types';
import { CATEGORIES } from '../../data/mockData';
import { HangoutLogo } from './HangoutLogo';
import { SocialFollowBar } from '../common/SocialFollowBar';

interface HeaderProps {
  settings: SiteSettings;
  currentView: ViewType;
  selectedCategory?: string;
  onNavigate: (view: ViewType, categorySlug?: string) => void;
  onOpenAdmin: () => void;
  onOpenAdminToTab?: (tab: 'general' | 'social' | 'breaking' | 'modules' | 'ads' | 'subscribers' | 'storage' | 'security') => void;
  onOpenSearch: () => void;
  onOpenIntro?: () => void;
  cartCount?: number;
  onOpenCart?: () => void;
  isStaffAuthenticated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  currentView,
  selectedCategory,
  onNavigate,
  onOpenAdmin,
  onOpenAdminToTab,
  onOpenSearch,
  onOpenIntro,
  cartCount = 0,
  onOpenCart,
  isStaffAuthenticated = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/10 transition-colors">
      {/* Top Utility Bar */}
      <div className="bg-[#121316] text-white text-[11px] py-1.5 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-neutral-300">
            <span className="flex items-center gap-1.5 font-medium">
              <Globe className="w-3.5 h-3.5 text-orange-400" />
              <span>Accra: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'GMT' })} GMT</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="text-neutral-400">GHS / USD: 15.40 · BoG Interbank</span>
            <span className="text-white/20">|</span>
            <span className="italic text-neutral-300 font-serif">"{settings.tagline}"</span>
          </div>

          <div className="flex items-center gap-3">
            <SocialFollowBar variant="header" context="header_topbar" />
            <span className="text-white/20">|</span>
            <button
              onClick={() => onNavigate('newsletter')}
              className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium transition-colors"
              title="Daily Newsletters & Editions"
            >
              <Mail className="w-3 h-3 text-orange-400" />
              <span>Newsletters</span>
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => onNavigate('store-jewelry')}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold transition-colors"
              title="Hangout GH Premium Jewelry & Accessories Department"
            >
              <Gem className="w-3 h-3 text-amber-400" />
              <span>Jewelry</span>
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => onNavigate('store')}
              className="flex items-center gap-1 text-orange-400 hover:text-orange-300 font-semibold transition-colors"
              title="Hangout GH Official Merchandise Store"
            >
              <ShoppingBag className="w-3 h-3" />
              <span>Official Store</span>
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => onNavigate('wp-exporter')}
              className="flex items-center gap-1 text-neutral-300 hover:text-white font-medium transition-colors"
              title="Download installable WordPress Theme & Plugin"
            >
              <Download className="w-3 h-3" />
              <span>WP Suite</span>
            </button>
            {isStaffAuthenticated && (
              <>
                <span className="text-white/20">|</span>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    currentView === 'dashboard'
                      ? 'bg-[#FF5A1F] text-white shadow-sm'
                      : 'bg-emerald-950/80 text-emerald-400 hover:text-white border border-emerald-500/40'
                  }`}
                  title="Staff Session Active · Open CMS Dashboard"
                >
                  <Sliders className="w-3 h-3 text-orange-400" />
                  <span>CMS Dashboard</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Masthead */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Wordmark */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="text-left group flex items-center gap-2.5 sm:gap-3"
            >
              <HangoutLogo className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform" />
              <div className="flex items-baseline gap-1">
                <span className="font-brand font-black text-2xl sm:text-3xl tracking-tighter text-black group-hover:opacity-90 transition-opacity">
                  HANGOUT
                </span>
                <span 
                  className="font-brand font-black text-2xl sm:text-3xl tracking-tighter"
                  style={{ color: settings.accentColor || '#FF5A1F' }}
                >
                  GH
                </span>
              </div>
            </button>

            <span className="hidden xl:inline-block text-[11px] font-medium text-neutral-500 pl-4 border-l border-neutral-300 max-w-[200px] leading-tight">
              Africa's Stories. Your World.
            </span>
          </div>

          {/* Quick Access Multimedia Hub Tabs */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => onNavigate('storysphere-hub')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'storysphere-hub' || currentView === 'storysphere-single'
                  ? 'bg-[#FF5A1F] text-white shadow-sm' 
                  : 'bg-orange-50/80 text-orange-950 border border-orange-200 hover:bg-orange-100'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-orange-600" />
              <span>STORYSPHERE</span>
            </button>

            <button
              onClick={() => onNavigate('story-mode')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'story-mode' 
                  ? 'bg-orange-600 text-white shadow-sm' 
                  : 'bg-orange-50 text-orange-800 hover:bg-orange-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>STORY MODE</span>
            </button>

            <button
              onClick={() => onNavigate('watch-hub')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'watch-hub' || currentView === 'video-single'
                  ? 'bg-neutral-900 text-white' 
                  : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
              }`}
            >
              <Tv className="w-3.5 h-3.5 text-orange-500" />
              <span>WATCH</span>
            </button>

            <button
              onClick={() => onNavigate('listen-hub')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'listen-hub' || currentView === 'podcast-single'
                  ? 'bg-neutral-900 text-white' 
                  : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
              }`}
            >
              <Headphones className="w-3.5 h-3.5 text-orange-500" />
              <span>LISTEN</span>
            </button>

            <button
              onClick={() => onNavigate('live-now')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'live-now' || currentView === 'live-coverage'
                  ? 'bg-red-600 text-white' 
                  : 'bg-red-50 text-red-700 hover:bg-red-100'
              }`}
            >
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE</span>
            </button>

            {/* Jewelry Department Quick Link */}
            <button
              onClick={() => onNavigate('store-jewelry')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'store-jewelry'
                  ? 'bg-amber-500 text-neutral-950 shadow-sm font-black' 
                  : 'bg-amber-950/80 text-amber-300 border border-amber-500/40 hover:bg-amber-900'
              }`}
            >
              <Gem className="w-3.5 h-3.5 text-amber-400" />
              <span>JEWELRY</span>
            </button>

            {/* Official Store Quick Link */}
            <button
              onClick={() => onNavigate('store')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentView === 'store' || currentView === 'product-single' || currentView === 'checkout'
                  ? 'bg-[#FF5A1F] text-white shadow-sm' 
                  : 'bg-neutral-900 text-white hover:bg-black'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span>STORE</span>
            </button>
          </div>

          {/* Action CTAs: Search, Cart, Discover, Admin */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button with Count Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-neutral-700 hover:text-[#FF5A1F] rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="View shopping bag"
              title="Hangout GH Store Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF5A1F] text-white text-[10px] font-bold font-mono flex items-center justify-center shadow-md animate-scaleIn">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('discover')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                currentView === 'discover'
                  ? 'border-orange-500 bg-orange-50 text-orange-900'
                  : 'border-neutral-200 hover:border-neutral-300 text-neutral-700 hover:bg-neutral-50'
              }`}
              title="Hangout Discover: AI-assisted topic & reading journey explorer"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Discover</span>
            </button>

            <button
              onClick={onOpenSearch}
              className="p-2 text-neutral-600 hover:text-black rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="Search articles and multimedia"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-neutral-800 hover:text-black rounded-xl hover:bg-neutral-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Primary Editorial Category Strip */}
        <nav 
          className="hidden lg:flex items-center gap-6 py-2.5 border-t border-black/5 overflow-x-auto text-xs font-semibold tracking-wide uppercase text-neutral-700 scrollbar-none"
          aria-label="Editorial Categories"
        >
          {CATEGORIES.map(cat => {
            const isActive = currentView === 'category' && selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => onNavigate('category', cat.slug)}
                className={`whitespace-nowrap transition-colors hover:text-orange-600 ${
                  isActive ? 'text-orange-600 font-bold border-b-2 border-orange-500 pb-0.5' : ''
                }`}
              >
                {cat.name}
              </button>
            );
          })}

          {/* Jewelry Department in category nav */}
          <button
            onClick={() => onNavigate('store-jewelry')}
            className={`whitespace-nowrap transition-colors flex items-center gap-1.5 font-bold ${
              currentView === 'store-jewelry' ? 'text-amber-600 font-black border-b-2 border-amber-500 pb-0.5' : 'text-neutral-900 hover:text-amber-600'
            }`}
          >
            <Gem className="w-3.5 h-3.5 text-amber-500" />
            <span>JEWELRY &amp; ACCESSORIES</span>
            <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono font-bold">NEW</span>
          </button>

          {/* Official Store highlighted link in category nav */}
          <button
            onClick={() => onNavigate('store')}
            className={`whitespace-nowrap transition-colors flex items-center gap-1.5 font-bold ${
              currentView === 'store' || currentView === 'product-single' ? 'text-orange-600 font-bold border-b-2 border-orange-500 pb-0.5' : 'text-neutral-900 hover:text-orange-600'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>MERCH STORE</span>
            <span className="text-[9px] bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded font-mono font-bold">PRE-ORDER</span>
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
          {/* Quick Multimedia Bar */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('watch-hub'); }}
              className="min-h-[44px] flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-900 text-white text-xs font-bold"
            >
              <Tv className="w-4 h-4 text-orange-400" />
              <span>WATCH HUB</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('listen-hub'); }}
              className="min-h-[44px] flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-100 text-neutral-900 text-xs font-bold"
            >
              <Headphones className="w-4 h-4 text-orange-500" />
              <span>LISTEN HUB</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('story-mode'); }}
              className="min-h-[44px] flex items-center justify-center gap-2 p-2.5 rounded-xl bg-orange-50 text-orange-900 text-xs font-bold"
            >
              <BookOpen className="w-4 h-4 text-orange-600" />
              <span>STORY MODE</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('live-now'); }}
              className="min-h-[44px] flex items-center justify-center gap-2 p-2.5 rounded-xl bg-red-50 text-red-700 text-xs font-bold"
            >
              <Radio className="w-4 h-4" />
              <span>LIVE BROADCAST</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('store-jewelry'); }}
              className="col-span-2 min-h-[44px] flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-amber-600 to-[#FF5A1F] text-white text-xs font-black shadow-md"
            >
              <Gem className="w-4 h-4 text-amber-300" />
              <span>JEWELRY &amp; ACCESSORIES DEPARTMENT</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('store'); }}
              className="col-span-2 min-h-[44px] flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-900 text-white text-xs font-bold border border-white/10"
            >
              <ShoppingBag className="w-4 h-4 text-[#FF5A1F]" />
              <span>HANGOUT GH APPAREL MERCH</span>
            </button>
          </div>

          <div className="space-y-1 mb-4">
            <div className="flex items-center justify-between px-2 py-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Editorial Categories</p>
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigate('store'); }}
                className="text-[11px] font-bold text-orange-600 flex items-center gap-1"
              >
                <ShoppingBag className="w-3 h-3" />
                <span>Visit Store</span>
              </button>
            </div>
            {CATEGORIES.map(cat => (
              <button
                key={cat.slug}
                onClick={() => { setMobileMenuOpen(false); onNavigate('category', cat.slug); }}
                className="w-full min-h-[44px] text-left px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-50 rounded-xl flex items-center justify-between"
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Official Social Handles */}
          <SocialFollowBar variant="drawer" context="mobile_drawer" />

          <div className="pt-4 border-t border-neutral-100 space-y-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('store'); }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 p-2.5 rounded-xl bg-neutral-900 text-white text-xs font-bold"
            >
              <ShoppingBag className="w-4 h-4 text-orange-400" />
              <span>Official Merch Store (Pre-Orders)</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('newsletter'); }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 p-2 rounded-xl border border-neutral-300 text-neutral-800 text-xs font-medium"
            >
              <Mail className="w-4 h-4 text-orange-600" />
              <span>Subscribe to Newsletters</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('wp-exporter'); }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 p-2 rounded-xl bg-orange-50 text-orange-700 border border-orange-200 text-xs font-bold"
            >
              <Download className="w-4 h-4 text-orange-600" />
              <span>WordPress Theme &amp; Plugin Exporter</span>
            </button>
            {isStaffAuthenticated && (
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigate('dashboard'); }}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-500/40 text-xs font-bold"
              >
                <Sliders className="w-4 h-4 text-emerald-400" />
                <span>Staff CMS Dashboard &amp; Demo Import</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
