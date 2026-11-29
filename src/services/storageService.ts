import { SiteSettings, NewsletterSubscriber } from '../types';
import { StoreProduct, CartItem, CustomerOrder } from '../types/store';
import { DEFAULT_SETTINGS } from '../data/mockData';
import { STORE_PRODUCTS } from '../data/storeData';

const SETTINGS_KEY = 'hangout_gh_site_settings';
const SUBSCRIBERS_KEY = 'hangout_gh_newsletter_subscribers';
const BOOKMARKS_KEY = 'hangout_gh_bookmarks';
const STORE_PRODUCTS_KEY = 'hangout_gh_store_products';
const CART_KEY = 'hangout_gh_cart_items';
const ORDERS_KEY = 'hangout_gh_customer_orders';

export function getSavedSettings(): SiteSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: SiteSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings to localStorage', e);
  }
}

export function getSubscribers(): NewsletterSubscriber[] {
  try {
    const raw = localStorage.getItem(SUBSCRIBERS_KEY);
    if (!raw) {
      return [
        {
          id: 'sub-demo-1',
          email: 'abena.boateng@example.com',
          editions: ['Hangout Daily Brief', 'Hangout Entertainment Weekly'],
          subscribedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
          consentGiven: true
        },
        {
          id: 'sub-demo-2',
          email: 'kwame.ansah@london-creative.org',
          editions: ['Hangout Daily Brief', 'Hangout Africa and Diaspora'],
          subscribedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
          consentGiven: true
        }
      ];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function addSubscriber(email: string, editions: string[]): { success: boolean; message: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    return { success: false, message: 'Please provide a valid email address.' };
  }

  const cleanEmail = email.trim().toLowerCase();
  const current = getSubscribers();

  const existingIndex = current.findIndex(s => s.email.toLowerCase() === cleanEmail);
  if (existingIndex >= 0) {
    // Update existing subscription editions
    const updated = [...current];
    const combinedEditions = Array.from(new Set([...updated[existingIndex].editions, ...editions]));
    updated[existingIndex].editions = combinedEditions;
    localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(updated));
    return { success: true, message: `Your subscription was updated with: ${editions.join(', ')}.` };
  }

  const newSub: NewsletterSubscriber = {
    id: 'sub-' + Date.now(),
    email: cleanEmail,
    editions: editions.length > 0 ? editions : ['Hangout Daily Brief'],
    subscribedAt: new Date().toISOString(),
    consentGiven: true
  };

  const updated = [newSub, ...current];
  localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(updated));
  return { success: true, message: 'Welcome to Hangout GH! Your subscription has been confirmed.' };
}

export function unsubscribe(email: string): boolean {
  const current = getSubscribers();
  const filtered = current.filter(s => s.email.toLowerCase() !== email.trim().toLowerCase());
  localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(filtered));
  return true;
}

export function exportSubscribersToCSV(): string {
  const subs = getSubscribers();
  const header = 'ID,Email,Subscribed Editions,Subscription Date,Consent Verified\n';
  const rows = subs.map(s => `"${s.id}","${s.email}","${s.editions.join(';')}", "${s.subscribedAt}","${s.consentGiven}"`).join('\n');
  return header + rows;
}

export function getBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleBookmark(articleId: string): boolean {
  const current = getBookmarks();
  let updated: string[];
  let isBookmarked: boolean;

  if (current.includes(articleId)) {
    updated = current.filter(id => id !== articleId);
    isBookmarked = false;
  } else {
    updated = [...current, articleId];
    isBookmarked = true;
  }

  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  return isBookmarked;
}

// ==========================================
// STORE PRODUCTS & WOOCOMMERCE INVENTORY
// ==========================================

export function getStoreProducts(): StoreProduct[] {
  try {
    const raw = localStorage.getItem(STORE_PRODUCTS_KEY);
    if (!raw) {
      localStorage.setItem(STORE_PRODUCTS_KEY, JSON.stringify(STORE_PRODUCTS));
      return STORE_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const existingIds = new Set(parsed.map((p: any) => p.id));
      const missingDefaults = STORE_PRODUCTS.filter(p => !existingIds.has(p.id));
      if (missingDefaults.length > 0) {
        const merged = [...parsed, ...missingDefaults];
        localStorage.setItem(STORE_PRODUCTS_KEY, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    }
    return STORE_PRODUCTS;
  } catch {
    return STORE_PRODUCTS;
  }
}

export function saveStoreProducts(products: StoreProduct[]): void {
  try {
    localStorage.setItem(STORE_PRODUCTS_KEY, JSON.stringify(products));
  } catch (e) {
    console.error('Failed to save store products', e);
  }
}

export function updateStoreProduct(updatedProduct: StoreProduct): StoreProduct[] {
  const current = getStoreProducts();
  const next = current.map(p => p.id === updatedProduct.id ? updatedProduct : p);
  saveStoreProducts(next);
  try {
    window.dispatchEvent(new CustomEvent('hangout_store_updated', { detail: next }));
    fetch(`/api/store/products/${encodeURIComponent(updatedProduct.id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProduct)
    }).catch(() => {});
  } catch {}
  return next;
}

// ==========================================
// SHOPPING CART (PERSISTENT & ACCESSIBLE)
// ==========================================

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToCart(newItem: Omit<CartItem, 'id'>): CartItem[] {
  const cart = getCart();
  const existingIndex = cart.findIndex(
    item => item.productId === newItem.productId && item.size === newItem.size && item.color === newItem.color
  );

  let updated: CartItem[];
  if (existingIndex >= 0) {
    updated = [...cart];
    updated[existingIndex].quantity += newItem.quantity;
  } else {
    const item: CartItem = {
      ...newItem,
      id: 'cart-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4)
    };
    updated = [...cart, item];
  }

  try {
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('hangout_cart_updated', { detail: updated }));
  } catch (e) {
    console.error('Failed to update cart', e);
  }
  return updated;
}

export function updateCartQuantity(itemId: string, quantity: number): CartItem[] {
  const cart = getCart();
  let updated: CartItem[];
  if (quantity <= 0) {
    updated = cart.filter(item => item.id !== itemId);
  } else {
    updated = cart.map(item => item.id === itemId ? { ...item, quantity } : item);
  }

  try {
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('hangout_cart_updated', { detail: updated }));
  } catch (e) {
    console.error('Failed to update cart quantity', e);
  }
  return updated;
}

export function removeFromCart(itemId: string): CartItem[] {
  const cart = getCart();
  const updated = cart.filter(item => item.id !== itemId);
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('hangout_cart_updated', { detail: updated }));
  } catch (e) {
    console.error('Failed to remove cart item', e);
  }
  return updated;
}

export function clearCart(): void {
  try {
    localStorage.removeItem(CART_KEY);
    window.dispatchEvent(new CustomEvent('hangout_cart_updated', { detail: [] }));
  } catch (e) {
    console.error('Failed to clear cart', e);
  }
}

// ==========================================
// WOOCOMMERCE CUSTOMER ORDERS & FULFILLMENT
// ==========================================

export function getCustomerOrders(): CustomerOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      // Seed an initial demonstration order for store manager inspection
      const initial: CustomerOrder[] = [
        {
          id: 'ord-1001',
          orderNumber: 'HGH-2026-0042',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
          customerName: 'Kwesi Appiah',
          email: 'kwesi.appiah@creativehub.accra.gh',
          phone: '0244123456',
          deliveryRegion: 'Greater Accra',
          city: 'Accra (East Legon)',
          address: 'Block 4, Boundary Road',
          digitalAddress: 'GA-183-9024',
          notes: 'Please call on arrival at security gate.',
          items: [
            {
              id: 'c-1',
              productId: 'prod-01',
              productSlug: 'hangout-gh-signature-tshirt-black',
              productName: 'Hangout GH Signature T-Shirt',
              productImage: '/store/tshirt-flatlay.jpg',
              size: 'L',
              color: 'Midnight Black',
              priceGhs: 95,
              quantity: 1,
              isPreOrder: true,
              estimatedDelivery: 'Dispatches in 5–7 business days post-batch cutoff'
            }
          ],
          subtotalGhs: 95,
          shippingGhs: 25,
          totalGhs: 120,
          paymentMethod: 'paystack_momo',
          momoNetwork: 'mtn',
          momoNumber: '0244123456',
          paymentStatus: 'paid',
          orderStatus: 'pre_order_queued',
          trackingCode: 'TRK-HGH-ACC-883'
        }
      ];
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function createCustomerOrder(
  orderData: Omit<CustomerOrder, 'id' | 'orderNumber' | 'createdAt'>
): CustomerOrder {
  const currentOrders = getCustomerOrders();
  const count = currentOrders.length + 1043;
  const newOrder: CustomerOrder = {
    ...orderData,
    id: 'ord-' + Date.now(),
    orderNumber: `HGH-2026-${String(count).padStart(4, '0')}`,
    createdAt: new Date().toISOString()
  };

  const updated = [newOrder, ...currentOrders];
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save customer order', e);
  }
  return newOrder;
}

export function updateOrderStatus(
  orderId: string,
  orderStatus: CustomerOrder['orderStatus'],
  paymentStatus?: CustomerOrder['paymentStatus']
): CustomerOrder[] {
  const current = getCustomerOrders();
  const updated = current.map(ord => {
    if (ord.id === orderId) {
      return {
        ...ord,
        orderStatus,
        paymentStatus: paymentStatus || ord.paymentStatus
      };
    }
    return ord;
  });

  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to update order status', e);
  }
  return updated;
}
