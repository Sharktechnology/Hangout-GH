import { 
  AdminKpiOverview, 
  TrafficSource, 
  RegionDemographic, 
  HangoutEvent, 
  EventAttendee, 
  StaffMember, 
  FinancialTransaction, 
  SeoKeywordMetric, 
  IntegrationCard, 
  BackupSnapshot 
} from '../types/admin';

export const ADMIN_KPIS: AdminKpiOverview = {
  totalVisitors: 148920,
  totalPageViews: 412580,
  grossRevenueGhs: 184520,
  totalTicketsSold: 842,
  totalStoreOrders: 156,
  liveConcurrentListeners: 2410,
  activeSubscribers: 6840,
  wafBlockedThreats: 1428,
  systemUptimePercent: 99.98,
  avgEngagementTime: '3m 42s'
};

export const TRAFFIC_SOURCES: TrafficSource[] = [
  { channel: 'Organic Search (Google & Bing)', visitors: 62540, percentage: 42, trend: '+14.2%' },
  { channel: 'Social Channels (X, IG, TikTok, YouTube)', visitors: 50630, percentage: 34, trend: '+18.6%' },
  { channel: 'Direct & Bookmarks', visitors: 23820, percentage: 16, trend: '+5.1%' },
  { channel: 'WhatsApp Editorial Broadcasts', visitors: 7450, percentage: 5, trend: '+29.4%' },
  { channel: 'Partner Syndication & Radio RSS', visitors: 4480, percentage: 3, trend: '+3.2%' }
];

export const REGIONAL_DEMOGRAPHICS: RegionDemographic[] = [
  { region: 'Greater Accra', country: 'Ghana', visitors: 68500, percentage: 46, isDiaspora: false },
  { region: 'Ashanti (Kumasi)', country: 'Ghana', visitors: 26800, percentage: 18, isDiaspora: false },
  { region: 'Western (Takoradi & Sekondi)', country: 'Ghana', visitors: 10400, percentage: 7, isDiaspora: false },
  { region: 'Northern (Tamale)', country: 'Ghana', visitors: 5900, percentage: 4, isDiaspora: false },
  { region: 'Central & Volta (Cape Coast & Ho)', country: 'Ghana', visitors: 4460, percentage: 3, isDiaspora: false },
  { region: 'London & Southeast', country: 'United Kingdom', visitors: 14890, percentage: 10, isDiaspora: true },
  { region: 'New York, DC & Atlanta', country: 'United States', visitors: 10420, percentage: 7, isDiaspora: true },
  { region: 'Lagos & Abuja', country: 'Nigeria', visitors: 4460, percentage: 3, isDiaspora: true },
  { region: 'Toronto & Montreal', country: 'Canada', visitors: 3090, percentage: 2, isDiaspora: true }
];

export const HANGOUT_EVENTS: HangoutEvent[] = [
  {
    id: 'evt-2026-01',
    slug: 'accra-sound-labs-live-2026',
    title: 'Hangout GH Accra Sound Labs Live Showcase 2026',
    theme: 'Celebrating 100 Years of Ghanaian Music Evolution: Highlife to Asakaa Drill',
    date: '2026-04-18',
    time: '18:00 GMT',
    venue: 'Alliance Française Accra (Amphithéâtre)',
    city: 'Accra, Ghana',
    category: 'Music & Concert',
    bannerImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    status: 'upcoming',
    totalCapacity: 650,
    checkedInAttendees: 0,
    revenueGhs: 74200,
    tiers: [
      { id: 'tier-eb', name: 'Early Bird General', priceGhs: 80, totalAvailable: 200, soldCount: 200, description: 'Access to general standing lawn and soundstage' },
      { id: 'tier-reg', name: 'Standard Admission', priceGhs: 120, totalAvailable: 350, soldCount: 295, description: 'Full access to amphitheatre and outdoor lounge' },
      { id: 'tier-vip', name: 'VIP Creator Lounge & Backstage Pass', priceGhs: 350, totalAvailable: 100, soldCount: 78, description: 'Reserved front tier, artist lounge access, complimentary drink token & Hangout GH gift bag' }
    ]
  },
  {
    id: 'evt-2026-02',
    slug: 'ghana-creative-economy-summit',
    title: 'Ghana Creative Economy & Media Innovation Summit',
    theme: 'Monetizing Independent African Storytelling in the Age of Generative AI',
    date: '2026-05-23',
    time: '09:00 GMT',
    venue: 'Accra International Conference Centre (AICC)',
    city: 'Accra, Ghana',
    category: 'Tech & Innovation',
    bannerImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    status: 'upcoming',
    totalCapacity: 400,
    checkedInAttendees: 0,
    revenueGhs: 68400,
    tiers: [
      { id: 'tier-summit-std', name: 'Creator & Student Delegate', priceGhs: 150, totalAvailable: 150, soldCount: 142, description: 'Keynotes, breakout workshops, and pitch stage' },
      { id: 'tier-summit-pro', name: 'Executive & Founder Pass', priceGhs: 300, totalAvailable: 200, soldCount: 118, description: 'All-access, networking lunch, investor roundtable' },
      { id: 'tier-summit-patron', name: 'Corporate & Media Patron Pass', priceGhs: 600, totalAvailable: 50, soldCount: 22, description: 'VIP seating, brand mention in summit program, private diaspora lounge' }
    ]
  },
  {
    id: 'evt-2026-03',
    slug: 'chale-wote-beats-street-stage',
    title: 'Chale Wote Underground Beats & Visuals Stage',
    theme: 'Subcultural Arts, Street Photography & Electro-Afrorave in James Town',
    date: '2026-08-22',
    time: '14:00 GMT',
    venue: 'Old Kingsway Building, High Street, James Town',
    city: 'Accra, Ghana',
    category: 'Creative & Culture',
    bannerImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    status: 'upcoming',
    totalCapacity: 800,
    checkedInAttendees: 0,
    revenueGhs: 41920,
    tiers: [
      { id: 'tier-cw-day', name: 'Single Day Street Wristband', priceGhs: 60, totalAvailable: 500, soldCount: 312, description: 'Access to sound stages, exhibition halls, and night party' },
      { id: 'tier-cw-all', name: 'All-Weekend Collector Badge', priceGhs: 100, totalAvailable: 300, soldCount: 232, description: 'Weekend wristband plus limited-edition photo zine' }
    ]
  }
];

export const INITIAL_ATTENDEES: EventAttendee[] = [
  {
    id: 'att-01',
    ticketNumber: 'TKT-HGH-ASL-1001',
    eventId: 'evt-2026-01',
    eventTitle: 'Hangout GH Accra Sound Labs Live Showcase 2026',
    attendeeName: 'Akosua Darko',
    email: 'akosua.darko@creativeaccra.com',
    phone: '+233 24 456 7890',
    ticketTier: 'VIP Creator Lounge & Backstage Pass',
    pricePaidGhs: 350,
    purchaseDate: '2026-03-28T14:22:00Z',
    paymentMethod: 'mtn_momo',
    checkedIn: true,
    checkedInAt: '2026-04-18T17:45:00Z'
  },
  {
    id: 'att-02',
    ticketNumber: 'TKT-HGH-ASL-1002',
    eventId: 'evt-2026-01',
    eventTitle: 'Hangout GH Accra Sound Labs Live Showcase 2026',
    attendeeName: 'Yaw Boakye',
    email: 'yboakye@afrobeatspress.gh',
    phone: '+233 50 123 4567',
    ticketTier: 'Standard Admission',
    pricePaidGhs: 120,
    purchaseDate: '2026-03-29T10:15:00Z',
    paymentMethod: 'telecel_cash',
    checkedIn: false
  },
  {
    id: 'att-03',
    ticketNumber: 'TKT-HGH-ASL-1003',
    eventId: 'evt-2026-01',
    eventTitle: 'Hangout GH Accra Sound Labs Live Showcase 2026',
    attendeeName: 'Mensa Otabil Jr.',
    email: 'mensa.o@soundwaves.co.uk',
    phone: '+44 7700 900123',
    ticketTier: 'VIP Creator Lounge & Backstage Pass',
    pricePaidGhs: 350,
    purchaseDate: '2026-03-30T16:08:00Z',
    paymentMethod: 'paystack_card',
    checkedIn: false
  },
  {
    id: 'att-04',
    ticketNumber: 'TKT-HGH-SUM-2001',
    eventId: 'evt-2026-02',
    eventTitle: 'Ghana Creative Economy & Media Innovation Summit',
    attendeeName: 'Nana Yaa Kuffour',
    email: 'nyaa@accratechhub.org',
    phone: '+233 24 987 6543',
    ticketTier: 'Executive & Founder Pass',
    pricePaidGhs: 300,
    purchaseDate: '2026-04-01T09:30:00Z',
    paymentMethod: 'mtn_momo',
    checkedIn: false
  },
  {
    id: 'att-05',
    ticketNumber: 'TKT-HGH-CW-3001',
    eventId: 'evt-2026-03',
    eventTitle: 'Chale Wote Underground Beats & Visuals Stage',
    attendeeName: 'Fiifi Quaye',
    email: 'fiifi.q@jamestownarts.gh',
    phone: '+233 20 888 1234',
    ticketTier: 'All-Weekend Collector Badge',
    pricePaidGhs: 100,
    purchaseDate: '2026-04-02T11:45:00Z',
    paymentMethod: 'mtn_momo',
    checkedIn: true,
    checkedInAt: '2026-04-02T12:00:00Z'
  }
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'staff-01',
    name: 'Kofi Mensah',
    email: 'kofi.mensah@hangoutgh.com',
    role: 'administrator',
    roleTitle: 'Chief Editor & Executive Director',
    department: 'Editorial',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    lastActive: 'Just now (Accra)',
    status: 'active',
    permissions: ['all_access', 'manage_settings', 'publish_content', 'manage_staff', 'export_financials', 'waf_override']
  },
  {
    id: 'staff-02',
    name: 'Ama Agyeman',
    email: 'ama.agyeman@hangoutgh.com',
    role: 'senior_editor',
    roleTitle: 'Senior Investigations & Culture Editor',
    department: 'Editorial',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    lastActive: '12 mins ago',
    status: 'active',
    permissions: ['edit_articles', 'publish_stories', 'moderate_comments', 'view_analytics']
  },
  {
    id: 'staff-03',
    name: 'Kwame Ansah',
    email: 'kwame.ansah@hangoutgh.com',
    role: 'multimedia_producer',
    roleTitle: 'Head of Audio & Video Production',
    department: 'Multimedia Production',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    lastActive: '45 mins ago',
    status: 'active',
    permissions: ['manage_videos', 'upload_podcasts', 'manage_livestreams', 'disk_cleanup']
  },
  {
    id: 'staff-04',
    name: 'Efua Osei',
    email: 'efua.osei@hangoutgh.com',
    role: 'event_manager',
    roleTitle: 'Commercial & Events Lead',
    department: 'Commercial & Events',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    lastActive: '2 hours ago',
    status: 'active',
    permissions: ['manage_events', 'scan_tickets', 'view_ticket_reports', 'refund_tickets']
  },
  {
    id: 'staff-05',
    name: 'Abena Boateng',
    email: 'abena.b@hangoutgh.com',
    role: 'shop_manager',
    roleTitle: 'Merchandise & Fulfillment Specialist',
    department: 'Commercial & Events',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&q=80',
    lastActive: '5 hours ago',
    status: 'active',
    permissions: ['manage_orders', 'update_inventory', 'print_packing_slips', 'process_refunds']
  },
  {
    id: 'staff-06',
    name: 'Elorm Adjei',
    email: 'elorm.sec@hangoutgh.com',
    role: 'security_auditor',
    roleTitle: 'Principal Cybersecurity Engineer & SRE',
    department: 'Engineering & Security',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    lastActive: 'Active in WAF Console',
    status: 'active',
    permissions: ['waf_inspect', 'block_ip', 'system_audit', 'db_backup', 'review_logs']
  }
];

export const FINANCIAL_TRANSACTIONS: FinancialTransaction[] = [
  {
    id: 'tx-2026-8801',
    reference: 'MTN-MOMO-ACC-9921',
    date: '2026-04-12T14:10:00Z',
    description: 'Accra Sound Labs Live — 2x VIP Tickets',
    category: 'ticket_sale',
    amountGhs: 700,
    gatewayFeeGhs: 7.00,
    netAmountGhs: 693.00,
    paymentGateway: 'MTN Mobile Money',
    customerName: 'Kojo Bentsi-Enchill',
    customerEmail: 'kojo.be@legonlaw.gh',
    status: 'settled'
  },
  {
    id: 'tx-2026-8802',
    reference: 'PSTK-CHG-77412',
    date: '2026-04-12T11:22:00Z',
    description: 'Hangout GH Signature T-Shirt (Midnight Black, Size L)',
    category: 'merch_order',
    amountGhs: 120,
    gatewayFeeGhs: 2.34,
    netAmountGhs: 117.66,
    paymentGateway: 'Paystack Card',
    customerName: 'Kwesi Appiah',
    customerEmail: 'kwesi.appiah@creativehub.accra.gh',
    status: 'settled'
  },
  {
    id: 'tx-2026-8803',
    reference: 'TEL-CASH-GH-3321',
    date: '2026-04-11T16:45:00Z',
    description: 'Ghana Creative Economy Summit — 1x Founder Pass',
    category: 'ticket_sale',
    amountGhs: 300,
    gatewayFeeGhs: 3.00,
    netAmountGhs: 297.00,
    paymentGateway: 'Telecel Cash',
    customerName: 'Nana Yaa Kuffour',
    customerEmail: 'nyaa@accratechhub.org',
    status: 'settled'
  },
  {
    id: 'tx-2026-8804',
    reference: 'MTN-MOMO-ACC-9915',
    date: '2026-04-10T18:05:00Z',
    description: 'Chale Wote Beats Stage — 2x Collector Badges',
    category: 'ticket_sale',
    amountGhs: 200,
    gatewayFeeGhs: 2.00,
    netAmountGhs: 198.00,
    paymentGateway: 'MTN Mobile Money',
    customerName: 'Fiifi Quaye',
    customerEmail: 'fiifi.q@jamestownarts.gh',
    status: 'settled'
  },
  {
    id: 'tx-2026-8805',
    reference: 'PSTK-REF-1092',
    date: '2026-04-09T09:12:00Z',
    description: 'Customer Size Exchange Request (Refunded to MoMo)',
    category: 'merch_order',
    amountGhs: -95,
    gatewayFeeGhs: 0.00,
    netAmountGhs: -95.00,
    paymentGateway: 'MTN Mobile Money',
    customerName: 'Esi Mensah',
    customerEmail: 'esi.m@gmail.com',
    status: 'refunded'
  }
];

export const SEO_KEYWORDS: SeoKeywordMetric[] = [
  { query: 'hangout gh', clicks: 18450, impressions: 42100, ctr: 43.8, averagePosition: 1.1, trend: 'stable' },
  { query: 'ghana music evolution 2026', clicks: 8920, impressions: 64200, ctr: 13.9, averagePosition: 2.4, trend: 'up' },
  { query: 'accra sound labs', clicks: 6140, impressions: 38900, ctr: 15.8, averagePosition: 1.4, trend: 'up' },
  { query: 'ghana creative economy summit', clicks: 4210, impressions: 29400, ctr: 14.3, averagePosition: 1.8, trend: 'up' },
  { query: 'chale wote 2026 dates accra', clicks: 3890, impressions: 41200, ctr: 9.4, averagePosition: 3.2, trend: 'up' },
  { query: 'africa independent journalism stories', clicks: 2780, impressions: 55400, ctr: 5.0, averagePosition: 4.8, trend: 'stable' }
];

export const INTEGRATION_CARDS: IntegrationCard[] = [
  {
    id: 'wp-core',
    name: 'WordPress REST API Engine',
    category: 'cms',
    description: 'Custom endpoints for Hangout Stories, Videos, Podcasts, Live Broadcasts & Admin Controls.',
    status: 'connected',
    lastPing: '2 seconds ago (HTTP 200 OK)',
    endpointOrId: '/wp-json/hangout-gh/v1/',
    badgeText: 'ONLINE & VERIFIED'
  },
  {
    id: 'paystack-gh',
    name: 'Paystack Ghana (MoMo & Cards)',
    category: 'payments',
    description: 'Processes MTN Mobile Money, Telecel Cash, AT Money, and Visa/Mastercard payments in GHS.',
    status: 'configured',
    lastPing: 'Live Webhook Listening (Accra)',
    endpointOrId: 'pk_live_hangout_gh_********',
    badgeText: 'GH₵ GATEWAY ACTIVE'
  },
  {
    id: 'woocommerce-opt',
    name: 'WooCommerce Store Engine',
    category: 'ecommerce',
    description: 'Optional sync engine for apparel inventory, order queues, and packing slips.',
    status: 'connected',
    lastPing: 'Local DB & WC REST v3 ready',
    endpointOrId: '/wp-json/wc/v3/orders',
    badgeText: 'SYNCED & FUNCTIONAL'
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics 4 (GA4)',
    category: 'analytics',
    description: 'Collects privacy-compliant page views, story scroll depth, and audio player engagement.',
    status: 'configured',
    lastPing: 'Stream ID: G-HANG0UTGH1',
    endpointOrId: 'G-HANG0UTGH1',
    badgeText: 'GA4 TELEMETRY ON'
  },
  {
    id: 'hangout-waf',
    name: 'Hangout Enterprise WAF Shield',
    category: 'security',
    description: 'Zero-day SQLi, XSS, Path Traversal, Bot Canary and Brute-force protection layer.',
    status: 'connected',
    lastPing: 'Active Deep Packet Inspection',
    endpointOrId: 'WAF v3.4.2 · Strict Mode',
    badgeText: '100% ARMED'
  },
  {
    id: 'seo-sitemap',
    name: 'XML Sitemap & Schema.org JSON-LD',
    category: 'cms',
    description: 'Auto-generates Google News sitemaps, StoryMode Article schema, and Event structured data.',
    status: 'connected',
    lastPing: 'Sitemap validated (HTTP 200)',
    endpointOrId: '/sitemap_index.xml',
    badgeText: 'INDEXING OPTIMIZED'
  }
];

export const BACKUP_SNAPSHOTS: BackupSnapshot[] = [
  {
    id: 'snap-2026-04-12',
    filename: 'hangout_gh_full_backup_20260412_040000.tar.gz',
    createdAt: '2026-04-12T04:00:00Z',
    sizeMb: 248.6,
    type: 'full_snapshot',
    status: 'verified',
    checksum: 'sha256:8f4c2e9b01a73d5f8c6e2b1a0d9e7c5b'
  },
  {
    id: 'snap-2026-04-11',
    filename: 'hangout_gh_database_20260411_040000.sql.gz',
    createdAt: '2026-04-11T04:00:00Z',
    sizeMb: 18.4,
    type: 'database_only',
    status: 'verified',
    checksum: 'sha256:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d'
  },
  {
    id: 'snap-2026-04-10',
    filename: 'hangout_gh_database_20260410_040000.sql.gz',
    createdAt: '2026-04-10T04:00:00Z',
    sizeMb: 17.9,
    type: 'database_only',
    status: 'verified',
    checksum: 'sha256:7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f'
  }
];
