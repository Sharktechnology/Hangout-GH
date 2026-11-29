import React, { useState, useEffect } from 'react';
import { StoreProduct } from '../../types/store';
import { ArrowRight, Clock, BellRing, ShieldCheck, Gem, Sparkles } from 'lucide-react';
import { detectUserCurrency, formatPriceWithCurrency } from '../../services/currencyService';

interface ProductCardProps {
  product: StoreProduct;
  onSelect: (slug: string) => void;
  onQuickPreOrder?: (product: StoreProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onQuickPreOrder
}) => {
  const isComingSoon = product.status === 'coming-soon';
  const isJewelry = product.category === 'jewelry-accessories';
  const isPreciousVerified = product.preciousMetalVerification?.isVerifiedPrecious;

  const [userCurrency, setUserCurrency] = useState<string>(detectUserCurrency());

  useEffect(() => {
    const handleCurrencyChanged = (e: any) => {
      if (e.detail) setUserCurrency(e.detail);
    };
    window.addEventListener('hangout_currency_changed', handleCurrencyChanged);
    return () => window.removeEventListener('hangout_currency_changed', handleCurrencyChanged);
  }, []);

  const priceObj = formatPriceWithCurrency(product.priceGhs, userCurrency);
  const compareObj = product.compareAtPriceGhs ? formatPriceWithCurrency(product.compareAtPriceGhs, userCurrency) : null;

  return (
    <div className="group flex flex-col bg-[#121316] rounded-2xl border border-white/10 overflow-hidden hover:border-[#FF5A1F]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF5A1F]/10">
      {/* Product Image Area */}
      <div 
        onClick={() => onSelect(product.slug)}
        className="relative aspect-square w-full bg-[#0D0E11] p-3 flex items-center justify-center cursor-pointer overflow-hidden"
      >
        {/* Glow */}
        <div className="absolute inset-0 bg-radial from-neutral-800/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Product Media */}
        <img
          src={product.images.front}
          alt={product.name}
          className="w-full h-full object-cover rounded-xl filter drop-shadow-xl transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Small overlay badge for official emblem on T-shirt or Cap */}
        {!isJewelry && (
          <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md p-1 border border-white/10 shadow-lg">
            <img
              src="/hangout-gh-logo.svg"
              alt="Official Logo"
              className="w-full h-full object-contain"
            />
          </div>
        )}

        {/* Precious Metal Certified Hallmark Emblem */}
        {isPreciousVerified && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-950/90 border border-amber-400/50 text-[10px] font-mono font-bold text-amber-300 shadow-xl backdrop-blur-md">
            <Gem className="w-3 h-3 text-amber-400" />
            <span>Assay Verified</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.badge && (
            <div className={`text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md ${
              isPreciousVerified ? 'bg-gradient-to-r from-amber-600 to-yellow-600' : 'bg-[#FF5A1F]'
            }`}>
              {product.badge}
            </div>
          )}
          {product.isMadeToOrder && (
            <span className="text-[10px] font-mono text-neutral-300 bg-black/70 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-full">
              Made to Order
            </span>
          )}
        </div>

        {/* Coming Soon Overlay */}
        {isComingSoon && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-amber-300 bg-amber-950/80 px-3 py-1.5 rounded-full border border-amber-500/30">
              Curating · Batch 02
            </span>
          </div>
        )}
      </div>

      {/* Details Section */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        <div>
          {/* Metadata line with typographic separators */}
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 mb-1.5 flex-wrap">
            <span className="uppercase tracking-wider text-orange-400 font-bold">
              {product.subcategory 
                ? product.subcategory.replace('-', ' ') 
                : product.category.replace('-', ' ')}
            </span>
            <span className="text-white/20">·</span>
            <span>{product.sku}</span>
            {product.artisanInfo?.region && (
              <>
                <span className="text-white/20">·</span>
                <span className="text-neutral-400">{product.artisanInfo.region}</span>
              </>
            )}
          </div>

          <h3 
            onClick={() => onSelect(product.slug)}
            className="font-bold text-base sm:text-lg text-white hover:text-[#FF5A1F] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Jewelry Material & Specs Quick Micro-Indicator */}
          {product.jewelrySpecs && (
            <div className="mt-2.5 flex items-center gap-2 text-[11px] text-neutral-300 font-mono">
              <span className="text-amber-400/90">✦ {product.jewelrySpecs.material}</span>
              <span className="text-white/20">|</span>
              <span className="text-neutral-400">{product.jewelrySpecs.weightGrams}g</span>
            </div>
          )}
        </div>

        {/* Pricing & Pre-Order Status */}
        <div className="pt-3 border-t border-white/5 space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-xl sm:text-2xl font-black text-white font-mono">
                {priceObj.display}
              </span>
              {userCurrency !== 'GHS' && (
                <span className="text-xs text-neutral-400 font-mono">
                  ({priceObj.originalGhs})
                </span>
              )}
              {compareObj && (
                <span className="text-xs line-through text-neutral-500 font-mono">
                  {compareObj.display}
                </span>
              )}
            </div>

            {product.isPreOrder && (
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                Pre-Order
              </span>
            )}
          </div>

          {/* Delivery Note */}
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
            <Clock className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
            <span className="truncate">{product.estimatedDelivery}</span>
          </div>

          {/* Actions */}
          <div className="pt-1">
            {isComingSoon ? (
              <button
                onClick={() => onSelect(product.slug)}
                className="w-full py-2.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-white/5"
              >
                <BellRing className="w-3.5 h-3.5 text-amber-400" />
                <span>Notify When Available</span>
              </button>
            ) : (
              <button
                onClick={() => onSelect(product.slug)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-orange-600/20"
              >
                <span>{isJewelry ? 'View Piece & Details' : 'View Product & Pre-Order'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

