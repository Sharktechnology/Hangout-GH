import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Sliders, 
  Clock, 
  Layers, 
  Play, 
  Headphones, 
  ShieldCheck, 
  Search,
  Filter
} from 'lucide-react';
import { StorySphereCollection } from '../../types';
import { getStorySphereCollections } from '../../services/storySphereService';
import { StorySphereGeoMap } from '../storysphere/StorySphereGeoMap';

interface StorySphereHubViewProps {
  onSelectCollection: (slug: string) => void;
  onOpenAdmin: () => void;
}

export const StorySphereHubView: React.FC<StorySphereHubViewProps> = ({
  onSelectCollection,
  onOpenAdmin
}) => {
  const [collections, setCollections] = useState<StorySphereCollection[]>(getStorySphereCollections());
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter collections by region, category, and search query
  const filteredCollections = collections.filter(collection => {
    // Geographic filter
    if (selectedRegion) {
      if (selectedRegion === 'Pan-African') {
        const isNonGhana = collection.geographicContext.country !== 'Ghana' || collection.tags.includes('Diaspora');
        if (!isNonGhana) return false;
      } else {
        const matchesRegion = collection.geographicContext.region?.toLowerCase().includes(selectedRegion.toLowerCase()) ||
          selectedRegion.toLowerCase().includes(collection.geographicContext.region?.toLowerCase() || '');
        if (!matchesRegion) return false;
      }
    }

    // Category filter
    if (selectedCategory !== 'all' && collection.primaryCategory !== selectedCategory) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = collection.title.toLowerCase().includes(q);
      const matchDek = collection.dek.toLowerCase().includes(q);
      const matchTags = collection.tags.some(t => t.toLowerCase().includes(q));
      const matchLocation = collection.geographicContext.locationSummary.toLowerCase().includes(q);
      if (!matchTitle && !matchDek && !matchTags && !matchLocation) return false;
    }

    return true;
  });

  const leadCollection = filteredCollections[0] || collections[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn space-y-12">
      {/* Header Banner */}
      <div className="bg-[#0F1015] text-white rounded-3xl p-6 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#FF5A1F]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F]">
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span>HANGOUT GH STORYSPHERE ARCHITECTURE</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black font-display text-white tracking-tight leading-tight">
            Immersive African Story Collections
          </h1>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
            Connect verified reporting, investigative timelines, original video documentaries, audio podcasts, and photography across Ghana and transatlantic African corridors into unified, living multimedia capsules.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>StorySphere Editor / Curate New</span>
            </button>
            <span className="text-xs text-neutral-400 font-mono">
              {collections.length} Curated Living Spheres Published
            </span>
          </div>
        </div>
      </div>

      {/* Geographic Discovery Matrix (Ghana & African Corridors) */}
      <StorySphereGeoMap
        collections={collections}
        selectedRegion={selectedRegion}
        onSelectRegion={(reg) => setSelectedRegion(reg)}
      />

      {/* Search & Topic Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search collections by topic, city, or event..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:border-orange-500 bg-neutral-50"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none text-xs font-semibold">
          {[
            { id: 'all', label: 'All Subjects' },
            { id: 'culture', label: 'Culture & Arts' },
            { id: 'tourism', label: 'Landmarks & Tourism' },
            { id: 'technology-innovation', label: 'Technology & FinTech' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-neutral-900 text-white font-bold'
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Collections Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-black/10">
          <h2 className="text-xl sm:text-2xl font-black font-display text-neutral-950">
            {selectedRegion ? `StorySphere Collections: ${selectedRegion}` : 'Active Story Collections'}
          </h2>
          <span className="text-xs font-mono text-neutral-500">
            Showing {filteredCollections.length} of {collections.length}
          </span>
        </div>

        {filteredCollections.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-neutral-200 space-y-3">
            <Compass className="w-8 h-8 text-neutral-400 mx-auto" />
            <h3 className="font-bold text-base text-neutral-900">No Story Collections Matching Filter</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              Try adjusting your territory or search criteria, or reset to view all published spheres.
            </p>
            <button
              onClick={() => { setSelectedRegion(null); setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 bg-neutral-900 text-white rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCollections.map((collection) => (
              <article
                key={collection.id}
                onClick={() => onSelectCollection(collection.slug)}
                className="group cursor-pointer rounded-3xl bg-white border border-neutral-200 hover:border-black/30 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                {/* Visual Cover */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                  <img
                    src={collection.coverImage}
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                      <MapPin className="w-3 h-3 text-[#FF5A1F]" />
                      <span>{collection.geographicContext.locationSummary}</span>
                    </span>

                    {collection.isSponsored && (
                      <span className="px-2.5 py-1 rounded-md bg-amber-500 text-neutral-950 text-[10px] font-black uppercase tracking-wider">
                        SPONSORED EDITORIAL
                      </span>
                    )}
                  </div>

                  {/* Bottom Cover Overlay Metadata */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-mono font-bold text-orange-400 block mb-1">
                      {collection.readingTimeMinutes} MIN STORY ARC · {collection.timeline.length} TIMELINE NODES
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black font-display text-white group-hover:text-orange-300 transition-colors leading-snug">
                      {collection.title}
                    </h3>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {collection.dek}
                  </p>

                  {/* Media Composition Badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-100 text-[11px] text-neutral-500">
                    <span className="flex items-center gap-1 font-semibold text-neutral-800">
                      <Layers className="w-3.5 h-3.5 text-orange-600" />
                      <span>{collection.multimediaItems.length} Connected Assets</span>
                    </span>
                    <span>·</span>
                    <span>Reported by {collection.author.name}</span>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-[#FF5A1F] font-bold group-hover:underline">
                    <span>Enter StorySphere &rarr;</span>
                    <span className="font-mono text-neutral-400 font-normal text-[11px]">
                      {new Date(collection.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
