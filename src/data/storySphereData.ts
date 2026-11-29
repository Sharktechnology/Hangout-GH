import { StorySphereCollection } from '../types';
import { AUTHORS } from './mockData';

export const STORYSPHERE_COLLECTIONS: StorySphereCollection[] = [
  {
    id: 'sphere-01',
    slug: 'pan-african-creative-renaissance',
    title: 'The Pan-African Creative Renaissance: From Jamestown Murals to Global Stadiums',
    dek: 'How Accra, Lagos, London, and Atlanta forged an interconnected cultural axis transforming African sound, visual arts, and diaspora economics.',
    overview: 'Seven years after Ghana\'s landmark Year of Return in 2019, the cultural ecosystem across Accra and its transatlantic corridors has evolved from festive homecoming into an institutionalized creative economy. From the historic alleys of Jamestown during Chale Wote to recording facilities in Dansoman where Grammy-winning producers work, this collection connects the artists, policy architects, and commercial platforms driving continental sovereignty in the arts.',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    coverImageCaption: 'Live mural painting and performance installation in historic Jamestown, Accra.',
    author: AUTHORS[1], // Ama Osei-Agyeman
    publishedAt: '2026-10-10T08:00:00Z',
    updatedAt: '2026-10-11T16:30:00Z',
    status: 'published',
    readingTimeMinutes: 12,
    isSponsored: false,
    geographicContext: {
      country: 'Ghana',
      region: 'Greater Accra',
      city: 'Accra',
      coordinates: [5.6037, -0.1870],
      locationSummary: 'Accra, Greater Accra Region · Transatlantic Corridors (London & Atlanta)'
    },
    primaryCategory: 'culture',
    tags: ['Creative Economy', 'Accra', 'Jamestown', 'Afrobeats', 'Diaspora', 'Chale Wote'],
    featuredMedia: {
      type: 'video',
      title: 'Inside Accra\'s Sound Labs: The Producers Shaping Global Afrobeats & Amapiano',
      mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
      duration: '18:42',
      caption: 'Hangout Watch original documentary exploring Accra sound engineering facilities.'
    },
    timeline: [
      {
        id: 't-01-1',
        timestamp: '2019-01-15 10:00 GMT',
        displayDate: 'January 2019',
        title: 'Year of Return Proclaimed by Government of Ghana',
        body: 'Official launch commemorating the 400th anniversary of the arrival of the first recorded enslaved Africans in Jamestown, Virginia, establishing diaspora visa waivers and heritage travel protocols.',
        status: 'confirmed',
        sourceLabel: 'Ghana Tourism Authority Gazette',
        sourceUrl: 'https://hangout.gh'
      },
      {
        id: 't-01-2',
        timestamp: '2022-11-20 18:00 GMT',
        displayDate: 'November 2022',
        title: 'Streaming Platforms Open Dedicated West African Regional Hubs',
        body: 'Global streaming giants establish physical presence in Airport City, Accra, following a 340% increase in West African catalog consumption across Europe and North America.',
        status: 'confirmed',
        sourceLabel: 'Hangout GH Music Desk & IFPI Annual Report'
      },
      {
        id: 't-01-3',
        timestamp: '2025-08-14 12:00 GMT',
        displayDate: 'August 2025',
        title: 'Jamestown Arts District Masterplan Ratified by Ga Traditional Council',
        body: 'Consortium of traditional rulers, heritage conservators, and urban architects agree on landmark zoning protecting colonial-era lighthouses and historic forts from unzoned commercial high-rises.',
        status: 'confirmed',
        sourceLabel: 'Accra Metropolitan Assembly Legal Office'
      },
      {
        id: 't-01-4',
        timestamp: '2026-10-10 09:30 GMT',
        displayDate: 'October 2026',
        title: 'Continental Creative Summit Convenes in Accra with 40 National Delegations',
        body: 'Delegates from 24 African nations assemble at the Accra International Conference Centre to harmonize intellectual property licensing and digital royalties collection under AfCFTA.',
        status: 'developing',
        sourceLabel: 'Live Dispatches from Hangout GH Senior Cultural Correspondents'
      }
    ],
    multimediaItems: [
      {
        id: 'mm-01-1',
        type: 'article',
        title: 'Beyond the Return: How Accra Became the Global Cultural Capital of the African Renaissance',
        description: 'Deep investigative reporting on how seven years of diaspora migration reshaped Accra into an intellectual and artistic hub.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '8 min read',
        sourceRefSlug: 'accra-cultural-capital-story-mode',
        authorName: 'Ama Osei-Agyeman'
      },
      {
        id: 'mm-01-2',
        type: 'video',
        title: 'Chale Wote 2026: 48 Hours in the Living Canvas of Historic Jamestown',
        description: 'Cinematic 4K coverage of street murals, experimental stilt performance, and alternative youth culture.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '11:20',
        sourceRefSlug: 'chale-wote-street-art-festival-exclusive',
        authorName: 'Ama Osei-Agyeman'
      },
      {
        id: 'mm-01-3',
        type: 'podcast',
        title: 'Accra Beats & Banter: Is West African Fashion Ready for Global Luxury Conglomerates?',
        description: 'Ama sits down with textile archivists and fashion curators on sovereign brand ownership versus European licensing.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '44:15',
        sourceRefSlug: 'accra-beats-banter-ep-18',
        authorName: 'Ama Osei-Agyeman'
      },
      {
        id: 'mm-01-4',
        type: 'photo',
        title: 'Archival Portraiture: Ga Mashie Stilt Dancers & Highlife Vinyl Collectors',
        description: 'High-fidelity photo gallery documenting oral history custodians and street visual artists.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '14 Photographs',
        authorName: 'Kofi Mensah-Arthur'
      }
    ],
    relatedCollectionSlugs: ['atlantic-bastions-heritage-memory', 'silicon-savannah-hardware-fintech']
  },
  {
    id: 'sphere-02',
    slug: 'atlantic-bastions-heritage-memory',
    title: 'The Atlantic Bastions: Memory, Reparations, and the Living Heritage of Cape Coast & Elmina',
    dek: 'A holistic journalistic exploration of Ghana\'s UNESCO World Heritage coastal fortresses, diaspora pilgrimage journeys, and coastal climate challenges.',
    overview: 'Standing on the rocky Atlantic promontories of Ghana\'s Central Region, Cape Coast Castle and Elmina Castle are indelible portals into world history. This StorySphere collection synthesizes historical documentation, interviews with descendant communities in the surrounding fishing towns, UNESCO architectural conservation efforts, and the spiritual journeys of diaspora pilgrims returning through the Door of Return.',
    coverImage: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
    coverImageCaption: 'Ramparts and canons of Cape Coast Castle overlooking the crashing Atlantic breakers.',
    author: AUTHORS[3], // Nana Akua Danso
    publishedAt: '2026-10-09T11:00:00Z',
    updatedAt: '2026-10-11T14:10:00Z',
    status: 'published',
    readingTimeMinutes: 10,
    isSponsored: false,
    geographicContext: {
      country: 'Ghana',
      region: 'Central Region',
      city: 'Cape Coast & Elmina',
      coordinates: [5.1053, -1.2466],
      locationSummary: 'Cape Coast & Elmina, Central Region, Ghana'
    },
    primaryCategory: 'tourism',
    tags: ['UNESCO', 'Cape Coast', 'Elmina', 'Central Region', 'Heritage', 'Reparations'],
    featuredMedia: {
      type: 'interactive',
      title: 'Architectural Anatomy: 500 Years of Stone, Cannon & Coastal Erosion',
      mediaUrl: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
      thumbnailUrl: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
      caption: 'Detailed architectural walkthrough examining subterranean dungeons, governor quarters, and oceanfront bastions.'
    },
    timeline: [
      {
        id: 't-02-1',
        timestamp: '1482-01-21 00:00 GMT',
        displayDate: 'January 1482',
        title: 'Foundational Construction of São Jorge da Mina (Elmina Castle)',
        body: 'Portuguese navigators negotiate stone-quarrying privileges with local Chief Kwamin Ansah, erecting the earliest European monument south of the Sahara.',
        status: 'confirmed',
        sourceLabel: 'Ghana Museums and Monuments Board (GMMB) Historical Archive'
      },
      {
        id: 't-02-2',
        timestamp: '1979-10-26 00:00 GMT',
        displayDate: 'October 1979',
        title: 'UNESCO Inscribes Forts and Castles as World Heritage Site #34',
        body: 'Forts and Castles of Volta, Greater Accra, Central and Western Regions recognized as crucial testaments to world history and humanity\'s shared conscience.',
        status: 'confirmed',
        sourceLabel: 'UNESCO World Heritage Centre Convention Registry'
      },
      {
        id: 't-02-3',
        timestamp: '2019-08-18 14:00 GMT',
        displayDate: 'August 2019',
        title: 'The Door of Return Rite Inscribed on Castle Seaward Gate',
        body: 'Central Regional traditional leaders and international diaspora organizations inaugurate the symbolic reverse pilgrimage walk welcoming descendants home.',
        status: 'confirmed',
        sourceLabel: 'Year of Return Steering Committee Records'
      },
      {
        id: 't-02-4',
        timestamp: '2026-09-12 11:00 GMT',
        displayDate: 'September 2026',
        title: 'Climate Sea-Wall Conservation Phase II Commissioned',
        body: 'Civil engineers install specialized wave dissipators to shield the western rampart foundation of Elmina Castle from accelerating sea-level rises in the Gulf of Guinea.',
        status: 'official-statement',
        sourceLabel: 'Joint GMMB and African Union Environmental Resilience Taskforce'
      }
    ],
    multimediaItems: [
      {
        id: 'mm-02-1',
        type: 'article',
        title: 'The Living Bastions: Exploring Cape Coast & Elmina Castles Along Ghana\'s Golden Coast',
        description: 'Comprehensive journalistic pilgrimage exploring the memorial chambers and contemporary vibrant fishing harbor life.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '7 min read',
        sourceRefSlug: 'cape-coast-elmina-castles-heritage',
        authorName: 'Ama Osei-Agyeman'
      },
      {
        id: 'mm-02-2',
        type: 'article',
        title: 'Suspended in the Clouds: Walking Kakum National Park\'s 130-Foot Canopy Bridges',
        description: 'Journeying inland into the Central Region\'s rainforest sanctuary protecting forest elephants and endangered birdlife.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '6 min read',
        sourceRefSlug: 'kakum-national-park-canopy-walkway',
        authorName: 'Nana Akua Danso'
      },
      {
        id: 'mm-02-3',
        type: 'video',
        title: 'Expedition Ghana: From the Volta Highlands to the Atlantic Fortresses',
        description: 'Aerial 4K footage capturing the coastal headlands and morning mist over the Benya lagoon fishing flotilla.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '21:30',
        sourceRefSlug: 'expedition-ghana-landmarks-wild-beauty',
        authorName: 'Nana Akua Danso'
      }
    ],
    relatedCollectionSlugs: ['pan-african-creative-renaissance', 'expedition-volta-highlands-cascades']
  },
  {
    id: 'sphere-03',
    slug: 'silicon-savannah-hardware-fintech',
    title: 'Silicon Savannah: Hardware Engineering, FinTech Inflows, and Africa\'s Digital Cedi',
    dek: 'Tracing Ghana\'s venture capital acceleration, industrial robotics hubs in Kumasi, and real-time cross-border settlements via PAPSS.',
    overview: 'As African venture capital crosses $1.2B in annual deployments, Ghana has emerged as the experimental testing bed for pan-African digital commerce. This collection connects the young founders soldering microcontrollers in Kumasi\'s industrial Suame Magazine with central bankers implementing the e-Cedi and commercial startups deploying zero-fee cross-border payments across ECOWAS.',
    coverImage: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
    coverImageCaption: 'High-tech fintech headquarters and software incubators in Airport City, Accra.',
    author: AUTHORS[2], // Kwesi Boateng
    publishedAt: '2026-10-07T14:00:00Z',
    updatedAt: '2026-10-10T09:00:00Z',
    status: 'published',
    readingTimeMinutes: 11,
    isSponsored: true,
    sponsorName: 'Ecobank FinTech Accelerator Africa',
    sponsorMessage: 'Editorial independence maintained. Supported by Ecobank Innovation Labs supporting pan-African digital inclusion.',
    geographicContext: {
      country: 'Ghana',
      region: 'Ashanti & Greater Accra',
      city: 'Kumasi & Accra',
      coordinates: [6.6885, -1.6244],
      locationSummary: 'Kumasi & Accra, Ghana · Regional West Africa'
    },
    primaryCategory: 'technology-innovation',
    tags: ['Tech', 'FinTech', 'Kumasi', 'Hardware', 'AfCFTA', 'Venture Capital'],
    featuredMedia: {
      type: 'video',
      title: 'Silicon Garden: The Young Founders Building Hardware in the Ashanti Capital',
      mediaUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      duration: '14:50',
      caption: 'Meet the engineers turning Kumasi into an industrial hardware and robotics nerve center.'
    },
    timeline: [
      {
        id: 't-03-1',
        timestamp: '2022-01-13 10:00 GMT',
        displayDate: 'January 2022',
        title: 'Pan-African Payment and Settlement System (PAPSS) Live Launch',
        body: 'Afreximbank and the AfCFTA Secretariat launch instant payment rails allowing cross-border commercial trade in Ghanaian Cedis, Nigerian Naira, and CFA Francs without dollar intermediation.',
        status: 'confirmed',
        sourceLabel: 'Afreximbank Official Press Release'
      },
      {
        id: 't-03-2',
        timestamp: '2024-04-10 14:00 GMT',
        displayDate: 'April 2024',
        title: 'Bank of Ghana Expands Offline Digital Cedi Rural Pilots',
        body: 'Simulated smart card payments introduced in cocoa-growing communities of the Western North region with zero mobile data connectivity required.',
        status: 'confirmed',
        sourceLabel: 'Bank of Ghana FinTech & Innovation Office'
      },
      {
        id: 't-03-3',
        timestamp: '2026-06-15 09:00 GMT',
        displayDate: 'June 2026',
        title: 'Kumasi Robotic Drone Factory Commences Commercial Production',
        body: 'Assembled entirely in the Ashanti Region, agricultural crop-spraying drones reduce input costs by 42% for smallholder maize and tomato farmers.',
        status: 'confirmed',
        sourceLabel: 'Ministry of Environment, Science, Technology and Innovation'
      },
      {
        id: 't-03-4',
        timestamp: '2026-10-05 11:20 GMT',
        displayDate: 'October 2026',
        title: 'West African FinTech Settlement Scale Crosses $1.2B Run Rate',
        body: 'Over 120 commercial banks and mobile network operators now process real-time clearing across West Africa under AfCFTA corridors.',
        status: 'confirmed',
        sourceLabel: 'Hangout GH Markets Analysis'
      }
    ],
    multimediaItems: [
      {
        id: 'mm-03-1',
        type: 'article',
        title: 'Ghana\'s FinTech Corridors Drive $1.2B in Continental Venture Inflows',
        description: 'Analysis of venture deal structures, debt instruments, and regulatory sandboxes across Accra.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '5 min read',
        sourceRefSlug: 'ghana-fintech-corridors-afcfta-inflows',
        authorName: 'Kofi Mensah-Arthur'
      },
      {
        id: 'mm-03-2',
        type: 'video',
        title: 'Silicon Garden: The Young Founders Building Hardware in the Ashanti Capital',
        description: 'Drone robotics, battery assembly, and precision mechanics inside Kumasi innovation spaces.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '14:50',
        sourceRefSlug: 'kumasi-tech-city-founders',
        authorName: 'Kwesi Boateng'
      },
      {
        id: 'mm-03-3',
        type: 'podcast',
        title: 'AfriTech Unfiltered: Bootstrapping vs. Silicon Valley Term Sheets in West Africa',
        description: 'Founder roundtable debating governance terms, SAFE notes, and continental market exits.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '38:10',
        sourceRefSlug: 'afritech-unfiltered-ep-09',
        authorName: 'Kwesi Boateng'
      }
    ],
    relatedCollectionSlugs: ['pan-african-creative-renaissance']
  },
  {
    id: 'sphere-04',
    slug: 'expedition-volta-highlands-cascades',
    title: 'Expedition Volta: Highlands, Agumatsa Bat Sanctuaries, and West Africa\'s Tallest Cascades',
    dek: 'An ecological journey through the lush mountain spine of eastern Ghana, investigating biodiversity corridors and community-managed conservation.',
    overview: 'From the highest recognized peak of Mount Afadjato to the roaring 260-foot twin cascades of Wli Waterfalls and the tranquil surface of Lake Volta, the Volta Region offers Ghana\'s most dramatic vertical landscapes. This StorySphere collection investigates the Agumatsa Wildlife Sanctuary, home to hundreds of thousands of straw-colored fruit bats, indigenous forest medicine cooperatives, and local eco-tourism economies.',
    coverImage: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    coverImageCaption: 'The roaring vertical cascade of Wli Waterfalls framed by lush mountain forest.',
    author: AUTHORS[3], // Nana Akua Danso
    publishedAt: '2026-10-07T14:15:00Z',
    updatedAt: '2026-10-10T11:00:00Z',
    status: 'published',
    readingTimeMinutes: 9,
    isSponsored: false,
    geographicContext: {
      country: 'Ghana',
      region: 'Volta Region',
      city: 'Ho, Wli & Afadjato',
      coordinates: [7.1219, 0.4497],
      locationSummary: 'Volta Region, Ghana · Ghana-Togo Highland Border'
    },
    primaryCategory: 'tourism',
    tags: ['Volta', 'Wli Falls', 'Afadjato', 'Eco-Tourism', 'Biodiversity', 'Highlands'],
    featuredMedia: {
      type: 'audio',
      title: 'Soundscape of Agumatsa: Mountain Bats, River Rapids & Dawn Rainforest Chorus',
      mediaUrl: 'https://cdn.freesound.org/previews/381/381382_7037-lq.mp3',
      thumbnailUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
      duration: '16:40',
      caption: 'Binaural field recording captured at the foot of Wli Falls plunge pool at 05:45 GMT.'
    },
    timeline: [
      {
        id: 't-04-1',
        timestamp: '1995-05-10 00:00 GMT',
        displayDate: 'May 1995',
        title: 'Agumatsa Wildlife Sanctuary Gazetted by Traditional Custodians',
        body: 'The chiefs and elders of Wli Afegame and Wli Todzi formally designate 34 square kilometers of mountain forest as protected territory forbidding bushmeat hunting along the bat roosting cliffs.',
        status: 'confirmed',
        sourceLabel: 'Volta Regional House of Chiefs Registry'
      },
      {
        id: 't-04-2',
        timestamp: '2021-08-14 09:00 GMT',
        displayDate: 'August 2021',
        title: 'Upper Falls Hiking Safety Trail Completed with European Union Grant',
        body: 'Installation of timber switchbacks, safety guide ropes, and ranger rest stops along the rigorous 4-hour mountain ascent to Wli\'s upper tier.',
        status: 'confirmed',
        sourceLabel: 'Ghana Wildlife Division Project Report'
      },
      {
        id: 't-04-3',
        timestamp: '2026-04-20 12:00 GMT',
        displayDate: 'April 2026',
        title: 'Fruit Bat Roost Count Shows Population Recovery Above 220,000',
        body: 'University of Ghana zoologists confirm resurgence in seed-dispersing fruit bats, vital for regenerating timber and cocoa forests across eastern Ghana and Togo.',
        status: 'confirmed',
        sourceLabel: 'West African Journal of Biodiversity & Conservation'
      },
      {
        id: 't-04-4',
        timestamp: '2026-10-07 14:15 GMT',
        displayDate: 'October 2026',
        title: 'Solar-Powered Eco-Lodge Cooperative Inaugurated in Wli Valley',
        body: 'Community-owned guest facilities generate local revenue with 100% of proceeds funding local schools and trail rangers.',
        status: 'confirmed',
        sourceLabel: 'Hangout GH Environmental Reporting Desk'
      }
    ],
    multimediaItems: [
      {
        id: 'mm-04-1',
        type: 'article',
        title: 'Cascades of the Volta: Trekking West Africa\'s Highest Waterfall and the Misty Peaks of Afadjato',
        description: 'Trekking journal to the roaring plunge pools and summit ridges with local wildlife rangers.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '6 min read',
        sourceRefSlug: 'wli-waterfalls-mount-afadjato-volta',
        authorName: 'Nana Akua Danso'
      },
      {
        id: 'mm-04-2',
        type: 'article',
        title: 'The Stilt Sanctuary: Journey to Nzulezo, Ghana\'s 500-Year-Old Aquatic Settlement',
        description: 'Venturing across Lake Tadane to explore indigenous wetland architecture built on wooden piles.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '7 min read',
        sourceRefSlug: 'nzulezo-stilt-village-lake-tadane',
        authorName: 'Ama Osei-Agyeman'
      },
      {
        id: 'mm-04-3',
        type: 'photo',
        title: 'Summit Panoramas: The Ridge Between Ghana and Togo at Sunrise',
        description: 'Highland cloud formations, orchid species, and mountain valley vistas.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        durationOrReadTime: '12 Photographs',
        authorName: 'Nana Akua Danso'
      }
    ],
    relatedCollectionSlugs: ['atlantic-bastions-heritage-memory']
  }
];
