import fs from 'fs';
import path from 'path';
import {
  StoreProduct,
  StoreSubcategoryOption,
  StoreJewelryTypeOption
} from '../src/types/store';
import { JEWELRY_SUBCATEGORIES, STORE_PRODUCTS } from '../src/data/storeData';

const DATA_DIR = path.resolve(process.cwd(), 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const SUBCATEGORIES_FILE = path.join(DATA_DIR, 'store_subcategories.json');
const JEWELRY_TYPES_FILE = path.join(DATA_DIR, 'store_jewelry_types.json');
const PRODUCTS_FILE = path.join(DATA_DIR, 'store_products.json');

const SEED_TIMESTAMP = '2026-04-01T00:00:00.000Z';

const DEFAULT_JEWELRY_TYPES: StoreJewelryTypeOption[] = [
  { id: 'jtype-necklace', slug: 'necklace', name: 'Necklace', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-bracelet', slug: 'bracelet', name: 'Bracelet', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-earrings', slug: 'earrings', name: 'Earrings', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-ring', slug: 'ring', name: 'Ring', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-anklet', slug: 'anklet', name: 'Anklet', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-set', slug: 'set', name: 'Suite / Set', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-pendant', slug: 'pendant', name: 'Pendant', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP },
  { id: 'jtype-cufflinks', slug: 'cufflinks', name: 'Cufflinks', active: true, createdAt: SEED_TIMESTAMP, updatedAt: SEED_TIMESTAMP }
];

const DEFAULT_SUBCATEGORIES: StoreSubcategoryOption[] = JEWELRY_SUBCATEGORIES.map(sub => ({
  id: `sub-${sub.slug}`,
  slug: sub.slug,
  name: sub.title,
  tagline: sub.tagline,
  description: sub.description,
  coverImage: sub.coverImage,
  active: true,
  createdAt: SEED_TIMESTAMP,
  updatedAt: SEED_TIMESTAMP
}));

function slugifyName(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `option-${Date.now()}`;
}

function readJsonArray<T>(filePath: string, defaultSeed: T[]): T[] {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultSeed, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(defaultSeed));
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return JSON.parse(JSON.stringify(defaultSeed));
    }
    return parsed;
  } catch {
    return JSON.parse(JSON.stringify(defaultSeed));
  }
}

function writeJsonArray<T>(filePath: string, data: T[]): void {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// =============================
// SUBCATEGORIES CRUD
// =============================

export function getSubcategories(): StoreSubcategoryOption[] {
  return readJsonArray<StoreSubcategoryOption>(SUBCATEGORIES_FILE, DEFAULT_SUBCATEGORIES);
}

export function saveSubcategories(list: StoreSubcategoryOption[]): void {
  writeJsonArray(SUBCATEGORIES_FILE, list);
}

export function createSubcategory(input: {
  name: string;
  tagline?: string;
  description?: string;
  coverImage?: string;
  active?: boolean;
}): { ok: true; item: StoreSubcategoryOption; items: StoreSubcategoryOption[] } | { ok: false; status: number; error: string } {
  const cleanName = (input.name || '').trim();
  if (!cleanName) {
    return { ok: false, status: 400, error: 'Subcategory name is required.' };
  }

  const list = getSubcategories();
  if (list.some(item => item.name.trim().toLowerCase() === cleanName.toLowerCase())) {
    return { ok: false, status: 409, error: `A subcategory named "${cleanName}" already exists.` };
  }

  let candidateSlug = slugifyName(cleanName);
  let suffix = 2;
  while (list.some(item => item.slug === candidateSlug)) {
    candidateSlug = `${slugifyName(cleanName)}-${suffix++}`;
  }

  const now = new Date().toISOString();
  const created: StoreSubcategoryOption = {
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: candidateSlug,
    name: cleanName,
    tagline: input.tagline?.trim() || `${cleanName} Collection`,
    description: input.description?.trim() || `Curated ${cleanName} pieces handcrafted for the Hangout GH Jewelry & Accessories store.`,
    coverImage: input.coverImage?.trim() || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
    active: input.active !== false,
    createdAt: now,
    updatedAt: now
  };

  const next = [...list, created];
  saveSubcategories(next);
  return { ok: true, item: created, items: next };
}

export function updateSubcategory(
  id: string,
  updates: {
    name?: string;
    tagline?: string;
    description?: string;
    coverImage?: string;
    active?: boolean;
  }
): { ok: true; item: StoreSubcategoryOption; items: StoreSubcategoryOption[] } | { ok: false; status: number; error: string } {
  const list = getSubcategories();
  const idx = list.findIndex(item => item.id === id);
  if (idx < 0) {
    return { ok: false, status: 404, error: 'Subcategory not found.' };
  }

  const current = list[idx];
  const nextName = updates.name !== undefined ? updates.name.trim() : current.name;
  if (!nextName) {
    return { ok: false, status: 400, error: 'Subcategory name cannot be empty.' };
  }

  if (list.some(item => item.id !== id && item.name.trim().toLowerCase() === nextName.toLowerCase())) {
    return { ok: false, status: 409, error: `Another subcategory named "${nextName}" already exists.` };
  }

  const updated: StoreSubcategoryOption = {
    ...current,
    name: nextName,
    tagline: updates.tagline !== undefined ? updates.tagline.trim() : current.tagline,
    description: updates.description !== undefined ? updates.description.trim() : current.description,
    coverImage: updates.coverImage !== undefined ? updates.coverImage.trim() : current.coverImage,
    active: updates.active !== undefined ? Boolean(updates.active) : current.active,
    updatedAt: new Date().toISOString()
  };

  const next = list.map((item, i) => (i === idx ? updated : item));
  saveSubcategories(next);
  return { ok: true, item: updated, items: next };
}

export function deleteSubcategory(
  id: string,
  reassignToSlug?: string
):
  | { ok: true; items: StoreSubcategoryOption[]; products: StoreProduct[]; reassignedCount: number }
  | { ok: false; status: number; error: string; requiresReassignment?: boolean; affectedCount?: number; affectedProducts?: Array<{ id: string; name: string }> } {
  const list = getSubcategories();
  const target = list.find(item => item.id === id);
  if (!target) {
    return { ok: false, status: 404, error: 'Subcategory not found.' };
  }

  const products = getBackendStoreProducts();
  const affected = products.filter(p => p.category === 'jewelry-accessories' && p.subcategory === target.slug);

  if (affected.length > 0) {
    if (!reassignToSlug || reassignToSlug === target.slug) {
      return {
        ok: false,
        status: 409,
        error: `Cannot delete "${target.name}" because it is assigned to ${affected.length} product(s). Please choose a replacement subcategory first.`,
        requiresReassignment: true,
        affectedCount: affected.length,
        affectedProducts: affected.map(p => ({ id: p.id, name: p.name }))
      };
    }

    const replacement = list.find(item => item.slug === reassignToSlug && item.id !== id);
    if (!replacement) {
      return { ok: false, status: 400, error: 'Selected replacement subcategory does not exist.' };
    }

    const updatedProducts = products.map(p =>
      p.category === 'jewelry-accessories' && p.subcategory === target.slug
        ? { ...p, subcategory: replacement.slug }
        : p
    );
    saveBackendStoreProducts(updatedProducts);
  }

  const next = list.filter(item => item.id !== id);
  saveSubcategories(next);
  return {
    ok: true,
    items: next,
    products: getBackendStoreProducts(),
    reassignedCount: affected.length
  };
}

// =============================
// JEWELRY TYPES CRUD
// =============================

export function getJewelryTypes(): StoreJewelryTypeOption[] {
  return readJsonArray<StoreJewelryTypeOption>(JEWELRY_TYPES_FILE, DEFAULT_JEWELRY_TYPES);
}

export function saveJewelryTypes(list: StoreJewelryTypeOption[]): void {
  writeJsonArray(JEWELRY_TYPES_FILE, list);
}

export function createJewelryType(input: {
  name: string;
  active?: boolean;
}): { ok: true; item: StoreJewelryTypeOption; items: StoreJewelryTypeOption[] } | { ok: false; status: number; error: string } {
  const cleanName = (input.name || '').trim();
  if (!cleanName) {
    return { ok: false, status: 400, error: 'Jewelry type name is required.' };
  }

  const list = getJewelryTypes();
  if (list.some(item => item.name.trim().toLowerCase() === cleanName.toLowerCase())) {
    return { ok: false, status: 409, error: `A jewelry type named "${cleanName}" already exists.` };
  }

  let candidateSlug = slugifyName(cleanName);
  let suffix = 2;
  while (list.some(item => item.slug === candidateSlug)) {
    candidateSlug = `${slugifyName(cleanName)}-${suffix++}`;
  }

  const now = new Date().toISOString();
  const created: StoreJewelryTypeOption = {
    id: `jtype-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: candidateSlug,
    name: cleanName,
    active: input.active !== false,
    createdAt: now,
    updatedAt: now
  };

  const next = [...list, created];
  saveJewelryTypes(next);
  return { ok: true, item: created, items: next };
}

export function updateJewelryType(
  id: string,
  updates: { name?: string; active?: boolean }
): { ok: true; item: StoreJewelryTypeOption; items: StoreJewelryTypeOption[] } | { ok: false; status: number; error: string } {
  const list = getJewelryTypes();
  const idx = list.findIndex(item => item.id === id);
  if (idx < 0) {
    return { ok: false, status: 404, error: 'Jewelry type not found.' };
  }

  const current = list[idx];
  const nextName = updates.name !== undefined ? updates.name.trim() : current.name;
  if (!nextName) {
    return { ok: false, status: 400, error: 'Jewelry type name cannot be empty.' };
  }

  if (list.some(item => item.id !== id && item.name.trim().toLowerCase() === nextName.toLowerCase())) {
    return { ok: false, status: 409, error: `Another jewelry type named "${nextName}" already exists.` };
  }

  const updated: StoreJewelryTypeOption = {
    ...current,
    name: nextName,
    active: updates.active !== undefined ? Boolean(updates.active) : current.active,
    updatedAt: new Date().toISOString()
  };

  const next = list.map((item, i) => (i === idx ? updated : item));
  saveJewelryTypes(next);
  return { ok: true, item: updated, items: next };
}

export function deleteJewelryType(
  id: string,
  reassignToSlug?: string
):
  | { ok: true; items: StoreJewelryTypeOption[]; products: StoreProduct[]; reassignedCount: number }
  | { ok: false; status: number; error: string; requiresReassignment?: boolean; affectedCount?: number; affectedProducts?: Array<{ id: string; name: string }> } {
  const list = getJewelryTypes();
  const target = list.find(item => item.id === id);
  if (!target) {
    return { ok: false, status: 404, error: 'Jewelry type not found.' };
  }

  const products = getBackendStoreProducts();
  const affected = products.filter(p => p.category === 'jewelry-accessories' && p.jewelryType === target.slug);

  if (affected.length > 0) {
    if (!reassignToSlug || reassignToSlug === target.slug) {
      return {
        ok: false,
        status: 409,
        error: `Cannot delete "${target.name}" because it is assigned to ${affected.length} product(s). Please choose a replacement jewelry type first.`,
        requiresReassignment: true,
        affectedCount: affected.length,
        affectedProducts: affected.map(p => ({ id: p.id, name: p.name }))
      };
    }

    const replacement = list.find(item => item.slug === reassignToSlug && item.id !== id);
    if (!replacement) {
      return { ok: false, status: 400, error: 'Selected replacement jewelry type does not exist.' };
    }

    const updatedProducts = products.map(p =>
      p.category === 'jewelry-accessories' && p.jewelryType === target.slug
        ? { ...p, jewelryType: replacement.slug }
        : p
    );
    saveBackendStoreProducts(updatedProducts);
  }

  const next = list.filter(item => item.id !== id);
  saveJewelryTypes(next);
  return {
    ok: true,
    items: next,
    products: getBackendStoreProducts(),
    reassignedCount: affected.length
  };
}

// =============================
// STORE PRODUCTS PERSISTENCE
// =============================

export function getBackendStoreProducts(): StoreProduct[] {
  return readJsonArray<StoreProduct>(PRODUCTS_FILE, STORE_PRODUCTS);
}

export function saveBackendStoreProducts(products: StoreProduct[]): void {
  writeJsonArray(PRODUCTS_FILE, products);
}

function validateJewelrySelections(
  product: StoreProduct,
  existingProduct?: StoreProduct
): string | null {
  if (product.category !== 'jewelry-accessories') return null;

  const subcategories = getSubcategories();
  const jewelryTypes = getJewelryTypes();

  if (!product.subcategory) {
    return 'Please select a Subcategory.';
  }
  const subRecord = subcategories.find(s => s.slug === product.subcategory);
  if (!subRecord) {
    return `Selected subcategory "${product.subcategory}" does not exist or has been deleted.`;
  }
  const isLegacyUnchangedSub = existingProduct && existingProduct.subcategory === product.subcategory;
  if (!subRecord.active && !isLegacyUnchangedSub) {
    return `Subcategory "${subRecord.name}" is inactive and cannot be assigned to products.`;
  }

  if (!product.jewelryType) {
    return 'Please select a Jewelry Type.';
  }
  const typeRecord = jewelryTypes.find(t => t.slug === product.jewelryType);
  if (!typeRecord) {
    return `Selected jewelry type "${product.jewelryType}" does not exist or has been deleted.`;
  }
  const isLegacyUnchangedType = existingProduct && existingProduct.jewelryType === product.jewelryType;
  if (!typeRecord.active && !isLegacyUnchangedType) {
    return `Jewelry Type "${typeRecord.name}" is inactive and cannot be assigned to products.`;
  }

  return null;
}

export function upsertBackendStoreProduct(
  product: StoreProduct
): { ok: true; product: StoreProduct; products: StoreProduct[] } | { ok: false; status: number; error: string } {
  const list = getBackendStoreProducts();
  const existing = list.find(p => p.id === product.id);

  const validationError = validateJewelrySelections(product, existing);
  if (validationError) {
    return { ok: false, status: 400, error: validationError };
  }

  let next: StoreProduct[];
  if (existing) {
    next = list.map(p => (p.id === product.id ? product : p));
  } else {
    next = [product, ...list];
  }
  saveBackendStoreProducts(next);
  return { ok: true, product, products: next };
}

export function deleteBackendStoreProduct(
  id: string
): { ok: true; products: StoreProduct[] } | { ok: false; status: number; error: string } {
  const list = getBackendStoreProducts();
  if (!list.some(p => p.id === id)) {
    return { ok: false, status: 404, error: 'Product not found.' };
  }
  const next = list.filter(p => p.id !== id);
  saveBackendStoreProducts(next);
  return { ok: true, products: next };
}
