import React, { useState, useEffect } from 'react';
import { CartItem, ShippingZone } from '../../types/store';
import { SHIPPING_ZONES } from '../../data/storeData';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  Clock,
  Sparkles,
  Gem,
  Package
} from 'lucide-react';
import { detectUserCurrency, formatPriceWithCurrency } from '../../services/currencyService';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [selectedZone, setSelectedZone] = useState<ShippingZone>(SHIPPING_ZONES[0]);
  const [userCurrency, setUserCurrency] = useState<string>(detectUserCurrency());

  useEffect(() => {
    const handleCurrencyChanged = (e: any) => {
      if (e.detail) setUserCurrency(e.detail);
    };
    window.addEventListener('hangout_currency_changed', handleCurrencyChanged);
    return () => window.removeEventListener('hangout_currency_changed', handleCurrencyChanged);
  }, []);

  if (!isOpen) return null;

  const subtotalGhs = cart.reduce((acc, item) => acc + item.priceGhs * item.quantity, 0);
  const totalGhs = subtotalGhs + (cart.length > 0 ? selectedZone.feeGhs : 0);
  const hasPreOrder = cart.some(item => item.isPreOrder);
  const hasJewelry = cart.some(item => item.isVerifiedPrecious || item.personalizationText);

  const subtotalObj = formatPriceWithCurrency(subtotalGhs, userCurrency);
  const shippingObj = formatPriceWithCurrency(selectedZone.feeGhs, userCurrency);
  const totalObj = formatPriceWithCurrency(totalGhs, userCurrency);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121316] text-white border-l border-white/10 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FF5A1F]/20 border border-[#FF5A1F]/30 flex items-center justify-center text-[#FF5A1F]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base">Your Shopping Bag</h3>
                <p className="text-xs text-neutral-400 font-mono">
                  {cart.length} {cart.length === 1 ? 'item' : 'items'} · Currency: {userCurrency}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-neutral-200">Your bag is empty</h4>
                  <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                    Explore our official merchandise and Ghanaian jewelry collections.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs transition-colors shadow-md"
                >
                  Explore Store
                </button>
              </div>
            ) : (
              <>
                {/* Pre-Order / Made to order notice */}
                {hasPreOrder && (
                  <div className="p-3.5 rounded-xl bg-orange-950/40 border border-orange-500/30 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-orange-400">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>Artisan Pre-Order / Made-to-Order</span>
                    </div>
                    <p className="text-[11px] text-neutral-300 leading-relaxed">
                      Custom jewelry and apparel are individually crafted in Accra. Dispatches in 3–7 business days post-confirmation.
                    </p>
                  </div>
                )}

                {/* Items List */}
                <div className="space-y-3">
                  {cart.map(item => {
                    const itemObj = formatPriceWithCurrency(item.priceGhs * item.quantity, userCurrency);
                    return (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-xl bg-neutral-900 border border-white/5 flex gap-3.5 items-start"
                      >
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-16 h-16 rounded-lg object-cover bg-black/40 border border-white/5 p-0.5 shrink-0"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-bold text-xs text-white truncate">
                              {item.productName}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-neutral-500 hover:text-red-400 transition-colors p-0.5"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 mt-0.5 flex-wrap">
                            <span>Size: <strong className="text-white">{item.size}</strong></span>
                            {item.color && item.color !== 'Midnight Black' && (
                              <>
                                <span>·</span>
                                <span>{item.color}</span>
                              </>
                            )}
                          </div>

                          {/* Personalization text badge */}
                          {item.personalizationText && (
                            <div className="mt-1 p-1 px-2 rounded bg-amber-950/60 border border-amber-500/20 text-[10px] font-mono text-amber-300 truncate">
                              ✦ Engraving: "{item.personalizationText}" {item.personalizationSymbol && `(${item.personalizationSymbol})`}
                            </div>
                          )}

                          {item.isVerifiedPrecious && (
                            <div className="mt-1 text-[10px] font-mono text-amber-400 flex items-center gap-1">
                              <Gem className="w-3 h-3" />
                              <span>Verified Precious Metal</span>
                            </div>
                          )}

                          <div className="flex items-center justify-between mt-3">
                            <span className="font-mono font-bold text-sm text-[#FF5A1F]">
                              {itemObj.display}
                            </span>

                            <div className="flex items-center bg-neutral-800 rounded-lg border border-white/10 text-xs">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="p-1 hover:text-[#FF5A1F] transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 font-mono font-bold text-xs">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="p-1 hover:text-[#FF5A1F] transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Shipping Zone Selector */}
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-neutral-300">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-orange-400" />
                      <span>Estimated Shipping</span>
                    </span>
                    <span className="font-mono text-[#FF5A1F]">
                      {selectedZone.feeGhs === 0 ? 'FREE' : shippingObj.display}
                    </span>
                  </div>

                  <select
                    value={selectedZone.id}
                    onChange={(e) => {
                      const zone = SHIPPING_ZONES.find(z => z.id === e.target.value);
                      if (zone) setSelectedZone(zone);
                    }}
                    className="w-full bg-neutral-800 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-orange-500 font-mono"
                  >
                    {SHIPPING_ZONES.map(zone => {
                      const zFee = formatPriceWithCurrency(zone.feeGhs, userCurrency);
                      return (
                        <option key={zone.id} value={zone.id} className="bg-neutral-900">
                          {zone.name} ({zone.feeGhs === 0 ? 'FREE' : zFee.display})
                        </option>
                      );
                    })}
                  </select>

                  <p className="text-[10px] text-neutral-400 font-sans">
                    {selectedZone.description}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-neutral-900/90 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold text-white">{subtotalObj.display}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Shipping ({selectedZone.region})</span>
                  <span className="font-mono font-bold text-white">
                    {selectedZone.feeGhs === 0 ? 'FREE' : shippingObj.display}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                  <span>Estimated Total</span>
                  <span className="font-mono text-base text-[#FF5A1F]">{totalObj.display}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-orange-600/25"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Ghana &amp; International Payments Protected via Paystack</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
