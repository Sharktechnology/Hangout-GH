import React, { useState, useMemo, useEffect } from 'react';
import { StoreProduct, StoreSubcategoryOption, StoreJewelryTypeOption } from '../../types/store';
import { ProductCard } from '../store/ProductCard';
import { JEWELRY_SUBCATEGORIES, ADINKRA_SYMBOLS, STORE_SETTINGS } from '../../data/storeData';
import { fetchStoreSubcategories, fetchStoreJewelryTypes } from '../../services/storeAttributesService';
import { 
  Sparkles, 
  ShieldCheck, 
  Gem, 
  Truck, 
  Clock, 
  Filter, 
  ArrowRight, 
  ShoppingBag, 
  CheckCircle2, 
  Globe, 
  SlidersHorizontal, 
  RotateCcw, 
  HelpCircle,
  Award,
  HeartHandshake
} from 'lucide-react';
import { SUPPORTED_CURRENCIES, detectUserCurrency, setUserCurrency, formatPriceWithCurrency } from '../../services/currencyService';

interface JewelryLandingViewProps {
  products: StoreProduct[];
  onSelectProduct: (slug: string) => void;
  onOpenCart: () => void;
  onBackToMainStore: () => void;
}

export const JewelryLandingView: React.FC<JewelryLandingViewProps> = ({
  products,
  onSelectProduct,
  onOpenCart,
  onBackToMainStore
}) => {
  // Filter state
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedJewelryType, setSelectedJewelryType] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [onlyVerifiedPrecious, setOnlyVerifiedPrecious] = useState<boolean>(false);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentCurrency, setCurrentCurrency] = useState<string>(detectUserCurrency());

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

  const [dynamicJewelryTypes, setDynamicJewelryTypes] = useState<StoreJewelryTypeOption[]>([
    { id: 'jtype-necklace', slug: 'necklace', name: 'Necklace', active: true, createdAt: '', updatedAt: '' },
    { id: 'jtype-bracelet', slug: 'bracelet', name: 'Bracelet', active: true, createdAt: '', updatedAt: '' },
    { id: 'jtype-earrings', slug: 'earrings', name: 'Earrings', active: true, createdAt: '', updatedAt: '' },
    { id: 'jtype-ring', slug: 'ring', name: 'Ring', active: true, createdAt: '', updatedAt: '' },
    { id: 'jtype-anklet', slug: 'anklet', name: 'Anklet', active: true, createdAt: '', updatedAt: '' },
    { id: 'jtype-set', slug: 'set', name: 'Suite / Set', active: true, createdAt: '', updatedAt: '' },
    { id: 'jtype-pendant', slug: 'pendant', name: 'Pendant', active: true, createdAt: '', updatedAt: '' }
  ]);

  useEffect(() => {
    const refreshAttributes = () => {
      fetchStoreSubcategories()
        .then(items => setDynamicSubcategories(items.filter(s => s.active)))
        .catch(() => {});
      fetchStoreJewelryTypes()
        .then(items => setDynamicJewelryTypes(items.filter(t => t.active)))
        .catch(() => {});
    };
    refreshAttributes();
    window.addEventListener('hangout_store_attributes_updated', refreshAttributes);
    return () => window.removeEventListener('hangout_store_attributes_updated', refreshAttributes);
  }, []);

  // Jewelry products only
  const jewelryProducts = useMemo(() => {
    return products.filter(p => p.category === 'jewelry-accessories');
  }, [products]);

  // Handle currency change
  const handleCurrencyChange = (newCode: string) => {
    setCurrentCurrency(newCode);
    setUserCurrency(newCode);
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return jewelryProducts.filter(item => {
      // Subcategory
      if (selectedSubcategory !== 'all' && item.subcategory !== selectedSubcategory) {
        return false;
      }
      // Jewelry Type
      if (selectedJewelryType !== 'all' && item.jewelryType !== selectedJewelryType) {
        return false;
      }
      // Material
      if (selectedMaterial !== 'all') {
        const mat = item.jewelrySpecs?.material?.toLowerCase() || '';
        if (!mat.includes(selectedMaterial.toLowerCase())) return false;
      }
      // Occasion
      if (selectedOccasion !== 'all') {
        if (!item.occasions || !item.occasions.includes(selectedOccasion)) return false;
      }
      // Verified precious metals filter
      if (onlyVerifiedPrecious && !item.preciousMetalVerification?.isVerifiedPrecious) {
        return false;
      }
      // In-stock
      if (onlyInStock) {
        const hasStock = item.variants.some(v => v.inStock && v.stockQuantity > 0);
        if (!hasStock) return false;
      }
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesMat = item.jewelrySpecs?.material.toLowerCase().includes(q);
        const matchesArtisan = item.artisanInfo?.artisanName.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesMat && !matchesArtisan) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceGhs - b.priceGhs;
      if (sortBy === 'price-desc') return b.priceGhs - a.priceGhs;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [
    jewelryProducts,
    selectedSubcategory,
    selectedJewelryType,
    selectedMaterial,
    selectedOccasion,
    onlyVerifiedPrecious,
    onlyInStock,
    sortBy,
    searchQuery
  ]);

  const resetFilters = () => {
    setSelectedSubcategory('all');
    setSelectedJewelryType('all');
    setSelectedMaterial('all');
    setSelectedOccasion('all');
    setOnlyVerifiedPrecious(false);
    setOnlyInStock(false);
    setSearchQuery('');
  };

  const hasActiveFilters = 
    selectedSubcategory !== 'all' || 
    selectedJewelryType !== 'all' || 
    selectedMaterial !== 'all' || 
    selectedOccasion !== 'all' || 
    onlyVerifiedPrecious || 
    onlyInStock || 
    searchQuery !== '';

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white selection:bg-[#FF5A1F] selection:text-white pb-28">
      {/* 1. CINEMATIC JEWELRY MASTHEAD */}
      <section className="relative overflow-hidden border-b border-white/10 pt-10 pb-16 md:pt-16 md:pb-24">
        {/* Ambient atmospheric backdrop */}
        <div className="absolute inset-0 bg-radial from-amber-950/20 via-neutral-950/80 to-[#0A0B0E] pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-amber-600/10 via-[#FF5A1F]/15 to-yellow-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top breadcrumb & department switch */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              onClick={onBackToMainStore}
              className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-orange-400" />
              <span>← Back to All Store Departments</span>
            </button>

            {/* Currency Switcher */}
            <div className="flex items-center gap-2 bg-neutral-900/80 border border-white/10 rounded-full px-3 py-1 text-xs">
              <Globe className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-neutral-400 font-mono">Currency:</span>
              <div className="flex items-center gap-1">
                {Object.values(SUPPORTED_CURRENCIES).map(curr => (
                  <button
                    key={curr.code}
                    onClick={() => handleCurrencyChange(curr.code)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold font-mono transition-colors ${
                      currentCurrency === curr.code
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
            {/* Left Column: Brand & Department Manifesto */}
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                <Gem className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span className="font-bold tracking-wider uppercase">AFRICAN HERITAGE &amp; FINE ADORNMENT</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-none">
                  JEWELRY &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-[#FF5A1F]">ACCESSORIES</span>
                </h1>
                <p className="text-base sm:text-lg text-neutral-300 font-serif italic pt-1">
                  "Centuries of indigenous artistry. Reimagined for contemporary elegance."
                </p>
              </div>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
                Explore handcrafted Krobo recycled kiln glass necklaces from the Eastern Region, authentic Ashanti lost-wax brass talismans, certified 925 sterling silver and 18K gold vermeil heirlooms, and bespoke engraved pieces crafted by vetted Ghanaian master jewelers.
              </p>

              {/* Guarantees row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1">
                  <span className="text-amber-400 font-bold block flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Assaying</span>
                  </span>
                  <span className="text-neutral-400 text-[11px] block leading-tight">
                    Strictly authentic 925 silver &amp; 18K vermeil
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1">
                  <span className="text-orange-400 font-bold block flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>Master Artisans</span>
                  </span>
                  <span className="text-neutral-400 text-[11px] block leading-tight">
                    Somanya &amp; Kumasi guild craft
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1 col-span-2 sm:col-span-1">
                  <span className="text-emerald-400 font-bold block flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" />
                    <span>Global Express</span>
                  </span>
                  <span className="text-neutral-400 text-[11px] block leading-tight">
                    Insured DHL courier worldwide
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  onClick={() => setSelectedSubcategory('african-heritage')}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-[#FF5A1F] hover:from-amber-500 hover:to-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg hover:shadow-orange-600/20"
                >
                  <span>Explore African Heritage ({jewelryProducts.filter(p => p.subcategory === 'african-heritage').length})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenCart}
                  className="px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white font-bold text-xs border border-white/10 flex items-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 text-orange-400" />
                  <span>Shopping Bag</span>
                </button>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="relative w-full max-w-lg mx-auto lg:max-w-none lg:w-96 shrink-0">
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl bg-neutral-900">
                <img
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80"
                  alt="Hangout GH African Heritage Jewelry Masterpiece"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold block">
                    FEATURED MASTERPIECE
                  </span>
                  <h3 className="text-lg font-bold text-white leading-tight">
                    Somanya Royal Krobo Recycled Glass Bead Necklace
                  </h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-base font-bold font-mono text-white">
                      {formatPriceWithCurrency(165, currentCurrency).display}
                    </span>
                    <button
                      onClick={() => onSelectProduct('krobo-heritage-recycled-glass-bead-necklace')}
                      className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white text-white hover:text-black text-xs font-bold transition-colors backdrop-blur-md"
                    >
                      View Piece
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 5 SUBCOLLECTIONS SHOWCASE (FEATURED COLLECTIONS) */}
      <section className="py-12 border-b border-white/10 bg-neutral-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-bold block mb-1">
                CURATED SUB-DEPARTMENTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
                Featured Collections
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
              Filter directly into any dedicated collection to discover specialized artisan techniques, certified precious metals, and custom keepsakes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {dynamicSubcategories.map(col => {
              const isSelected = selectedSubcategory === col.slug;
              const count = jewelryProducts.filter(p => p.subcategory === col.slug).length;

              return (
                <div
                  key={col.slug}
                  onClick={() => setSelectedSubcategory(isSelected ? 'all' : col.slug)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#FF5A1F] ring-2 ring-[#FF5A1F]/30 bg-neutral-800'
                      : 'border-white/10 hover:border-amber-400/40 bg-neutral-900/60'
                  }`}
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-neutral-900">
                    <img
                      src={col.coverImage || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80'}
                      alt={col.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    
                    <div className="absolute top-2.5 right-2.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-amber-300 border border-white/10">
                      {count} Pieces
                    </div>
                  </div>

                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                        {col.name}
                      </h3>
                      <p className="text-[11px] text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                        {col.description || col.tagline}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-[11px] font-mono">
                      <span className={isSelected ? 'text-[#FF5A1F] font-bold' : 'text-neutral-500 group-hover:text-neutral-300'}>
                        {isSelected ? '✓ Filter Active' : 'Explore Category →'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SEARCH, FILTERS & PRODUCT CATALOG */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Main Filter & Sort Controls Bar */}
          <div className="p-5 rounded-2xl bg-neutral-900/80 border border-white/10 space-y-5">
            {/* Row 1: Search & Subcategory tabs */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Subcategory interactive buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                <button
                  onClick={() => setSelectedSubcategory('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    selectedSubcategory === 'all'
                      ? 'bg-[#FF5A1F] text-white shadow-md'
                      : 'bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700'
                  }`}
                >
                  All Jewelry ({jewelryProducts.length})
                </button>
                {dynamicSubcategories.map(sub => (
                  <button
                    key={sub.slug}
                    onClick={() => setSelectedSubcategory(sub.slug)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      selectedSubcategory === sub.slug
                        ? 'bg-[#FF5A1F] text-white shadow-md'
                        : 'bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700'
                    }`}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[240px]">
                <input
                  type="text"
                  placeholder="Search pieces, materials, symbols..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-800 border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Row 2: Secondary Filters (Jewelry Type, Verified Toggle, In-Stock, Sort) */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs">
              {/* Jewelry Type Switcher */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
                <span className="text-neutral-500 font-mono text-[11px] uppercase mr-1">Type:</span>
                {[
                  { id: 'all', label: 'All Types' },
                  ...dynamicJewelryTypes.map(jt => ({ id: jt.slug, label: jt.name }))
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedJewelryType(t.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedJewelryType === t.id
                        ? 'bg-white/15 text-white font-bold border border-white/20'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Toggles & Sort Options */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Verified Precious Metal Only Switch */}
                <button
                  onClick={() => setOnlyVerifiedPrecious(!onlyVerifiedPrecious)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    onlyVerifiedPrecious
                      ? 'bg-amber-950/80 border-amber-500/50 text-amber-300 shadow-sm'
                      : 'bg-neutral-800/80 border-white/10 text-neutral-400 hover:text-white'
                  }`}
                  title="Filter to certified 925 sterling silver & 18K gold vermeil pieces only"
                >
                  <Gem className="w-3.5 h-3.5 text-amber-400" />
                  <span>Verified Precious Metals</span>
                </button>

                {/* In Stock Only */}
                <button
                  onClick={() => setOnlyInStock(!onlyInStock)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    onlyInStock
                      ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                      : 'bg-neutral-800/80 border-white/10 text-neutral-400 hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ready to Ship</span>
                </button>

                {/* Sort selector */}
                <div className="flex items-center gap-1 bg-neutral-800 border border-white/10 rounded-xl px-2.5 py-1.5">
                  <SlidersHorizontal className="w-3 h-3 text-neutral-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="featured" className="bg-neutral-900">Featured First</option>
                    <option value="price-asc" className="bg-neutral-900">Price: Low to High</option>
                    <option value="price-desc" className="bg-neutral-900">Price: High to Low</option>
                    <option value="name" className="bg-neutral-900">Alphabetical (A–Z)</option>
                  </select>
                </div>

                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-neutral-400 hover:text-white underline text-[11px] font-mono ml-1"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Active Filter Summary Kicker (Zero-Pill Discipline) */}
          <div className="flex items-center justify-between text-xs text-neutral-400 px-1">
            <div className="flex items-center gap-2">
              <span>Showing <strong className="text-white">{filteredProducts.length}</strong> of {jewelryProducts.length} jewelry pieces</span>
              {selectedSubcategory !== 'all' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-orange-400 font-mono uppercase">{selectedSubcategory.replace('-', ' ')}</span>
                </>
              )}
              {selectedJewelryType !== 'all' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-neutral-300">{selectedJewelryType}</span>
                </>
              )}
              {onlyVerifiedPrecious && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400">Assay Verified Only</span>
                </>
              )}
            </div>

            <span className="font-mono text-[11px] text-neutral-500">
              Prices displayed in {currentCurrency} ({SUPPORTED_CURRENCIES[currentCurrency]?.name})
            </span>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-2xl bg-neutral-900/40 border border-white/5 space-y-4">
              <Gem className="w-12 h-12 text-neutral-600 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">No jewelry pieces match your active filter criteria</h3>
                <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                  Try clearing your search query or loosening your material and category filters.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-[#FF5A1F] text-white text-xs font-bold shadow-md hover:bg-orange-600 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. ADINKRA CULTURAL SYMBOLISM KEY */}
      <section className="py-16 border-t border-b border-white/10 bg-neutral-950/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
              ANCESTRAL ICONOGRAPHY
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
              The Adinkra Visual Lexicon
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Every motif carved into our jewelry conveys philosophical wisdom developed by the Akan civilization. When you wear or gift these pieces, you carry ancestral intention.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ADINKRA_SYMBOLS.map(sym => (
              <div
                key={sym.name}
                className="p-4 rounded-xl bg-neutral-900/80 border border-white/5 space-y-2 hover:border-amber-400/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl font-display">
                  {sym.glyph}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">{sym.name}</h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                    {sym.meaning}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CULTURAL ARTISAN SPOTLIGHT & PROVENANCE */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-mono text-orange-400">
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>ETHICAL COMMERCE &amp; ARTISAN EMPOWERMENT</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black font-display text-white leading-tight">
                Honoring the Hands of Krobo Odumase &amp; Kurofirom
              </h2>

              <p className="text-sm text-neutral-300 leading-relaxed">
                Rather than mass-producing plastic imitations overseas, Hangout GH works directly with heritage beadmaker collectives in Somanya and master lost-wax foundrymen in Ashanti Region.
              </p>

              <div className="space-y-4 text-xs text-neutral-400">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">1</div>
                  <div>
                    <strong className="text-white block font-sans">Zero Waste &amp; Recycled Materials:</strong>
                    Recycled glass beverage bottles and discarded metals are salvaged from Ghanaian cities, ground to dust, and transformed into high jewelry.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">2</div>
                  <div>
                    <strong className="text-white block font-sans">Living Fair-Trade Wages:</strong>
                    Artisans receive above-market compensation directly, funding apprenticeship programs that keep indigenous smelting and glassmaking alive for new generations.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">3</div>
                  <div>
                    <strong className="text-white block font-sans">Certified Metallurgical Integrity:</strong>
                    All gold vermeil and sterling silver is laboratory assayed in Accra and accompanied by serialized proof of purity.
                  </div>
                </div>
              </div>
            </div>

            {/* Visual artisan grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-neutral-900">
                  <img
                    src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80"
                    alt="Artisan kiln bead making"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono text-orange-400 uppercase font-bold">Somanya Beadworks</span>
                  <p className="text-xs text-neutral-300">Gladys Tetteh kiln firing powdered glass rondelles in Odumase.</p>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-neutral-900">
                  <img
                    src="https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=600&q=80"
                    alt="Hammered brass jewelry workshop"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 rounded-xl bg-neutral-900/60 border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">Kurofirom Foundry</span>
                  <p className="text-xs text-neutral-300">Kwabena Boakye casting lost-wax beeswax molds into red brass.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SIGNATURE PACKAGING & AUTHENTICITY ASSURANCE */}
      <section className="py-14 border-t border-white/10 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900/60 border border-amber-500/20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block">
                UNBOXING EXCELLENCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                Signature Magnetic Box &amp; Provenance Certificate Included
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {STORE_SETTINGS.luxuryPackagingDescription} Perfect for celebratory gifting or lifetime personal preservation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => setSelectedSubcategory('jewelry-gifts')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                Shop Ready-to-Gift Sets
              </button>
              <button
                onClick={onBackToMainStore}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white font-bold text-xs transition-colors"
              >
                Return to Store Hub
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
