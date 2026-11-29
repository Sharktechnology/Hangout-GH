// Dynamic database-backed subcategory & jewelry type identifiers (slugs)
export type JewelrySubcategory = string;

export type JewelryType = string;

export interface StoreSubcategoryOption {
  id: string;
  slug: string;
  name: string;
  tagline?: string;
  description?: string;
  coverImage?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoreJewelryTypeOption {
  id: string;
  slug: string;
  name: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  size: string; // Supports 'S', 'M', 'L', 'XL', '16"', '18"', '20"', '24"', 'Ring Size 6', 'Small 6.5"', etc.
  color: string;
  inStock: boolean;
  stockQuantity: number;
  skuModifier?: string;
  priceDeltaGhs?: number;
}

export interface ArtisanDetails {
  artisanName: string;
  craftWorkshop: string;
  region: string; // e.g. "Krobo Odumase, Eastern Region" or "Kumasi Cultural District, Ashanti"
  craftMethod: string; // e.g. "Centuries-old recycled powdered glass kiln casting"
  culturalStory: string;
}

export interface PreciousMetalVerification {
  isVerifiedPrecious: boolean;
  metalPurity?: string; // e.g. "925 Sterling Silver" | "18K Gold Vermeil (2.5 microns)" | "14K Solid Gold"
  hallmarkCertificateId?: string; // e.g. "GH-ASSAY-2026-8812"
  assayAuthority?: string; // e.g. "Ghana Standards Authority & Precious Minerals Marketing Company (PMMC)"
  verificationDate?: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: 'apparel' | 'headwear' | 'accessories' | 'jewelry-accessories';
  subcategory?: JewelrySubcategory;
  jewelryType?: JewelryType;
  priceGhs: number;
  compareAtPriceGhs?: number;
  isPreOrder: boolean;
  preOrderBatch?: string;
  estimatedDelivery: string;
  status: 'active' | 'draft' | 'archived' | 'coming-soon';
  featured: boolean;
  shortDescription: string;
  description: string;
  badge?: string;
  images: {
    front: string;
    back?: string;
    studio?: string;
    lifestyle?: string;
    macroDetail?: string;
    packaging?: string;
    artisanAtWork?: string;
  };
  features: string[];
  fabricSpecs?: {
    material: string;
    weight: string;
    fit: string;
    finish: string;
    origin: string;
  };
  jewelrySpecs?: {
    material: string;
    baseMetal?: string;
    platingOrFinish?: string;
    gemstoneOrBead?: string;
    dimensions: string; // e.g. "Pendant: 26mm x 18mm | Chain: 18-20 inches"
    weightGrams: number;
    claspType?: string;
    origin: string;
  };
  artisanInfo?: ArtisanDetails;
  preciousMetalVerification?: PreciousMetalVerification;
  isMadeToOrder?: boolean;
  productionLeadTimeDays?: number;
  customizationAvailable?: boolean;
  customizationPlaceholder?: string;
  occasions?: string[];
  careInstructions: string[];
  sizeGuide?: {
    size: string;
    chestInches?: string;
    lengthInches?: string;
    chestCm?: string;
    lengthCm?: string;
    circumferenceMm?: string;
    notes?: string;
  }[];
  variants: ProductVariant[];
  sku: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  priceGhs: number;
  quantity: number;
  isPreOrder: boolean;
  estimatedDelivery: string;
  personalizationText?: string;
  personalizationSymbol?: string;
  isVerifiedPrecious?: boolean;
}

export interface ShippingZone {
  id: string;
  name: string;
  region: string;
  feeGhs: number;
  estimatedDays: string;
  description: string;
  isInternational?: boolean;
  courierPartner?: string;
}

export interface CustomerOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  country?: string;
  deliveryRegion: string;
  city: string;
  address: string;
  postalCode?: string;
  digitalAddress?: string;
  notes?: string;
  items: CartItem[];
  subtotalGhs: number;
  shippingGhs: number;
  totalGhs: number;
  currencyCode?: string;
  paymentMethod: 'paystack_momo' | 'paystack_card' | 'momo_direct' | 'delivery_verification' | 'international_card';
  momoNetwork?: 'mtn' | 'telecel' | 'at';
  momoNumber?: string;
  paymentStatus: 'pending' | 'authorized' | 'paid' | 'verification_needed';
  orderStatus: 'pre_order_queued' | 'processing' | 'printing' | 'handcrafting' | 'dispatched' | 'completed';
  trackingCode?: string;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  rateAgainstGhs: number; // e.g. 1 USD = 15.4 GHS => rateAgainstGhs = 1 / 15.4
  flagEmoji: string;
}

