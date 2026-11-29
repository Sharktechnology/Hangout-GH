import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  MapPin, 
  Phone, 
  FileText, 
  CheckCircle2, 
  ArrowLeft, 
  Search, 
  Send, 
  Lock 
} from 'lucide-react';
import { ViewType } from '../../types';
import { ARTICLES } from '../../data/mockData';
import { HangoutLogo } from '../common/HangoutLogo';
import { SocialFollowBar } from '../common/SocialFollowBar';
import { inspectAndSanitizeInput, verifyHoneypot } from '../../services/securityService';

interface StaticPageProps {
  onBack: () => void;
  onNavigate?: (view: ViewType, param?: string) => void;
}

// 20. About Hangout GH
export const AboutView: React.FC<StaticPageProps> = ({ onBack }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn space-y-10">
    <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black">
      <ArrowLeft className="w-4 h-4" /> <span>Back</span>
    </button>
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-neutral-200 pb-8">
      <div className="space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-orange-600">WHO WE ARE</span>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950">About Hangout GH</h1>
        <p className="text-xl font-serif italic text-neutral-700">"Africa's Stories. Your World."</p>
      </div>
      <div className="shrink-0 p-3 bg-white rounded-2xl border border-neutral-200 shadow-sm">
        <HangoutLogo variant="badge" height={100} showTagline={false} />
      </div>
    </div>
    <div className="prose text-base text-neutral-700 leading-relaxed space-y-6">
      <p>
        Hangout GH is a next-generation multimedia publishing platform and journalism institution headquartered in Accra, Ghana, with editorial correspondents across Kumasi, Lagos, Nairobi, London, Atlanta, and Toronto.
      </p>
      <p>
        Founded to transcend conventional headlines, Hangout GH documents the intellectual, creative, and technological renaissance sweeping Ghana, the African continent, and the global African diaspora. We combine the rigorous investigation of a traditional newsroom with the cinematic production value of contemporary digital media.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8 not-prose">
        <div className="p-5 rounded-2xl bg-white border border-neutral-200">
          <span className="font-display font-black text-3xl text-orange-600">16</span>
          <h4 className="font-bold text-xs text-neutral-900 mt-1 uppercase">Ghana Regions Covered</h4>
          <p className="text-xs text-neutral-500 mt-1">Direct correspondents from Upper East to Western North.</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-neutral-200">
          <span className="font-display font-black text-3xl text-orange-600">45K+</span>
          <h4 className="font-bold text-xs text-neutral-900 mt-1 uppercase">Briefing Subscribers</h4>
          <p className="text-xs text-neutral-500 mt-1">Read by founders, ministers, and cultural ambassadors.</p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-neutral-200">
          <span className="font-display font-black text-3xl text-orange-600">100%</span>
          <h4 className="font-bold text-xs text-neutral-900 mt-1 uppercase">Independent Editorial</h4>
          <p className="text-xs text-neutral-500 mt-1">Zero state ownership. Bound by our strict Editorial Charter.</p>
        </div>
      </div>
    </div>
  </div>
);

// 21. Contact & Pitching
export const ContactView: React.FC<StaticPageProps> = ({ onBack }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', department: 'editorial', message: '' });
  const [botTrap, setBotTrap] = useState('');
  const [securityNotice, setSecurityNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityNotice(null);

    // 1. Verify honeypot canary
    if (!verifyHoneypot(botTrap, 'Contact Desk Form')) {
      setSecurityNotice('Automated bot submission flagged and quarantined by Hangout GH Security.');
      return;
    }

    // 2. Deep packet inspection for SQLi & XSS
    const nameCheck = inspectAndSanitizeInput(formData.name, 'general');
    const msgCheck = inspectAndSanitizeInput(formData.message, 'comment');

    if (!nameCheck.safe || !msgCheck.safe) {
      setSecurityNotice('Suspicious payload signature detected. WAF sanitized input and disarmed all script tags.');
      setFormData(prev => ({ ...prev, name: nameCheck.sanitized, message: msgCheck.sanitized }));
    }

    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn space-y-10">
      <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black">
        <ArrowLeft className="w-4 h-4" /> <span>Back</span>
      </button>
      <div className="space-y-3">
        <span className="text-xs font-black uppercase tracking-widest text-orange-600">GET IN TOUCH</span>
        <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950">Contact & Editorial Desks</h1>
        <p className="text-sm text-neutral-600">Reach out to our journalists, submit confidential news tips, or explore media partnerships.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200 shadow-sm">
          {submitted ? (
            <div className="p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="font-bold text-lg text-neutral-900">Message Dispatched</h3>
              <p className="text-xs text-neutral-600">Thank you for contacting Hangout GH. An editor will review your submission within one business day.</p>
              {securityNotice && (
                <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-mono">
                  {securityNotice}
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Invisible Bot Honeypot Trap */}
              <input
                type="text"
                name="waf_bot_honeypot"
                value={botTrap}
                onChange={e => setBotTrap(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {securityNotice && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs">
                  {securityNotice}
                </div>
              )}

              <div>
                <label className="block font-bold text-neutral-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Target Department</label>
                <select
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:border-orange-500"
                >
                  <option value="editorial">Editorial Desk & Pitching</option>
                  <option value="tips">Confidential News Tip / Whistleblower</option>
                  <option value="watch">Hangout Watch (Video Submissions)</option>
                  <option value="listen">Hangout Listen (Podcast Guests)</option>
                  <option value="commercial">Advertising & Partnerships</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Your Message or Story Brief</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="flex items-center gap-2 text-[11px] text-neutral-500 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Protected by Hangout GH Web Application Firewall (WAF)</span>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Newsroom</span>
              </button>
            </form>
          )}
        </div>

        <div className="md:col-span-5 space-y-6 text-xs text-neutral-600">
          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
            <span className="font-bold text-neutral-900 block flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-600" />
              Accra Headquarters
            </span>
            <p>Heritage Tower, 6th Floor, Ridge West, Accra, Ghana</p>
          </div>

          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
            <span className="font-bold text-neutral-900 block flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#25D366]" />
              Official WhatsApp & Direct Newsdesk
            </span>
            <p className="font-mono text-sm text-neutral-900 font-bold">0243788601</p>
            <p className="text-[11px] text-neutral-500">Fast response for editorial tips, live reports, and event coverage.</p>
            <a 
              href="https://wa.me/233243788601"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs mt-1 transition-colors"
            >
              <span>Message Newsdesk on WhatsApp</span>
              <span>&rarr;</span>
            </a>
          </div>

          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
            <span className="font-bold text-neutral-900 block flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-orange-600" />
              General Inquiries
            </span>
            <p>editorial@hangout.gh · tips@hangout.gh</p>
          </div>

          {/* Official Social Media Follow Card */}
          <SocialFollowBar variant="card" context="contact_view" />

          <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
            <span className="font-bold text-neutral-900 block flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              Secure Whistleblower Protection
            </span>
            <p>We honor source confidentiality under the Ghana Journalists Association Code of Ethics.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 22. Editorial Standards
export const EditorialStandardsView: React.FC<StaticPageProps> = ({ onBack }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn space-y-10">
    <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black">
      <ArrowLeft className="w-4 h-4" /> <span>Back</span>
    </button>
    <div className="space-y-3">
      <span className="text-xs font-black uppercase tracking-widest text-orange-600">TRANSPARENCY & INTEGRITY</span>
      <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950">Editorial Standards & Charter</h1>
      <p className="text-sm text-neutral-600">The founding principles governing every report, podcast, video, and investigation at Hangout GH.</p>
    </div>
    <div className="prose text-base text-neutral-700 leading-relaxed space-y-6">
      <h3 className="text-xl font-bold text-neutral-950 font-display">1. Independence and Truth-Seeking</h3>
      <p>
        Hangout GH operates free from commercial, governmental, or political interference. Our journalists are prohibited from accepting honoraria, favors, or undisclosed sponsorships in exchange for editorial favor.
      </p>
      <h3 className="text-xl font-bold text-neutral-950 font-display">2. Multi-Source Verification</h3>
      <p>
        Every factual claim, economic metric, or investigative finding must be confirmed by at least two independent primary sources before publication. Anonymous sourcing is reserved solely for situations where source physical safety or livelihood is at acute risk.
      </p>
      <h3 className="text-xl font-bold text-neutral-950 font-display">3. Prompt and Transparent Corrections Policy</h3>
      <p>
        When factual errors occur, we correct them prominently and without delay. Corrections are footnoted clearly with timestamps indicating what was revised and why.
      </p>
      <h3 className="text-xl font-bold text-neutral-950 font-display">4. Separation of Editorial and Commercial Content</h3>
      <p>
        All sponsored features, native brand partnerships, and advertising slots are prominently labeled with clear disclaimers ("SPONSOR SPOTLIGHT" or "ADVERTISEMENT"). Commercial partners exercise zero influence over independent news analysis.
      </p>
    </div>
  </div>
);

// 23. Privacy Policy
export const PrivacyPolicyView: React.FC<StaticPageProps> = ({ onBack }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn space-y-10">
    <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black">
      <ArrowLeft className="w-4 h-4" /> <span>Back</span>
    </button>
    <div className="space-y-3">
      <span className="text-xs font-black uppercase tracking-widest text-orange-600">LEGAL & DATA PROTECTION</span>
      <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950">Privacy Policy</h1>
      <p className="text-xs text-neutral-500">Effective Date: October 2026 · Complies with Ghana Data Protection Act 2012 (Act 843) & GDPR</p>
    </div>
    <div className="prose text-base text-neutral-700 leading-relaxed space-y-6">
      <p>
        Hangout GH Media Group ("Hangout GH", "we", "us") values the trust and privacy of our global readership. This document describes what information we collect and how we safeguard it.
      </p>
      <h3 className="text-lg font-bold text-neutral-950 font-display">Data We Collect</h3>
      <ul className="list-disc pl-5 space-y-2 text-sm">
        <li><strong>Newsletter Subscriptions:</strong> Your email address and preferred editions, collected exclusively with your affirmative consent.</li>
        <li><strong>Local Device Preferences:</strong> We use browser storage for your reading history, audio player state, and bookmarked articles. This data never leaves your device.</li>
        <li><strong>Server Log Telemetry:</strong> Anonymized HTTP request data for DDoS defense and Core Web Vitals optimization.</li>
      </ul>
      <h3 className="text-lg font-bold text-neutral-950 font-display">Enterprise Cybersecurity & Anti-Hacking Safeguards</h3>
      <p className="text-sm">
        Hangout GH implements multi-layered enterprise cyber defenses designed to overcome automated penetration tools, malicious botnets, and zero-day attack vectors:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm">
        <li><strong>Deep Packet Inspection WAF:</strong> All incoming requests are filtered against SQL injection (UNION SELECT, boolean-based, time-based attacks), Cross-Site Scripting (XSS), and local file inclusion (LFI).</li>
        <li><strong>XML-RPC Blackhole:</strong> WordPress XML-RPC endpoints are permanently severed to neutralize brute-force credential stuffing and pingback DDoS reflection.</li>
        <li><strong>REST User Enumeration Obfuscation:</strong> Author and administrator user queries are sealed from public API inspection.</li>
        <li><strong>Automated Tool Interception:</strong> Automated scanners (such as sqlmap, nikto, wpscan, and dirbuster) trigger instant 403 Forbidden blocks and quarantine actions.</li>
        <li><strong>Strict Transport & CSP Headers:</strong> Enforced Content-Security-Policy (CSP), Strict-Transport-Security (HSTS), and X-Frame-Options headers protect against session hijack, clickjacking, and MIME confusion.</li>
      </ul>

      <h3 className="text-lg font-bold text-neutral-950 font-display">Your Rights</h3>
      <p className="text-sm">
        You may unsubscribe from any newsletter edition at any time using the 1-click link at the bottom of our emails or our dedicated newsletter management portal. You may request the permanent deletion of your records by writing to privacy@hangout.gh.
      </p>
    </div>
  </div>
);

// 24. Terms of Use
export const TermsOfUseView: React.FC<StaticPageProps> = ({ onBack }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn space-y-10">
    <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-black">
      <ArrowLeft className="w-4 h-4" /> <span>Back</span>
    </button>
    <div className="space-y-3">
      <span className="text-xs font-black uppercase tracking-widest text-orange-600">TERMS OF SERVICE</span>
      <h1 className="text-3xl sm:text-5xl font-black font-display text-neutral-950">Terms of Use & Syndication</h1>
      <p className="text-xs text-neutral-500">Last updated: October 2026</p>
    </div>
    <div className="prose text-base text-neutral-700 leading-relaxed space-y-6">
      <p>
        By accessing Hangout GH websites, audio podcasts, and video hubs, you agree to these Terms of Use.
      </p>
      <h3 className="text-lg font-bold text-neutral-950 font-display">Intellectual Property & Syndication</h3>
      <p className="text-sm">
        All original journalistic text, photographs, audio recordings, video features, and software source code are the intellectual property of Hangout GH Media Group. Non-commercial quoting is permitted with prominent attribution and direct canonical hyperlink to the source URL.
      </p>
      <h3 className="text-lg font-bold text-neutral-950 font-display">WordPress GPL Licensing</h3>
      <p className="text-sm">
        The Hangout GH WordPress Theme and Companion Plugin source code distributed through our WordPress Suite are licensed under the GNU General Public License v2 or later.
      </p>
    </div>
  </div>
);

// 25. Custom 404 Page
export const NotFoundView: React.FC<StaticPageProps> = ({ onBack, onNavigate }) => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center animate-fadeIn space-y-8">
    <div className="space-y-3">
      <span className="font-mono font-black text-6xl sm:text-8xl text-orange-600">404</span>
      <h1 className="text-2xl sm:text-4xl font-black font-display text-neutral-950">Story Not Found</h1>
      <p className="text-sm text-neutral-600 max-w-md mx-auto">
        The dispatch or multimedia broadcast you are seeking may have been moved, archived, or is being updated by the Hangout GH desk.
      </p>
    </div>

    <div className="flex justify-center gap-3">
      <button
        onClick={onBack}
        className="px-6 py-3 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-bold transition-colors"
      >
        Return to Homepage
      </button>

      {onNavigate && (
        <button
          onClick={() => onNavigate('discover')}
          className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors"
        >
          Explore in Discover
        </button>
      )}
    </div>

    <div className="pt-12 border-t border-neutral-200 text-left space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Featured Stories You Might Like:</h3>
      <div className="space-y-2">
        {ARTICLES.slice(0, 3).map(art => (
          <div
            key={art.id}
            onClick={() => onNavigate && onNavigate('article', art.slug)}
            className="p-3 rounded-xl bg-white border border-neutral-200 hover:border-black/30 cursor-pointer flex justify-between items-center"
          >
            <span className="font-bold text-xs text-neutral-900 hover:text-orange-600">{art.title}</span>
            <span className="text-[10px] text-neutral-400">{art.readTime}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
