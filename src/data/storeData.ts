import { StoreProduct, ShippingZone, JewelrySubcategory } from '../types/store';

export interface JewelrySubcategoryMeta {
  slug: JewelrySubcategory;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
}

export const JEWELRY_SUBCATEGORIES: JewelrySubcategoryMeta[] = [
  {
    slug: 'african-heritage',
    title: 'African Heritage Collection',
    tagline: 'Centuries of Krobo Glassmaking & Ashanti Lost-Wax Metallurgy',
    description: 'Authentic Ghanaian beadwork, recycled kiln glass from Krobo Odumase, and hand-cast Ashanti brass pendants celebrating indigenous ancestral symbolism.',
    coverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'fashion-jewelry',
    title: 'Fashion Jewelry',
    tagline: 'Modern Ghanaian Statement Accents for Everyday Radiance',
    description: 'Chic layered necklaces, sculptural hammered cuffs, geometric drop earrings, signet rings, and delicate anklets curated for contemporary cosmopolitan living.',
    coverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'premium-jewelry',
    title: 'Premium Jewelry',
    tagline: 'Verified Precious Metals & Certified Assay Authenticity',
    description: 'Solid 925 sterling silver and 18K gold vermeil (2.5 microns) heirloom masterworks. Officially hallmarked and verified for metallurgical purity.',
    coverImage: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'personalized-jewelry',
    title: 'Personalized Jewelry',
    tagline: 'Bespoke Nameplates & Custom Hand-Engraved Talismans',
    description: 'Hand-chiseled Akan day-name necklaces, custom birth-talisman cuffs, and personalized Adinkra pendants made-to-order by Ghanaian master engravers.',
    coverImage: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'jewelry-gifts',
    title: 'Jewelry Gifts',
    tagline: 'Treasured Keepsakes for Weddings, Anniversaries & Milestones',
    description: 'Curated gift boxes, traditional Ghanaian royal bridal suites, anniversary celebration duets, and numbered keepsake packaging with personalized calligraphy.',
    coverImage: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80'
  }
];

export const ADINKRA_SYMBOLS = [
  { name: 'Gye Nyame', meaning: 'Supremacy of God · Omnipotence & Faith', glyph: '✦' },
  { name: 'Sankofa', meaning: 'Learn from the Past · Wisdom & Heritage', glyph: '𓅣' },
  { name: 'Dwennimmen', meaning: 'Ram\'s Horns · Strength Balanced with Humility', glyph: '⌘' },
  { name: 'Akoma', meaning: 'The Heart · Patience, Tolerance & Love', glyph: '♥' },
  { name: 'Nyame Dua', meaning: 'God\'s Tree · Altar of Protection & Sanctity', glyph: '⚘' },
  { name: 'Adinkrahene', meaning: 'King of Symbols · Greatness & Leadership', glyph: '❂' }
];

export const STORE_PRODUCTS: StoreProduct[] = [
  // --- FLAGSHIP ORIGINAL MERCH (PRESERVED) ---
  {
    id: 'prod-01',
    slug: 'hangout-gh-signature-tshirt-black',
    name: 'Hangout GH Signature T-Shirt',
    subtitle: 'Official Flagship Heavyweight Crewneck · Batch 01 Pre-Order',
    category: 'apparel',
    priceGhs: 95,
    compareAtPriceGhs: 120,
    isPreOrder: true,
    preOrderBatch: 'Batch 01 (Launch Run)',
    estimatedDelivery: 'Dispatches in 5–7 business days post-batch cutoff',
    status: 'active',
    featured: true,
    badge: 'FLAGSHIP PRE-ORDER',
    shortDescription: 'The defining statement piece of Hangout GH. Tailored from 220 GSM heavyweight combed West African cotton with our official television crest emblazoned on the left chest.',
    description: `Crafted for thinkers, creators, and culture shapers across the African continent and diaspora. 

The Hangout GH Signature T-Shirt features our official emblem—the iconic retro television insignia housing "GH" flanked by bold "HANG" and "UT" typography. Screen-printed with archival eco-pigments that resist fading in tropical sunlight and repeated wash cycles.

As part of our sustainable, low-waste small-batch launch, each shirt is individually produced to order in Accra. You wear an authentic piece of African digital journalism history while directly supporting independent reporting.`,
    images: {
      front: '/store/tshirt-flatlay.jpg',
      studio: '/store/tshirt-studio.jpg',
      back: '/store/tshirt-flatlay.jpg'
    },
    features: [
      'Official Hangout GH TV emblem precision-screened on left chest',
      'Optional subtle high-density typography print on upper back yoke',
      '220 GSM heavyweight combed cotton — breathable yet structured',
      'Reinforced twin-needle stitching at collar, cuffs, and hem',
      'Pre-shrunk and enzyme-washed for a luxury hand-feel',
      'Produced in Accra, Ghana by vetted artisan printmakers'
    ],
    fabricSpecs: {
      material: '100% Combed West African Cotton',
      weight: '220 GSM Heavyweight Jersey',
      fit: 'Relaxed Streetwear Unisex Cut',
      finish: 'Bio-polished & Enzyme Washed',
      origin: 'Designed & Printed in Accra, Ghana'
    },
    careInstructions: [
      'Machine wash cold (30°C) with similar dark colours',
      'Turn garment inside out before washing to protect print surface',
      'Do not iron directly over the graphic; iron inside out on low heat',
      'Do not bleach or dry clean',
      'Line dry in shade to preserve deep black pigment'
    ],
    sizeGuide: [
      { size: 'S', chestInches: '38"', lengthInches: '27"', chestCm: '96 cm', lengthCm: '69 cm' },
      { size: 'M', chestInches: '41"', lengthInches: '28"', chestCm: '104 cm', lengthCm: '72 cm' },
      { size: 'L', chestInches: '44"', lengthInches: '29.5"', chestCm: '112 cm', lengthCm: '75 cm' },
      { size: 'XL', chestInches: '47"', lengthInches: '30.5"', chestCm: '120 cm', lengthCm: '78 cm' },
      { size: '2XL', chestInches: '50"', lengthInches: '31.5"', chestCm: '128 cm', lengthCm: '80 cm' }
    ],
    variants: [
      { id: 'var-ts-s', size: 'S', color: 'Midnight Black', inStock: true, stockQuantity: 25 },
      { id: 'var-ts-m', size: 'M', color: 'Midnight Black', inStock: true, stockQuantity: 35 },
      { id: 'var-ts-l', size: 'L', color: 'Midnight Black', inStock: true, stockQuantity: 40 },
      { id: 'var-ts-xl', size: 'XL', color: 'Midnight Black', inStock: true, stockQuantity: 25 },
      { id: 'var-ts-2xl', size: '2XL', color: 'Midnight Black', inStock: true, stockQuantity: 15 }
    ],
    sku: 'HGH-APP-TEE-001'
  },
  {
    id: 'prod-02',
    slug: 'hangout-gh-signature-cap-black',
    name: 'Hangout GH Signature Cap',
    subtitle: 'Structured 6-Panel Twill Snapback · High-Density Embroidered Crest',
    category: 'headwear',
    priceGhs: 75,
    compareAtPriceGhs: 90,
    isPreOrder: true,
    preOrderBatch: 'Batch 01 (Launch Run)',
    estimatedDelivery: 'Dispatches in 5–7 business days post-batch cutoff',
    status: 'active',
    featured: true,
    badge: 'LIMITED PRE-ORDER',
    shortDescription: 'A modern classic. Heavy cotton twill structured cap with three-dimensional embroidery of the official Hangout GH logo on the front crown.',
    description: `Constructed from sturdy 100% cotton twill, the Hangout GH Signature Cap offers a timeless structured profile, pre-curved brim, and an adjustable brass tuck-in closure.

The official television emblem is rendered in dense 3D raised embroidery across the front crown, ensuring the vibrant red, gold, and green accents command attention from every angle.`,
    images: {
      front: '/store/cap-studio.jpg',
      studio: '/store/cap-studio.jpg'
    },
    features: [
      'Official Hangout GH television emblem in raised high-density 3D stitch',
      'Structured 6-panel profile with sewn eyelets for tropical breathability',
      'Pre-curved visor with 8 rows of contrast peak stitching',
      'Custom antique brass closure with tuck-in fabric strap',
      'Absorbent cotton sweatband for all-day comfort'
    ],
    fabricSpecs: {
      material: '100% Chino Cotton Twill',
      weight: 'Structured 280 GSM Twill',
      fit: 'One Size Fits Most (Adjustable 54–62 cm circumference)',
      finish: 'Matte Clean Weave with Reinforced Buckram',
      origin: 'Embroidered in Accra, Ghana'
    },
    careInstructions: [
      'Spot clean with a damp cloth and mild detergent',
      'Do not machine wash or soak crown',
      'Air dry naturally; avoid direct harsh midday heat to maintain structure',
      'Reshape crown while damp if necessary'
    ],
    sizeGuide: [
      { size: 'One Size (Adjustable)', chestInches: '21.5" - 24.5"', lengthInches: 'Standard Crown', chestCm: '55 - 62 cm', lengthCm: '12 cm Depth' }
    ],
    variants: [
      { id: 'var-cap-os', size: 'One Size', color: 'Midnight Black', inStock: true, stockQuantity: 50 }
    ],
    sku: 'HGH-ACC-CAP-002'
  },
  {
    id: 'prod-03',
    slug: 'hangout-gh-heavyweight-tote-bag',
    name: 'Hangout GH Heavyweight Canvas Tote',
    subtitle: 'Everyday Utility Tote · 16oz Reinforced Cotton Canvas',
    category: 'accessories',
    priceGhs: 60,
    compareAtPriceGhs: 75,
    isPreOrder: false,
    estimatedDelivery: 'Batch 02 Sample In Production',
    status: 'coming-soon',
    featured: false,
    badge: 'CURATING · BATCH 02',
    shortDescription: 'Spacious, durable 16oz cotton canvas tote bag with reinforced dual shoulder straps and internal zippered slip pocket. Ideal for carrying your daily essentials or creative tools.',
    description: `Designed for daily commutes through Accra or creative sessions in the studio. Handcrafted from heavy unbleached 16oz canvas, finished in deep midnight black with the official Hangout GH emblem screen-printed in high resolution.`,
    images: {
      front: '/store/totebag-studio.jpg',
      studio: '/store/totebag-studio.jpg'
    },
    features: [
      'Heavy-duty 16oz natural cotton canvas',
      'Spacious main compartment fitting 16-inch laptops and notebooks',
      'Internal zippered valuables slip pocket',
      'Box-stitched reinforced webbing handles',
      'Silk-screen printed official Hangout GH artwork'
    ],
    fabricSpecs: {
      material: '100% Heavy Cotton Canvas (16oz)',
      weight: '450 GSM Heavy Canvas',
      fit: '40cm H × 38cm W × 10cm D',
      finish: 'Reinforced stress points',
      origin: 'Crafted in West Africa'
    },
    careInstructions: [
      'Hand wash in cold water',
      'Do not machine tumble',
      'Hang dry away from direct heat'
    ],
    sizeGuide: [
      { size: 'One Size', chestInches: '15" W × 16" H', lengthInches: '11" Strap Drop', chestCm: '38 × 40 cm', lengthCm: '28 cm Drop' }
    ],
    variants: [
      { id: 'var-tote-os', size: 'One Size', color: 'Midnight Black', inStock: false, stockQuantity: 0 }
    ],
    sku: 'HGH-ACC-TOT-003'
  },

  // =========================================================================
  // 1. AFRICAN HERITAGE COLLECTION
  // =========================================================================
  {
    id: 'jewel-01',
    slug: 'krobo-heritage-recycled-glass-bead-necklace',
    name: 'Somanya Royal Krobo Recycled Glass Bead Necklace',
    subtitle: 'Triple-Strand Kiln-Molded Glass & Hand-Pounded Brass Beads',
    category: 'jewelry-accessories',
    subcategory: 'african-heritage',
    jewelryType: 'necklace',
    priceGhs: 165,
    compareAtPriceGhs: 210,
    isPreOrder: true,
    preOrderBatch: 'Artisan Run · Batch 01',
    estimatedDelivery: '3–5 days artisan handcrafting + 2 days dispatch',
    status: 'active',
    featured: true,
    badge: 'ARTISAN HERITAGE',
    shortDescription: 'Hand-fashioned in Somanya using powdered recycled glass fired in traditional clay kilns with cassava leaf stem perforations and hand-cast Ashanti brass accents.',
    description: `A celebrated cornerstone of Ghanaian cultural adornment. Each bead is meticulously formed in Krobo Odumase in the Eastern Region of Ghana using century-old methods: discarded glass bottles and salvaged windows are ground into a fine flour, set into cassava-leaf clay molds, and melted in wood-fueled earthenware kilns.

The warm cobalt, amber, and terracotta hues reflect regal Krobo Dipo ceremonial adornments. Between the glass beads sit solid reclaimed brass beads forged by Akan metalsmiths, giving the piece a grounded presence that sits beautifully against any neckline.

Every bead carries micro-variations that attest to true human craft. Packaged in a bespoke Hangout GH linen keepsake pouch with an authenticity certificate from the Krobo Artisan Guild.`,
    images: {
      front: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      '100% authentic Ghanaian Krobo recycled powdered glass beads',
      'Hand-cast Akan recycled brass spacer rondelles',
      'Braided high-tensile waxed cotton cord with antique brass toggle clasp',
      'Artisan-crafted in Somanya, Eastern Region, Ghana',
      'Hypoallergenic, lead-free, and nickel-free materials',
      'Numbered certificate of artisan provenance included'
    ],
    jewelrySpecs: {
      material: 'Recycled Glass & Cast Brass',
      baseMetal: 'Salvaged Architectural Brass',
      platingOrFinish: 'Antique Patina with Natural Beeswax Seal',
      gemstoneOrBead: 'Krobo Fired Powder Glass',
      dimensions: 'Inner strand 18" (46cm) · Outer strand 22" (56cm)',
      weightGrams: 84.5,
      claspType: 'Hand-Cast Brass Hook & Eye Clasp',
      origin: 'Somanya / Krobo Odumase, Ghana'
    },
    artisanInfo: {
      artisanName: 'Gladys Tetteh & Krobo Beadmakers Collective',
      craftWorkshop: 'Krobo Odumase Cultural Glassworks',
      region: 'Eastern Region, Ghana',
      craftMethod: 'Traditional subterranean clay kiln melting using powdered salvaged glass with organic dye pigments.',
      culturalStory: 'In Krobo folklore, beads symbolize maturity, divine protection, and social status. Women in the Eastern Region have passed down this kiln technique since the 17th century.'
    },
    careInstructions: [
      'Wipe clean gently with a soft microfibre cloth; do not submerge in harsh detergents',
      'Avoid dropping onto ceramic or stone surfaces as kiln glass can chip',
      'Store flat in the provided Hangout GH padded linen pouch',
      'Keep away from alcohol-based perfumes and hairsprays'
    ],
    sizeGuide: [
      { size: '18" (Standard)', notes: 'Sits cleanly along the collarbone; most versatile length for crewnecks and open collars.' },
      { size: '20" (Matinee)', notes: 'Falls 2 inches below the collarbone; recommended for higher necklines.' },
      { size: '24" (Opera)', notes: 'Dramatic elongated drape; ideal for evening wear and ceremonial robes.' }
    ],
    variants: [
      { id: 'var-kro-18', size: '18"', color: 'Royal Cobalt & Amber', inStock: true, stockQuantity: 18 },
      { id: 'var-kro-20', size: '20"', color: 'Royal Cobalt & Amber', inStock: true, stockQuantity: 14 },
      { id: 'var-kro-24', size: '24"', color: 'Royal Cobalt & Amber', inStock: true, stockQuantity: 8 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 4,
    occasions: ['Cultural Ceremonies', 'Everyday Statement', 'Art & Media Events', 'Heritage Gift'],
    sku: 'HGH-JWL-KRO-001'
  },
  {
    id: 'jewel-02',
    slug: 'ashanti-lost-wax-brass-adinkra-pendant-necklace',
    name: 'Ashanti Lost-Wax Brass Gye Nyame & Sun Pendant',
    subtitle: 'Cast via 500-Year-Old Akan Cire-Perdue Method · Hand-Finished',
    category: 'jewelry-accessories',
    subcategory: 'african-heritage',
    jewelryType: 'pendant',
    priceGhs: 140,
    compareAtPriceGhs: 175,
    isPreOrder: true,
    preOrderBatch: 'Artisan Run · Batch 01',
    estimatedDelivery: '3–5 days artisan casting + 2 days dispatch',
    status: 'active',
    featured: true,
    badge: 'LOST-WAX CAST',
    shortDescription: 'Forged in Kurofirom near Kumasi using bees-wax sculpted molds destroyed in molten brass pour. Features the revered Gye Nyame symbol inside a radiating Akan sunburst.',
    description: `In the legendary brass-casting village of Kurofirom, outside Kumasi, master metallurgist Kwabena Boakye shapes each pendant individually from pure local beeswax. The wax carving is enveloped in local clay and river mud, dried under the sun, and heated until the wax runs out—leaving a void for molten red brass.

Because the mold breaks during extraction, no two pendants are ever 100% identical. The centerpiece is Gye Nyame ("Except God") enclosed by radiating Akan sun rays that honor the divine light and human endurance.

Suspended on an adjustable hand-braided Ghanaian cowhide cord with brass end caps.`,
    images: {
      front: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Handmade through ancient Akan lost-wax (cire perdue) casting',
      'Solid architectural brass with hand-brushed satin luster',
      'Adjustable vegetable-tanned leather cord with brass slider beads',
      'Featuring authentic Gye Nyame Adinkra glyph',
      'Resistant to tarnishing; deepens into a warm vintage patina over time'
    ],
    jewelrySpecs: {
      material: 'Solid Akan Brass',
      baseMetal: 'Recycled Brass Alloy (Copper & Zinc)',
      platingOrFinish: 'Satin Hand-Buffed with Microcrystalline Wax',
      dimensions: 'Pendant 36mm × 36mm | Cord adjustable 18"–26"',
      weightGrams: 32.0,
      claspType: 'Adjustable Sliding Brass Barrel Knot',
      origin: 'Kurofirom, Ashanti Region, Ghana'
    },
    artisanInfo: {
      artisanName: 'Kwabena Boakye & Sons Foundry',
      craftWorkshop: 'Kurofirom Heritage Brass Guild',
      region: 'Ashanti Region, Ghana',
      craftMethod: 'Traditional lost-wax brass smelting using charcoal bellows furnaces.',
      culturalStory: 'The Ashanti kingdom was world-renowned for its brass weights (mrammuo) and royal gold weights. Kurofirom has preserved this furnace metallurgy uninterrupted since the 16th century.'
    },
    careInstructions: [
      'Brass develops a natural antique patina with exposure to air and skin oils',
      'To restore mirror shine, rub gently with lemon juice and salt or a brass polishing cloth',
      'Store in a dry environment; avoid prolonged submersion in salt water'
    ],
    sizeGuide: [
      { size: 'Adjustable (18"–26")', notes: 'Easily adjust the sliding brass bead knot to wear as a choker, mid-chest pendant, or low necklace.' }
    ],
    variants: [
      { id: 'var-ash-brass', size: 'Adjustable', color: 'Warm Antique Brass', inStock: true, stockQuantity: 22 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 3,
    occasions: ['Cultural Gatherings', 'Daily Talisman', 'Diaspora Homecoming', 'Milestone Gift'],
    sku: 'HGH-JWL-ASH-002'
  },
  {
    id: 'jewel-03',
    slug: 'krobo-terracotta-brass-warrior-bracelet',
    name: 'Krobo Earth & Hand-Carved Brass Warrior Bracelet',
    subtitle: 'Stretchy Multi-Size Cuff with Terracotta Bead Rondelles & Antique Ghana Brass',
    category: 'jewelry-accessories',
    subcategory: 'african-heritage',
    jewelryType: 'bracelet',
    priceGhs: 110,
    compareAtPriceGhs: 135,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: false,
    badge: 'BESTSELLER',
    shortDescription: 'Earth-toned rustic Krobo glass beads strung alongside hand-chiseled Akan brass spacers on heavy elastic silicone cord for effortless everyday wear.',
    description: `A rugged yet sophisticated wrist piece designed for daily resilience. Handcrafted using matte terracotta Krobo glass beads, volcanic black onyx accents, and a solid hand-chiseled Akan brass spacer bearing the Dwennimmen (ram's horns) symbol of inner strength.

Crafted on ultra-durable 1.0mm silicone stretch cord that retains its tension through continuous wear.`,
    images: {
      front: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Authentic Krobo matte terracotta powder glass beads',
      'Solid hand-chiseled Akan brass Dwennimmen focal bead',
      'Reinforced 1.0mm heavy-gauge silicone stretch core',
      'Unisex aesthetic, comfortable for wrists 6.5" to 8.2"',
      'Engineered for tropical climate durability'
    ],
    jewelrySpecs: {
      material: 'Matte Krobo Glass, Black Onyx & Cast Brass',
      dimensions: 'Beads 10mm diameter | Inner circumference 7.0" (flexible)',
      weightGrams: 28.5,
      origin: 'Accra / Krobo Odumase, Ghana'
    },
    careInstructions: [
      'Roll bracelet gently over hand rather than stretching excessively',
      'Keep dry and avoid submerging in chlorine swimming pools'
    ],
    sizeGuide: [
      { size: 'Small (6.5")', notes: 'Snug fit for wrists measuring 5.75" to 6.25".' },
      { size: 'Medium (7.25")', notes: 'Standard fit for average adult wrists (6.5" to 7.25").' },
      { size: 'Large (8.0")', notes: 'Generous fit for broader wrists (7.5" to 8.2").' }
    ],
    variants: [
      { id: 'var-brc-s', size: 'Small (6.5")', color: 'Terracotta & Onyx', inStock: true, stockQuantity: 15 },
      { id: 'var-brc-m', size: 'Medium (7.25")', color: 'Terracotta & Onyx', inStock: true, stockQuantity: 28 },
      { id: 'var-brc-l', size: 'Large (8.0")', color: 'Terracotta & Onyx', inStock: true, stockQuantity: 12 }
    ],
    sku: 'HGH-JWL-BRC-003'
  },

  // =========================================================================
  // 2. FASHION JEWELRY
  // =========================================================================
  {
    id: 'jewel-04',
    slug: 'accra-skyline-triple-layered-chain-necklace',
    name: 'Accra Skyline Triple-Layered Chain Necklace',
    subtitle: 'Modern 18K Gold PVD-Coated Stainless Steel with Geometric Droplets',
    category: 'jewelry-accessories',
    subcategory: 'fashion-jewelry',
    jewelryType: 'necklace',
    priceGhs: 135,
    compareAtPriceGhs: 165,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: true,
    badge: 'WATERPROOF · ANTI-FADE',
    shortDescription: 'Effortless tiered necklace combining herringbone, paperclip, and delicate rolo chains with a minimalist Adinkra disc charm. Engineered with sweat-proof PVD gold coating.',
    description: `Designed for the modern cosmopolitan lifestyle. The Accra Skyline Triple-Layered Necklace unites three distinct chains—a flat reflective snake/herringbone chain, an architectural modern paperclip link, and a delicate rolo chain bearing a miniature Adinkrahene ("King of Symbols") medallion.

Constructed from surgical-grade 316L stainless steel treated with premium vacuum PVD 18K gold coating that will not turn green, tarnish, or corrode in West Africa's tropical heat.`,
    images: {
      front: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Triple-layer pre-spaced cascading chain design',
      'Vacuum PVD 18K gold over 316L surgical stainless steel',
      'Waterproof, sweat-proof, perfume-resistant finish',
      'Single secure lobster claw clasp with 2-inch extender',
      'Hypoallergenic; free from nickel and lead'
    ],
    jewelrySpecs: {
      material: '316L Stainless Steel with 18K PVD Gold',
      dimensions: 'Strand 1: 15" | Strand 2: 17" | Strand 3: 19" + 2" extender',
      weightGrams: 22.4,
      claspType: 'Reinforced Lobster Claw with 5cm Extender',
      origin: 'Curated in Accra, Ghana'
    },
    careInstructions: [
      'Waterproof design allows daily wear in showers and workouts',
      'Rinse with fresh water after swimming in the ocean or pools',
      'Pat dry with a soft cloth'
    ],
    sizeGuide: [
      { size: 'One Size (15"–21" Adjustable)', notes: 'Pre-assembled on single clasp with 2-inch extender chain.' }
    ],
    variants: [
      { id: 'var-skyline-gold', size: 'Adjustable 15"–21"', color: 'Warm 18K Gold', inStock: true, stockQuantity: 30 }
    ],
    sku: 'HGH-JWL-FSH-004'
  },
  {
    id: 'jewel-05',
    slug: 'gold-coast-hammered-contour-cuff',
    name: 'Gold Coast Hammered Contour Cuff Bracelet',
    subtitle: 'Hand-Planished Brass Armlet with Mirror-Beveled Edges',
    category: 'jewelry-accessories',
    subcategory: 'fashion-jewelry',
    jewelryType: 'bracelet',
    priceGhs: 125,
    compareAtPriceGhs: 155,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: false,
    badge: 'HAND-PLANISHED',
    shortDescription: 'Bold sculptural open cuff forged by Akan metalsmiths. Hand-planished dimples catch the light with every gesture. Easily adjustable to fit any wrist.',
    description: `Taking inspiration from traditional Ghanaian goldweights and royal regalia, the Gold Coast Hammered Contour Cuff celebrates pure form. Each piece is hand-hammered on a hardened steel anvil, creating a textured surface that catches and scatters sunlight like water.

Finished with high-polish beveled borders and a micro-brushed interior for smooth, pinch-free comfort. Slightly malleable so you can gently pinch or expand it for a custom fit.`,
    images: {
      front: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Sculptural 20mm wide contoured silhouette',
      'Hand-planished light-refracting dimpled surface',
      'Malleable architectural brass for custom wrist fit',
      'Protective microcrystalline anti-tarnish coating'
    ],
    jewelrySpecs: {
      material: 'Hammered Brass',
      dimensions: 'Band width 20mm | Gap 28mm | Diameter 62mm (adjustable)',
      weightGrams: 36.8,
      origin: 'Kumasi / Accra, Ghana'
    },
    careInstructions: [
      'Gently squeeze or widen cuff using both hands evenly to adjust fit',
      'Buff with dry flannel cloth to maintain brilliance'
    ],
    sizeGuide: [
      { size: 'Standard (Adjustable)', notes: 'Easily bends to fit wrists from 5.5" to 7.5" circumference.' }
    ],
    variants: [
      { id: 'var-cuff-std', size: 'Adjustable', color: 'Gilded Brass', inStock: true, stockQuantity: 24 }
    ],
    sku: 'HGH-JWL-FSH-005'
  },
  {
    id: 'jewel-06',
    slug: 'krobo-mosaic-statement-drop-earrings',
    name: 'Krobo Cobalt & Citrine Mosaic Drop Earrings',
    subtitle: 'Hand-Cut Glass Rondelles with Hypoallergenic 14K Gold-Filled Ear Wires',
    category: 'jewelry-accessories',
    subcategory: 'fashion-jewelry',
    jewelryType: 'earrings',
    priceGhs: 95,
    compareAtPriceGhs: 120,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: false,
    badge: 'FEATHERLIGHT',
    shortDescription: 'Striking bohemian earrings featuring vibrant hand-formed Krobo glass discs suspended from delicate gold-filled French ear hooks. Lightweight for day-to-night comfort.',
    description: `Infuse radiant Ghanaian color into your ensemble. Artisans in Krobo Odumase shape these miniature glass mosaic discs from melted apothecary bottles and mineral pigments. 

Mounted on hypoallergenic 14K gold-filled French hooks with silicone back stops to ensure they remain safely anchored through spirited dancing and tropical breezes. Weighs under 5 grams per earring for zero lobe strain.`,
    images: {
      front: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Genuine hand-kilned Krobo glass discs',
      '14K gold-filled hypoallergenic French hooks for sensitive ears',
      'Featherweight construction (< 5g per earring)',
      'Rich cobalt blue, terracotta, and gold leaf pigments'
    ],
    jewelrySpecs: {
      material: 'Krobo Glass & 14K Gold-Filled Wire',
      dimensions: 'Total drop length 52mm | Disc diameter 16mm',
      weightGrams: 8.6,
      claspType: 'French Wire Hook with Clear Silicone Security Backing',
      origin: 'Krobo Odumase, Ghana'
    },
    careInstructions: [
      'Store in padded jewelry box to prevent glass from striking hard surfaces',
      'Clean ear hooks with alcohol swabs before wear'
    ],
    sizeGuide: [
      { size: 'One Size (52mm Drop)', notes: 'Flattering length brushing between jawline and neck.' }
    ],
    variants: [
      { id: 'var-ear-cobalt', size: '52mm Drop', color: 'Cobalt & Amber Glass', inStock: true, stockQuantity: 25 }
    ],
    sku: 'HGH-JWL-FSH-006'
  },
  {
    id: 'jewel-07',
    slug: 'sankofa-ancestral-signet-ring',
    name: 'Sankofa Ancestral Signet Ring',
    subtitle: 'Cast Solid Brass Signet Ring with Deep Relief Wisdom Bird',
    category: 'jewelry-accessories',
    subcategory: 'fashion-jewelry',
    jewelryType: 'ring',
    priceGhs: 115,
    compareAtPriceGhs: 140,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: true,
    badge: 'UNISEX ICON',
    shortDescription: 'Bold unisex signet ring bearing the Sankofa bird turned backward with the egg in its mouth. A symbol that remembering history is essential for forward progress.',
    description: `A ring of weight, character, and ancestral wisdom. Cast in solid brass with an octagonal signet face, the engraved Sankofa bird symbolizes the Akan proverb "Se wo were fi na wosankofa a yenkyi" ("It is not wrong to go back for that which you have forgotten").

Hand-carved side shanks with micro-checkered grip detail. Polished to a warm gold sheen and wax-sealed against rapid oxidation.`,
    images: {
      front: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Deep relief cast Sankofa emblem with antiqued contrast fill',
      'Solid architectural brass (hefty 14-gram feel)',
      'Comfort-fit domed interior shank for effortless glide over knuckles',
      'Unisex styling available in US ring sizes 6 through 11'
    ],
    jewelrySpecs: {
      material: 'Solid Brass Alloy',
      dimensions: 'Signet face 16mm × 14mm | Shank taper 6mm to 4mm',
      weightGrams: 14.2,
      origin: 'Kumasi, Ghana'
    },
    careInstructions: [
      'Remove before weightlifting or heavy manual work',
      'Polish with jewelry polishing cloth to remove surface patina'
    ],
    sizeGuide: [
      { size: 'US 6', circumferenceMm: '51.9 mm', notes: 'Inner diameter 16.5mm' },
      { size: 'US 7', circumferenceMm: '54.4 mm', notes: 'Inner diameter 17.3mm' },
      { size: 'US 8', circumferenceMm: '57.0 mm', notes: 'Inner diameter 18.1mm' },
      { size: 'US 9', circumferenceMm: '59.5 mm', notes: 'Inner diameter 19.0mm' },
      { size: 'US 10', circumferenceMm: '62.1 mm', notes: 'Inner diameter 19.8mm' },
      { size: 'US 11', circumferenceMm: '64.6 mm', notes: 'Inner diameter 20.6mm' }
    ],
    variants: [
      { id: 'var-ring-6', size: 'US 6', color: 'Gilded Brass', inStock: true, stockQuantity: 8 },
      { id: 'var-ring-7', size: 'US 7', color: 'Gilded Brass', inStock: true, stockQuantity: 12 },
      { id: 'var-ring-8', size: 'US 8', color: 'Gilded Brass', inStock: true, stockQuantity: 18 },
      { id: 'var-ring-9', size: 'US 9', color: 'Gilded Brass', inStock: true, stockQuantity: 20 },
      { id: 'var-ring-10', size: 'US 10', color: 'Gilded Brass', inStock: true, stockQuantity: 14 },
      { id: 'var-ring-11', size: 'US 11', color: 'Gilded Brass', inStock: true, stockQuantity: 10 }
    ],
    sku: 'HGH-JWL-FSH-007'
  },
  {
    id: 'jewel-08',
    slug: 'african-sun-link-anklet',
    name: 'African Sun Delicate Link Anklet',
    subtitle: '18K Gold PVD Waterproof Fine Curb Chain with Sunburst Coin Charms',
    category: 'jewelry-accessories',
    subcategory: 'fashion-jewelry',
    jewelryType: 'anklet',
    priceGhs: 85,
    compareAtPriceGhs: 110,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: false,
    badge: 'WATERPROOF',
    shortDescription: 'Subtle, shimmering summer essential. Fine gold-tone curb chain accented with 5 miniature sunburst coins. Waterproof, beach-ready, and non-tarnishing.',
    description: `Engineered for Ghana's coastal weekends, Labadi beach walks, and sunlit city days. Crafted from hypoallergenic surgical steel with durable 18K vacuum PVD gold coating that withstands salt water, beach sand, and body lotions.

Features five delicate micro-charms that catch the light with every stride. Includes a 2-inch extender chain for a customized fit over sneakers or sandals.`,
    images: {
      front: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Sweat-proof, ocean-proof 18K gold PVD coating',
      'Five miniature radiating sun charms (7mm each)',
      '9-inch base chain + 2-inch extender (fits ankles up to 11 inches)',
      'Reinforced lobster clasp with soldered jump rings'
    ],
    jewelrySpecs: {
      material: '316L Stainless Steel with 18K Gold PVD',
      dimensions: 'Length 9" (23cm) + 2" (5cm) extender',
      weightGrams: 7.2,
      origin: 'Curated in Accra, Ghana'
    },
    careInstructions: [
      'Rinse with fresh water after swimming in the ocean'
    ],
    sizeGuide: [
      { size: 'Adjustable (9"–11")', notes: 'Comfortably fits standard and broader ankles.' }
    ],
    variants: [
      { id: 'var-ank-gold', size: '9"–11" Adjustable', color: '18K Gold Tone', inStock: true, stockQuantity: 22 }
    ],
    sku: 'HGH-JWL-FSH-008'
  },

  // =========================================================================
  // 3. PREMIUM JEWELRY (VERIFIED PRECIOUS MATERIALS ONLY)
  // =========================================================================
  {
    id: 'jewel-09',
    slug: 'verified-925-sterling-silver-gye-nyame-pendant',
    name: 'Certified 925 Sterling Silver Gye Nyame Heirloom Pendant',
    subtitle: 'Hallmarked Solid 925 Sterling Silver · Laboratory Assay Certificate Included',
    category: 'jewelry-accessories',
    subcategory: 'premium-jewelry',
    jewelryType: 'pendant',
    priceGhs: 320,
    compareAtPriceGhs: 390,
    isPreOrder: true,
    preOrderBatch: 'Precious Metals Registry Run',
    estimatedDelivery: '3–5 days bench work & assaying + 2 days express courier',
    status: 'active',
    featured: true,
    badge: 'VERIFIED 925 SILVER',
    shortDescription: 'Certified genuine solid 925 sterling silver heirloom medal, officially stamped with national assay hallmark. Accompanied by a formal physical Certificate of Authenticity.',
    description: `An enduring investment in Ghanaian craftsmanship and precious metals. This pendant is crafted from guaranteed solid 925 Sterling Silver (92.5% pure silver alloyed with 7.5% copper for structural resilience). 

Strictly hallmarked with "925" alongside our official "HGH" master silversmith stamp. Each piece undergoes spectrophotometer alloy assaying to verify metal purity before sealing in our luxury velvet-lined mahogany display box.

The Gye Nyame design is rendered in three-dimensional bas-relief with mirror-polished ridges contrasted against an oxidized diamond-textured background. Suspended on a 1.8mm Italian sterling silver diamond-cut wheat chain.`,
    images: {
      front: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Guaranteed solid 925 Sterling Silver — strictly verified, never plated',
      'Official laser & punch hallmark: [925] [HGH] [GH-ASSAY]',
      'Includes serialized Certificate of Authenticity & Assay Verification',
      'Comes on 1.8mm 925 solid sterling silver diamond-cut chain',
      'Dispatched in luxury magnetic keepsake box with anti-tarnish polishing cloth'
    ],
    jewelrySpecs: {
      material: 'Solid 925 Sterling Silver',
      baseMetal: 'Fine Silver (.925 Purity Guaranteed)',
      platingOrFinish: 'Rhodium Flash Anti-Tarnish Coating & Selective Oxidation',
      dimensions: 'Pendant 28mm × 20mm × 2.5mm | Chain 20" (50cm)',
      weightGrams: 18.5,
      claspType: 'Solid 925 Silver Lobster Clasp with Hallmarked Tag',
      origin: 'Bench-Crafted in Accra, Ghana'
    },
    preciousMetalVerification: {
      isVerifiedPrecious: true,
      metalPurity: '925 Sterling Silver (92.5% Pure Silver)',
      hallmarkCertificateId: 'GH-ASSAY-2026-8812',
      assayAuthority: 'Ghana Standards Authority & PMMC Precious Metal Testing Lab',
      verificationDate: 'Batch Q1-2026 Assayed'
    },
    careInstructions: [
      'Store in the enclosed anti-tarnish microfibre zip pouch when not in use',
      'Gently clean with the supplied impregnated silver polishing cloth to maintain bright luster',
      'Avoid contact with chlorine, sulfur hot springs, and household bleach'
    ],
    sizeGuide: [
      { size: '18" Chain (45cm)', notes: 'Resting just below collarbone; ideal for open collars and v-necks.' },
      { size: '20" Chain (50cm)', notes: 'Classic mid-chest drape; fits comfortably under or over button-downs.' },
      { size: '24" Chain (60cm)', notes: 'Longer ceremonial drape; sits at the solar plexus.' }
    ],
    variants: [
      { id: 'var-slv-18', size: '18" Chain', color: '925 Sterling Silver', inStock: true, stockQuantity: 12 },
      { id: 'var-slv-20', size: '20" Chain', color: '925 Sterling Silver', inStock: true, stockQuantity: 16 },
      { id: 'var-slv-24', size: '24" Chain', color: '925 Sterling Silver', inStock: true, stockQuantity: 8 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 5,
    occasions: ['Milestone Life Events', 'Weddings', 'Investment Heirloom', 'Diaspora Legacy'],
    sku: 'HGH-JWL-PRM-009'
  },
  {
    id: 'jewel-10',
    slug: 'verified-18k-gold-vermeil-ashanti-sun-necklace',
    name: 'Verified 18K Gold Vermeil Ashanti Royal Disc Necklace',
    subtitle: 'Thick 2.5 Micron 18K Gold over Solid 925 Sterling Silver · Certified Vermeil',
    category: 'jewelry-accessories',
    subcategory: 'premium-jewelry',
    jewelryType: 'necklace',
    priceGhs: 420,
    compareAtPriceGhs: 495,
    isPreOrder: true,
    preOrderBatch: 'Precious Metals Registry Run',
    estimatedDelivery: '3–5 days bench work & assaying + 2 days express courier',
    status: 'active',
    featured: true,
    badge: 'VERIFIED 18K VERMEIL',
    shortDescription: 'Authentic 18K Gold Vermeil: A heavyweight 2.5-micron layer of pure 18K gold electroplated over solid 925 Sterling Silver. Certified precious materials verification.',
    description: `True luxury with verifiable integrity. Under international assay standards, jewelry can only be certified as "Vermeil" if its core is genuine 925 Sterling Silver and the gold coating is at least 2.5 microns thick of 18K purity.

This necklace satisfies and exceeds every legal hallmark standard. The circular medallion represents the Ashanti royal sun disc (Owuo Atwedee / Amansan) symbolizing life-giving vitality, divine sovereignty, and abundance.

Finished with high-polish diamond-cut edges that reflect golden warmth in every ambient lighting condition. Suspended on a 1.5mm solid 925 silver 18K gold-plated cable chain with hallmark tags.`,
    images: {
      front: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Certified 18K Gold Vermeil (guaranteed 2.5 microns thick, 5x standard flash plating)',
      'Solid 925 Sterling Silver core — not cheap brass or pot metal',
      'Assay hallmark verified #GH-ASSAY-2026-9041',
      'Heavyweight 22-gram feel with high-end heirloom durability',
      'Accompanied by signed certificate of precious metal assay'
    ],
    jewelrySpecs: {
      material: '18K Gold Vermeil over 925 Sterling Silver',
      baseMetal: 'Solid 925 Sterling Silver',
      platingOrFinish: '18K Yellow Gold (2.5 Micron Certified Layer)',
      dimensions: 'Disc diameter 24mm | Thickness 2.2mm | Chain 18" + 2" extender',
      weightGrams: 22.0,
      claspType: 'Spring Ring Clasp with 925 Vermeil Hallmark Tag',
      origin: 'Bench-Crafted in Accra, Ghana'
    },
    preciousMetalVerification: {
      isVerifiedPrecious: true,
      metalPurity: '18K Gold Vermeil (2.5 Micron 18K Gold over 925 Sterling Silver)',
      hallmarkCertificateId: 'GH-ASSAY-2026-9041',
      assayAuthority: 'Accra Precious Metals & Gemological Testing Service',
      verificationDate: 'Batch Q1-2026 Assayed'
    },
    careInstructions: [
      'Protect gold vermeil by putting necklace on after perfumes, lotions, and colognes have dried',
      'Clean by soaking in warm soapy water for 5 minutes and wiping dry with a plush cloth',
      'Never use abrasive metal polish chemicals that could wear down the 2.5-micron gold layer'
    ],
    sizeGuide: [
      { size: '18" + 2" Extender', notes: 'Adjustable from 18 inches to 20 inches total reach.' }
    ],
    variants: [
      { id: 'var-vrm-18', size: '18" + 2" Extender', color: '18K Gold Vermeil', inStock: true, stockQuantity: 10 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 4,
    occasions: ['Executive Galas', 'Traditional Weddings', 'Anniversary Milestone', 'Luxury Gifting'],
    sku: 'HGH-JWL-PRM-010'
  },

  // =========================================================================
  // 4. PERSONALIZED JEWELRY
  // =========================================================================
  {
    id: 'jewel-11',
    slug: 'personalized-adinkra-heritage-nameplate-necklace',
    name: 'Personalized Adinkra Heritage Nameplate Necklace',
    subtitle: 'Custom Hand-Chiseled Name (Up to 15 Letters) with Chosen Adinkra Symbol',
    category: 'jewelry-accessories',
    subcategory: 'personalized-jewelry',
    jewelryType: 'necklace',
    priceGhs: 175,
    compareAtPriceGhs: 220,
    isPreOrder: true,
    preOrderBatch: 'Custom Bench Order',
    estimatedDelivery: 'Handcrafted to order in 3–5 business days',
    status: 'active',
    featured: true,
    badge: 'CUSTOM ENGRAVED',
    shortDescription: 'Your name or loved one\'s name chiseled by hand in modern elegant script, paired with your selected Ghanaian Adinkra talisman. Available in 18K Gold Plated Brass or 925 Silver.',
    description: `A deeply meaningful bespoke piece celebrating identity and African heritage. Each nameplate is individually drawn and hand-pierced by master engraver Emmanuel Mensah in Accra.

Choose any name, word, or Akan day-name (up to 15 characters), followed by your personal choice of Adinkra symbol: Gye Nyame (Faith), Sankofa (Wisdom), Dwennimmen (Strength), Akoma (Love), or Nyame Dua (Divine Protection).

Cut from heavy 1.5mm architectural metal sheet so the nameplate maintains structural integrity without bending. Mounted on a diamond-cut cable chain with an easy-glide lobster clasp.`,
    images: {
      front: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Custom personalization: Name engraved up to 15 characters',
      'Select your companion Adinkra symbol glyph',
      'Hand-pierced from thick 1.5mm metal plate (anti-bend guaranteed)',
      'Choice of 18K Gold Plated or Polished Sterling Finish',
      'Individual handcrafting turnaround in 3–5 days in Accra'
    ],
    jewelrySpecs: {
      material: '18K Gold PVD over Stainless Steel or 925 Silver Finish',
      dimensions: 'Nameplate height ~10–12mm | Length ~30–45mm (varies with name length)',
      weightGrams: 14.5,
      claspType: 'Lobster Claw Clasp with 2" Extender',
      origin: 'Individually Made in Accra, Ghana'
    },
    artisanInfo: {
      artisanName: 'Emmanuel Mensah & Accra Engravers Guild',
      craftWorkshop: 'Osu Artisan Jewellery Studios',
      region: 'Greater Accra, Ghana',
      craftMethod: 'Custom jeweler\'s saw hand-piercing and micro-laser contour finishing.',
      culturalStory: 'In Ghana, names carry sacred destiny (Kra). Naming ceremonies (Kpodziemo/Abadinto) welcome a child into ancestral protection.'
    },
    careInstructions: [
      'Wipe clean after wear with the enclosed microfibre cloth',
      'Store flat in pouch to prevent chain entangling'
    ],
    sizeGuide: [
      { size: '16" Chain', notes: 'Collarbone choker look.' },
      { size: '18" Chain', notes: 'Most popular standard drape.' },
      { size: '20" Chain', notes: 'Relaxed lower neckline drape.' }
    ],
    variants: [
      { id: 'var-name-16-gold', size: '16" Chain', color: '18K Gold Finish', inStock: true, stockQuantity: 99 },
      { id: 'var-name-18-gold', size: '18" Chain', color: '18K Gold Finish', inStock: true, stockQuantity: 99 },
      { id: 'var-name-20-gold', size: '20" Chain', color: '18K Gold Finish', inStock: true, stockQuantity: 99 },
      { id: 'var-name-18-slv', size: '18" Chain', color: 'Silver Luster', inStock: true, stockQuantity: 99 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 4,
    customizationAvailable: true,
    customizationPlaceholder: 'e.g. Akosua, Kofi, Kwame, Serwaa, Malik',
    occasions: ['Birthday Gift', 'Graduation', 'Cultural Pride', 'Anniversary'],
    sku: 'HGH-JWL-PRS-011'
  },
  {
    id: 'jewel-12',
    slug: 'personalized-akan-day-name-engraved-cuff',
    name: 'Personalized Akan Soul-Name Hand-Stamped Brass Cuff',
    subtitle: 'Custom Stamped with Your Day-Name & Birth Character Trait',
    category: 'jewelry-accessories',
    subcategory: 'personalized-jewelry',
    jewelryType: 'bracelet',
    priceGhs: 130,
    compareAtPriceGhs: 160,
    isPreOrder: true,
    preOrderBatch: 'Custom Bench Order',
    estimatedDelivery: 'Handcrafted to order in 3–5 business days',
    status: 'active',
    featured: false,
    badge: 'CUSTOM STAMPED',
    shortDescription: 'Solid hammered brass cuff stamped with your Ghanaian day-name (Monday to Sunday) and its sacred ancestral attribute. Personalized on the inner band.',
    description: `Every child born in Ghana receives a "Day-Name" derived from the day of the week they arrived on earth, corresponding to a guardian spirit and intrinsic life strength:
• Monday: Kojo / Adwoa (Peacemaker)
• Tuesday: Kwabena / Abena (Warrior & Passionate)
• Wednesday: Kwaku / Akua (Champion & Victor)
• Thursday: Yaw / Yaa (Courageous Explorer)
• Friday: Kofi / Afia (Wanderer & Visionary)
• Saturday: Kwame / Ama (Ancient Wisdom & Architecture)
• Sunday: Kwasi / Akosua (Child of Spiritual Radiance)

Custom stamped by hand in Kumasi using vintage steel letter punches. Finished with softened comfort edges.`,
    images: {
      front: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Hand-stamped individual steel punch typography',
      'Solid architectural brass (12mm band width)',
      'Adjustable open-gap cuff design',
      'Includes illustrated Akan day-name soul scroll in box'
    ],
    jewelrySpecs: {
      material: 'Solid Brass Band',
      dimensions: 'Width 12mm | Thickness 2mm | Inner diameter 65mm adjustable',
      weightGrams: 28.0,
      origin: 'Kumasi / Accra, Ghana'
    },
    careInstructions: [
      'Gently adjust sizing with two hands; avoid violent overbending'
    ],
    sizeGuide: [
      { size: 'Medium (Adjustable)', notes: 'Fits wrists measuring 6.0" to 7.5".' }
    ],
    variants: [
      { id: 'var-cuff-day-std', size: 'Adjustable', color: 'Gilded Brass', inStock: true, stockQuantity: 99 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 3,
    customizationAvailable: true,
    customizationPlaceholder: 'e.g. Kofi (Friday) or Abena (Tuesday)',
    occasions: ['Birthday Celebration', 'Diaspora Roots Tour', 'Self-Empowerment'],
    sku: 'HGH-JWL-PRS-012'
  },

  // =========================================================================
  // 5. JEWELRY GIFTS
  // =========================================================================
  {
    id: 'jewel-13',
    slug: 'royal-ghanaian-bridal-kente-bead-suite',
    name: 'Royal Ghanaian Traditional Wedding Bead & Gold-Finish Suite',
    subtitle: 'Complete 4-Piece Keepsake Bridal Suite in Velvet-Lined Cedar Chest',
    category: 'jewelry-accessories',
    subcategory: 'jewelry-gifts',
    jewelryType: 'set',
    priceGhs: 480,
    compareAtPriceGhs: 580,
    isPreOrder: true,
    preOrderBatch: 'Royal Commission Run',
    estimatedDelivery: '5–7 business days master assembly + insured courier',
    status: 'active',
    featured: true,
    badge: 'LUXURY GIFT SUITE',
    shortDescription: 'Exquisite 4-piece ceremonial suite comprising a 5-strand Krobo bead collar, matching drop earrings, bridal cuff, and ornamental hairpin. Presented in an embossed cedar gift chest.',
    description: `Created for unforgettable traditional Ghanaian weddings (Knocking ceremony / Engagement) and milestone royal celebrations. This 4-piece master suite is color-matched to complement authentic Kente cloth and royal brocade.

Included in the velvet-lined cedar keepsake chest:
1. Five-Strand Krobo & Brass Grand Collar Necklace
2. Tiered Krobo Chandelier Drop Earrings
3. Dual-Layered Beaded Wristlet with Akan Sun Centerpiece
4. Hand-Forged Brass Traditional Bridal Hairpin (Tekuwa)

Every set includes an embossed personalized blessing scroll handwritten in calligraphy by our Accra calligrapher.`,
    images: {
      front: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
      studio: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Complete 4-piece coordinated royal bridal suite',
      'Authentic Krobo glass beads with hand-cast Akan brass regalia',
      'Presented in a velvet-lined natural wood heirloom keepsake chest',
      'Includes personalized congratulatory calligraphy scroll',
      'Transit insurance and tamper-evident luxury sealing included'
    ],
    jewelrySpecs: {
      material: 'Krobo Fired Glass, Cast Brass & Gold Finish',
      dimensions: 'Collar inner 17", outer 24" | Earrings 60mm drop | Box 25cm × 18cm × 8cm',
      weightGrams: 285.0,
      origin: 'Somanya / Kumasi / Accra, Ghana'
    },
    careInstructions: [
      'Store each component in its dedicated velvet chest compartment',
      'Wipe metal accents with jewelry polishing cloth after ceremonial wear'
    ],
    sizeGuide: [
      { size: 'Bridal Set (Universal)', notes: 'Necklace has a 3-inch extender to fit high-neck bridal kente or off-shoulder gowns.' }
    ],
    variants: [
      { id: 'var-gift-bridal-gold', size: 'Universal Set', color: 'Royal Gold & Emerald Beads', inStock: true, stockQuantity: 6 },
      { id: 'var-gift-bridal-cobalt', size: 'Universal Set', color: 'Royal Gold & Cobalt Beads', inStock: true, stockQuantity: 5 }
    ],
    isMadeToOrder: true,
    productionLeadTimeDays: 6,
    customizationAvailable: true,
    customizationPlaceholder: 'Optional bride & groom names for wedding scroll',
    occasions: ['Traditional Wedding', 'Engagement Ceremony', 'Royal Anniversary', 'Luxury Keepsake'],
    sku: 'HGH-JWL-GFT-013'
  },
  {
    id: 'jewel-14',
    slug: 'adinkra-lovers-duet-anniversary-gift-set',
    name: 'Adinkra Love & Unity (Akoma & Osram) Anniversary Gift Set',
    subtitle: 'Matching His & Hers Artisan Bracelets with Interlocking Charms',
    category: 'jewelry-accessories',
    subcategory: 'jewelry-gifts',
    jewelryType: 'set',
    priceGhs: 210,
    compareAtPriceGhs: 260,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: false,
    badge: 'ANNIVERSARY DUET',
    shortDescription: 'Pair of complementary his & hers artisan bracelets featuring Akoma (The Heart) and Osram (The Moon) hand-cast bronze charms with natural onyx and Krobo earth beads.',
    description: `A celebrated anniversary and relationship gift. The set unites two complementary bracelets designed to harmonize:
• Hers: Delicate 8mm Krobo terracotta and rose quartz beads with a polished Akoma (Heart) charm.
• His: Substantial 10mm matte black onyx beads with a hand-chiseled Akan moon and sun talisman.

Packaged together in our signature dual-compartment Hangout GH gift box with an accompanying story card explaining the Akan philosophy of enduring love and mutual respect.`,
    images: {
      front: 'https://images.unsplash.com/photo-1611591475155-42e9fba5ce55?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=900&q=80',
      packaging: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Two complementary his & hers handcrafted bracelets',
      'Akoma (Heart) & Osram (Moon/Patience) Akan cast charms',
      'Heavy-gauge 1.0mm silicone stretch cord for seamless wear',
      'Dual-compartment magnetic gift presentation box with gold foil seal'
    ],
    jewelrySpecs: {
      material: 'Matte Onyx, Krobo Fired Glass, Rose Quartz & Brass',
      dimensions: 'Hers: 6.75" inner circumference | His: 7.5" inner circumference',
      weightGrams: 52.0,
      origin: 'Accra, Ghana'
    },
    careInstructions: [
      'Roll gently over hands to preserve elastic longevity',
      'Keep away from harsh swimming pool chlorine'
    ],
    sizeGuide: [
      { size: 'Matching Pair (Standard)', notes: 'Includes Hers (Medium 6.75") and His (Large 7.5").' }
    ],
    variants: [
      { id: 'var-duet-std', size: 'Matching Pair', color: 'Terracotta & Matte Onyx', inStock: true, stockQuantity: 18 }
    ],
    occasions: ['Wedding Anniversary', 'Valentine\'s Day', 'Relationship Milestone', 'Couples Gift'],
    sku: 'HGH-JWL-GFT-014'
  },
  {
    id: 'jewel-15',
    slug: 'krobo-sunrise-celebration-birthday-gift-box',
    name: 'Krobo Sunrise Celebration Birthday Jewelry Gift Box',
    subtitle: 'Curated 3-Piece Birthday Set: Beaded Drops, Charm Choker & Artisan Care Cloth',
    category: 'jewelry-accessories',
    subcategory: 'jewelry-gifts',
    jewelryType: 'set',
    priceGhs: 240,
    compareAtPriceGhs: 295,
    isPreOrder: false,
    estimatedDelivery: 'Dispatches within 2 business days',
    status: 'active',
    featured: false,
    badge: 'BIRTHDAY FAVORITE',
    shortDescription: 'The perfect birthday surprise. Includes vibrant Krobo mosaic drop earrings, a matching 18K gold-finished sun charm pendant, and an artisan polishing cloth in a luxury gift box.',
    description: `Curated to make someone feel deeply loved, cherished, and radiant on their birthday. The Krobo Sunrise gift box coordinates our bestselling cobalt and citrine mosaic earrings with an exquisite 18K gold-finished sun disc necklace.

Also includes our signature reusable linen jewelry travel roll and a handwritten custom birthday card penned with your custom dedication.`,
    images: {
      front: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
      lifestyle: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
      macroDetail: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80'
    },
    features: [
      'Coordinated necklace and earring ensemble in ready-to-gift box',
      'Includes personalized handwritten birthday greeting card',
      'Includes travel linen jewelry pouch and care guide',
      'Dispatched with luxury gold-stamped Hangout GH gift ribbon'
    ],
    jewelrySpecs: {
      material: 'Krobo Glass, 18K Gold Plated Brass & Surgical Steel',
      dimensions: 'Necklace 18" + 2" | Earrings 52mm drop | Box 16cm × 16cm',
      weightGrams: 42.0,
      origin: 'Krobo Odumase & Accra, Ghana'
    },
    careInstructions: [
      'Wipe with the enclosed care cloth after each use'
    ],
    sizeGuide: [
      { size: 'Universal Gift Box', notes: 'Necklace has 2-inch extender; earrings are lightweight standard drop.' }
    ],
    variants: [
      { id: 'var-bday-box', size: 'Universal Set', color: 'Sunrise Amber & Gold', inStock: true, stockQuantity: 20 }
    ],
    customizationAvailable: true,
    customizationPlaceholder: 'Add your birthday message to recipient (Optional)',
    occasions: ['Birthday Celebration', 'Congratulations', 'Mother\'s Day', 'Just Because'],
    sku: 'HGH-JWL-GFT-015'
  }
];

export const SHIPPING_ZONES: ShippingZone[] = [
  // --- GHANA DOMESTIC ZONES ---
  {
    id: 'ship-accra',
    name: 'Greater Accra Express Courier',
    region: 'Greater Accra, Ghana',
    feeGhs: 25,
    estimatedDays: '1–2 business days post-batch production',
    description: 'Direct doorstep delivery via vetted dispatch rider across Accra, Tema, Madina, Kasoa, and Spintex.',
    isInternational: false,
    courierPartner: 'Hangout GH Express Dispatch'
  },
  {
    id: 'ship-inter-regional',
    name: 'Inter-Regional Ghana Courier / Parcel',
    region: 'All Other Ghana Regions',
    feeGhs: 40,
    estimatedDays: '2–4 business days post-batch production',
    description: 'Secured tracked parcel dispatch to Kumasi, Takoradi, Cape Coast, Tamale, Sunyani, Ho, and nationwide pickup terminals.',
    isInternational: false,
    courierPartner: 'VIP / OA Secured Terminal Parcel Network'
  },
  {
    id: 'ship-pickup',
    name: 'Hangout GH Media Hub Self-Pickup',
    region: 'Accra Hub, Ghana',
    feeGhs: 0,
    estimatedDays: 'Ready on batch completion notification',
    description: 'Free self-collection at our designated editorial distribution desk in Accra (identification & order code required).',
    isInternational: false,
    courierPartner: 'Direct Desk Pickup'
  },

  // --- INTERNATIONAL SHIPPING ZONES ---
  {
    id: 'ship-africa',
    name: 'Pan-Africa Express Courier (ECOWAS & African Union)',
    region: 'Africa',
    feeGhs: 180,
    estimatedDays: '3–6 business days post-dispatch',
    description: 'Tracked air-cargo dispatch to Nigeria, Kenya, South Africa, Ivory Coast, Rwanda, Senegal, and across Africa via DHL / EMS Africa.',
    isInternational: true,
    courierPartner: 'DHL Express / EMS Pan-Africa'
  },
  {
    id: 'ship-europe',
    name: 'United Kingdom & Europe Express Courier',
    region: 'Europe & UK',
    feeGhs: 280,
    estimatedDays: '3–5 business days post-dispatch',
    description: 'Direct priority air courier with door-to-door tracking to UK, Germany, France, Netherlands, Italy, and EU nations.',
    isInternational: true,
    courierPartner: 'DHL Express / Royal Mail Tracked'
  },
  {
    id: 'ship-north-america',
    name: 'North America Priority Express (USA & Canada)',
    region: 'North America',
    feeGhs: 320,
    estimatedDays: '3–5 business days post-dispatch',
    description: 'Expedited courier directly to all 50 US States, Washington DC, and Canadian provinces with customs clearance tracking.',
    isInternational: true,
    courierPartner: 'DHL Express / FedEx International Priority'
  },
  {
    id: 'ship-middle-east-asia',
    name: 'Asia & Middle East Priority Courier (UAE, Qatar, Japan, etc.)',
    region: 'Asia & Middle East',
    feeGhs: 350,
    estimatedDays: '4–7 business days post-dispatch',
    description: 'Tracked international air freight to Dubai/UAE, Saudi Arabia, China, Japan, Singapore, and across Asia.',
    isInternational: true,
    courierPartner: 'Emirates Post / DHL Express Worldwide'
  },
  {
    id: 'ship-south-america',
    name: 'South America International Courier (Brazil, Colombia, etc.)',
    region: 'South America',
    feeGhs: 380,
    estimatedDays: '5–8 business days post-dispatch',
    description: 'Secured tracked international courier to Brazil, Argentina, Colombia, Chile, and across South America.',
    isInternational: true,
    courierPartner: 'DHL Global Express'
  },
  {
    id: 'ship-oceania',
    name: 'Oceania International Priority (Australia & New Zealand)',
    region: 'Oceania',
    feeGhs: 400,
    estimatedDays: '5–8 business days post-dispatch',
    description: 'Global express air dispatch to Sydney, Melbourne, Brisbane, Auckland, and throughout Oceania.',
    isInternational: true,
    courierPartner: 'DHL Express Worldwide'
  }
];

export const STORE_SETTINGS = {
  storeName: 'HANGOUT GH STORE',
  tagline: 'Represent the Brand. Celebrate African Heritage & Style.',
  currency: 'GH₵',
  currencyCode: 'GHS',
  officialWhatsAppNumber: '0243788601',
  officialWhatsAppInternational: '+233243788601',
  supportEmail: 'store@hangout.gh',
  lowBudgetModelNotice: 'Sustainable Zero-Waste Model: In line with traditional Ghanaian craftsmanship, our apparel and fine jewelry are produced in curated small runs and made-to-order commissions. This eliminates dead inventory, ensures genuine ethical artisan wages, and guarantees uncompromised quality.',
  paystackPublicKey: 'pk_test_hangout_gh_sandbox_preview',
  momoMerchantCode: '0243788601',
  authenticityGuaranteeNotice: 'Precious Metals & Artisan Guarantee: Every piece in our Premium Collection is strictly verified for metallurgical purity and hallmarked. We never label items as genuine gold or silver unless certified through verified assaying.',
  luxuryPackagingDescription: 'Every jewelry order is dispatched in our signature Hangout GH magnetic-closure matte black presentation box with an organic linen travel pouch, gold-foil seal, and numbered Certificate of Provenance.'
};
