import { 
  Article, 
  Author, 
  CategoryInfo, 
  VideoPost, 
  PodcastEpisode, 
  LiveBroadcast, 
  AdPlacement, 
  SiteSettings 
} from '../types';

export const CATEGORIES: CategoryInfo[] = [
  { slug: 'ghana-news', name: 'Ghana News', description: 'Authoritative national reporting, policy analysis, and civic coverage across all 16 regions.', featuredInNav: true },
  { slug: 'africa-news', name: 'Africa News', description: 'Continental geopolitics, AfCFTA trade, leadership, and regional integration.', featuredInNav: true },
  { slug: 'diaspora', name: 'Diaspora', description: 'Bridging the global African family across London, New York, Atlanta, Kingston, and Toronto.', featuredInNav: true },
  { slug: 'business-economy', name: 'Business & Economy', description: 'Markets, fintech, commodities, green energy transition, and entrepreneurial capital.', featuredInNav: true },
  { slug: 'technology-innovation', name: 'Technology & Innovation', description: 'African tech ecosystems, developer communities, artificial intelligence, and startup scale.', featuredInNav: true },
  { slug: 'entertainment', name: 'Entertainment', description: 'Creative industries, cinema, red carpets, interviews, and pop culture.', featuredInNav: true },
  { slug: 'music', name: 'Music', description: 'Afrobeats, Highlife, Amapiano, Asakaa drill, and the sounds taking the world.', featuredInNav: true },
  { slug: 'tourism', name: 'Tourism & Travel', description: 'Explore Ghana\'s cultural wonders, historic castles, canopy walkways, wildlife sanctuaries, waterfalls, and scenic travel expeditions.', featuredInNav: true },
  { slug: 'culture', name: 'Culture & Heritage', description: 'Visual arts, heritage preservation, literature, fashion, and indigenous philosophies.', featuredInNav: false },
  { slug: 'investigations', name: 'Investigations', description: 'Deep investigative journalism holding institutions accountable with forensic precision.', featuredInNav: false },
  { slug: 'sports', name: 'Sports', description: 'Ghana Premier League, Black Stars, European African stars, boxing, and athletics.', featuredInNav: false }
];

export const AUTHORS: Author[] = [
  {
    id: 'kofi-mensah',
    name: 'Kofi Mensah-Arthur',
    role: 'Senior Political & Continental Correspondent',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Kofi covers governance, foreign policy, and economic trade pacts across West Africa. Previously reported for West Africa Review.',
    location: 'Accra, Ghana',
    twitter: '@kmensah_gh',
    articlesCount: 48
  },
  {
    id: 'ama-agyeman',
    name: 'Ama Osei-Agyeman',
    role: 'Culture & Entertainment Editor-at-Large',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80',
    bio: 'Curator of modern African creative expressions, fashion movements, and cinema. Fellow of the African Cultural Media Institute.',
    location: 'Accra & London',
    twitter: '@ama_osei',
    articlesCount: 62
  },
  {
    id: 'kwesi-boateng',
    name: 'Kwesi Boateng',
    role: 'Technology & Venture Capital Lead',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Tracking founders, angel investors, infrastructure, and artificial intelligence transforming Africa from Cairo to Cape Town.',
    location: 'Airport City, Accra',
    twitter: '@kboateng_tech',
    articlesCount: 39
  },
  {
    id: 'nana-akua',
    name: 'Nana Akua Danso',
    role: 'Investigative & Environmental Journalist',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Award-winning investigative reporter covering sustainable agriculture, supply chains, and environmental protection.',
    location: 'Kumasi, Ghana',
    twitter: '@nana_akua_d',
    articlesCount: 27
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'accra-cultural-capital-story-mode',
    title: 'Beyond the Return: How Accra Became the Global Cultural Capital of the African Renaissance',
    subtitle: 'From December in GH to permanent creative powerhouse: an immersive investigation into art, architecture, music, and the diaspora reverse-migration.',
    excerpt: 'Seven years after the historic Year of Return, Accra has transcended temporary holiday celebrations to establish itself as the intellectual and commercial nucleus of the global Black creative economy.',
    content: `Seven years after Ghana invited the global diaspora home through the landmark Year of Return in 2019, something profound and permanent has crystallized in the streets of Accra. 

What began as seasonal festivities has matured into an architectural, technological, and cultural powerhouse. Diaspora entrepreneurs are no longer just visiting for December concerts; they are establishing permanent studios in Cantonments, launching venture funds in Airport Residential, and collaborating with indigenous master artisans in Kumasi.

From the vibrant gallery corridors of Jamestown to the recording studios of Legon, Ghana's capital now commands international reverence. Global auction houses are setting records for Ghanaian contemporary painters, while Afrobeats and Asakaa drill echo through world stadiums from Wembley to Madison Square Garden.`,
    category: 'culture',
    categoryName: 'Culture & Heritage',
    author: AUTHORS[1],
    publishedAt: '2026-10-10T06:00:00Z',
    readTime: '9 min read',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&q=85',
    heroCaption: 'Contemporary art installation during sunset at Jamestown Lighthouse, Accra. Photography by Hangout GH.',
    isFeaturedLead: true,
    isStoryMode: true,
    isTrending: true,
    isEditorsPick: true,
    tags: ['Accra', 'Diaspora', 'African Renaissance', 'Creative Economy', 'Art'],
    audioNarrationUrl: 'https://cdn.freesound.org/previews/381/381382_7037-lq.mp3',
    audioDuration: '8:45',
    chapters: [
      {
        id: 'chap-1',
        chapterNumber: 1,
        title: 'The Spark: Reimagining the Homeland Call',
        content: `In 2019, when President Nana Akufo-Addo launched the 'Year of Return' marking 400 years since the arrival of the first recorded enslaved Africans in Jamestown, Virginia, few could foresee how durable the ripple effects would prove.

More than 1.1 million international arrivals descended upon Kotoka International Airport. But beyond the immediate $1.9 billion tourism windfall, the most transformative shift was psychological: the psychological reclamation of citizenship, identity, and shared destiny.`,
        pullQuote: {
          text: 'We are no longer looking across the Atlantic in longing. The Atlantic is now our bridge, and Accra is the welcoming port.',
          attribution: 'Professor Kwame Gyekye-Addy, University of Ghana'
        },
        dataMetric: {
          number: '340,000+',
          label: 'Diaspora Permanent Relocations',
          context: 'Estimated number of returnees who have registered businesses or residences in Ghana since 2019.'
        }
      },
      {
        id: 'chap-2',
        chapterNumber: 2,
        title: 'Canvas & Concrete: The Visual Arts Revolution',
        content: `In neighborhoods like Dzorwulu and Osu, historic residential compounds have morphed into world-class contemporary art foundations. Ghanaian visual masters like Amoako Boafo, Ibrahim Mahama, and Zohra Opoku proved that African artists do not need Western validation to set historic benchmarks.

The Savannah Centre for Contemporary Art (SCCA) in Tamale and the Red Clay Studio in Janna exemplify how capital and prestige are being decentralized, driving cultural tourism deep into the northern savannah.`,
        mediaUrl: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80',
        mediaType: 'image',
        mediaCaption: 'Restored colonial warehouse converted into a contemporary gallery in Jamestown, Accra.'
      },
      {
        id: 'chap-3',
        chapterNumber: 3,
        title: 'The Sonic Pipeline: When Accra Meets London and Lagos',
        content: `Music producers in Dansoman and Tema are working synchronously with A&Rs in Los Angeles and Brixton. The cross-pollination between Highlife melody, Nigerian Afrobeats rhythm, and Ghanaian Asakaa drill has forged an unmistakable sonic signature.

Festivals like AfroFuture and Chale Wote have evolved into global industry markets where sync licensing deals, international tours, and fashion collaborations are finalized over spicy jollof and palm wine.`,
        timelineData: [
          { year: '2019', title: 'Year of Return Proclamation', description: 'Over 1M visitors arrive in Ghana; major dual-citizenship grants announced.' },
          { year: '2022', title: 'The Global Festival Surge', description: 'Accra becomes the top worldwide holiday destination for the Black diaspora.' },
          { year: '2024', title: 'AfCFTA Creative Protocols', description: 'Ghana champions cross-border copyright and royalties protection for African artists.' },
          { year: '2026', title: 'The Institutional Era', description: 'Accra Creative District officially opens with sound stages, film academies, and incubation hubs.' }
        ]
      },
      {
        id: 'chap-4',
        chapterNumber: 4,
        title: 'Looking Forward: Sustaining the Momentum',
        content: `As Accra solidifies its crown, urban planners and civic leaders face urgent challenges: housing affordability, preserving historic architectural heritage amidst rapid high-rise developments, and ensuring the benefits of this cultural renaissance uplift working-class neighborhoods.

The story of Hangout GH is rooted in this exact intersection: documenting the triumphs, interrogating the growing pains, and broadcasting Africa's vibrant truth to the globe.`,
        pullQuote: {
          text: 'This is not a trend. This is a generational realignment of where African wealth, narrative, and creativity belong.',
          attribution: 'Ama Osei-Agyeman, Hangout GH'
        }
      }
    ]
  },
  {
    id: 'art-02',
    slug: 'ghana-tech-venture-capital-surge',
    title: 'Ghana Tech Ecosystem Surpasses $1.2B in Continental Venture Inflows as AI & FinTech Hubs Expand',
    subtitle: 'Kotoka Innovation Corridor attracts major institutional funds backing payment rails, agricultural drones, and indigenous healthcare models.',
    excerpt: 'Venture analysts confirm Ghanaian startups logged record equity financings in the first three quarters of 2026, driven by stable digital governance and progressive central bank sandbox frameworks.',
    content: `Ghana's technology ecosystem has hit a milestone, surpassing $1.2 billion in total venture and growth capital across fintech, climate tech, and logistics.

Speaking at the Ghana Innovation Summit in Airport City, leaders from the Bank of Ghana highlighted how the National Payment Systems sandbox has accelerated cross-border trade under the African Continental Free Trade Area (AfCFTA).

Founders in Osu and Cantonments are leveraging localized AI models trained on Akan, Ga, and Ewe dialects to bring banking to millions in informal rural markets.`,
    category: 'technology-innovation',
    categoryName: 'Technology & Innovation',
    author: AUTHORS[2],
    publishedAt: '2026-10-10T05:30:00Z',
    readTime: '5 min read',
    heroImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Engineers collaborate at an AI research laboratory in Airport Residential, Accra.',
    isBreaking: true,
    isTrending: true,
    tags: ['Tech', 'Fintech', 'AI', 'Venture Capital', 'Ghana Startup'],
    relatedArticleIds: ['art-01', 'art-03']
  },
  {
    id: 'art-03',
    slug: 'kumasi-artisan-renaissance-fashion',
    title: 'The Golden Stool Weavers: How Kumasi Is Modernizing Kente for Paris and Milan Runways',
    subtitle: 'Master weavers in Bonwire collaborate with diaspora designers to patent intricate patterns and implement blockchain authenticity certificates.',
    excerpt: 'In the Ashanti heartland, ancient loom traditions are experiencing a renaissance as luxury fashion houses seek certified artisanal kente with verifiable provenance.',
    content: `In the historic craft enclave of Bonwire, just outside Kumasi, the rhythmic clatter of wooden treadle looms echoes from morning to dusk.

Master weavers are witnessing unprecedented global demand. Rather than suffering from cheap synthetic imitations, a new coalition of master artisans has partnered with tech specialists to embed NFC micro-threads into certified ceremonial cloths.

The result? Designers in Milan, Paris, and New York can authenticate genuine hand-woven Ghanaian kente with a tap of an iPhone.`,
    category: 'culture',
    categoryName: 'Culture & Heritage',
    author: AUTHORS[1],
    publishedAt: '2026-10-09T18:15:00Z',
    readTime: '6 min read',
    heroImage: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Master weaver in Bonwire aligning vibrant gold and indigo silk threads on an indigenous loom.',
    isEditorsPick: true,
    tags: ['Kumasi', 'Fashion', 'Kente', 'Heritage', 'Artisans'],
    relatedArticleIds: ['art-01']
  },
  {
    id: 'art-04',
    slug: 'lake-volta-floating-solar-initiative',
    title: 'Clean Kilowatts: Ghana Unveils West Africa\'s Largest Floating Solar Array on Lake Volta',
    subtitle: 'The 180MW project integrates with Akosombo Dam hydro turbines to provide round-the-clock green baseload power.',
    excerpt: 'The hybrid hydro-solar project cushions national electricity reserves against seasonal rainfall variability while exporting clean energy to neighboring Togo and Benin.',
    content: `Ghana has made a decisive step toward its 2030 clean energy targets with the commissioning of the 180-megawatt Lake Volta floating photovoltaic installation.

Mounted on modular buoyant pontoons engineered to withstand tropical storms, the solar panels shade the lake surface, curtailing water evaporation during peak dry months while utilizing Akosombo's existing high-voltage transmission lines.`,
    category: 'business-economy',
    categoryName: 'Business & Economy',
    author: AUTHORS[3],
    publishedAt: '2026-10-09T12:00:00Z',
    readTime: '4 min read',
    heroImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Aerial perspective of the floating photovoltaic panels glistening on Lake Volta waters.',
    isTrending: false,
    tags: ['Energy', 'Solar', 'Sustainability', 'Lake Volta', 'Akosombo']
  },
  {
    id: 'art-05',
    slug: 'black-stars-world-cup-qualifiers-tactics',
    title: 'Tactical Blueprint: How Black Stars\' New Generation Is Redefining Ghanaian Football',
    subtitle: 'Head coach unlocks high-pressing possession scheme with Premier League and Bundesliga stars leading the charge.',
    excerpt: 'An in-depth tactical breakdown of Ghana\'s revamped national team ahead of the continental qualifiers at Baba Yara Sports Stadium.',
    content: `Ghana's Black Stars are playing with a newfound tactical swagger that has energized football fans from Bolgatanga to Takoradi.

With a median age of 23.4 years, the squad features dynamic midfield playmakers seamlessly pressing in a modern 4-2-3-1 structure. Supporters packing the Kumasi Baba Yara stadium witnessed fluid passing networks and defensive composure.`,
    category: 'sports',
    categoryName: 'Sports',
    author: AUTHORS[0],
    publishedAt: '2026-10-08T16:30:00Z',
    readTime: '5 min read',
    heroImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Black Stars training session under the floodlights at Baba Yara Stadium, Kumasi.',
    isMostRead: true,
    tags: ['Sports', 'Football', 'Black Stars', 'Kumasi', 'World Cup']
  },
  {
    id: 'art-06',
    slug: 'cocoa-traceability-investigation-ghana',
    title: 'Forensic Harvest: Inside the High-Tech Campaign to Protect Ghana\'s Premium Cocoa Farmers',
    subtitle: 'Satellite geofencing, direct mobile payments, and European Union Deforestation Regulation compliance put smallholders in the driver seat.',
    excerpt: 'Hangout GH investigates how satellite mapping across Sefwi Wiawso and Suhum is shielding smallholders from exploitative middlemen and ensuring premium floor prices.',
    content: `Ghana's cocoa sector, long the crown jewel of national agricultural output, is navigating a generational transformation.

Armed with digital scale telemetry and biometric farm mapping, over 800,000 licensed smallholder farmers are taking control of their crop valuations. The investigation reveals how real-time price transparency has curbed smuggling and boosted cooperative earnings by 28%.`,
    category: 'investigations',
    categoryName: 'Investigations',
    author: AUTHORS[3],
    publishedAt: '2026-10-07T09:00:00Z',
    readTime: '11 min read',
    heroImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Farmer examining ripe cocoa pods inside an agroforestry cooperative in the Western North Region.',
    isLongRead: true,
    isEditorsPick: true,
    tags: ['Investigations', 'Cocoa', 'Agriculture', 'Economy', 'Sustainability']
  },
  {
    id: 'art-07',
    slug: 'afrobeats-asakaa-drill-global-stage',
    title: 'Kumasi Drill Meets London Grime: The Sonic Dialogue Shaking Global Festivals',
    subtitle: 'How artists from Santasi and Asokwa turned hyper-localized street anthems into international chart-topping phenomena.',
    excerpt: 'From street corners in Kumasi to festival headline sets in Glastonbury and Coachella, the raw cadence of Asakaa drill is rewriting the rules of African music exportation.',
    content: `When the first Asakaa drill records exploded on YouTube in late 2020, cynics dismissed it as a fleeting regional mutation of Chicago and UK drill.

Six years later, the genre has established its own sonic grammar. Infused with Twi wordplay, Akan proverb structures, and heavy syncopated basslines, Asakaa is collaborating with London's top grime acts and Nigerian Afropop innovators.`,
    category: 'music',
    categoryName: 'Music',
    author: AUTHORS[1],
    publishedAt: '2026-10-06T14:45:00Z',
    readTime: '6 min read',
    heroImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Live music concert with energetic crowd in Accra celebrating African urban sounds.',
    isTrending: true,
    tags: ['Music', 'Asakaa', 'Afrobeats', 'Kumasi', 'London']
  },
  {
    id: 'art-08',
    slug: 'ecowas-afcfta-digital-trade-pact',
    title: 'Zero Borders: West Africa Launches Unified Instant Cross-Border Payment Protocol',
    subtitle: 'PAPSS integration eliminates dollar intermediaries, slashing transaction fees for regional traders by up to 80%.',
    excerpt: 'Traders moving goods between Tema Port, Lome, Abidjan, and Lagos can now clear merchant payments in local currencies in under 15 seconds.',
    content: `For decades, an informal trader exporting shea butter from Tamale to Abidjan had to convert Ghanaian Cedis into US Dollars before settling in West African CFA Francs—bleeding percentages in double-exchange spreads.

With the Pan-African Payment and Settlement System (PAPSS) fully adopted by commercial banks and mobile network operators, real-time local currency settlements have become everyday reality across ECOWAS.`,
    category: 'business-economy',
    categoryName: 'Business & Economy',
    author: AUTHORS[0],
    publishedAt: '2026-10-05T11:20:00Z',
    readTime: '5 min read',
    heroImage: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Modern financial district in Accra with commercial bank headquarters.',
    isMostRead: true,
    tags: ['AfCFTA', 'ECOWAS', 'PAPSS', 'Trade', 'Finance']
  },
  {
    id: 'art-07',
    slug: 'cape-coast-elmina-castles-heritage',
    title: 'The Living Bastions: Exploring Cape Coast & Elmina Castles Along Ghana\'s Golden Coast',
    subtitle: 'From the solemn "Door of No Return" to global diaspora pilgrimages, how the UNESCO fortress sanctuaries of the Central Region anchor worldwide historical remembrance.',
    excerpt: 'Perched on crashing Atlantic headlands, Cape Coast and Elmina Castles stand as profound portals into world history. Today, these UNESCO World Heritage monuments have become essential pilgrimage destinations uniting travelers, scholars, and diaspora families from every corner of the globe.',
    content: `The salt-laden ocean mist crashes against the ancient whitewashed ramparts of Elmina Castle (São Jorge da Mina), the oldest European monument surviving south of the Sahara. Built in 1482 by Portuguese navigators, its imposing stones stand as a monument to epochal trade shifts, tragic human displacement, and ultimate cultural resilience.

Walking through the sunlit central courtyards into the chilling shadow of the subterranean dungeons is an emotional odyssey. Guides from the Ghana Museums and Monuments Board (GMMB) recount with unflinching precision the conditions endured by enslaved ancestors before their forced passage through the legendary "Door of No Return."

Yet for hundreds of thousands of diaspora visitors participating in the aftermath of the historic Year of Return and Beyond the Return initiatives, these fortresses have also become sites of spiritual rebirth. At Cape Coast Castle, just twelve miles east, the return journey through the newly inscribed "Door of Return" carries emotional weight that reverberates across generations.

Beyond the castles themselves, the twin coastal towns offer vibrant maritime culture: colorful wooden fishing pirogues decorated with proverbial Ga and Fante flags crowding the Benya Lagoon, artisanal beachfront cafes serving grilled red snapper with spicy shito, and restored colonial guesthouses offering panoramic sunrise views across the Gulf of Guinea.`,
    category: 'tourism',
    categoryName: 'Tourism & Travel',
    author: AUTHORS[1],
    publishedAt: '2026-10-10T11:00:00Z',
    readTime: '7 min read',
    heroImage: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'The historic ramparts and cannons of Cape Coast Castle overlooking the Atlantic surf.',
    isFeaturedLead: false,
    isTrending: true,
    tags: ['Cape Coast', 'Elmina', 'UNESCO Heritage', 'Tourism', 'Central Region', 'Diaspora Pilgrimage']
  },
  {
    id: 'art-08',
    slug: 'kakum-national-park-canopy-walkway',
    title: 'Suspended in the Clouds: Walking Kakum National Park\'s 130-Foot Canopy Bridges',
    subtitle: 'Seven suspended suspension bridges strung 130 feet above the forest floor reveal one of West Africa\'s most biodiverse tropical canopies.',
    excerpt: 'Hidden deep in the moist evergreen forests of Ghana\'s Central Region lies Kakum National Park, home to one of only two canopy walkway systems on the African continent. Here is what it feels like to hike high above the forest floor.',
    content: `Stepping onto the swaying wooden planks of Kakum National Park's canopy walkway tests the nerve of even seasoned adventure travelers. Suspended between massive emergent trees—some soaring over 200 feet tall—the walkway stretches across seven individual bridges measuring over 1,150 feet in total length.

Built in 1995 through a visionary partnership between local traditional councils, the Ghana Heritage Conservation Trust, and Canadian engineers, the walkway was constructed entirely without nails or damage to the majestic trees, utilizing wire ropes, aluminum ladders, and safety netting.

At dawn, before the midday heat rises, the forest canopy awakens with an orchestra of wildlife. Over 260 species of birds, including eight varieties of hornbills and the endangered white-breasted guineafowl, glide at eye level beneath your feet. Forest elephants, bongo antelopes, and endangered Diana monkeys roam the dense undergrowth far below.

Local community guides lead educational botanical walks along the nature trails, revealing traditional herbal medicines utilized by local Akan herbalists for centuries. For travelers seeking immersive nature therapy and sustainable eco-tourism, Kakum remains an essential crown jewel in Ghana\'s conservation landscape.`,
    category: 'tourism',
    categoryName: 'Tourism & Travel',
    author: AUTHORS[3],
    publishedAt: '2026-10-09T09:30:00Z',
    readTime: '6 min read',
    heroImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Kakum National Park\'s suspended canopy bridges navigating tropical forest canopies.',
    isFeaturedLead: false,
    isTrending: true,
    tags: ['Kakum', 'Canopy Walkway', 'Eco-Tourism', 'Rainforest', 'Adventure', 'Central Region']
  },
  {
    id: 'art-09',
    slug: 'mole-national-park-safari-larabanga',
    title: 'Savannah Safari: Tracking Wild Elephants in Mole and the Ancient Minarets of Larabanga',
    subtitle: 'Traversing 4,500 square kilometers of protected wilderness in Northern Ghana alongside the 15th-century Sudanese-style adobe mosque.',
    excerpt: 'Far from the coastal bustle, the Savannah Region reveals golden grasslands, peaceful watering holes populated by wild elephant herds, and one of West Africa\'s oldest surviving Islamic architectural wonders.',
    content: `As the early morning sun casts golden shafts across the vast plains of Mole National Park, a herd of African elephants emerges quietly from the acacia woodland to bathe in the tranquil waterhole beneath the Zaina Lodge escarpment.

Spanning over 4,840 square kilometers, Mole is Ghana\'s largest wildlife refuge. What makes Mole uniquely rewarding compared to crowded East African reserves is the rare opportunity for guided walking safaris. Accompanied by armed wildlife rangers intimately attuned to every footprint and bird call, visitors can safely approach grazing roan antelopes, warthogs, waterbucks, and troops of olive baboons on foot.

Just four miles south of the park gate lies the historic village of Larabanga, home to Ghana\'s oldest mosque. Dating to 1421, the Larabanga Mosque is an extraordinary masterpiece of Sudanese mud-and-pole architecture. Its whitewashed earthen buttresses, protruding timber structural beams, and sacred Quranic archives draw architects, historians, and pilgrims from across the continent.

Community-run homestays and the indigenous shea butter processing cooperatives in nearby Damongo provide travelers with authentic northern hospitality, making the Savannah circuit an unforgettable testament to Ghana\'s ecological and cultural diversity.`,
    category: 'tourism',
    categoryName: 'Tourism & Travel',
    author: AUTHORS[0],
    publishedAt: '2026-10-08T15:00:00Z',
    readTime: '8 min read',
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Elephant herds grazing peacefully near the waterholes of Mole National Park in the Savannah Region.',
    isFeaturedLead: false,
    isTrending: false,
    tags: ['Mole National Park', 'Larabanga', 'Safari', 'Wildlife', 'Savannah Region', 'Northern Ghana']
  },
  {
    id: 'art-10',
    slug: 'wli-waterfalls-mount-afadjato-volta',
    title: 'Cascades of the Volta: Trekking West Africa\'s Highest Waterfall and the Misty Peaks of Afadjato',
    subtitle: 'A rugged expedition through the lush Agumatsa Wildlife Sanctuary to the roaring twin falls of Wli and Ghana\'s highest mountain summit.',
    excerpt: 'The Volta Region offers a landscape of verdant highlands, emerald valleys, and roaring waterfalls. Journey with Hangout GH as we scale Mount Afadjato and explore the dramatic twin cascades of Wli Falls.',
    content: `The sound greets you long before the waterfall comes into view: a thunderous roar echoing through the mountain canyon of the Agumatsa Wildlife Sanctuary. As you round the final bend on the forested path and cross the ninth wooden bridge over the meandering river, Wli Waterfalls reveals itself in jaw-dropping splendor.

Plummeting over 260 feet down a sheer basalt precipice, Wli (locally called Agumatsa, meaning "Allow Me to Flow") is the tallest waterfall in West Africa. The spray creates an all-natural misting sanctuary that cools the tropical air by ten degrees, nurturing cliffs home to over 200,000 straw-colored fruit bats roosting in natural crevices.

For adventurous trekkers, the four-hour ascent to Wli\'s elusive Upper Falls rewards with breathtaking panoramic vistas looking out across the Togo border. A short 30-minute drive southwest brings you to the foot of Mount Afadjato, Ghana\'s highest recognized peak at 2,904 feet.

The trek to the Afadjato summit winds steeply through semi-deciduous mountain rainforest, rewarded at the summit with a 360-degree spectacle encompassing the glistening blue fingers of Lake Volta, undulating cocoa valleys, and misty mountain ridges extending into neighboring Togo.`,
    category: 'tourism',
    categoryName: 'Tourism & Travel',
    author: AUTHORS[3],
    publishedAt: '2026-10-07T14:15:00Z',
    readTime: '6 min read',
    heroImage: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'The dramatic cascading plume of Wli Waterfalls framed by lush Volta mountain rainforest.',
    isFeaturedLead: false,
    isTrending: false,
    tags: ['Wli Waterfalls', 'Mount Afadjato', 'Volta Region', 'Hiking', 'Highlands', 'Eco-Tourism']
  },
  {
    id: 'art-11',
    slug: 'nzulezo-stilt-village-lake-tadane',
    title: 'The Stilt Sanctuary: Journey to Nzulezo, Ghana\'s 500-Year-Old Aquatic Settlement',
    subtitle: 'Reachable only by traditional wooden canoe across Lake Tadane, Nzulezo stands as an architectural marvel of indigenous engineering and communal harmony.',
    excerpt: 'Deep in the wetlands of the Western Region, an entire community lives elevated above the dark reflective waters of Lake Tadane. Nzulezo represents one of Africa\'s most singular historical adaptations.',
    content: `The journey begins at the coastal village of Beyin in Ghana\'s Western Region, where travelers step into hand-carved wooden canoes. For an hour, local boatmen skillfully paddle through the narrow, serpentine channels of the Amansuri wetland reserve—a pristine ecosystem of raffia palms, white water lilies, and mangrove canopies teeming with kingfishers and herons.

Suddenly, the narrow waterways open into the wide expanse of Lake Tadane, and Nzulezo rises like a mirage from the surface of the water. Constructed entirely on stilts of termite-resistant raffia wood, this 500-year-old village houses over 500 residents across connected walkways.

Oral tradition recounts that the village founders migrated from the ancient city of Oualata in the Sahara desert centuries ago, guided by a sacred snail (the community\'s totem) to find peace and security upon the lake. Today, schoolrooms, a church, community halls, and family compounds all function harmoniously suspended above the water.

Nzulezo has earned nomination as a UNESCO World Heritage cultural landscape. Tourism fees are collected transparently by the community trust to maintain wooden walkways, support local schooling, and safeguard the delicate freshwater wetland ecology from pollution.`,
    category: 'tourism',
    categoryName: 'Tourism & Travel',
    author: AUTHORS[1],
    publishedAt: '2026-10-06T10:45:00Z',
    readTime: '7 min read',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    heroCaption: 'Wooden canoe expedition approaching the stilt houses of Nzulezo on Lake Tadane.',
    isFeaturedLead: false,
    isTrending: false,
    tags: ['Nzulezo', 'Lake Tadane', 'Western Region', 'Stilt Village', 'Cultural Heritage', 'Wetlands']
  }
];

export const VIDEOS: VideoPost[] = [
  {
    id: 'vid-01',
    slug: 'inside-accra-sound-labs',
    title: 'Inside Accra\'s Sound Labs: The Producers Shaping Global Afrobeats & Amapiano',
    description: 'Hangout Watch takes you behind the scenes into the bedroom studios and high-end acoustic facilities in Dansoman, Tema, and East Legon where Grammy-nominated hits are forged.',
    category: 'Music & Culture',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    duration: '18:42',
    publishedAt: '2026-10-09T14:00:00Z',
    author: AUTHORS[1],
    views: '142K views',
    isFeatured: true,
    tags: ['Afrobeats', 'Sound Production', 'Accra', 'Hangout Watch'],
    transcript: `[00:00] INTRO: The soundscape of Accra in 2026 is an electric symphony.
[02:15] CHAPTER 1: Dansoman Roots - How analog Highlife guitars met modular synthesis.
[08:30] CHAPTER 2: The Logic of Groove - Breaking down the 3-2 clave underlying modern African pop.
[14:10] CHAPTER 3: Global Master Sessions - Real-time collaboration between Kotoka and Abbey Road Studios.`,
    storageInfo: {
      storageStrategy: 'external_cdn',
      originalSizeMb: 620,
      compressedSizeMb: 0,
      diskSavedMb: 620,
      percentSaved: 100,
      codec: 'H.264 High Profile / AAC 96k (CDN Edge)',
      resolutionOrBitrate: '1080p @ 60fps',
      originServerDiskUsed: '0 MB (Direct CDN Stream)'
    }
  },
  {
    id: 'vid-02',
    slug: 'the-architects-of-black-star-square',
    title: 'Documentary: The Architects of Independence — Reimagining Black Star Square for 2050',
    description: 'An architectural deep dive into Accra\'s iconic civic monuments, colonial transitions, and the daring masterplan to connect the monument to the Gulf of Guinea waterfront.',
    category: 'Documentary',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    duration: '24:15',
    publishedAt: '2026-10-07T11:00:00Z',
    author: AUTHORS[0],
    views: '89K views',
    tags: ['Architecture', 'Independence', 'Accra', 'Documentary'],
    storageInfo: {
      storageStrategy: 'transcoded_stream',
      originalSizeMb: 380,
      compressedSizeMb: 28.4,
      diskSavedMb: 351.6,
      percentSaved: 92.5,
      codec: 'H.264 Constrained Baseline / FastStart',
      resolutionOrBitrate: '720p CRF 26',
      originServerDiskUsed: '28.4 MB (Raw source unlinked)'
    }
  },
  {
    id: 'vid-03',
    slug: 'kumasi-tech-city-founders',
    title: 'Silicon Garden: The Young Founders Building Hardware in the Ashanti Capital',
    description: 'From drone robotics for rural clinics to solar battery assembly lines, meet the engineers turning Kumasi into an industrial hardware nerve center.',
    category: 'Innovation',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    duration: '14:50',
    publishedAt: '2026-10-04T16:00:00Z',
    author: AUTHORS[2],
    views: '65K views',
    tags: ['Hardware', 'Robotics', 'Kumasi', 'Startups'],
    storageInfo: {
      storageStrategy: 'external_cdn',
      originalSizeMb: 410,
      compressedSizeMb: 0,
      diskSavedMb: 410,
      percentSaved: 100,
      codec: 'WebM VP9 Adaptive Bitrate (Edge Stream)',
      resolutionOrBitrate: '1080p Web Stream',
      originServerDiskUsed: '0 MB (Direct CDN Stream)'
    }
  },
  {
    id: 'vid-04',
    slug: 'chale-wote-street-art-festival-exclusive',
    title: 'Chale Wote 2026: 48 Hours in the Living Canvas of Historic Jamestown',
    description: 'Exclusive 4K cinematic report on West Africa\'s most legendary alternative street arts festival, featuring live murals, performance art, and stilt dancers.',
    category: 'Arts & Festival',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    duration: '11:20',
    publishedAt: '2026-10-02T10:00:00Z',
    author: AUTHORS[1],
    views: '118K views',
    tags: ['Chale Wote', 'Jamestown', 'Festival', 'Arts'],
    storageInfo: {
      storageStrategy: 'transcoded_stream',
      originalSizeMb: 290,
      compressedSizeMb: 19.8,
      diskSavedMb: 270.2,
      percentSaved: 93.2,
      codec: 'H.264 Web Optimized / FastStart',
      resolutionOrBitrate: '720p CRF 26',
      originServerDiskUsed: '19.8 MB (Raw source unlinked)'
    }
  },
  {
    id: 'vid-05',
    slug: 'expedition-ghana-landmarks-wild-beauty',
    title: 'Expedition Ghana: From the Volta Highlands to the Atlantic Fortresses',
    description: 'An aerial and 4K ground expedition capturing the ecological marvels and sacred historical sanctuaries of Ghana: Kakum\'s canopies, Cape Coast ramparts, and the roaring cascades of Wli Falls.',
    category: 'Tourism & Travel',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
    duration: '21:30',
    publishedAt: '2026-10-10T12:00:00Z',
    author: AUTHORS[3],
    views: '94K views',
    isFeatured: true,
    tags: ['Tourism', 'Landmarks', 'Cape Coast', 'Wli Falls', 'Ghana Travel'],
    storageInfo: {
      storageStrategy: 'external_cdn',
      originalSizeMb: 750,
      compressedSizeMb: 0,
      diskSavedMb: 750,
      percentSaved: 100,
      codec: 'AV1 / H.264 Adaptive CDN Video',
      resolutionOrBitrate: '1080p Ultra HD',
      originServerDiskUsed: '0 MB (Direct CDN Stream)'
    }
  }
];

export const PODCASTS: PodcastEpisode[] = [
  {
    id: 'pod-01',
    slug: 'the-hangout-brief-ep-42',
    title: 'The Hangout Daily Brief: Ghana\'s Digital Cedi, AfCFTA Milestones & The Grammys African Category',
    showName: 'The Hangout Brief',
    season: 2,
    episode: 42,
    description: 'Your 15-minute essential morning briefing covering the headline news, market shifts, and cultural buzz shaping Ghana, the continent, and the global African diaspora.',
    audioUrl: 'https://cdn.freesound.org/previews/381/381382_7037-lq.mp3',
    duration: '16:40',
    publishedAt: '2026-10-10T06:30:00Z',
    host: AUTHORS[0],
    artworkUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80',
    tags: ['News Brief', 'Daily', 'Economy', 'Culture'],
    transcript: `[00:00] Welcome to The Hangout Daily Brief for Saturday, October 10. I am your host Kofi Mensah-Arthur.
[01:10] First up: The Bank of Ghana reports digital settlements cross $1.2B in annualized scale.
[05:45] Cultural dispatch: Accra is preparing for the 2026 Creative Summit with over 40 diaspora delegations touching down at Kotoka.
[12:20] Sports & Culture: Black Stars announce their match squad for the Kumasi qualifier against Nigeria.`,
    storageInfo: {
      storageStrategy: 'voice_optimized',
      originalSizeMb: 182,
      compressedSizeMb: 11.4,
      diskSavedMb: 170.6,
      percentSaved: 93.7,
      codec: 'Voice-Grade MP3 / Opus Voice VBR',
      resolutionOrBitrate: '96 kbps Mono',
      originServerDiskUsed: '11.4 MB (Raw 24-bit WAV unlinked)'
    }
  },
  {
    id: 'pod-02',
    slug: 'accra-beats-banter-ep-18',
    title: 'Accra Beats & Banter: Is West African Fashion Ready for Global Luxury Conglomerates?',
    showName: 'Accra Beats & Banter',
    season: 1,
    episode: 18,
    description: 'Ama Osei-Agyeman sits down with leading fashion curators, textile archivists, and streetwear moguls to discuss IP rights, luxury margins, and cultural preservation.',
    audioUrl: 'https://cdn.freesound.org/previews/381/381382_7037-lq.mp3',
    duration: '44:15',
    publishedAt: '2026-10-08T18:00:00Z',
    host: AUTHORS[1],
    artworkUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
    tags: ['Fashion', 'Luxury', 'Culture', 'Podcast'],
    transcript: `[00:00] Host Ama: Welcome back to Accra Beats & Banter. Today we are joined by two designers redefining African couture.
[10:30] Guest: The conversation is not about seeking European luxury stamps. It is about setting our own sovereign standards.`,
    storageInfo: {
      storageStrategy: 'voice_optimized',
      originalSizeMb: 490,
      compressedSizeMb: 30.2,
      diskSavedMb: 459.8,
      percentSaved: 93.8,
      codec: 'Voice-Grade MP3 / Opus Voice VBR',
      resolutionOrBitrate: '96 kbps Mono',
      originServerDiskUsed: '30.2 MB (Raw 24-bit WAV unlinked)'
    }
  },
  {
    id: 'pod-03',
    slug: 'afritech-unfiltered-ep-09',
    title: 'AfriTech Unfiltered: Bootstrapping vs. Silicon Valley Term Sheets in West Africa',
    showName: 'AfriTech Unfiltered',
    season: 3,
    episode: 9,
    description: 'Kwesi Boateng hosts two unicorn founders who opted for profitable local cash flows over foreign dilutive venture rounds. What worked, what failed, and the lessons for 2026 founders.',
    audioUrl: 'https://cdn.freesound.org/previews/381/381382_7037-lq.mp3',
    duration: '38:22',
    publishedAt: '2026-10-05T14:00:00Z',
    host: AUTHORS[2],
    artworkUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80',
    tags: ['Venture Capital', 'Startups', 'Tech', 'Fintech'],
    storageInfo: {
      storageStrategy: 'voice_optimized',
      originalSizeMb: 420,
      compressedSizeMb: 26.1,
      diskSavedMb: 393.9,
      percentSaved: 93.8,
      codec: 'Voice-Grade MP3 / Opus Voice VBR',
      resolutionOrBitrate: '96 kbps Mono',
      originServerDiskUsed: '26.1 MB (Raw 24-bit WAV unlinked)'
    }
  }
];

export const LIVE_BROADCAST: LiveBroadcast = {
  id: 'live-summit-2026',
  title: '2026 African Creative & Tech Summit: Keynote & Live Plenary Sessions',
  description: 'Live broadcast from the Accra International Conference Centre (AICC). Over 3,000 delegates, creative directors, sovereign wealth managers, and tech leaders gather for the biennial plenary.',
  status: 'live',
  scheduledStart: '2026-10-10T08:00:00Z',
  streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  posterUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  category: 'Live Plenary',
  viewersCount: '4,812 watching live',
  liveUpdates: [
    {
      id: 'upd-04',
      timestamp: '07:10 GMT',
      timeAgo: 'Just now',
      title: 'Plenary Session Opens: Minister Outlines Digital Sovereign Fund',
      body: 'The Minister for Communications and Digitalisation has taken the podium, unveiling a new $150M blended finance guarantee facility for local content creators and software developers.',
      author: 'Kofi Mensah-Arthur',
      tag: 'Breaking'
    },
    {
      id: 'upd-03',
      timestamp: '06:45 GMT',
      timeAgo: '25 min ago',
      title: 'Diaspora Investor Panel Concludes Memorandum of Understanding',
      body: 'A consortium of African-American and British-Ghanaian fund managers signed an agreement establishing a $40M film production soundstage in Prampram.',
      author: 'Ama Osei-Agyeman',
      tag: 'Key Moment'
    },
    {
      id: 'upd-02',
      timestamp: '06:15 GMT',
      timeAgo: '55 min ago',
      title: 'Keynote Speaker: "The African Creative Century Is Here"',
      body: 'Distinguished pan-African author and scholar addresses packed auditorium on the geopolitical influence of youth culture and indigenous digital storytelling.',
      author: 'Nana Akua Danso',
      tag: 'Update'
    },
    {
      id: 'upd-01',
      timestamp: '05:30 GMT',
      timeAgo: '1 hr ago',
      title: 'Doors Open at AICC: Red Carpet & Delegate Registrations',
      body: 'Delegates from 24 African nations and 12 diaspora capitals have arrived at the Grand Arena. Security and accreditation running smoothly.',
      author: 'Editorial Desk',
      tag: 'Update'
    }
  ]
};

export const AD_PLACEMENTS: AdPlacement[] = [
  {
    id: 'ad-01',
    slot: 'header_leaderboard',
    title: 'Kotoka Business Class — Fly Direct Accra to London & New York',
    sponsorName: 'Ghana International Airways',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=970&q=80',
    targetUrl: 'https://hangout.gh/partner/airways',
    dimensions: '970 x 90 Billboard',
    isActive: true
  },
  {
    id: 'ad-02',
    slot: 'sidebar_mpu',
    title: 'Invest in Prime Cantonments Real Estate — Eco-Luxury Living',
    sponsorName: 'GoldKey Properties Accra',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    targetUrl: 'https://hangout.gh/partner/realestate',
    dimensions: '300 x 250 MPU',
    isActive: true
  },
  {
    id: 'ad-03',
    slot: 'in_article_native',
    title: 'Experience the Akwaaba Sovereign Card — Zero FX Fees Across Africa',
    sponsorName: 'Ecobank Ghana',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    targetUrl: 'https://hangout.gh/partner/ecobank',
    dimensions: 'Native Editorial Banner',
    isActive: true
  }
];

export const DEFAULT_SETTINGS: SiteSettings = {
  tagline: "Hangout GH — Africa's Stories. Your World.",
  accentColor: '#FF5A1F', // Vibrant Orange
  breakingNewsActive: true,
  breakingNewsHeadline: 'Ghana Tech Ecosystem Surpasses $1.2B in Continental Venture Inflows as AI & FinTech Hubs Expand',
  breakingNewsUrl: 'ghana-tech-venture-capital-surge',
  breakingNewsTag: 'BREAKING NEWS',
  enabledModules: {
    hero: true,
    breaking: true,
    trending: true,
    ghanaToday: true,
    watchCarousel: true,
    storyModeFeature: true,
    africaDiaspora: true,
    listenSpotlight: true,
    interactiveStories: true,
    businessTech: true,
    editorsPicks: true,
    tourism: true,
    storySphere: true,
    newsletter: true
  },
  adsEnabled: true,
  mediaStorage: {
    videoOptimizationMode: 'external_stream',
    videoMaxResolution: '1080p',
    videoTargetCrf: 26,
    autoDeleteOriginalVideo: true,
    audioCompressionBitrate: 96,
    autoDeleteOriginalWav: true,
    autoWebpArtwork: true,
    pruneDuplicateThumbnails: true,
    purgeTempChunksDaily: true
  },
  security: {
    wafEnabled: true,
    strictRateLimiting: true,
    disableXmlRpc: true,
    blockRestUserEnumeration: true,
    honeypotCanaryActive: true,
    obfuscateWpVersion: true,
    securityHeadersActive: true,
    loginMaxAttempts: 3,
    lockoutDurationMinutes: 15
  }
};
