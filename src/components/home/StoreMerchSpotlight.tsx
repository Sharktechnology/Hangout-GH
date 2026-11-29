import React from 'react';
import { ShoppingBag, ArrowRight, Sparkles, ShieldCheck, Clock } from 'lucide-react';
import { StoreProduct } from '../../types/store';

interface StoreMerchSpotlightProps {
  products: StoreProduct[];
  onNavigateToStore: () => void;
  onSelectProduct: (slug: string) => void;
}

export const StoreMerchSpotlight: React.FC<StoreMerchSpotlightProps> = ({
  products,
  onNavigateToStore,
  onSelectProduct
}) => {
  const flagship = products.find(p => p.slug === 'hangout-gh-signature-tshirt-black') || products[0];
  const cap = products.find(p => p.slug === 'hangout-gh-signature-cap-black') || products[1];

  return (
    <section className="my-16">
      <div className="relative rounded-3xl bg-[#0D0E12] border border-white/10 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl text-white">
        {/* Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF5A1F]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Text Column */}
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-orange-400">
              <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span className="font-bold tracking-wider uppercase">OFFICIAL MERCHANDISE · BATCH 01</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white leading-tight">
                HANGOUT GH <span className="text-[#FF5A1F]">STORE</span>
              </h2>
              <p className="text-base sm:text-lg font-serif italic text-neutral-300">
                "Represent the Brand. Be Part of the Story."
              </p>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Order the official Hangout GH Signature T-Shirt and Cap. 
              Crafted from 220 GSM heavyweight combed cotton in Accra, screenprinted with our authentic television insignia.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onNavigateToStore}
                className="px-6 py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg hover:shadow-orange-600/25"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explore Merchandise Store</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectProduct(flagship.slug)}
                className="px-5 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white font-bold text-xs border border-white/10 transition-colors"
              >
                <span>Signature T-Shirt (GH₵ 95)</span>
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2 text-[11px] text-neutral-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                <span>Batch 01 Pre-Orders Open</span>
              </span>
              <span>·</span>
              <span>Accra & Nationwide Dispatch</span>
            </div>
          </div>

          {/* Right Product Preview Tray */}
          <div className="flex items-center gap-4 w-full lg:w-auto justify-center">
            {/* T-Shirt Card */}
            <div 
              onClick={() => onSelectProduct(flagship.slug)}
              className="w-44 sm:w-52 p-4 rounded-2xl bg-neutral-900/90 border border-white/10 hover:border-orange-500/50 transition-all cursor-pointer group shadow-xl"
            >
              <div className="relative aspect-square w-full rounded-xl bg-black/50 p-2 flex items-center justify-center overflow-hidden mb-3">
                <img
                  src="/store/tshirt-studio.jpg"
                  alt="Signature T-Shirt"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-[#FF5A1F] text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                  CREWNECK
                </div>
              </div>
              <h4 className="font-bold text-xs text-white truncate group-hover:text-orange-400 transition-colors">
                {flagship.name}
              </h4>
              <div className="flex items-baseline justify-between mt-1">
                <span className="font-mono font-bold text-sm text-[#FF5A1F]">GH₵ 95.00</span>
                <span className="text-[10px] text-neutral-500 line-through">GH₵ 120</span>
              </div>
            </div>

            {/* Cap Card */}
            {cap && (
              <div 
                onClick={() => onSelectProduct(cap.slug)}
                className="w-44 sm:w-52 p-4 rounded-2xl bg-neutral-900/90 border border-white/10 hover:border-orange-500/50 transition-all cursor-pointer group shadow-xl"
              >
                <div className="relative aspect-square w-full rounded-xl bg-black/50 p-2 flex items-center justify-center overflow-hidden mb-3">
                  <img
                    src="/store/cap-studio.jpg"
                    alt="Signature Cap"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-neutral-800 text-neutral-300 text-[9px] font-black px-1.5 py-0.5 rounded border border-white/10">
                    EMBROIDERED
                  </div>
                </div>
                <h4 className="font-bold text-xs text-white truncate group-hover:text-orange-400 transition-colors">
                  {cap.name}
                </h4>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="font-mono font-bold text-sm text-[#FF5A1F]">GH₵ 75.00</span>
                  <span className="text-[10px] text-neutral-500 line-through">GH₵ 90</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
