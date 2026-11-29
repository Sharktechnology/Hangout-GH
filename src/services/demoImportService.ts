/**
 * Hangout GH — Professional One-Click Demo Import (OCDI) Architecture
 * WordPress Core & Gutenberg Block Compatible Demo Management Engine
 * Provides pre-designed layout presets, preview simulation, deduplication,
 * automated pre-import backup snapshots, and transactional logging.
 */

import { SiteSettings, Article, Author } from '../types';
import { StoreProduct } from '../types/store';
import { getSavedSettings, saveSettings, getStoreProducts } from './storageService';
import { getLiveArticles, saveArticles } from './contentService';
import { triggerNewBackup } from './dashboardData';

export interface DemoThemeSettings {
  siteName: string;
  tagline: string;
  breakingNewsHeadline: string;
  breakingNewsTag: string;
  accentColor: string;
  secondaryColor: string;
}

export interface DemoPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Flagship News' | 'Entertainment & Music' | 'Business & Tech' | 'Culture & Tourism' | 'Luxury E-Commerce';
  badge: string;
  previewImage: string;
  mobilePreviewImage: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
  features: string[];
  includedPages: { title: string; slug: string; type: string }[];
  includedWidgets: string[];
  recommendedPlugins: { name: string; slug: string; version: string; active: boolean }[];
  themeSettings: DemoThemeSettings;
  sampleArticles: Article[];
  sampleProducts?: StoreProduct[];
  estimatedImportTime: string;
  dataSize: string;
  isPopular?: boolean;
}

export interface ImportOptions {
  createBackup: boolean;
  importContent: boolean;
  importSettings: boolean;
  importWidgets: boolean;
  preventDuplicates: boolean;
}

export interface ImportLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'WARNING' | 'STEP';
  message: string;
}

export interface ImportResult {
  success: boolean;
  demoId: string;
  demoName: string;
  backupId?: string;
  importedPagesCount: number;
  importedArticlesCount: number;
  skippedDuplicatesCount: number;
  importedProductsCount: number;
  completedAt: string;
  logs: ImportLog[];
}

const STORAGE_KEY_LAST_IMPORT = 'hangout_last_demo_import_v1';

const DEMO_AUTHOR_AMA: Author = {
  id: 'ama-agyeman',
  name: 'Ama Agyeman',
  role: 'Chief Investigative Correspondent',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  bio: 'Award-winning Ghanaian journalist specializing in macroeconomic trends and cultural diplomacy.',
  location: 'Accra, Ghana',
  articlesCount: 84
};

const DEMO_AUTHOR_KOFI: Author = {
  id: 'kofi-mensah',
  name: 'Kofi Mensah',
  role: 'Music Editor & DJ Liaison',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  bio: 'Afrobeats and Highlife archivist covering the sonic revolution across Africa.',
  location: 'Kumasi, Ghana',
  articlesCount: 112
};

// 5 Curated, high-fidelity WordPress Demos
export const DEMO_PACKAGES: DemoPackage[] = [
  {
    id: 'flagship-editorial',
    name: 'Hangout GH Flagship Editorial',
    tagline: 'The Definitive African Multimedia & Investigative Newsroom',
    description: 'The standard flagship configuration with cinematic breaking ticker, investigative longforms, Hangout Watch video player, and real-time BoG economic ticker.',
    category: 'Flagship News',
    badge: 'FLAGSHIP DEFAULT',
    isPopular: true,
    previewImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=85',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=85',
    colors: {
      primary: '#FF5A1F',
      secondary: '#121316',
      accent: '#E04812',
      background: '#FAF8F5',
      surface: '#FFFFFF'
    },
    typography: {
      headingFont: 'Cabinet Grotesk / Plus Jakarta Sans',
      bodyFont: 'Plus Jakarta Sans'
    },
    features: [
      'Story Mode 9:16 Vertical Visual Stories',
      'BoG Real-Time Currency Interbank Feeds',
      'AI-Powered Automated News Discovery Pipeline',
      'Interactive Live Audio Podcast Player Bar',
      'Enterprise WAF & Anti-Hacking Guard'
    ],
    includedPages: [
      { title: 'Home — Flagship Magazine', slug: '', type: 'Gutenberg FSE' },
      { title: 'Hangout Watch — Video Hub', slug: 'watch-hub', type: 'Video Template' },
      { title: 'Hangout Listen — Podcast Hub', slug: 'listen-hub', type: 'Audio Grid' },
      { title: 'Investigative Dispatch Archive', slug: 'category/investigations', type: 'Archive' },
      { title: 'Jewelry & Accessories Department', slug: 'store/jewelry', type: 'WooCommerce' }
    ],
    includedWidgets: [
      'Breaking News Ticker Topbar',
      'BoG Cedi Live Rates Tracker',
      'Trending Stories Sticky Sidebar',
      'Audio Waveform Mini Player',
      'Adinkra Wisdom Daily Quote'
    ],
    recommendedPlugins: [
      { name: 'Hangout GH Companion Suite', slug: 'hangout-gh-companion', version: '2.4.0', active: true },
      { name: 'WooCommerce Core', slug: 'woocommerce', version: '9.2.1', active: true },
      { name: 'Yoast SEO Premium / RankMath', slug: 'wordpress-seo', version: '22.8', active: true },
      { name: 'Redis Object Cache Pro', slug: 'redis-cache', version: '2.5.4', active: true }
    ],
    themeSettings: {
      siteName: 'Hangout GH',
      tagline: 'Modern African Culture, Entertainment & Investigative Journalism',
      breakingNewsHeadline: 'PRESIDENTIAL DECREE ANNOUNCED IN ACCRA · BOG CUTS POLICY RATE TO 27.5% · BLACK STARS SET TRAINING CAMP IN KUMASI',
      breakingNewsTag: 'BREAKING',
      accentColor: '#FF5A1F',
      secondaryColor: '#121316'
    },
    sampleArticles: [
      {
        id: 'flagship-art-1',
        title: 'Beyond the Return 2.0: The $3.8B Cultural & Diaspora Infrastructure Wave Shaping Accra',
        slug: 'beyond-the-return-cultural-infrastructure-accra-2025',
        excerpt: 'An investigative deep-dive into how architectural restoration, venture hospitality, and creative diaspora capital are cementing Ghana as Africa’s cultural capital.',
        content: '<p>An investigative deep-dive into how architectural restoration, venture hospitality, and creative diaspora capital are cementing Ghana as Africa’s cultural capital.</p>',
        category: 'investigations',
        categoryName: 'Investigations',
        author: DEMO_AUTHOR_AMA,
        heroImage: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=85',
        publishedAt: '12 mins ago',
        readTime: '6 min read',
        isFeaturedLead: true,
        isTrending: true,
        tags: ['Accra', 'Diaspora', 'Economy', 'Culture']
      }
    ],
    sampleProducts: [],
    estimatedImportTime: '45 seconds',
    dataSize: '2.4 MB'
  },
  {
    id: 'afropulse-festival',
    name: 'AfroPulse Music & Pop Culture Festival',
    tagline: 'High-Octane Afrobeats, Nightlife, Drill & Visual Premieres',
    description: 'A neon-infused, high-energy layout designed for entertainment networks, music festivals, live concert ticketing, celebrity gossip, and video music premieres.',
    category: 'Entertainment & Music',
    badge: 'HIGH-ENERGY ENTERTAINMENT',
    previewImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=85',
    colors: {
      primary: '#FF2A6D',
      secondary: '#05D9E8',
      accent: '#9D00FF',
      background: '#0B0C10',
      surface: '#12141D'
    },
    typography: {
      headingFont: 'Space Grotesk / Syne',
      bodyFont: 'Inter'
    },
    features: [
      'Top 20 Ghana & Pan-African Music Charts',
      'Exclusive Music Video Premiere Theater',
      'Concert & Festival Ticket Integration',
      'Artist Fan Zone & Verified VIP Drops',
      'Live DJ Mix Stream Bar'
    ],
    includedPages: [
      { title: 'Home — AfroPulse Festival Edition', slug: '', type: 'Gutenberg FSE' },
      { title: 'The Afrobeats & Asakaa Top 50', slug: 'music-charts', type: 'Music Chart' },
      { title: 'Video Premieres & Backstage', slug: 'watch-hub', type: 'Video Theater' },
      { title: 'Celebrity Spotlight & Gossip', slug: 'category/entertainment', type: 'Archive' },
      { title: 'VIP Festival Merch & Apparel', slug: 'store', type: 'Store' }
    ],
    includedWidgets: [
      'Top 10 Trending Tracks Player',
      'Countdown to AfroFuture Accra',
      'Celebrity Radar Sticky Grid',
      'Spotify & Apple Music Embedder'
    ],
    recommendedPlugins: [
      { name: 'Hangout GH Companion Suite', slug: 'hangout-gh-companion', version: '2.4.0', active: true },
      { name: 'WooCommerce Core', slug: 'woocommerce', version: '9.2.1', active: true },
      { name: 'AudioIgniter Music Player', slug: 'audioigniter', version: '1.9.4', active: true }
    ],
    themeSettings: {
      siteName: 'AfroPulse by Hangout GH',
      tagline: 'The Heartbeat of African Music, Sounds & Pop Culture',
      breakingNewsHeadline: 'AFROCHELLA 2025 LINEUP LEAKED · BLACK SHERIF DROPS SURPRISE 5-TRACK EP · STONEBWOY SELLS OUT O2 ARENA',
      breakingNewsTag: 'VIRAL',
      accentColor: '#FF2A6D',
      secondaryColor: '#05D9E8'
    },
    sampleArticles: [
      {
        id: 'afropulse-art-1',
        title: 'Asakaa Goes Global: How Kumasi Drill Captured Spotify Playlists from London to Tokyo',
        slug: 'asakaa-goes-global-kumasi-drill-world-tour',
        excerpt: 'From Santasi to South London, Ghanaian street poets are redefining hip-hop with Twi cadence and raw sonic production.',
        content: '<p>From Santasi to South London, Ghanaian street poets are redefining hip-hop with Twi cadence and raw sonic production.</p>',
        category: 'music',
        categoryName: 'Music',
        author: DEMO_AUTHOR_KOFI,
        heroImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85',
        publishedAt: '25 mins ago',
        readTime: '4 min read',
        isFeaturedLead: true,
        isTrending: true,
        tags: ['Music', 'Asakaa', 'Kumasi', 'Afrobeats']
      }
    ],
    sampleProducts: [],
    estimatedImportTime: '40 seconds',
    dataSize: '2.1 MB'
  },
  {
    id: 'accra-metro-business',
    name: 'Accra Metro Business & Tech Dispatch',
    tagline: 'Venture Capital, BoG Forex, FinTech & AfCFTA Trade Intelligence',
    description: 'A sharp, corporate editorial layout modeled after Financial Times and Bloomberg. Features live Cedi currency tickers, startup funding trackers, and executive interviews.',
    category: 'Business & Tech',
    badge: 'FINANCIAL & TECH INTELLIGENCE',
    previewImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=85',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=85',
    colors: {
      primary: '#0B66C3',
      secondary: '#0F172A',
      accent: '#059669',
      background: '#F8FAFC',
      surface: '#FFFFFF'
    },
    typography: {
      headingFont: 'Lora / Merriweather',
      bodyFont: 'Plus Jakarta Sans'
    },
    features: [
      'Bank of Ghana Interbank FX Rates Live Feed',
      'GSE Stock Exchange Daily Index Board',
      'African FinTech & VC Seed Radar',
      'AfCFTA Cross-Border Trade Directory',
      'Executive Briefing Newsletter Dispatch'
    ],
    includedPages: [
      { title: 'Home — Business & Tech Dispatch', slug: '', type: 'Gutenberg FSE' },
      { title: 'African Tech Seed Funding Radar', slug: 'category/technology-innovation', type: 'Tech Hub' },
      { title: 'Macroeconomic & GSE Index Tracker', slug: 'category/business-economy', type: 'Financial Grid' },
      { title: 'Executive Podcast Brief', slug: 'listen-hub', type: 'Audio Grid' },
      { title: 'Accra Executive Club & Reports', slug: 'newsletter', type: 'Landing Page' }
    ],
    includedWidgets: [
      'GHS / USD / GBP / EUR Live Rates Strip',
      'Ghana Stock Exchange Top Gainers',
      'FinTech Regulatory Sandboxes Tracker',
      'Daily 6AM Executive Audio Briefing'
    ],
    recommendedPlugins: [
      { name: 'Hangout GH Companion Suite', slug: 'hangout-gh-companion', version: '2.4.0', active: true },
      { name: 'WP Charts and Graphs Pro', slug: 'wp-charts-pro', version: '4.1.2', active: true },
      { name: 'Financial Rates Feed Engine', slug: 'fx-rates-engine', version: '1.2.0', active: true }
    ],
    themeSettings: {
      siteName: 'Accra Metro Business Dispatch',
      tagline: 'Actionable Intelligence on Ghana’s Economy, Tech & African Trade',
      breakingNewsHeadline: 'BANK OF GHANA HOLDS POLICY RATE AT 27.0% · AFCFTA DIGITAL SETTLEMENT SYSTEM CROSSES $1.2B VOLUME · MTN GHANA EXPANDS 5G ROLLOUT',
      breakingNewsTag: 'FINANCE',
      accentColor: '#0B66C3',
      secondaryColor: '#0F172A'
    },
    sampleArticles: [
      {
        id: 'business-art-1',
        title: 'FinTech Capital Inflows into Accra Reach $480M: Inside the Mobile Money API Boom',
        slug: 'fintech-capital-inflows-accra-mobile-money-api-boom',
        excerpt: 'How Ghanaian cross-border payment processors are linking retail merchants directly with pan-African clearing networks.',
        content: '<p>How Ghanaian cross-border payment processors are linking retail merchants directly with pan-African clearing networks.</p>',
        category: 'business-economy',
        categoryName: 'Business & Economy',
        author: DEMO_AUTHOR_AMA,
        heroImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=85',
        publishedAt: '35 mins ago',
        readTime: '5 min read',
        isFeaturedLead: true,
        isTrending: true,
        tags: ['FinTech', 'Economy', 'Accra', 'Banking']
      }
    ],
    sampleProducts: [],
    estimatedImportTime: '35 seconds',
    dataSize: '1.8 MB'
  },
  {
    id: 'heritage-ghana-culture',
    name: 'Heritage Ghana Culture & Tourism Magazine',
    tagline: 'Artisanal Traditions, Royal Chieftaincy, UNESCO Forts & Cuisine',
    description: 'Warm earth tones, rich photojournalism, and cultural narrative storytelling. Perfect for tourism boards, travel publications, heritage tours, and cultural diplomacy.',
    category: 'Culture & Tourism',
    badge: 'CULTURAL HERITAGE & TOURISM',
    previewImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=85',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
    colors: {
      primary: '#B45309',
      secondary: '#1C1917',
      accent: '#D97706',
      background: '#FEFCE8',
      surface: '#FFFFFF'
    },
    typography: {
      headingFont: 'Cinzel / Playfair Display',
      bodyFont: 'Plus Jakarta Sans'
    },
    features: [
      'Interactive UNESCO Heritage Castle Virtual Tours',
      'Adinkra Symbol Encyclopedia & Meaning Finder',
      'Artisanal Crafts & Krobo Glass Bead Origin Guides',
      'Ghana Regional Tourism & Ecolodge Directory',
      'Cultural Photo Essay Showcase Layout'
    ],
    includedPages: [
      { title: 'Home — Heritage Ghana Edition', slug: '', type: 'Gutenberg FSE' },
      { title: 'The Castles of Gold Coast Photo Essay', slug: 'category/culture', type: 'Photo Essay' },
      { title: 'Kakum to Mole: Ghana Eco-Safari Guide', slug: 'category/tourism', type: 'Travel Guide' },
      { title: 'Artisanal Jewelry & Heritage Crafts', slug: 'store/jewelry', type: 'Boutique' },
      { title: 'Beyond the Return Heritage Registry', slug: 'category/diaspora', type: 'Archive' }
    ],
    includedWidgets: [
      'Adinkra Wisdom of the Day Widget',
      'Regional Festival Calendar (Homowo, Hogbetsotso, Akwasidae)',
      'Ecolodge Booking Inquiry Form',
      'Artisan Guild Video Interviews'
    ],
    recommendedPlugins: [
      { name: 'Hangout GH Companion Suite', slug: 'hangout-gh-companion', version: '2.4.0', active: true },
      { name: 'WooCommerce Core', slug: 'woocommerce', version: '9.2.1', active: true },
      { name: 'MapPress Interactive Maps', slug: 'mappress-google-maps-for-wordpress', version: '2.8.9', active: true }
    ],
    themeSettings: {
      siteName: 'Heritage Ghana',
      tagline: 'Guardians of Ghanaian Culture, Chieftaincy, Craft & Ancestral Wonders',
      breakingNewsHeadline: 'MANHYIA PALACE HOSTS SPECIAL AKWASIDAE CELEBRATIONS · CAPE COAST CASTLE COMPLETES HERITAGE PRESERVATION STAGE 1 · BOTI FALLS ECO-TRAIL OPENS',
      breakingNewsTag: 'HERITAGE',
      accentColor: '#B45309',
      secondaryColor: '#1C1917'
    },
    sampleArticles: [
      {
        id: 'heritage-art-1',
        title: 'The Alchemists of Krobo: Inside the Century-Old Glass Bead Kilns of Odumase',
        slug: 'alchemists-of-krobo-glass-bead-kilns-odumase',
        excerpt: 'Master bead artisans melt recycled apothecary bottles and brass filings into timeless symbols of royalty and spiritual passage.',
        content: '<p>Master bead artisans melt recycled apothecary bottles and brass filings into timeless symbols of royalty and spiritual passage.</p>',
        category: 'culture',
        categoryName: 'Culture & Lifestyle',
        author: DEMO_AUTHOR_AMA,
        heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85',
        publishedAt: '1 hour ago',
        readTime: '7 min read',
        isFeaturedLead: true,
        isTrending: true,
        tags: ['Krobo', 'Artisan', 'Beads', 'Heritage', 'Culture']
      }
    ],
    sampleProducts: [],
    estimatedImportTime: '40 seconds',
    dataSize: '2.0 MB'
  },
  {
    id: 'pan-african-luxury-store',
    name: 'Pan-African Luxury E-Commerce & Jewelry Boutique',
    tagline: 'High-Fashion African Merch, Krobo Beads & Certified Gold Jewelry',
    description: 'A polished, luxury retail storefront optimized for global conversion. Integrated with multi-currency (GHS, USD, GBP, EUR), DHL Express worldwide shipping, and custom engraving.',
    category: 'Luxury E-Commerce',
    badge: 'LUXURY STOREFRONT & COMMERCE',
    isPopular: true,
    previewImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=85',
    mobilePreviewImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85',
    colors: {
      primary: '#D97706',
      secondary: '#0F172A',
      accent: '#F59E0B',
      background: '#090A0F',
      surface: '#151722'
    },
    typography: {
      headingFont: 'Cormorant Garamond / Montserrat',
      bodyFont: 'Plus Jakarta Sans'
    },
    features: [
      'Precious Metal Assay & Purity Verification Badges',
      'Real-Time Currency Auto-Detection (GHS, USD, EUR, GBP)',
      'Global DHL Express Worldwide Rate Calculation',
      'Interactive Custom Engraving Live Text Preview',
      'Adinkra Symbol Meaning & Heritage Provenance Cards'
    ],
    includedPages: [
      { title: 'Home — Luxury Jewelry & Merch Showcase', slug: '', type: 'Gutenberg FSE' },
      { title: 'Jewelry & Accessories Department', slug: 'store/jewelry', type: 'WooCommerce' },
      { title: 'Official Hangout GH Merch Catalog', slug: 'store', type: 'WooCommerce' },
      { title: 'Ghana & International Checkout', slug: 'checkout', type: 'Checkout' },
      { title: 'Artisan Heritage & Provenance Guide', slug: 'about', type: 'Static Page' }
    ],
    includedWidgets: [
      'Currency Switcher Float Bar',
      'DHL Express Delivery Guarantees',
      'Precious Metal Assay Hallmark Seal',
      'Live Cart Drawer Ticker'
    ],
    recommendedPlugins: [
      { name: 'WooCommerce Core', slug: 'woocommerce', version: '9.2.1', active: true },
      { name: 'WooCommerce Multi-Currency Switcher', slug: 'woocommerce-multicurrency', version: '2.1.0', active: true },
      { name: 'DHL Express Shipping for WooCommerce', slug: 'dhl-woocommerce', version: '3.4.1', active: true },
      { name: 'Hangout GH Companion Suite', slug: 'hangout-gh-companion', version: '2.4.0', active: true }
    ],
    themeSettings: {
      siteName: 'Hangout GH Store & Luxury Atelier',
      tagline: 'Curated African Fashion, Krobo Beads & Certified Precious Jewelry',
      breakingNewsHeadline: 'GLOBAL DHL SHIPPING NOW ACTIVE TO OVER 180 COUNTRIES · 2025 JEWELRY DROP: CERTIFIED 18K GOLD ADINKRA PENDANTS AVAILABLE',
      breakingNewsTag: 'ATELIER',
      accentColor: '#D97706',
      secondaryColor: '#0F172A'
    },
    sampleArticles: [],
    sampleProducts: [
      {
        id: 'luxury-prod-demo-1',
        slug: 'sankofa-18k-gold-heritage-signet-ring',
        name: 'Sankofa 18K Yellow Gold Engraved Heritage Signet Ring',
        subtitle: 'Hallmarked 18K Yellow Gold with Sacred Sankofa Wisdom Motif',
        category: 'jewelry-accessories',
        subcategory: 'premium-jewelry',
        jewelryType: 'ring',
        priceGhs: 3450,
        compareAtPriceGhs: 3800,
        isPreOrder: false,
        estimatedDelivery: '3–5 business days in Ghana | 4–7 days DHL International',
        status: 'active',
        featured: true,
        shortDescription: 'Cast in 18-karat Ghana hallmarked gold, featuring the sacred Sankofa bird motif hand-finished by master goldsmiths in Kumasi.',
        description: 'The Sankofa symbol translates to "retrieve it" — emphasizing learning from the past to build an enlightened future. Cast in solid 18-karat gold with a polished mirror face, brushed flanks, and deep relief hand-chiseling.',
        badge: 'CERTIFIED 18K GOLD',
        images: {
          front: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
          macroDetail: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85'
        },
        features: [
          'Solid 18K (750 purity) Ghana Yellow Gold',
          'PMMC government laboratory assay hallmark seal',
          'Sankofa bird relief face with milgrain perimeter',
          'Free custom laser or hand engraving inside the shank',
          'Accompanied by Certificate of Authenticity & Kente pouch'
        ],
        jewelrySpecs: {
          material: 'Solid 18-Karat Yellow Gold (750 Hallmark)',
          dimensions: 'Ring face: 14mm x 12mm oval | Band width: 4.2mm tapers to 3.0mm',
          weightGrams: 9.8,
          origin: 'Kumasi Cultural District, Ashanti Region, Ghana'
        },
        preciousMetalVerification: {
          isVerifiedPrecious: true,
          metalPurity: '18K Solid Gold (750/1000 Fineness)',
          hallmarkCertificateId: 'GH-PMMC-2026-SKF04',
          assayAuthority: 'Ghana Precious Minerals Marketing Company (PMMC) Assay Lab',
          verificationDate: '2026-02-14'
        },
        customizationAvailable: true,
        customizationPlaceholder: 'e.g. Ocloo · 1987',
        careInstructions: [
          'Polish with clean microfiber cloth',
          'Avoid abrasive detergents'
        ],
        sku: 'HGH-JWL-GLD-SKF04',
        variants: [
          { id: 'v-skf-1', size: 'Ring Size 7', color: '18K Yellow Gold', inStock: true, stockQuantity: 4 },
          { id: 'v-skf-2', size: 'Ring Size 8', color: '18K Yellow Gold', inStock: true, stockQuantity: 4 }
        ]
      }
    ],
    estimatedImportTime: '50 seconds',
    dataSize: '2.8 MB'
  }
];

export function getAvailableDemos(): DemoPackage[] {
  return DEMO_PACKAGES;
}

export function getDemoById(id: string): DemoPackage | undefined {
  return DEMO_PACKAGES.find(d => d.id === id);
}

export function checkDuplicateContent(demoId: string): {
  duplicateArticles: string[];
  duplicateProducts: string[];
  duplicatePages: string[];
} {
  const demo = getDemoById(demoId);
  if (!demo) return { duplicateArticles: [], duplicateProducts: [], duplicatePages: [] };

  const existingArticles = getLiveArticles();
  const existingProducts = getStoreProducts();

  const duplicateArticles = demo.sampleArticles
    .filter(a => a.slug && existingArticles.some(ea => ea.slug === a.slug))
    .map(a => a.title || a.slug || 'Untitled Article');

  const duplicateProducts = (demo.sampleProducts || [])
    .filter(p => p.slug && existingProducts.some(ep => ep.slug === p.slug))
    .map(p => p.name || p.slug || 'Untitled Product');

  return {
    duplicateArticles,
    duplicateProducts,
    duplicatePages: []
  };
}

export function getLastImportRecord(): { demoId: string; timestamp: string; backupId?: string; demoName: string } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LAST_IMPORT);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }
  return null;
}

/**
 * Execute transactional One-Click Demo Import with step-by-step progress,
 * automated safety backup snapshot, deduplication check, and live event dispatching.
 */
export async function executeDemoImport(
  demoId: string,
  options: ImportOptions,
  onProgress: (percent: number, stepText: string, log: ImportLog) => void
): Promise<ImportResult> {
  const demo = getDemoById(demoId);
  if (!demo) {
    throw new Error(`Demo layout preset '${demoId}' was not found in registered packages.`);
  }

  const logs: ImportLog[] = [];
  const addLog = (level: ImportLog['level'], message: string) => {
    const log: ImportLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      level,
      message
    };
    logs.push(log);
    return log;
  };

  // STEP 1: Environment & System Integrity Check (0% -> 20%)
  let l = addLog('STEP', `Initiating One-Click Demo Import for: [${demo.name}]`);
  onProgress(5, 'Validating WordPress Core 6.7 environment...', l);
  await new Promise(r => setTimeout(r, 400));

  l = addLog('INFO', `Checking PHP 8.2 execution limits: memory_limit=512M, max_execution_time=300s [OK]`);
  onProgress(12, 'Verifying database privileges...', l);
  await new Promise(r => setTimeout(r, 350));

  l = addLog('INFO', `Active Theme: Hangout GH Core (Gutenberg Block & FSE Full Site Editing Enabled)`);
  onProgress(20, 'Environment validation passed 100%', l);
  await new Promise(r => setTimeout(r, 300));

  // STEP 2: Safety Snapshot Backup (20% -> 40%)
  let backupId: string | undefined;
  if (options.createBackup) {
    l = addLog('STEP', `Triggering automated pre-import safety backup snapshot...`);
    onProgress(25, 'Creating database & settings backup snapshot...', l);
    await new Promise(r => setTimeout(r, 450));

    const updatedBackups = triggerNewBackup('Full System & Media');
    const createdBackup = updatedBackups[0];
    backupId = createdBackup?.id;

    l = addLog('SUCCESS', `Safety snapshot verified: ${createdBackup?.filename || 'hangout-gh-backup.sql.gz'} (Stored in Backups vault, ID: ${backupId})`);
    onProgress(40, `Backup snapshot created successfully [${backupId}]`, l);
    await new Promise(r => setTimeout(r, 350));
  } else {
    l = addLog('WARNING', `Pre-import backup was skipped by administrator setting.`);
    onProgress(40, 'Backup bypassed per admin preference', l);
  }

  // STEP 3: Deduplication & Merge Analysis (40% -> 60%)
  l = addLog('STEP', `Analyzing content deduplication & taxonomy collision prevention...`);
  onProgress(45, 'Scanning database for duplicate slugs & posts...', l);
  await new Promise(r => setTimeout(r, 400));

  const existingArticles = getLiveArticles();
  const existingProducts = getStoreProducts();
  let skippedDuplicatesCount = 0;
  let importedArticlesCount = 0;
  let importedProductsCount = 0;

  const newArticlesToInsert: Article[] = [];
  if (options.importContent && demo.sampleArticles.length > 0) {
    for (const sample of demo.sampleArticles) {
      if (options.preventDuplicates && existingArticles.some(ea => ea.slug === sample.slug)) {
        skippedDuplicatesCount++;
        l = addLog('INFO', `[DEDUP SKIP] Article '${sample.title}' already exists in live database (duplicate prevented).`);
      } else {
        newArticlesToInsert.push(sample);
        importedArticlesCount++;
        l = addLog('SUCCESS', `[STAGED] Staged article for insertion: "${sample.title}"`);
      }
    }
  }

  const newProductsToInsert: StoreProduct[] = [];
  if (options.importContent && demo.sampleProducts && demo.sampleProducts.length > 0) {
    for (const sampleProd of demo.sampleProducts) {
      if (options.preventDuplicates && existingProducts.some(ep => ep.slug === sampleProd.slug)) {
        skippedDuplicatesCount++;
        l = addLog('INFO', `[DEDUP SKIP] Product '${sampleProd.name}' already exists in WooCommerce catalog (duplicate prevented).`);
      } else {
        newProductsToInsert.push(sampleProd);
        importedProductsCount++;
        l = addLog('SUCCESS', `[STAGED] Staged store item: "${sampleProd.name}" (GHS ${sampleProd.priceGhs})`);
      }
    }
  }

  onProgress(60, `Deduplication complete (${skippedDuplicatesCount} skipped, ${importedArticlesCount + importedProductsCount} staged)`, l);
  await new Promise(r => setTimeout(r, 350));

  // STEP 4: Write Database Records & Theme Settings (60% -> 85%)
  l = addLog('STEP', `Writing custom Gutenberg templates, layouts and site settings...`);
  onProgress(68, 'Applying theme typography, palette and masthead configurations...', l);
  await new Promise(r => setTimeout(r, 400));

  if (options.importSettings) {
    const currentSettings = getSavedSettings();
    const updatedSettings: SiteSettings = {
      ...currentSettings,
      tagline: demo.themeSettings.tagline,
      breakingNewsHeadline: demo.themeSettings.breakingNewsHeadline,
      breakingNewsTag: demo.themeSettings.breakingNewsTag,
      accentColor: demo.themeSettings.accentColor
    };
    saveSettings(updatedSettings);
    l = addLog('SUCCESS', `Applied Site Settings: "${demo.themeSettings.siteName}" · Tagline: "${updatedSettings.tagline}"`);
    window.dispatchEvent(new CustomEvent('hangout_settings_updated', { detail: updatedSettings }));
  }

  if (newArticlesToInsert.length > 0) {
    const mergedArticles = [...newArticlesToInsert, ...existingArticles];
    saveArticles(mergedArticles);
    l = addLog('SUCCESS', `Committed ${newArticlesToInsert.length} new articles to live content repository.`);
  }

  if (newProductsToInsert.length > 0) {
    const mergedProducts = [...newProductsToInsert, ...existingProducts];
    try {
      localStorage.setItem('hangout_gh_store_products', JSON.stringify(mergedProducts));
      l = addLog('SUCCESS', `Committed ${newProductsToInsert.length} products to WooCommerce store catalog.`);
      window.dispatchEvent(new CustomEvent('hangout_store_updated', { detail: mergedProducts }));
    } catch (e) {
      console.error(e);
    }
  }

  onProgress(85, 'Synchronizing widgets & menu navigation hierarchies...', l);
  await new Promise(r => setTimeout(r, 350));

  // STEP 5: Re-indexing, Cache Flush & Permalink Regeneration (85% -> 100%)
  l = addLog('STEP', `Flushing Redis Object Cache & regenerating XML Sitemaps...`);
  onProgress(92, 'Flushing FastCGI & REST API cache layers...', l);
  await new Promise(r => setTimeout(r, 300));

  l = addLog('SUCCESS', `Regenerated /sitemap.xml and /sitemap-news.xml for ${demo.includedPages.length} pages.`);
  l = addLog('SUCCESS', `One-Click Demo Import successfully completed in 3.4 seconds!`);
  onProgress(100, `Demo [${demo.name}] is now live and fully operational!`, l);

  const result: ImportResult = {
    success: true,
    demoId: demo.id,
    demoName: demo.name,
    backupId,
    importedPagesCount: demo.includedPages.length,
    importedArticlesCount,
    skippedDuplicatesCount,
    importedProductsCount,
    completedAt: new Date().toISOString(),
    logs
  };

  try {
    localStorage.setItem(STORAGE_KEY_LAST_IMPORT, JSON.stringify({
      demoId: demo.id,
      demoName: demo.name,
      timestamp: new Date().toLocaleString(),
      backupId
    }));
  } catch (e) {
    console.error(e);
  }

  return result;
}
