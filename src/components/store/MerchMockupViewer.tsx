import React, { useState } from 'react';
import { StoreProduct } from '../../types/store';
import { RotateCw, ZoomIn, Eye, Sparkles, ShieldCheck } from 'lucide-react';

interface MerchMockupViewerProps {
  product: StoreProduct;
  selectedSize?: string;
}

export const MerchMockupViewer: React.FC<MerchMockupViewerProps> = ({
  product,
  selectedSize = 'L'
}) => {
  const [activeView, setActiveView] = useState<'front' | 'back' | 'studio'>('front');
  const [zoomOpen, setZoomOpen] = useState(false);

  const isTshirt = product.category === 'apparel';
  const isCap = product.category === 'headwear';
  const isAccessory = product.category === 'accessories';

  return (
    <div className="space-y-4">
      {/* Main Display Container */}
      <div className="relative aspect-square w-full rounded-2xl bg-[#0D0E12] border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center group">
        {/* Subtle studio lighting background */}
        <div className="absolute inset-0 bg-radial from-neutral-800/40 via-neutral-900/80 to-[#0A0B0E]" />
        
        {/* Ambient brand glow */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />

        {/* View Switcher: Interactive Vector Mockup vs Real Studio Photo */}
        {activeView === 'studio' ? (
          /* High-Resolution Studio Photography */
          <div className="relative w-full h-full p-4 flex items-center justify-center">
            <img
              src={product.images.studio || product.images.front}
              alt={`${product.name} studio photograph`}
              className="w-full h-full object-contain filter drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-neutral-300 border border-white/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Studio Fabric & Detail Shot</span>
            </div>
          </div>
        ) : isTshirt ? (
          /* Signature T-Shirt Vector Precision Mockup */
          <div className="relative w-full h-full flex items-center justify-center p-6">
            {/* Base T-Shirt Silhouette */}
            <svg
              viewBox="0 0 500 500"
              className="w-full h-full max-h-[460px] drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Fabric gradient with subtle depth */}
                <linearGradient id="tshirtFabric" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#1E2024" />
                  <stop offset="50%" stop-color="#121316" />
                  <stop offset="100%" stop-color="#0A0B0D" />
                </linearGradient>

                {/* Collar depth */}
                <linearGradient id="collarShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#2D3037" />
                  <stop offset="100%" stop-color="#0F1012" />
                </linearGradient>

                {/* Left chest highlight for 3D realism */}
                <radialGradient id="chestHighlight" cx="35%" cy="35%" r="50%">
                  <stop offset="0%" stop-color="#ffffff" stop-opacity="0.08" />
                  <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                </radialGradient>
              </defs>

              {/* T-Shirt Body & Sleeves Outline */}
              <g id="tshirt-garment">
                {/* Main Body Path */}
                <path
                  d="M 175 60 
                     C 195 72, 230 78, 250 78 
                     C 270 78, 305 72, 325 60 
                     L 410 115 
                     L 375 205 
                     L 335 180 
                     L 335 440 
                     C 335 445, 330 450, 320 450 
                     L 180 450 
                     C 170 450, 165 445, 165 440 
                     L 165 180 
                     L 125 205 
                     L 90 115 
                     Z"
                  fill="url(#tshirtFabric)"
                  stroke="#26282E"
                  strokeWidth="2"
                />

                {/* Sleeve Stitch Lines */}
                <path d="M 125 205 L 105 130" stroke="#2D3038" strokeWidth="1.5" strokeDasharray="3,2" />
                <path d="M 375 205 L 395 130" stroke="#2D3038" strokeWidth="1.5" strokeDasharray="3,2" />

                {/* Hem Stitch Line */}
                <line x1="165" y1="435" x2="335" y2="435" stroke="#26282E" strokeWidth="1.5" strokeDasharray="4,2" />

                {/* Ribbed Crewneck Collar */}
                <path
                  d="M 175 60 
                     C 200 85, 300 85, 325 60 
                     C 300 75, 200 75, 175 60 Z"
                  fill="url(#collarShadow)"
                  stroke="#373A42"
                  strokeWidth="2"
                />
                <path
                  d="M 185 62 
                     C 205 78, 295 78, 315 62"
                  fill="none"
                  stroke="#151619"
                  strokeWidth="2"
                />

                {/* Fabric highlight overlay */}
                <rect x="165" y="60" width="170" height="380" fill="url(#chestHighlight)" />
              </g>

              {/* LOGO PRINT PLACEMENT BASED ON VIEW */}
              {activeView === 'front' ? (
                /* FRONT VIEW: Official Logo on Left Chest (Viewer's Right side of chest) */
                <g id="front-left-chest-crest" transform="translate(282, 140)">
                  {/* Subtle woven crest backing plate / heatpress perimeter */}
                  <circle cx="28" cy="28" r="30" fill="#000000" fillOpacity="0.4" />
                  
                  {/* Official Hangout GH Emblem SVG */}
                  <image
                    href="/hangout-gh-logo.svg"
                    x="-2"
                    y="-2"
                    width="60"
                    height="60"
                  />

                  {/* Highlighting label */}
                  <text
                    x="28"
                    y="72"
                    fill="#9CA3AF"
                    fontSize="7"
                    fontFamily="monospace"
                    textAnchor="middle"
                    letterSpacing="1"
                    opacity="0.8"
                  >
                    LEFT CHEST CREST
                  </text>
                </g>
              ) : (
                /* BACK VIEW: Large Official Hangout GH Backprint */
                <g id="back-large-print" transform="translate(180, 130)">
                  {/* Subtle distressed print framing */}
                  <rect
                    x="-10"
                    y="-10"
                    width="160"
                    height="190"
                    rx="12"
                    fill="#000000"
                    fillOpacity="0.3"
                  />

                  {/* Large Hangout GH Logo */}
                  <image
                    href="/hangout-gh-logo.svg"
                    x="10"
                    y="5"
                    width="120"
                    height="120"
                  />

                  {/* Backprint Slogan & Details */}
                  <text
                    x="70"
                    y="142"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                    textAnchor="middle"
                    letterSpacing="1.5"
                  >
                    AFRICA'S STORIES. YOUR WORLD.
                  </text>
                  
                  <text
                    x="70"
                    y="158"
                    fill="#FF5A1F"
                    fontSize="7.5"
                    fontWeight="800"
                    fontFamily="monospace"
                    textAnchor="middle"
                    letterSpacing="2"
                  >
                    OFFICIAL HANGOUT GH MERCHANDISE
                  </text>

                  <text
                    x="70"
                    y="170"
                    fill="#6B7280"
                    fontSize="6.5"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    ACCRA · WEST AFRICA · EST. 2026
                  </text>
                </g>
              )}

              {/* Inside Neck Label */}
              <g transform="translate(250, 95)">
                <text
                  x="0"
                  y="0"
                  fill="#6B7280"
                  fontSize="7"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  HANGOUT GH · SIZE {selectedSize}
                </text>
                <text
                  x="0"
                  y="9"
                  fill="#4B5563"
                  fontSize="5.5"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  100% COMBED COTTON · 220 GSM
                </text>
              </g>
            </svg>

            {/* View Indicator Badge */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white border border-white/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
              <span>{activeView === 'front' ? 'Front: Left Chest Crest' : 'Back: Signature Backprint'}</span>
            </div>
          </div>
        ) : isCap ? (
          /* Signature Cap View */
          <div className="relative w-full h-full flex items-center justify-center p-6">
            <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
              <img
                src="/store/cap-studio.jpg"
                alt="Hangout GH Signature Cap"
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
              {/* Overlay Embroidered Crest onto Cap Crown */}
              <div className="absolute top-[32%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] filter">
                <img
                  src="/hangout-gh-logo.svg"
                  alt="Embroidered Crest"
                  className="w-full h-full object-contain filter contrast-125"
                />
              </div>
            </div>
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white border border-white/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
              <span>Front Crown 3D Embroidery</span>
            </div>
          </div>
        ) : (
          /* Tote Bag / Accessories View */
          <div className="relative w-full h-full flex items-center justify-center p-6">
            <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center">
              <img
                src={product.images.front}
                alt={product.name}
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
              <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)]">
                <img
                  src="/hangout-gh-logo.svg"
                  alt="Screenprint Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Batch 02 Prototype Sample</span>
            </div>
          </div>
        )}

        {/* Zoom trigger */}
        <button
          onClick={() => setZoomOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-white/10 transition-colors shadow-lg"
          title="Zoom high-resolution view"
          aria-label="Zoom view"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        {/* Authenticity Watermark */}
        <div className="absolute bottom-4 right-4 text-[10px] font-mono uppercase tracking-widest text-neutral-400/80 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded border border-white/5">
          Official Hangout GH Artwork
        </div>
      </div>

      {/* Angle & View Controls */}
      <div className="flex items-center justify-between gap-3 bg-neutral-900/60 p-2 rounded-xl border border-white/10 text-xs">
        <div className="flex items-center gap-1.5">
          {isTshirt && (
            <>
              <button
                onClick={() => setActiveView('front')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                  activeView === 'front'
                    ? 'bg-[#FF5A1F] text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Front View</span>
                <span className="text-[10px] opacity-75 font-normal">(Crest)</span>
              </button>

              <button
                onClick={() => setActiveView('back')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                  activeView === 'back'
                    ? 'bg-[#FF5A1F] text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <RotateCw className="w-3 h-3" />
                <span>Back View</span>
                <span className="text-[10px] opacity-75 font-normal">(Large)</span>
              </button>
            </>
          )}

          <button
            onClick={() => setActiveView('studio')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeView === 'studio'
                ? 'bg-[#FF5A1F] text-white shadow-sm'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Studio Photo</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-neutral-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Verified Brand Artwork</span>
        </div>
      </div>

      {/* Interactive Modal Zoom View */}
      {zoomOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center">
            <button
              onClick={() => setZoomOpen(false)}
              className="absolute top-0 right-0 p-3 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 transition-colors z-10"
              aria-label="Close zoom"
            >
              ✕
            </button>

            <div className="w-full max-w-xl aspect-square flex items-center justify-center p-4">
              <img
                src={activeView === 'studio' ? (product.images.studio || product.images.front) : (product.images.front)}
                alt={product.name}
                className="w-full h-full object-contain filter drop-shadow-2xl"
              />
            </div>

            <div className="text-center mt-4 text-white">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-xs text-neutral-400 font-mono mt-1">
                Official Hangout GH Logo Application · High-Density Direct-To-Garment Screenprint
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
