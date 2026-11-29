import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Eye, 
  TrendingUp, 
  Globe, 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  Server, 
  HardDrive, 
  Database, 
  Clock, 
  RefreshCw, 
  Download, 
  Plus, 
  Filter, 
  Lock, 
  Layers, 
  Activity, 
  Share2, 
  Sparkles, 
  Sliders, 
  ArrowUpRight, 
  ArrowDownRight, 
  Radio, 
  Smartphone, 
  Monitor, 
  Check, 
  FileText, 
  Compass, 
  ShoppingBag, 
  Video, 
  Headphones, 
  FileCode,
  Flame,
  ChevronRight,
  LogOut,
  PenTool,
  Bot,
  Gem,
  DownloadCloud
} from 'lucide-react';
import { SiteSettings, ViewType } from '../../types';
import { WordPressContentStudio } from '../dashboard/WordPressContentStudio';
import { HangoutGhAiNewsroom } from '../dashboard/HangoutGhAiNewsroom';
import { StoreJewelryAdminStudio } from '../dashboard/StoreJewelryAdminStudio';
import { OneClickDemoImportStudio } from '../dashboard/OneClickDemoImportStudio';
import { 
  DashboardUser, 
  PageDirectoryItem, 
  ALL_PAGE_DIRECTORY, 
  TRAFFIC_SOURCES, 
  AUDIENCE_GEO, 
  TOP_KEYWORDS, 
  LOGIN_AUDIT_LOGS, 
  UPTIME_NODES, 
  BackupRecord,
  getDashboardUsers, 
  toggleUserRole, 
  toggleUser2FA, 
  addNewDashboardUser, 
  getBackups, 
  triggerNewBackup 
} from '../../services/dashboardData';
import { getSecurityEvents, SecurityEvent } from '../../services/securityService';
import { HangoutLogo } from '../layout/HangoutLogo';

interface DashboardViewProps {
  settings: SiteSettings;
  onNavigate: (view: ViewType, param?: string) => void;
  onOpenAdminDrawer: () => void;
  onSignOut?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  settings,
  onNavigate,
  onOpenAdminDrawer,
  onSignOut
}) => {
  const [activeTab, setActiveTab] = useState<'newsroom' | 'content' | 'store' | 'demo-import' | 'analytics' | 'pages' | 'users' | 'seo' | 'security'>('newsroom');
  
  // Real-time readers ticker
  const [liveReaders, setLiveReaders] = useState(2486);
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveReaders(prev => prev + Math.floor(Math.random() * 9) - 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Time range selector
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | '90d'>('30d');

  // Users state
  const [users, setUsers] = useState<DashboardUser[]>(getDashboardUsers());
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<DashboardUser['role']>('author');

  // Pages Directory state
  const [pageSearch, setPageSearch] = useState('');
  const [selectedPageGroup, setSelectedPageGroup] = useState<string>('All');

  // Backups state
  const [backups, setBackups] = useState<BackupRecord[]>(getBackups());
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [backupSuccessMsg, setBackupSuccessMsg] = useState<string | null>(null);

  // Security incidents
  const [secEvents, setSecEvents] = useState<SecurityEvent[]>(getSecurityEvents());

  // XML Sitemap ping state
  const [sitemapPinged, setSitemapPinged] = useState(false);

  // Handlers
  const handleToggleRole = (id: string) => {
    const updated = toggleUserRole(id);
    setUsers(updated);
  };

  const handleToggle2FA = (id: string) => {
    const updated = toggleUser2FA(id);
    setUsers(updated);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    const updated = addNewDashboardUser({
      name: newUserName,
      username: newUserName.toLowerCase().replace(/\s+/g, ''),
      email: newUserEmail,
      role: newUserRole,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      postsCount: 0,
      twoFactorEnabled: true,
      status: 'active',
      lastLogin: {
        timestamp: 'Never',
        ip: '102.176.65.1',
        location: 'Accra, Ghana',
        device: 'Web Client'
      }
    });
    setUsers(updated);
    setIsAddUserModalOpen(false);
    setNewUserName('');
    setNewUserEmail('');
  };

  const handleTriggerBackup = () => {
    setIsCreatingBackup(true);
    setBackupSuccessMsg(null);
    setTimeout(() => {
      const updated = triggerNewBackup('Full System & Media');
      setBackups(updated);
      setIsCreatingBackup(false);
      setBackupSuccessMsg('Verified snapshot created successfully and stored in local backups registry!');
      setTimeout(() => setBackupSuccessMsg(null), 5000);
    }, 1200);
  };

  const handlePingSitemaps = () => {
    setSitemapPinged(true);
    setTimeout(() => setSitemapPinged(false), 4000);
  };

  // Filtered pages
  const filteredPages = ALL_PAGE_DIRECTORY.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(pageSearch.toLowerCase()) ||
                          item.path.toLowerCase().includes(pageSearch.toLowerCase()) ||
                          item.group.toLowerCase().includes(pageSearch.toLowerCase());
    const matchesGroup = selectedPageGroup === 'All' || item.group === selectedPageGroup;
    return matchesSearch && matchesGroup;
  });

  const pageGroups = ['All', 'Core', 'Editorial & Topics', 'Multimedia Hubs', 'Commerce & Merch', 'Policy & Legal', 'DevOps & WordPress'];

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-neutral-900 pb-20">
      {/* Top Executive Masthead */}
      <div className="bg-neutral-950 text-white border-b border-white/10 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
            {/* Brand & Identity */}
            <div className="flex items-center gap-3.5">
              <div 
                onClick={() => onNavigate('home')}
                className="cursor-pointer group flex items-center gap-3"
                title="Return to Public Homepage"
              >
                <HangoutLogo className="w-10 h-10 shrink-0 group-hover:scale-105 transition-transform" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-black font-display tracking-tight text-white">
                      Hangout GH Executive Dashboard
                    </h1>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-orange-600/30 text-orange-400 border border-orange-500/40 font-bold">
                      CMS v6.7
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Unified Operations, Traffic, Every Page Linked, SEO &amp; Security Control Center
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Status Badges & Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Live Readers Pulsing Badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold shadow-inner">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>{liveReaders.toLocaleString()} Live Visitors</span>
              </div>

              {/* Front site link */}
              <button
                onClick={() => onNavigate('home')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-neutral-300" />
                <span>Visit Front Site</span>
              </button>

              {/* Quick Settings Drawer Toggle */}
              <button
                onClick={onOpenAdminDrawer}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all shadow-sm"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Quick Settings</span>
              </button>

              {/* Lock & Sign Out Button */}
              {onSignOut && (
                <button
                  onClick={onSignOut}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-500/40 text-red-300 text-xs font-semibold transition-colors"
                  title="Sign out and lock CMS dashboard from public view"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Lock &amp; Sign Out</span>
                </button>
              )}
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-white/10 pt-1">
            {[
              { id: 'newsroom', label: 'HANGOUT GH AI NEWSROOM', icon: Bot, highlight: true },
              { id: 'content', label: 'Create Content & Auto-Post', icon: PenTool },
              { id: 'store', label: 'Store & Jewelry Management', icon: Gem },
              { id: 'demo-import', label: 'One-Click Demo Import', icon: DownloadCloud, highlight: true },
              { id: 'analytics', label: 'Website Visitors & Traffic', icon: TrendingUp },
              { id: 'pages', label: `Every Page Linked (${ALL_PAGE_DIRECTORY.length})`, icon: Layers },
              { id: 'users', label: `Users & Roles (${users.length})`, icon: Users },
              { id: 'seo', label: 'SEO & Marketing Performance', icon: Globe },
              { id: 'security', label: 'Security, Backups & Health', icon: ShieldCheck }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-3 px-4 text-xs font-bold whitespace-nowrap border-b-2 transition-all ${
                    isActive
                      ? 'border-[#FF5A1F] text-[#FF5A1F] bg-white/5'
                      : tab.highlight
                        ? 'border-transparent text-orange-400 hover:text-orange-300'
                        : 'border-transparent text-neutral-400 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${tab.highlight && !isActive ? 'text-[#FF5A1F] animate-pulse' : ''}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* TAB -1: HANGOUT GH AI NEWSROOM */}
        {activeTab === 'newsroom' && (
          <HangoutGhAiNewsroom
            onNavigateToArticle={(slug) => onNavigate('article', slug)}
            onNavigateToCategory={(catSlug) => onNavigate('category', catSlug)}
          />
        )}

        {/* TAB 0: WORDPRESS CONTENT STUDIO & SMART AUTO-ROUTER */}
        {activeTab === 'content' && (
          <WordPressContentStudio
            onNavigateToArticle={(slug) => onNavigate('article', slug)}
            onNavigateToCategory={(catSlug) => onNavigate('category', catSlug)}
          />
        )}

        {/* TAB: STORE & JEWELRY DEPARTMENT MANAGEMENT */}
        {activeTab === 'store' && (
          <StoreJewelryAdminStudio
            onNavigateToProduct={(slug) => onNavigate('product-single', slug)}
            onNavigateToJewelryStore={() => onNavigate('store-jewelry')}
          />
        )}

        {/* TAB: ONE-CLICK DEMO IMPORT STUDIO */}
        {activeTab === 'demo-import' && (
          <OneClickDemoImportStudio
            settings={settings}
            onNavigate={onNavigate}
            onOpenAdminDrawer={onOpenAdminDrawer}
            onSwitchTab={(tabId) => setActiveTab(tabId as any)}
          />
        )}

        {/* TAB 1: WEBSITE VISITORS, TRAFFIC SOURCES & AUDIENCE TRENDS */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn">
            {/* KPI Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Total Monthly Visitors</span>
                  <div className="p-2 rounded-xl bg-orange-50 text-orange-600">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-neutral-900 font-display">1,450,200</span>
                  <span className="text-xs font-bold text-emerald-600 flex items-center">
                    <ArrowUpRight className="w-3.5 h-3.5" /> +16.8%
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">Across Ghana, UK, US, Nigeria &amp; Diaspora</p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Total Page Views</span>
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-neutral-900 font-display">4,892,100</span>
                  <span className="text-xs font-bold text-emerald-600 flex items-center">
                    <ArrowUpRight className="w-3.5 h-3.5" /> +22.4%
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">3.37 pages per reader session avg</p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Avg Session Duration</span>
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                    <Clock className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-neutral-900 font-display">4m 18s</span>
                  <span className="text-xs font-bold text-emerald-600 flex items-center">
                    <ArrowUpRight className="w-3.5 h-3.5" /> +38s
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">Elevated by Audio Narration &amp; Story Mode</p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Bounce Rate</span>
                  <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                    <Activity className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-neutral-900 font-display">31.4%</span>
                  <span className="text-xs font-bold text-emerald-600 flex items-center">
                    <ArrowDownRight className="w-3.5 h-3.5" /> -4.2%
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">Industry benchmark for news: 52%</p>
              </div>
            </div>

            {/* Audience Trends & Interactive Timeline */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 font-display">
                    Audience Trends &amp; Daily Traffic Volume
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Aggregated readers and page views over time with peak breakings
                  </p>
                </div>
                <div className="flex items-center bg-neutral-100 p-1 rounded-xl text-xs font-bold">
                  {(['24h', '7d', '30d', '90d'] as const).map(range => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1.5 rounded-lg transition-all ${
                        timeRange === range
                          ? 'bg-white text-neutral-900 shadow-sm'
                          : 'text-neutral-500 hover:text-neutral-900'
                      }`}
                    >
                      {range.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Simulated Visual Trend Chart Bars */}
              <div className="space-y-2 pt-2">
                <div className="h-48 flex items-end gap-2 pt-4 px-2 border-b border-neutral-200">
                  {[
                    { day: 'Mon', h: 65, v: '48.2k' },
                    { day: 'Tue', h: 72, v: '52.1k' },
                    { day: 'Wed', h: 84, v: '61.4k' },
                    { day: 'Thu', h: 95, v: '73.2k' },
                    { day: 'Fri', h: 100, v: '81.9k' },
                    { day: 'Sat', h: 88, v: '68.5k' },
                    { day: 'Sun', h: 78, v: '59.0k' },
                    { day: 'Mon', h: 85, v: '64.1k' },
                    { day: 'Tue', h: 90, v: '69.7k' },
                    { day: 'Wed', h: 94, v: '72.3k' },
                    { day: 'Thu', h: 98, v: '76.8k' },
                    { day: 'Fri', h: 92, v: '71.5k' },
                    { day: 'Sat', h: 80, v: '62.0k' },
                    { day: 'Today', h: 96, v: '75.4k' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                      <div className="text-[10px] font-mono text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-6 bg-neutral-900 text-white px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap">
                        {item.v} readers
                      </div>
                      <div 
                        className="w-full bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-md transition-all group-hover:from-orange-500 group-hover:to-orange-300"
                        style={{ height: `${item.h}%` }}
                      ></div>
                      <span className="text-[10px] font-mono text-neutral-500 truncate w-full text-center">
                        {item.day}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-neutral-500 pt-1">
                  <span>Past 14 Days Traffic Cycle</span>
                  <span className="font-mono text-emerald-600 font-semibold">Peak: Friday Chale Wote Story (+81.9k visits)</span>
                </div>
              </div>
            </div>

            {/* Traffic Sources & Geographic Audience Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Traffic Sources Breakdown */}
              <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 font-display">
                      Traffic Acquisition Sources
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Channel attribution for monthly visitors
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                    Organic Dominance: 70.5%
                  </span>
                </div>

                <div className="space-y-3.5">
                  {TRAFFIC_SOURCES.map(source => (
                    <div key={source.source} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-neutral-800 flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: source.color }}></span>
                          {source.source}
                        </span>
                        <div className="flex items-center gap-2 font-mono">
                          <span className="font-bold text-neutral-900">{source.visitors.toLocaleString()}</span>
                          <span className="text-neutral-400">({source.percentage}%)</span>
                          <span className="text-emerald-600 font-semibold text-[11px]">{source.trend}</span>
                        </div>
                      </div>
                      <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all"
                          style={{ width: `${source.percentage}%`, backgroundColor: source.color }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Geographic Audience Distribution */}
              <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 font-display">
                      Audience Geography
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Primary readership hubs worldwide
                    </p>
                  </div>
                  <Globe className="w-4 h-4 text-neutral-400" />
                </div>

                <div className="space-y-3">
                  {AUDIENCE_GEO.map(geo => (
                    <div key={geo.country} className="p-3 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{geo.flag}</span>
                        <div>
                          <span className="text-xs font-bold text-neutral-900 block">{geo.country}</span>
                          <span className="text-[10px] text-neutral-500 line-clamp-1">{geo.city}</span>
                        </div>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-xs font-bold text-neutral-900 block">{geo.visitors.toLocaleString()}</span>
                        <span className="text-[10px] text-neutral-500 font-bold">{geo.percentage}% share</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-600">
                  <div className="flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Mobile: <strong>78.2%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Desktop: <strong>18.1%</strong></span>
                  </div>
                  <span>Tablet: <strong>3.7%</strong></span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EVERY PAGE LINKED DIRECTORY */}
        {activeTab === 'pages' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header & Controls */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 font-display">
                    Every Page Linked — Site Directory ({filteredPages.length})
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Instant 1-click launch, canonical route paths, HTTP status, and monthly view metrics for every screen
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={pageSearch}
                    onChange={(e) => setPageSearch(e.target.value)}
                    placeholder="Search any page or path..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500 bg-neutral-50"
                  />
                </div>
              </div>

              {/* Group Filter Buttons */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-100">
                {pageGroups.map(group => (
                  <button
                    key={group}
                    onClick={() => setSelectedPageGroup(group)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      selectedPageGroup === group
                        ? 'bg-neutral-900 text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>

            {/* Pages Grid / Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPages.map(page => (
                <div 
                  key={page.id}
                  className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-orange-400 hover:shadow-md transition-all flex flex-col justify-between group space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 font-bold uppercase tracking-wider">
                        {page.group}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                          HTTP {page.status}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-sm font-bold text-neutral-900 group-hover:text-orange-600 transition-colors">
                      {page.title}
                    </h4>

                    <code className="text-[11px] font-mono text-neutral-500 bg-neutral-50 px-2 py-1 rounded block truncate border border-neutral-100">
                      {page.path}
                    </code>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                    <div className="text-neutral-500 text-[11px]">
                      <span>{page.monthlyViews} views/mo</span>
                      <span className="mx-1.5">·</span>
                      <span className="text-emerald-700 font-semibold font-mono">SEO: {page.seoScore}%</span>
                    </div>

                    <button
                      onClick={() => onNavigate(page.view, page.param)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-600 text-orange-600 hover:text-white text-xs font-bold transition-all shadow-sm group-hover:scale-102"
                    >
                      <span>Open Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: USERS & ACCESS MANAGEMENT */}
        {activeTab === 'users' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 font-display">
                  Team Members, Editors &amp; User Accounts ({users.length})
                </h3>
                <p className="text-xs text-neutral-500">
                  Role-based access control (RBAC), 2-factor authentication status, and last login geolocation
                </p>
              </div>

              <button
                onClick={() => setIsAddUserModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Team Member</span>
              </button>
            </div>

            {/* Users Roster Table */}
            <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden divide-y divide-neutral-100">
              {users.map(u => (
                <div key={u.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors">
                  <div className="flex items-center gap-3.5">
                    <img 
                      src={u.avatar} 
                      alt={u.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-orange-500/30"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-neutral-900">{u.name}</span>
                        <span className="text-xs text-neutral-400 font-mono">@{u.username}</span>
                        {u.status === 'active' && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-neutral-500">{u.email}</span>
                      <div className="text-[11px] text-neutral-400 flex items-center gap-2 mt-0.5">
                        <span>{u.postsCount} published articles</span>
                        <span>·</span>
                        <span>Last login: {u.lastLogin.timestamp} from {u.lastLogin.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    {/* Role badge with click to toggle */}
                    <button
                      onClick={() => handleToggleRole(u.id)}
                      title="Click to toggle user role"
                      className="px-3 py-1.5 rounded-lg border text-xs font-mono font-bold uppercase transition-all bg-neutral-100 hover:bg-neutral-200 border-neutral-200 text-neutral-800"
                    >
                      {u.role}
                    </button>

                    {/* 2FA Toggle */}
                    <button
                      onClick={() => handleToggle2FA(u.id)}
                      title="Toggle Two-Factor Authentication"
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                        u.twoFactorEnabled
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-neutral-100 text-neutral-500 hover:text-neutral-900'
                      }`}
                    >
                      <Lock className="w-3 h-3" />
                      <span>{u.twoFactorEnabled ? '2FA Enabled' : '2FA Off'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add User Modal */}
            {isAddUserModalOpen && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
                <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-neutral-200 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                    <h3 className="font-bold text-base text-neutral-900">Add New Team Member</h3>
                    <button 
                      onClick={() => setIsAddUserModalOpen(false)}
                      className="text-neutral-400 hover:text-neutral-600 text-xs font-bold"
                    >
                      Cancel
                    </button>
                  </div>

                  <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                        placeholder="e.g. Yaw Osei"
                        className="w-full p-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                        placeholder="yaw@hangout.gh"
                        className="w-full p-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Assigned Role</label>
                      <select
                        value={newUserRole}
                        onChange={(e) => setNewUserRole(e.target.value as any)}
                        className="w-full p-2.5 rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500"
                      >
                        <option value="author">Author (Publish Stories)</option>
                        <option value="editor">Editor (Review, Edit, Publish)</option>
                        <option value="administrator">Administrator (Full Access)</option>
                        <option value="contributor">Contributor (Draft Only)</option>
                        <option value="subscriber">Subscriber (Reader Member)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold rounded-xl shadow-md transition-all"
                    >
                      Create User Account
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SEO & MARKETING PERFORMANCE */}
        {activeTab === 'seo' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Core Web Vitals & Lighthouse Score Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-neutral-400 font-mono">Performance</span>
                <div className="text-3xl font-black text-emerald-600 font-display">99/100</div>
                <span className="text-[10px] text-neutral-500 block">LCP: 1.1s (Ultra Fast)</span>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-neutral-400 font-mono">Accessibility</span>
                <div className="text-3xl font-black text-emerald-600 font-display">100/100</div>
                <span className="text-[10px] text-neutral-500 block">WCAG AA Compliant</span>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-neutral-400 font-mono">Best Practices</span>
                <div className="text-3xl font-black text-emerald-600 font-display">100/100</div>
                <span className="text-[10px] text-neutral-500 block">HSTS, CSP, HTTP/3</span>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-neutral-400 font-mono">SEO Health</span>
                <div className="text-3xl font-black text-emerald-600 font-display">100/100</div>
                <span className="text-[10px] text-neutral-500 block">JSON-LD NewsArticle</span>
              </div>
            </div>

            {/* Top Organic Search Keywords */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 font-display">
                    Top Ranking Organic Keywords (Google Search Console)
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Search engine queries driving direct organic readership
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  610k Organic Clicks/mo
                </span>
              </div>

              <div className="border border-neutral-200 rounded-2xl overflow-hidden divide-y divide-neutral-100 text-xs">
                {TOP_KEYWORDS.map(kw => (
                  <div key={kw.keyword} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-neutral-50">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-neutral-900">{kw.keyword}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-neutral-100 text-neutral-600">
                          Vol: {kw.volume}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-neutral-400 block">{kw.targetPage}</span>
                    </div>

                    <div className="flex items-center gap-4 font-mono self-end sm:self-center">
                      <div className="text-right">
                        <span className="text-neutral-400 text-[10px] block">CTR</span>
                        <span className="font-bold text-neutral-800">{kw.ctr}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-neutral-400 text-[10px] block">Rank</span>
                        <span className="font-black text-emerald-600 text-sm">#{kw.position}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* XML Sitemaps & Search Engine Ping */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 font-display">
                    XML Sitemaps &amp; Search Engine Indexation
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Auto-generated XML sitemaps registered with Googlebot, Bingbot, and Applebot
                  </p>
                </div>
                <button
                  onClick={handlePingSitemaps}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-black text-white text-xs font-semibold transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${sitemapPinged ? 'animate-spin text-emerald-400' : ''}`} />
                  <span>{sitemapPinged ? 'Pinging Google...' : 'Ping Search Engines'}</span>
                </button>
              </div>

              {sitemapPinged && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Sitemap ping transmitted! Googlebot and Bingbot crawler queues notified of fresh articles.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <span className="text-neutral-500 text-[10px] block">Main Sitemap</span>
                  <span className="font-bold text-neutral-900 block truncate">/sitemap.xml</span>
                  <span className="text-[10px] text-emerald-600">Status 200 OK · 142 URLs</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <span className="text-neutral-500 text-[10px] block">Google News Sitemap</span>
                  <span className="font-bold text-neutral-900 block truncate">/sitemap-news.xml</span>
                  <span className="text-[10px] text-emerald-600">Status 200 OK · Realtime</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <span className="text-neutral-500 text-[10px] block">Video &amp; Media Sitemap</span>
                  <span className="font-bold text-neutral-900 block truncate">/sitemap-video.xml</span>
                  <span className="text-[10px] text-emerald-600">Status 200 OK · 28 Videos</span>
                </div>
              </div>
            </div>

            {/* Social Share Cards Live Preview */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-neutral-900 font-display">
                Social Sharing &amp; OpenGraph Preview (WhatsApp, X, Facebook)
              </h3>
              <div className="p-4 rounded-2xl bg-neutral-900 text-white max-w-lg border border-neutral-800 space-y-3">
                <div className="h-40 rounded-xl overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80" 
                    alt="Social Card Banner" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-mono text-orange-400 font-bold">
                    HANGOUT GH EXCLUSIVE
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-neutral-400 font-mono uppercase">hangout.gh</span>
                  <h4 className="text-sm font-bold text-white leading-tight">
                    Hangout GH — Africa's Stories. Your World.
                  </h4>
                  <p className="text-xs text-neutral-400 line-clamp-2">
                    {settings.tagline} · Premier destination for West African news, Afrobeats culture, business insights, visual story modes, and live streaming.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SECURITY, BACKUPS, UPTIME & SYSTEM HEALTH */}
        {activeTab === 'security' && (
          <div className="space-y-8 animate-fadeIn">
            {/* System Health Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-1.5">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">30-Day Uptime</span>
                  <Server className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-3xl font-black text-emerald-600 font-display">99.98%</div>
                <span className="text-[10px] text-neutral-500 block">0 unplanned outages · 43,200 mins</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-1.5">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">WAF Hacker Shield</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-3xl font-black text-emerald-600 font-display">100% Armed</div>
                <span className="text-[10px] text-neutral-500 block">0 breaches · Deep packet inspection</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-1.5">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">PHP &amp; OPcache</span>
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-3xl font-black text-neutral-900 font-display">PHP 8.3.4</div>
                <span className="text-[10px] text-neutral-500 block">OPcache hit rate: 98.7%</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-1.5">
                <div className="flex items-center justify-between text-neutral-500">
                  <span className="text-xs font-bold uppercase tracking-wider">Media Disk Saver</span>
                  <HardDrive className="w-4 h-4 text-orange-600" />
                </div>
                <div className="text-3xl font-black text-orange-600 font-display">-85.2%</div>
                <span className="text-[10px] text-neutral-500 block">Podcasts in 96k · Video streaming CDN</span>
              </div>
            </div>

            {/* Backups Engine */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 font-display">
                    Automated Backups &amp; Disaster Recovery Registry
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Nightly cryptographic snapshots of WordPress database, uploads, and theme files
                  </p>
                </div>
                <button
                  onClick={handleTriggerBackup}
                  disabled={isCreatingBackup}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white text-xs font-bold transition-all shadow-sm disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isCreatingBackup ? 'animate-spin' : ''}`} />
                  <span>{isCreatingBackup ? 'Creating Snapshot...' : 'Create Snapshot Now'}</span>
                </button>
              </div>

              {backupSuccessMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{backupSuccessMsg}</span>
                </div>
              )}

              <div className="border border-neutral-200 rounded-2xl overflow-hidden divide-y divide-neutral-100 text-xs">
                {backups.map(bkp => (
                  <div key={bkp.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-neutral-50">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Database className="w-3.5 h-3.5 text-neutral-500" />
                        <span className="font-bold text-neutral-900 font-mono">{bkp.filename}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                          {bkp.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <span className="text-[11px] text-neutral-500 block">
                        {bkp.type} · {bkp.sizeMb} MB · Created {bkp.createdAt}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        const blob = new Blob([`-- Hangout GH Simulated Backup\n-- Filename: ${bkp.filename}\n-- Date: ${bkp.createdAt}\n`], { type: 'application/gzip' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = bkp.filename;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 hover:border-neutral-400 text-neutral-700 text-xs font-semibold hover:bg-neutral-50 transition-colors self-end sm:self-center"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download File</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Global Edge CDN Nodes Latency & Uptime */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 font-display">
                    Global Edge CDN Latency &amp; Node Availability
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Real-time ping from global presence nodes
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                  Global Avg: 24ms
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {UPTIME_NODES.map(node => (
                  <div key={node.location} className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">{node.region}</span>
                      <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        {node.uptime30d}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-neutral-900 block">{node.location}</span>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span className="text-xs font-mono font-bold text-neutral-700">{node.latencyMs}ms response</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Login Activity Audit Stream */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 font-display">
                    Login Activity &amp; Authentication Audit Log
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Real-time login attempts, MFA challenges, and IP locations
                  </p>
                </div>
                <Lock className="w-4 h-4 text-neutral-400" />
              </div>

              <div className="border border-neutral-200 rounded-2xl overflow-hidden divide-y divide-neutral-100 text-xs">
                {LOGIN_AUDIT_LOGS.map(log => (
                  <div key={log.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-neutral-50">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-neutral-900 font-mono">@{log.username}</span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                          log.status === 'SUCCESS' 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {log.status}
                        </span>
                        {log.mfaUsed && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-blue-100 text-blue-700">
                            2FA Verified
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-neutral-500 block font-mono">
                        IP: {log.ip} · {log.location} · {log.device}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono text-neutral-400 self-end sm:self-center">
                      {log.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
