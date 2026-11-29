import React from 'react';
import { Compass, MapPin, ArrowRight, Layers, Clock, Sparkles } from 'lucide-react';
import { StorySphereCollection } from '../../types';
import { getStorySphereCollections } from '../../services/storySphereService';

interface StorySphereSectionProps {
  onSelectStorySphere: (slug: string) => void;
  onNavigateToHub: () => void;
}

export const StorySphereSection: React.FC<StorySphereSectionProps> = ({
  onSelectStorySphere,
  onNavigateToHub
}) => {
  const collections = getStorySphereCollections().slice(0, 3);
  const featured = collections[0];

  if (!featured) return null;

  return (
    <section className="my-16 bg-[#0E1017] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-[#FF5A1F]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-white/10 gap-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F] mb-1">
            <Compass className="w-4 h-4 animate-spin-slow text-[#FF5A1F]" />
            <span>HANGOUT GH STORYSPHERE · INTERACTIVE COLLECTIONS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-display text-white tracking-tight">
            The Sphere: Living Pan-African Story Dossiers
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-2xl leading-relaxed">
            Multi-chapter journalistic narratives connecting breaking dispatches, verified chronologies, video archives, and audio recordings across Ghanaian territory.
          </p>
        </div>

        <button
          onClick={onNavigateToHub}
          className="px-4 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg transition-transform hover:scale-105 shrink-0"
        >
          <span>Explore All Spheres</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid: Featured Sphere Hero + Smaller Spheres Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Featured Sphere (Col 7) */}
        <div
          onClick={() => onSelectStorySphere(featured.slug)}
          className="lg:col-span-7 group cursor-pointer rounded-2xl overflow-hidden bg-neutral-900 border border-white/15 relative aspect-[16/10] flex flex-col justify-end p-6 sm:p-8 transition-transform hover:-translate-y-1 shadow-xl"
        >
          <img
            src={featured.coverImage}
            alt={featured.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
              <span className="px-2.5 py-1 rounded bg-[#FF5A1F] text-white flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{featured.geographicContext.locationSummary}</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-white/20 backdrop-blur-sm text-white font-mono">
                {featured.readingTimeMinutes} MIN DISPATCH
              </span>
            </div>

            <h3 className="text-xl sm:text-3xl font-black font-display text-white leading-tight group-hover:text-orange-300 transition-colors">
              {featured.title}
            </h3>

            <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 leading-relaxed">
              {featured.dek}
            </p>

            <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs text-neutral-300">
              <span className="flex items-center gap-1 text-orange-400 font-bold group-hover:underline">
                <span>Enter StorySphere & Timeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="font-mono text-[11px] text-neutral-400">
                {featured.timeline.length} Verified Events · {featured.multimediaItems.length} Assets
              </span>
            </div>
          </div>
        </div>

        {/* Stack of other spheres (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-1">
            Additional Living Dossiers:
          </span>

          {collections.slice(1).map((collection) => (
            <div
              key={collection.id}
              onClick={() => onSelectStorySphere(collection.slug)}
              className="group cursor-pointer p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF5A1F] hover:bg-white/10 transition-all flex items-center gap-4"
            >
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-neutral-800 shrink-0">
                <img
                  src={collection.coverImage}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-1 right-1 bg-black/80 text-white font-mono text-[9px] px-1 rounded">
                  {collection.readingTimeMinutes}m
                </span>
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <span className="text-[10px] font-bold text-orange-400 uppercase flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5" />
                  {collection.geographicContext.region || collection.geographicContext.country}
                </span>

                <h4 className="font-bold text-xs sm:text-sm text-white group-hover:text-orange-300 transition-colors line-clamp-2 leading-snug">
                  {collection.title}
                </h4>

                <p className="text-[11px] text-neutral-400 line-clamp-1">
                  {collection.dek}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
