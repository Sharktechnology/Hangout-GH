import {
  StoreProduct,
  StoreSubcategoryOption,
  StoreJewelryTypeOption
} from '../types/store';
import { saveStoreProducts } from './storageService';

export interface DeleteReassignmentConflict {
  requiresReassignment: true;
  error: string;
  affectedCount: number;
  affectedProducts: Array<{ id: string; name: string }>;
}

export type DeleteAttributeResult<T> =
  | { ok: true; items: T[]; products: StoreProduct[]; reassignedCount: number }
  | { ok: false; status: number; error: string; conflict?: DeleteReassignmentConflict };

export function dispatchStoreSync(products: StoreProduct[]): void {
  saveStoreProducts(products);
  window.dispatchEvent(new CustomEvent('hangout_store_updated', { detail: products }));
}

export function dispatchAttributesSync(): void {
  window.dispatchEvent(new CustomEvent('hangout_store_attributes_updated'));
}

// ==========================================
// SUBCATEGORIES API
// ==========================================

export async function fetchStoreSubcategories(): Promise<StoreSubcategoryOption[]> {
  const res = await fetch('/api/store/subcategories');
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to load subcategories.');
  return Array.isArray(data.items) ? data.items : [];
}

export async function createStoreSubcategory(payload: {
  name: string;
  tagline?: string;
  description?: string;
  active?: boolean;
}): Promise<{ item: StoreSubcategoryOption; items: StoreSubcategoryOption[] }> {
  const res = await fetch('/api/store/subcategories', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to add subcategory.');
  dispatchAttributesSync();
  return { item: data.item, items: data.items };
}

export async function updateStoreSubcategory(
  id: string,
  payload: {
    name?: string;
    tagline?: string;
    description?: string;
    active?: boolean;
  }
): Promise<{ item: StoreSubcategoryOption; items: StoreSubcategoryOption[] }> {
  const res = await fetch(`/api/store/subcategories/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to update subcategory.');
  dispatchAttributesSync();
  return { item: data.item, items: data.items };
}

export async function deleteStoreSubcategory(
  id: string,
  reassignTo?: string
): Promise<DeleteAttributeResult<StoreSubcategoryOption>> {
  const res = await fetch(`/api/store/subcategories/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reassignTo ? { reassignTo } : {})
  });
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 409 && data?.requiresReassignment) {
      return {
        ok: false,
        status: 409,
        error: data.error,
        conflict: {
          requiresReassignment: true,
          error: data.error,
          affectedCount: data.affectedCount || 0,
          affectedProducts: data.affectedProducts || []
        }
      };
    }
    return { ok: false, status: res.status, error: data?.error || 'Failed to delete subcategory.' };
  }
  if (Array.isArray(data.products)) {
    dispatchStoreSync(data.products);
  }
  dispatchAttributesSync();
  return {
    ok: true,
    items: data.items || [],
    products: data.products || [],
    reassignedCount: data.reassignedCount || 0
  };
}

// ==========================================
// JEWELRY TYPES API
// ==========================================

export async function fetchStoreJewelryTypes(): Promise<StoreJewelryTypeOption[]> {
  const res = await fetch('/api/store/jewelry-types');
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to load jewelry types.');
  return Array.isArray(data.items) ? data.items : [];
}

export async function createStoreJewelryType(payload: {
  name: string;
  active?: boolean;
}): Promise<{ item: StoreJewelryTypeOption; items: StoreJewelryTypeOption[] }> {
  const res = await fetch('/api/store/jewelry-types', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to add jewelry type.');
  dispatchAttributesSync();
  return { item: data.item, items: data.items };
}

export async function updateStoreJewelryType(
  id: string,
  payload: { name?: string; active?: boolean }
): Promise<{ item: StoreJewelryTypeOption; items: StoreJewelryTypeOption[] }> {
  const res = await fetch(`/api/store/jewelry-types/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to update jewelry type.');
  dispatchAttributesSync();
  return { item: data.item, items: data.items };
}

export async function deleteStoreJewelryType(
  id: string,
  reassignTo?: string
): Promise<DeleteAttributeResult<StoreJewelryTypeOption>> {
  const res = await fetch(`/api/store/jewelry-types/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reassignTo ? { reassignTo } : {})
  });
  const data = await res.json();
  if (!res.ok) {
    if (res.status === 409 && data?.requiresReassignment) {
      return {
        ok: false,
        status: 409,
        error: data.error,
        conflict: {
          requiresReassignment: true,
          error: data.error,
          affectedCount: data.affectedCount || 0,
          affectedProducts: data.affectedProducts || []
        }
      };
    }
    return { ok: false, status: res.status, error: data?.error || 'Failed to delete jewelry type.' };
  }
  if (Array.isArray(data.products)) {
    dispatchStoreSync(data.products);
  }
  dispatchAttributesSync();
  return {
    ok: true,
    items: data.items || [],
    products: data.products || [],
    reassignedCount: data.reassignedCount || 0
  };
}

// ==========================================
// STORE PRODUCTS API
// ==========================================

export async function fetchBackendStoreProducts(): Promise<StoreProduct[]> {
  const res = await fetch('/api/store/products');
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to load store products.');
  const items: StoreProduct[] = Array.isArray(data.items) ? data.items : [];
  dispatchStoreSync(items);
  return items;
}

export async function saveBackendStoreProduct(
  product: StoreProduct,
  isEdit: boolean
): Promise<{ product: StoreProduct; products: StoreProduct[] }> {
  const url = isEdit ? `/api/store/products/${encodeURIComponent(product.id)}` : '/api/store/products';
  const res = await fetch(url, {
    method: isEdit ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to save product.');
  const products: StoreProduct[] = Array.isArray(data.products) ? data.products : [];
  dispatchStoreSync(products);
  return { product: data.product, products };
}

export async function removeBackendStoreProduct(id: string): Promise<StoreProduct[]> {
  const res = await fetch(`/api/store/products/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Failed to delete product.');
  const products: StoreProduct[] = Array.isArray(data.products) ? data.products : [];
  dispatchStoreSync(products);
  return products;
}
