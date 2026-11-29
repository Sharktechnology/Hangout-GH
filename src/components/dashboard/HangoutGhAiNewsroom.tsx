import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Play, 
  Pause, 
  AlertOctagon, 
  RefreshCw, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Sliders, 
  SlidersHorizontal,
  Rss, 
  Globe, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  ShieldCheck, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  Eye, 
  Send, 
  Share2, 
  FileText, 
  Check, 
  X, 
  ChevronRight,
  Filter,
  Search,
  Layers,
  ArrowUpRight,
  Zap,
  Info
} from 'lucide-react';
import { 
  NewsroomDashboardData, 
  NewsSource, 
  NewsroomItem, 
  NewsroomSettings, 
  GeneratedArticlePayload 
} from '../../types/newsroom';
import { 
  fetchNewsroomData, 
  updateNewsroomSettings, 
  toggleEmergencyPause, 
  saveNewsSource, 
  deleteNewsSource, 
  approveQueueStory, 
  rejectQueueStory, 
  saveDraftEdits, 
  deleteQueueStory,
  retryQueueStory,
  triggerManualDiscovery,
  pingGoogleSearchConsole,
  testSocialBroadcast
} from '../../services/newsroomService';
import { CATEGORIES } from '../../data/mockData';

interface HangoutGhAiNewsroomProps {
  onNavigateToArticle?: (slug: string) => void;
  onNavigateToCategory?: (categorySlug: string) => void;
}

export const HangoutGhAiNewsroom: React.FC<HangoutGhAiNewsroomProps> = ({
  onNavigateToArticle,
  onNavigateToCategory
}) => {
  const [data, setData] = useState<NewsroomDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'queue' | 'sources' | 'schedules' | 'styles' | 'history' | 'failed' | 'usage' | 'logs' | 'seo_social'>('queue');
  
  // Quick filters for queue
  const [queueFilter, setQueueFilter] = useState<'all' | 'ready_for_review' | 'draft' | 'scheduled' | 'published' | 'failed'>('ready_for_review');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Loading & Action states
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // Modals
  const [isAddSourceModalOpen, setIsAddSourceModalOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<Partial<NewsSource> | null>(null);
  const [previewItem, setPreviewItem] = useState<NewsroomItem | null>(null);
  const [isEditingDraft, setIsEditingDraft] = useState(false);
  const [draftEdits, setDraftEdits] = useState<Partial<GeneratedArticlePayload> & { status?: string; scheduledAt?: string }>({});

  // Fetch data
  const loadData = async () => {
    const res = await fetchNewsroomData();
    if (res) {
      setData(res);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
    // Poll data every 15 seconds to catch background crawler events
    const interval = setInterval(loadData, 15000);
    return () => clearInterval(interval);
  }, []);

  const showNotification = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  // Toggle Automation
  const handleToggleAutomation = async () => {
    if (!data) return;
    const newStatus = !data.settings.automationEnabled;
    const ok = await updateNewsroomSettings({ automationEnabled: newStatus });
    if (ok) {
      setData({
        ...data,
        settings: { ...data.settings, automationEnabled: newStatus }
      });
      showNotification(newStatus ? 'AI Newsroom automation resumed.' : 'AI Newsroom automation paused.');
    }
  };

  // Emergency Pause
  const handleEmergencyPause = async () => {
    const res = await toggleEmergencyPause();
    if (res !== null) {
      await loadData();
      showNotification(res ? 'EMERGENCY PAUSE ENGAGED: All AI operations stopped.' : 'Emergency pause disengaged.');
    }
  };

  // Trigger manual discovery run
  const handleTriggerDiscovery = async () => {
    setIsDiscovering(true);
    showNotification('Running news discovery sweep across all enabled feeds...');
    const res = await triggerManualDiscovery();
    setIsDiscovering(false);
    if (res.success) {
      await loadData();
      showNotification(`Discovery complete: ${res.result?.newDiscovered || 0} stories identified, ${res.result?.processed || 0} processed.`);
    } else {
      showNotification('Discovery failed or server is temporarily unreachable.');
    }
  };

  // Approve & Publish story
  const handleApproveStory = async (itemId: string) => {
    const published = await approveQueueStory(itemId, 'Administrator');
    if (published) {
      await loadData();
      showNotification(`Article published live: "${published.title}"!`);
      if (previewItem && previewItem.id === itemId) {
        setPreviewItem(null);
      }
    }
  };

  // Reject story
  const handleRejectStory = async (itemId: string) => {
    const reason = window.prompt('Reason for rejection / editorial archive:', 'Fails Hangout GH editorial criteria');
    if (!reason) return;
    const ok = await rejectQueueStory(itemId, reason);
    if (ok) {
      await loadData();
      showNotification('Story archived and marked as rejected.');
      if (previewItem && previewItem.id === itemId) {
        setPreviewItem(null);
      }
    }
  };

  // Save draft edits
  const handleSaveDraft = async (itemId: string) => {
    const ok = await saveDraftEdits(itemId, draftEdits);
    if (ok) {
      await loadData();
      setIsEditingDraft(false);
      setPreviewItem(null);
      showNotification('Editorial changes saved to queue.');
    }
  };

  // Delete queue item
  const handleDeleteQueueItem = async (itemId: string, title: string) => {
    if (!window.confirm(`Delete "${title}" permanently from the Editorial Queue?`)) return;
    const ok = await deleteQueueStory(itemId);
    if (ok) {
      await loadData();
      if (previewItem && previewItem.id === itemId) setPreviewItem(null);
      showNotification('Story deleted from Editorial Queue.');
    }
  };

  // Retry failed or insufficient queue item
  const handleRetryQueueItem = async (itemId: string) => {
    showNotification('Re-running Gemini editorial pipeline on queued story...');
    const res = await retryQueueStory(itemId);
    await loadData();
    if (res.success) {
      showNotification('Story reprocessed successfully.');
    } else {
      showNotification(`Retry notice: ${res.error || 'Unable to process story.'}`);
    }
  };

  // Source form handling
  const handleSaveSource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSource || !editingSource.url || !editingSource.name) return;
    
    const ok = await saveNewsSource(editingSource);
    if (ok) {
      await loadData();
      setIsAddSourceModalOpen(false);
      setEditingSource(null);
      showNotification('News source saved successfully.');
    }
  };

  const handleDeleteSource = async (sourceId: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove news source "${name}"?`)) return;
    const ok = await deleteNewsSource(sourceId);
    if (ok) {
      await loadData();
      showNotification(`Source "${name}" removed.`);
    }
  };

  // Google Search Console Ping
  const handlePingGSC = async () => {
    showNotification('Submitting dynamic sitemap to Google Search Console...');
    const res = await pingGoogleSearchConsole();
    if (res.success) {
      await loadData();
      showNotification('Google Search Console successfully pinged with sitemap.xml.');
    } else {
      showNotification(`GSC ping status: ${res.message || 'Notification recorded'}`);
    }
  };

  // Test Social Media Broadcast
  const handleTestSocial = async () => {
    showNotification('Dispatching test social broadcast payload...');
    const res = await testSocialBroadcast();
    if (res.success) {
      await loadData();
      showNotification(`Social dispatch verified! Destinations: ${(res.destinations || []).join(', ')}`);
    } else {
      showNotification('Social broadcast test failed or endpoint unreachable.');
    }
  };

  // Update Integration Settings
  const handleSaveIntegrations = async (integrations: { googleSearchConsole?: any; socialSharingConfig?: any; autoSocialPosting?: boolean }) => {
    const ok = await updateNewsroomSettings(integrations);
    if (ok) {
      await loadData();
      showNotification('SEO & Social Integration configuration updated.');
    }
  };

  if (isLoading || !data) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-neutral-200 shadow-xs">
        <RefreshCw className="w-8 h-8 text-orange-600 animate-spin mx-auto mb-4" />
        <h3 className="text-base font-bold text-neutral-900">Loading Hangout GH AI Newsroom...</h3>
        <p className="text-xs text-neutral-500 mt-1">Connecting to news discovery daemon and Gemini pipeline...</p>
      </div>
    );
  }

  const { settings, sources, queue, usage, logs, stats } = data;

  const filteredQueue = queue.filter(item => {
    if (queueFilter !== 'all' && item.status !== queueFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const titleMatch = (item.generatedArticle?.title || item.originalTitle).toLowerCase().includes(q);
      const sourceMatch = item.sourceName.toLowerCase().includes(q);
      const categoryMatch = (item.generatedArticle?.categoryName || '').toLowerCase().includes(q);
      return titleMatch || sourceMatch || categoryMatch;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn font-sans pb-16">
      {/* SUCCESS / ACTION BANNER */}
      {actionSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-xl flex items-center justify-between text-xs font-semibold shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionSuccessMsg}</span>
          </div>
          <button onClick={() => setActionSuccessMsg(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* EMERGENCY PAUSE ACTIVE ALERT */}
      {settings.emergencyPaused && (
        <div className="bg-red-600 text-white px-5 py-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg animate-pulse">
          <div className="flex items-center gap-3">
            <AlertOctagon className="w-6 h-6 shrink-0" />
            <div>
              <h4 className="font-bold text-sm tracking-wide">EMERGENCY KILL SWITCH ENGAGED</h4>
              <p className="text-xs text-red-100">All automated story discovery, Gemini rewriting, and website publishing have been halted.</p>
            </div>
          </div>
          <button
            onClick={handleEmergencyPause}
            className="px-4 py-2 bg-white text-red-600 font-bold text-xs rounded-xl hover:bg-red-50 transition-colors shadow-xs"
          >
            Disengage &amp; Resume Automation
          </button>
        </div>
      )}

      {/* DASHBOARD HEADER & HERO CONTROL STRIP */}
      <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-neutral-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FF5A1F]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#FF5A1F] text-white shadow-md">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-black tracking-tight font-display">HANGOUT GH AI NEWSROOM</h2>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    settings.emergencyPaused
                      ? 'bg-red-500/30 text-red-300 border border-red-500/40'
                      : settings.automationEnabled
                        ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-500/30 text-amber-300 border border-amber-500/40'
                  }`}>
                    {settings.emergencyPaused ? 'PAUSED' : settings.automationEnabled ? 'ACTIVE & ONLINE' : 'STANDBY'}
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  Fully autonomous news discovery, Gemini editorial humanization, SEO scoring, and publication engine.
                </p>
              </div>
            </div>
          </div>

          {/* PRIMARY ACTION BUTTONS */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Run Discovery Now */}
            <button
              onClick={handleTriggerDiscovery}
              disabled={isDiscovering || settings.emergencyPaused}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold border border-neutral-700 transition-all shadow-xs disabled:opacity-50"
              title="Force an immediate check of all approved RSS feeds and news APIs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isDiscovering ? 'animate-spin text-orange-400' : ''}`} />
              <span>{isDiscovering ? 'Discovering...' : 'Run Discovery Now'}</span>
            </button>

            {/* Toggle Automation */}
            <button
              onClick={handleToggleAutomation}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs ${
                settings.automationEnabled
                  ? 'bg-amber-500 hover:bg-amber-600 text-neutral-950'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-neutral-950'
              }`}
            >
              {settings.automationEnabled ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Automation</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Enable Automation</span>
                </>
              )}
            </button>

            {/* Emergency Kill Switch */}
            <button
              onClick={handleEmergencyPause}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs ${
                settings.emergencyPaused
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-red-600 hover:bg-red-700 text-white shadow-red-900/30'
              }`}
              title="Immediately pause all AI operations and halt publishing"
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              <span>{settings.emergencyPaused ? 'Disengage Pause' : 'Emergency Stop'}</span>
            </button>
          </div>
        </div>

        {/* METRICS ROW */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-6 mt-6 border-t border-neutral-800">
          <div className="bg-neutral-800/60 p-3 rounded-2xl border border-neutral-700/50">
            <span className="text-[10px] uppercase font-bold text-neutral-400 block">Today Published</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-black text-white">{stats.todayPublished}</span>
              <span className="text-[11px] text-neutral-400 font-medium">/ {settings.dailyPublishingLimit} max</span>
            </div>
          </div>

          <div className="bg-neutral-800/60 p-3 rounded-2xl border border-neutral-700/50">
            <span className="text-[10px] uppercase font-bold text-neutral-400 block">Review Queue</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-black text-amber-400">{stats.pendingReview}</span>
              <span className="text-[11px] text-neutral-400 font-medium">awaiting review</span>
            </div>
          </div>

          <div className="bg-neutral-800/60 p-3 rounded-2xl border border-neutral-700/50">
            <span className="text-[10px] uppercase font-bold text-neutral-400 block">Active Sources</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-black text-emerald-400">{stats.activeSources}</span>
              <span className="text-[11px] text-neutral-400 font-medium">feeds live</span>
            </div>
          </div>

          <div className="bg-neutral-800/60 p-3 rounded-2xl border border-neutral-700/50">
            <span className="text-[10px] uppercase font-bold text-neutral-400 block">Quality Average</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-black text-orange-400">{stats.avgQualityScore}%</span>
              <span className="text-[11px] text-neutral-400 font-medium">min {settings.qualityThreshold}%</span>
            </div>
          </div>

          <div className="bg-neutral-800/60 p-3 rounded-2xl border border-neutral-700/50">
            <span className="text-[10px] uppercase font-bold text-neutral-400 block">AI Spend (USD)</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-black text-white">${usage.estimatedCostUsd.toFixed(2)}</span>
              <span className="text-[11px] text-neutral-400 font-medium">/ ${settings.monthlyBudgetLimitUsd}</span>
            </div>
          </div>

          <div className="bg-neutral-800/60 p-3 rounded-2xl border border-neutral-700/50">
            <span className="text-[10px] uppercase font-bold text-neutral-400 block">Publishing Mode</span>
            <div className="mt-1">
              <span className="text-xs font-bold text-white capitalize px-2 py-0.5 rounded-md bg-white/10 inline-block">
                {settings.publishingMode.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar shadow-xs">
        {[
          { id: 'queue', label: `Editorial Queue (${stats.pendingReview})`, icon: Sparkles },
          { id: 'sources', label: `News Sources & Feeds (${sources.length})`, icon: Rss },
          { id: 'schedules', label: 'Schedule & Limits', icon: Clock },
          { id: 'styles', label: 'Editorial Personalities', icon: SlidersHorizontal },
          { id: 'history', label: `Publishing Archive (${stats.totalPublished})`, icon: FileText },
          { id: 'failed', label: `Diagnostic / Failed (${stats.failedTasks})`, icon: AlertTriangle },
          { id: 'seo_social', label: 'SEO & Social Syndication', icon: Globe },
          { id: 'usage', label: 'AI Cost & Budget', icon: DollarSign },
          { id: 'logs', label: 'Execution Audit Logs', icon: Layers }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-2.5 px-4 text-xs font-bold whitespace-nowrap rounded-xl transition-all ${
                isActive
                  ? 'bg-neutral-900 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ============================================================ */}
      {/* TAB 1: EDITORIAL QUEUE & REVIEW ENGINE */}
      {/* ============================================================ */}
      {activeTab === 'queue' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <span className="text-xs font-bold text-neutral-500">Filter:</span>
              {(['ready_for_review', 'draft', 'scheduled', 'all', 'published', 'failed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setQueueFilter(f)}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg capitalize transition-colors ${
                    queueFilter === f
                      ? 'bg-[#FF5A1F] text-white'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {f.replace(/_/g, ' ')}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search queued articles..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-[#FF5A1F]"
              />
            </div>
          </div>

          {/* Queue Items List */}
          {filteredQueue.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center shadow-xs">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
              <h4 className="font-bold text-neutral-900 text-sm">Editorial Queue is Clear</h4>
              <p className="text-xs text-neutral-500 mt-1 max-w-md mx-auto">
                No items currently match the selected filter. Click "Run Discovery Now" above to check approved news feeds for new stories.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQueue.map(item => {
                const article = item.generatedArticle;
                const score = item.qualityScore;
                const aiStatusLabel =
                  item.aiProcessingStatus === 'insufficient_material'
                    ? 'Insufficient Source'
                    : item.aiProcessingStatus === 'manual_submission'
                      ? 'Manual Submission'
                      : item.aiProcessingStatus === 'failed'
                        ? 'AI Failed'
                        : 'AI Rewritten';
                const qualityLabel =
                  item.editorialQualityStatus === 'failed_checks'
                    ? 'Checks Failed'
                    : item.editorialQualityStatus === 'needs_review'
                      ? 'Needs Review'
                      : 'Quality Passed';

                return (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs hover:border-neutral-300 transition-all"
                  >
                    <div className="p-5 sm:p-6 space-y-4">
                      {/* Top Meta Line */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold text-neutral-500 flex items-center gap-1.5">
                            <Rss className="w-3 h-3 text-orange-500" />
                            Source: <strong className="text-neutral-900">{item.sourceName}</strong>
                          </span>
                          <span className="text-neutral-300">•</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">
                            {aiStatusLabel}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            item.editorialQualityStatus === 'failed_checks'
                              ? 'bg-red-50 text-red-700'
                              : item.editorialQualityStatus === 'needs_review'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            {qualityLabel}
                          </span>
                          {item.originalUrl && item.originalUrl.startsWith('http') && (
                            <>
                              <span className="text-neutral-300">•</span>
                              <a
                                href={item.originalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-blue-600 hover:underline flex items-center gap-1"
                              >
                                <span>Original Dispatch</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {score && (
                            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                              score.overall >= 80 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                : score.overall >= 65
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              <ShieldCheck className="w-3 h-3" />
                              <span>Quality: {score.overall}%</span>
                            </span>
                          )}

                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                            item.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.status === 'ready_for_review'
                                ? 'bg-amber-100 text-amber-800'
                                : item.status === 'scheduled'
                                  ? 'bg-blue-100 text-blue-800'
                                  : item.status === 'draft'
                                    ? 'bg-neutral-200 text-neutral-800'
                                    : item.status === 'failed'
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-neutral-100 text-neutral-700'
                          }`}>
                            {item.status.replace(/_/g, ' ')}
                          </span>
                        </div>
                      </div>

                      {/* Main Story Content Comparison */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Left: Original Source Wire Material */}
                        <div className="lg:col-span-4 bg-neutral-50 p-4 rounded-xl border border-neutral-100 space-y-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                            {item.submissionType === 'manual' ? 'Manual Submission Info' : 'Raw Source Dispatch'}
                          </span>
                          <h5 className="text-xs font-semibold text-neutral-700 line-clamp-2">
                            {item.originalTitle}
                          </h5>
                          <p className="text-[11px] text-neutral-500 line-clamp-4 leading-relaxed">
                            {item.originalContent}
                          </p>
                          <span className="text-[10px] text-neutral-400 block pt-1">
                            Discovered: {new Date(item.discoveredAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        {/* Right: Hangout GH Editorial Transformation */}
                        <div className="lg:col-span-8 space-y-3">
                          {article ? (
                            <>
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 uppercase">
                                      {article.categoryName}
                                    </span>
                                    <span className="text-[11px] text-neutral-400 font-medium">
                                      {article.readTime} • {article.wordCount} words
                                    </span>
                                    {article.videoUrl && (
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-900 text-white">
                                        Video Preserved
                                      </span>
                                    )}
                                    {article.supportingImages && article.supportingImages.length > 0 && (
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                                        +{article.supportingImages.length} Gallery Images
                                      </span>
                                    )}
                                    {article.mediaReuseStatus === 'flagged_for_replacement' && (
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                                        Media Replacement Flagged
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="text-base sm:text-lg font-black text-neutral-900 leading-snug font-display">
                                    {article.title}
                                  </h4>
                                </div>

                                {article.featuredImage && (
                                  <img 
                                    src={article.featuredImage} 
                                    alt={article.imageAlt}
                                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-neutral-200 hidden sm:block" 
                                  />
                                )}
                              </div>

                              <p className="text-xs text-neutral-600 leading-relaxed font-serif">
                                {article.excerpt}
                              </p>

                              {(article.mediaNotice || item.editorialNotes) && (
                                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                                  {item.editorialNotes || article.mediaNotice}
                                </div>
                              )}

                              {/* SEO & Attribution Badges */}
                              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                                <span className="bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded font-mono text-[10px]">
                                  /{article.slug}
                                </span>
                                {article.focusKeyword && (
                                  <span className="bg-orange-50 text-orange-700 px-2 py-0.5 rounded font-mono text-[10px]">
                                    SEO: {article.focusKeyword}
                                  </span>
                                )}
                                <span className="text-neutral-400">•</span>
                                <span className="text-neutral-500 italic">
                                  {article.sourceAttribution}
                                </span>
                              </div>
                            </>
                          ) : (
                            <div className="p-4 bg-red-50 text-red-700 rounded-xl text-xs space-y-1">
                              <strong>Failure Diagnostics:</strong>
                              <p>{item.failureReason || 'Insufficient source facts to build full journalistic article.'}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Editorial Actions Strip: Preview, Edit, Approve, Reject, Publish, Delete (+ Retry) */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => {
                              setPreviewItem(item);
                              setIsEditingDraft(false);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Preview</span>
                          </button>

                          <button
                            onClick={() => {
                              setPreviewItem(item);
                              setIsEditingDraft(true);
                              setDraftEdits({
                                ...(item.generatedArticle || {}),
                                status: item.status,
                                scheduledAt: item.scheduledAt
                              });
                            }}
                            className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          {(item.status === 'failed' || item.aiProcessingStatus === 'insufficient_material') && (
                            <button
                              onClick={() => handleRetryQueueItem(item.id)}
                              className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs flex items-center gap-1.5 transition-colors border border-amber-200"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>Retry</span>
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteQueueItem(item.id, article?.title || item.originalTitle)}
                            className="px-3 py-1.5 rounded-xl text-neutral-500 hover:text-red-600 hover:bg-red-50 font-bold text-xs flex items-center gap-1.5 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {item.status !== 'published' && item.status !== 'rejected' && (
                            <button
                              onClick={() => handleRejectStory(item.id)}
                              className="px-3 py-1.5 rounded-xl text-neutral-500 hover:text-red-600 hover:bg-red-50 font-bold text-xs transition-colors"
                            >
                              Reject
                            </button>
                          )}

                          {item.status !== 'published' && article && (
                            <button
                              onClick={() => handleApproveStory(item.id)}
                              className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{item.status === 'ready_for_review' ? 'Approve & Publish' : 'Publish Now'}</span>
                            </button>
                          )}

                          {item.status === 'published' && (
                            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Live on Website</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: NEWS SOURCES & FEEDS MANAGEMENT */}
      {/* ============================================================ */}
      {activeTab === 'sources' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-neutral-900">Configured News Feeds &amp; Sources</h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                Manage RSS, Atom feeds, and official news APIs monitored by the automated discovery daemon.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingSource({
                  name: '',
                  url: '',
                  feedType: 'rss',
                  category: 'ghana-news',
                  categoryLabel: 'Ghana News',
                  fetchIntervalMinutes: 20,
                  enabled: true
                });
                setIsAddSourceModalOpen(true);
              }}
              className="px-4 py-2 bg-[#FF5A1F] hover:bg-[#E04B14] text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Source</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 uppercase font-bold text-[10px] tracking-wider">
                    <th className="py-3 px-4">Source Name</th>
                    <th className="py-3 px-4">Feed Type &amp; Category</th>
                    <th className="py-3 px-4">Feed URL</th>
                    <th className="py-3 px-4">Frequency</th>
                    <th className="py-3 px-4">Status &amp; Health</th>
                    <th className="py-3 px-4">Discovered / Pub</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {sources.map(source => (
                    <tr key={source.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-neutral-900">
                        <div className="flex items-center gap-2">
                          <Rss className="w-3.5 h-3.5 text-orange-500" />
                          <span>{source.name}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="space-y-0.5">
                          <span className="font-bold text-neutral-700 block">{source.categoryLabel}</span>
                          <span className="text-[10px] text-neutral-400 uppercase font-mono">{source.feedType}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-neutral-500 max-w-xs truncate" title={source.url}>
                        {source.url}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-600">
                        Every {source.fetchIntervalMinutes}m
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          source.lastStatus === 'error'
                            ? 'bg-red-50 text-red-700'
                            : source.enabled
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-neutral-100 text-neutral-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${source.enabled ? 'bg-emerald-500' : 'bg-neutral-400'}`} />
                          {source.lastStatus === 'error' ? 'Feed Error' : source.enabled ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-neutral-700">
                        {source.articlesDiscovered} / <span className="text-emerald-600">{source.articlesPublished}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={async () => {
                              const updated = { ...source, enabled: !source.enabled };
                              await saveNewsSource(updated);
                              await loadData();
                            }}
                            className="p-1.5 rounded-lg hover:bg-neutral-200 text-neutral-600"
                            title={source.enabled ? 'Disable Source' : 'Enable Source'}
                          >
                            {source.enabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
                          </button>
                          <button
                            onClick={() => {
                              setEditingSource(source);
                              setIsAddSourceModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg hover:bg-neutral-200 text-neutral-600"
                            title="Edit Source"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteSource(source.id, source.name)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"
                            title="Delete Source"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: PUBLISHING SCHEDULES & LIMITS */}
      {/* ============================================================ */}
      {activeTab === 'schedules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-6 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-neutral-900">Publishing Mode &amp; Cadence</h3>
              <p className="text-xs text-neutral-500 mt-1">Control how autonomously content goes live to Hangout GH.</p>
            </div>

            <div className="space-y-3">
              {[
                { 
                  id: 'manual_approval', 
                  title: 'Manual Administrator Approval (Recommended)', 
                  desc: 'All generated articles are queued in the AI Newsroom for 1-click human editorial review.' 
                },
                { 
                  id: 'full_auto', 
                  title: 'Full Autonomous Publishing', 
                  desc: 'Articles meeting quality score and daily limits are published directly to the live website without delay.' 
                },
                { 
                  id: 'draft_only', 
                  title: 'WordPress Draft Generation', 
                  desc: 'Articles are saved as drafts in the database for comprehensive manual authoring.' 
                }
              ].map(mode => (
                <label 
                  key={mode.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                    settings.publishingMode === mode.id
                      ? 'border-[#FF5A1F] bg-orange-50/30'
                      : 'border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="publishingMode"
                    checked={settings.publishingMode === mode.id}
                    onChange={async () => {
                      await updateNewsroomSettings({ publishingMode: mode.id as any });
                      await loadData();
                      showNotification(`Publishing mode updated to ${mode.title}.`);
                    }}
                    className="mt-0.5 text-orange-600 focus:ring-orange-500"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-neutral-900">{mode.title}</h5>
                    <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">{mode.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {/* Daily limit setting */}
            <div className="pt-4 border-t border-neutral-100 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-neutral-800">Daily Publishing Quota Limit</span>
                <span className="font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                  {settings.dailyPublishingLimit} articles/day
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={settings.dailyPublishingLimit}
                onChange={async e => {
                  const val = Number(e.target.value);
                  await updateNewsroomSettings({ dailyPublishingLimit: val });
                  await loadData();
                }}
                className="w-full accent-orange-600 cursor-pointer"
              />
              <p className="text-[11px] text-neutral-400">Default is 5 articles/day to protect website SEO and prevent content flooding.</p>
            </div>
          </div>

          {/* Time Windows & Quality Gate */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-6 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-neutral-900">Publishing Window &amp; Quality Gate</h3>
              <p className="text-xs text-neutral-500 mt-1">Restrict automated publishing hours and quality standards.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                <div>
                  <h5 className="text-xs font-bold text-neutral-900">Publishing Hours Window (GMT)</h5>
                  <p className="text-[11px] text-neutral-500">Only publish between active Ghanaian readership hours.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.publishingTimeWindow.enabled}
                  onChange={async e => {
                    const updated = {
                      ...settings.publishingTimeWindow,
                      enabled: e.target.checked
                    };
                    await updateNewsroomSettings({ publishingTimeWindow: updated });
                    await loadData();
                  }}
                  className="rounded text-orange-600 focus:ring-orange-500 h-4 w-4"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-neutral-600 block mb-1">Start Hour (GMT)</label>
                  <select
                    value={settings.publishingTimeWindow.startHour}
                    onChange={async e => {
                      const updated = {
                        ...settings.publishingTimeWindow,
                        startHour: Number(e.target.value)
                      };
                      await updateNewsroomSettings({ publishingTimeWindow: updated });
                      await loadData();
                    }}
                    className="w-full text-xs p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                  >
                    {[5, 6, 7, 8, 9, 10].map(h => (
                      <option key={h} value={h}>{String(h).padStart(2, '0')}:00 GMT</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-neutral-600 block mb-1">End Hour (GMT)</label>
                  <select
                    value={settings.publishingTimeWindow.endHour}
                    onChange={async e => {
                      const updated = {
                        ...settings.publishingTimeWindow,
                        endHour: Number(e.target.value)
                      };
                      await updateNewsroomSettings({ publishingTimeWindow: updated });
                      await loadData();
                    }}
                    className="w-full text-xs p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                  >
                    {[20, 21, 22, 23, 24].map(h => (
                      <option key={h} value={h}>{String(h).padStart(2, '0')}:00 GMT</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quality score threshold */}
              <div className="pt-4 border-t border-neutral-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-neutral-800">Minimum SEO Quality Gate</span>
                  <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {settings.qualityThreshold}% Score
                  </span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="95"
                  value={settings.qualityThreshold}
                  onChange={async e => {
                    const val = Number(e.target.value);
                    await updateNewsroomSettings({ qualityThreshold: val });
                    await loadData();
                  }}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <p className="text-[11px] text-neutral-400">Articles scoring below this threshold are automatically rerouted to the review queue for editorial fixes.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 4: EDITORIAL PERSONALITIES (11 CATEGORIES) */}
      {/* ============================================================ */}
      {activeTab === 'styles' && (
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-6 shadow-xs">
          <div>
            <h3 className="text-base font-bold text-neutral-900">Hangout GH Editorial Personality System</h3>
            <p className="text-xs text-neutral-500 mt-1">
              Customize writing tones, length preferences, and journalistic rules across all 11 core categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(settings.categoryStyles).map(([catKey, style]) => (
              <div key={catKey} className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wide">
                    {catKey.replace(/-/g, ' ')}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-white border border-neutral-200 rounded text-neutral-600 uppercase">
                    {style.lengthPreference}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-neutral-400 block">Editorial Tone:</span>
                    <p className="text-neutral-700 text-[11px] leading-relaxed">{style.tone}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-neutral-400 block">Style Mandate:</span>
                    <p className="text-neutral-700 text-[11px] leading-relaxed">{style.styleGuide}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-neutral-400 block">Target Audience:</span>
                    <p className="text-neutral-500 text-[10px]">{style.targetAudience}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 5: PUBLISHING ARCHIVE / HISTORY */}
      {/* ============================================================ */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">
          <div className="p-5 border-b border-neutral-200">
            <h3 className="text-base font-bold text-neutral-900">Live Website Published Articles</h3>
            <p className="text-xs text-neutral-500 mt-0.5">All stories synthesized by the newsroom and currently live for readers.</p>
          </div>

          <div className="divide-y divide-neutral-100">
            {queue.filter(q => q.status === 'published').length === 0 ? (
              <div className="p-8 text-center text-xs text-neutral-500">
                No articles published yet. Approve stories from the Review Queue or enable Full Autonomous Publishing.
              </div>
            ) : (
              queue.filter(q => q.status === 'published').map(item => (
                <div key={item.id} className="p-4 flex items-center justify-between gap-4 hover:bg-neutral-50">
                  <div className="flex items-center gap-3">
                    {item.generatedArticle?.featuredImage && (
                      <img 
                        src={item.generatedArticle.featuredImage} 
                        alt="" 
                        className="w-12 h-12 rounded-lg object-cover border border-neutral-200 shrink-0" 
                      />
                    )}
                    <div>
                      <h5 className="text-xs font-bold text-neutral-900 line-clamp-1">
                        {item.generatedArticle?.title || item.originalTitle}
                      </h5>
                      <div className="flex items-center gap-2 text-[10px] text-neutral-500 mt-0.5">
                        <span className="font-bold text-orange-600">{item.generatedArticle?.categoryName}</span>
                        <span>•</span>
                        <span>{item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : 'Live'}</span>
                        <span>•</span>
                        <span>Score: {item.qualityScore?.overall}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {onNavigateToArticle && item.generatedArticle && (
                      <button
                        onClick={() => onNavigateToArticle(item.generatedArticle!.slug)}
                        className="px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold flex items-center gap-1"
                      >
                        <span>View Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 6: DIAGNOSTIC / FAILED TASKS */}
      {/* ============================================================ */}
      {activeTab === 'failed' && (
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-4 shadow-xs">
          <div>
            <h3 className="text-base font-bold text-neutral-900">Diagnostic &amp; Failed Task Audit</h3>
            <p className="text-xs text-neutral-500 mt-0.5">Stories rejected by SEO quality filters, duplicates, or source timeouts.</p>
          </div>

          <div className="space-y-3">
            {queue.filter(q => q.status === 'failed' || q.status === 'rejected').length === 0 ? (
              <div className="p-8 text-center text-xs text-emerald-700 bg-emerald-50 rounded-xl">
                Zero failed tasks recorded. All news discovery cycles completed cleanly.
              </div>
            ) : (
              queue.filter(q => q.status === 'failed' || q.status === 'rejected').map(f => (
                <div key={f.id} className="p-4 rounded-xl border border-red-200 bg-red-50/40 flex items-start justify-between gap-4">
                  <div>
                    <h5 className="text-xs font-bold text-neutral-900">{f.originalTitle}</h5>
                    <p className="text-[11px] text-red-700 font-medium mt-1">Reason: {f.failureReason || 'Content quality threshold not met'}</p>
                    <span className="text-[10px] text-neutral-400 mt-1 block">Source: {f.sourceName}</span>
                  </div>
                  <button
                    onClick={() => handleApproveStory(f.id)}
                    className="px-3 py-1 bg-white border border-neutral-300 text-xs font-bold rounded-lg hover:bg-neutral-100 shrink-0"
                  >
                    Force Approve
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 7: AI USAGE & BUDGET MONITORING */}
      {/* ============================================================ */}
      {activeTab === 'usage' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Total API Calls</span>
              <div className="text-3xl font-black text-neutral-900 font-display">{usage.totalRequests}</div>
              <p className="text-[11px] text-neutral-500">Gemini 3.8 Flash editorial requests</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Total Tokens Processed</span>
              <div className="text-3xl font-black text-neutral-900 font-display">
                {((usage.totalPromptTokens + usage.totalCompletionTokens) / 1000).toFixed(1)}k
              </div>
              <p className="text-[11px] text-neutral-500">Prompt: {usage.totalPromptTokens.toLocaleString()} | Completion: {usage.totalCompletionTokens.toLocaleString()}</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Estimated Cost</span>
              <div className="text-3xl font-black text-emerald-600 font-display">
                ${usage.estimatedCostUsd.toFixed(3)}
              </div>
              <p className="text-[11px] text-neutral-500">Cap: ${settings.monthlyBudgetLimitUsd.toFixed(2)} USD / month</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-neutral-900">Budget Limit &amp; Auto-Pause Controls</h4>
            <div className="flex items-center gap-4">
              <input
                type="number"
                step="5"
                min="5"
                max="100"
                value={settings.monthlyBudgetLimitUsd}
                onChange={async e => {
                  const val = Number(e.target.value);
                  await updateNewsroomSettings({ monthlyBudgetLimitUsd: val });
                  await loadData();
                }}
                className="w-32 p-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl font-bold font-mono"
              />
              <span className="text-xs text-neutral-500">
                USD monthly limit. When total spending exceeds this amount, automated AI processing pauses immediately to prevent unexpected costs.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 8: EXECUTION AUDIT LOGS */}
      {/* ============================================================ */}
      {activeTab === 'logs' && (
        <div className="bg-neutral-900 text-neutral-300 rounded-2xl p-6 font-mono text-xs space-y-2 shadow-xl border border-neutral-800">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <span className="text-white font-bold">Newsroom Daemon Audit Log</span>
            <span className="text-[10px] text-neutral-500">Showing last 100 events</span>
          </div>

          <div className="max-h-96 overflow-y-auto space-y-1.5 pt-2">
            {logs.map(log => (
              <div key={log.id} className="flex items-start gap-2 text-[11px] leading-relaxed">
                <span className="text-neutral-500 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <span className={`shrink-0 uppercase text-[9px] font-bold px-1 rounded ${
                  log.level === 'error' 
                    ? 'bg-red-900/60 text-red-300' 
                    : log.level === 'warn'
                      ? 'bg-amber-900/60 text-amber-300'
                      : log.level === 'success'
                        ? 'bg-emerald-900/60 text-emerald-300'
                        : 'bg-neutral-800 text-neutral-400'
                }`}>
                  {log.category}
                </span>
                <span className="text-neutral-200">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 9: TECHNICAL SEO & SOCIAL SYNDICATION */}
      {/* ============================================================ */}
      {activeTab === 'seo_social' && (
        <div className="space-y-6">
          {/* SECTION 1: TECHNICAL SEO & GOOGLE SEARCH CONSOLE */}
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">
                  TECHNICAL SEO &amp; CRAWL OPTIMIZATION
                </span>
                <h3 className="text-xl font-black text-neutral-900 mt-1">
                  Google Search Console &amp; News Sitemaps
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Automated sitemap generation, structured schema markup, and search crawler pinging.
                </p>
              </div>

              <button
                onClick={handlePingGSC}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors shadow-xs shrink-0"
              >
                <Zap className="w-4 h-4" />
                <span>Ping Google Search Console</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1: Standard XML Sitemap */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-900">Standard XML Sitemap</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">
                  Aggregates all published stories, category archives, and multimedia hubs.
                </p>
                <div className="pt-2">
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 underline"
                  >
                    <span>View /sitemap.xml</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 2: Google News Sitemap */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-900">Google News Sitemap</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                    48h Filter
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">
                  Compliant with Google News XML protocol (news:publication, publication_date, title).
                </p>
                <div className="pt-2">
                  <a
                    href="/sitemap-news.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 underline"
                  >
                    <span>View /sitemap-news.xml</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 3: NewsArticle Structured Data */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-900">Schema.org NewsArticle</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                    JSON-LD
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">
                  Embedded automatically in every article view with headline, dates, author, and Hangout GH publisher ID.
                </p>
                <div className="pt-2 flex items-center gap-1 text-[11px] text-emerald-600 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Schema Injected</span>
                </div>
              </div>
            </div>

            {/* GSC Verification Token & Last Ping Status */}
            <div className="p-5 rounded-2xl bg-neutral-900 text-neutral-300 space-y-3 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-neutral-400 block text-[10px] uppercase font-bold tracking-wider">
                    Google Search Console Site Verification
                  </span>
                  <span className="text-white font-bold text-xs">
                    Token: {settings.googleSearchConsole?.verificationToken || 'gsc-hangout-gh-verified-2026'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-neutral-400 block text-[10px] uppercase font-bold tracking-wider">
                    Last Crawler Sitemap Ping
                  </span>
                  <span className="text-emerald-400 font-bold text-xs">
                    {settings.googleSearchConsole?.lastPingAt 
                      ? `${new Date(settings.googleSearchConsole.lastPingAt).toLocaleDateString()} at ${new Date(settings.googleSearchConsole.lastPingAt).toLocaleTimeString()}`
                      : 'Automatic on next published story'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: AUTOMATIC SOCIAL MEDIA SHARING */}
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">
                  SYNDICATION &amp; SOCIAL DISPATCH
                </span>
                <h3 className="text-xl font-black text-neutral-900 mt-1">
                  Automated Social Media Sharing
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Synchronize newly published articles across X (Twitter), Facebook, Instagram, and Telegram.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleTestSocial}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-colors shadow-xs"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Test Broadcast Dispatch</span>
                </button>
              </div>
            </div>

            {/* Config Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
              <div className="space-y-4">
                <div>
                  <label className="font-bold text-neutral-800 block mb-1">
                    Universal Social Webhook URL (Zapier / Buffer / Make / Custom)
                  </label>
                  <input
                    type="url"
                    placeholder="https://hooks.zapier.com/hooks/catch/..."
                    value={settings.socialSharingConfig?.webhookUrl || ''}
                    onChange={e => {
                      const next = {
                        ...settings,
                        socialSharingConfig: {
                          ...(settings.socialSharingConfig || { autoShareOnPublish: true }),
                          webhookUrl: e.target.value
                        }
                      };
                      setData({ ...data, settings: next });
                    }}
                    onBlur={() => handleSaveIntegrations({ socialSharingConfig: settings.socialSharingConfig })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-[11px] focus:outline-none focus:border-orange-500"
                  />
                  <span className="text-[10px] text-neutral-400 block mt-1">
                    When populated, publishes trigger a JSON payload with post captions, article title, and link.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-neutral-800 block mb-1">
                      Telegram Bot Token
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 123456789:ABCdef..."
                      value={settings.socialSharingConfig?.telegramBotToken || ''}
                      onChange={e => {
                        const next = {
                          ...settings,
                          socialSharingConfig: {
                            ...(settings.socialSharingConfig || { autoShareOnPublish: true }),
                            telegramBotToken: e.target.value
                          }
                        };
                        setData({ ...data, settings: next });
                      }}
                      onBlur={() => handleSaveIntegrations({ socialSharingConfig: settings.socialSharingConfig })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-[11px] focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-neutral-800 block mb-1">
                      Telegram Channel ID / Username
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. @hangoutghnews or -100..."
                      value={settings.socialSharingConfig?.telegramChatId || ''}
                      onChange={e => {
                        const next = {
                          ...settings,
                          socialSharingConfig: {
                            ...(settings.socialSharingConfig || { autoShareOnPublish: true }),
                            telegramChatId: e.target.value
                          }
                        };
                        setData({ ...data, settings: next });
                      }}
                      onBlur={() => handleSaveIntegrations({ socialSharingConfig: settings.socialSharingConfig })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-[11px] focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Live Preview Box */}
              <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                  Live Social Media Dispatch Previews
                </span>
                <div className="space-y-2 text-[11px]">
                  <div className="p-3 bg-white rounded-xl border border-neutral-200">
                    <span className="font-bold text-blue-500 block text-[10px]">X (TWITTER):</span>
                    <p className="text-neutral-800 mt-0.5">
                      🇬🇭 Black Sherif announces landmark 12-city "Iron Boy" World Tour across London, New York &amp; Toronto. Full itinerary on Hangout GH #BlackSherif #GhanaMusic
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-neutral-200">
                    <span className="font-bold text-sky-600 block text-[10px]">TELEGRAM CHANNEL DISPATCH:</span>
                    <p className="text-neutral-800 mt-0.5">
                      🇬🇭 <b>TOUR ALERT</b>: Black Sherif confirms 12-city "Iron Boy" World Tour. Full breakdown: https://hangoutgh.com/article/black-sherif-iron-boy-world-tour
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 1: ADD / EDIT SOURCE */}
      {/* ============================================================ */}
      {isAddSourceModalOpen && editingSource && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-base font-bold text-neutral-900">
                {editingSource.id ? 'Edit News Source' : 'Add New News Source'}
              </h3>
              <button onClick={() => setIsAddSourceModalOpen(false)} className="text-neutral-400 hover:text-neutral-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSource} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-neutral-700 block mb-1">Source Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Joy Newsroom / BBC Africa"
                  value={editingSource.name || ''}
                  onChange={e => setEditingSource({ ...editingSource, name: e.target.value })}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-orange-500"
                />
              </div>

              <div>
                <label className="font-bold text-neutral-700 block mb-1">Feed / API URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://example.com/feed or https://api.example.com/news"
                  value={editingSource.url || ''}
                  onChange={e => setEditingSource({ ...editingSource, url: e.target.value })}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-orange-500 font-mono text-[11px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Feed Type</label>
                  <select
                    value={editingSource.feedType || 'rss'}
                    onChange={e => setEditingSource({ ...editingSource, feedType: e.target.value as any })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                  >
                    <option value="rss">RSS 2.0 Feed</option>
                    <option value="atom">Atom Feed</option>
                    <option value="api">Authorized JSON API</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Default Category</label>
                  <select
                    value={editingSource.category || 'ghana-news'}
                    onChange={e => {
                      const catSlug = e.target.value;
                      const catObj = CATEGORIES.find(c => c.slug === catSlug);
                      setEditingSource({
                        ...editingSource,
                        category: catSlug,
                        categoryLabel: catObj ? catObj.name : 'Ghana News'
                      });
                    }}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-neutral-700 block mb-1">Check Frequency (Minutes)</label>
                <select
                  value={editingSource.fetchIntervalMinutes || 20}
                  onChange={e => setEditingSource({ ...editingSource, fetchIntervalMinutes: Number(e.target.value) })}
                  className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                >
                  <option value={15}>Every 15 minutes (High Priority)</option>
                  <option value={20}>Every 20 minutes (Standard)</option>
                  <option value={30}>Every 30 minutes</option>
                  <option value={60}>Every 1 hour</option>
                </select>
              </div>

              <div className="pt-3 border-t border-neutral-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddSourceModalOpen(false)}
                  className="px-4 py-2 text-neutral-600 font-bold hover:bg-neutral-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF5A1F] hover:bg-[#E04B14] text-white font-bold rounded-xl shadow-xs"
                >
                  Save Source
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: FULL ARTICLE PREVIEW / EDIT DRAWER */}
      {/* ============================================================ */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl animate-scaleIn">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                  {isEditingDraft ? 'Edit Generated Story' : 'Hangout GH Article Inspection'}
                </span>
                <h3 className="text-base font-bold text-neutral-900">
                  {previewItem.generatedArticle?.title || previewItem.originalTitle}
                </h3>
              </div>
              <button onClick={() => setPreviewItem(null)} className="text-neutral-400 hover:text-neutral-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {isEditingDraft ? (
              /* DRAFT EDIT FORM */
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Headline</label>
                  <input
                    type="text"
                    value={draftEdits.title || ''}
                    onChange={e => setDraftEdits({ ...draftEdits, title: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">SEO Title (Search Engines)</label>
                    <input
                      type="text"
                      value={draftEdits.seoTitle || ''}
                      onChange={e => setDraftEdits({ ...draftEdits, seoTitle: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Focus Keyword</label>
                    <input
                      type="text"
                      value={draftEdits.focusKeyword || ''}
                      onChange={e => setDraftEdits({ ...draftEdits, focusKeyword: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Featured Image URL</label>
                    <input
                      type="text"
                      value={draftEdits.featuredImage || ''}
                      onChange={e => setDraftEdits({ ...draftEdits, featuredImage: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Image Alt Text</label>
                    <input
                      type="text"
                      value={draftEdits.imageAlt || ''}
                      onChange={e => setDraftEdits({ ...draftEdits, imageAlt: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Category</label>
                    <select
                      value={draftEdits.categorySlug || 'ghana-news'}
                      onChange={e => setDraftEdits({ ...draftEdits, categorySlug: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                    >
                      {CATEGORIES.map(c => (
                        <option key={c.slug} value={c.slug}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Queue Status</label>
                    <select
                      value={draftEdits.status || previewItem.status}
                      onChange={e => setDraftEdits({ ...draftEdits, status: e.target.value })}
                      className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-bold"
                    >
                      <option value="ready_for_review">Pending Review</option>
                      <option value="draft">Draft</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Meta Description / Excerpt</label>
                  <textarea
                    rows={3}
                    value={draftEdits.excerpt || ''}
                    onChange={e => setDraftEdits({ ...draftEdits, excerpt: e.target.value, metaDescription: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-neutral-700 block mb-1">Article Body (Markdown)</label>
                  <textarea
                    rows={12}
                    value={draftEdits.content || ''}
                    onChange={e => setDraftEdits({ ...draftEdits, content: e.target.value })}
                    className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl font-mono text-xs"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                  <button
                    onClick={() => setIsEditingDraft(false)}
                    className="px-4 py-2 font-bold text-neutral-600 hover:bg-neutral-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveDraft(previewItem.id)}
                    className="px-5 py-2 bg-neutral-900 text-white font-bold rounded-xl"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              /* PREVIEW READOUT */
              <div className="space-y-6 text-xs">
                {previewItem.generatedArticle?.featuredImage && (
                  <img
                    src={previewItem.generatedArticle.featuredImage}
                    alt={previewItem.generatedArticle.imageAlt || ''}
                    className="w-full h-56 rounded-2xl object-cover shadow-sm"
                  />
                )}

                {previewItem.generatedArticle?.videoUrl && (
                  <div className="p-3 bg-neutral-900 text-white rounded-xl text-[11px] font-mono">
                    Attached Video: {previewItem.generatedArticle.videoUrl}
                  </div>
                )}

                {previewItem.generatedArticle?.supportingImages && previewItem.generatedArticle.supportingImages.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {previewItem.generatedArticle.supportingImages.map((img, i) => (
                      <img key={i} src={img.url} alt={img.alt || ''} className="h-24 w-full object-cover rounded-xl border border-neutral-200" />
                    ))}
                  </div>
                )}

                <div className="prose prose-sm max-w-none text-neutral-800 space-y-4">
                  <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 text-neutral-600 italic">
                    {previewItem.generatedArticle?.excerpt}
                  </div>
                  <div className="whitespace-pre-line leading-relaxed font-serif text-sm">
                    {previewItem.generatedArticle?.content}
                  </div>
                </div>

                {/* Social Captions Panel */}
                {previewItem.generatedArticle?.socialCaptions && (
                  <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                      Automated Social Media Captions
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                      <div className="p-2.5 bg-white rounded-xl border border-neutral-200">
                        <strong className="block text-blue-500 mb-1">X (Twitter):</strong>
                        <p className="text-neutral-700">{previewItem.generatedArticle.socialCaptions.twitter}</p>
                      </div>
                      <div className="p-2.5 bg-white rounded-xl border border-neutral-200">
                        <strong className="block text-indigo-600 mb-1">Facebook:</strong>
                        <p className="text-neutral-700">{previewItem.generatedArticle.socialCaptions.facebook}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quality Score Breakdown Details */}
                {previewItem.qualityScore && (
                  <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-900">SEO Quality Score Breakdown</span>
                      <span className="text-base font-black text-emerald-700">{previewItem.qualityScore.overall}%</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] pt-1">
                      <div className="bg-white p-2 rounded-lg border border-emerald-100">
                        <span className="text-neutral-500 block">Originality</span>
                        <strong className="text-neutral-900">{previewItem.qualityScore.originality}%</strong>
                      </div>
                      <div className="bg-white p-2 rounded-lg border border-emerald-100">
                        <span className="text-neutral-500 block">Facts</span>
                        <strong className="text-neutral-900">{previewItem.qualityScore.factConsistency}%</strong>
                      </div>
                      <div className="bg-white p-2 rounded-lg border border-emerald-100">
                        <span className="text-neutral-500 block">Readability</span>
                        <strong className="text-neutral-900">{previewItem.qualityScore.readability}%</strong>
                      </div>
                      <div className="bg-white p-2 rounded-lg border border-emerald-100">
                        <span className="text-neutral-500 block">SEO Meta</span>
                        <strong className="text-neutral-900">{previewItem.qualityScore.seoCompleteness}%</strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setIsEditingDraft(true);
                        setDraftEdits({
                          ...(previewItem.generatedArticle || {}),
                          status: previewItem.status,
                          scheduledAt: previewItem.scheduledAt
                        });
                      }}
                      className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 font-bold text-neutral-800"
                    >
                      Edit Draft Content
                    </button>

                    <button
                      onClick={() => handleDeleteQueueItem(previewItem.id, previewItem.generatedArticle?.title || previewItem.originalTitle)}
                      className="px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 font-bold"
                    >
                      Delete
                    </button>
                  </div>

                  {previewItem.status !== 'published' && previewItem.generatedArticle && (
                    <button
                      onClick={() => handleApproveStory(previewItem.id)}
                      className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5 shadow-xs"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve &amp; Publish Now</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
