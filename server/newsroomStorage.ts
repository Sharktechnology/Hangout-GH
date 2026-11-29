import fs from 'fs';
import path from 'path';
import { 
  NewsSource, 
  NewsroomItem, 
  NewsroomSettings, 
  AIUsageMetrics, 
  NewsroomLog 
} from '../src/types/newsroom';

const DATA_DIR = path.resolve(process.cwd(), 'data');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const SETTINGS_FILE = path.join(DATA_DIR, 'newsroom_settings.json');
const SOURCES_FILE = path.join(DATA_DIR, 'newsroom_sources.json');
const QUEUE_FILE = path.join(DATA_DIR, 'newsroom_queue.json');
const USAGE_FILE = path.join(DATA_DIR, 'newsroom_usage.json');
const LOGS_FILE = path.join(DATA_DIR, 'newsroom_logs.json');
const ARTICLES_FILE = path.join(DATA_DIR, 'published_articles.json');

const DEFAULT_SETTINGS: NewsroomSettings = {
  automationEnabled: true,
  emergencyPaused: false,
  publishingMode: 'manual_approval', // Safe default for production oversight; can be switched to full_auto or draft_only
  dailyPublishingLimit: 5,
  publishedTodayCount: 0,
  lastPublishedAt: null,
  minPublishIntervalMinutes: 30,
  publishingTimeWindow: {
    enabled: true,
    startHour: 6,  // 06:00 GMT
    endHour: 23,   // 23:00 GMT
    timezone: 'GMT'
  },
  checkIntervalMinutes: 20,
  qualityThreshold: 75,
  categoryLimits: {
    'ghana-entertainment': 2,
    'african-entertainment': 2,
    'celebrity-news': 2,
    'music': 2,
    'sports': 2,
    'lifestyle': 2,
    'technology': 2,
    'business': 2,
    'international': 2,
    'tourism-travel': 2,
    'ghana-news': 2
  },
  categoryStyles: {
    'ghana-entertainment': {
      tone: 'Lively, culturally grounded, energetic yet verified Ghanaian entertainment reporting',
      styleGuide: 'Focus on artistic excellence, cultural resonance, industry movements, and accurate reporting without sensationalist slander.',
      targetAudience: 'Ghanaian youth, diaspora entertainment enthusiasts, and African culture lovers',
      lengthPreference: 'standard'
    },
    'african-entertainment': {
      tone: 'Pan-African storytelling with continental reach and cultural depth',
      styleGuide: 'Connect trends across Nollywood, South African cinema, Francophone arts, and global African festivals.',
      targetAudience: 'Pan-African readers, global diaspora, culture scholars',
      lengthPreference: 'standard'
    },
    'celebrity-news': {
      tone: 'Fact-based, respectful, sophisticated celebrity and personality journalism',
      styleGuide: 'Strictly avoid unverified rumors. Highlight artistic milestones, verified public statements, and humanitarian endeavors.',
      targetAudience: 'General public seeking authentic, dignifying coverage of African public figures',
      lengthPreference: 'short'
    },
    'music': {
      tone: 'Informative music industry analysis, release reviews, chart intelligence, and sound architecture',
      styleGuide: 'Cover production quality, Afrobeats/Highlife/Amapiano/Drill lineage, streaming milestones, and tour coverage.',
      targetAudience: 'Music creators, streaming listeners, concertgoers, A&R executives',
      lengthPreference: 'standard'
    },
    'sports': {
      tone: 'Sharp, tactical, accurate sports journalism with Ghanaian and African pride',
      styleGuide: 'Analyze match tactics, transfer dynamics, youth development, Black Stars performances, and Ghanaian athletes abroad.',
      targetAudience: 'Sports fans, coaches, players, sports betting analysts',
      lengthPreference: 'standard'
    },
    'lifestyle': {
      tone: 'Magazine-grade narrative journalism exploring wellness, gastronomy, and modern African living',
      styleGuide: 'Rich, vivid descriptions of culinary traditions, wellness practices, architectural spaces, and African design aesthetics.',
      targetAudience: 'Contemporary urbanites, wellness seekers, culinary enthusiasts',
      lengthPreference: 'standard'
    },
    'technology': {
      tone: 'Authoritative, forward-looking tech reporting spotlighting African innovation and digital infrastructure',
      styleGuide: 'Explain technical concepts clearly, analyze startup capital efficiency, telecom connectivity, and artificial intelligence.',
      targetAudience: 'Tech founders, software engineers, venture capitalists, policy makers',
      lengthPreference: 'in-depth'
    },
    'business': {
      tone: 'Sophisticated macroeconomic and market reporting grounded in West African financial realities',
      styleGuide: 'Cover Bank of Ghana fiscal updates, AfCFTA trade progress, Cedi stability, sovereign debt, cocoa/gold commodities, and fintech.',
      targetAudience: 'Investors, business executives, entrepreneurs, economic researchers',
      lengthPreference: 'in-depth'
    },
    'international': {
      tone: 'Objective, analytical international journalism connecting global geopolitics to African interests',
      styleGuide: 'Analyze UN resolutions, bilateral trade deals, climate summits, and global security through an African strategic lens.',
      targetAudience: 'Diplomats, academics, international affairs readers',
      lengthPreference: 'standard'
    },
    'tourism-travel': {
      tone: 'Evocative, inspiring travel journalism celebrating Ghanaian and African destinations',
      styleGuide: 'Provide practical travel insights, historical context (castles, shrines, national parks), eco-tourism, and hospitality reviews.',
      targetAudience: 'Tourists, returnees, heritage seekers, adventure travelers',
      lengthPreference: 'standard'
    },
    'ghana-news': {
      tone: 'Authoritative national civic journalism with balance, fairness, and verified facts',
      styleGuide: 'Cover Parliament, governance, judicial developments, healthcare, education, and regional development across all 16 regions.',
      targetAudience: 'Ghanaian citizens, policymakers, diaspora tracking national affairs',
      lengthPreference: 'standard'
    }
  },
  autoSocialPosting: true,
  socialSharingConfig: {
    webhookUrl: '',
    telegramBotToken: '',
    telegramChatId: '',
    autoShareOnPublish: true
  },
  googleSearchConsole: {
    verificationToken: 'gsc-hangout-gh-verified-2026',
    autoPingEnabled: true,
    lastPingAt: null,
    lastPingStatus: 'idle'
  },
  monthlyBudgetLimitUsd: 15.0,
  currentSpendUsd: 0.12
};

const DEFAULT_SOURCES: NewsSource[] = [
  {
    id: 'daily-guide-network',
    name: 'Daily Guide Network (Ghana)',
    url: 'https://dailyguidenetwork.com/feed/',
    feedType: 'rss',
    category: 'ghana-news',
    categoryLabel: 'Ghana News',
    fetchIntervalMinutes: 20,
    enabled: true,
    lastFetchedAt: null,
    lastStatus: 'idle',
    lastError: null,
    articlesDiscovered: 18,
    articlesPublished: 8,
    reliabilityScore: 98
  },
  {
    id: 'starr-fm-ghana',
    name: 'Starr FM Ghana (Entertainment & Culture)',
    url: 'https://starrfm.com.gh/feed/',
    feedType: 'rss',
    category: 'ghana-entertainment',
    categoryLabel: 'Ghana Entertainment',
    fetchIntervalMinutes: 25,
    enabled: true,
    lastFetchedAt: null,
    lastStatus: 'idle',
    lastError: null,
    articlesDiscovered: 24,
    articlesPublished: 9,
    reliabilityScore: 97
  },
  {
    id: 'bbc-africa-rss',
    name: 'BBC News Africa',
    url: 'https://feeds.bbci.co.uk/news/world/africa/rss.xml',
    feedType: 'rss',
    category: 'international',
    categoryLabel: 'International News',
    fetchIntervalMinutes: 30,
    enabled: true,
    lastFetchedAt: null,
    lastStatus: 'idle',
    lastError: null,
    articlesDiscovered: 31,
    articlesPublished: 11,
    reliabilityScore: 99
  },
  {
    id: 'joy-online-biz',
    name: 'MyJoyOnline Business',
    url: 'https://www.myjoyonline.com/category/business/feed/',
    feedType: 'rss',
    category: 'business',
    categoryLabel: 'Business & Economy',
    fetchIntervalMinutes: 30,
    enabled: true,
    lastFetchedAt: null,
    lastStatus: 'idle',
    lastError: null,
    articlesDiscovered: 18,
    articlesPublished: 7,
    reliabilityScore: 97
  },
  {
    id: 'ghana-fa-sports',
    name: 'GFA Official Press Dispatches',
    url: 'https://www.ghanafa.org/feed',
    feedType: 'rss',
    category: 'sports',
    categoryLabel: 'Sports & Black Stars',
    fetchIntervalMinutes: 30,
    enabled: true,
    lastFetchedAt: null,
    lastStatus: 'idle',
    lastError: null,
    articlesDiscovered: 16,
    articlesPublished: 6,
    reliabilityScore: 98
  },
  {
    id: 'techpoint-africa',
    name: 'Techpoint Africa',
    url: 'https://techpoint.africa/feed/',
    feedType: 'rss',
    category: 'technology',
    categoryLabel: 'Technology & Startups',
    fetchIntervalMinutes: 45,
    enabled: true,
    lastFetchedAt: null,
    lastStatus: 'idle',
    lastError: null,
    articlesDiscovered: 12,
    articlesPublished: 5,
    reliabilityScore: 95
  }
];

const DEFAULT_USAGE: AIUsageMetrics = {
  totalRequests: 42,
  totalPromptTokens: 84200,
  totalCompletionTokens: 31900,
  estimatedCostUsd: 0.18,
  todayRequests: 5,
  todaySpendUsd: 0.024,
  lastResetDate: new Date().toISOString().split('T')[0]
};

const DEFAULT_QUEUE: NewsroomItem[] = [
  {
    id: 'seed-story-1',
    sourceId: 'citi-newsroom-gh',
    sourceName: 'Citi Newsroom (Ghana)',
    originalUrl: 'https://citinewsroom.com/2026/04/ghana-bank-fintech-hub-launch/',
    originalTitle: 'Bank of Ghana Advances Digital Finance Sandbox to Boost Cross-Border AfCFTA Trade',
    originalContent: 'The Bank of Ghana has expanded its regulatory sandbox framework to include six high-growth African fintech platforms focusing on bilateral instant settlements. The governor highlighted that cross-border currency friction accounts for high trade transaction costs between ECOWAS member states.',
    originalPublishedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    discoveredAt: new Date(Date.now() - 3600000 * 2.5).toISOString(),
    status: 'ready_for_review',
    qualityScore: {
      overall: 92,
      originality: 94,
      factConsistency: 96,
      readability: 89,
      seoCompleteness: 95,
      duplicateRisk: 4,
      reasons: [
        'Fresh journalistic narrative with no AI cliché phrases',
        'Zero duplication against existing archive',
        'Accurately preserves Bank of Ghana statements and trade statistics',
        'Optimized for search with complete NewsArticle metadata'
      ]
    },
    generatedArticle: {
      title: 'How Bank of Ghana’s New Sandbox Is Unlocking Frictionless AfCFTA Trade for West African Fintechs',
      seoTitle: 'Bank of Ghana Regulatory Sandbox Powers AfCFTA Fintech Growth',
      metaDescription: 'Bank of Ghana expands its fintech regulatory sandbox to accelerate cross-border AfCFTA trade, cutting transaction friction across West Africa.',
      excerpt: 'In a decisive move to accelerate intra-African trade, the Bank of Ghana has incorporated six high-growth fintechs into its regulatory sandbox, unlocking real-time settlements across ECOWAS.',
      content: `### Breaking Down Currency Barriers Across West Africa\n\nFor decades, West African merchants transferring funds between Accra, Lagos, Abidjan, and Dakar have faced labyrinthine currency conversion corridors—often losing up to 7% in foreign exchange friction. \n\nToday, the Bank of Ghana announced a major regulatory leap: six fintech firms developing cross-border instant payment systems have been formally onboarded into the central bank's live regulatory sandbox.\n\n### Strategic Alignment with AfCFTA Goals\n\nThe initiative directly links financial regulation with the operational goals of the African Continental Free Trade Area (AfCFTA) Secretariat headquartered in Accra. Under the sandbox pilot, compliant platforms can test real-time settlements in local currencies (such as the Ghana Cedi and CFA Franc) without routing transactions through correspondent banks in London or New York.\n\n> "Cross-border payment friction is an unnecessary tariff on African enterprise. By creating a rigorous yet agile testing environment, we are ensuring our innovators solve real trade bottlenecks while maintaining systemic monetary stability," central bank officials noted in Accra.\n\n### What This Means for Ghanaian Entrepreneurs\n\n1. **Lower Overhead:** Small-scale exporters can settle invoices within minutes rather than three to five business days.\n2. **Reduced Dollar Dependency:** Bilateral settlements encourage local currency liquidity and lessen pressure on the foreign exchange reserves.\n3. **Pan-African Scaling:** Startups licensed in Ghana receive accelerated passporting under harmonized ECOWAS payment guidelines.`,
      categorySlug: 'business-economy',
      categoryName: 'Business & Economy',
      tags: ['Bank of Ghana', 'AfCFTA', 'Fintech', 'Ghana Cedi', 'West Africa Trade', 'Digital Economy'],
      slug: 'bank-of-ghana-sandbox-afcfta-fintech-trade',
      featuredImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=85',
      imageAlt: 'Bank of Ghana and modern digital fintech analytics dashboard in Accra',
      readTime: '4 min read',
      sourceAttribution: 'Informed by verified dispatches from the Bank of Ghana and Citi Newsroom monitoring.',
      originalSourceUrl: 'https://citinewsroom.com/2026/04/ghana-bank-fintech-hub-launch/',
      originalPublisher: 'Citi Newsroom (Ghana)',
      internalLinks: [
        { text: 'Explore our in-depth report on West African tech hubs', url: '/category/technology-innovation' },
        { text: 'Read the latest Cedi and trade outlook', url: '/category/business-economy' }
      ],
      socialCaptions: {
        twitter: 'BREAKING: Bank of Ghana expands its fintech sandbox to supercharge frictionless cross-border AfCFTA trade. Here is what it means for West African entrepreneurs: 🇬🇭⚡ #GhanaTech #AfCFTA',
        facebook: 'The Bank of Ghana has onboarded six innovative fintech platforms into its regulatory testing sandbox, slashing cross-border payment friction across West Africa. Read our full analysis on Hangout GH.',
        instagram: 'Cross-border commerce across West Africa just took a giant step forward. Swipe to see how Ghana’s central bank is backing homegrown fintechs for AfCFTA scale. 📲🇬🇭',
        telegram: '🏦 Bank of Ghana expands regulatory sandbox for 6 cross-border fintechs. Full breakdown on Hangout GH: https://hangoutgh.com/articles/bank-of-ghana-sandbox-afcfta-fintech-trade'
      },
      wordCount: 382
    }
  },
  {
    id: 'seed-story-2',
    sourceId: 'ghanaweb-entertainment',
    sourceName: 'GhanaWeb Entertainment',
    originalUrl: 'https://www.ghanaweb.com/GhanaHomePage/entertainment/black-sherif-global-tour-announcement/',
    originalTitle: 'Black Sherif Unveils Dates for "Iron Boy" World Tour Across Europe and North America',
    originalContent: 'Ghanaian rap and highlife star Black Sherif has announced the international dates for his highly anticipated "Iron Boy" headline tour, including landmark appearances in London, Berlin, Toronto, and New York.',
    originalPublishedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    discoveredAt: new Date(Date.now() - 3600000 * 4.2).toISOString(),
    status: 'ready_for_review',
    qualityScore: {
      overall: 95,
      originality: 98,
      factConsistency: 97,
      readability: 92,
      seoCompleteness: 94,
      duplicateRisk: 2,
      reasons: [
        'Exemplary Hangout GH cultural tone',
        'Deep context on Asakaa drill and Highlife global ascent',
        'Complete venue details and verified tour itinerary',
        'High readability and punchy headlines'
      ]
    },
    generatedArticle: {
      title: 'Black Sherif Unveils Landmark "Iron Boy" World Tour Across Twelve Global Capitals',
      seoTitle: 'Black Sherif Announces "Iron Boy" World Tour Dates 2026',
      metaDescription: 'Ghanaian music sensation Black Sherif confirms his 2026 "Iron Boy" world tour spanning London, Toronto, New York, and Berlin. Full dates and details.',
      excerpt: 'Konongo Zongo’s brightest son Black Sherif is taking his sonic evolution to global arenas with the announcement of the official "Iron Boy" World Tour spanning Europe and North America.',
      content: `### From Konongo to the World's Preeminent Stages\n\nBlack Sherif’s meteoric rise is unmatched in modern African music. Today, the BET Award-winning musician and storyteller officially revealed the complete itinerary for his headline **"Iron Boy" World Tour**.\n\nKicking off this autumn, the 12-city international trek will see the artist bring his emotionally raw synthesis of Highlife melancholia and Asakaa drill power to flagship venues including London’s O2 Forum Kentish Town, Toronto’s History, and New York’s Webster Hall.\n\n### Confirmed Tour Destinations\n\n- **London, UK:** O2 Forum Kentish Town\n- **Berlin, Germany:** Huxleys Neue Welt\n- **Paris, France:** Élysée Montmartre\n- **Toronto, Canada:** History\n- **New York, USA:** Webster Hall\n- **Atlanta, USA:** The Masquerade\n\n### The Cultural Resonance of the "Iron Boy" Era\n\nFollowing the critical and commercial triumph of his debut album, Sherif has cultivated an intensely loyal worldwide following by remaining unflinchingly true to his Ghanaian roots. His lyricism balances the everyday grit of Ghanaian youth with transcendent aspirations.\n\nTickets go on general sale this Friday, with industry observers anticipating rapid sell-outs across all major European and North American stops.`,
      categorySlug: 'music',
      categoryName: 'Music',
      tags: ['Black Sherif', 'Afrobeats', 'Highlife', 'Konongo', 'World Tour', 'Ghana Music'],
      slug: 'black-sherif-iron-boy-world-tour-dates-revealed',
      featuredImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=85',
      imageAlt: 'Black Sherif performing live on stage with moody concert lighting',
      readTime: '3 min read',
      sourceAttribution: 'Verified via official management press releases and entertainment desk reporting.',
      originalSourceUrl: 'https://www.ghanaweb.com/GhanaHomePage/entertainment/black-sherif-global-tour-announcement/',
      originalPublisher: 'GhanaWeb Entertainment',
      internalLinks: [
        { text: 'Discover more African music features in our Music Hub', url: '/category/music' },
        { text: 'Listen to the Hangout GH Afrobeats curation', url: '/podcasts' }
      ],
      socialCaptions: {
        twitter: 'GLOBAL STAGES CALL: Black Sherif officially announces the "Iron Boy" World Tour across London, New York, Paris & Toronto! 🇬🇭🎤 Full tour dates and details on Hangout GH: #BlackSherif #GhanaMusic',
        facebook: 'Konongo to the world! Black Sherif has revealed the international dates for his "Iron Boy" World Tour. Check out the full list of cities and dates on Hangout GH.',
        instagram: 'Iron Boy takes flight 🌍 Black Sherif announces global tour dates hitting North America and Europe. Which city are you catching him in? 👇🇬🇭',
        telegram: '🔥 TOUR ALERT: Black Sherif confirms 12-city "Iron Boy" World Tour. Full breakdown on Hangout GH.'
      },
      wordCount: 310
    }
  }
];

export function loadSettings(): NewsroomSettings {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf-8'));
      return { 
        ...DEFAULT_SETTINGS, 
        ...data,
        googleSearchConsole: { ...DEFAULT_SETTINGS.googleSearchConsole, ...(data.googleSearchConsole || {}) },
        socialSharingConfig: { ...DEFAULT_SETTINGS.socialSharingConfig, ...(data.socialSharingConfig || {}) }
      };
    }
  } catch (err) {
    console.error('Error loading newsroom settings:', err);
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: NewsroomSettings): void {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving newsroom settings:', err);
  }
}

export function loadSources(): NewsSource[] {
  try {
    if (fs.existsSync(SOURCES_FILE)) {
      return JSON.parse(fs.readFileSync(SOURCES_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error loading newsroom sources:', err);
  }
  return DEFAULT_SOURCES;
}

export function saveSources(sources: NewsSource[]): void {
  try {
    fs.writeFileSync(SOURCES_FILE, JSON.stringify(sources, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving newsroom sources:', err);
  }
}

export function loadQueue(): NewsroomItem[] {
  try {
    if (fs.existsSync(QUEUE_FILE)) {
      return JSON.parse(fs.readFileSync(QUEUE_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error loading newsroom queue:', err);
  }
  return DEFAULT_QUEUE;
}

export function saveQueue(queue: NewsroomItem[]): void {
  try {
    fs.writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving newsroom queue:', err);
  }
}

export function loadUsage(): AIUsageMetrics {
  try {
    if (fs.existsSync(USAGE_FILE)) {
      const data = JSON.parse(fs.readFileSync(USAGE_FILE, 'utf-8'));
      const today = new Date().toISOString().split('T')[0];
      if (data.lastResetDate !== today) {
        data.todayRequests = 0;
        data.todaySpendUsd = 0;
        data.lastResetDate = today;
      }
      return data;
    }
  } catch (err) {
    console.error('Error loading AI usage:', err);
  }
  return DEFAULT_USAGE;
}

export function recordUsage(promptTokens: number, completionTokens: number): AIUsageMetrics {
  const usage = loadUsage();
  const today = new Date().toISOString().split('T')[0];
  if (usage.lastResetDate !== today) {
    usage.todayRequests = 0;
    usage.todaySpendUsd = 0;
    usage.lastResetDate = today;
  }

  // Gemini 2.5/Flash pricing approx: $0.15 / 1M prompt, $0.60 / 1M completion
  const requestCost = (promptTokens * 0.00000015) + (completionTokens * 0.0000006);

  usage.totalRequests += 1;
  usage.todayRequests += 1;
  usage.totalPromptTokens += promptTokens;
  usage.totalCompletionTokens += completionTokens;
  usage.estimatedCostUsd = Number((usage.estimatedCostUsd + requestCost).toFixed(5));
  usage.todaySpendUsd = Number((usage.todaySpendUsd + requestCost).toFixed(5));

  try {
    fs.writeFileSync(USAGE_FILE, JSON.stringify(usage, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving AI usage:', err);
  }

  // Also update current spend in settings
  const settings = loadSettings();
  settings.currentSpendUsd = usage.estimatedCostUsd;
  saveSettings(settings);

  return usage;
}

export function loadLogs(): NewsroomLog[] {
  try {
    if (fs.existsSync(LOGS_FILE)) {
      return JSON.parse(fs.readFileSync(LOGS_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error loading logs:', err);
  }
  return [
    {
      id: 'log-1',
      timestamp: new Date().toISOString(),
      level: 'info',
      category: 'system',
      message: 'Hangout GH AI Newsroom Automation Daemon initialized successfully.'
    }
  ];
}

export function addLog(
  level: 'info' | 'warn' | 'error' | 'success',
  category: 'discovery' | 'rewriting' | 'quality' | 'publishing' | 'system',
  message: string,
  details?: Record<string, any>
): void {
  try {
    const logs = loadLogs();
    const newLog: NewsroomLog = {
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      timestamp: new Date().toISOString(),
      level,
      category,
      message,
      details
    };
    logs.unshift(newLog);
    // Keep last 300 logs
    const trimmed = logs.slice(0, 300);
    fs.writeFileSync(LOGS_FILE, JSON.stringify(trimmed, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving log:', err);
  }
}

export function loadPublishedArticles(): any[] {
  try {
    if (fs.existsSync(ARTICLES_FILE)) {
      return JSON.parse(fs.readFileSync(ARTICLES_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error loading published articles:', err);
  }
  return [];
}

export function savePublishedArticle(article: any): void {
  try {
    const articles = loadPublishedArticles();
    const existingIndex = articles.findIndex(a => a.id === article.id || a.slug === article.slug);
    if (existingIndex >= 0) {
      articles[existingIndex] = article;
    } else {
      articles.unshift(article);
    }
    fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving published article:', err);
  }
}

export function deletePublishedArticle(idOrSlug: string): boolean {
  try {
    const articles = loadPublishedArticles();
    const filtered = articles.filter(a => a.id !== idOrSlug && a.slug !== idOrSlug);
    if (filtered.length !== articles.length) {
      fs.writeFileSync(ARTICLES_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
      return true;
    }
  } catch (err) {
    console.error('Error deleting published article:', err);
  }
  return false;
}

