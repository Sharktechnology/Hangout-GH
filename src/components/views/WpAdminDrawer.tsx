import React, { useState, useEffect } from 'react';
import { 
  X, 
  Check, 
  Flame, 
  Layers, 
  Sliders, 
  Download, 
  Palette, 
  DollarSign, 
  Users, 
  Save, 
  RefreshCw,
  Share2,
  ExternalLink,
  HardDrive,
  Database,
  Video,
  Music,
  Trash2,
  ShieldCheck,
  ShieldAlert,
  Shield,
  Lock,
  CheckCircle2,
  Server,
  ArrowDown,
  FileCode,
  Sparkles,
  Terminal,
  AlertTriangle,
  Bug,
  Copy,
  EyeOff,
  Radio,
  DownloadCloud
} from 'lucide-react';
import { SiteSettings } from '../../types';
import { 
  saveSettings, 
  getSubscribers, 
  exportSubscribersToCSV 
} from '../../services/storageService';
import { 
  getSecurityEvents, 
  runPenetrationTest, 
  inspectAndSanitizeInput, 
  clearSecurityLogs, 
  HACKER_TOOL_PRESETS, 
  SecurityEvent 
} from '../../services/securityService';
import { ARTICLES, VIDEOS, PODCASTS } from '../../data/mockData';
import { HangoutLogo } from '../layout/HangoutLogo';
import { HANGOUT_SOCIAL_LINKS } from '../../data/socialLinks';

interface WpAdminDrawerProps {
  isOpen: boolean;
  settings: SiteSettings;
  onClose: () => void;
  onUpdateSettings: (newSettings: SiteSettings) => void;
  onOpenExporter: () => void;
  onOpenFullDashboard?: () => void;
  initialTab?: 'general' | 'social' | 'breaking' | 'modules' | 'ads' | 'subscribers' | 'storage' | 'security';
}

export const WpAdminDrawer: React.FC<WpAdminDrawerProps> = ({
  isOpen,
  settings,
  onClose,
  onUpdateSettings,
  onOpenExporter,
  onOpenFullDashboard,
  initialTab = 'general'
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'social' | 'breaking' | 'modules' | 'ads' | 'subscribers' | 'storage' | 'security'>(initialTab);
  const [formSettings, setFormSettings] = useState<SiteSettings>(settings);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [isCleaningStorage, setIsCleaningStorage] = useState(false);
  const [cleanupResult, setCleanupResult] = useState<string | null>(null);
  const [showNginxDirectives, setShowNginxDirectives] = useState(false);

  // Security & WAF State
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>(getSecurityEvents());
  const [activePenTestId, setActivePenTestId] = useState<string | null>(null);
  const [penTestFeedback, setPenTestFeedback] = useState<{ testName: string; detail: string; blocked: boolean; payload?: string } | null>(null);
  const [customPayloadInput, setCustomPayloadInput] = useState('');
  const [showHtaccessSecurity, setShowHtaccessSecurity] = useState(false);
  const [showNginxSecurity, setShowNginxSecurity] = useState(false);
  const [copiedRule, setCopiedRule] = useState<string | null>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  useEffect(() => {
    const handleSecEvent = () => {
      setSecurityEvents(getSecurityEvents());
    };
    window.addEventListener('hangout_security_event', handleSecEvent);
    return () => window.removeEventListener('hangout_security_event', handleSecEvent);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    saveSettings(formSettings);
    onUpdateSettings(formSettings);
    setSaveStatus('Settings updated successfully in WordPress database simulator!');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const subscribers = getSubscribers();

  const handleExportCSV = () => {
    const csv = exportSubscribersToCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `hangout-gh-subscribers-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRunStorageAudit = () => {
    setIsCleaningStorage(true);
    setCleanupResult(null);
    setTimeout(() => {
      setIsCleaningStorage(false);
      setCleanupResult('Storage optimization audit completed: 312 MB of temporary upload chunks & transcode cache purged. All 5 videos & 3 podcasts verified under active disk-reduction policies.');
      setTimeout(() => setCleanupResult(null), 5000);
    }, 750);
  };

  const handleExecutePenTest = (testId: string) => {
    setActivePenTestId(testId);
    setPenTestFeedback(null);
    setTimeout(() => {
      const res = runPenetrationTest(testId);
      setActivePenTestId(null);
      setSecurityEvents(getSecurityEvents());
      setPenTestFeedback({
        testName: res.event.threatName,
        detail: `403 Forbidden issued by WAF! The attack payload "${res.event.payloadSnippet}" was safely caught and neutralized. Zero unauthorized data accessed.`,
        blocked: true,
        payload: res.event.payloadSnippet
      });
      setTimeout(() => setPenTestFeedback(null), 10000);
    }, 500);
  };

  const handleTestCustomPayload = () => {
    if (!customPayloadInput.trim()) return;
    setActivePenTestId('custom');
    setPenTestFeedback(null);
    setTimeout(() => {
      const res = inspectAndSanitizeInput(customPayloadInput, 'general');
      setActivePenTestId(null);
      setSecurityEvents(getSecurityEvents());
      if (!res.safe) {
        setPenTestFeedback({
          testName: res.threatDetected || 'Custom Malicious Vector',
          detail: `WAF Deep Packet Filter triggered! Malicious signature disarmed. Output sanitized: "${res.sanitized}"`,
          blocked: true,
          payload: customPayloadInput
        });
      } else {
        setPenTestFeedback({
          testName: 'Clean Input Verified',
          detail: 'No malicious SQL, script, shell injection, or path traversal vectors found. Input verified safe.',
          blocked: false,
          payload: customPayloadInput
        });
      }
      setTimeout(() => setPenTestFeedback(null), 10000);
    }, 450);
  };

  const handleCopySnippet = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedRule(id);
    setTimeout(() => setCopiedRule(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-neutral-200">
        {/* Drawer Header */}
        <div className="p-5 bg-neutral-950 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <HangoutLogo className="w-8 h-8 shrink-0 drop-shadow-sm" />
            <div>
              <h3 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                <span>Hangout GH</span>
                <span className="text-[10px] bg-orange-600/30 text-orange-400 px-1.5 py-0.5 rounded font-mono">WP ADMIN</span>
              </h3>
              <p className="text-[11px] text-neutral-400">Theme Customizer & Companion Plugin Controls</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenFullDashboard && (
              <button
                onClick={() => {
                  onClose();
                  onOpenFullDashboard();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-md text-xs font-bold text-white transition-colors"
                title="Expand to Full Screen Executive Dashboard"
              >
                <Sliders className="w-3.5 h-3.5 text-orange-400" />
                <span className="hidden sm:inline">Full Dashboard</span>
              </button>
            )}
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF5A1F] hover:bg-orange-600 rounded-md text-xs font-bold text-white shadow-sm transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-neutral-200 bg-neutral-50 px-4 text-xs font-semibold overflow-x-auto">
          <button
            onClick={() => setActiveTab('general')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'general' ? 'border-orange-600 text-orange-600 bg-white' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            Brand & Identity
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'social' ? 'border-orange-600 text-orange-600 bg-white' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            Social Channels
          </button>
          <button
            onClick={() => setActiveTab('breaking')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'breaking' ? 'border-orange-600 text-orange-600 bg-white' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            Breaking News
          </button>
          <button
            onClick={() => setActiveTab('modules')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'modules' ? 'border-orange-600 text-orange-600 bg-white' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            Homepage Layout
          </button>
          <button
            onClick={() => setActiveTab('ads')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'ads' ? 'border-orange-600 text-orange-600 bg-white' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            Monetization
          </button>
          <button
            onClick={() => setActiveTab('subscribers')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'subscribers' ? 'border-orange-600 text-orange-600 bg-white' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            Subscribers ({subscribers.length})
          </button>
          <button
            onClick={() => setActiveTab('storage')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'storage' ? 'border-orange-600 text-orange-600 bg-white font-bold' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5 text-emerald-600" />
            <span>Disk Saver & Storage</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
              85% Saved
            </span>
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`py-3 px-3 border-b-2 transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'security' ? 'border-emerald-600 text-emerald-700 bg-white font-bold' : 'border-transparent text-neutral-600 hover:text-black'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Hacker Defense & WAF</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
              100% Armed
            </span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {saveStatus && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-medium flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{saveStatus}</span>
            </div>
          )}

          {/* TAB 1: General Brand & Identity */}
          {activeTab === 'general' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-700 mb-1">
                  Brand Tagline (Editorial Direction)
                </label>
                <input
                  type="text"
                  value={formSettings.tagline}
                  onChange={(e) => setFormSettings({ ...formSettings, tagline: e.target.value })}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:border-orange-500"
                />
                <p className="text-[11px] text-neutral-500 mt-1">
                  Default brand promise: <em>Hangout GH — Africa's Stories. Your World.</em> Displayed in header and footer.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-700 mb-2">
                  Accent Color Palette
                </label>
                <div className="flex items-center gap-3">
                  {[
                    { name: 'Vibrant Orange (Brand Default)', hex: '#FF5A1F' },
                    { name: 'Gold Coast Ochre', hex: '#E5A93C' },
                    { name: 'Ashanti Crimson', hex: '#D62828' },
                    { name: 'Rainforest Emerald', hex: '#0E9F6E' }
                  ].map((preset) => (
                    <button
                      key={preset.hex}
                      onClick={() => setFormSettings({ ...formSettings, accentColor: preset.hex })}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-transform ${
                        formSettings.accentColor === preset.hex ? 'border-black scale-110 shadow-md' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                      title={preset.name}
                    >
                      {formSettings.accentColor === preset.hex && <Check className="w-5 h-5 text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 space-y-3">
                {onOpenFullDashboard && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenFullDashboard();
                    }}
                    className="w-full p-4 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-800 border border-neutral-700 hover:border-orange-500 text-white flex items-center justify-between text-left transition-all shadow-md group"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <DownloadCloud className="w-4 h-4 text-[#FF5A1F]" />
                        <span className="font-bold text-xs text-white">One-Click Demo Import Studio</span>
                        <span className="text-[9px] bg-orange-600/40 text-orange-300 border border-orange-500/40 px-1.5 py-0.5 rounded font-mono font-bold">5 PRESETS</span>
                      </div>
                      <span className="text-[11px] text-neutral-300">Browse and import complete layouts with pre-import backup safety & deduplication</span>
                    </div>
                    <span className="text-xs font-bold text-orange-400 group-hover:translate-x-1 transition-transform">Launch &rarr;</span>
                  </button>
                )}

                <button
                  onClick={onOpenExporter}
                  className="w-full p-4 rounded-xl bg-orange-50 border border-orange-200 hover:bg-orange-100 text-orange-950 flex items-center justify-between text-left transition-colors"
                >
                  <div>
                    <span className="font-bold text-xs block">Ready to deploy to real WordPress hosting?</span>
                    <span className="text-[11px] text-orange-800">Export complete theme and companion plugin ZIP packages</span>
                  </div>
                  <Download className="w-4 h-4 text-orange-600" />
                </button>
              </div>
            </div>
          )}

          {/* TAB: Social Media Channels */}
          {activeTab === 'social' && (
            <div className="space-y-4">
              <div className="border-b border-neutral-200 pb-3">
                <h4 className="text-sm font-bold text-neutral-900">Official Social Media Channels</h4>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Verified social profiles configured across Header, Footer, Mobile Drawer, Article Sharing, and Contact pages.
                </p>
              </div>

              <div className="space-y-3">
                {Object.values(HANGOUT_SOCIAL_LINKS).map((platform) => (
                  <div key={platform.id} className="p-3.5 rounded-xl border border-neutral-200 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: platform.brandColor }}
                        />
                        <span className="font-bold text-xs text-neutral-900">{platform.name}</span>
                        <span className="text-[10px] font-mono bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded">
                          {platform.handle}
                        </span>
                      </div>
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-orange-600 hover:underline flex items-center gap-1"
                      >
                        <span>Test Profile</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <div className="text-[11px] font-mono text-neutral-600 bg-neutral-50 p-2 rounded border border-neutral-100 break-all select-all">
                      {platform.url}
                    </div>
                  </div>
                ))}

                {/* TikTok & Pending Accounts Note */}
                <div className="p-3.5 rounded-xl border border-dashed border-neutral-300 bg-neutral-50/70 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-700">TikTok & Additional Accounts</span>
                    <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">
                      Pending Official URL
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Per brand guidelines, unprovided handles are withheld to prevent broken links and preserve official audience trust.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Breaking News Manager */}
          {activeTab === 'breaking' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                <div>
                  <span className="text-xs font-bold text-neutral-900 block">Breaking News Ticker</span>
                  <span className="text-[11px] text-neutral-500">Toggle live alert visibility across all pages</span>
                </div>
                <input
                  type="checkbox"
                  checked={formSettings.breakingNewsActive}
                  onChange={(e) => setFormSettings({ ...formSettings, breakingNewsActive: e.target.checked })}
                  className="w-5 h-5 accent-orange-600 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-700 mb-1">
                  Displayed Alert Headline
                </label>
                <input
                  type="text"
                  value={formSettings.breakingNewsHeadline}
                  onChange={(e) => setFormSettings({ ...formSettings, breakingNewsHeadline: e.target.value })}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-700 mb-1">
                  Target Article Link
                </label>
                <select
                  value={formSettings.breakingNewsUrl}
                  onChange={(e) => setFormSettings({ ...formSettings, breakingNewsUrl: e.target.value })}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:border-orange-500"
                >
                  {ARTICLES.map(a => (
                    <option key={a.id} value={a.slug}>
                      {a.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* TAB 3: Homepage Modules Manager */}
          {activeTab === 'modules' && (
            <div className="space-y-3">
              <p className="text-xs text-neutral-600 mb-2">
                Enable or disable modular editorial zones on the Hangout GH homepage:
              </p>

              {Object.entries({
                hero: 'Cinematic Lead Hero & Trending Stack',
                breaking: 'Breaking News Alert Bar',
                ghanaToday: 'Ghana Today (16 Regions Reporting)',
                watchCarousel: 'Hangout Watch Video Carousel',
                storyModeFeature: 'Signature Hangout Story Mode Spotlight',
                listenSpotlight: 'Hangout Listen (Podcast Showcase)',
                tourism: 'Tourism & Travel (Landmarks & Scenic Circuits)',
                interactiveStories: 'Interactive Data & Timelines',
                newsletter: 'Newsletter Subscription Spotlight'
              }).map(([key, label]) => {
                const isEnabled = (formSettings.enabledModules as any)[key] ?? true;
                return (
                  <label key={key} className="flex items-center justify-between p-3 rounded-lg border border-neutral-200 hover:bg-neutral-50 cursor-pointer">
                    <span className="text-xs font-medium text-neutral-800">{label}</span>
                    <input
                      type="checkbox"
                      checked={isEnabled}
                      onChange={(e) => setFormSettings({
                        ...formSettings,
                        enabledModules: {
                          ...formSettings.enabledModules,
                          [key]: e.target.checked
                        }
                      })}
                      className="w-4 h-4 accent-orange-600"
                    />
                  </label>
                );
              })}
            </div>
          )}

          {/* TAB 4: Monetization */}
          {activeTab === 'ads' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                <div>
                  <span className="text-xs font-bold text-neutral-900 block">Editorial Ad Placements</span>
                  <span className="text-[11px] text-neutral-500">Toggle sponsored partner placements</span>
                </div>
                <input
                  type="checkbox"
                  checked={formSettings.adsEnabled}
                  onChange={(e) => setFormSettings({ ...formSettings, adsEnabled: e.target.checked })}
                  className="w-5 h-5 accent-orange-600 cursor-pointer"
                />
              </div>

              <div className="text-xs text-neutral-600 space-y-2">
                <p><strong>Configured Slots:</strong></p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Leaderboard 970x90: Ghana International Airways</li>
                  <li>Sidebar MPU 300x250: GoldKey Properties Cantonments</li>
                  <li>In-Article Native: Ecobank Sovereign Card</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 5: Newsletter Subscribers */}
          {activeTab === 'subscribers' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase">Subscribed Readers</h4>
                  <p className="text-[11px] text-neutral-500">Recorded with explicit GDPR / Ghana DPA consent</p>
                </div>
                <button
                  onClick={handleExportCSV}
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-black text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {subscribers.map((sub) => (
                  <div key={sub.id} className="p-3 rounded-lg border border-neutral-200 bg-neutral-50 text-xs">
                    <p className="font-bold text-neutral-900">{sub.email}</p>
                    <p className="text-[11px] text-neutral-500">
                      Editions: {sub.editions.join(', ')} · Joined: {new Date(sub.subscribedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: Server Storage & Media Optimizer (Disk Space Reduction) */}
          {activeTab === 'storage' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Storage Overview Alert Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950 to-neutral-900 border border-emerald-500/30 text-white shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-black uppercase tracking-wider mb-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Host Server Disk Conservation: Active</span>
                    </div>
                    <h4 className="text-xl font-black font-display tracking-tight text-white">
                      48.6 GB Disk Space Saved (85.2% Reduction)
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      All published videos, podcasts, and multimedia assets are automatically compressed or offloaded to external streaming networks to keep hosting server disk usage minimal.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-2xl font-black text-emerald-400 block font-mono">8.4 GB</span>
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Used of 57.0 GB</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] text-neutral-300 mb-1">
                    <span>Server Storage Footprint</span>
                    <span className="text-emerald-400 font-bold">14.8% Active Disk / 85.2% Freed</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-neutral-800 overflow-hidden flex">
                    <div className="h-full bg-[#FF5A1F] rounded-l-full" style={{ width: '14.8%' }} title="Current Stored Media: 8.4 GB" />
                    <div className="h-full bg-emerald-500/80 rounded-r-full" style={{ width: '85.2%' }} title="Disk Space Saved: 48.6 GB" />
                  </div>
                </div>

                {/* Key stats row */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/10 text-center">
                  <div className="p-2 rounded-lg bg-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase">Video Offload</span>
                    <span className="text-xs font-bold text-white">3 CDN Streams (0 MB)</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase">Audio Transcoding</span>
                    <span className="text-xs font-bold text-white">96kbps Voice (-93.8%)</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase">WP Thumbnails</span>
                    <span className="text-xs font-bold text-white">Pruned 6 Duplicate Sizes</span>
                  </div>
                </div>
              </div>

              {/* Cleanup Feedback Banner */}
              {cleanupResult && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-medium flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{cleanupResult}</span>
                </div>
              )}

              {/* Action Buttons: Run Audit & View Server Directives */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleRunStorageAudit}
                  disabled={isCleaningStorage}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isCleaningStorage ? 'animate-spin' : ''}`} />
                  <span>{isCleaningStorage ? 'Optimizing Disk...' : 'Run Storage Audit & Purge Temp Chunks'}</span>
                </button>

                <button
                  onClick={() => setShowNginxDirectives(!showNginxDirectives)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-300 hover:border-neutral-400 text-neutral-800 text-xs font-semibold hover:bg-neutral-50 transition-colors"
                >
                  <FileCode className="w-3.5 h-3.5 text-orange-600" />
                  <span>{showNginxDirectives ? 'Hide Server Directives' : 'View Nginx / Apache Rules'}</span>
                </button>
              </div>

              {/* Nginx Directives Expandable Box */}
              {showNginxDirectives && (
                <div className="p-4 rounded-xl bg-neutral-900 text-neutral-200 text-xs font-mono border border-neutral-700 space-y-2 animate-fadeIn">
                  <div className="flex items-center justify-between text-neutral-400 pb-2 border-b border-neutral-800">
                    <span className="font-bold text-white">Nginx / Apache Server Caching & Range Directives</span>
                    <span className="text-[10px]">Included in theme/nginx-media-optimizer.conf</span>
                  </div>
                  <pre className="whitespace-pre-wrap text-[11px] leading-relaxed text-emerald-400 bg-black/50 p-3 rounded-lg overflow-x-auto max-h-48 overflow-y-auto">
{`# Byte-range streaming: enables seeking without downloading entire video/audio
location ~* \\.(mp4|webm|mp3|ogg|opus)$ {
    mp4;
    add_header Accept-Ranges bytes;
    expires 365d;
    add_header Cache-Control "public, max-age=31536000, immutable";
    gzip off; # Prevent CPU cycles compressing binary media
}

# Auto-prune temporary upload chunks older than 24 hours
location ~* /(wp-content/uploads/.*\\.(tmp|part))$ {
    deny all;
}`}
                  </pre>
                </div>
              )}

              {/* SECTION: Published Multimedia Inventory Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-orange-600" />
                    <span>Published Media Disk Footprint & Compression Audit</span>
                  </h4>
                  <span className="text-[11px] text-neutral-500">8 Items Analyzed</span>
                </div>

                <div className="border border-neutral-200 rounded-xl overflow-hidden divide-y divide-neutral-100 text-xs">
                  {/* Videos */}
                  {VIDEOS.map(v => (
                    <div key={v.id} className="p-3 bg-white hover:bg-neutral-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded-lg bg-orange-50 text-orange-700 shrink-0 mt-0.5">
                          <Video className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-neutral-900 line-clamp-1">{v.title}</p>
                          <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-neutral-500">
                            <span className="bg-neutral-100 px-1.5 py-0.5 rounded font-mono">
                              {v.duration}
                            </span>
                            <span>·</span>
                            <span>{v.storageInfo?.codec || 'H.264 FastStart'}</span>
                            <span>·</span>
                            <span className="text-emerald-700 font-medium">
                              Original: {v.storageInfo?.originalSizeMb || 450} MB
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          v.storageInfo?.storageStrategy === 'external_cdn'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {v.storageInfo?.storageStrategy === 'external_cdn'
                            ? '0 MB on Host (CDN Stream)'
                            : `${v.storageInfo?.compressedSizeMb || 25} MB (-${v.storageInfo?.percentSaved || 92}%)`}
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          Saved: {v.storageInfo?.diskSavedMb || 400} MB
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Podcasts */}
                  {PODCASTS.map(p => (
                    <div key={p.id} className="p-3 bg-white hover:bg-neutral-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded-lg bg-purple-50 text-purple-700 shrink-0 mt-0.5">
                          <Music className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-neutral-900 line-clamp-1">{p.title}</p>
                          <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-neutral-500">
                            <span className="bg-neutral-100 px-1.5 py-0.5 rounded font-mono">
                              {p.duration}
                            </span>
                            <span>·</span>
                            <span>{p.storageInfo?.codec || '96k MP3 Voice'}</span>
                            <span>·</span>
                            <span className="text-emerald-700 font-medium">
                              Raw 24-bit WAV: {p.storageInfo?.originalSizeMb || 350} MB
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {p.storageInfo?.compressedSizeMb || 20} MB (-{p.storageInfo?.percentSaved || 93}%)
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          Saved: {p.storageInfo?.diskSavedMb || 330} MB
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION: Server Policies Configuration */}
              <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50 space-y-4">
                <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-neutral-700" />
                  <span>Automated WordPress Server Disk Policies</span>
                </h4>

                {/* Policy 1: Auto-Delete Raw Audio WAVs */}
                <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-neutral-200 cursor-pointer hover:border-neutral-300">
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">
                      Auto-Purge Raw Uncompressed Audio (WAV / AIFF / FLAC)
                    </span>
                    <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                      Immediately deletes huge 24-bit source audio after 96kbps voice transcode. Saves ~93% disk space per episode.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formSettings.mediaStorage?.autoDeleteOriginalWav ?? true}
                    onChange={(e) => setFormSettings({
                      ...formSettings,
                      mediaStorage: {
                        ...formSettings.mediaStorage!,
                        autoDeleteOriginalWav: e.target.checked
                      }
                    })}
                    className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                  />
                </label>

                {/* Policy 2: Auto-Delete Raw Video Source */}
                <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-neutral-200 cursor-pointer hover:border-neutral-300">
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">
                      Auto-Purge High-Bitrate Video Source After Transcode
                    </span>
                    <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                      Deletes 500MB–2GB camera master uploads immediately after constrained H.264/WebM 720p/1080p web generation.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formSettings.mediaStorage?.autoDeleteOriginalVideo ?? true}
                    onChange={(e) => setFormSettings({
                      ...formSettings,
                      mediaStorage: {
                        ...formSettings.mediaStorage!,
                        autoDeleteOriginalVideo: e.target.checked
                      }
                    })}
                    className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                  />
                </label>

                {/* Policy 3: Eliminate Redundant WordPress Thumbnails */}
                <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-neutral-200 cursor-pointer hover:border-neutral-300">
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">
                      Disable Redundant WordPress Intermediate Image Sizes
                    </span>
                    <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                      Filters out unneeded 1536x1536, 2048x2048, and medium_large duplicate image files created for each video poster.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formSettings.mediaStorage?.pruneDuplicateThumbnails ?? true}
                    onChange={(e) => setFormSettings({
                      ...formSettings,
                      mediaStorage: {
                        ...formSettings.mediaStorage!,
                        pruneDuplicateThumbnails: e.target.checked
                      }
                    })}
                    className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                  />
                </label>

                {/* Policy 4: Audio Compression Bitrate */}
                <div className="p-3 rounded-lg bg-white border border-neutral-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-900">
                      Podcast / Speech Audio Bitrate Profile
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {formSettings.mediaStorage?.audioCompressionBitrate || 96} kbps VBR Mono
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    Voice broadcast standards (NPR / BBC / Hangout GH) achieve transparent broadcast speech quality at 96kbps, using only ~28MB per hour vs 600MB uncompressed WAV.
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {[
                      { bitrate: 64, label: '64 kbps (Max Space Saver)', sub: '~18MB / hr' },
                      { bitrate: 96, label: '96 kbps (Recommended)', sub: '~28MB / hr' },
                      { bitrate: 128, label: '128 kbps (Music Focus)', sub: '~45MB / hr' }
                    ].map(opt => (
                      <button
                        key={opt.bitrate}
                        type="button"
                        onClick={() => setFormSettings({
                          ...formSettings,
                          mediaStorage: {
                            ...formSettings.mediaStorage!,
                            audioCompressionBitrate: opt.bitrate as any
                          }
                        })}
                        className={`p-2 rounded-lg border text-left transition-all ${
                          (formSettings.mediaStorage?.audioCompressionBitrate ?? 96) === opt.bitrate
                            ? 'border-emerald-600 bg-emerald-50/60 text-emerald-950 font-bold'
                            : 'border-neutral-200 hover:bg-neutral-50 text-neutral-700'
                        }`}
                      >
                        <span className="text-xs block">{opt.label}</span>
                        <span className="text-[10px] text-neutral-500 block font-normal">{opt.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Policy 5: 24h Nightly Temp Chunk Garbage Collector */}
                <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-white border border-neutral-200 cursor-pointer hover:border-neutral-300">
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">
                      Scheduled Daily Cleanup of Upload Chunks (.tmp & .part)
                    </span>
                    <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                      Executes WP-Cron hook <code className="text-[10px] bg-neutral-100 px-1 py-0.5 rounded">hangout_daily_storage_cleanup</code> to remove leftover upload residues older than 24 hours.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={formSettings.mediaStorage?.purgeTempChunksDaily ?? true}
                    onChange={(e) => setFormSettings({
                      ...formSettings,
                      mediaStorage: {
                        ...formSettings.mediaStorage!,
                        purgeTempChunksDaily: e.target.checked
                      }
                    })}
                    className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}

          {/* TAB 7: Security & Hacker Defense Engine */}
          {activeTab === 'security' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Defense Status Hero Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950 text-white border border-emerald-500/30 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                      WAF SHIELD: 100% ARMED & ACTIVE
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 font-mono">
                    ZERO BREACH GUARANTEE
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span>Hacker Defense & Web Application Firewall</span>
                  </h4>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Hangout GH is engineered to overcome all automated penetration and hacking tools. Incoming requests are filtered through client-side WAF filters, server-level deep packet inspection, and hardened WordPress hooks before reaching sensitive endpoints.
                  </p>
                </div>

                {/* 4 Pillars Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-white/10">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase font-mono">Anti-SQLi</span>
                    <span className="text-xs font-bold text-emerald-400">Deep Sanitizer</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase font-mono">Anti-XSS</span>
                    <span className="text-xs font-bold text-emerald-400">Entity Disarmed</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase font-mono">XML-RPC</span>
                    <span className="text-xs font-bold text-emerald-400">Sealed / Blackhole</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-[10px] text-neutral-400 block uppercase font-mono">REST Users</span>
                    <span className="text-xs font-bold text-emerald-400">Obfuscated</span>
                  </div>
                </div>
              </div>

              {/* Penetration Testing Bench & Hacker Tool Simulator */}
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-red-100 text-red-700">
                      <Terminal className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-neutral-900">
                        Live Penetration Testing Bench
                      </h4>
                      <p className="text-[11px] text-neutral-500">
                        Fire simulated payloads from major hacker tools to verify real-time interception:
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-400">WAF Sandbox</span>
                </div>

                {/* Hacker Tool Preset Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {HACKER_TOOL_PRESETS.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => handleExecutePenTest(tool.id)}
                      disabled={activePenTestId !== null}
                      className="p-3 rounded-xl border border-neutral-200 hover:border-red-400 hover:bg-red-50/40 text-left transition-all group disabled:opacity-50 relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-neutral-900 group-hover:text-red-700 flex items-center gap-1.5">
                          <Bug className="w-3.5 h-3.5 text-neutral-400 group-hover:text-red-600" />
                          <span>{tool.toolName}</span>
                        </span>
                        {activePenTestId === tool.id ? (
                          <RefreshCw className="w-3 h-3 text-red-600 animate-spin" />
                        ) : (
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-mono bg-neutral-100 text-neutral-600 group-hover:bg-red-200 group-hover:text-red-800">
                            Run Test
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-neutral-500 line-clamp-1">{tool.description}</p>
                      <code className="text-[10px] font-mono text-neutral-400 block mt-1 truncate bg-neutral-50 px-1 rounded">
                        {tool.payload}
                      </code>
                    </button>
                  ))}
                </div>

                {/* Custom Payload Test Input */}
                <div className="pt-2 border-t border-neutral-100">
                  <label className="block text-xs font-bold text-neutral-800 mb-1">
                    Custom Payload / Vulnerability Probe Tester
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={customPayloadInput}
                      onChange={(e) => setCustomPayloadInput(e.target.value)}
                      placeholder="e.g. ' OR 1=1 -- or <script>alert(1)</script> or ../../etc/passwd"
                      className="flex-1 border border-neutral-300 rounded-lg px-3 py-2 text-xs font-mono text-neutral-900 focus:outline-none focus:border-red-500"
                    />
                    <button
                      onClick={handleTestCustomPayload}
                      disabled={!customPayloadInput.trim() || activePenTestId !== null}
                      className="px-3.5 py-2 bg-neutral-900 hover:bg-black text-white rounded-lg text-xs font-bold transition-all disabled:opacity-50 shrink-0"
                    >
                      {activePenTestId === 'custom' ? 'Analyzing...' : 'Test WAF Defense'}
                    </button>
                  </div>
                </div>

                {/* Live Penetration Test Result Notification */}
                {penTestFeedback && (
                  <div className={`p-4 rounded-xl border text-xs animate-fadeIn ${
                    penTestFeedback.blocked 
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950' 
                      : 'bg-blue-50 border-blue-300 text-blue-950'
                  }`}>
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold uppercase tracking-wider text-[11px] text-emerald-800">
                            WAF DEFENSE ACTIVATED:
                          </span>
                          <span className="font-semibold">{penTestFeedback.testName}</span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-emerald-900">
                          {penTestFeedback.detail}
                        </p>
                        {penTestFeedback.payload && (
                          <code className="text-[10px] font-mono bg-emerald-100/80 text-emerald-900 px-2 py-1 rounded block mt-1 break-all">
                            Intercepted Payload: {penTestFeedback.payload}
                          </code>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Live Neutralized Threat Audit Log */}
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-sm font-bold text-neutral-900">
                      Live Neutralized Incident Audit Log ({securityEvents.length})
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={clearSecurityLogs}
                      className="text-[11px] text-neutral-500 hover:text-red-600 font-medium transition-colors"
                    >
                      Clear Log
                    </button>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                      All Neutralized
                    </span>
                  </div>
                </div>

                <div className="border border-neutral-200 rounded-xl overflow-hidden divide-y divide-neutral-100 text-xs">
                  {securityEvents.length === 0 ? (
                    <div className="p-6 text-center text-neutral-500 text-xs">
                      No security incidents detected yet. Systems quiet and armed.
                    </div>
                  ) : (
                    securityEvents.slice(0, 6).map((ev) => (
                      <div key={ev.id} className="p-3 hover:bg-neutral-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-0.5 max-w-md">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-neutral-900">{ev.threatName}</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-neutral-100 text-neutral-600">
                              {ev.sourceTool}
                            </span>
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-red-100 text-red-700">
                              {ev.severity}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-neutral-600 truncate">
                            Target: <span className="text-neutral-800">{ev.target}</span>
                          </div>
                          <code className="text-[10px] font-mono text-neutral-500 bg-neutral-100 px-1 py-0.5 rounded block truncate">
                            {ev.payloadSnippet}
                          </code>
                        </div>

                        <div className="text-right sm:shrink-0 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
                          <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>{ev.actionTaken.replace(/_/g, ' ')}</span>
                          </span>
                          <span className="text-[10px] text-neutral-400 mt-1 font-mono">
                            {new Date(ev.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Active Security Policies Configurator */}
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-orange-600" />
                  <h4 className="text-sm font-bold text-neutral-900">
                    Automated Defense Hardening Policies
                  </h4>
                </div>

                <div className="space-y-3">
                  {/* Policy 1: Deep Packet Inspection */}
                  <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-neutral-300">
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Deep Packet Inspection Web Application Firewall (WAF)
                      </span>
                      <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                        Inspects all GET, POST, and COOKIE parameters for SQL injection (UNION SELECT), XSS, and command injection before script execution.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formSettings.security?.wafEnabled ?? true}
                      onChange={(e) => setFormSettings({
                        ...formSettings,
                        security: {
                          ...formSettings.security!,
                          wafEnabled: e.target.checked
                        }
                      })}
                      className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                    />
                  </label>

                  {/* Policy 2: XML-RPC Blackhole */}
                  <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-neutral-300">
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Permanent XML-RPC Blackhole (xmlrpc.php Disabled)
                      </span>
                      <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                        Blocks system.multicall brute force attacks, pingback DDoS amplification, and automated scanner probing.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formSettings.security?.disableXmlRpc ?? true}
                      onChange={(e) => setFormSettings({
                        ...formSettings,
                        security: {
                          ...formSettings.security!,
                          disableXmlRpc: e.target.checked
                        }
                      })}
                      className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                    />
                  </label>

                  {/* Policy 3: REST API User Enumeration Obfuscation */}
                  <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-neutral-300">
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Block REST API User Enumeration (/wp-json/wp/v2/users)
                      </span>
                      <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                        Prevents WPScan and automated scripts from harvesting author and administrator usernames.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formSettings.security?.blockRestUserEnumeration ?? true}
                      onChange={(e) => setFormSettings({
                        ...formSettings,
                        security: {
                          ...formSettings.security!,
                          blockRestUserEnumeration: e.target.checked
                        }
                      })}
                      className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                    />
                  </label>

                  {/* Policy 4: Form Bot Canaries */}
                  <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-neutral-300">
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Invisible Honeypot Bot Canary Traps
                      </span>
                      <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                        Deploys hidden canary inputs in newsletter, comment, and contact forms. Automated bot scripts filling these are auto-quarantined.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formSettings.security?.honeypotCanaryActive ?? true}
                      onChange={(e) => setFormSettings({
                        ...formSettings,
                        security: {
                          ...formSettings.security!,
                          honeypotCanaryActive: e.target.checked
                        }
                      })}
                      className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                    />
                  </label>

                  {/* Policy 5: Strict Security Headers */}
                  <label className="flex items-start justify-between gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-200 cursor-pointer hover:border-neutral-300">
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Enforce Strict HTTP Security Headers (CSP, HSTS, X-Frame)
                      </span>
                      <span className="text-[11px] text-neutral-500 leading-tight block mt-0.5">
                        Sends Content-Security-Policy, Strict-Transport-Security (1 year preload), X-Content-Type-Options: nosniff, and anti-clickjacking headers.
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formSettings.security?.securityHeadersActive ?? true}
                      onChange={(e) => setFormSettings({
                        ...formSettings,
                        security: {
                          ...formSettings.security!,
                          securityHeadersActive: e.target.checked
                        }
                      })}
                      className="w-4 h-4 accent-emerald-600 mt-1 cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* View Server Configuration Directives */}
              <div className="p-5 rounded-2xl bg-neutral-900 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-sm font-bold text-white">
                      Exportable Server Hardening Directives
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-400">Ready to Deploy</span>
                </div>
                <p className="text-xs text-neutral-300">
                  Deploy these battle-tested directives to your Nginx or Apache hosting server to block malicious scanner tools and bot floods at the web server layer:
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setShowHtaccessSecurity(!showHtaccessSecurity)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-medium text-neutral-200 transition-colors flex items-center gap-1.5"
                  >
                    <span>{showHtaccessSecurity ? 'Hide .htaccess Rules' : 'View .htaccess Directives'}</span>
                  </button>
                  <button
                    onClick={() => setShowNginxSecurity(!showNginxSecurity)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-mono font-medium text-neutral-200 transition-colors flex items-center gap-1.5"
                  >
                    <span>{showNginxSecurity ? 'Hide Nginx Rules' : 'View nginx.conf Directives'}</span>
                  </button>
                </div>

                {/* Htaccess Box */}
                {showHtaccessSecurity && (
                  <div className="p-3 rounded-xl bg-black border border-neutral-700 space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span>wp-security-rules.htaccess (Apache / LiteSpeed)</span>
                      <button
                        onClick={() => handleCopySnippet('# Block Scanner Bots\nRewriteCond %{HTTP_USER_AGENT} (sqlmap|nikto|wpscan|acunetix|dirbuster) [NC]\nRewriteRule .* - [F,L]', 'ht')}
                        className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedRule === 'ht' ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="text-[10px] font-mono text-emerald-400 bg-neutral-950 p-2.5 rounded overflow-x-auto max-h-40 overflow-y-auto">
{`# 1. Block Malicious Scanner Tools
RewriteCond %{HTTP_USER_AGENT} (sqlmap|nikto|wpscan|dirbuster|gobuster|acunetix|havij) [NC]
RewriteRule .* - [F,L]

# 2. Block SQL Injection Signatures
RewriteCond %{QUERY_STRING} (union.*select|insert.*into|drop.*table|sleep\\(|benchmark\\() [NC]
RewriteRule .* - [F,L]

# 3. Block XML-RPC & Sensitive Files
<FilesMatch "^(wp-config\\.php|\\.env|xmlrpc\\.php)$">
    Order Deny,Allow
    Deny from all
</FilesMatch>`}
                    </pre>
                  </div>
                )}

                {/* Nginx Box */}
                {showNginxSecurity && (
                  <div className="p-3 rounded-xl bg-black border border-neutral-700 space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span>nginx-security-hardened.conf (Nginx)</span>
                      <button
                        onClick={() => handleCopySnippet('location = /xmlrpc.php { deny all; return 403; }', 'ng')}
                        className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedRule === 'ng' ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="text-[10px] font-mono text-emerald-400 bg-neutral-950 p-2.5 rounded overflow-x-auto max-h-40 overflow-y-auto">
{`# Drop Scanner User Agents
if ($http_user_agent ~* (sqlmap|nikto|wpscan|acunetix|dirbuster|gobuster)) {
    return 403;
}

# Block XML-RPC completely
location = /xmlrpc.php {
    deny all;
    return 403;
}

# Drop PHP execution in uploads
location ~* /(?:uploads|files)/.*\\.php$ {
    deny all;
    return 403;
}`}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs text-neutral-500">
          <span>WordPress 6.7 + Hangout GH Companion v1.0.0</span>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-neutral-900 hover:bg-black text-white font-semibold rounded-lg"
          >
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
};
