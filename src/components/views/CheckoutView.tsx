import React, { useState } from 'react';
import { CartItem, ShippingZone, CustomerOrder } from '../../types/store';
import { SHIPPING_ZONES, STORE_SETTINGS } from '../../data/storeData';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Smartphone, 
  Lock, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  HelpCircle,
  ChevronRight,
  Sparkles,
  Globe,
  Gem,
  Package
} from 'lucide-react';
import { detectUserCurrency, formatPriceWithCurrency, SUPPORTED_CURRENCIES } from '../../services/currencyService';

interface CheckoutViewProps {
  cart: CartItem[];
  onBackToCart: () => void;
  onOrderComplete: (order: CustomerOrder) => void;
}

export const COUNTRIES = [
  { code: 'GH', name: 'Ghana', isDomestic: true },
  { code: 'NG', name: 'Nigeria', isDomestic: false },
  { code: 'KE', name: 'Kenya', isDomestic: false },
  { code: 'ZA', name: 'South Africa', isDomestic: false },
  { code: 'GB', name: 'United Kingdom', isDomestic: false },
  { code: 'US', name: 'United States', isDomestic: false },
  { code: 'CA', name: 'Canada', isDomestic: false },
  { code: 'DE', name: 'Germany', isDomestic: false },
  { code: 'FR', name: 'France', isDomestic: false },
  { code: 'NL', name: 'Netherlands', isDomestic: false },
  { code: 'AE', name: 'United Arab Emirates', isDomestic: false },
  { code: 'AU', name: 'Australia', isDomestic: false }
];

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cart,
  onBackToCart,
  onOrderComplete
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('Ghana');
  const isDomestic = selectedCountry === 'Ghana';

  // Customer Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'Ghana',
    region: 'Greater Accra',
    city: '',
    address: '',
    postalCode: '',
    digitalAddress: '',
    notes: '',
  });

  const availableZones = SHIPPING_ZONES.filter(z => 
    isDomestic ? !z.isInternational : z.isInternational
  );

  const [selectedZone, setSelectedZone] = useState<ShippingZone>(
    availableZones[0] || SHIPPING_ZONES[0]
  );

  // Update selectedZone whenever country changes
  const handleCountryChange = (countryName: string) => {
    setSelectedCountry(countryName);
    const domestic = countryName === 'Ghana';
    const newZones = SHIPPING_ZONES.filter(z => domestic ? !z.isInternational : z.isInternational);
    
    // Auto-match continental zones
    let matchedZone = newZones[0];
    if (!domestic) {
      if (['United States', 'Canada'].includes(countryName)) {
        matchedZone = newZones.find(z => z.id === 'ship-north-america') || newZones[0];
      } else if (['United Kingdom', 'Germany', 'France', 'Netherlands'].includes(countryName)) {
        matchedZone = newZones.find(z => z.id === 'ship-europe') || newZones[0];
      } else if (['Nigeria', 'Kenya', 'South Africa'].includes(countryName)) {
        matchedZone = newZones.find(z => z.id === 'ship-africa') || newZones[0];
      } else if (['United Arab Emirates'].includes(countryName)) {
        matchedZone = newZones.find(z => z.id === 'ship-middle-east-asia') || newZones[0];
      } else if (['Australia'].includes(countryName)) {
        matchedZone = newZones.find(z => z.id === 'ship-oceania') || newZones[0];
      }
    }
    
    setSelectedZone(matchedZone || SHIPPING_ZONES[0]);
    setFormData(prev => ({ ...prev, country: countryName }));
  };

  const [paymentMethod, setPaymentMethod] = useState<CustomerOrder['paymentMethod']>(
    isDomestic ? 'paystack_momo' : 'paystack_card'
  );
  const [momoNetwork, setMomoNetwork] = useState<'mtn' | 'telecel' | 'at'>('mtn');
  const [momoNumber, setMomoNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Paystack modal simulator state
  const [showPaystackModal, setShowPaystackModal] = useState(false);
  const [ussdStep, setUssdStep] = useState<'authorizing' | 'approved'>('authorizing');

  // Currency
  const [userCurrency, setUserCurrencyState] = useState<string>(detectUserCurrency());

  const subtotalGhs = cart.reduce((acc, item) => acc + item.priceGhs * item.quantity, 0);
  const totalGhs = subtotalGhs + selectedZone.feeGhs;

  const subtotalObj = formatPriceWithCurrency(subtotalGhs, userCurrency);
  const shippingObj = formatPriceWithCurrency(selectedZone.feeGhs, userCurrency);
  const totalObj = formatPriceWithCurrency(totalGhs, userCurrency);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!formData.fullName.trim()) {
      setErrorMessage('Please provide your recipient full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please provide a valid email address for your order confirmation receipt.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 7) {
      setErrorMessage('Please enter a valid telephone / WhatsApp number for dispatch notifications.');
      return;
    }
    if (!formData.address.trim()) {
      setErrorMessage('Please enter your complete delivery street address.');
      return;
    }

    if (paymentMethod === 'paystack_momo' || paymentMethod === 'paystack_card' || paymentMethod === 'international_card') {
      setShowPaystackModal(true);
      setUssdStep('authorizing');
      setTimeout(() => {
        setUssdStep('approved');
        setTimeout(() => {
          finalizeOrder('paid');
        }, 1400);
      }, 2500);
    } else {
      finalizeOrder('pending');
    }
  };

  const finalizeOrder = (paymentStatus: CustomerOrder['paymentStatus']) => {
    setIsProcessing(true);
    const orderData: Omit<CustomerOrder, 'id' | 'orderNumber' | 'createdAt'> = {
      customerName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      country: selectedCountry,
      deliveryRegion: formData.region,
      city: formData.city || formData.region,
      address: formData.address,
      postalCode: formData.postalCode,
      digitalAddress: formData.digitalAddress,
      notes: formData.notes,
      items: cart,
      subtotalGhs,
      shippingGhs: selectedZone.feeGhs,
      totalGhs,
      currencyCode: userCurrency,
      paymentMethod,
      momoNetwork: paymentMethod === 'paystack_momo' ? momoNetwork : undefined,
      momoNumber: momoNumber || formData.phone,
      paymentStatus,
      orderStatus: cart.some(i => i.isPreOrder) ? 'pre_order_queued' : 'processing',
      trackingCode: `HGH-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`
    };

    setTimeout(() => {
      onOrderComplete({
        ...orderData,
        id: `ord-${Date.now()}`,
        orderNumber: `HGH-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString()
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white selection:bg-[#FF5A1F] selection:text-white pb-28 animate-fadeIn">
      {/* Top Header Bar */}
      <div className="border-b border-white/10 bg-neutral-950/80 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <button
            onClick={onBackToCart}
            className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Bag</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>256-Bit Encrypted Checkout</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="text-xs text-neutral-400 font-mono">
              Currency: <strong className="text-white">{userCurrency}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">
            Checkout &amp; Shipping
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Complete your order with insured delivery across Ghana or internationally.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/40 text-red-200 text-xs font-bold flex items-center gap-3">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12">
          {/* Left Column: Customer Form & Shipping Options (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Recipient Details */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center text-xs">1</span>
                <span>Customer Information</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kwame Mensah or Serwaa Boateng"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="recipient@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">
                    Phone / WhatsApp (with Country Code) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={isDomestic ? "024 378 8601" : "+1 555 019 2834"}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            </div>

            {/* 2. Destination Country & Address */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center text-xs">2</span>
                <span>Delivery Address (Ghana &amp; International)</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Country Selector */}
                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 font-bold mb-1">Destination Country *</label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500 font-bold"
                  >
                    {COUNTRIES.map(c => (
                      <option key={c.code} value={c.name} className="bg-neutral-900">
                        {c.name} {c.isDomestic ? '(Domestic Ghana)' : '(International)'}
                      </option>
                    ))}
                  </select>
                </div>

                {isDomestic ? (
                  <div>
                    <label className="block text-neutral-300 font-bold mb-1">Region in Ghana *</label>
                    <select
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="Greater Accra">Greater Accra</option>
                      <option value="Ashanti">Ashanti (Kumasi)</option>
                      <option value="Western">Western (Takoradi)</option>
                      <option value="Central">Central (Cape Coast / Elmina)</option>
                      <option value="Eastern">Eastern (Koforidua / Somanya)</option>
                      <option value="Volta">Volta (Ho / Keta)</option>
                      <option value="Northern">Northern (Tamale)</option>
                      <option value="Upper East">Upper East (Bolgatanga)</option>
                      <option value="Upper West">Upper West (Wa)</option>
                      <option value="Bono">Bono (Sunyani)</option>
                      <option value="Other Ghana Region">Other Ghana Region</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-neutral-300 font-bold mb-1">State / Province / Region *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. California, Ontario, London, Lagos"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">City / Town *</label>
                  <input
                    type="text"
                    required
                    placeholder={isDomestic ? "e.g. East Legon, Spintex, Osu" : "e.g. New York, Toronto, London"}
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 font-bold mb-1">
                    Street Address &amp; Landmarks / Suite Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. House No. 24, Kwame Nkrumah Ave, or 123 Main St, Apt 4B"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-neutral-300 font-bold mb-1">
                    Postal / ZIP Code {isDomestic ? '(Optional)' : '*'}
                  </label>
                  <input
                    type="text"
                    required={!isDomestic}
                    placeholder={isDomestic ? "00233" : "90210 / EC1A 1BB"}
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono uppercase focus:outline-none focus:border-orange-500"
                  />
                </div>

                {isDomestic && (
                  <div>
                    <label className="block text-neutral-300 font-bold mb-1">GhanaPost GPS (Optional)</label>
                    <input
                      type="text"
                      placeholder="GA-183-9024"
                      value={formData.digitalAddress}
                      onChange={(e) => setFormData({ ...formData, digitalAddress: e.target.value.toUpperCase() })}
                      className="w-full bg-neutral-800 border border-white/10 rounded-xl px-3.5 py-2.5 text-white font-mono uppercase focus:outline-none focus:border-orange-500"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* 3. Shipping Method */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center text-xs">3</span>
                <span>Select Shipping Method ({selectedCountry})</span>
              </h2>

              <div className="space-y-3">
                {availableZones.map(zone => {
                  const zoneFeeObj = formatPriceWithCurrency(zone.feeGhs, userCurrency);
                  return (
                    <label
                      key={zone.id}
                      className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedZone.id === zone.id
                          ? 'bg-neutral-800/90 border-[#FF5A1F] shadow-md'
                          : 'bg-neutral-900/50 border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingZone"
                          checked={selectedZone.id === zone.id}
                          onChange={() => setSelectedZone(zone)}
                          className="mt-1 accent-orange-500"
                        />
                        <div>
                          <span className="font-bold text-xs text-white block">{zone.name}</span>
                          <span className="text-[11px] text-neutral-400 block mt-0.5">{zone.description}</span>
                          <span className="text-[10px] font-mono text-neutral-400 mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-orange-400" />
                            <span>{zone.estimatedDays}</span>
                            {zone.courierPartner && (
                              <>
                                <span>·</span>
                                <span className="text-amber-400">{zone.courierPartner}</span>
                              </>
                            )}
                          </span>
                        </div>
                      </div>

                      <span className="font-mono font-bold text-xs text-[#FF5A1F] whitespace-nowrap ml-3">
                        {zone.feeGhs === 0 ? 'FREE' : zoneFeeObj.display}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 4. Payment Method — UPDATED HEADING: GHANA & INTERNATIONAL PAYMENT */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-white/10 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF5A1F] text-white flex items-center justify-center text-xs">4</span>
                <span>GHANA &amp; INTERNATIONAL PAYMENT</span>
              </h2>

              <div className="space-y-3">
                {/* Paystack Card Payment (Ghana & Global) */}
                <label
                  className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'paystack_card'
                      ? 'bg-neutral-800/90 border-[#FF5A1F]'
                      : 'bg-neutral-900/50 border-white/5'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'paystack_card'}
                      onChange={() => setPaymentMethod('paystack_card')}
                      className="mt-1 accent-orange-500"
                    />
                    <div>
                      <span className="font-bold text-xs text-white flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4 text-blue-400" />
                        <span>Debit or Credit Card (Ghana &amp; Worldwide Visa, Mastercard, AMEX)</span>
                      </span>
                      <span className="text-[11px] text-neutral-400 block mt-0.5">
                        Seamless 3D-Secure payment via Paystack. Supports international bank cards in USD, GBP, EUR, CAD, NGN, and GHS.
                      </span>
                    </div>
                  </div>
                </label>

                {/* Paystack Mobile Money (Ghana) */}
                {isDomestic && (
                  <label
                    className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'paystack_momo'
                        ? 'bg-neutral-800/90 border-[#FF5A1F]'
                        : 'bg-neutral-900/50 border-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'paystack_momo'}
                        onChange={() => setPaymentMethod('paystack_momo')}
                        className="mt-1 accent-orange-500"
                      />
                      <div>
                        <span className="font-bold text-xs text-white flex items-center gap-1.5">
                          <Smartphone className="w-4 h-4 text-emerald-400" />
                          <span>Paystack Mobile Money (MTN MoMo, Telecel Cash, AT Money)</span>
                        </span>
                        <span className="text-[11px] text-neutral-400 block mt-0.5">
                          Instant USSD push prompt sent to your phone. Zero transaction fees.
                        </span>

                        {paymentMethod === 'paystack_momo' && (
                          <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setMomoNetwork('mtn')}
                              className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                                momoNetwork === 'mtn' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                              }`}
                            >
                              MTN MoMo
                            </button>
                            <button
                              type="button"
                              onClick={() => setMomoNetwork('telecel')}
                              className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                                momoNetwork === 'telecel' ? 'bg-red-600 text-white' : 'bg-neutral-800 text-neutral-400'
                              }`}
                            >
                              Telecel Cash
                            </button>
                            <button
                              type="button"
                              onClick={() => setMomoNetwork('at')}
                              className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                                momoNetwork === 'at' ? 'bg-blue-600 text-white' : 'bg-neutral-800 text-neutral-400'
                              }`}
                            >
                              AT Money
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </label>
                )}

                {/* Direct Mobile Money (Ghana) */}
                {isDomestic && (
                  <label
                    className={`flex items-start justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'momo_direct'
                        ? 'bg-neutral-800/90 border-[#FF5A1F]'
                        : 'bg-neutral-900/50 border-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'momo_direct'}
                        onChange={() => setPaymentMethod('momo_direct')}
                        className="mt-1 accent-orange-500"
                      />
                      <div>
                        <span className="font-bold text-xs text-white block">
                          Direct Merchant Mobile Money Transfer (Manual)
                        </span>
                        <span className="text-[11px] text-neutral-400 block mt-0.5">
                          Transfer directly to Hangout GH Official Line: <strong className="text-white">0243788601</strong> using your Order ID as reference.
                        </span>
                      </div>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Review (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-950 border border-white/10 space-y-6 sticky top-24">
              <h3 className="font-bold text-sm uppercase tracking-wider text-white font-mono pb-3 border-b border-white/10 flex items-center justify-between">
                <span>Order Summary ({cart.length} items)</span>
                <span className="text-orange-400">{userCurrency}</span>
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map(item => {
                  const itemPriceObj = formatPriceWithCurrency(item.priceGhs * item.quantity, userCurrency);
                  return (
                    <div key={item.id} className="flex items-start gap-3 text-xs pb-2 border-b border-white/5 last:border-none">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-12 h-12 rounded-lg object-cover bg-neutral-900 p-0.5 border border-white/5 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="font-bold text-white block truncate">{item.productName}</span>
                        <span className="text-[11px] text-neutral-400 font-mono block">
                          Size: {item.size} {item.color && item.color !== 'Midnight Black' && `· ${item.color}`} · Qty: {item.quantity}
                        </span>
                        {item.personalizationText && (
                          <span className="text-[10px] text-amber-300 font-mono block truncate">
                            Custom: "{item.personalizationText}" {item.personalizationSymbol && `(${item.personalizationSymbol})`}
                          </span>
                        )}
                      </div>
                      <span className="font-mono font-bold text-white whitespace-nowrap">
                        {itemPriceObj.display}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Cost Breakdown */}
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-white font-bold">{subtotalObj.display}</span>
                </div>

                <div className="flex justify-between text-neutral-400">
                  <span>Shipping ({selectedZone.name})</span>
                  <span className="font-mono text-white font-bold">
                    {selectedZone.feeGhs === 0 ? 'FREE' : shippingObj.display}
                  </span>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-white block">Total Payable</span>
                    {userCurrency !== 'GHS' && (
                      <span className="text-[10px] text-neutral-400 font-mono">
                        (Settled as GH₵ {totalGhs.toFixed(2)})
                      </span>
                    )}
                  </div>
                  <span className="text-2xl font-black font-mono text-[#FF5A1F]">
                    {totalObj.display}
                  </span>
                </div>
              </div>

              {/* Packaging & Guarantee note */}
              <div className="p-3 rounded-xl bg-neutral-900/80 border border-white/5 text-[11px] text-neutral-300 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                  <Package className="w-3.5 h-3.5" />
                  <span>Luxury Presentation &amp; Transit Insurance</span>
                </div>
                <p className="text-neutral-400">
                  Jewelry orders include our signature magnetic gift box, organic linen travel pouch, and certified provenance certificate.
                </p>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xl hover:shadow-orange-600/25 disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {isProcessing ? 'Securing Transaction...' : `Authorize Payment · ${totalObj.display}`}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Paystack Simulation Modal */}
      {showPaystackModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-2xl bg-neutral-900 border border-white/10 p-6 space-y-5 text-center shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto text-xl">
              {ussdStep === 'approved' ? <CheckCircle2 className="w-7 h-7" /> : <Smartphone className="w-7 h-7 animate-pulse" />}
            </div>

            <div className="space-y-1">
              <h4 className="text-base font-bold text-white font-display">
                {ussdStep === 'approved' ? 'Payment Verified!' : 'Authorizing Payment...'}
              </h4>
              <p className="text-xs text-neutral-400">
                {ussdStep === 'approved'
                  ? 'Your transaction has been approved by Paystack Gateway.'
                  : `Connecting to ${paymentMethod === 'paystack_momo' ? momoNetwork.toUpperCase() + ' MoMo' : 'International Card Network'}...`}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950 font-mono text-xs text-white">
              Total Amount: <strong>{totalObj.display}</strong> ({totalObj.originalGhs})
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
