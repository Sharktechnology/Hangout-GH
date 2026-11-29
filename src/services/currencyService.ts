import { CurrencyConfig } from '../types/store';

export const SUPPORTED_CURRENCIES: Record<string, CurrencyConfig> = {
  GHS: {
    code: 'GHS',
    symbol: 'GH₵',
    name: 'Ghana Cedi',
    rateAgainstGhs: 1.0,
    flagEmoji: '🇬🇭'
  },
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    rateAgainstGhs: 0.065, // ~15.40 GHS per USD
    flagEmoji: '🇺🇸'
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    rateAgainstGhs: 0.051, // ~19.60 GHS per GBP
    flagEmoji: '🇬🇧'
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    rateAgainstGhs: 0.060, // ~16.65 GHS per EUR
    flagEmoji: '🇪🇺'
  },
  CAD: {
    code: 'CAD',
    symbol: 'CA$',
    name: 'Canadian Dollar',
    rateAgainstGhs: 0.089, // ~11.20 GHS per CAD
    flagEmoji: '🇨🇦'
  },
  NGN: {
    code: 'NGN',
    symbol: '₦',
    name: 'Nigerian Naira',
    rateAgainstGhs: 98.5, // ~98.5 NGN per 1 GHS
    flagEmoji: '🇳🇬'
  }
};

const USER_CURRENCY_KEY = 'hangout_store_currency';

export function detectUserCurrency(): string {
  try {
    const saved = localStorage.getItem(USER_CURRENCY_KEY);
    if (saved && SUPPORTED_CURRENCIES[saved]) {
      return saved;
    }

    // Auto-detect based on Intl timezone
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Accra') || tz.includes('Ghana')) return 'GHS';
    if (tz.includes('London') || tz.includes('Belfast')) return 'GBP';
    if (tz.includes('Europe')) return 'EUR';
    if (tz.includes('Toronto') || tz.includes('Vancouver') || tz.includes('Montreal')) return 'CAD';
    if (tz.includes('Lagos')) return 'NGN';
    if (tz.includes('America') || tz.includes('New_York') || tz.includes('Los_Angeles') || tz.includes('Chicago')) return 'USD';
  } catch {
    // fallback
  }
  return 'GHS';
}

export function setUserCurrency(currencyCode: string): void {
  try {
    if (SUPPORTED_CURRENCIES[currencyCode]) {
      localStorage.setItem(USER_CURRENCY_KEY, currencyCode);
      window.dispatchEvent(new CustomEvent('hangout_currency_changed', { detail: currencyCode }));
    }
  } catch {
    // ignore
  }
}

export function convertFromGhs(priceGhs: number, targetCurrency: string): number {
  const config = SUPPORTED_CURRENCIES[targetCurrency] || SUPPORTED_CURRENCIES.GHS;
  return priceGhs * config.rateAgainstGhs;
}

export function formatPriceWithCurrency(priceGhs: number, currencyCode: string = 'GHS'): {
  display: string;
  originalGhs: string;
  currencyCode: string;
  symbol: string;
  amount: number;
} {
  const config = SUPPORTED_CURRENCIES[currencyCode] || SUPPORTED_CURRENCIES.GHS;
  const converted = priceGhs * config.rateAgainstGhs;
  
  let formattedNumber: string;
  if (config.code === 'NGN') {
    formattedNumber = Math.round(converted).toLocaleString('en-US');
  } else {
    formattedNumber = converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  const display = `${config.symbol} ${formattedNumber}`;
  const originalGhs = `GH₵ ${priceGhs.toFixed(2)}`;

  return {
    display,
    originalGhs,
    currencyCode: config.code,
    symbol: config.symbol,
    amount: converted
  };
}
