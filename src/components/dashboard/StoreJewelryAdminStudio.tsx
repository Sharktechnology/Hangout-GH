import React, { useState, useEffect, useCallback } from 'react';
import {
  StoreProduct,
  JewelrySubcategory,
  JewelryType,
  CustomerOrder,
  ProductVariant,
  StoreSubcategoryOption,
  StoreJewelryTypeOption
} from '../../types/store';
import { 
  getStoreProducts, 
  getCustomerOrders
} from '../../services/storageService';
import { JEWELRY_SUBCATEGORIES } from '../../data/storeData';
import {
  fetchStoreSubcategories,
  createStoreSubcategory,
  updateStoreSubcategory,
  deleteStoreSubcategory,
  fetchStoreJewelryTypes,
  createStoreJewelryType,
  updateStoreJewelryType,
  deleteStoreJewelryType,
  fetchBackendStoreProducts,
  saveBackendStoreProduct,
  removeBackendStoreProduct,
  DeleteReassignmentConflict
} from '../../services/storeAttributesService';
import { 
  ShoppingBag, 
  Gem, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  Eye, 
  Edit3, 
  Trash2, 
  Package, 
  Truck, 
  ArrowUpRight,
  RotateCcw,
  Tag,
  Award,
  Layers,
  Check
} from 'lucide-react';
import { formatPriceWithCurrency } from '../../services/currencyService';

interface StoreJewelryAdminStudioProps {
  onNavigateToProduct?: (slug: string) => void;
  onNavigateToJewelryStore?: () => void;
}

const FALLBACK_SUBCATEGORIES: StoreSubcategoryOption[] = JEWELRY_SUBCATEGORIES.map(sub => ({
  id: `sub-${sub.slug}`,
  slug: sub.slug,
  name: sub.title,
  tagline: sub.tagline,
  description: sub.description,
  coverImage: sub.coverImage,
  active: true,
  createdAt: '',
  updatedAt: ''
}));

const FALLBACK_JEWELRY_TYPES: StoreJewelryTypeOption[] = [
  { id: 'jtype-necklace', slug: 'necklace', name: 'Necklace', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-bracelet', slug: 'bracelet', name: 'Bracelet', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-earrings', slug: 'earrings', name: 'Earrings', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-ring', slug: 'ring', name: 'Ring', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-anklet', slug: 'anklet', name: 'Anklet', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-set', slug: 'set', name: 'Suite / Set', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-pendant', slug: 'pendant', name: 'Pendant', active: true, createdAt: '', updatedAt: '' },
  { id: 'jtype-cufflinks', slug: 'cufflinks', name: 'Cufflinks', active: true, createdAt: '', updatedAt: '' }
];

export const StoreJewelryAdminStudio: React.FC<StoreJewelryAdminStudioProps> = ({
  onNavigateToProduct,
  onNavigateToJewelryStore
}) => {
  const [products, setProducts] = useState<StoreProduct[]>(getStoreProducts());
  const [orders, setOrders] = useState<CustomerOrder[]>(getCustomerOrders());
  const [subcategories, setSubcategories] = useState<StoreSubcategoryOption[]>(FALLBACK_SUBCATEGORIES);
  const [jewelryTypes, setJewelryTypes] = useState<StoreJewelryTypeOption[]>(FALLBACK_JEWELRY_TYPES);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcategoryFilter, setSelectedSubcategoryFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [onlyPrecious, setOnlyPrecious] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'inventory' | 'orders' | 'attributes' | 'verification-guide'>('inventory');

  // Product Categories & Attributes Management State
  const [attrTab, setAttrTab] = useState<'subcategories' | 'jewelry-types'>('subcategories');
  const [attrSearch, setAttrSearch] = useState('');
  const [attrError, setAttrError] = useState<string | null>(null);
  const [attrSubmitting, setAttrSubmitting] = useState(false);

  // Add/Edit Attribute Form State
  const [isAddingSubcategory, setIsAddingSubcategory] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubTagline, setNewSubTagline] = useState('');
  const [editingSubId, setEditingSubId] = useState<string | null>(null);
  const [editingSubName, setEditingSubName] = useState('');
  const [editingSubTagline, setEditingSubTagline] = useState('');

  const [isAddingType, setIsAddingType] = useState(false);
  const [newTypeName, setNewTypeName] = useState('');
  const [editingTypeId, setEditingTypeId] = useState<string | null>(null);
  const [editingTypeName, setEditingTypeName] = useState('');

  // Delete Confirmation / Reassignment Modal State
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'subcategory' | 'jewelry-type';
    id: string;
    slug: string;
    name: string;
    affectedProducts: StoreProduct[];
    conflict?: DeleteReassignmentConflict;
  } | null>(null);
  const [reassignTargetSlug, setReassignTargetSlug] = useState<string>('');
  const [deleteBusy, setDeleteBusy] = useState(false);

  // Modal State for Adding/Editing Product
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<StoreProduct | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [productFormError, setProductFormError] = useState<string | null>(null);
  const [isSavingProduct, setIsSavingProduct] = useState(false);

  // New product form fields
  const [formName, setFormName] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formCategory, setFormCategory] = useState<'jewelry-accessories' | 'apparel' | 'headwear' | 'accessories'>('jewelry-accessories');
  const [formSubcategory, setFormSubcategory] = useState<JewelrySubcategory>('african-heritage');
  const [formJewelryType, setFormJewelryType] = useState<JewelryType>('necklace');
  const [formPriceGhs, setFormPriceGhs] = useState<number>(150);
  const [formComparePriceGhs, setFormComparePriceGhs] = useState<number>(180);
  const [formBadge, setFormBadge] = useState('NEW ARRIVAL');
  const [formShortDesc, setFormShortDesc] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formImageFront, setFormImageFront] = useState('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80');
  const [formImageMacro, setFormImageMacro] = useState('');
  const [formImageStudio, setFormImageStudio] = useState('');
  const [formImageLifestyle, setFormImageLifestyle] = useState('');
  const [formImagePackaging, setFormImagePackaging] = useState('');

  // Jewelry specs
  const [formMaterial, setFormMaterial] = useState('Recycled Krobo Glass & Akan Brass');
  const [formBaseMetal, setFormBaseMetal] = useState('Salvaged Brass Alloy');
  const [formFinish, setFormFinish] = useState('Satin Hand-Buffed');
  const [formDimensions, setFormDimensions] = useState('18" Standard Drape');
  const [formWeightGrams, setFormWeightGrams] = useState<number>(35);
  const [formClasp, setFormClasp] = useState('Hand-Cast Brass Hook & Eye');
  const [formOrigin, setFormOrigin] = useState('Krobo Odumase, Ghana');

  // Precious metal verification
  const [formIsVerifiedPrecious, setFormIsVerifiedPrecious] = useState<boolean>(false);
  const [formMetalPurity, setFormMetalPurity] = useState('925 Sterling Silver');
  const [formHallmarkCertId, setFormHallmarkCertId] = useState('GH-ASSAY-2026-');
  const [formAssayAuthority, setFormAssayAuthority] = useState('Ghana Standards Authority & PMMC Assay Testing Lab');

  // Artisan details
  const [formArtisanName, setFormArtisanName] = useState('Gladys Tetteh & Krobo Beadmakers');
  const [formWorkshop, setFormWorkshop] = useState('Odumase Heritage Glassworks');
  const [formRegion, setFormRegion] = useState('Eastern Region, Ghana');
  const [formCraftMethod, setFormCraftMethod] = useState('Clay kiln melting using recycled bottle glass powder.');
  const [formCulturalStory, setFormCulturalStory] = useState('Traditional Akan and Krobo ceremonial adornment signifying spiritual protection.');

  // Made to order & Customization
  const [formIsMadeToOrder, setFormIsMadeToOrder] = useState<boolean>(true);
  const [formLeadTimeDays, setFormLeadTimeDays] = useState<number>(4);
  const [formCustomizationAvailable, setFormCustomizationAvailable] = useState<boolean>(false);
  const [formCustomPlaceholder, setFormCustomPlaceholder] = useState('e.g. Akosua or Kwame');

  // Variations
  const [formVariants, setFormVariants] = useState<Array<{ size: string; color: string; inStock: boolean; stockQuantity: number }>>([
    { size: '18"', color: 'Standard Colorway', inStock: true, stockQuantity: 20 },
    { size: '20"', color: 'Standard Colorway', inStock: true, stockQuantity: 15 }
  ]);

  const loadBackendCatalogData = useCallback(async () => {
    try {
      const [subs, types, prods] = await Promise.all([
        fetchStoreSubcategories(),
        fetchStoreJewelryTypes(),
        fetchBackendStoreProducts()
      ]);
      setSubcategories(subs);
      setJewelryTypes(types);
      if (prods.length > 0) {
        setProducts(prods);
      }
    } catch {
      // Fallback already populated in initial state
    }
  }, []);

  useEffect(() => {
    loadBackendCatalogData();
    const handleStoreSync = (e: Event) => {
      const custom = e as CustomEvent;
      if (Array.isArray(custom.detail)) {
        setProducts(custom.detail);
      }
    };
    const handleAttrSync = () => {
      fetchStoreSubcategories().then(setSubcategories).catch(() => {});
      fetchStoreJewelryTypes().then(setJewelryTypes).catch(() => {});
    };
    window.addEventListener('hangout_store_updated', handleStoreSync);
    window.addEventListener('hangout_store_attributes_updated', handleAttrSync);
    return () => {
      window.removeEventListener('hangout_store_updated', handleStoreSync);
      window.removeEventListener('hangout_store_attributes_updated', handleAttrSync);
    };
  }, [loadBackendCatalogData]);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const getSubcategoryName = (slug?: string): string => {
    if (!slug) return '';
    return subcategories.find(s => s.slug === slug)?.name || slug.replace(/-/g, ' ');
  };

  const getJewelryTypeName = (slug?: string): string => {
    if (!slug) return '';
    return jewelryTypes.find(t => t.slug === slug)?.name || slug;
  };

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductFormError(null);
    const firstActiveSub = subcategories.find(s => s.active)?.slug || subcategories[0]?.slug || '';
    const firstActiveType = jewelryTypes.find(t => t.active)?.slug || jewelryTypes[0]?.slug || '';
    setFormName('');
    setFormSlug('');
    setFormSubtitle('');
    setFormCategory('jewelry-accessories');
    setFormSubcategory(firstActiveSub);
    setFormJewelryType(firstActiveType);
    setFormPriceGhs(150);
    setFormComparePriceGhs(190);
    setFormBadge('NEW ARRIVAL');
    setFormShortDesc('Handcrafted Ghanaian adornment featuring indigenous artistry and ethical materials.');
    setFormDesc('Individually shaped and assembled in Ghana honoring century-old techniques.');
    setFormImageFront('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80');
    setFormImageMacro('');
    setFormImageStudio('');
    setFormImagePackaging('');
    setFormMaterial('Krobo Powdered Glass Beads & Brass');
    setFormBaseMetal('Recycled Brass');
    setFormFinish('Natural Satin Finish');
    setFormDimensions('18" Drape (46cm)');
    setFormWeightGrams(42);
    setFormClasp('Brass Hook & Eye Clasp');
    setFormOrigin('Somanya, Eastern Region, Ghana');
    setFormIsVerifiedPrecious(false);
    setFormMetalPurity('');
    setFormHallmarkCertId('');
    setFormIsMadeToOrder(true);
    setFormLeadTimeDays(4);
    setFormCustomizationAvailable(false);
    setFormVariants([
      { size: '18"', color: 'Original Colorway', inStock: true, stockQuantity: 15 },
      { size: '20"', color: 'Original Colorway', inStock: true, stockQuantity: 10 }
    ]);
    setIsModalOpen(true);
  };

  const handleEditProduct = (prod: StoreProduct) => {
    setEditingProduct(prod);
    setProductFormError(null);
    setFormName(prod.name);
    setFormSlug(prod.slug);
    setFormSubtitle(prod.subtitle || '');
    setFormCategory(prod.category);
    setFormSubcategory(prod.subcategory || subcategories.find(s => s.active)?.slug || 'african-heritage');
    setFormJewelryType(prod.jewelryType || jewelryTypes.find(t => t.active)?.slug || 'necklace');
    setFormPriceGhs(prod.priceGhs);
    setFormComparePriceGhs(prod.compareAtPriceGhs || prod.priceGhs);
    setFormBadge(prod.badge || '');
    setFormShortDesc(prod.shortDescription);
    setFormDesc(prod.description);
    setFormImageFront(prod.images.front);
    setFormImageMacro(prod.images.macroDetail || '');
    setFormImageStudio(prod.images.studio || '');
    setFormImagePackaging(prod.images.packaging || '');
    
    // Specs
    setFormMaterial(prod.jewelrySpecs?.material || prod.fabricSpecs?.material || '');
    setFormBaseMetal(prod.jewelrySpecs?.baseMetal || '');
    setFormFinish(prod.jewelrySpecs?.platingOrFinish || '');
    setFormDimensions(prod.jewelrySpecs?.dimensions || '');
    setFormWeightGrams(prod.jewelrySpecs?.weightGrams || 25);
    setFormClasp(prod.jewelrySpecs?.claspType || '');
    setFormOrigin(prod.jewelrySpecs?.origin || 'Ghana');

    // Verification
    setFormIsVerifiedPrecious(prod.preciousMetalVerification?.isVerifiedPrecious || false);
    setFormMetalPurity(prod.preciousMetalVerification?.metalPurity || '');
    setFormHallmarkCertId(prod.preciousMetalVerification?.hallmarkCertificateId || '');

    // Artisan
    setFormArtisanName(prod.artisanInfo?.artisanName || '');
    setFormWorkshop(prod.artisanInfo?.craftWorkshop || '');
    setFormRegion(prod.artisanInfo?.region || '');
    setFormCraftMethod(prod.artisanInfo?.craftMethod || '');
    setFormCulturalStory(prod.artisanInfo?.culturalStory || '');

    // Made to order & Variants
    setFormIsMadeToOrder(prod.isMadeToOrder || false);
    setFormLeadTimeDays(prod.productionLeadTimeDays || 3);
    setFormCustomizationAvailable(prod.customizationAvailable || false);
    setFormCustomPlaceholder(prod.customizationPlaceholder || '');
    setFormVariants(prod.variants.map(v => ({
      size: v.size,
      color: v.color,
      inStock: v.inStock,
      stockQuantity: v.stockQuantity
    })));

    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setProductFormError(null);
    if (!formName.trim()) {
      setProductFormError('Product title is required.');
      return;
    }

    if (formCategory === 'jewelry-accessories') {
      const subRecord = subcategories.find(s => s.slug === formSubcategory);
      if (!subRecord) {
        setProductFormError('Please select a valid Subcategory.');
        return;
      }
      const isSameLegacySub = editingProduct && editingProduct.subcategory === formSubcategory;
      if (!subRecord.active && !isSameLegacySub) {
        setProductFormError(`"${subRecord.name}" is inactive and cannot be assigned. Please select an active subcategory.`);
        return;
      }

      const typeRecord = jewelryTypes.find(t => t.slug === formJewelryType);
      if (!typeRecord) {
        setProductFormError('Please select a valid Jewelry Type.');
        return;
      }
      const isSameLegacyType = editingProduct && editingProduct.jewelryType === formJewelryType;
      if (!typeRecord.active && !isSameLegacyType) {
        setProductFormError(`"${typeRecord.name}" is inactive and cannot be assigned. Please select an active jewelry type.`);
        return;
      }
    }

    const generatedSlug = formSlug.trim() 
      ? formSlug.toLowerCase().replace(/[^a-z0-9]+/g, '-')
      : formName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const updatedVariants: ProductVariant[] = formVariants.map((v, i) => ({
      id: `var-${generatedSlug}-${i}`,
      size: v.size,
      color: v.color,
      inStock: v.inStock,
      stockQuantity: v.stockQuantity
    }));

    const productPayload: StoreProduct = {
      id: editingProduct ? editingProduct.id : `jewel-${Date.now()}`,
      slug: generatedSlug,
      name: formName,
      subtitle: formSubtitle,
      category: formCategory,
      subcategory: formCategory === 'jewelry-accessories' ? formSubcategory : undefined,
      jewelryType: formCategory === 'jewelry-accessories' ? formJewelryType : undefined,
      priceGhs: Number(formPriceGhs),
      compareAtPriceGhs: formComparePriceGhs ? Number(formComparePriceGhs) : undefined,
      isPreOrder: formIsMadeToOrder,
      estimatedDelivery: formIsMadeToOrder 
        ? `${formLeadTimeDays} days handcrafting + 2 business days dispatch`
        : 'Dispatches within 2 business days',
      status: 'active',
      featured: true,
      badge: formBadge || undefined,
      shortDescription: formShortDesc,
      description: formDesc,
      sku: editingProduct ? editingProduct.sku : `HGH-JWL-${Math.floor(100 + Math.random() * 900)}`,
      images: {
        front: formImageFront,
        macroDetail: formImageMacro || undefined,
        studio: formImageStudio || undefined,
        packaging: formImagePackaging || undefined
      },
      features: [
        `Handcrafted with authentic ${formMaterial}`,
        formDimensions ? `Dimensions: ${formDimensions}` : 'Artisan contour drape',
        formIsVerifiedPrecious ? `Assay Verified: ${formMetalPurity}` : 'Hypoallergenic lead-free materials',
        `Crafted in ${formOrigin}`
      ],
      jewelrySpecs: formCategory === 'jewelry-accessories' ? {
        material: formMaterial,
        baseMetal: formBaseMetal,
        platingOrFinish: formFinish,
        dimensions: formDimensions,
        weightGrams: Number(formWeightGrams),
        claspType: formClasp,
        origin: formOrigin
      } : undefined,
      artisanInfo: formArtisanName ? {
        artisanName: formArtisanName,
        craftWorkshop: formWorkshop,
        region: formRegion,
        craftMethod: formCraftMethod,
        culturalStory: formCulturalStory
      } : undefined,
      preciousMetalVerification: formIsVerifiedPrecious ? {
        isVerifiedPrecious: true,
        metalPurity: formMetalPurity || '925 Sterling Silver',
        hallmarkCertificateId: formHallmarkCertId || `GH-ASSAY-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        assayAuthority: formAssayAuthority,
        verificationDate: new Date().toLocaleDateString('en-GB')
      } : undefined,
      isMadeToOrder: formIsMadeToOrder,
      productionLeadTimeDays: Number(formLeadTimeDays),
      customizationAvailable: formCustomizationAvailable,
      customizationPlaceholder: formCustomPlaceholder,
      careInstructions: [
        'Store in the provided Hangout GH padded linen keepsake pouch when not in use',
        'Avoid exposure to harsh perfumes, household bleach, and chlorinated pools',
        'Clean gently using a microfibre polishing cloth'
      ],
      variants: updatedVariants
    };

    setIsSavingProduct(true);
    try {
      const result = await saveBackendStoreProduct(productPayload, Boolean(editingProduct));
      setProducts(result.products);
      if (editingProduct) {
        showToast(`Updated product "${formName}" successfully!`);
      } else {
        showToast(`Created new piece "${formName}" in the Jewelry Department!`);
      }
      setIsModalOpen(false);
    } catch (err: any) {
      setProductFormError(err?.message || 'Failed to save product to database.');
    } finally {
      setIsSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove "${name}" from the store catalog?`)) return;
    try {
      const next = await removeBackendStoreProduct(id);
      setProducts(next);
      showToast(`Removed "${name}" from catalog.`);
    } catch (err: any) {
      showToast(err?.message || 'Failed to delete product.');
    }
  };

  const handleToggleStock = async (prod: StoreProduct) => {
    const updatedVariants = prod.variants.map(v => ({
      ...v,
      inStock: !v.inStock,
      stockQuantity: v.inStock ? 0 : 20
    }));
    const updatedProd: StoreProduct = {
      ...prod,
      variants: updatedVariants,
      status: updatedVariants.some(v => v.inStock) ? 'active' : 'coming-soon'
    };
    try {
      const result = await saveBackendStoreProduct(updatedProd, true);
      setProducts(result.products);
      showToast(`Toggled stock status for "${prod.name}".`);
    } catch (err: any) {
      showToast(err?.message || 'Failed to update stock status.');
    }
  };

  // ==========================================
  // SUBCATEGORY & JEWELRY TYPE MANAGEMENT HANDLERS
  // ==========================================

  const handleCreateSubcategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttrError(null);
    if (!newSubName.trim()) {
      setAttrError('Subcategory name is required.');
      return;
    }
    setAttrSubmitting(true);
    try {
      const res = await createStoreSubcategory({
        name: newSubName.trim(),
        tagline: newSubTagline.trim() || undefined,
        active: true
      });
      setSubcategories(res.items);
      setNewSubName('');
      setNewSubTagline('');
      setIsAddingSubcategory(false);
      showToast(`Added subcategory "${res.item.name}".`);
    } catch (err: any) {
      setAttrError(err?.message || 'Failed to create subcategory.');
    } finally {
      setAttrSubmitting(false);
    }
  };

  const handleSaveEditSubcategory = async (id: string) => {
    setAttrError(null);
    if (!editingSubName.trim()) {
      setAttrError('Subcategory name cannot be empty.');
      return;
    }
    setAttrSubmitting(true);
    try {
      const res = await updateStoreSubcategory(id, {
        name: editingSubName.trim(),
        tagline: editingSubTagline.trim()
      });
      setSubcategories(res.items);
      setEditingSubId(null);
      showToast(`Renamed subcategory to "${res.item.name}".`);
    } catch (err: any) {
      setAttrError(err?.message || 'Failed to update subcategory.');
    } finally {
      setAttrSubmitting(false);
    }
  };

  const handleToggleSubcategoryActive = async (sub: StoreSubcategoryOption) => {
    setAttrError(null);
    try {
      const res = await updateStoreSubcategory(sub.id, { active: !sub.active });
      setSubcategories(res.items);
      showToast(`"${sub.name}" is now ${!sub.active ? 'Active' : 'Inactive'}.`);
    } catch (err: any) {
      setAttrError(err?.message || 'Failed to update status.');
    }
  };

  const handleRequestDeleteSubcategory = (sub: StoreSubcategoryOption) => {
    setAttrError(null);
    const affected = products.filter(p => p.category === 'jewelry-accessories' && p.subcategory === sub.slug);
    const alternatives = subcategories.filter(s => s.id !== sub.id);
    setReassignTargetSlug(alternatives.find(a => a.active)?.slug || alternatives[0]?.slug || '');
    setDeleteTarget({
      kind: 'subcategory',
      id: sub.id,
      slug: sub.slug,
      name: sub.name,
      affectedProducts: affected
    });
  };

  const handleCreateJewelryType = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttrError(null);
    if (!newTypeName.trim()) {
      setAttrError('Jewelry type name is required.');
      return;
    }
    setAttrSubmitting(true);
    try {
      const res = await createStoreJewelryType({ name: newTypeName.trim(), active: true });
      setJewelryTypes(res.items);
      setNewTypeName('');
      setIsAddingType(false);
      showToast(`Added jewelry type "${res.item.name}".`);
    } catch (err: any) {
      setAttrError(err?.message || 'Failed to create jewelry type.');
    } finally {
      setAttrSubmitting(false);
    }
  };

  const handleSaveEditJewelryType = async (id: string) => {
    setAttrError(null);
    if (!editingTypeName.trim()) {
      setAttrError('Jewelry type name cannot be empty.');
      return;
    }
    setAttrSubmitting(true);
    try {
      const res = await updateStoreJewelryType(id, { name: editingTypeName.trim() });
      setJewelryTypes(res.items);
      setEditingTypeId(null);
      showToast(`Renamed jewelry type to "${res.item.name}".`);
    } catch (err: any) {
      setAttrError(err?.message || 'Failed to update jewelry type.');
    } finally {
      setAttrSubmitting(false);
    }
  };

  const handleToggleJewelryTypeActive = async (jt: StoreJewelryTypeOption) => {
    setAttrError(null);
    try {
      const res = await updateStoreJewelryType(jt.id, { active: !jt.active });
      setJewelryTypes(res.items);
      showToast(`"${jt.name}" is now ${!jt.active ? 'Active' : 'Inactive'}.`);
    } catch (err: any) {
      setAttrError(err?.message || 'Failed to update status.');
    }
  };

  const handleRequestDeleteJewelryType = (jt: StoreJewelryTypeOption) => {
    setAttrError(null);
    const affected = products.filter(p => p.category === 'jewelry-accessories' && p.jewelryType === jt.slug);
    const alternatives = jewelryTypes.filter(t => t.id !== jt.id);
    setReassignTargetSlug(alternatives.find(a => a.active)?.slug || alternatives[0]?.slug || '');
    setDeleteTarget({
      kind: 'jewelry-type',
      id: jt.id,
      slug: jt.slug,
      name: jt.name,
      affectedProducts: affected
    });
  };

  const handleConfirmDeleteAttribute = async () => {
    if (!deleteTarget) return;
    setDeleteBusy(true);
    setAttrError(null);
    try {
      const reassign = deleteTarget.affectedProducts.length > 0 ? reassignTargetSlug : undefined;
      if (deleteTarget.kind === 'subcategory') {
        const res = await deleteStoreSubcategory(deleteTarget.id, reassign);
        if (!res.ok) {
          if (res.conflict) {
            setDeleteTarget(prev => (prev ? { ...prev, conflict: res.conflict } : null));
          } else {
            setAttrError(res.error);
          }
          return;
        }
        setSubcategories(res.items);
        setProducts(res.products);
        if (selectedSubcategoryFilter === deleteTarget.slug) {
          setSelectedSubcategoryFilter('all');
        }
        showToast(
          res.reassignedCount > 0
            ? `Deleted "${deleteTarget.name}" and reassigned ${res.reassignedCount} product(s).`
            : `Deleted subcategory "${deleteTarget.name}".`
        );
      } else {
        const res = await deleteStoreJewelryType(deleteTarget.id, reassign);
        if (!res.ok) {
          if (res.conflict) {
            setDeleteTarget(prev => (prev ? { ...prev, conflict: res.conflict } : null));
          } else {
            setAttrError(res.error);
          }
          return;
        }
        setJewelryTypes(res.items);
        setProducts(res.products);
        showToast(
          res.reassignedCount > 0
            ? `Deleted "${deleteTarget.name}" and reassigned ${res.reassignedCount} product(s).`
            : `Deleted jewelry type "${deleteTarget.name}".`
        );
      }
      setDeleteTarget(null);
    } finally {
      setDeleteBusy(false);
    }
  };

  // Filter products
  const displayedProducts = products.filter(p => {
    if (selectedSubcategoryFilter !== 'all') {
      if (selectedSubcategoryFilter === 'jewelry-all') {
        if (p.category !== 'jewelry-accessories') return false;
      } else if (p.subcategory !== selectedSubcategoryFilter) {
        return false;
      }
    }
    if (selectedStatusFilter !== 'all' && p.status !== selectedStatusFilter) {
      return false;
    }
    if (onlyPrecious && !p.preciousMetalVerification?.isVerifiedPrecious) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.name.toLowerCase().includes(q) || 
             p.sku.toLowerCase().includes(q) || 
             p.shortDescription.toLowerCase().includes(q);
    }
    return true;
  });

  const jewelryCount = products.filter(p => p.category === 'jewelry-accessories').length;
  const preciousCount = products.filter(p => p.preciousMetalVerification?.isVerifiedPrecious).length;
  const madeToOrderCount = products.filter(p => p.isMadeToOrder).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Toast Notice */}
      {successToast && (
        <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center justify-between shadow-xl animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast(null)} className="text-emerald-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Top Header & Quick Metrics */}
      <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-mono font-bold">
              <Gem className="w-3.5 h-3.5 text-amber-600" />
              <span>HANGOUT GH STORE &amp; JEWELRY MANAGEMENT</span>
            </div>
            <h2 className="text-2xl font-black font-display text-neutral-900">
              Jewelry &amp; Accessories Administration
            </h2>
            <p className="text-xs text-neutral-500 max-w-xl">
              Control the Ghanaian heritage collections, Krobo beads, verified precious metal assay records, made-to-order turnaround times, and customer orders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onNavigateToJewelryStore && (
              <button
                onClick={onNavigateToJewelryStore}
                className="px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold flex items-center gap-2 transition-colors border border-neutral-300"
              >
                <Eye className="w-4 h-4 text-amber-600" />
                <span>View Jewelry Store</span>
              </button>
            )}

            <button
              onClick={handleOpenAddModal}
              className="px-4 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-orange-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Jewelry Piece</span>
            </button>
          </div>
        </div>

        {/* 4 Metric Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-neutral-100 text-xs">
          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
            <span className="text-neutral-500 block font-mono">Total Store Items</span>
            <span className="text-2xl font-black text-neutral-900 font-display">{products.length}</span>
            <span className="text-[11px] text-neutral-500 block">{jewelryCount} in Jewelry &amp; Accessories</span>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
            <span className="text-amber-800 block font-mono">Assay Verified Pieces</span>
            <span className="text-2xl font-black text-amber-950 font-display">{preciousCount}</span>
            <span className="text-[11px] text-amber-700 block">Certified 925 Silver &amp; 18K Vermeil</span>
          </div>

          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
            <span className="text-neutral-500 block font-mono">Made-to-Order</span>
            <span className="text-2xl font-black text-neutral-900 font-display">{madeToOrderCount}</span>
            <span className="text-[11px] text-neutral-500 block">Small-run artisan commissions</span>
          </div>

          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
            <span className="text-neutral-500 block font-mono">Customer Orders</span>
            <span className="text-2xl font-black text-emerald-600 font-display">{orders.length}</span>
            <span className="text-[11px] text-neutral-500 block">Domestic &amp; Global Deliveries</span>
          </div>
        </div>
      </div>

      {/* Sub Tabs: Inventory vs Orders vs Product Categories & Attributes vs Verification Guidelines */}
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-2">
        <button
          onClick={() => setActiveSubTab('inventory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeSubTab === 'inventory' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900 bg-white'
          }`}
        >
          Product Catalog &amp; Inventory ({products.length})
        </button>

        <button
          onClick={() => setActiveSubTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeSubTab === 'orders' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900 bg-white'
          }`}
        >
          Orders &amp; Shipping Dispatch ({orders.length})
        </button>

        <button
          onClick={() => setActiveSubTab('attributes')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
            activeSubTab === 'attributes' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900 bg-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Product Categories &amp; Attributes</span>
        </button>

        <button
          onClick={() => setActiveSubTab('verification-guide')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeSubTab === 'verification-guide' ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900 bg-white'
          }`}
        >
          Precious Metals Verification Protocol
        </button>
      </div>

      {/* SUBTAB 1: INVENTORY MANAGEMENT */}
      {activeSubTab === 'inventory' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-neutral-500 font-bold uppercase">Filter:</span>
              <select
                value={selectedSubcategoryFilter}
                onChange={(e) => setSelectedSubcategoryFilter(e.target.value)}
                className="bg-neutral-50 border border-neutral-300 rounded-lg px-2.5 py-1.5 text-neutral-900 font-medium focus:outline-none"
              >
                <option value="all">All Departments &amp; Categories</option>
                <option value="jewelry-all">All Jewelry Pieces ({jewelryCount})</option>
                {subcategories.map(sub => (
                  <option key={sub.id} value={sub.slug}>
                    {sub.name}{!sub.active ? ' (Inactive)' : ''}
                  </option>
                ))}
              </select>

              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="bg-neutral-50 border border-neutral-300 rounded-lg px-2.5 py-1.5 text-neutral-900 font-medium focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active Products</option>
                <option value="coming-soon">Coming Soon / Backordered</option>
              </select>

              <button
                onClick={() => setOnlyPrecious(!onlyPrecious)}
                className={`px-3 py-1.5 rounded-lg font-bold border transition-colors flex items-center gap-1.5 ${
                  onlyPrecious ? 'bg-amber-100 border-amber-400 text-amber-900' : 'bg-neutral-50 border-neutral-300 text-neutral-700'
                }`}
              >
                <Gem className="w-3.5 h-3.5 text-amber-600" />
                <span>Assay Verified Only</span>
              </button>
            </div>

            <div className="relative min-w-[220px]">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-300 rounded-lg pl-9 pr-3 py-1.5 text-neutral-900 text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Product Table */}
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Product / Piece</th>
                    <th className="py-3 px-4">Subcategory &amp; Type</th>
                    <th className="py-3 px-4">Materials &amp; Assay</th>
                    <th className="py-3 px-4">Price (GHS)</th>
                    <th className="py-3 px-4">Fulfillment Mode</th>
                    <th className="py-3 px-4">Stock Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {displayedProducts.map(p => {
                    const isJewel = p.category === 'jewelry-accessories';
                    const isPrecious = p.preciousMetalVerification?.isVerifiedPrecious;
                    const inStock = p.variants.some(v => v.inStock && v.stockQuantity > 0);

                    return (
                      <tr key={p.id} className="hover:bg-neutral-50/70 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.images.front}
                              alt={p.name}
                              className="w-10 h-10 rounded-lg object-cover bg-neutral-100 border border-neutral-200 shrink-0"
                            />
                            <div>
                              <strong className="text-neutral-900 block truncate max-w-xs">{p.name}</strong>
                              <span className="text-[10px] font-mono text-neutral-400">{p.sku}</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-mono">
                          {p.subcategory ? (
                            <span className="px-2 py-0.5 rounded bg-orange-50 text-orange-800 text-[10px] font-bold">
                              {getSubcategoryName(p.subcategory)}
                            </span>
                          ) : (
                            <span className="text-neutral-500 uppercase">{p.category}</span>
                          )}
                          {p.jewelryType && (
                            <span className="text-neutral-400 block text-[10px]">Type: {getJewelryTypeName(p.jewelryType)}</span>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="text-neutral-700 block truncate max-w-[160px]">
                            {p.jewelrySpecs?.material || p.fabricSpecs?.material || 'Handcrafted'}
                          </span>
                          {isPrecious && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 font-mono font-bold">
                              <Gem className="w-3 h-3 text-amber-600" />
                              <span>{p.preciousMetalVerification?.hallmarkCertificateId}</span>
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 font-mono font-bold text-neutral-900">
                          GH₵ {p.priceGhs.toFixed(2)}
                        </td>

                        <td className="py-3.5 px-4">
                          {p.isMadeToOrder ? (
                            <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-mono font-medium">
                              Made-to-Order ({p.productionLeadTimeDays || 3}d)
                            </span>
                          ) : (
                            <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono font-medium">
                              In Stock Dispatch
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => handleToggleStock(p)}
                            className={`px-2 py-1 rounded text-[10px] font-bold font-mono transition-colors ${
                              inStock
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-red-100 text-red-800 hover:bg-red-200'
                            }`}
                            title="Click to toggle availability"
                          >
                            {inStock ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {onNavigateToProduct && (
                              <button
                                onClick={() => onNavigateToProduct(p.slug)}
                                className="p-1 text-neutral-500 hover:text-neutral-900 rounded"
                                title="Preview on Frontend"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleEditProduct(p)}
                              className="p-1 text-neutral-500 hover:text-blue-600 rounded"
                              title="Edit Piece"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="p-1 text-neutral-400 hover:text-red-600 rounded"
                              title="Delete from Catalog"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: CUSTOMER ORDERS */}
      {activeSubTab === 'orders' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-center justify-between text-xs">
            <h3 className="font-bold text-neutral-900 font-display">
              Registered Customer Orders ({orders.length})
            </h3>
            <span className="text-neutral-500 font-mono">
              Includes Ghanaian Mobile Money &amp; International Card Transactions
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order Ref</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Destination</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Payment Status</th>
                    <th className="py-3 px-4">Fulfillment Tracking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {orders.map(ord => (
                    <tr key={ord.id} className="hover:bg-neutral-50/70">
                      <td className="py-3 px-4 font-mono font-bold text-orange-600">
                        {ord.orderNumber}
                      </td>
                      <td className="py-3 px-4">
                        <strong className="text-neutral-900 block">{ord.customerName}</strong>
                        <span className="text-[10px] text-neutral-400 font-mono">{ord.phone}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-neutral-800 block">{ord.city}, {ord.country || 'Ghana'}</span>
                        <span className="text-[10px] text-neutral-400 truncate max-w-[150px] block">{ord.address}</span>
                      </td>
                      <td className="py-3 px-4 font-mono">
                        {ord.items.length} item(s)
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-neutral-900">
                        GH₵ {ord.totalGhs.toFixed(2)}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                          ord.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ord.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-neutral-600">
                        {ord.trackingCode || 'Pending assignment'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2.5: PRODUCT CATEGORIES & ATTRIBUTES */}
      {activeSubTab === 'attributes' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-orange-600 block">
                  PRODUCT CATEGORIES &amp; ATTRIBUTES
                </span>
                <h3 className="text-lg font-black font-display text-neutral-900">
                  Manage Jewelry Subcategories &amp; Jewelry Types
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Changes made here save permanently to the database and immediately update the Add New Jewelry Piece form and storefront filters.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAttrTab('subcategories');
                    setAttrError(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    attrTab === 'subcategories' ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  Subcategory Management ({subcategories.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAttrTab('jewelry-types');
                    setAttrError(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    attrTab === 'jewelry-types' ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  Jewelry Type Management ({jewelryTypes.length})
                </button>
              </div>
            </div>

            {attrError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{attrError}</span>
                </div>
                <button type="button" onClick={() => setAttrError(null)} className="text-red-500 hover:text-red-800">✕</button>
              </div>
            )}

            {/* Search & Add New Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="relative min-w-[240px]">
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={attrSearch}
                  onChange={(e) => setAttrSearch(e.target.value)}
                  placeholder={attrTab === 'subcategories' ? 'Search subcategories...' : 'Search jewelry types...'}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-lg pl-9 pr-3 py-2 text-neutral-900 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              {attrTab === 'subcategories' ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingSubcategory(!isAddingSubcategory);
                    setAttrError(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Subcategory</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingType(!isAddingType);
                    setAttrError(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Jewelry Type</span>
                </button>
              )}
            </div>

            {/* A. SUBCATEGORY MANAGEMENT */}
            {attrTab === 'subcategories' && (
              <div className="space-y-4">
                {isAddingSubcategory && (
                  <form onSubmit={handleCreateSubcategory} className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end text-xs">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Subcategory Name *</label>
                      <input
                        type="text"
                        required
                        value={newSubName}
                        onChange={(e) => setNewSubName(e.target.value)}
                        placeholder="e.g. Traditional Ghanaian Jewelry"
                        className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-2 text-neutral-900 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Tagline (Optional)</label>
                      <input
                        type="text"
                        value={newSubTagline}
                        onChange={(e) => setNewSubTagline(e.target.value)}
                        placeholder="e.g. Authentic handcrafted royal collections"
                        className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-2 text-neutral-900 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={attrSubmitting}
                        className="px-4 py-2 rounded-lg bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold disabled:opacity-60"
                      >
                        {attrSubmitting ? 'Saving...' : 'Save Subcategory'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingSubcategory(false);
                          setNewSubName('');
                          setNewSubTagline('');
                        }}
                        className="px-3 py-2 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto border border-neutral-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Subcategory Name</th>
                        <th className="py-3 px-4">Identifier Slug</th>
                        <th className="py-3 px-4">Assigned Products</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {subcategories
                        .filter(s => !attrSearch.trim() || s.name.toLowerCase().includes(attrSearch.toLowerCase()) || s.slug.toLowerCase().includes(attrSearch.toLowerCase()))
                        .map(sub => {
                          const assignedCount = products.filter(p => p.category === 'jewelry-accessories' && p.subcategory === sub.slug).length;
                          const isEditing = editingSubId === sub.id;

                          return (
                            <tr key={sub.id} className="hover:bg-neutral-50/70">
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <div className="space-y-1.5">
                                    <input
                                      type="text"
                                      value={editingSubName}
                                      onChange={(e) => setEditingSubName(e.target.value)}
                                      className="w-full bg-white border border-orange-400 rounded-lg px-2.5 py-1 text-neutral-900 font-bold focus:outline-none"
                                    />
                                    <input
                                      type="text"
                                      value={editingSubTagline}
                                      onChange={(e) => setEditingSubTagline(e.target.value)}
                                      placeholder="Tagline"
                                      className="w-full bg-white border border-neutral-300 rounded-lg px-2.5 py-1 text-neutral-600 text-[11px] focus:outline-none"
                                    />
                                  </div>
                                ) : (
                                  <div>
                                    <strong className="text-neutral-900 block">{sub.name}</strong>
                                    {sub.tagline && <span className="text-[11px] text-neutral-500">{sub.tagline}</span>}
                                  </div>
                                )}
                              </td>
                              <td className="py-3 px-4 font-mono text-neutral-500 text-[11px]">
                                {sub.slug}
                              </td>
                              <td className="py-3 px-4 font-mono font-bold text-neutral-700">
                                {assignedCount} piece(s)
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  type="button"
                                  onClick={() => handleToggleSubcategoryActive(sub)}
                                  className={`px-2.5 py-1 rounded text-[10px] font-bold font-mono transition-colors ${
                                    sub.active
                                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                      : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
                                  }`}
                                  title="Click to toggle Active / Inactive"
                                >
                                  {sub.active ? 'Active' : 'Inactive'}
                                </button>
                              </td>
                              <td className="py-3 px-4 text-right">
                                {isEditing ? (
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleSaveEditSubcategory(sub.id)}
                                      disabled={attrSubmitting}
                                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                                    >
                                      Save
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingSubId(null)}
                                      className="px-2.5 py-1 rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-bold text-[11px]"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingSubId(sub.id);
                                        setEditingSubName(sub.name);
                                        setEditingSubTagline(sub.tagline || '');
                                        setAttrError(null);
                                      }}
                                      className="p-1.5 text-neutral-500 hover:text-blue-600 rounded"
                                      title="Edit Subcategory"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleRequestDeleteSubcategory(sub)}
                                      className="p-1.5 text-neutral-400 hover:text-red-600 rounded"
                                      title="Delete Subcategory"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* B. JEWELRY TYPE MANAGEMENT */}
            {attrTab === 'jewelry-types' && (
              <div className="space-y-4">
                {isAddingType && (
                  <form onSubmit={handleCreateJewelryType} className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row sm:items-end gap-3 text-xs">
                    <div className="flex-1">
                      <label className="block font-bold text-neutral-700 mb-1">Jewelry Type Name *</label>
                      <input
                        type="text"
                        required
                        value={newTypeName}
                        onChange={(e) => setNewTypeName(e.target.value)}
                        placeholder="e.g. Waist Bead, Choker, Bangle, Crown"
                        className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-2 text-neutral-900 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={attrSubmitting}
                        className="px-4 py-2 rounded-lg bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold disabled:opacity-60"
                      >
                        {attrSubmitting ? 'Saving...' : 'Save Jewelry Type'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingType(false);
                          setNewTypeName('');
                        }}
                        className="px-3 py-2 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto border border-neutral-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Jewelry Type Name</th>
                        <th className="py-3 px-4">Identifier Slug</th>
                        <th className="py-3 px-4">Assigned Products</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {jewelryTypes
                        .filter(t => !attrSearch.trim() || t.name.toLowerCase().includes(attrSearch.toLowerCase()) || t.slug.toLowerCase().includes(attrSearch.toLowerCase()))
                        .map(jt => {
                          const assignedCount = products.filter(p => p.category === 'jewelry-accessories' && p.jewelryType === jt.slug).length;
                          const isEditing = editingTypeId === jt.id;

                          return (
                            <tr key={jt.id} className="hover:bg-neutral-50/70">
                              <td className="py-3 px-4">
                                {isEditing ? (
                                  <input
                                    type="text"
                                    value={editingTypeName}
                                    onChange={(e) => setEditingTypeName(e.target.value)}
                                    className="w-full max-w-xs bg-white border border-orange-400 rounded-lg px-2.5 py-1 text-neutral-900 font-bold focus:outline-none"
                                  />
                                ) : (
                                  <strong className="text-neutral-900">{jt.name}</strong>
                                )}
                              </td>
                              <td className="py-3 px-4 font-mono text-neutral-500 text-[11px]">
                                {jt.slug}
                              </td>
                              <td className="py-3 px-4 font-mono font-bold text-neutral-700">
                                {assignedCount} piece(s)
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  type="button"
                                  onClick={() => handleToggleJewelryTypeActive(jt)}
                                  className={`px-2.5 py-1 rounded text-[10px] font-bold font-mono transition-colors ${
                                    jt.active
                                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                      : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
                                  }`}
                                  title="Click to toggle Active / Inactive"
                                >
                                  {jt.active ? 'Active' : 'Inactive'}
                                </button>
                              </td>
                              <td className="py-3 px-4 text-right">
                                {isEditing ? (
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleSaveEditJewelryType(jt.id)}
                                      disabled={attrSubmitting}
                                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                                    >
                                      Save
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingTypeId(null)}
                                      className="px-2.5 py-1 rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-bold text-[11px]"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingTypeId(jt.id);
                                        setEditingTypeName(jt.name);
                                        setAttrError(null);
                                      }}
                                      className="p-1.5 text-neutral-500 hover:text-blue-600 rounded"
                                      title="Edit Jewelry Type"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleRequestDeleteJewelryType(jt)}
                                      className="p-1.5 text-neutral-400 hover:text-red-600 rounded"
                                      title="Delete Jewelry Type"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 3: PRECIOUS METALS VERIFICATION PROTOCOL */}
      {activeSubTab === 'verification-guide' && (
        <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4 text-xs text-neutral-700 leading-relaxed">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-amber-600" />
            <span>Strict Precious Metals Advertising &amp; Assay Policy</span>
          </div>

          <p>
            In strict compliance with editorial accuracy and international precious metal advertising laws:
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Genuine Silver Description:</strong> Only pieces crafted with at least <strong>92.5% pure silver</strong> and stamped with the official "925" hallmark and assay certificate number may be described as "Sterling Silver".
            </li>
            <li>
              <strong>18K Gold Vermeil Description:</strong> Under international legal standards, "Gold Vermeil" requires a genuine <strong>925 Sterling Silver base</strong> with an electroplated layer of at least <strong>2.5 microns thickness</strong> of minimum 18-karat gold. Flash-plated brass or pot metal must NEVER be described as Gold Vermeil.
            </li>
            <li>
              <strong>Brass Adornments:</strong> Hand-cast Akan brass items must be transparently described as recycled brass alloy, celebrating centuries of lost-wax casting without falsely claiming gold composition.
            </li>
          </ul>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-mono text-[11px]">
            Every product tagged with the "Verified Precious Metals" badge will display its official serialized assay certificate ID in the customer view.
          </div>
        </div>
      )}

      {/* PRODUCT CREATION & EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="w-full max-w-3xl my-8 bg-neutral-900 text-white border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Gem className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold font-display text-white">
                  {editingProduct ? `Edit Piece: ${editingProduct.name}` : 'Add New Jewelry & Accessories Piece'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-400 hover:text-white text-sm"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-6 text-xs">
              {/* Basic Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 font-bold mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Somanya Royal Krobo Recycled Glass Bead Necklace"
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">Subcategory *</label>
                  <select
                    required
                    value={formSubcategory}
                    onChange={(e) => setFormSubcategory(e.target.value)}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500 font-bold"
                  >
                    {subcategories
                      .filter(sub => sub.active || (editingProduct && editingProduct.subcategory === sub.slug))
                      .map(sub => (
                        <option key={sub.id} value={sub.slug}>
                          {sub.name}{!sub.active ? ' (Inactive)' : ''}
                        </option>
                      ))}
                    {editingProduct?.subcategory &&
                      !subcategories.some(s => s.slug === editingProduct.subcategory) && (
                        <option value={editingProduct.subcategory}>
                          {editingProduct.subcategory} (Archived)
                        </option>
                      )}
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">Jewelry Type *</label>
                  <select
                    required
                    value={formJewelryType}
                    onChange={(e) => setFormJewelryType(e.target.value)}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  >
                    {jewelryTypes
                      .filter(jt => jt.active || (editingProduct && editingProduct.jewelryType === jt.slug))
                      .map(jt => (
                        <option key={jt.id} value={jt.slug}>
                          {jt.name}{!jt.active ? ' (Inactive)' : ''}
                        </option>
                      ))}
                    {editingProduct?.jewelryType &&
                      !jewelryTypes.some(t => t.slug === editingProduct.jewelryType) && (
                        <option value={editingProduct.jewelryType}>
                          {editingProduct.jewelryType} (Archived)
                        </option>
                      )}
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">Price in Ghana Cedis (GH₵) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formPriceGhs}
                    onChange={(e) => setFormPriceGhs(Number(e.target.value))}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">Compare-At Price (Optional)</label>
                  <input
                    type="number"
                    value={formComparePriceGhs}
                    onChange={(e) => setFormComparePriceGhs(Number(e.target.value))}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 font-bold mb-1">Short Description *</label>
                  <textarea
                    rows={2}
                    required
                    value={formShortDesc}
                    onChange={(e) => setFormShortDesc(e.target.value)}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 font-bold mb-1">Primary Image URL *</label>
                  <input
                    type="url"
                    required
                    value={formImageFront}
                    onChange={(e) => setFormImageFront(e.target.value)}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-orange-500 font-mono text-xs"
                  />
                </div>
              </div>

              {/* Precious Metals Verification Section */}
              <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-amber-300 font-bold uppercase font-mono tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Precious Metal Verification Check</span>
                  </span>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formIsVerifiedPrecious}
                      onChange={(e) => setFormIsVerifiedPrecious(e.target.checked)}
                      className="accent-amber-500"
                    />
                    <span className="text-amber-200 font-bold">Authenticity Verified</span>
                  </label>
                </div>

                {formIsVerifiedPrecious && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-amber-500/20">
                    <div>
                      <label className="block text-neutral-300 font-bold mb-1">Metal Purity Specification</label>
                      <input
                        type="text"
                        value={formMetalPurity}
                        onChange={(e) => setFormMetalPurity(e.target.value)}
                        placeholder="e.g. 925 Sterling Silver or 18K Gold Vermeil (2.5 microns)"
                        className="w-full bg-neutral-800 border border-white/10 rounded-lg px-3 py-1.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-300 font-bold mb-1">Assay Hallmark Certificate ID</label>
                      <input
                        type="text"
                        value={formHallmarkCertId}
                        onChange={(e) => setFormHallmarkCertId(e.target.value)}
                        placeholder="GH-ASSAY-2026-XXXX"
                        className="w-full bg-neutral-800 border border-white/10 rounded-lg px-3 py-1.5 text-white font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Specifications */}
              <div className="p-4 rounded-xl bg-neutral-800/60 border border-white/10 space-y-3">
                <span className="font-bold text-white uppercase font-mono tracking-wider block">
                  Material Composition &amp; Dimensions
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1">Material Composition</label>
                    <input
                      type="text"
                      value={formMaterial}
                      onChange={(e) => setFormMaterial(e.target.value)}
                      placeholder="e.g. Krobo Fired Glass, Akan Brass"
                      className="w-full bg-neutral-900 border border-white/10 rounded-lg px-3 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1">Dimensions</label>
                    <input
                      type="text"
                      value={formDimensions}
                      onChange={(e) => setFormDimensions(e.target.value)}
                      placeholder="e.g. 18 inch drape"
                      className="w-full bg-neutral-900 border border-white/10 rounded-lg px-3 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1">Weight (Grams)</label>
                    <input
                      type="number"
                      value={formWeightGrams}
                      onChange={(e) => setFormWeightGrams(Number(e.target.value))}
                      className="w-full bg-neutral-900 border border-white/10 rounded-lg px-3 py-1.5 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Artisan & Cultural Story */}
              <div className="p-4 rounded-xl bg-neutral-800/60 border border-white/10 space-y-3">
                <span className="font-bold text-white uppercase font-mono tracking-wider block">
                  Artisan Guild &amp; Origin
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-neutral-400 mb-1">Artisan / Collective Name</label>
                    <input
                      type="text"
                      value={formArtisanName}
                      onChange={(e) => setFormArtisanName(e.target.value)}
                      placeholder="e.g. Gladys Tetteh & Krobo Guild"
                      className="w-full bg-neutral-900 border border-white/10 rounded-lg px-3 py-1.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-400 mb-1">Origin &amp; Region in Ghana</label>
                    <input
                      type="text"
                      value={formOrigin}
                      onChange={(e) => setFormOrigin(e.target.value)}
                      placeholder="e.g. Somanya, Eastern Region, Ghana"
                      className="w-full bg-neutral-900 border border-white/10 rounded-lg px-3 py-1.5 text-white"
                    />
                  </div>
                </div>
              </div>

              {productFormError && (
                <div className="p-3 rounded-xl bg-red-950/70 border border-red-500/40 text-red-200 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{productFormError}</span>
                </div>
              )}

              {/* Actions */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingProduct}
                  className="px-6 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold transition-all shadow-lg disabled:opacity-60"
                >
                  {isSavingProduct ? 'Saving...' : editingProduct ? 'Save Modifications' : 'Create Jewelry Piece'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION & RELATIONAL REASSIGNMENT MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white text-neutral-900 border border-neutral-200 rounded-2xl p-6 space-y-4 shadow-2xl text-xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>
                  Delete {deleteTarget.kind === 'subcategory' ? 'Subcategory' : 'Jewelry Type'}: &ldquo;{deleteTarget.name}&rdquo;
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="text-neutral-400 hover:text-neutral-700"
              >
                ✕
              </button>
            </div>

            {deleteTarget.affectedProducts.length > 0 ? (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
                  <strong>Protected Action:</strong> This {deleteTarget.kind === 'subcategory' ? 'subcategory' : 'jewelry type'} is currently assigned to{' '}
                  <strong>{deleteTarget.affectedProducts.length} product(s)</strong>:
                  <ul className="list-disc pl-4 mt-1.5 space-y-0.5 max-h-24 overflow-y-auto text-[11px]">
                    {deleteTarget.affectedProducts.map(p => (
                      <li key={p.id}>{p.name}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <label className="block font-bold text-neutral-800 mb-1">
                    Reassign affected products to before deleting *
                  </label>
                  <select
                    value={reassignTargetSlug}
                    onChange={(e) => setReassignTargetSlug(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-2 text-neutral-900 font-medium focus:outline-none focus:border-orange-500"
                  >
                    <option value="">Select replacement option...</option>
                    {(deleteTarget.kind === 'subcategory'
                      ? subcategories.filter(s => s.id !== deleteTarget.id)
                      : jewelryTypes.filter(t => t.id !== deleteTarget.id)
                    ).map(opt => (
                      <option key={opt.id} value={opt.slug}>
                        {opt.name}{!opt.active ? ' (Inactive)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <p className="text-neutral-600 leading-relaxed">
                No products are currently assigned to <strong>{deleteTarget.name}</strong>. Deleting this option will permanently remove it from the database.
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-neutral-100">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteAttribute}
                disabled={deleteBusy || (deleteTarget.affectedProducts.length > 0 && !reassignTargetSlug)}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold disabled:opacity-50"
              >
                {deleteBusy
                  ? 'Deleting...'
                  : deleteTarget.affectedProducts.length > 0
                    ? 'Reassign & Delete'
                    : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
