export type AdminTab = 
  | 'overview'
  | 'analytics'
  | 'content'
  | 'events'
  | 'ecommerce'
  | 'financials'
  | 'staff'
  | 'seo'
  | 'security'
  | 'integrations'
  | 'backups';

export type DateRangePreset = 'today' | 'yesterday' | '7days' | '30days' | 'quarter' | 'ytd';

export interface AdminKpiOverview {
  totalVisitors: number;
  totalPageViews: number;
  grossRevenueGhs: number;
  totalTicketsSold: number;
  totalStoreOrders: number;
  liveConcurrentListeners: number;
  activeSubscribers: number;
  wafBlockedThreats: number;
  systemUptimePercent: number;
  avgEngagementTime: string;
}

export interface TrafficSource {
  channel: string;
  visitors: number;
  percentage: number;
  trend: string;
}

export interface RegionDemographic {
  region: string;
  country: string;
  visitors: number;
  percentage: number;
  isDiaspora: boolean;
}

export interface ContentPerformanceItem {
  id: string;
  title: string;
  slug: string;
  type: 'article' | 'video' | 'podcast' | 'story-mode';
  category: string;
  author: string;
  publishedAt: string;
  viewsOrListens: number;
  avgEngagement: string;
  shares: number;
  status: 'published' | 'draft' | 'scheduled';
}

export interface TicketTier {
  id: string;
  name: string;
  priceGhs: number;
  totalAvailable: number;
  soldCount: number;
  description: string;
}

export interface HangoutEvent {
  id: string;
  slug: string;
  title: string;
  theme: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  category: 'Music & Concert' | 'Creative & Culture' | 'Tech & Innovation' | 'Media Summit';
  bannerImage: string;
  status: 'upcoming' | 'ongoing' | 'sold-out' | 'past';
  tiers: TicketTier[];
  checkedInAttendees: number;
  totalCapacity: number;
  revenueGhs: number;
}

export interface EventAttendee {
  id: string;
  ticketNumber: string;
  eventId: string;
  eventTitle: string;
  attendeeName: string;
  email: string;
  phone: string;
  ticketTier: string;
  pricePaidGhs: number;
  purchaseDate: string;
  paymentMethod: 'mtn_momo' | 'telecel_cash' | 'paystack_card';
  checkedIn: boolean;
  checkedInAt?: string;
}

export type StaffRole = 
  | 'administrator'
  | 'senior_editor'
  | 'multimedia_producer'
  | 'event_manager'
  | 'shop_manager'
  | 'security_auditor';

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  roleTitle: string;
  department: 'Editorial' | 'Engineering & Security' | 'Commercial & Events' | 'Multimedia Production';
  avatar: string;
  lastActive: string;
  status: 'active' | 'inactive';
  permissions: string[];
}

export interface FinancialTransaction {
  id: string;
  reference: string;
  date: string;
  description: string;
  category: 'ticket_sale' | 'merch_order' | 'sponsor_placement' | 'digital_access';
  amountGhs: number;
  gatewayFeeGhs: number;
  netAmountGhs: number;
  paymentGateway: 'MTN Mobile Money' | 'Telecel Cash' | 'Paystack Card' | 'AT Money';
  customerName: string;
  customerEmail: string;
  status: 'settled' | 'pending' | 'refunded';
}

export interface SeoKeywordMetric {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  averagePosition: number;
  trend: 'up' | 'down' | 'stable';
}

export interface IntegrationCard {
  id: string;
  name: string;
  category: 'cms' | 'ecommerce' | 'payments' | 'analytics' | 'security' | 'cdn';
  description: string;
  status: 'connected' | 'configured' | 'action_required' | 'optional_inactive';
  lastPing: string;
  endpointOrId: string;
  badgeText: string;
  requiresKey?: boolean;
  setupGuideUrl?: string;
}

export interface BackupSnapshot {
  id: string;
  filename: string;
  createdAt: string;
  sizeMb: number;
  type: 'full_snapshot' | 'database_only' | 'uploads_only';
  status: 'verified' | 'in_progress' | 'archived';
  checksum: string;
}
