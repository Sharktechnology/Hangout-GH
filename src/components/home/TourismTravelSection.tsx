import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Camera, 
  Sparkles, 
  Navigation, 
  Trees, 
  ShieldCheck 
} from 'lucide-react';
import { Article } from '../../types';

interface TourismTravelSectionProps {
  articles: Article[];
  onSelectArticle: (slug: string) => void;
  onNavigateToCategory: (slug: string) => void;
}

export const TourismTravelSection: React.FC<TourismTravelSectionProps> = ({
  articles,
  onSelectArticle,
  onNavigateToCategory
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'coastal' | 'wildlife' | 'highlands' | 'heritage'>('all');

  // Filter or prioritize tourism stories
  const tourismStories = articles.filter(a => a.category === 'tourism' || a.category === 'travel-tourism');
  
  const leadLandmark = tourismStories[0] || articles[0];
  const landmarkList = tourismStories.slice(1, 5);

  const filteredList = activeFilter === 'all' 
    ? landmarkList 
    : landmarkList.filter(item => {
        if (activeFilter === 'coastal') return item.tags.some(t => t.includes('Coast') || t.includes('Elmina'));
        if (activeFilter === 'wildlife') return item.tags.some(t => t.includes('Mole') || t.includes('Kakum'));
        if (activeFilter === 'highlands') return item.tags.some(t => t.includes('Volta') || t.includes('Wli'));
        if (activeFilter === 'heritage') return item.tags.some(t => t.includes('UNESCO') || t.includes('Nzulezo') || t.includes('Larabanga'));
        return true;
      });

  return (
    <section className="my-16">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-4 mb-8 border-b border-black/10 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-600 mb-1">
            <Compass className="w-4 h-4 text-emerald-600 animate-spin-slow" />
            <span>SCENIC & CULTURAL DESTINATIONS · TOURISM & TRAVEL</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-display text-neutral-950 tracking-tight">
            Landmarks of the Black Star: Ghana's Living Heritage
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-2xl leading-relaxed">
            From UNESCO coastal bastions and 130-foot rainforest canopies to savannah wildlife reserves and mountain cascades across Ghana's 16 regions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateToCategory('tourism')}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-all hover:scale-102 shrink-0"
          >
            <span>Explore All Tourism Dispatches</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none text-xs font-semibold">
        {[
          { id: 'all', label: 'All Landmarks & Trails' },
          { id: 'coastal', label: 'Atlantic Fortresses & Shores' },
          { id: 'wildlife', label: 'Eco-Sanctuaries & Rainforests' },
          { id: 'highlands', label: 'Volta Waterfalls & Peaks' },
          { id: 'heritage', label: 'Indigenous Architectural Wonders' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
              activeFilter === tab.id
                ? 'bg-neutral-900 text-white font-bold shadow-sm'
                : 'bg-white border border-neutral-200 text-neutral-600 hover:border-black/30'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Featured Landmark Hero + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Featured Landmark Spotlight Card (Col 7) */}
        {leadLandmark && (
          <div 
            onClick={() => onSelectArticle(leadLandmark.slug)}
            className="lg:col-span-7 group cursor-pointer rounded-3xl overflow-hidden bg-neutral-950 text-white border border-black/10 shadow-xl relative aspect-[16/11] flex flex-col justify-end p-6 sm:p-10 transition-transform hover:-translate-y-1"
          >
            {/* Background Image */}
            <img
              src={leadLandmark.heroImage}
              alt={leadLandmark.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />

            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white font-black flex items-center gap-1 shadow-sm">
                  <MapPin className="w-3 h-3" />
                  <span>FEATURED LANDMARK SPOTLIGHT</span>
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-sm text-white">
                  UNESCO WORLD HERITAGE
                </span>
              </div>

              <h3 className="text-xl sm:text-3xl font-black font-display text-white leading-tight group-hover:text-emerald-300 transition-colors">
                {leadLandmark.title}
              </h3>

              <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 leading-relaxed">
                {leadLandmark.subtitle || leadLandmark.excerpt}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-white/20 text-xs text-neutral-300">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-emerald-400" /> {leadLandmark.readTime}</span>
                  <span>·</span>
                  <span>Central Region, Ghana</span>
                </div>
                <span className="text-emerald-400 font-bold group-hover:underline flex items-center gap-1">
                  <span>Read Landmark Expedition</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Right Column: Scenic Landmarks List Stack (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Navigation className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-emerald-950">Curated Ghana Travel Circuit</h4>
                <p className="text-[11px] text-emerald-800">Verified guides, ranger protocols & transit advice</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
              16 Regions
            </span>
          </div>

          <div className="space-y-3.5">
            {filteredList.map((article) => (
              <div
                key={article.id}
                onClick={() => onSelectArticle(article.slug)}
                className="group cursor-pointer p-3.5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500 hover:shadow-md transition-all flex items-center gap-4"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                  <img
                    src={article.heroImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-mono px-1 py-0.5 rounded">
                    {article.readTime.split(' ')[0]}m
                  </span>
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2 text-[10px] text-neutral-500">
                    <span className="font-bold text-emerald-600 uppercase flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5" />
                      {article.tags[0] || 'Ghana Landmark'}
                    </span>
                    <span>·</span>
                    <span>{article.categoryName}</span>
                  </div>

                  <h4 className="font-bold text-xs sm:text-sm text-neutral-900 group-hover:text-emerald-700 leading-snug line-clamp-2 transition-colors">
                    {article.title}
                  </h4>

                  <p className="text-[11px] text-neutral-600 line-clamp-1">
                    {article.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scenic Travel Highlights Grid Showcase */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        {[
          {
            title: 'Mole Wildlife Reserve',
            region: 'Savannah Region',
            highlight: 'Walking safaris & elephant encounters',
            image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
            slug: 'mole-national-park-safari-larabanga'
          },
          {
            title: 'Kakum Canopy Walkway',
            region: 'Central Region',
            highlight: '130-foot suspension bridges',
            image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
            slug: 'kakum-national-park-canopy-walkway'
          },
          {
            title: 'Wli Waterfalls & Afadjato',
            region: 'Volta Region',
            highlight: 'West Africa\'s highest twin cascade',
            image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80',
            slug: 'wli-waterfalls-mount-afadjato-volta'
          },
          {
            title: 'Nzulezo Stilt Village',
            region: 'Western Region',
            highlight: 'Aquatic architecture on Lake Tadane',
            image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
            slug: 'nzulezo-stilt-village-lake-tadane'
          }
        ].map((landmark, i) => (
          <div
            key={i}
            onClick={() => onSelectArticle(landmark.slug)}
            className="group cursor-pointer rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-video overflow-hidden bg-neutral-100">
              <img
                src={landmark.image}
                alt={landmark.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-emerald-400" />
                {landmark.region}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-sm text-neutral-900 group-hover:text-emerald-700 leading-snug mb-1 transition-colors">
                  {landmark.title}
                </h4>
                <p className="text-xs text-neutral-500">
                  {landmark.highlight}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-emerald-600 font-semibold group-hover:underline">
                <span>View Expedition</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
