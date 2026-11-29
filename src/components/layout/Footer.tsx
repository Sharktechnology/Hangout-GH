import React, { useState } from 'react';
import { 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Download, 
  Sliders, 
  CheckCircle2, 
  ExternalLink,
  Lock
} from 'lucide-react';
import { ViewType, SiteSettings } from '../../types';
import { addSubscriber } from '../../services/storageService';
import { HangoutLogo } from './HangoutLogo';
import { SocialFollowBar } from '../common/SocialFollowBar';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (view: ViewType, param?: string) => void;
  onOpenAdmin: () => void;
  onOpenStaffLogin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  settings, 
  onNavigate, 
  onOpenAdmin,
  onOpenStaffLogin
}) => {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const res = addSubscriber(email, ['Hangout Daily Brief']);
    setFeedback(res.message);
    if (res.success) setEmail('');
    setTimeout(() => setFeedback(null), 4000);
  };

  return (
    <footer className="bg-[#0F1014] text-white border-t border-white/10 mt-20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer Banner: Newsletter & Brand Direction */}
        <div className="pb-12 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <HangoutLogo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 drop-shadow-md" />
              <div className="flex items-baseline gap-1">
                <span className="font-brand font-black text-2xl tracking-tighter text-white">HANGOUT</span>
                <span className="font-brand font-black text-2xl tracking-tighter text-[#FF5A1F]">GH</span>
              </div>
            </div>
            <p className="text-lg text-neutral-300 font-serif italic mb-2">
              "{settings.tagline}"
            </p>
            <p className="text-xs text-neutral-400 max-w-lg leading-relaxed">
              Ghana's premier multimedia publishing platform and WordPress publishing ecosystem. Serving Ghana, the African continent, and the global diaspora with high-impact journalism, entertainment, culture, podcasts, and video.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white/5 p-6 rounded-2xl border border-white/10">
            <h4 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-400" />
              <span>Get The Hangout Daily Brief</span>
            </h4>
            <p className="text-xs text-neutral-400 mb-3">
              Essential morning dispatch delivered to 45,000+ pan-African leaders, creators, and entrepreneurs.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 bg-black/60 border border-white/20 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#FF5A1F] hover:bg-orange-600 rounded-lg text-xs font-bold text-white shrink-0 flex items-center gap-1 transition-colors"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {feedback && (
              <p className="text-[11px] text-orange-300 mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {feedback}
              </p>
            )}
          </div>
        </div>

        {/* Dedicated Follow Hangout GH Section */}
        <div className="py-8 border-b border-white/10">
          <SocialFollowBar variant="footer" context="footer_main" />
        </div>

        {/* Multi-Column Sitemap: Covers All 25 Required Platform Pages */}
        <div className="py-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-xs border-b border-white/10">
          {/* Col 1: Editorial Sections */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Editorial Desk</h5>
            <ul className="space-y-2.5 text-neutral-300">
              <li>
                <button onClick={() => onNavigate('category', 'ghana-news')} className="hover:text-white transition-colors">
                  Ghana News
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'africa-news')} className="hover:text-white transition-colors">
                  Africa News
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'diaspora')} className="hover:text-white transition-colors">
                  Diaspora Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'entertainment')} className="hover:text-white transition-colors">
                  Entertainment & Cinema
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'music')} className="hover:text-white transition-colors">
                  Music & Sound
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'tourism')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="text-emerald-400">●</span>
                  <span>Tourism & Travel Landmarks</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'business-economy')} className="hover:text-white transition-colors">
                  Business & Markets
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', 'technology-innovation')} className="hover:text-white transition-colors">
                  Technology & Startups
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Multimedia & Formats */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Multimedia Hubs</h5>
            <ul className="space-y-2.5 text-neutral-300">
              <li>
                <button onClick={() => onNavigate('story-mode')} className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Hangout Story Mode</span>
                  <span className="text-[9px] bg-orange-500/20 text-orange-400 px-1 rounded">ORIGINAL</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('watch-hub')} className="hover:text-white transition-colors">
                  Hangout Watch (Video)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('video-single', 'inside-accra-sound-labs')} className="hover:text-white transition-colors">
                  Featured Mini-Doc
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('listen-hub')} className="hover:text-white transition-colors">
                  Hangout Listen (Podcasts)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('podcast-single', 'the-hangout-brief-ep-42')} className="hover:text-white transition-colors">
                  The Daily Brief Audio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('photo-essay')} className="hover:text-white transition-colors">
                  Photo Essay Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('store')} className="hover:text-white transition-colors flex items-center gap-1.5 text-orange-400 font-bold">
                  <span>Hangout GH Store</span>
                  <span className="text-[9px] bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded font-mono">BATCH 01</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Live & Breaking */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Live & Real-Time</h5>
            <ul className="space-y-2.5 text-neutral-300">
              <li>
                <button onClick={() => onNavigate('live-now')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span>Live Now Broadcast</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('live-coverage')} className="hover:text-white transition-colors">
                  Live Coverage Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('breaking-archive')} className="hover:text-white transition-colors">
                  Breaking News Archive
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('topic-hub', 'afrobeats-renaissance')} className="hover:text-white transition-colors">
                  Topic Hubs (Curated)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('author', 'ama-agyeman')} className="hover:text-white transition-colors">
                  Author Profile Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('discover')} className="hover:text-white transition-colors">
                  Hangout Discover (AI)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate & Standards */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-4">Newsroom & Trust</h5>
            <ul className="space-y-2.5 text-neutral-300">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Hangout GH
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('editorial-standards')} className="hover:text-white transition-colors">
                  Editorial Standards & Fact-Check
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Contact & Tip Submissions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('newsletter')} className="hover:text-white transition-colors">
                  Newsletter Subscriptions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy-policy')} className="hover:text-white transition-colors">
                  Privacy Policy (Data Protection)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms-of-use')} className="hover:text-white transition-colors">
                  Terms of Service & Licensing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('404')} className="hover:text-neutral-400 text-neutral-500 transition-colors">
                  404 Error Template Preview
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: WordPress Architecture & Downloads */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-widest text-orange-400 mb-4">WordPress Platform</h5>
            <p className="text-[11px] text-neutral-400 mb-3 leading-relaxed">
              Genuine full WordPress theme and companion plugin suite ready for direct deployment.
            </p>
            <div className="space-y-2">
              <button
                onClick={() => onNavigate('wp-exporter')}
                className="w-full text-left p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-orange-500 transition-colors flex items-center justify-between group"
              >
                <div>
                  <span className="block font-bold text-white text-xs group-hover:text-orange-400 transition-colors">WP Theme &amp; Plugin</span>
                  <span className="text-[10px] text-neutral-400">Download ZIPs, Gutenberg &amp; Engine</span>
                </div>
                <Download className="w-3.5 h-3.5 text-orange-400" />
              </button>

              <button
                onClick={() => onNavigate('store')}
                className="w-full text-left p-2.5 rounded-xl bg-neutral-900/60 border border-neutral-800/80 hover:border-white/20 transition-colors flex items-center justify-between"
              >
                <div>
                  <span className="block text-xs font-semibold text-neutral-300">Official Merch Store</span>
                  <span className="text-[10px] text-neutral-500">Apparel, Hoodies &amp; Heritage Gear</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Baseline Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Hangout GH Media Group. All rights reserved. Powered by WordPress &amp; Next-Gen Multimedia Architecture.</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-neutral-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>WCAG 2.2 AA Accessible · SSL Certified</span>
            </span>
            <span>·</span>
            <span>Accra · Kumasi · Tamale · London · Atlanta</span>
            {onOpenStaffLogin && (
              <>
                <span>·</span>
                <button
                  onClick={onOpenStaffLogin}
                  className="flex items-center gap-1 text-neutral-600 hover:text-neutral-400 transition-colors text-[11px]"
                  title="Staff & Editorial CMS Access (Restricted)"
                >
                  <Lock className="w-2.5 h-2.5" />
                  <span>Staff Portal</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
