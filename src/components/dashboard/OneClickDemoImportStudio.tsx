import React, { useState } from 'react';
import { 
  DownloadCloud, 
  Eye, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Laptop, 
  X, 
  Sparkles, 
  RefreshCw, 
  Layers, 
  ArrowRight, 
  Copy, 
  Check, 
  ExternalLink, 
  Settings, 
  FileText, 
  ShoppingBag, 
  Archive, 
  Terminal,
  Gem,
  Tv,
  Radio,
  Sliders,
  CheckCircle
} from 'lucide-react';
import { 
  DemoPackage, 
  DEMO_PACKAGES, 
  ImportOptions, 
  ImportLog, 
  ImportResult, 
  checkDuplicateContent, 
  executeDemoImport, 
  getLastImportRecord 
} from '../../services/demoImportService';
import { ViewType, SiteSettings } from '../../types';

interface OneClickDemoImportStudioProps {
  settings: SiteSettings;
  onNavigate: (view: ViewType, param?: string) => void;
  onOpenAdminDrawer: () => void;
  onSwitchTab: (tabId: string) => void;
}

export const OneClickDemoImportStudio: React.FC<OneClickDemoImportStudioProps> = ({
  settings,
  onNavigate,
  onOpenAdminDrawer,
  onSwitchTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Preview modal state
  const [previewDemo, setPreviewDemo] = useState<DemoPackage | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'laptop' | 'tablet' | 'mobile'>('desktop');

  // Confirmation modal state
  const [confirmDemo, setConfirmDemo] = useState<DemoPackage | null>(null);
  const [importOptions, setImportOptions] = useState<ImportOptions>({
    createBackup: true,
    importContent: true,
    importSettings: true,
    importWidgets: true,
    preventDuplicates: true
  });

  // Import Execution & Terminal state
  const [isImporting, setIsImporting] = useState<boolean>(false);
  const [importProgress, setImportProgress] = useState<number>(0);
  const [importStepText, setImportStepText] = useState<string>('');
  const [liveLogs, setLiveLogs] = useState<ImportLog[]>([]);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [copiedLog, setCopiedLog] = useState<boolean>(false);

  const lastImport = getLastImportRecord();

  const categories = ['All', 'Flagship News', 'Entertainment & Music', 'Business & Tech', 'Culture & Tourism', 'Luxury E-Commerce'];

  const filteredDemos = DEMO_PACKAGES.filter(demo => {
    const matchesCategory = selectedCategory === 'All' || demo.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      demo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      demo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      demo.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      demo.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleStartImport = async () => {
    if (!confirmDemo) return;
    const demo = confirmDemo;
    setConfirmDemo(null);
    setIsImporting(true);
    setImportProgress(0);
    setImportStepText('Initializing import orchestrator...');
    setLiveLogs([]);
    setImportResult(null);

    try {
      const result = await executeDemoImport(
        demo.id,
        importOptions,
        (percent, stepText, newLog) => {
          setImportProgress(percent);
          setImportStepText(stepText);
          setLiveLogs(prev => [...prev, newLog]);
        }
      );
      setImportResult(result);
    } catch (err: any) {
      alert(`Import error: ${err.message || 'An unexpected error occurred during demo import.'}`);
    } finally {
      setIsImporting(false);
    }
  };

  const handleCopyLogs = () => {
    if (!importResult) return;
    const logText = importResult.logs.map(l => `[${l.timestamp}] [${l.level}] ${l.message}`).join('\n');
    navigator.clipboard?.writeText(logText);
    setCopiedLog(true);
    setTimeout(() => setCopiedLog(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16">
      {/* 1. Executive Studio Masthead */}
      <div className="bg-[#121316] text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A1F]/20 text-[#FF5A1F] border border-[#FF5A1F]/30 text-xs font-mono font-bold uppercase tracking-wider">
              <DownloadCloud className="w-3.5 h-3.5" />
              <span>WordPress OCDI Architecture · Enterprise Engine</span>
            </div>
            
            {lastImport && (
              <div className="flex items-center gap-2 text-xs text-neutral-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Active Preset: <strong>{lastImport.demoName}</strong></span>
                <span className="text-neutral-500">· {lastImport.timestamp}</span>
              </div>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white mb-3">
            One-Click Demo Import Studio
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 max-w-3xl leading-relaxed font-sans mb-6">
            Instantly transform your Hangout GH website with pre-engineered, Gutenberg FSE &amp; WooCommerce demonstration presets.
            Every demo comes with complete block templates, color palettes, typography pairings, sample content, and menu hierarchies — featuring 
            our <strong>Automated Safety Backup Snapshot</strong> and <strong>Zero-Collision Content Deduplication Engine</strong>.
          </p>

          {/* Quick Technical Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center gap-2.5 text-neutral-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span><strong>Safety Snapshot:</strong> Automatic backup prior to any layout change</span>
            </div>
            <div className="flex items-center gap-2.5 text-neutral-300">
              <RefreshCw className="w-4 h-4 text-orange-400 shrink-0" />
              <span><strong>Deduplication:</strong> Prevents duplicate posts, products &amp; slugs</span>
            </div>
            <div className="flex items-center gap-2.5 text-neutral-300">
              <Layers className="w-4 h-4 text-sky-400 shrink-0" />
              <span><strong>WordPress Core:</strong> Full Site Editing (FSE) &amp; Gutenberg Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Filter Bar & Search */}
      <div className="bg-white rounded-2xl border border-black/10 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#121316] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search demo layouts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl text-xs bg-neutral-50 border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F]"
            />
          </div>
        </div>
      </div>

      {/* 3. Demo Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredDemos.map(demo => {
          const isCurrentActive = lastImport?.demoId === demo.id;

          return (
            <div 
              key={demo.id}
              className={`bg-white rounded-3xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${
                isCurrentActive ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-black/10 hover:border-black/20'
              }`}
            >
              {/* Image Preview Banner */}
              <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden group">
                <img 
                  src={demo.previewImage} 
                  alt={demo.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20">
                    {demo.category}
                  </span>
                  {demo.isPopular && (
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FF5A1F] text-white shadow-md">
                      POPULAR
                    </span>
                  )}
                  {isCurrentActive && (
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow-md flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      INSTALLED
                    </span>
                  )}
                </div>

                {/* Floating Swatches */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                  <span className="w-3 h-3 rounded-full border border-white/40" style={{ backgroundColor: demo.colors.primary }}></span>
                  <span className="w-3 h-3 rounded-full border border-white/40" style={{ backgroundColor: demo.colors.secondary }}></span>
                  <span className="w-3 h-3 rounded-full border border-white/40" style={{ backgroundColor: demo.colors.accent }}></span>
                  <span className="text-[10px] font-mono text-white/90 ml-1 font-bold">{demo.dataSize}</span>
                </div>

                {/* Quick Hover Preview Button */}
                <button
                  onClick={() => { setPreviewDemo(demo); setPreviewDevice('desktop'); }}
                  className="absolute inset-0 m-auto w-fit h-fit px-4 py-2.5 rounded-xl bg-white/90 hover:bg-white text-black font-bold text-xs uppercase tracking-wider shadow-xl opacity-0 group-hover:opacity-100 transition-all transform scale-95 group-hover:scale-100 flex items-center gap-2"
                >
                  <Eye className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Preview Demo</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-black font-display text-neutral-900 tracking-tight leading-snug mb-1">
                    {demo.name}
                  </h3>
                  <p className="text-xs font-serif italic text-[#FF5A1F] mb-3">
                    "{demo.tagline}"
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    {demo.description}
                  </p>

                  {/* Core Features */}
                  <div className="space-y-1.5 pt-3 border-t border-neutral-100">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Layout Highlights</p>
                    {demo.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-neutral-700">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-neutral-100 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-neutral-500 font-medium mb-1">
                    <span>Est. Import: {demo.estimatedImportTime}</span>
                    <span>{demo.includedPages.length} Pages Included</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { setPreviewDemo(demo); setPreviewDevice('desktop'); }}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-neutral-600" />
                      <span>Preview</span>
                    </button>

                    <button
                      onClick={() => setConfirmDemo(demo)}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white text-xs font-bold shadow-md transition-all hover:scale-102"
                    >
                      <DownloadCloud className="w-3.5 h-3.5" />
                      <span>{isCurrentActive ? 'Re-Import' : 'One-Click Import'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Interactive Live Demo Preview Modal */}
      {previewDemo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col animate-fadeIn">
          {/* Top Bar with Responsive Device Switcher */}
          <div className="bg-[#121316] text-white px-4 sm:px-6 py-3 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-wider text-[#FF5A1F] hidden sm:inline">LIVE PREVIEW:</span>
              <h2 className="text-sm sm:text-base font-bold text-white truncate max-w-xs sm:max-w-md">
                {previewDemo.name}
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                {previewDemo.category}
              </span>
            </div>

            {/* Device Switcher */}
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  previewDevice === 'desktop' ? 'bg-[#FF5A1F] text-white' : 'text-neutral-300 hover:text-white'
                }`}
                title="Desktop 1440px"
              >
                <Monitor className="w-4 h-4" />
                <span className="hidden md:inline">Desktop</span>
              </button>
              <button
                onClick={() => setPreviewDevice('laptop')}
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  previewDevice === 'laptop' ? 'bg-[#FF5A1F] text-white' : 'text-neutral-300 hover:text-white'
                }`}
                title="Laptop 1024px"
              >
                <Laptop className="w-4 h-4" />
                <span className="hidden md:inline">Laptop</span>
              </button>
              <button
                onClick={() => setPreviewDevice('tablet')}
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  previewDevice === 'tablet' ? 'bg-[#FF5A1F] text-white' : 'text-neutral-300 hover:text-white'
                }`}
                title="Tablet 768px"
              >
                <Tablet className="w-4 h-4" />
                <span className="hidden md:inline">Tablet</span>
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={`p-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  previewDevice === 'mobile' ? 'bg-[#FF5A1F] text-white' : 'text-neutral-300 hover:text-white'
                }`}
                title="Mobile Phone 390px"
              >
                <Smartphone className="w-4 h-4" />
                <span className="hidden md:inline">Mobile</span>
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const demoToImport = previewDemo;
                  setPreviewDemo(null);
                  setConfirmDemo(demoToImport);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
              >
                <DownloadCloud className="w-3.5 h-3.5" />
                <span>Import This Demo</span>
              </button>

              <button
                onClick={() => setPreviewDemo(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
                title="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Interactive Simulation Container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start bg-neutral-950">
            <div 
              className={`bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 border border-white/20 flex flex-col ${
                previewDevice === 'desktop' ? 'w-full max-w-6xl' :
                previewDevice === 'laptop' ? 'w-full max-w-4xl' :
                previewDevice === 'tablet' ? 'w-[768px]' :
                'w-[390px]'
              }`}
            >
              {/* Simulated Browser Bar */}
              <div className="bg-neutral-900 text-white px-4 py-2 border-b border-neutral-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                </div>
                <div className="bg-black/40 px-4 py-1 rounded-md text-[11px] font-mono text-neutral-300 truncate max-w-xs">
                  https://hangout.gh/demos/{previewDemo.id}
                </div>
                <div className="text-[10px] font-bold text-neutral-400">
                  {previewDevice.toUpperCase()} PREVIEW
                </div>
              </div>

              {/* Simulated Demo Page Header */}
              <div className="border-b border-neutral-200">
                {/* Breaking news bar */}
                <div 
                  className="px-4 py-1.5 text-xs text-white font-bold truncate flex items-center gap-2"
                  style={{ backgroundColor: previewDemo.colors.secondary }}
                >
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider" style={{ backgroundColor: previewDemo.colors.primary }}>
                    {previewDemo.themeSettings.breakingNewsTag}
                  </span>
                  <span className="truncate">{previewDemo.themeSettings.breakingNewsHeadline}</span>
                </div>

                {/* Masthead */}
                <div className="p-4 sm:p-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-neutral-900">
                      {previewDemo.themeSettings.siteName}
                    </h2>
                    <p className="text-xs text-neutral-500 font-sans">
                      {previewDemo.themeSettings.tagline}
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-neutral-100 text-neutral-700">
                      BoG GHS/USD: 15.40
                    </span>
                  </div>
                </div>

                {/* Demo Navigation */}
                <div className="px-4 sm:px-6 py-2 bg-neutral-50 border-t border-neutral-200 flex items-center gap-4 text-xs font-bold text-neutral-700 overflow-x-auto no-scrollbar">
                  {previewDemo.includedPages.map((page, i) => (
                    <span key={i} className="whitespace-nowrap hover:text-[#FF5A1F] cursor-pointer">
                      {page.title.split('—')[0].trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Simulated Hero Section */}
              <div className="p-4 sm:p-8 space-y-8">
                <div className="relative rounded-2xl overflow-hidden aspect-[21/9] sm:aspect-[2.4/1] bg-neutral-900">
                  <img 
                    src={previewDemo.previewImage} 
                    alt="Hero" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-8 text-white">
                    <span 
                      className="w-fit text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded mb-2"
                      style={{ backgroundColor: previewDemo.colors.primary }}
                    >
                      {previewDemo.badge}
                    </span>
                    <h3 className="text-xl sm:text-3xl font-black font-display max-w-2xl leading-tight mb-2">
                      {previewDemo.sampleArticles[0]?.title || previewDemo.tagline}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 max-w-xl line-clamp-2">
                      {previewDemo.sampleArticles[0]?.excerpt || previewDemo.description}
                    </p>
                  </div>
                </div>

                {/* Features & Layout Spec Columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-neutral-100 text-left">
                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                    <h4 className="text-xs font-black uppercase tracking-wider text-neutral-400 mb-2">Typography &amp; Palette</h4>
                    <p className="text-xs text-neutral-800 font-semibold mb-1">Headings: {previewDemo.typography.headingFont}</p>
                    <p className="text-xs text-neutral-600 mb-3">Body: {previewDemo.typography.bodyFont}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: previewDemo.colors.primary }}></span>
                        <span className="text-[10px] font-mono text-neutral-600">{previewDemo.colors.primary}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="w-4 h-4 rounded-full border" style={{ backgroundColor: previewDemo.colors.secondary }}></span>
                        <span className="text-[10px] font-mono text-neutral-600">{previewDemo.colors.secondary}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                    <h4 className="text-xs font-black uppercase tracking-wider text-neutral-400 mb-2">Included FSE Pages ({previewDemo.includedPages.length})</h4>
                    <ul className="space-y-1 text-xs text-neutral-700">
                      {previewDemo.includedPages.slice(0, 4).map((p, idx) => (
                        <li key={idx} className="flex items-center justify-between">
                          <span className="truncate">{p.title}</span>
                          <span className="text-[9px] font-mono px-1 rounded bg-neutral-200 text-neutral-600">{p.type}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                    <h4 className="text-xs font-black uppercase tracking-wider text-neutral-400 mb-2">Active Plugins &amp; Widgets</h4>
                    <ul className="space-y-1 text-xs text-neutral-700">
                      {previewDemo.recommendedPlugins.slice(0, 3).map((pl, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span className="truncate">{pl.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Pre-Import Safety Confirmation & Options Modal */}
      {confirmDemo && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-black/10 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <DownloadCloud className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black font-display text-neutral-900 tracking-tight">
                    Install Demo: {confirmDemo.name}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Review import settings, deduplication check &amp; safety backup
                  </p>
                </div>
              </div>
              <button
                onClick={() => setConfirmDemo(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Deduplication Guarantee Banner */}
            {(() => {
              const dupCheck = checkDuplicateContent(confirmDemo.id);
              const totalDups = dupCheck.duplicateArticles.length + dupCheck.duplicateProducts.length;

              return (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Replacement Warning &amp; Deduplication Guard</span>
                  </div>
                  <p className="leading-relaxed">
                    Importing this demo will configure the site's layout, theme settings, and navigation to match the <strong>{confirmDemo.name}</strong> preset.
                    Your existing database articles and store products are protected:
                  </p>
                  <div className="flex items-center gap-2 font-mono text-[11px] bg-amber-100/60 p-2 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {totalDups > 0 
                        ? `Deduplication active: ${totalDups} existing items detected and will be safely skipped.`
                        : 'No slug collisions found. Existing articles and store catalog will be preserved.'}
                    </span>
                  </div>
                </div>
              );
            })()}

            {/* Import Configuration Checkboxes */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">Import Options</p>
              
              <label className="flex items-start gap-3 p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={importOptions.createBackup}
                  onChange={(e) => setImportOptions(prev => ({ ...prev, createBackup: e.target.checked }))}
                  className="mt-0.5 rounded text-[#FF5A1F] focus:ring-[#FF5A1F] h-4 w-4"
                />
                <div className="text-xs">
                  <span className="font-bold text-neutral-900 block">Create automatic safety backup snapshot (Recommended)</span>
                  <span className="text-neutral-500">Backs up existing WordPress settings and SQL dump before any modification.</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={importOptions.preventDuplicates}
                  onChange={(e) => setImportOptions(prev => ({ ...prev, preventDuplicates: e.target.checked }))}
                  className="mt-0.5 rounded text-[#FF5A1F] focus:ring-[#FF5A1F] h-4 w-4"
                />
                <div className="text-xs">
                  <span className="font-bold text-neutral-900 block">Prevent duplicate content</span>
                  <span className="text-neutral-500">Skips posts or products whose slugs already exist in the database.</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={importOptions.importSettings}
                  onChange={(e) => setImportOptions(prev => ({ ...prev, importSettings: e.target.checked }))}
                  className="mt-0.5 rounded text-[#FF5A1F] focus:ring-[#FF5A1F] h-4 w-4"
                />
                <div className="text-xs">
                  <span className="font-bold text-neutral-900 block">Apply theme settings &amp; color palette</span>
                  <span className="text-neutral-500">Updates brand colors, tagline, breaking news ticker and layout options.</span>
                </div>
              </label>
            </div>

            {/* Modal Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
              <button
                onClick={() => setConfirmDemo(null)}
                className="px-4 py-2.5 rounded-xl text-neutral-600 hover:bg-neutral-100 text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleStartImport}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all hover:scale-102"
              >
                <DownloadCloud className="w-4 h-4" />
                <span>Confirm &amp; Import Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Animated Import Execution & Live Terminal Modal */}
      {(isImporting || importResult) && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#121316] text-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-white/10 space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  importResult ? 'bg-emerald-500/20 text-emerald-400' : 'bg-orange-500/20 text-[#FF5A1F]'
                }`}>
                  {importResult ? <CheckCircle className="w-6 h-6" /> : <RefreshCw className="w-6 h-6 animate-spin" />}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black font-display text-white tracking-tight">
                    {importResult ? 'Demo Import Completed Successfully!' : 'Importing WordPress Demo Package...'}
                  </h3>
                  <p className="text-xs text-neutral-400">
                    {importResult ? `Active: ${importResult.demoName}` : importStepText}
                  </p>
                </div>
              </div>

              {importResult && (
                <button
                  onClick={() => setImportResult(null)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-neutral-400">Overall Progress</span>
                <span className={importResult ? 'text-emerald-400' : 'text-[#FF5A1F]'}>
                  {importProgress}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden p-0.5">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    importResult ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-500 to-[#FF5A1F]'
                  }`}
                  style={{ width: `${importProgress}%` }}
                ></div>
              </div>
            </div>

            {/* Terminal Live Output Log */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-neutral-400 font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>OCDI Live Transaction Log ({liveLogs.length} events)</span>
                </span>
                {importResult && (
                  <button
                    onClick={handleCopyLogs}
                    className="flex items-center gap-1 text-[11px] text-neutral-400 hover:text-white font-mono transition-colors"
                  >
                    {copiedLog ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedLog ? 'Copied' : 'Copy Logs'}</span>
                  </button>
                )}
              </div>

              <div className="bg-black/80 rounded-2xl p-4 font-mono text-[11px] h-52 overflow-y-auto space-y-1.5 border border-white/10 select-text no-scrollbar">
                {liveLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-neutral-500 shrink-0">[{log.timestamp}]</span>
                    <span className={`shrink-0 font-bold ${
                      log.level === 'SUCCESS' ? 'text-emerald-400' :
                      log.level === 'STEP' ? 'text-[#FF5A1F]' :
                      log.level === 'WARNING' ? 'text-amber-400' :
                      'text-neutral-300'
                    }`}>
                      [{log.level}]
                    </span>
                    <span className="text-neutral-200">{log.message}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Post-Import Success Action Buttons */}
            {importResult && (
              <div className="pt-4 border-t border-white/10 space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                    <span className="block text-neutral-400 text-[10px]">PAGES</span>
                    <span className="font-mono font-bold text-white">{importResult.importedPagesCount} synced</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                    <span className="block text-neutral-400 text-[10px]">ARTICLES</span>
                    <span className="font-mono font-bold text-white">+{importResult.importedArticlesCount} added</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                    <span className="block text-neutral-400 text-[10px]">DEDUP SKIPPED</span>
                    <span className="font-mono font-bold text-amber-400">{importResult.skippedDuplicatesCount} preserved</span>
                  </div>
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                    <span className="block text-neutral-400 text-[10px]">SAFETY BACKUP</span>
                    <span className="font-mono font-bold text-emerald-400 truncate">{importResult.backupId || 'Verified'}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setImportResult(null);
                        onNavigate('home');
                      }}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Visit Live Website</span>
                    </button>

                    <button
                      onClick={() => {
                        setImportResult(null);
                        onOpenAdminDrawer();
                      }}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors"
                    >
                      <Sliders className="w-4 h-4 text-orange-400" />
                      <span>Customize Colors</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setImportResult(null);
                        onSwitchTab('content');
                      }}
                      className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white font-semibold transition-colors"
                    >
                      <span>Edit Articles</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-white/20">|</span>
                    <button
                      onClick={() => {
                        setImportResult(null);
                        onSwitchTab('store');
                      }}
                      className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white font-semibold transition-colors"
                    >
                      <span>Manage Store</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
