import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { TransactionItemComponent } from 'src/app/components/transaction-item/transaction-item.component';
import { TransactionItem } from 'src/app/models/transaction.model';
import { RateService } from 'src/app/core/services/rate.service';
// import { TransactionItem } from '../models/transaction.model';
// import { TransactionItemComponent } from '../components/transaction-item/transaction-item.component';
// import { RateService } from '../core/services/rate.service';

@Component({
  selector: 'app-tab1',
  standalone: true,
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  imports: [CommonModule, IonicModule, CurrencyPipe, DatePipe, TransactionItemComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],   // 👈 allow <swiper-container> & <swiper-slide>

})
export class Tab1Page {
  // Brand / user
  userName = 'Akisoft';
  avatarSrc = 'https://lh3.googleusercontent.com/a/ACg8ocLLLQo7iATOWa8Qz2CFcTvkk_RxOh61qfp_iBHf3fgaq4PG78QT=s83-c-mo';

  // Wallet
  baseCurrency = 'RWF';
  balance = 350000;

  // FX compare
  compareCurrency = 'NGN';
  fxRate: number | null = null;   // 1 base = ? compare
  fxUpdatedAt: Date | null = null;

  // Quick sample tx (or feed yours)
  txs: TransactionItem[] = [
    {
      id: '1',
      title: 'Glory Kumuya',
      subtitle: 'Aug 15, 12:07 PM',
      direction: 'debit',
      amount: 50200,
      currency: 'USD',
      date: new Date(),
      status: 'success',
      icon: 'person-outline',
      countryCode: 'rw',
      fx: { baseCurrency: 'RWF', rate: 0.00087 },
    },
    {
      id: '2',
      title: 'William Jones',
      subtitle: 'Aug 12, 7:07 PM',
      direction: 'credit',
      amount: 73,
      currency: 'USD',
      date: new Date(),
      status: 'success',
      icon: 'card-outline',
      countryCode: 'ng',
    },
    {
      id: '3',
      title: 'Canal+ Subscription',
      subtitle: 'Aug 6, 12:07 PM',
      direction: 'debit',
      amount: 3000,
      currency: 'RWF',
      date: new Date(),
      status: 'success',
      icon: 'play-outline',
      countryCode: 'rw',
    },
  ];

  constructor(
    public rates: RateService,
    private toast: ToastController
  ) { }

  async ionViewWillEnter() {
    if (!this.rates.africa.length) {
      await this.rates.init();
    }
    this.computeFx();
    this.buildCurrencyOptions();
    this.compareCurrency = 'NGN';

  }

q = '';

onCurrencySearch(ev: CustomEvent) {
  // Ionic emits CustomEvent with detail.value
  this.q = (ev.detail as any)?.value ?? '';
}

// already have:
get filteredCurrencyOptions() {
  const term = this.q.trim().toLowerCase();
  if (!term) return this.currencyOptions;
  return this.currencyOptions.filter(c =>
    c.code.toLowerCase().includes(term) ||
    (c.label || '').toLowerCase().includes(term)
  );
}

resetCurrencySearch() { this.q = ''; }



  selectCompare(code: string) {
    this.compareCurrency = code;
    this.computeFx();
  }

  // If you don't already have this:
  flagForCode(code: string) {
    // find in your options; fallback to lowercase of ISO2 if you keep a map elsewhere
    const found = this.currencyOptions.find(o => o.code === code);
    return found?.flag || code.toLowerCase();
  }


  // Add near your other fields

  currencyOptions: Array<{ code: string; label: string; flag: string }> = [];

  // Build options from your RateService list + add majors
  buildCurrencyOptions() {
    const africa = this.rates.africa.map(a => ({
      code: a.currency,
      label: this.countryToLabel(a.country, a.currency),
      flag: a.code2, // ISO2 for the flag
    }));
    console.log("======build currency options======");
    console.log(africa);
    console.log("======build currency options======");
    

    // Add majors (ensure no duplicates)
    const majors = [
      { code: 'USD', label: 'US Dollar', flag: 'us' },
      { code: 'EUR', label: 'Euro', flag: 'eu' }, // use your EU flag asset
      { code: 'GBP', label: 'British Pound', flag: 'gb' },
    ];

    // merge unique by code (prefer africa where code overlaps)
    const seen = new Set<string>();
    const merged: typeof this.currencyOptions = [];

    for (const item of [...africa, ...majors]) {
      if (seen.has(item.code)) continue;
      seen.add(item.code);
      merged.push(item);
    }

    // Optional: sort alphabetically by code
    merged.sort((a, b) => a.code.localeCompare(b.code));

    this.currencyOptions = merged;
  }

  // Optional: nicer label
  countryToLabel(country: string, code: string) {
    // e.g. "Nigeria (NGN)" -> display as "Nigerian Naira" if you want a mapping
    return country; // keep simple; customize if you have a currency name map
  }

  // Helper to track ngFor
  trackByCode = (_: number, c: { code: string }) => c.code;

  // Flag path
  flagSrc(code2: string) {
    // Adjust to your actual assets path; for Africa you said assets/flags/africa/xx.svg
    // For majors (us, eu, gb) place their SVGs in assets/flags/ as well (or same folder).
    const folder = ['us', 'eu', 'gb'].includes(code2) ? 'flags' : 'flags/africa';
    return `assets/${folder}/${code2}.svg`;
  }




  /** Compute cross rate: 1 base -> compare, using whatever rate table is loaded */
  public computeFx() {
    this.fxRate = this.crossRate(this.baseCurrency, this.compareCurrency);
    this.fxUpdatedAt = new Date();
  }

  /** Cross rate via ratio (rates are per reference base in RateService.rates) */
  private crossRate(fromCcy: string, toCcy: string): number | null {
    if (fromCcy === toCcy) return 1;
    const r = this.rates.rates;
    const rFrom = r[fromCcy.toUpperCase()];
    const rTo = r[toCcy.toUpperCase()];
    if (rFrom == null || rTo == null) return null;
    // both are “per reference base”; cross = rTo / rFrom
    return +(rTo / rFrom).toFixed(4);
  }

  async refresh(ev: any) {
    // If you have a live API, call it here. For now, just recompute.
    this.computeFx();
    ev?.target?.complete?.();
    (await this.toast.create({ message: 'Rates refreshed', duration: 900 })).present();
  }

  // Actions (wire these to real flows)
  sendMoney() { location.href = '/tabs/send'; }
  addMoney() { /* open top-up */ }
  request() { /* request money */ }
  payBills() { location.href = '/bills'; }
  withdraw() { /* withdraw flow */ }
  more() { location.href = '/tabs/more'; }
  seeAllTx() { location.href = '/tabs/transactions'; }
}
