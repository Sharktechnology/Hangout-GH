import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Globe, Info } from 'lucide-react';
import { StorySphereCollection } from '../../types';

interface StorySphereGeoMapProps {
  collections: StorySphereCollection[];
  selectedRegion: string | null;
  onSelectRegion: (region: string | null) => void;
}

interface RegionalHub {
  id: string;
  name: string;
  type: 'ghana-region' | 'african-country';
  city: string;
  coords: { x: number; y: number }; // Percentage on SVG canvas [0-100]
  description: string;
}

const REGIONAL_HUBS: RegionalHub[] = [
  {
    id: 'Greater Accra',
    name: 'Greater Accra',
    type: 'ghana-region',
    city: 'Accra',
    coords: { x: 62, y: 78 },
    description: 'Capital economic, cultural, and diaspora gateway.'
  },
  {
    id: 'Central Region',
    name: 'Central Region',
    type: 'ghana-region',
    city: 'Cape Coast & Elmina',
    coords: { x: 44, y: 82 },
    description: 'UNESCO forts, Atlantic fisheries & Kakum rainforest.'
  },
  {
    id: 'Ashanti & Greater Accra',
    name: 'Ashanti (Kumasi)',
    type: 'ghana-region',
    city: 'Kumasi',
    coords: { x: 42, y: 62 },
    description: 'Hardware engineering, cocoa commerce & historic kingdom.'
  },
  {
    id: 'Volta Region',
    name: 'Volta Region',
    type: 'ghana-region',
    city: 'Ho & Wli',
    coords: { x: 74, y: 56 },
    description: 'Agumatsa bat sanctuary, mountain peaks & Wli waterfalls.'
  },
  {
    id: 'Pan-African',
    name: 'Pan-African Corridors',
    type: 'african-country',
    city: 'Lagos, Nairobi, London',
    coords: { x: 88, y: 24 },
    description: 'Transatlantic corridors connecting African markets.'
  }
];

export const StorySphereGeoMap: React.FC<StorySphereGeoMapProps> = ({
  collections,
  selectedRegion,
  onSelectRegion
}) => {
  const [hoveredHub, setHoveredHub] = useState<RegionalHub | null>(null);

  const getCollectionCount = (hubId: string) => {
    if (hubId === 'Pan-African') {
      return collections.filter(c => c.geographicContext.country !== 'Ghana' || c.tags.includes('Diaspora')).length;
    }
    return collections.filter(c => c.geographicContext.region?.includes(hubId) || hubId.includes(c.geographicContext.region || '')).length;
  };

  return (
    <div className="bg-[#12141C] text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl overflow-hidden relative">
      {/* Decorative background grid and gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(#FF5A1F_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#FF5A1F] mb-1.5">
            <Compass className="w-4 h-4 text-[#FF5A1F]" />
            <span>GEOGRAPHIC DISCOVERY MATRIX · ACCRA & 16 REGIONS</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black font-display text-white">
            Explore Stories by Region & Cultural Territory
          </h3>
          <p className="text-xs text-neutral-400 mt-1 max-w-xl leading-relaxed">
            Every StorySphere collection is pinned to verified physical coordinates, regional traditional councils, and continental trade corridors.
          </p>
        </div>

        {/* Reset / All filter */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onSelectRegion(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedRegion === null
                ? 'bg-[#FF5A1F] text-white shadow-md'
                : 'bg-white/10 hover:bg-white/15 text-neutral-300'
            }`}
          >
            All Regions ({collections.length})
          </button>
        </div>
      </div>

      {/* Main Grid: Interactive Map Visualizer + Region Selector Chips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6 relative z-10">
        {/* Left: Interactive Ghana & Regional Territory SVG Map (Col 7) */}
        <div className="lg:col-span-7 bg-black/40 rounded-2xl p-4 sm:p-6 border border-white/10 relative">
          <div className="relative aspect-[4/3] w-full max-h-[380px] flex items-center justify-center">
            {/* Ghana Cartographic Silhouette SVG */}
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full filter drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
              aria-label="Interactive Map of Ghana and verified StorySphere coverage hubs"
            >
              {/* Ghana Boundary Approximation Vector */}
              <defs>
                <linearGradient id="ghanaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E2330" />
                  <stop offset="100%" stopColor="#161922" />
                </linearGradient>
                <linearGradient id="gulfGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0B132B" />
                  <stop offset="100%" stopColor="#060913" />
                </linearGradient>
              </defs>

              {/* Ocean / Gulf of Guinea baseline */}
              <rect x="0" y="86" width="100" height="14" fill="url(#gulfGradient)" opacity="0.6" rx="2" />
              <text x="35" y="94" fill="#3B82F6" opacity="0.4" fontSize="3" fontFamily="sans-serif" letterSpacing="0.5">
                GULF OF GUINEA · ATLANTIC
              </text>

              {/* Simplified Accurate Ghana Outline */}
              <path
                d="M 28 20 
                   L 72 20 
                   L 75 36 
                   L 78 50 
                   L 74 65 
                   L 68 82 
                   L 52 86 
                   L 36 84 
                   L 26 78 
                   L 22 55 
                   L 25 36 Z"
                fill="url(#ghanaGradient)"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />

              {/* Lake Volta Representation */}
              <path
                d="M 64 45 
                   C 66 52, 60 58, 62 68 
                   C 64 74, 58 76, 56 75"
                fill="none"
                stroke="#0EA5E9"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.5"
              />
              <text x="59" y="58" fill="#38BDF8" opacity="0.6" fontSize="2.5" transform="rotate(70 59 58)">
                LAKE VOLTA
              </text>

              {/* Meridian Line (Greenwich Meridian runs through Tema / Accra) */}
              <line x1="62" y1="18" x2="62" y2="86" stroke="#FF5A1F" strokeWidth="0.4" strokeDasharray="1 2" opacity="0.3" />
              <text x="63" y="24" fill="#FF5A1F" opacity="0.5" fontSize="2">
                0° MERIDIAN
              </text>

              {/* Regional Pin Nodes */}
              {REGIONAL_HUBS.map((hub) => {
                const count = getCollectionCount(hub.id);
                const isSelected = selectedRegion === hub.id || (selectedRegion && hub.id.includes(selectedRegion));
                const isHovered = hoveredHub?.id === hub.id;

                return (
                  <g
                    key={hub.id}
                    className="cursor-pointer transition-transform duration-300"
                    onClick={() => onSelectRegion(isSelected ? null : hub.id)}
                    onMouseEnter={() => setHoveredHub(hub)}
                    onMouseLeave={() => setHoveredHub(null)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${hub.name} region: ${count} published StorySphere stories`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectRegion(isSelected ? null : hub.id);
                      }
                    }}
                  >
                    {/* Pulsing ring for active or hovered */}
                    {(isSelected || isHovered) && (
                      <circle
                        cx={hub.coords.x}
                        cy={hub.coords.y}
                        r="6"
                        fill="none"
                        stroke="#FF5A1F"
                        strokeWidth="0.8"
                        className="animate-ping"
                      />
                    )}

                    {/* Outer glow aura */}
                    <circle
                      cx={hub.coords.x}
                      cy={hub.coords.y}
                      r={isSelected ? "4.5" : "3.5"}
                      fill={isSelected ? "#FF5A1F" : "#1F2937"}
                      stroke={isSelected ? "#FFFFFF" : "#FF5A1F"}
                      strokeWidth="1"
                    />

                    {/* Inner pinpoint dot */}
                    <circle
                      cx={hub.coords.x}
                      cy={hub.coords.y}
                      r="1.5"
                      fill="#FFFFFF"
                    />

                    {/* City / Hub Label */}
                    <text
                      x={hub.coords.x + 4.5}
                      y={hub.coords.y + 1}
                      fill={isSelected ? "#FF5A1F" : "#F3F4F6"}
                      fontSize="3.2"
                      fontWeight={isSelected ? "bold" : "normal"}
                      fontFamily="sans-serif"
                    >
                      {hub.city} ({count})
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Floating Inspector Card on Hover */}
            {hoveredHub && (
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-xs bg-neutral-900/95 backdrop-blur-md p-3 rounded-xl border border-white/20 text-xs shadow-2xl animate-fadeIn pointer-events-none">
                <div className="flex items-center justify-between text-[#FF5A1F] font-bold mb-1">
                  <span>{hoveredHub.name}</span>
                  <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white">
                    {getCollectionCount(hoveredHub.id)} Stories
                  </span>
                </div>
                <p className="text-neutral-300 text-[11px] leading-tight">
                  {hoveredHub.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Regional Quick Selector Hubs (Col 5) */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">
            Select Cultural Territory:
          </span>

          {REGIONAL_HUBS.map((hub) => {
            const count = getCollectionCount(hub.id);
            const isSelected = selectedRegion === hub.id || (selectedRegion && hub.id.includes(selectedRegion));

            return (
              <button
                key={hub.id}
                onClick={() => onSelectRegion(isSelected ? null : hub.id)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#FF5A1F]/15 border-[#FF5A1F] text-white shadow-lg'
                    : 'bg-white/5 border-white/10 hover:border-white/30 text-neutral-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold ${
                      isSelected ? 'bg-[#FF5A1F] text-white' : 'bg-white/10 text-neutral-400'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-white">{hub.name}</h4>
                    <p className="text-[11px] text-neutral-400">{hub.city} · {hub.description}</p>
                  </div>
                </div>

                <div className="shrink-0 text-right pl-2">
                  <span
                    className={`px-2 py-1 rounded-md text-[11px] font-mono font-bold ${
                      isSelected ? 'bg-[#FF5A1F] text-white' : 'bg-white/10 text-neutral-300'
                    }`}
                  >
                    {count} {count === 1 ? 'Sphere' : 'Spheres'}
                  </span>
                </div>
              </button>
            );
          })}

          <div className="pt-2 text-[11px] text-neutral-400 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span>Click any territory pin or button to filter timeline stories and multimedia archives.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
