import React from 'react';
import { CustomerOrder } from '../../types/store';
import { 
  CheckCircle2, 
  Printer, 
  ShoppingBag, 
  Phone, 
  Clock, 
  Truck, 
  MapPin, 
  ShieldCheck, 
  ArrowRight,
  BookOpen,
  Gem,
  Package,
  Globe
} from 'lucide-react';
import { STORE_SETTINGS } from '../../data/storeData';
import { formatPriceWithCurrency } from '../../services/currencyService';

interface OrderConfirmationViewProps {
  order: CustomerOrder;
  onReturnToStore: () => void;
  onGoHome: () => void;
}

export const OrderConfirmationView: React.FC<OrderConfirmationViewProps> = ({
  order,
  onReturnToStore,
  onGoHome
}) => {
  const handlePrint = () => {
    window.print();
  };

  const currency = order.currencyCode || 'GHS';
  const subtotalObj = formatPriceWithCurrency(order.subtotalGhs, currency);
  const shippingObj = formatPriceWithCurrency(order.shippingGhs, currency);
  const totalObj = formatPriceWithCurrency(order.totalGhs, currency);

  const isInternational = order.country && order.country !== 'Ghana';

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white selection:bg-[#FF5A1F] selection:text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
        {/* Top Brand & Status Card */}
        <div className="p-8 rounded-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 border border-white/10 text-center space-y-4 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Logo Crest */}
          <div className="w-16 h-16 rounded-full bg-black/60 p-2 border border-white/10 mx-auto shadow-xl">
            <img
              src="/hangout-gh-logo.svg"
              alt="Hangout GH Official Emblem"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>ORDER CONFIRMED &amp; REGISTERED</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight pt-2">
              Thank You, {order.customerName}!
            </h1>

            <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto">
              Your order has been officially registered with the Hangout GH Store. An archival confirmation receipt has been generated.
            </p>
          </div>

          {/* Order Number Banner */}
          <div className="p-3.5 rounded-xl bg-neutral-900 border border-white/5 inline-block text-xs font-mono">
            <span className="text-neutral-400">Order Reference: </span>
            <strong className="text-[#FF5A1F] text-sm tracking-wider">{order.orderNumber}</strong>
          </div>
        </div>

        {/* Fulfillment & Batch Timeline */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange-400">
            <Clock className="w-4 h-4" />
            <span>PRODUCTION, CRAFTING &amp; DISPATCH SCHEDULE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-neutral-950 border border-white/5 space-y-1">
              <span className="text-neutral-400 block font-mono">Current Status</span>
              <strong className="text-emerald-400 block font-bold capitalize">
                {order.orderStatus.replace('_', ' ')}
              </strong>
              <p className="text-[11px] text-neutral-500">Scheduled in upcoming artisan fulfillment batch.</p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-white/5 space-y-1">
              <span className="text-neutral-400 block font-mono">Estimated Dispatch</span>
              <strong className="text-white block font-bold">3–7 Business Days</strong>
              <p className="text-[11px] text-neutral-500">Tracked courier notification will be sent via email.</p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-white/5 space-y-1">
              <span className="text-neutral-400 block font-mono">Payment Status</span>
              <strong className="text-cyan-400 block font-bold capitalize">
                {order.paymentStatus === 'paid' ? 'Paid (Verified)' : 'Pending Transfer'}
              </strong>
              <p className="text-[11px] text-neutral-500">{order.paymentMethod.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        {/* Itemized Order Summary */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
          <h3 className="font-bold text-sm uppercase tracking-wider text-white font-mono pb-3 border-b border-white/10">
            Order Items
          </h3>

          <div className="divide-y divide-white/5">
            {order.items.map(item => {
              const itemObj = formatPriceWithCurrency(item.priceGhs * item.quantity, currency);
              return (
                <div key={item.id} className="py-3 flex items-start justify-between text-xs gap-4">
                  <div className="flex items-start gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-12 h-12 rounded-lg object-cover bg-neutral-950 p-0.5 border border-white/5 shrink-0"
                    />
                    <div>
                      <h4 className="font-bold text-white">{item.productName}</h4>
                      <span className="text-[11px] text-neutral-400 font-mono block">
                        Size: {item.size} {item.color && item.color !== 'Midnight Black' && `· ${item.color}`} · Qty: {item.quantity}
                      </span>
                      {item.personalizationText && (
                        <span className="text-[10px] text-amber-300 font-mono block">
                          ✦ Engraved: "{item.personalizationText}" {item.personalizationSymbol && `(${item.personalizationSymbol})`}
                        </span>
                      )}
                      {item.isVerifiedPrecious && (
                        <span className="text-[10px] text-amber-400 font-mono flex items-center gap-1 mt-0.5">
                          <Gem className="w-3 h-3" />
                          <span>Certified Precious Metal</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="font-mono font-bold text-white whitespace-nowrap">
                    {itemObj.display}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-1.5 text-xs">
            <div className="flex justify-between text-neutral-400">
              <span>Subtotal</span>
              <span className="font-mono text-white">{subtotalObj.display}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Shipping ({order.deliveryRegion || order.country || 'Delivery'})</span>
              <span className="font-mono text-white">
                {order.shippingGhs === 0 ? 'FREE' : shippingObj.display}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
              <span>Total Paid</span>
              <span className="font-mono text-[#FF5A1F]">{totalObj.display}</span>
            </div>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
          <h3 className="font-bold text-sm uppercase tracking-wider text-white font-mono pb-3 border-b border-white/10 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-400" />
            <span>Delivery Destination ({order.country || 'Ghana'})</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-neutral-500 block">Recipient:</span>
              <span className="font-bold text-white">{order.customerName}</span>
            </div>

            <div>
              <span className="text-neutral-500 block">Phone / WhatsApp:</span>
              <span className="font-bold text-white font-mono">{order.phone}</span>
            </div>

            <div>
              <span className="text-neutral-500 block">Destination Country:</span>
              <span className="font-bold text-white">{order.country || 'Ghana'}</span>
            </div>

            <div>
              <span className="text-neutral-500 block">City &amp; Region:</span>
              <span className="font-bold text-white">{order.city}, {order.deliveryRegion}</span>
            </div>

            <div className="sm:col-span-2">
              <span className="text-neutral-500 block">Delivery Address:</span>
              <span className="text-neutral-300">{order.address}</span>
            </div>

            {order.postalCode && (
              <div>
                <span className="text-neutral-500 block">Postal / ZIP Code:</span>
                <span className="font-mono font-bold text-white">{order.postalCode}</span>
              </div>
            )}

            {order.digitalAddress && (
              <div>
                <span className="text-neutral-500 block">GhanaPost GPS Digital Address:</span>
                <span className="font-mono font-bold text-orange-400">{order.digitalAddress}</span>
              </div>
            )}

            {order.trackingCode && (
              <div className="sm:col-span-2 pt-2 border-t border-white/5">
                <span className="text-neutral-500 block">Tracking Reference Code:</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">{order.trackingCode}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-300 hover:text-white font-bold text-xs flex items-center gap-2 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-orange-400" />
              <span>Print Receipt</span>
            </button>
            <a
              href={`https://wa.me/233243788601?text=Hello%20Hangout%20GH,%20my%20order%20reference%20is%20${order.orderNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp Support</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onReturnToStore}
              className="px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs transition-colors"
            >
              Return to Store
            </button>
            <button
              onClick={onGoHome}
              className="px-5 py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs transition-colors"
            >
              Back to News
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
