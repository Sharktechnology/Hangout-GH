import React, { useState, useEffect } from 'react';
import { StoreProduct, CartItem, ProductVariant } from '../../types/store';
import { MerchMockupViewer } from '../store/MerchMockupViewer';
import { SizeGuideModal } from '../store/SizeGuideModal';
import { ADINKRA_SYMBOLS, STORE_SETTINGS } from '../../data/storeData';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Check, 
  Ruler, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Clock, 
  Sparkles, 
  Share2, 
  Phone,
  Info,
  Gem,
  Award,
  Layers,
  HeartHandshake,
  CheckCircle2,
  Package,
  ZoomIn,
  Globe
} from 'lucide-react';
import { detectUserCurrency, formatPriceWithCurrency, SUPPORTED_CURRENCIES } from '../../services/currencyService';

interface ProductSingleViewProps {
  product: StoreProduct;
  allProducts: StoreProduct[];
  onBackToStore: () => void;
  onSelectProduct: (slug: string) => void;
  onAddToCart: (item: Omit<CartItem, 'id'>) => void;
}

export const ProductSingleView: React.FC<ProductSingleViewProps> = ({
  product,
  allProducts,
  onBackToStore,
  onSelectProduct,
  onAddToCart
}) => {
  const isJewelry = product.category === 'jewelry-accessories';
  const isPreciousVerified = product.preciousMetalVerification?.isVerifiedPrecious;

  // Selected variant
  const [selectedSize, setSelectedSize] = useState<string>(
    product.variants[0]?.size || (isJewelry ? 'Standard' : 'L')
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.variants[0]?.color || 'Standard'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [sizeModalOpen, setSizeModalOpen] = useState<boolean>(false);
  const [addedNotice, setAddedNotice] = useState<boolean>(false);

  // Active image in gallery
  const availableImages = [
    { key: 'front', url: product.images.front, label: 'Main View' },
    ...(product.images.macroDetail ? [{ key: 'macro', url: product.images.macroDetail, label: 'Macro Detail' }] : []),
    ...(product.images.studio ? [{ key: 'studio', url: product.images.studio, label: 'Studio Cut' }] : []),
    ...(product.images.lifestyle ? [{ key: 'lifestyle', url: product.images.lifestyle, label: 'Lifestyle' }] : []),
    ...(product.images.packaging ? [{ key: 'packaging', url: product.images.packaging, label: 'Luxury Box' }] : []),
    ...(product.images.back ? [{ key: 'back', url: product.images.back, label: 'Reverse Angle' }] : [])
  ];
  const [activeImage, setActiveImage] = useState<string>(product.images.front);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  // Personalization state (for customized jewelry)
  const [personalizationText, setPersonalizationText] = useState<string>('');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('Gye Nyame');

  // Currency
  const [userCurrency, setUserCurrency] = useState<string>(detectUserCurrency());

  useEffect(() => {
    setActiveImage(product.images.front);
    if (product.variants.length > 0) {
      setSelectedSize(product.variants[0].size);
      setSelectedColor(product.variants[0].color);
    }
  }, [product.slug]);

  // Tab state
  const [activeTab, setActiveTab] = useState<'specs' | 'artisan' | 'care' | 'shipping' | 'packaging'>('specs');

  // Price conversion
  const priceObj = formatPriceWithCurrency(product.priceGhs, userCurrency);
  const compareObj = product.compareAtPriceGhs ? formatPriceWithCurrency(product.compareAtPriceGhs, userCurrency) : null;

  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && (isJewelry ? p.category === 'jewelry-accessories' : p.category !== 'jewelry-accessories'))
    .slice(0, 3);

  const handleAddToCart = () => {
    onAddToCart({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      productImage: product.images.front,
      size: selectedSize,
      color: selectedColor,
      priceGhs: product.priceGhs,
      quantity,
      isPreOrder: product.isPreOrder,
      estimatedDelivery: product.estimatedDelivery,
      personalizationText: product.customizationAvailable ? personalizationText : undefined,
      personalizationSymbol: product.customizationAvailable ? selectedSymbol : undefined,
      isVerifiedPrecious: isPreciousVerified
    });

    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 3500);
  };

  const shareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `${product.name} — Hangout GH Official Store`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  // Structured Data (JSON-LD Schema.org Product)
  const jsonLdProduct = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: [product.images.front, product.images.studio || product.images.front],
    description: product.description,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: 'Hangout GH'
    },
    category: isJewelry ? 'Jewelry & Accessories' : 'Apparel & Merchandise',
    material: product.jewelrySpecs?.material || product.fabricSpecs?.material || 'Handcrafted',
    offers: {
      '@type': 'Offer',
      url: `https://hangoutgh.com/store/product/${product.slug}`,
      priceCurrency: 'GHS',
      price: product.priceGhs,
      availability: product.variants.some(v => v.inStock) 
        ? 'https://schema.org/InStock' 
        : 'https://schema.org/PreOrder',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Hangout GH Media Group'
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white selection:bg-[#FF5A1F] selection:text-white pb-24 animate-fadeIn">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdProduct) }}
      />

      {/* Breadcrumb & Navigation Bar */}
      <div className="border-b border-white/10 bg-neutral-950/80 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <button
            onClick={onBackToStore}
            className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {isJewelry ? 'Back to Jewelry & Accessories' : 'Back to Hangout GH Store'}
            </span>
          </button>

          <div className="flex items-center gap-3">
            {/* Currency indicator */}
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
              <Globe className="w-3.5 h-3.5 text-orange-400" />
              <span>{userCurrency}</span>
            </span>

            <button
              onClick={shareProduct}
              className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              title="Share this product"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/233243788601?text=Hello%20Hangout%20GH,%20I'm%20inquiring%20about%20the%20${encodeURIComponent(product.name)}%20(${product.sku})`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-900 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Concierge Desk</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-16">
        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          
          {/* Left Column: Image Gallery with Interactive Zoom (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {isJewelry ? (
              <div className="space-y-4">
                {/* Main Hero Viewer with Zoom on click/hover */}
                <div 
                  className="relative aspect-square w-full rounded-3xl overflow-hidden bg-neutral-900 border border-white/10 group cursor-crosshair shadow-2xl"
                  onClick={() => setIsZoomed(!isZoomed)}
                >
                  <img
                    src={activeImage}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      isZoomed ? 'scale-150' : 'group-hover:scale-105'
                    }`}
                  />

                  {/* Gradient bottom overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Zoom indicator helper */}
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/80 text-xs flex items-center gap-1.5 pointer-events-none">
                    <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[10px] font-mono">{isZoomed ? 'Click to reset' : 'Click to zoom'}</span>
                  </div>

                  {/* Precious hallmark badge on viewer */}
                  {isPreciousVerified && (
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-950/90 border border-amber-400/50 backdrop-blur-md text-amber-300 text-xs font-mono font-bold shadow-xl">
                      <Gem className="w-4 h-4 text-amber-400" />
                      <span>{product.preciousMetalVerification?.metalPurity || 'Assay Verified Precious Metal'}</span>
                    </div>
                  )}
                </div>

                {/* Thumbnails row */}
                {availableImages.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                    {availableImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveImage(img.url);
                          setIsZoomed(false);
                        }}
                        className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                          activeImage === img.url
                            ? 'border-[#FF5A1F] ring-2 ring-[#FF5A1F]/30 scale-105'
                            : 'border-white/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={img.label}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 inset-x-1 text-[8px] font-mono text-center bg-black/70 text-white rounded truncate px-1">
                          {img.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div>
                <MerchMockupViewer 
                  product={product} 
                  selectedSize={selectedSize}
                />
                <p className="text-[11px] text-neutral-400 font-mono text-center mt-3">
                  * Interactive digital mockup reflects official logo proportions and left chest placement.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Buying Controls & Specifications (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                {product.badge && (
                  <span className={`px-2.5 py-0.5 rounded-full text-white text-[10px] font-mono font-black uppercase tracking-wider ${
                    isPreciousVerified ? 'bg-gradient-to-r from-amber-600 to-yellow-600' : 'bg-[#FF5A1F]'
                  }`}>
                    {product.badge}
                  </span>
                )}
                {product.subcategory && (
                  <span className="text-[11px] font-mono text-orange-400 uppercase tracking-widest font-bold">
                    {product.subcategory.replace('-', ' ')}
                  </span>
                )}
                <span className="text-white/20">·</span>
                <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
                  SKU: {product.sku}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display text-white tracking-tight leading-tight">
                {product.name}
              </h1>

              <p className="text-xs sm:text-sm text-neutral-300 font-medium">
                {product.subtitle}
              </p>
            </div>

            {/* Pricing Box with Currency Conversion */}
            <div className="p-4 rounded-2xl bg-neutral-900/60 border border-white/5 space-y-2">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-black text-white font-mono">
                  {priceObj.display}
                </span>
                {userCurrency !== 'GHS' && (
                  <span className="text-xs text-neutral-400 font-mono">
                    ({priceObj.originalGhs})
                  </span>
                )}
                {compareObj && (
                  <span className="text-sm line-through text-neutral-500 font-mono">
                    {compareObj.display}
                  </span>
                )}
                <span className="text-xs font-bold text-emerald-400 font-mono ml-auto">
                  {product.isMadeToOrder ? 'Handcrafted to Order' : 'Immediate Dispatch'}
                </span>
              </div>

              {product.estimatedDelivery && (
                <div className="flex items-center gap-1.5 text-xs text-orange-400 font-medium pt-1">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{product.estimatedDelivery}</span>
                </div>
              )}
            </div>

            {/* Verified Precious Metal Authentication Box */}
            {isPreciousVerified && product.preciousMetalVerification && (
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider font-mono">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Verified Precious Metal Certification</span>
                </div>
                <div className="text-xs text-neutral-300 space-y-1">
                  <div><strong>Purity:</strong> {product.preciousMetalVerification.metalPurity}</div>
                  <div><strong>Hallmark Assay ID:</strong> <span className="font-mono text-amber-300">{product.preciousMetalVerification.hallmarkCertificateId}</span></div>
                  <div><strong>Assay Authority:</strong> {product.preciousMetalVerification.assayAuthority}</div>
                </div>
                <p className="text-[10px] text-neutral-400 pt-1 border-t border-amber-500/20 italic">
                  * Guaranteed authentic precious materials. Serialized certificate of provenance included in presentation box.
                </p>
              </div>
            )}

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Personalization Section (for custom engraved jewelry) */}
            {product.customizationAvailable && (
              <div className="p-4 rounded-2xl bg-neutral-900 border border-orange-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Custom Engraving Configuration</span>
                  </span>
                  <span className="text-[10px] text-neutral-400 font-mono">Max 15 Characters</span>
                </div>

                <div>
                  <label className="text-[11px] text-neutral-300 block mb-1">
                    Name or Soul-Name to Hand-Chisel:
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    value={personalizationText}
                    onChange={(e) => setPersonalizationText(e.target.value)}
                    placeholder={product.customizationPlaceholder || 'e.g. Akosua'}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-neutral-300 block mb-1">
                    Companion Adinkra Talisman:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {ADINKRA_SYMBOLS.slice(0, 6).map(sym => (
                      <button
                        key={sym.name}
                        type="button"
                        onClick={() => setSelectedSymbol(sym.name)}
                        className={`p-2 rounded-xl text-left border text-[11px] transition-all flex items-center gap-2 ${
                          selectedSymbol === sym.name
                            ? 'bg-amber-950/80 border-amber-400 text-amber-200'
                            : 'bg-neutral-800 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <span className="text-base text-amber-400">{sym.glyph}</span>
                        <span className="font-bold truncate">{sym.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {personalizationText.trim() && (
                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 text-center font-mono text-xs text-amber-300">
                    Preview: <strong>{personalizationText.toUpperCase()}</strong> · {selectedSymbol}
                  </div>
                )}
              </div>
            )}

            {/* Variant / Size / Length Selector */}
            {product.variants.length > 0 && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-200">
                    {isJewelry ? 'Select Size / Length / Finish:' : 'Select Size:'}{' '}
                    <strong className="text-[#FF5A1F]">{selectedSize}</strong>
                  </span>
                  
                  {product.sizeGuide && (
                    <button
                      onClick={() => setSizeModalOpen(true)}
                      className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1 underline underline-offset-4"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>{isJewelry ? 'Jewelry Sizing Guide' : 'Size Guide'}</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.variants.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => {
                        setSelectedSize(variant.size);
                        setSelectedColor(variant.color);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl font-bold font-mono text-xs transition-all border ${
                        selectedSize === variant.size
                          ? 'bg-[#FF5A1F] text-white border-[#FF5A1F] shadow-lg shadow-orange-500/20'
                          : 'bg-neutral-900 text-neutral-300 border-white/10 hover:border-white/20 hover:bg-neutral-800'
                      }`}
                    >
                      <span>{variant.size}</span>
                      {variant.color && variant.color !== 'Midnight Black' && (
                        <span className="block text-[10px] opacity-75 font-sans font-normal">
                          {variant.color}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 pt-1">
              <span className="text-xs font-bold text-neutral-200">Quantity:</span>
              <div className="flex items-center bg-neutral-900 rounded-xl border border-white/10 p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm font-bold hover:text-[#FF5A1F] transition-colors"
                >
                  -
                </button>
                <span className="px-3 font-mono font-bold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-sm font-bold hover:text-[#FF5A1F] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart / Pre-Order Action */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={product.status === 'coming-soon'}
                className={`w-full py-4 px-6 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all shadow-xl ${
                  product.status === 'coming-soon'
                    ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-[#FF5A1F] hover:bg-orange-600 text-white shadow-orange-500/25'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {product.isMadeToOrder 
                    ? `Handcraft to Order · ${formatPriceWithCurrency(product.priceGhs * quantity, userCurrency).display}`
                    : `Add to Shopping Bag · ${formatPriceWithCurrency(product.priceGhs * quantity, userCurrency).display}`}
                </span>
              </button>

              {addedNotice && (
                <div className="p-3.5 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 animate-fadeIn shadow-lg">
                  <Check className="w-4 h-4" />
                  <span>Added to your bag! Ready to checkout anytime.</span>
                </div>
              )}
            </div>

            {/* Trust highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] text-neutral-400">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-900/40 border border-white/5">
                <Package className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Luxury Magnetic Gift Box Included</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-neutral-900/40 border border-white/5">
                <Truck className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Worldwide Tracked Courier</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Specs, Artisan Provenance, Care, Shipping, Packaging */}
        <div className="pt-10 border-t border-white/10 space-y-6">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto text-xs font-bold scrollbar-none">
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
                activeTab === 'specs' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white bg-white/5'
              }`}
            >
              {isJewelry ? 'Jewelry Specifications & Materials' : 'Fabric & Craft Specifications'}
            </button>
            {isJewelry && product.artisanInfo && (
              <button
                onClick={() => setActiveTab('artisan')}
                className={`px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
                  activeTab === 'artisan' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white bg-white/5'
                }`}
              >
                Artisan Story &amp; Cultural Provenance
              </button>
            )}
            <button
              onClick={() => setActiveTab('care')}
              className={`px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
                activeTab === 'care' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white bg-white/5'
              }`}
            >
              Care Instructions
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
                activeTab === 'shipping' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white bg-white/5'
              }`}
            >
              Ghana &amp; International Shipping
            </button>
            {isJewelry && (
              <button
                onClick={() => setActiveTab('packaging')}
                className={`px-4 py-2 rounded-xl transition-colors whitespace-nowrap ${
                  activeTab === 'packaging' ? 'bg-[#FF5A1F] text-white shadow-sm' : 'text-neutral-400 hover:text-white bg-white/5'
                }`}
              >
                Luxury Keepsake Packaging
              </button>
            )}
          </div>

          {/* TAB 1: SPECS */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-neutral-900/50 border border-white/5 animate-fadeIn">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Composition &amp; Technical Attributes
                </h4>
                {isJewelry && product.jewelrySpecs ? (
                  <dl className="space-y-2.5 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Primary Material:</dt>
                      <dd className="font-bold text-white text-right">{product.jewelrySpecs.material}</dd>
                    </div>
                    {product.jewelrySpecs.baseMetal && (
                      <div className="flex justify-between py-1.5 border-b border-white/5">
                        <dt className="text-neutral-400">Base Metallurgy:</dt>
                        <dd className="font-bold text-white text-right">{product.jewelrySpecs.baseMetal}</dd>
                      </div>
                    )}
                    {product.jewelrySpecs.platingOrFinish && (
                      <div className="flex justify-between py-1.5 border-b border-white/5">
                        <dt className="text-neutral-400">Surface Finish:</dt>
                        <dd className="font-bold text-amber-300 text-right">{product.jewelrySpecs.platingOrFinish}</dd>
                      </div>
                    )}
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Dimensions:</dt>
                      <dd className="font-bold text-white text-right">{product.jewelrySpecs.dimensions}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Gross Weight:</dt>
                      <dd className="font-mono font-bold text-white text-right">{product.jewelrySpecs.weightGrams} grams</dd>
                    </div>
                    {product.jewelrySpecs.claspType && (
                      <div className="flex justify-between py-1.5 border-b border-white/5">
                        <dt className="text-neutral-400">Clasp / Closure:</dt>
                        <dd className="font-bold text-white text-right">{product.jewelrySpecs.claspType}</dd>
                      </div>
                    )}
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Artisan Origin:</dt>
                      <dd className="font-bold text-orange-400 text-right">{product.jewelrySpecs.origin}</dd>
                    </div>
                  </dl>
                ) : (
                  <dl className="space-y-2.5 text-xs">
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Fabric Composition:</dt>
                      <dd className="font-bold text-white text-right">{product.fabricSpecs?.material}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Fabric Weight:</dt>
                      <dd className="font-bold text-white text-right">{product.fabricSpecs?.weight}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <dt className="text-neutral-400">Cut &amp; Silhouette:</dt>
                      <dd className="font-bold text-white text-right">{product.fabricSpecs?.fit}</dd>
                    </div>
                  </dl>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Key Craftsmanship Highlights
                </h4>
                <ul className="space-y-2 text-xs text-neutral-300">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: ARTISAN STORY & PROVENANCE */}
          {activeTab === 'artisan' && product.artisanInfo && (
            <div className="p-6 rounded-2xl bg-neutral-900/50 border border-white/5 space-y-5 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xl">
                  ✦
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">{product.artisanInfo.artisanName}</h4>
                  <p className="text-xs text-orange-400 font-mono">{product.artisanInfo.craftWorkshop} · {product.artisanInfo.region}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-300">
                <div className="space-y-2 p-4 rounded-xl bg-neutral-950/60 border border-white/5">
                  <h5 className="font-bold text-white uppercase font-mono tracking-wider">Traditional Craft Method</h5>
                  <p className="leading-relaxed text-neutral-400">{product.artisanInfo.craftMethod}</p>
                </div>

                <div className="space-y-2 p-4 rounded-xl bg-neutral-950/60 border border-white/5">
                  <h5 className="font-bold text-white uppercase font-mono tracking-wider">Cultural Significance</h5>
                  <p className="leading-relaxed text-neutral-400">{product.artisanInfo.culturalStory}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CARE INSTRUCTIONS */}
          {activeTab === 'care' && (
            <div className="p-6 rounded-2xl bg-neutral-900/50 border border-white/5 space-y-4 animate-fadeIn">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Preserving Your Heirloom Piece
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-neutral-300">
                {product.careInstructions.map((instruction, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-neutral-950/60 border border-white/5 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-white/10 text-orange-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* TAB 4: SHIPPING & DELIVERY */}
          {activeTab === 'shipping' && (
            <div className="p-6 rounded-2xl bg-neutral-900/50 border border-white/5 space-y-5 animate-fadeIn">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Worldwide Fulfillment &amp; Transit Times
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-neutral-950/60 border border-white/5 space-y-2">
                  <span className="font-bold text-white flex items-center gap-2">
                    <Truck className="w-4 h-4 text-orange-400" />
                    <span>Ghana Domestic Delivery</span>
                  </span>
                  <p className="text-neutral-400 leading-relaxed">
                    • Greater Accra Express: 1–2 business days (GH₵ 25)<br />
                    • Inter-Regional Parcel: 2–4 business days (GH₵ 40)<br />
                    • Free Self-Pickup at Accra Media Hub distribution desk
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950/60 border border-white/5 space-y-2">
                  <span className="font-bold text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-amber-400" />
                    <span>International Priority Couriers</span>
                  </span>
                  <p className="text-neutral-400 leading-relaxed">
                    • UK &amp; Europe: 3–5 business days via DHL Express<br />
                    • North America (USA &amp; Canada): 3–5 business days via DHL / FedEx<br />
                    • Pan-Africa, Asia, Middle East &amp; Oceania: 4–7 business days<br />
                    • Full door-to-door tracking and transit insurance included.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PACKAGING */}
          {activeTab === 'packaging' && (
            <div className="p-6 rounded-2xl bg-neutral-900/50 border border-white/5 space-y-4 animate-fadeIn">
              <div className="flex items-center gap-3">
                <Package className="w-6 h-6 text-amber-400" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Signature Luxury Keepsake Presentation
                </h4>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed max-w-2xl">
                {STORE_SETTINGS.luxuryPackagingDescription}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-neutral-950 border border-white/5">
                  <strong className="text-white block">Magnetic Matte Box:</strong>
                  <span className="text-neutral-400">Rigid luxury box with gold-foil Hangout GH seal.</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-950 border border-white/5">
                  <strong className="text-white block">Organic Linen Travel Pouch:</strong>
                  <span className="text-neutral-400">Protects delicate beads and precious metals on journeys.</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-950 border border-white/5">
                  <strong className="text-white block">Certificate of Provenance:</strong>
                  <span className="text-neutral-400">Numbered proof of authenticity &amp; artisan origin.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-display text-white">
                {isJewelry ? 'Complementary Heirloom Pieces' : 'Related Official Merchandise'}
              </h3>
              <button
                onClick={onBackToStore}
                className="text-xs font-mono text-orange-400 hover:text-white"
              >
                View Catalog →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map(p => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p.slug)}
                  className="group p-4 rounded-2xl bg-neutral-900/60 border border-white/10 hover:border-orange-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-3"
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-neutral-950">
                    <img
                      src={p.images.front}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-orange-400 font-bold block">
                      {p.subcategory?.replace('-', ' ') || p.category}
                    </span>
                    <h4 className="font-bold text-sm text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                      {p.name}
                    </h4>
                    <span className="text-xs font-mono font-bold text-neutral-300 block mt-1">
                      {formatPriceWithCurrency(p.priceGhs, userCurrency).display}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sizing Modal */}
      {sizeModalOpen && (
        <SizeGuideModal
          isOpen={sizeModalOpen}
          product={product}
          productName={product.name}
          onClose={() => setSizeModalOpen(false)}
        />
      )}
    </div>
  );
};
