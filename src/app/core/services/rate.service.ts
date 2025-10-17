import { Injectable } from '@angular/core';

export type RateMap = Record<string, number>;   // e.g. { 'NGN': 1, 'KES': 0.0023, ... }
export interface AfricaCurrency {
  code2: string;         // ISO2 country code (lowercase, matches your flags)
  country: string;       // "Nigeria"
  currency: string;      // "NGN"
}

@Injectable({ providedIn: 'root' })
export class RateService {
  base = 'NGN';                  // local/base currency
  amount = 1;                    // amount to convert
  rates: RateMap = {};           // rates relative to base (1 base X = ? target)
  africa: AfricaCurrency[] = []; // countries list

  /** Load from assets/data; falls back to minimal embedded data on failure */
  async init() {
    try {
      const [africa, rates] = await Promise.all([
        fetch('assets/data/africa-currencies.json').then(r => r.json()),
        fetch('assets/data/rates.json').then(r => r.json()),
      ]);
      this.africa = africa;
      this.rates = rates;
    } catch {
      // Fallback sample (edit/remove once your JSON is in place)
      this.africa = [
        { code2: 'ng', country: 'Nigeria', currency: 'NGN' },
        { code2: 'gh', country: 'Ghana',   currency: 'GHS' },
        { code2: 'ke', country: 'Kenya',   currency: 'KES' },
        { code2: 'rw', country: 'Rwanda',  currency: 'RWF' },
      ];
      // Base NGN demo rates (fake numbers)
      this.rates = { NGN: 1, GHS: 0.0050, KES: 0.106, RWF: 1.45, USD: 0.00066, GBP: 0.00052, EUR: 0.00061 };
    }
  }

  /** Change base; expects rates.json to be keyed to that base OR you refresh from API */
  setBase(base: string) {
    this.base = base.toUpperCase();
  }

  /** Convert base->target for a given amount using current rate table */
  convertTo(target: string, amount = this.amount): number | null {
    const r = this.rates[target.toUpperCase()];
    if (r == null) return null;
    return amount * r;
  }

  /** Optional: format with Intl */
  fmt(n: number | null, ccy: string) {
    if (n == null) return '—';
    try {
      return new Intl.NumberFormat(undefined, { style: 'currency', currency: ccy }).format(n);
    } catch {
      return `${n.toFixed(2)} ${ccy}`;
    }
  }
}
