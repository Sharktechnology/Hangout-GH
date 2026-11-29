/**
 * Hangout GH — Professional WordPress Dashboard & Executive Analytics Engine
 * Provides live telemetry, user management, traffic & audience trends,
 * page index directory, SEO/marketing performance, security alerts,
 * login activity, backups, uptime, and system health.
 */

import { ViewType } from '../types';

export interface DashboardUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: 'administrator' | 'editor' | 'author' | 'contributor' | 'subscriber';
  avatar: string;
  postsCount: number;
  twoFactorEnabled: boolean;
  status: 'active' | 'suspended' | 'pending';
  lastLogin: {
    timestamp: string;
    ip: string;
    location: string;
    device: string;
  };
}

export interface PageDirectoryItem {
  id: string;
  title: string;
  view: ViewType;
  param?: string;
  path: string;
  group: 'Core' | 'Editorial & Topics' | 'Multimedia Hubs' | 'Commerce & Merch' | 'Policy & Legal' | 'DevOps & WordPress';
  status: 200 | 301 | 404;
  monthlyViews: string;
  seoScore: number;
  lastUpdated: string;
}

export interface TrafficSource {
  source: string;
  category: 'Organic Search' | 'Direct' | 'Social' | 'Referral' | 'Newsletter';
  visitors: number;
  percentage: number;
  trend: string;
  color: string;
}

export interface AudienceGeo {
  country: string;
  city: string;
  visitors: number;
  percentage: number;
  flag: string;
}

export interface TopKeyword {
  keyword: string;
  position: number;
  change: number; // e.g. +2
  volume: string;
  ctr: string;
  targetPage: string;
}

export interface LoginLogEntry {
  id: string;
  username: string;
  ip: string;
  location: string;
  device: string;
  timestamp: string;
  status: 'SUCCESS' | 'BLOCKED_BY_WAF' | 'FAILED_PASSWORD';
  mfaUsed: boolean;
}

export interface BackupRecord {
  id: string;
  filename: string;
  createdAt: string;
  sizeMb: number;
  type: 'Full System & Media' | 'Database Dump (SQL)' | 'Theme & Content';
  status: 'VERIFIED_HEALTHY' | 'CREATING';
  downloadUrl?: string;
}

export interface UptimeNode {
  region: string;
  location: string;
  latencyMs: number;
  status: 'OPTIMAL' | 'FAIR';
  uptime30d: string;
}

const STORAGE_KEY_USERS = 'hangout_dashboard_users_v1';
const STORAGE_KEY_BACKUPS = 'hangout_dashboard_backups_v1';

const INITIAL_USERS: DashboardUser[] = [
  {
    id: 'usr-1',
    name: 'David Ocloo',
    username: 'davidocloo',
    email: 'davidocloo3@gmail.com',
    role: 'administrator',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    postsCount: 142,
    twoFactorEnabled: true,
    status: 'active',
    lastLogin: {
      timestamp: 'Just now',
      ip: '102.176.65.14',
      location: 'Accra, Greater Accra, Ghana',
      device: 'MacBook Pro / Chrome 126'
    }
  },
  {
    id: 'usr-2',
    name: 'Kofi Mensah',
    username: 'kmensah',
    email: 'k.mensah@hangout.gh',
    role: 'administrator',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    postsCount: 528,
    twoFactorEnabled: true,
    status: 'active',
    lastLogin: {
      timestamp: '2 hours ago',
      ip: '154.160.22.89',
      location: 'Kumasi, Ashanti, Ghana',
      device: 'Windows 11 / Firefox 128'
    }
  },
  {
    id: 'usr-3',
    name: 'Akosua Darko',
    username: 'adarko',
    email: 'a.darko@hangout.gh',
    role: 'editor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    postsCount: 319,
    twoFactorEnabled: true,
    status: 'active',
    lastLogin: {
      timestamp: 'Yesterday at 18:40',
      ip: '197.251.134.10',
      location: 'Accra, Ghana',
      device: 'iPad Air / Safari 17.5'
    }
  },
  {
    id: 'usr-4',
    name: 'Kwame Boakye',
    username: 'kboakye',
    email: 'k.boakye@hangout.gh',
    role: 'editor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    postsCount: 164,
    twoFactorEnabled: false,
    status: 'active',
    lastLogin: {
      timestamp: '3 days ago',
      ip: '41.215.160.5',
      location: 'Takoradi, Ghana',
      device: 'iPhone 15 Pro / Safari'
    }
  },
  {
    id: 'usr-5',
    name: 'Ama Sefa',
    username: 'asefa',
    email: 'a.sefa@hangout.gh',
    role: 'author',
    avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=200&q=80',
    postsCount: 88,
    twoFactorEnabled: true,
    status: 'active',
    lastLogin: {
      timestamp: '4 days ago',
      ip: '82.132.247.19',
      location: 'London, United Kingdom',
      device: 'MacBook Air / Safari'
    }
  },
  {
    id: 'usr-6',
    name: 'Ebenezer Quaye',
    username: 'equaye',
    email: 'e.quaye@hangout.gh',
    role: 'contributor',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    postsCount: 19,
    twoFactorEnabled: false,
    status: 'active',
    lastLogin: {
      timestamp: '5 days ago',
      ip: '102.176.90.12',
      location: 'Tema, Ghana',
      device: 'Android / Chrome Mobile'
    }
  }
];

const INITIAL_BACKUPS: BackupRecord[] = [
  {
    id: 'bkp-3',
    filename: 'hangout-gh-full-2026-10-17-daily.sql.gz',
    createdAt: 'Today, 03:00 GMT (Automated)',
    sizeMb: 54.8,
    type: 'Full System & Media',
    status: 'VERIFIED_HEALTHY'
  },
  {
    id: 'bkp-2',
    filename: 'hangout-gh-db-2026-10-16.sql.gz',
    createdAt: 'Yesterday, 03:00 GMT',
    sizeMb: 18.2,
    type: 'Database Dump (SQL)',
    status: 'VERIFIED_HEALTHY'
  },
  {
    id: 'bkp-1',
    filename: 'hangout-gh-theme-plugin-2026-10-15.tar.gz',
    createdAt: '3 days ago',
    sizeMb: 36.4,
    type: 'Theme & Content',
    status: 'VERIFIED_HEALTHY'
  }
];

export const ALL_PAGE_DIRECTORY: PageDirectoryItem[] = [
  // Core
  {
    id: 'pg-home',
    title: 'Homepage (Digital Front Page)',
    view: 'home',
    path: '/',
    group: 'Core',
    status: 200,
    monthlyViews: '648,200',
    seoScore: 99,
    lastUpdated: 'Live Realtime'
  },
  {
    id: 'pg-search',
    title: 'AI Cross-Format Search & Discovery Modal',
    view: 'search',
    path: '/?search=active',
    group: 'Core',
    status: 200,
    monthlyViews: '112,400',
    seoScore: 98,
    lastUpdated: 'Live Realtime'
  },
  {
    id: 'pg-discover',
    title: 'Discover Topic Hub & Editorial Deep Dives',
    view: 'discover',
    path: '/discover',
    group: 'Core',
    status: 200,
    monthlyViews: '86,500',
    seoScore: 97,
    lastUpdated: '1 hour ago'
  },

  // News & Topics
  {
    id: 'pg-cat-politics',
    title: 'Ghana Politics & Governance Archive',
    view: 'category',
    param: 'ghana-politics',
    path: '/category/ghana-politics',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '194,000',
    seoScore: 99,
    lastUpdated: '12 mins ago'
  },
  {
    id: 'pg-cat-afrobeats',
    title: 'Afrobeats & African Culture Hub',
    view: 'category',
    param: 'afrobeats-culture',
    path: '/category/afrobeats-culture',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '248,300',
    seoScore: 98,
    lastUpdated: '25 mins ago'
  },
  {
    id: 'pg-cat-business',
    title: 'Business, Cedi & AfCFTA Trade Archive',
    view: 'category',
    param: 'business-afcfta',
    path: '/category/business-afcfta',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '142,800',
    seoScore: 99,
    lastUpdated: '40 mins ago'
  },
  {
    id: 'pg-cat-tech',
    title: 'Tech, AI & African Startups Archive',
    view: 'category',
    param: 'tech-innovation',
    path: '/category/tech-innovation',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '115,200',
    seoScore: 98,
    lastUpdated: '1 hour ago'
  },
  {
    id: 'pg-cat-diaspora',
    title: 'African Diaspora & Heritage Hub',
    view: 'category',
    param: 'diaspora-stories',
    path: '/category/diaspora-stories',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '98,400',
    seoScore: 97,
    lastUpdated: '2 hours ago'
  },
  {
    id: 'pg-cat-sports',
    title: 'Sports, Black Stars & African Athletics',
    view: 'category',
    param: 'sports-black-stars',
    path: '/category/sports-black-stars',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '138,900',
    seoScore: 98,
    lastUpdated: '45 mins ago'
  },
  {
    id: 'pg-cat-lifestyle',
    title: 'Lifestyle, Style & Architecture Hub',
    view: 'category',
    param: 'lifestyle-style',
    path: '/category/lifestyle-style',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '79,400',
    seoScore: 96,
    lastUpdated: '3 hours ago'
  },
  {
    id: 'pg-breaking',
    title: 'Breaking News Feed & Incident Tracker',
    view: 'breaking-archive',
    path: '/breaking-news',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '84,100',
    seoScore: 99,
    lastUpdated: 'Live Realtime'
  },
  {
    id: 'pg-single-article',
    title: 'Featured Long-Form Narrative Article',
    view: 'article',
    param: 'ghana-digital-cedi-afcfta-fintech',
    path: '/stories/ghana-digital-cedi-afcfta-fintech',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '62,400',
    seoScore: 100,
    lastUpdated: 'Today'
  },
  {
    id: 'pg-story-mode',
    title: 'Hangout Story Mode (Visual Web Stories)',
    view: 'story-mode',
    param: 'accra-electric-trotro-transit-revolution',
    path: '/story-mode/accra-electric-trotro',
    group: 'Editorial & Topics',
    status: 200,
    monthlyViews: '91,200',
    seoScore: 98,
    lastUpdated: 'Yesterday'
  },

  // Multimedia Hubs
  {
    id: 'pg-watch-hub',
    title: 'Hangout Watch (Video Hub & Documentaries)',
    view: 'watch-hub',
    path: '/watch',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '188,700',
    seoScore: 98,
    lastUpdated: '2 hours ago'
  },
  {
    id: 'pg-video-single',
    title: 'Single Video Premiere Player & Transcript',
    view: 'video-single',
    param: 'chale-wote-festival-inside-look',
    path: '/watch/chale-wote-festival-inside-look',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '54,300',
    seoScore: 99,
    lastUpdated: 'Yesterday'
  },
  {
    id: 'pg-listen-hub',
    title: 'Hangout Listen (Podcast & Broadcast Hub)',
    view: 'listen-hub',
    path: '/listen',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '136,500',
    seoScore: 97,
    lastUpdated: 'Today'
  },
  {
    id: 'pg-podcast-single',
    title: 'Single Podcast Audio Episode & Show Notes',
    view: 'podcast-single',
    param: 'state-of-ghana-creative-economy-2026',
    path: '/listen/state-of-ghana-creative-economy-2026',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '38,100',
    seoScore: 98,
    lastUpdated: '2 days ago'
  },
  {
    id: 'pg-storysphere-hub',
    title: 'StorySphere 360° Virtual African Journeys',
    view: 'storysphere-hub',
    path: '/storysphere',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '72,800',
    seoScore: 99,
    lastUpdated: '3 days ago'
  },
  {
    id: 'pg-live-now',
    title: 'Live News Broadcast Stream & Live Chat',
    view: 'live-now',
    path: '/live',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '124,000',
    seoScore: 98,
    lastUpdated: 'Live Now'
  },
  {
    id: 'pg-photo-essay',
    title: 'Photo Essay Gallery: Accra Nights',
    view: 'photo-essay',
    path: '/photo-essays/accra-nights',
    group: 'Multimedia Hubs',
    status: 200,
    monthlyViews: '41,700',
    seoScore: 96,
    lastUpdated: '4 days ago'
  },

  // Commerce & Merch
  {
    id: 'pg-store',
    title: 'Official Hangout GH Merchandise Store',
    view: 'store',
    path: '/store',
    group: 'Commerce & Merch',
    status: 200,
    monthlyViews: '64,900',
    seoScore: 97,
    lastUpdated: 'Today'
  },
  {
    id: 'pg-product-single',
    title: 'Product Single: Accra Heritage Heavyweight Hoodie',
    view: 'product-single',
    param: 'hoodie-accra-heritage-01',
    path: '/store/hoodie-accra-heritage-01',
    group: 'Commerce & Merch',
    status: 200,
    monthlyViews: '28,300',
    seoScore: 98,
    lastUpdated: 'Yesterday'
  },
  {
    id: 'pg-checkout',
    title: 'Store Checkout & Mobile Money Pre-Order Gateway',
    view: 'checkout',
    path: '/checkout',
    group: 'Commerce & Merch',
    status: 200,
    monthlyViews: '12,400',
    seoScore: 95,
    lastUpdated: 'Today'
  },

  // Policy & Legal
  {
    id: 'pg-newsletter',
    title: 'Editorial Newsletter Subscriptions & Editions',
    view: 'newsletter',
    path: '/newsletter',
    group: 'Policy & Legal',
    status: 200,
    monthlyViews: '46,200',
    seoScore: 99,
    lastUpdated: 'Daily'
  },
  {
    id: 'pg-about',
    title: 'About Hangout GH Media Group',
    view: 'about',
    path: '/about',
    group: 'Policy & Legal',
    status: 200,
    monthlyViews: '32,100',
    seoScore: 98,
    lastUpdated: 'This month'
  },
  {
    id: 'pg-contact',
    title: 'Contact Editorial Desks & Whistleblower Tips',
    view: 'contact',
    path: '/contact',
    group: 'Policy & Legal',
    status: 200,
    monthlyViews: '21,500',
    seoScore: 97,
    lastUpdated: 'This week'
  },
  {
    id: 'pg-standards',
    title: 'Editorial Standards & Founding Charter',
    view: 'editorial-standards',
    path: '/editorial-standards',
    group: 'Policy & Legal',
    status: 200,
    monthlyViews: '18,300',
    seoScore: 99,
    lastUpdated: 'Permanent'
  },
  {
    id: 'pg-privacy',
    title: 'Privacy Policy & Anti-Hacking Safeguards',
    view: 'privacy-policy',
    path: '/privacy-policy',
    group: 'Policy & Legal',
    status: 200,
    monthlyViews: '14,200',
    seoScore: 100,
    lastUpdated: 'October 2026'
  },
  {
    id: 'pg-terms',
    title: 'Terms of Use & Content Syndication',
    view: 'terms-of-use',
    path: '/terms-of-use',
    group: 'Policy & Legal',
    status: 200,
    monthlyViews: '9,800',
    seoScore: 98,
    lastUpdated: 'October 2026'
  },

  // DevOps & WordPress
  {
    id: 'pg-exporter',
    title: 'WordPress Theme & Plugin Codebase Exporter',
    view: 'wp-exporter',
    path: '/wp-exporter',
    group: 'DevOps & WordPress',
    status: 200,
    monthlyViews: '16,700',
    seoScore: 96,
    lastUpdated: 'v1.0.0 Active'
  }
];

export const TRAFFIC_SOURCES: TrafficSource[] = [
  {
    source: 'Google Organic Search',
    category: 'Organic Search',
    visitors: 610450,
    percentage: 42.1,
    trend: '+14.2% MoM',
    color: '#10B981'
  },
  {
    source: 'Direct Navigation / Bookmarks',
    category: 'Direct',
    visitors: 411800,
    percentage: 28.4,
    trend: '+8.7% MoM',
    color: '#FF5A1F'
  },
  {
    source: 'X / Twitter, TikTok & Instagram',
    category: 'Social',
    visitors: 311750,
    percentage: 21.5,
    trend: '+24.6% MoM',
    color: '#3B82F6'
  },
  {
    source: 'External Press & Aggregators',
    category: 'Referral',
    visitors: 81200,
    percentage: 5.6,
    trend: '+3.1% MoM',
    color: '#8B5CF6'
  },
  {
    source: 'Editorial Daily Newsletters',
    category: 'Newsletter',
    visitors: 34800,
    percentage: 2.4,
    trend: '+18.9% MoM',
    color: '#EC4899'
  }
];

export const AUDIENCE_GEO: AudienceGeo[] = [
  { country: 'Ghana', city: 'Accra, Kumasi, Takoradi, Tamale', visitors: 841000, percentage: 58.0, flag: '🇬🇭' },
  { country: 'Nigeria', city: 'Lagos, Abuja, Port Harcourt', visitors: 203000, percentage: 14.0, flag: '🇳🇬' },
  { country: 'United Kingdom', city: 'London, Birmingham, Manchester', visitors: 174000, percentage: 12.0, flag: '🇬🇧' },
  { country: 'United States', city: 'New York, Atlanta, Washington D.C.', visitors: 145000, percentage: 10.0, flag: '🇺🇸' },
  { country: 'South Africa & Diaspora', city: 'Johannesburg, Toronto, Berlin', visitors: 87000, percentage: 6.0, flag: '🌍' }
];

export const TOP_KEYWORDS: TopKeyword[] = [
  { keyword: 'Ghana election 2026 live updates', position: 1, change: 0, volume: '240k/mo', ctr: '38.4%', targetPage: '/category/ghana-politics' },
  { keyword: 'Afrobeats new releases 2026', position: 2, change: 1, volume: '185k/mo', ctr: '27.1%', targetPage: '/category/afrobeats-culture' },
  { keyword: 'Bank of Ghana digital cedi rollout', position: 1, change: 2, volume: '92k/mo', ctr: '41.2%', targetPage: '/stories/ghana-digital-cedi' },
  { keyword: 'Black Stars squad AFCON', position: 3, change: -1, volume: '160k/mo', ctr: '21.5%', targetPage: '/category/sports-black-stars' },
  { keyword: 'Hangout GH stories', position: 1, change: 0, volume: '74k/mo', ctr: '56.8%', targetPage: '/' },
  { keyword: 'Accra tech startup funding AfCFTA', position: 2, change: 3, volume: '48k/mo', ctr: '32.0%', targetPage: '/category/tech-innovation' }
];

export const LOGIN_AUDIT_LOGS: LoginLogEntry[] = [
  {
    id: 'log-1',
    username: 'davidocloo',
    ip: '102.176.65.14',
    location: 'Accra, Ghana',
    device: 'MacBook Pro · Chrome 126',
    timestamp: 'Just now',
    status: 'SUCCESS',
    mfaUsed: true
  },
  {
    id: 'log-2',
    username: 'kmensah',
    ip: '154.160.22.89',
    location: 'Kumasi, Ghana',
    device: 'Windows 11 · Firefox',
    timestamp: '2 hours ago',
    status: 'SUCCESS',
    mfaUsed: true
  },
  {
    id: 'log-3',
    username: 'admin',
    ip: '185.220.101.44',
    location: 'Tor Exit Node, Netherlands',
    device: 'Headless Python Bot',
    timestamp: '3 hours ago',
    status: 'BLOCKED_BY_WAF',
    mfaUsed: false
  },
  {
    id: 'log-4',
    username: 'root_probe',
    ip: '45.154.255.8',
    location: 'Frankfurt, Germany',
    device: 'Automated Scanner (WPScan)',
    timestamp: '5 hours ago',
    status: 'BLOCKED_BY_WAF',
    mfaUsed: false
  },
  {
    id: 'log-5',
    username: 'adarko',
    ip: '197.251.134.10',
    location: 'Accra, Ghana',
    device: 'iPad Air · Safari',
    timestamp: 'Yesterday at 18:40',
    status: 'SUCCESS',
    mfaUsed: true
  }
];

export const UPTIME_NODES: UptimeNode[] = [
  { region: 'West Africa (Primary)', location: 'Accra Edge Node (Main Point of Presence)', latencyMs: 18, status: 'OPTIMAL', uptime30d: '100.00%' },
  { region: 'West Africa (Secondary)', location: 'Lagos Edge Node', latencyMs: 24, status: 'OPTIMAL', uptime30d: '99.99%' },
  { region: 'Europe CDN', location: 'London Telehouse Node', latencyMs: 11, status: 'OPTIMAL', uptime30d: '100.00%' },
  { region: 'Europe Central', location: 'Frankfurt Equinix Node', latencyMs: 14, status: 'OPTIMAL', uptime30d: '99.98%' },
  { region: 'North America CDN', location: 'New York Ashburn Node', latencyMs: 36, status: 'OPTIMAL', uptime30d: '99.98%' },
  { region: 'Southern Africa', location: 'Johannesburg Edge Node', latencyMs: 42, status: 'OPTIMAL', uptime30d: '99.96%' }
];

// Helper functions for reading & mutating Dashboard Users
export function getDashboardUsers(): DashboardUser[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return INITIAL_USERS;
}

export function saveDashboardUsers(users: DashboardUser[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  } catch (e) {
    console.error(e);
  }
}

export function toggleUserRole(userId: string): DashboardUser[] {
  const users = getDashboardUsers();
  const roles: DashboardUser['role'][] = ['subscriber', 'contributor', 'author', 'editor', 'administrator'];
  const updated = users.map(u => {
    if (u.id === userId) {
      const currIdx = roles.indexOf(u.role);
      const nextRole = roles[(currIdx + 1) % roles.length];
      return { ...u, role: nextRole };
    }
    return u;
  });
  saveDashboardUsers(updated);
  return updated;
}

export function toggleUser2FA(userId: string): DashboardUser[] {
  const users = getDashboardUsers();
  const updated = users.map(u => {
    if (u.id === userId) {
      return { ...u, twoFactorEnabled: !u.twoFactorEnabled };
    }
    return u;
  });
  saveDashboardUsers(updated);
  return updated;
}

export function addNewDashboardUser(newUser: Omit<DashboardUser, 'id'>): DashboardUser[] {
  const users = getDashboardUsers();
  const created: DashboardUser = {
    ...newUser,
    id: `usr-${Date.now()}`
  };
  const updated = [created, ...users];
  saveDashboardUsers(updated);
  return updated;
}

// Backups helper
export function getBackups(): BackupRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BACKUPS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return INITIAL_BACKUPS;
}

export function triggerNewBackup(type: BackupRecord['type'] = 'Full System & Media'): BackupRecord[] {
  const current = getBackups();
  const dateStr = new Date().toISOString().slice(0, 10);
  const newBackup: BackupRecord = {
    id: `bkp-${Date.now()}`,
    filename: `hangout-gh-${type.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${dateStr}.sql.gz`,
    createdAt: 'Just now (Manual Snapshot)',
    sizeMb: Math.round((45 + Math.random() * 15) * 10) / 10,
    type,
    status: 'VERIFIED_HEALTHY'
  };
  const updated = [newBackup, ...current];
  try {
    localStorage.setItem(STORAGE_KEY_BACKUPS, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
  return updated;
}
