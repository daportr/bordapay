import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { RateService, AfricaCurrency } from '../../core/services/rate.service';

@Component({
  selector: 'app-rates',
  standalone: true,
  templateUrl: './rates.page.html',
  styleUrls: ['./rates.page.scss'],
  imports: [CommonModule, IonicModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RatesPage {
  // UI state
  base = 'NGN';
  amount = 1;
  q = '';

  // spotlight extras
  majors = ['USD', 'GBP', 'EUR'];

  loading = true;

  get countries(): AfricaCurrency[] {
    const q = this.q.toLowerCase().trim();
    if (!q) return this.rate.africa;
    return this.rate.africa.filter(a =>
      a.country.toLowerCase().includes(q) ||
      a.currency.toLowerCase().includes(q)
    );
  }

  constructor(public rate: RateService) {}

  async ionViewWillEnter() {
    if (!this.rate.africa.length) {
      await this.rate.init();
    }
    // sync local UI ↔ service
    this.base = this.rate.base;
    this.amount = this.rate.amount;
    this.loading = false;
  }

  onChangeBase() {
    this.rate.setBase(this.base);
    // NOTE: if your rates table is tied to a specific base, refresh it here from API
    // this.loadRatesForBase(this.base)
  }

  onChangeAmount() {
    this.rate.amount = +this.amount || 0;
  }

  flagSrc(code2: string) {
    return `assets/flags/africa/${code2}.svg`;
  }

  valueFor(ccy: string) {
    return this.rate.convertTo(ccy, this.amount);
  }
}
