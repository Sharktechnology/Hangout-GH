import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  Ticket, 
  ShoppingBag, 
  Radio, 
  ShieldCheck, 
  ShieldAlert, 
  TrendingUp, 
  Calendar, 
  Download, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Globe, 
  Eye, 
  Share2, 
  Tv, 
  Headphones, 
  ChevronRight, 
  ChevronDown, 
  FileText, 
  Plus, 
  Lock, 
  HardDrive, 
  Server, 
  RefreshCw, 
  AlertTriangle, 
  Sliders, 
  ArrowUpRight, 
  ExternalLink, 
  ArrowLeft,
  X,
  QrCode,
  Smartphone,
  Laptop,
  Check,
  Building,
  KeyRound,
  Database
} from 'lucide-react';
import { 
  AdminTab, 
  DateRangePreset, 
  AdminKpiOverview, 
  StaffMember, 
  StaffRole,
  HangoutEvent,
  EventAttendee,
  FinancialTransaction
} from '../../types/admin';
import { 
  TRAFFIC_SOURCES, 
  REGIONAL_DEMOGRAPHICS, 
  SEO_KEYWORDS, 
  INTEGRATION_CARDS 
} from '../../data/adminData';
import { ARTICLES, VIDEOS, PODCASTS } from '../../data/mockData';
import { 
  getFilteredKpis, 
  getAdminEvents, 
  getAttendees, 
  toggleAttendeeCheckIn, 
  getStaffList, 
  addStaffMember, 
  toggleStaffStatus, 
  getFinancialTransactions, 
  getBackups, 
  createNewBackup, 
  exportFinancialsCsv, 
  exportAttendeesCsv, 
  exportSecurityLogsCsv, 
  triggerDownload 
} from '../../services/adminService';
import { getCustomerOrders, updateOrderStatus, getStoreProducts } from '../../services/storageService';
import { getSecurityEvents } from '../../services/securityService';
import { CustomerOrder, StoreProduct } from '../../types/store';
import { SiteSettings } from '../../types';

interface AdminDashboardViewProps {
  settings: SiteSettings;
  onBackToSite: () => void;
  onOpenQuickSettings: () => void;
  onNavigateToStore?: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  settings,
  onBackToSite,
  onOpenQuickSettings,
  onNavigateToStore
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dateRange, setDateRange] = useState<DateRangePreset>('30days');
  const [kpis, setKpis] = useState<AdminKpiOverview>(getFilteredKpis('30days'));
  
  // Data States
  const [events, setEvents] = useState<HangoutEvent[]>(getAdminEvents());
  const [attendees, setAttendees] = useState<EventAttendee[]>(getAttendees());
  const [staffList, setStaffList] = useState<StaffMember[]>(getStaffList());
  const [transactions, setTransactions] = useState<FinancialTransaction[]>(getFinancialTransactions());
  const [orders, setOrders] = useState<CustomerOrder[]>(getCustomerOrders());
  const [products, setProducts] = useState<StoreProduct[]>(getStoreProducts());
  const [backups, setBackups] = useState(getBackups());
  const [securityLogs, setSecurityLogs] = useState(getSecurityEvents());

  // Search & Filters
  const [attendeeSearch, setAttendeeSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [transactionSearch, setTransactionSearch] = useState('');
  const [selectedEventFilter, setSelectedEventFilter] = useState<string>('all');
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // Modals & Drawers
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<StaffRole>('senior_editor');
  const [newStaffDept, setNewStaffDept] = useState<'Editorial' | 'Engineering & Security' | 'Commercial & Events' | 'Multimedia Production'>('Editorial');

  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [accraTime, setAccraTime] = useState<string>('');

  // Update Accra live time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setAccraTime(now.toLocaleTimeString('en-US', { 
        timeZone: 'GMT', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      }) + ' GMT (Accra)');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update KPIs on date range change
  useEffect(() => {
    setKpis(getFilteredKpis(dateRange));
  }, [dateRange]);

  const showNotification = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 4000);
  };

  const handleToggleCheckIn = (attendeeId: string) => {
    const updated = toggleAttendeeCheckIn(attendeeId);
    setAttendees(updated);
    setEvents(getAdminEvents());
    const att = updated.find(a => a.id === attendeeId);
    showNotification(att?.checkedIn ? `✓ Checked in: ${att.attendeeName}` : `Check-in reversed for ${att?.attendeeName}`);
  };

  const handleAddStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffEmail.trim()) return;

    const roleMap: Record<StaffRole, { title: string; perms: string[] }> = {
      administrator: { title: 'Executive Administrator', perms: ['all_access', 'manage_staff', 'waf_override'] },
      senior_editor: { title: 'Senior Editor', perms: ['edit_articles', 'publish_stories', 'view_analytics'] },
      multimedia_producer: { title: 'Audio/Video Producer', perms: ['manage_videos', 'upload_podcasts'] },
      event_manager: { title: 'Event Coordinator', perms: ['manage_events', 'scan_tickets'] },
      shop_manager: { title: 'Merch & Store Lead', perms: ['manage_orders', 'update_inventory'] },
      security_auditor: { title: 'Cybersecurity Auditor', perms: ['waf_inspect', 'block_ip', 'system_audit'] }
    };

    const added = addStaffMember({
      name: newStaffName.trim(),
      email: newStaffEmail.trim(),
      role: newStaffRole,
      roleTitle: roleMap[newStaffRole].title,
      department: newStaffDept,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      status: 'active',
      permissions: roleMap[newStaffRole].perms
    });

    setStaffList(added);
    setShowAddStaffModal(false);
    setNewStaffName('');
    setNewStaffEmail('');
    showNotification(`New staff member added with ${newStaffRole} role.`);
  };

  const handleToggleStaffStatus = (id: string) => {
    const updated = toggleStaffStatus(id);
    setStaffList(updated);
    showNotification('Staff permissions updated.');
  };

  const handleCreateBackup = (type: 'full_snapshot' | 'database_only' | 'uploads_only') => {
    setIsCreatingBackup(true);
    setTimeout(() => {
      const snap = createNewBackup(type);
      setBackups(getBackups());
      setIsCreatingBackup(false);
      showNotification(`✓ Snapshot generated: ${snap.filename} (${snap.sizeMb} MB)`);
    }, 1200);
  };

  const handleOrderStatusChange = (orderId: string, status: CustomerOrder['orderStatus']) => {
    const updated = updateOrderStatus(orderId, status);
    setOrders(updated);
    showNotification(`Order status updated to: ${status.replace(/_/g, ' ')}`);
  };

  // Filtered lists
  const filteredAttendees = attendees.filter(a => {
    const matchesSearch = a.attendeeName.toLowerCase().includes(attendeeSearch.toLowerCase()) ||
                          a.ticketNumber.toLowerCase().includes(attendeeSearch.toLowerCase()) ||
                          a.phone.includes(attendeeSearch);
    const matchesEvent = selectedEventFilter === 'all' || a.eventId === selectedEventFilter;
    return matchesSearch && matchesEvent;
  });

  const filteredOrders = orders.filter(o => 
    o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.email.toLowerCase().includes(orderSearch.toLowerCase())
  );

  const filteredTransactions = transactions.filter(t => 
    t.reference.toLowerCase().includes(transactionSearch.toLowerCase()) ||
    t.description.toLowerCase().includes(transactionSearch.toLowerCase()) ||
    t.customerName.toLowerCase().includes(transactionSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0F1012] text-neutral-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {notificationMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#FF5A1F] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slideUp font-medium text-sm">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{notificationMsg}</span>
          <button onClick={() => setNotificationMsg(null)} className="ml-2 hover:opacity-75">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#16181D] border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToSite}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-semibold transition-colors"
            title="Return to public Hangout GH magazine"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-orange-400" />
            <span>View Public Site</span>
          </button>

          <div className="h-5 w-px bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#FF5A1F] to-[#E04810] flex items-center justify-center font-bold text-white text-xs shadow-md">
              GH
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-tight text-white">HANGOUT GH</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30 uppercase tracking-wider">
                  Admin Control Centre
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 hidden md:block">
                Enterprise Media Analytics, Ticketing, Store, RBAC & WAF Shield
              </p>
            </div>
          </div>
        </div>

        {/* Topbar Actions */}
        <div className="flex items-center gap-3">
          {/* Accra GMT Clock */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-[11px] text-neutral-300 font-mono">
            <Clock className="w-3.5 h-3.5 text-orange-400" />
            <span>{accraTime}</span>
          </div>

          {/* Quick Settings Drawer Launcher */}
          <button
            onClick={onOpenQuickSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-semibold transition-colors"
            title="Open quick website settings & design toggles"
          >
            <Sliders className="w-3.5 h-3.5 text-orange-400" />
            <span className="hidden sm:inline">Site Customizer</span>
          </button>

          {/* Active WAF status pill */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WAF: Armed</span>
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Collapsible Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-[#131418] border-r border-white/10 flex flex-col transition-all duration-200 flex-shrink-0`}>
          {/* Sidebar Navigation */}
          <div className="p-3 flex items-center justify-between border-b border-white/5">
            {!sidebarCollapsed && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Navigation Modules
              </span>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 rounded-lg hover:bg-white/5 text-neutral-400 hover:text-white transition-colors ml-auto"
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronRight className={`w-4 h-4 transition-transform ${sidebarCollapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>

          <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
            {[
              { id: 'overview', label: 'Executive Overview', icon: BarChart3, badge: 'Live' },
              { id: 'analytics', label: 'Traffic & Audience', icon: Globe },
              { id: 'content', label: 'Content & Media Hub', icon: FileText },
              { id: 'events', label: 'Events & Ticketing', icon: Ticket, badge: `${events.length}` },
              { id: 'ecommerce', label: 'Merchandise & Orders', icon: ShoppingBag, badge: `${orders.length}` },
              { id: 'financials', label: 'Financials & Revenue', icon: DollarSign },
              { id: 'staff', label: 'Staff & Role RBAC', icon: Users, badge: `${staffList.length}` },
              { id: 'seo', label: 'SEO & Performance', icon: TrendingUp },
              { id: 'security', label: 'Security & WAF Shield', icon: ShieldAlert, badge: `${securityLogs.length}` },
              { id: 'integrations', label: 'WordPress & APIs', icon: Database },
              { id: 'backups', label: 'Backups & Snapshots', icon: HardDrive }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as AdminTab)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive 
                      ? 'bg-[#FF5A1F] text-white shadow-lg shadow-orange-950/40' 
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                  title={item.label}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                  {!sidebarCollapsed && (
                    <span className="flex-1 text-left truncate">{item.label}</span>
                  )}
                  {!sidebarCollapsed && item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-black/30 text-white' : 'bg-white/10 text-neutral-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Stats in Sidebar */}
          {!sidebarCollapsed && (
            <div className="p-4 border-t border-white/5 bg-black/20 text-xs space-y-2">
              <div className="flex justify-between text-neutral-400">
                <span>System Uptime</span>
                <span className="text-emerald-400 font-mono font-semibold">99.98%</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Live Radio Listeners</span>
                <span className="text-orange-400 font-mono font-semibold">{kpis.liveConcurrentListeners}</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Currency</span>
                <span className="text-neutral-200 font-mono">GHS (GH₵)</span>
              </div>
            </div>
          )}
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Bar with Date Range Selector & Quick Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
                {activeTab === 'overview' && 'Executive Overview & Operations Center'}
                {activeTab === 'analytics' && 'Website Traffic & Audience Demographics'}
                {activeTab === 'content' && 'Content, Video & Podcast Performance'}
                {activeTab === 'events' && 'Live Events, Ticketing & Attendance Desk'}
                {activeTab === 'ecommerce' && 'Official Merch Store & Order Fulfillment'}
                {activeTab === 'financials' && 'Revenue, Gateways & Financial Settlement'}
                {activeTab === 'staff' && 'User & Staff Management (Role-Based Access)'}
                {activeTab === 'seo' && 'Search Engine Optimization & Web Vitals'}
                {activeTab === 'security' && 'Hacker Defense, WAF Telemetry & Uptime'}
                {activeTab === 'integrations' && 'WordPress & External API Ecosystem'}
                {activeTab === 'backups' && 'System Health & Disaster Recovery Snapshots'}
              </h1>
              <p className="text-xs text-neutral-400 mt-1">
                Reporting timezone: <strong className="text-neutral-300">Africa/Accra (GMT)</strong> · Real-time synchronized dataset
              </p>
            </div>

            {/* Date Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-[#1A1C22] border border-white/10 rounded-xl p-1 text-xs">
                {[
                  { id: 'today', label: 'Today' },
                  { id: 'yesterday', label: 'Yesterday' },
                  { id: '7days', label: '7 Days' },
                  { id: '30days', label: '30 Days' },
                  { id: 'quarter', label: 'Q1 2026' },
                  { id: 'ytd', label: 'YTD' }
                ].map(p => (
                  <button
                    key={p.id}
                    onClick={() => setDateRange(p.id as DateRangePreset)}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                      dateRange === p.id 
                        ? 'bg-[#FF5A1F] text-white shadow-sm' 
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* CSV Export Button for Current Tab */}
              <button
                onClick={() => {
                  if (activeTab === 'financials') {
                    triggerDownload('hangout_gh_financial_report.csv', exportFinancialsCsv());
                    showNotification('Financial report CSV downloaded.');
                  } else if (activeTab === 'events') {
                    triggerDownload('hangout_gh_event_attendees.csv', exportAttendeesCsv());
                    showNotification('Event attendees CSV downloaded.');
                  } else if (activeTab === 'security') {
                    triggerDownload('hangout_gh_security_incidents.csv', exportSecurityLogsCsv());
                    showNotification('Security incident log CSV downloaded.');
                  } else {
                    triggerDownload('hangout_gh_financial_report.csv', exportFinancialsCsv());
                    showNotification('Summary CSV downloaded.');
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-200 transition-colors"
                title="Download CSV export"
              >
                <Download className="w-3.5 h-3.5 text-orange-400" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* ======================================================== */}
          {/* TAB 1: EXECUTIVE OVERVIEW */}
          {/* ======================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Primary KPI Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#16181D] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between text-neutral-400 text-xs mb-2">
                    <span>Total Readers & Visitors</span>
                    <Globe className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {kpis.totalVisitors.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-medium">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+16.4% vs last period</span>
                  </div>
                </div>

                <div className="bg-[#16181D] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between text-neutral-400 text-xs mb-2">
                    <span>Gross Revenue</span>
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    GH₵ {kpis.grossRevenueGhs.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-neutral-400 mt-2 font-mono">
                    <span>~ ${(kpis.grossRevenueGhs / 15.40).toFixed(0)} USD</span>
                  </div>
                </div>

                <div className="bg-[#16181D] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between text-neutral-400 text-xs mb-2">
                    <span>Tickets & Bookings</span>
                    <Ticket className="w-4 h-4 text-orange-400" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {kpis.totalTicketsSold.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-medium">
                    <span>Accra Sound Labs Live 84% Sold</span>
                  </div>
                </div>

                <div className="bg-[#16181D] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between text-neutral-400 text-xs mb-2">
                    <span>WAF Threats Blocked</span>
                    <ShieldAlert className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {kpis.wafBlockedThreats.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-medium">
                    <span>100% Zero-Day Neutralized</span>
                  </div>
                </div>
              </div>

              {/* Secondary Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#121316] border border-white/5 p-4 rounded-2xl">
                <div>
                  <span className="text-neutral-400 text-[11px]">Total Page Views</span>
                  <p className="text-lg font-bold font-mono text-white mt-0.5">{kpis.totalPageViews.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-neutral-400 text-[11px]">Average Read Duration</span>
                  <p className="text-lg font-bold font-mono text-white mt-0.5">{kpis.avgEngagementTime}</p>
                </div>
                <div>
                  <span className="text-neutral-400 text-[11px]">Live Broadcast Listeners</span>
                  <p className="text-lg font-bold font-mono text-orange-400 mt-0.5">{kpis.liveConcurrentListeners} tuned in</p>
                </div>
                <div>
                  <span className="text-neutral-400 text-[11px]">Newsletter Subscribers</span>
                  <p className="text-lg font-bold font-mono text-white mt-0.5">{kpis.activeSubscribers.toLocaleString()}</p>
                </div>
              </div>

              {/* Live Streams & Breaking Operational Banner */}
              <div className="bg-gradient-to-r from-orange-950/40 via-[#18191E] to-[#121316] border border-orange-500/20 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
                    <Radio className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Live Broadcast Active</span>
                      <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold animate-pulse">ON AIR</span>
                    </div>
                    <h3 className="font-bold text-white text-sm mt-0.5">
                      Hangout GH Live Radio · Accra Sound Lab Broadcast (Stream AICC-01)
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                  <button
                    onClick={() => setActiveTab('events')}
                    className="px-3.5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#E04810] text-white text-xs font-bold transition-colors"
                  >
                    Manage Event Check-Ins
                  </button>
                  <button
                    onClick={() => setActiveTab('security')}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    View WAF Threat Feed
                  </button>
                </div>
              </div>

              {/* Two Column Layout: Quick Events & Quick Orders */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upcoming Events Overview */}
                <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-sm flex items-center gap-2">
                      <Ticket className="w-4 h-4 text-orange-400" />
                      <span>Upcoming Live Events & Ticket Velocity</span>
                    </h3>
                    <button 
                      onClick={() => setActiveTab('events')} 
                      className="text-xs text-orange-400 hover:text-orange-300 font-medium"
                    >
                      View all ({events.length}) →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {events.map(evt => {
                      const totalSold = evt.tiers.reduce((sum, t) => sum + t.soldCount, 0);
                      const percent = Math.round((totalSold / evt.totalCapacity) * 100);
                      return (
                        <div key={evt.id} className="p-3.5 rounded-xl bg-black/30 border border-white/5 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-bold text-white text-xs">{evt.title}</h4>
                              <p className="text-[11px] text-neutral-400 flex items-center gap-1.5 mt-0.5">
                                <MapPin className="w-3 h-3 text-orange-400" />
                                <span>{evt.venue} · {evt.date}</span>
                              </p>
                            </div>
                            <span className="text-xs font-mono font-bold text-emerald-400">
                              GH₵ {evt.revenueGhs.toLocaleString()}
                            </span>
                          </div>

                          {/* Capacity Progress Bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-neutral-400">
                              <span>Capacity Sold: {totalSold} / {evt.totalCapacity} seats</span>
                              <span className="font-mono text-white">{percent}%</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                              <div 
                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400" 
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* E-Commerce Recent Orders */}
                <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-sm flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-emerald-400" />
                      <span>Official Store & Merch Orders</span>
                    </h3>
                    <button 
                      onClick={() => setActiveTab('ecommerce')} 
                      className="text-xs text-orange-400 hover:text-orange-300 font-medium"
                    >
                      View all orders →
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {orders.slice(0, 3).map(order => (
                      <div key={order.id} className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-white">{order.orderNumber}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              order.orderStatus === 'completed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                              order.orderStatus === 'dispatched' ? 'bg-blue-950 text-blue-400 border border-blue-500/30' :
                              'bg-amber-950 text-amber-400 border border-amber-500/30'
                            }`}>
                              {order.orderStatus.replace(/_/g, ' ')}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 mt-1">
                            {order.customerName} · {order.items.length} item(s) · {order.paymentMethod.replace(/_/g, ' ')}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-white">GH₵ {order.totalGhs.toFixed(2)}</span>
                          <p className="text-[10px] text-neutral-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 2: TRAFFIC & AUDIENCE ANALYTICS */}
          {/* ======================================================== */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Traffic Channels Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-orange-400" />
                    <span>Audience Acquisition Channels</span>
                  </h3>
                  <div className="space-y-3">
                    {TRAFFIC_SOURCES.map(source => (
                      <div key={source.channel} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-neutral-300 font-medium">{source.channel}</span>
                          <span className="font-mono text-white font-bold">{source.visitors.toLocaleString()} ({source.percentage}%)</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                          <div 
                            className="h-full rounded-full bg-[#FF5A1F]" 
                            style={{ width: `${source.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Device Breakdown */}
                <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-blue-400" />
                    <span>Device & Viewport Distribution</span>
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-center">
                      <Smartphone className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                      <span className="text-2xl font-bold font-mono text-white">78%</span>
                      <p className="text-[11px] text-neutral-400 mt-1">Mobile (Accra/iOS/Android)</p>
                    </div>
                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-center">
                      <Laptop className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <span className="text-2xl font-bold font-mono text-white">18%</span>
                      <p className="text-[11px] text-neutral-400 mt-1">Desktop & Workstation</p>
                    </div>
                    <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-center">
                      <Radio className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <span className="text-2xl font-bold font-mono text-white">4%</span>
                      <p className="text-[11px] text-neutral-400 mt-1">Smart TVs & Tablets</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 text-xs text-neutral-300">
                    💡 <strong className="text-white">Editorial Insight:</strong> Over 78% of Ghanaian readers access Hangout GH via mobile smartphones on MTN and Telecel 4G/5G networks. All articles and interactive Story Modes are fully responsive.
                  </div>
                </div>
              </div>

              {/* Regional Demographics: Ghana vs Global Diaspora */}
              <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-400" />
                    <span>Geographic Distribution (Ghana Regions & Diaspora Communities)</span>
                  </h3>
                  <span className="text-xs text-neutral-400">Total verified sessions: {kpis.totalVisitors.toLocaleString()}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ghana Domestic */}
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-orange-400 border-b border-white/5 pb-2">
                      <span>🇬🇭 Ghana Domestic Readership</span>
                      <span>78% Total</span>
                    </div>
                    {REGIONAL_DEMOGRAPHICS.filter(d => !d.isDiaspora).map(item => (
                      <div key={item.region} className="flex items-center justify-between text-xs">
                        <span className="text-neutral-300">{item.region}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-neutral-400 font-mono">{item.visitors.toLocaleString()}</span>
                          <span className="font-bold font-mono text-white w-10 text-right">{item.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Global Diaspora */}
                  <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-blue-400 border-b border-white/5 pb-2">
                      <span>🌍 Global African Diaspora</span>
                      <span>22% Total</span>
                    </div>
                    {REGIONAL_DEMOGRAPHICS.filter(d => d.isDiaspora).map(item => (
                      <div key={item.region} className="flex items-center justify-between text-xs">
                        <span className="text-neutral-300">{item.region} ({item.country})</span>
                        <div className="flex items-center gap-3">
                          <span className="text-neutral-400 font-mono">{item.visitors.toLocaleString()}</span>
                          <span className="font-bold font-mono text-white w-10 text-right">{item.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 3: CONTENT & MEDIA ANALYTICS */}
          {/* ======================================================== */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <FileText className="w-4 h-4 text-orange-400" />
                    <span>Top Articles & Interactive Story Modes</span>
                  </h3>
                  <span className="text-xs text-neutral-400">{ARTICLES.length} published stories</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Story Title</th>
                        <th className="pb-3 font-semibold">Category</th>
                        <th className="pb-3 font-semibold">Author</th>
                        <th className="pb-3 font-semibold text-right">Reads / Views</th>
                        <th className="pb-3 font-semibold text-right">Avg Read Time</th>
                        <th className="pb-3 font-semibold text-right">Interactive Mode</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {ARTICLES.map(art => (
                        <tr key={art.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-medium text-white max-w-xs truncate">
                            {art.title}
                          </td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded bg-white/10 text-neutral-300 font-mono text-[10px]">
                              {art.category}
                            </span>
                          </td>
                          <td className="py-3 text-neutral-300">{art.author.name}</td>
                          <td className="py-3 text-right font-mono font-bold text-white">
                            {(art.viewsCount || 8420).toLocaleString()}
                          </td>
                          <td className="py-3 text-right text-neutral-300 font-mono">{art.readTime}</td>
                          <td className="py-3 text-right">
                            {art.isStoryMode ? (
                              <span className="px-2 py-0.5 rounded-full bg-orange-950 text-orange-400 border border-orange-500/30 text-[10px] font-bold">
                                Enabled
                              </span>
                            ) : (
                              <span className="text-neutral-500 text-[10px]">Standard</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Videos & Podcasts Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <Tv className="w-4 h-4 text-red-400" />
                    <span>Hangout Watch Video Mini-Docs</span>
                  </h3>
                  <div className="space-y-3">
                    {VIDEOS.map(v => (
                      <div key={v.id} className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between text-xs">
                        <div className="truncate max-w-[220px]">
                          <p className="font-bold text-white truncate">{v.title}</p>
                          <span className="text-[11px] text-neutral-400">{v.duration} · {v.category}</span>
                        </div>
                        <span className="font-mono font-bold text-orange-400">{v.views} views</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-purple-400" />
                    <span>Hangout Listen Podcast Episodes</span>
                  </h3>
                  <div className="space-y-3">
                    {PODCASTS.map(p => (
                      <div key={p.id} className="p-3 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between text-xs">
                        <div className="truncate max-w-[220px]">
                          <p className="font-bold text-white truncate">{p.title}</p>
                          <span className="text-[11px] text-neutral-400">{p.duration} · Host: {p.host.name}</span>
                        </div>
                        <span className="font-mono font-bold text-purple-400">Ep. {p.episode || 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: EVENTS & TICKETING MANAGEMENT */}
          {/* ======================================================== */}
          {activeTab === 'events' && (
            <div className="space-y-6">
              {/* Event Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {events.map(event => {
                  const totalSold = event.tiers.reduce((s, t) => s + t.soldCount, 0);
                  const isFiltered = selectedEventFilter === event.id;
                  return (
                    <div 
                      key={event.id}
                      className={`bg-[#16181D] border rounded-2xl p-5 space-y-4 transition-all ${
                        isFiltered ? 'border-orange-500 shadow-lg shadow-orange-950/20' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30 uppercase">
                          {event.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-400">
                          GH₵ {event.revenueGhs.toLocaleString()}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-white text-sm leading-snug">{event.title}</h3>
                        <p className="text-[11px] text-neutral-400 mt-1 line-clamp-2">{event.theme}</p>
                      </div>

                      <div className="text-xs text-neutral-300 space-y-1">
                        <p className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-orange-400" />
                          <span>{event.date} · {event.time}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-orange-400" />
                          <span>{event.venue}</span>
                        </p>
                      </div>

                      {/* Tier Breakdown */}
                      <div className="space-y-1.5 pt-2 border-t border-white/5">
                        {event.tiers.map(tier => (
                          <div key={tier.id} className="flex justify-between text-[11px]">
                            <span className="text-neutral-400 truncate max-w-[150px]">{tier.name}</span>
                            <span className="font-mono text-white font-semibold">
                              {tier.soldCount}/{tier.totalAvailable} @ GH₵ {tier.priceGhs}
                            </span>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => setSelectedEventFilter(selectedEventFilter === event.id ? 'all' : event.id)}
                        className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                          isFiltered 
                            ? 'bg-orange-600 text-white' 
                            : 'bg-white/5 hover:bg-white/10 text-neutral-200'
                        }`}
                      >
                        {isFiltered ? 'Filtering Attendees (Click to Reset)' : 'Filter Attendees for this Event'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Attendee Roster & Check-In Desk */}
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white text-sm flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-orange-400" />
                      <span>Attendee Roster & Gate Check-In Station</span>
                    </h3>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      Fast-track gate check-in via QR ticket validation or manual search
                    </p>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-neutral-400" />
                      <input
                        type="text"
                        value={attendeeSearch}
                        onChange={(e) => setAttendeeSearch(e.target.value)}
                        placeholder="Search attendee or ticket #..."
                        className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <button
                      onClick={() => triggerDownload('hangout_gh_attendees.csv', exportAttendeesCsv())}
                      className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-neutral-200 border border-white/10 flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-orange-400" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                {/* Attendees Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Ticket Code</th>
                        <th className="pb-3 font-semibold">Attendee</th>
                        <th className="pb-3 font-semibold">Event</th>
                        <th className="pb-3 font-semibold">Tier</th>
                        <th className="pb-3 font-semibold">Amount Paid</th>
                        <th className="pb-3 font-semibold">Payment</th>
                        <th className="pb-3 font-semibold text-center">Status</th>
                        <th className="pb-3 font-semibold text-right">Gate Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredAttendees.map(att => (
                        <tr key={att.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-mono font-semibold text-orange-400">
                            {att.ticketNumber}
                          </td>
                          <td className="py-3">
                            <p className="font-bold text-white">{att.attendeeName}</p>
                            <span className="text-[11px] text-neutral-400">{att.phone}</span>
                          </td>
                          <td className="py-3 text-neutral-300 max-w-[180px] truncate">{att.eventTitle}</td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded bg-white/10 text-neutral-300 text-[10px]">
                              {att.ticketTier}
                            </span>
                          </td>
                          <td className="py-3 font-mono text-white font-bold">
                            GH₵ {att.pricePaidGhs}
                          </td>
                          <td className="py-3 text-neutral-400 uppercase text-[10px]">
                            {att.paymentMethod.replace(/_/g, ' ')}
                          </td>
                          <td className="py-3 text-center">
                            {att.checkedIn ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-bold text-[10px] inline-flex items-center gap-1">
                                <Check className="w-3 h-3" /> Checked In
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-400 border border-amber-500/30 font-medium text-[10px]">
                                Not Arrived
                              </span>
                            )}
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => handleToggleCheckIn(att.id)}
                              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                                att.checkedIn
                                  ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
                                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                              }`}
                            >
                              {att.checkedIn ? 'Undo Check-In' : 'Validate & Check In'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 5: E-COMMERCE & MERCHANDISE */}
          {/* ======================================================== */}
          {activeTab === 'ecommerce' && (
            <div className="space-y-6">
              {/* Product Stock Overview */}
              <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-orange-400" />
                    <span>Official Apparel & Inventory Matrix</span>
                  </h3>
                  {onNavigateToStore && (
                    <button
                      onClick={onNavigateToStore}
                      className="text-xs text-orange-400 hover:text-orange-300 font-semibold"
                    >
                      Open Customer Storefront →
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map(prod => (
                    <div key={prod.id} className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 uppercase">
                            {prod.badge || 'FLAGSHIP'}
                          </span>
                          <h4 className="font-bold text-white text-sm mt-1">{prod.name}</h4>
                          <p className="text-xs text-neutral-400 font-mono">SKU: {prod.sku}</p>
                        </div>
                        <span className="font-mono text-base font-bold text-white">GH₵ {prod.priceGhs}</span>
                      </div>

                      {/* Variants list */}
                      <div className="pt-2 border-t border-white/5 flex flex-wrap gap-2">
                        {prod.variants.map(v => (
                          <span key={v.id} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] text-neutral-300 font-mono">
                            {v.size}: {v.stockQuantity} in stock
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer Orders Queue */}
              <div className="bg-[#16181D] border border-white/10 p-5 rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white text-sm">Customer Orders & Fulfillment Queue</h3>
                    <p className="text-xs text-neutral-400">Dispatches via Accra courier & DHL Express for international orders</p>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-neutral-400" />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Search order number or customer..."
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Order #</th>
                        <th className="pb-3 font-semibold">Customer</th>
                        <th className="pb-3 font-semibold">Address</th>
                        <th className="pb-3 font-semibold">Items</th>
                        <th className="pb-3 font-semibold">Total</th>
                        <th className="pb-3 font-semibold">Payment</th>
                        <th className="pb-3 font-semibold">Status</th>
                        <th className="pb-3 font-semibold text-right">Update Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredOrders.map(order => (
                        <tr key={order.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-mono font-bold text-white">{order.orderNumber}</td>
                          <td className="py-3">
                            <p className="font-bold text-white">{order.customerName}</p>
                            <span className="text-[11px] text-neutral-400">{order.phone}</span>
                          </td>
                          <td className="py-3 text-neutral-300">
                            {order.city}, {order.deliveryRegion}
                            {order.digitalAddress && <span className="block text-[10px] text-neutral-400 font-mono">{order.digitalAddress}</span>}
                          </td>
                          <td className="py-3">
                            {order.items.map(i => (
                              <div key={i.id} className="text-neutral-300">
                                {i.quantity}x {i.productName} ({i.size})
                              </div>
                            ))}
                          </td>
                          <td className="py-3 font-mono font-bold text-white">GH₵ {order.totalGhs.toFixed(2)}</td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-semibold uppercase">
                              {order.paymentStatus}
                            </span>
                          </td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded-full bg-white/10 text-neutral-200 text-[10px] font-semibold">
                              {order.orderStatus.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <select
                              value={order.orderStatus}
                              onChange={(e) => handleOrderStatusChange(order.id, e.target.value as any)}
                              className="bg-black/40 border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-orange-500"
                            >
                              <option value="pre_order_queued">Pre-Order Queued</option>
                              <option value="processing">In Production</option>
                              <option value="dispatched">Dispatched</option>
                              <option value="completed">Completed / Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 6: FINANCIALS & REVENUE SETTLEMENT */}
          {/* ======================================================== */}
          {activeTab === 'financials' && (
            <div className="space-y-6">
              {/* Financial KPI Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">Total Settled (GHS)</span>
                  <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                    GH₵ {kpis.grossRevenueGhs.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-1">Includes Paystack MoMo & Visa settlements</p>
                </div>
                <div className="p-5 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">Net Payout to Bank of Ghana Account</span>
                  <p className="text-2xl font-bold font-mono text-white mt-1">
                    GH₵ {(kpis.grossRevenueGhs * 0.985).toFixed(2)}
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-1">Post 1.5% gateway fees</p>
                </div>
                <div className="p-5 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">Refund Rate</span>
                  <p className="text-2xl font-bold font-mono text-blue-400 mt-1">0.12%</p>
                  <p className="text-[11px] text-emerald-400 mt-1">Industry leading low chargeback</p>
                </div>
              </div>

              {/* Transaction Ledger Table */}
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white text-sm">Financial Transaction Ledger (Ghana Cedis)</h3>
                    <p className="text-xs text-neutral-400">All transactions verified with MTN MoMo, Telecel Cash & Paystack</p>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-neutral-400" />
                      <input
                        type="text"
                        value={transactionSearch}
                        onChange={(e) => setTransactionSearch(e.target.value)}
                        placeholder="Search reference or customer..."
                        className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <button
                      onClick={() => triggerDownload('hangout_gh_financial_transactions.csv', exportFinancialsCsv())}
                      className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-neutral-200 border border-white/10 flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-orange-400" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Reference</th>
                        <th className="pb-3 font-semibold">Date (GMT)</th>
                        <th className="pb-3 font-semibold">Description</th>
                        <th className="pb-3 font-semibold">Gateway</th>
                        <th className="pb-3 font-semibold">Customer</th>
                        <th className="pb-3 font-semibold text-right">Gross (GHS)</th>
                        <th className="pb-3 font-semibold text-right">Fee</th>
                        <th className="pb-3 font-semibold text-right">Net (GHS)</th>
                        <th className="pb-3 font-semibold text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredTransactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-mono font-bold text-orange-400">{tx.reference}</td>
                          <td className="py-3 text-neutral-400">{new Date(tx.date).toLocaleDateString()}</td>
                          <td className="py-3 text-white max-w-xs truncate">{tx.description}</td>
                          <td className="py-3 text-neutral-300">{tx.paymentGateway}</td>
                          <td className="py-3 text-neutral-300">{tx.customerName}</td>
                          <td className="py-3 text-right font-mono font-bold text-white">
                            GH₵ {tx.amountGhs.toFixed(2)}
                          </td>
                          <td className="py-3 text-right font-mono text-neutral-400">
                            GH₵ {tx.gatewayFeeGhs.toFixed(2)}
                          </td>
                          <td className="py-3 text-right font-mono font-bold text-emerald-400">
                            GH₵ {tx.netAmountGhs.toFixed(2)}
                          </td>
                          <td className="py-3 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              tx.status === 'settled' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                              tx.status === 'refunded' ? 'bg-red-950 text-red-400 border border-red-500/30' :
                              'bg-amber-950 text-amber-400 border border-amber-500/30'
                            }`}>
                              {tx.status.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 7: STAFF & USER MANAGEMENT (ROLE-BASED ACCESS CONTROL) */}
          {/* ======================================================== */}
          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white text-sm flex items-center gap-2">
                      <Users className="w-4 h-4 text-orange-400" />
                      <span>Hangout GH Staff & Role-Based Permissions Matrix</span>
                    </h3>
                    <p className="text-xs text-neutral-400">
                      Enforce strict separation of duties between editorial, event scanning, store fulfillment, and security
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAddStaffModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#E04810] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Invite Staff Member</span>
                  </button>
                </div>

                {/* Staff Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Staff Member</th>
                        <th className="pb-3 font-semibold">Department</th>
                        <th className="pb-3 font-semibold">Role & Title</th>
                        <th className="pb-3 font-semibold">Assigned Capabilities</th>
                        <th className="pb-3 font-semibold">Last Active</th>
                        <th className="pb-3 font-semibold">Status</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {staffList.map(member => (
                        <tr key={member.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 flex items-center gap-3">
                            <img 
                              src={member.avatar} 
                              alt={member.name} 
                              className="w-8 h-8 rounded-full object-cover border border-white/10" 
                            />
                            <div>
                              <p className="font-bold text-white">{member.name}</p>
                              <span className="text-[11px] text-neutral-400">{member.email}</span>
                            </div>
                          </td>
                          <td className="py-3 text-neutral-300">{member.department}</td>
                          <td className="py-3">
                            <span className="font-semibold text-white">{member.roleTitle}</span>
                            <span className="block text-[10px] text-orange-400 font-mono">({member.role})</span>
                          </td>
                          <td className="py-3">
                            <div className="flex flex-wrap gap-1 max-w-xs">
                              {member.permissions.map(perm => (
                                <span key={perm} className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-neutral-300 font-mono">
                                  {perm}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 text-neutral-400 text-[11px] font-mono">{member.lastActive}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              member.status === 'active' 
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' 
                                : 'bg-red-950 text-red-400 border border-red-500/30'
                            }`}>
                              {member.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => handleToggleStaffStatus(member.id)}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs transition-colors"
                            >
                              {member.status === 'active' ? 'Suspend' : 'Reactivate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 8: SEO & SEARCH CONSOLE PERFORMANCE */}
          {/* ======================================================== */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              {/* Web Vitals Card */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">LCP (Largest Contentful Paint)</span>
                  <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">1.1s</p>
                  <span className="text-[10px] text-emerald-400">GOOD (Target &lt; 2.5s)</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">FID / INP (Responsiveness)</span>
                  <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">12ms</p>
                  <span className="text-[10px] text-emerald-400">EXCELLENT</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">CLS (Cumulative Layout Shift)</span>
                  <p className="text-2xl font-bold font-mono text-emerald-400 mt-1">0.02</p>
                  <span className="text-[10px] text-emerald-400">GOOD (Target &lt; 0.1)</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#16181D] border border-white/10">
                  <span className="text-neutral-400 text-xs">Google News Sitemap</span>
                  <p className="text-2xl font-bold font-mono text-white mt-1">Indexed</p>
                  <span className="text-[10px] text-emerald-400">200 OK · Daily ping</span>
                </div>
              </div>

              {/* Keyword Performance Table */}
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                <h3 className="font-bold text-white text-sm">Top Search Queries & Organic Rankings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Search Query</th>
                        <th className="pb-3 font-semibold text-right">Clicks</th>
                        <th className="pb-3 font-semibold text-right">Impressions</th>
                        <th className="pb-3 font-semibold text-right">CTR</th>
                        <th className="pb-3 font-semibold text-right">Average Position</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {SEO_KEYWORDS.map(kw => (
                        <tr key={kw.query} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-medium text-white">{kw.query}</td>
                          <td className="py-3 text-right font-mono font-bold text-white">{kw.clicks.toLocaleString()}</td>
                          <td className="py-3 text-right font-mono text-neutral-300">{kw.impressions.toLocaleString()}</td>
                          <td className="py-3 text-right font-mono text-orange-400 font-bold">{kw.ctr}%</td>
                          <td className="py-3 text-right font-mono text-emerald-400 font-bold">#{kw.averagePosition}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 9: SECURITY, WAF TELEMETRY & SYSTEM HEALTH */}
          {/* ======================================================== */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Security Shield Hero Banner */}
              <div className="bg-gradient-to-r from-emerald-950/40 via-[#18191E] to-[#121316] border border-emerald-500/30 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Enterprise WAF Defense Engine Active</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
                        100% ARMED
                      </span>
                    </div>
                    <h3 className="font-bold text-white text-sm mt-0.5">
                      Real-Time Deep Packet Inspection Neutralizing SQLi, XSS, Scanners & Malicious Bots
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => {
                    triggerDownload('hangout_gh_security_logs.csv', exportSecurityLogsCsv());
                    showNotification('Security incident log CSV downloaded.');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Incident Audit Log</span>
                </button>
              </div>

              {/* Threat Feed Table */}
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-purple-400" />
                    <span>Real-Time WAF Intercept Feed & Blocked Hacking Tools</span>
                  </h3>
                  <span className="text-xs text-neutral-400">{securityLogs.length} intercepted events</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Timestamp (GMT)</th>
                        <th className="pb-3 font-semibold">Attack Vector / Tool</th>
                        <th className="pb-3 font-semibold">Target Route</th>
                        <th className="pb-3 font-semibold">Origin IP</th>
                        <th className="pb-3 font-semibold">Disarmed Signature</th>
                        <th className="pb-3 font-semibold text-right">Firewall Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {securityLogs.map(log => (
                        <tr key={log.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-mono text-neutral-400 text-[11px] whitespace-nowrap">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded bg-purple-950/80 text-purple-400 border border-purple-500/30 text-[10px] font-bold">
                              {log.threatType}
                            </span>
                          </td>
                          <td className="py-3 font-mono text-neutral-300">{log.target}</td>
                          <td className="py-3 font-mono text-neutral-400">{log.sourceTool}</td>
                          <td className="py-3 text-neutral-300 max-w-xs truncate">{log.payloadSnippet}</td>
                          <td className="py-3 text-right">
                            <span className="px-2 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-500/30 text-[10px] font-bold">
                              {log.actionTaken}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 10: WORDPRESS & INTEGRATIONS ECOSYSTEM */}
          {/* ======================================================== */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {INTEGRATION_CARDS.map(card => (
                  <div key={card.id} className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 uppercase">
                        {card.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                        {card.badgeText}
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-base">{card.name}</h4>
                    <p className="text-xs text-neutral-400">{card.description}</p>

                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-[11px] font-mono text-neutral-300 flex items-center justify-between">
                      <span className="truncate">{card.endpointOrId}</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Live
                      </span>
                    </div>

                    <p className="text-[10px] text-neutral-500">Status: {card.lastPing}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 11: BACKUPS & SYSTEM HEALTH */}
          {/* ======================================================== */}
          {activeTab === 'backups' && (
            <div className="space-y-6">
              {/* Trigger Backup Card */}
              <div className="bg-[#16181D] border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white text-sm flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-orange-400" />
                      <span>One-Click Disaster Recovery & Snapshot Generator</span>
                    </h3>
                    <p className="text-xs text-neutral-400">
                      Creates standalone, verified compressed archives containing WordPress SQL database and media files
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      disabled={isCreatingBackup}
                      onClick={() => handleCreateBackup('full_snapshot')}
                      className="px-3.5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#E04810] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isCreatingBackup ? 'animate-spin' : ''}`} />
                      <span>{isCreatingBackup ? 'Generating Snapshot...' : 'Create Full Snapshot'}</span>
                    </button>
                    <button
                      disabled={isCreatingBackup}
                      onClick={() => handleCreateBackup('database_only')}
                      className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-semibold transition-colors"
                    >
                      Database Only
                    </button>
                  </div>
                </div>

                {/* Backups List */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-neutral-400 uppercase tracking-wider text-[10px]">
                        <th className="pb-3 font-semibold">Archive Filename</th>
                        <th className="pb-3 font-semibold">Created (GMT)</th>
                        <th className="pb-3 font-semibold">Type</th>
                        <th className="pb-3 font-semibold">Archive Size</th>
                        <th className="pb-3 font-semibold">Integrity Hash</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {backups.map(snap => (
                        <tr key={snap.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 font-mono font-bold text-white flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{snap.filename}</span>
                          </td>
                          <td className="py-3 text-neutral-400">{new Date(snap.createdAt).toLocaleString()}</td>
                          <td className="py-3">
                            <span className="px-2 py-0.5 rounded bg-white/10 text-neutral-300 text-[10px] uppercase font-mono">
                              {snap.type.replace(/_/g, ' ')}
                            </span>
                          </td>
                          <td className="py-3 font-mono text-white font-bold">{snap.sizeMb} MB</td>
                          <td className="py-3 font-mono text-[10px] text-neutral-400 truncate max-w-[150px]">
                            {snap.checksum}
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => {
                                triggerDownload(snap.filename, `# Hangout GH Disaster Recovery Backup\n# Filename: ${snap.filename}\n# Created: ${snap.createdAt}\n# SHA256: ${snap.checksum}\n# SQL Schema & WP-Content manifest verified.`);
                                showNotification(`Downloaded snapshot manifest: ${snap.filename}`);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-orange-400 text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" />
                              <span>Download</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Staff Modal */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#18191E] border border-white/15 rounded-2xl max-w-md w-full p-6 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Invite Staff Member</h3>
              <button onClick={() => setShowAddStaffModal(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStaffSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="e.g. Yaw Poku"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-neutral-300 font-semibold mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={newStaffEmail}
                  onChange={(e) => setNewStaffEmail(e.target.value)}
                  placeholder="yaw.poku@hangoutgh.com"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Department</label>
                  <select
                    value={newStaffDept}
                    onChange={(e) => setNewStaffDept(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Editorial">Editorial</option>
                    <option value="Engineering & Security">Engineering & Security</option>
                    <option value="Commercial & Events">Commercial & Events</option>
                    <option value="Multimedia Production">Multimedia Production</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-300 font-semibold mb-1">Role & Permissions</label>
                  <select
                    value={newStaffRole}
                    onChange={(e) => setNewStaffRole(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="senior_editor">Senior Editor</option>
                    <option value="multimedia_producer">Multimedia Producer</option>
                    <option value="event_manager">Event Manager</option>
                    <option value="shop_manager">Shop Manager</option>
                    <option value="security_auditor">Security Auditor</option>
                    <option value="administrator">Full Administrator</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddStaffModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#E04810] text-white font-bold"
                >
                  Confirm & Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
