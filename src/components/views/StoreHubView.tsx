import React, { useState, useEffect } from 'react';
import { StoreProduct, StoreSubcategoryOption } from '../../types/store';
import { ProductCard } from '../store/ProductCard';
import { 
  ShoppingBag, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  Clock, 
  HelpCircle, 
  Phone, 
  CheckCircle2, 
  Flame,
  ArrowRight,
  Gem,
  Award,
  Globe
} from 'lucide-react';
import { STORE_SETTINGS, JEWELRY_SUBCATEGORIES } from '../../data/storeData';
import { detectUserCurrency, setUserCurrency, SUPPORTED_CURRENCIES, formatPriceWithCurrency } from '../../services/currencyService';
import { fetchStoreSubcategories } from '../../services/storeAttributesService';

interface StoreHubViewProps {
  products: StoreProduct[];
  onSelectProduct: (slug: string) => void;
  onOpenCart: () => void;
  onNavigateToJewelry?: () => void;
}

export const StoreHubView: React.FC<StoreHubViewProps> = ({
  products,
  onSelectProduct,
  onOpenCart,
  onNavigateToJewelry
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'jewelry-accessories' | 'apparel' | 'headwear' | 'accessories'>('all');
  const [activeJewelrySubcategory, setActiveJewelrySubcategory] = useState<string>('all');
  const [userCurrency, setUserCurrencyState] = useState<string>(detectUserCurrency());
  const [dynamicSubcategories, setDynamicSubcategories] = useState<StoreSubcategoryOption[]>(() =>
    JEWELRY_SUBCATEGORIES.map(sub => ({
      id: `sub-${sub.slug}`,
      slug: sub.slug,
      name: sub.title,
      tagline: sub.tagline,
      description: sub.description,
      coverImage: sub.coverImage,
      active: true,
      createdAt: '',
      updatedAt: ''
    }))
  );

  useEffect(() => {
    const loadSubs = () => {
      fetchStoreSubcategories()
        .then(items => setDynamicSubcategories(items.filter(s => s.active)))
        .catch(() => {});
    };
    loadSubs();
    window.addEventListener('hangout_store_attributes_updated', loadSubs);
    return () => window.removeEventListener('hangout_store_attributes_updated', loadSubs);
  }, []);

  const handleCurrencyChange = (newCode: string) => {
    setUserCurrencyState(newCode);
    setUserCurrency(newCode);
  };

  const filteredProducts = products.filter(p => {
    if (activeCategory === 'all') return true;
    if (p.category !== activeCategory) return false;
    if (activeCategory === 'jewelry-accessories' && activeJewelrySubcategory !== 'all') {
      return p.subcategory === activeJewelrySubcategory;
    }
    return true;
  });

  const flagshipProduct = products.find(p => p.slug === 'hangout-gh-signature-tshirt-black') || products[0];
  const jewelryCount = products.filter(p => p.category === 'jewelry-accessories').length;

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white selection:bg-[#FF5A1F] selection:text-white pb-24">
      {/* 1. CINEMATIC HERO MASTHEAD */}
      <section className="relative overflow-hidden border-b border-white/10 pt-12 pb-16 md:pt-16 md:pb-24">
        {/* Ambient atmospheric backdrop */}
        <div className="absolute inset-0 bg-radial from-neutral-800/20 via-neutral-900/60 to-[#0A0B0E] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#FF5A1F]/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Currency Switcher & Department Quick Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-bold">
                STORE DEPARTMENTS:
              </span>
              <button
                onClick={() => setActiveCategory('all')}
                className={`text-xs font-bold transition-colors ${activeCategory === 'all' ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
              >
                All Departments
              </button>
              <span className="text-white/20">·</span>
              <button
                onClick={() => {
                  if (onNavigateToJewelry) onNavigateToJewelry();
                  else setActiveCategory('jewelry-accessories');
                }}
                className="text-xs font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 transition-colors"
              >
                <Gem className="w-3.5 h-3.5 text-amber-400" />
                <span>Jewelry &amp; Accessories Department ({jewelryCount})</span>
              </button>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center gap-2 bg-neutral-900/80 border border-white/10 rounded-full px-3 py-1 text-xs">
              <Globe className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-neutral-400 font-mono">Currency:</span>
              <div className="flex items-center gap-1">
                {Object.values(SUPPORTED_CURRENCIES).map(curr => (
                  <button
                    key={curr.code}
                    onClick={() => handleCurrencyChange(curr.code)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold font-mono transition-colors ${
                      userCurrency === curr.code
                        ? 'bg-[#FF5A1F] text-white shadow-sm'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {curr.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
            {/* Left Column: Brand Statement & Title */}
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-orange-400">
                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
                <span className="font-bold tracking-wider uppercase">OFFICIAL COMMERCE · MERCHANDISE &amp; FINE ADORNMENT</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-black/60 p-1.5 border border-white/10 shadow-lg shrink-0">
                    <img
                      src="/hangout-gh-logo.svg"
                      alt="Hangout GH Official Emblem"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xs uppercase font-mono font-bold tracking-widest text-neutral-400">
                    HANGOUT GH MEDIA GROUP
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-none">
                  HANGOUT GH <span className="text-[#FF5A1F]">STORE</span>
                </h1>

                <p className="text-lg sm:text-xl font-medium text-neutral-300 font-serif italic pt-1">
                  "{STORE_SETTINGS.tagline}"
                </p>
              </div>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
                Wear the emblem of next-generation African multimedia journalism and discover fine Ghanaian artisan adornments—from heavyweight 220 GSM combed cotton garments tailored in Accra to handcrafted Somanya Krobo beadwork and certified precious metals.
              </p>

              {/* Quick CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    if (onNavigateToJewelry) onNavigateToJewelry();
                    else setActiveCategory('jewelry-accessories');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-[#FF5A1F] hover:from-amber-500 hover:to-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg hover:shadow-orange-600/25"
                >
                  <Gem className="w-4 h-4 text-amber-300" />
                  <span>Explore Jewelry &amp; Accessories</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onSelectProduct(flagshipProduct.slug)}
                  className="px-5 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white font-bold text-xs border border-white/10 flex items-center gap-2 transition-colors"
                >
                  <span>Pre-Order Signature T-Shirt</span>
                </button>

                <button
                  onClick={onOpenCart}
                  className="p-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white font-bold text-xs border border-white/10 transition-colors"
                  title="View Cart"
                >
                  <ShoppingBag className="w-4 h-4 text-orange-400" />
                </button>
              </div>
            </div>

            {/* Right Column: Hero Visual Card */}
            <div className="relative w-full max-w-md mx-auto lg:max-w-none lg:w-96 shrink-0">
              <div className="relative p-6 rounded-3xl bg-[#121316] border border-white/10 shadow-2xl space-y-4 overflow-hidden">
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#0D0E11] p-3 flex items-center justify-center relative">
                  <img
                    src={flagshipProduct.images.front}
                    alt={flagshipProduct.name}
                    className="w-full h-full object-contain filter drop-shadow-2xl"
                  />
                  <div className="absolute top-3 left-3 bg-[#FF5A1F] text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    FLAGSHIP PRE-ORDER
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-base text-white">
                    {flagshipProduct.name}
                  </h3>
                  <div className="flex items-baseline justify-between mt-1">
                    <div className="flex items-baseline gap-2 font-mono">
                      <span className="text-xl font-black text-[#FF5A1F]">
                        {formatPriceWithCurrency(flagshipProduct.priceGhs, userCurrency).display}
                      </span>
                      {flagshipProduct.compareAtPriceGhs && (
                        <span className="text-xs line-through text-neutral-500">
                          {formatPriceWithCurrency(flagshipProduct.compareAtPriceGhs, userCurrency).display}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono uppercase bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                      Pre-Order
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectProduct(flagshipProduct.slug)}
                  className="w-full py-2.5 rounded-xl bg-white text-neutral-950 hover:bg-neutral-200 font-bold text-xs transition-colors text-center block"
                >
                  Reserve Your Size (S – 2XL)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEDICATED JEWELRY & ACCESSORIES DEPARTMENT SPOTLIGHT BANNER */}
      <section className="bg-gradient-to-r from-amber-950/40 via-neutral-900 to-amber-950/30 border-b border-amber-500/20 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono font-bold text-amber-300">
              <Gem className="w-3 h-3 text-amber-400" />
              <span>NEW PRODUCT DEPARTMENT</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-white">
              Hangout GH Jewelry &amp; Accessories
            </h2>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Discover authentic Krobo glass bead necklaces, Ashanti lost-wax cast pendants, certified 925 sterling silver and 18K gold vermeil heirlooms, and bespoke hand-engraved nameplates.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                if (onNavigateToJewelry) onNavigateToJewelry();
                else setActiveCategory('jewelry-accessories');
              }}
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-md"
            >
              <span>Visit Jewelry Landing Page</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. STORE CATEGORY SELECTOR & PRODUCT GRID */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-white/10 gap-4">
          <div>
            <h2 className="text-2xl font-black font-display text-white tracking-tight">
              Official Collections
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Select a category to filter merchandise and jewelry.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 bg-neutral-900/80 p-1.5 rounded-xl border border-white/10 text-xs font-bold overflow-x-auto scrollbar-none">
            <button
              onClick={() => {
                setActiveCategory('all');
                setActiveJewelrySubcategory('all');
              }}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                activeCategory === 'all' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              All Products ({products.length})
            </button>

            <button
              onClick={() => {
                setActiveCategory('jewelry-accessories');
                setActiveJewelrySubcategory('all');
              }}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeCategory === 'jewelry-accessories' 
                  ? 'bg-amber-500 text-neutral-950 font-black shadow-sm' 
                  : 'text-amber-300 hover:text-white'
              }`}
            >
              <Gem className="w-3.5 h-3.5" />
              <span>Jewelry &amp; Accessories ({jewelryCount})</span>
            </button>

            <button
              onClick={() => setActiveCategory('apparel')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                activeCategory === 'apparel' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Apparel
            </button>

            <button
              onClick={() => setActiveCategory('headwear')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                activeCategory === 'headwear' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Headwear
            </button>

            <button
              onClick={() => setActiveCategory('accessories')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                activeCategory === 'accessories' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Bags &amp; Merch
            </button>
          </div>
        </div>

        {/* Subcategory Pills when Jewelry is Active */}
        {activeCategory === 'jewelry-accessories' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/5 scrollbar-none text-xs">
            <span className="text-neutral-500 font-mono text-[11px] uppercase mr-1">Collections:</span>
            <button
              onClick={() => setActiveJewelrySubcategory('all')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                activeJewelrySubcategory === 'all'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              All Jewelry ({jewelryCount})
            </button>
            {dynamicSubcategories.map(sub => (
              <button
                key={sub.slug}
                onClick={() => setActiveJewelrySubcategory(sub.slug)}
                className={`px-3 py-1 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  activeJewelrySubcategory === sub.slug
                    ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </main>
    </div>
  );
};
