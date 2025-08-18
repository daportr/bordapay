import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { TransactionItem } from '../../models/transaction.model';
import { TransactionItemComponent } from '../../components/transaction-item/transaction-item.component';
import { TransactionDetailsModalComponent } from '../../components/transaction-details-modal/transaction-details-modal.component';
import { TransactionsFilterModalComponent, TxFilters } from './transactions-filter-modal/transactions-filter-modal.component';

@Component({
  selector: 'app-transactions',
  standalone: true,
  templateUrl: './transactions.page.html',
  styleUrls: ['./transactions.page.scss'],
  imports: [CommonModule, IonicModule, ReactiveFormsModule, TransactionItemComponent],
})
export class TransactionsPage {
  // Search control
  qCtrl = new FormControl<string>('', { nonNullable: true });

  // Current filters (excluding 'q' which is on the page)
  filters: TxFilters = { currency: '', direction: '', from: null, to: null };

  // Mock data — replace with service
  allTx: TransactionItem[] = [
    {
      id: 'TX-10001',
      title: 'Wallet Top-up',
      subtitle: 'Card • **** 5523',
      direction: 'credit',
      amount: 250000,
      currency: 'NGN',
      date: new Date('2025-08-15T12:10:00'),
      status: 'success',
      icon: 'card-outline',
      countryCode: 'ng',
      fx: { baseCurrency: 'USD', rate: 1540.12 },
    },
    {
      id: 'TX-10002',
      title: 'Transfer to Ade',
      subtitle: 'GTB • 0123456789',
      direction: 'debit',
      amount: 15000,
      currency: 'NGN',
      date: new Date('2025-08-12T09:25:00'),
      status: 'success',
      icon: 'send-outline',
      countryCode: 'ng',
    },
    {
      id: 'TX-10003',
      title: 'POS: Shoprite',
      subtitle: 'POS • 8839201',
      direction: 'debit',
      amount: 11250.5,
      currency: 'NGN',
      date: new Date('2025-08-10T18:20:00'),
      status: 'failed',
      icon: 'storefront-outline',
      countryCode: 'ng',
    },
    {
      id: 'TX-10004',
      title: 'FX Payout',
      subtitle: 'USD → RWF',
      direction: 'credit',
      amount: 800,
      currency: 'USD',
      date: new Date('2025-08-08T14:00:00'),
      status: 'pending',
      icon: 'swap-horizontal-outline',
      countryCode: 'rw',
      fx: { baseCurrency: 'USD', rate: 1300.45 },
    },
  ];

  filteredTx: TransactionItem[] = [...this.allTx];
  loading = false;

  constructor(private modalCtrl: ModalController) {
    // re-filter as user types
    this.qCtrl.valueChanges.subscribe(() => this.applyFilters());
  }

  ionViewWillEnter() {
    this.applyFilters();
  }

  get hasActiveFilters(): boolean {
    const f = this.filters;
    return !!(f.currency || f.direction || f.from || f.to);
  }

  private applyFilters() {
    const q = (this.qCtrl.value || '').toLowerCase().trim();
    const { currency, direction, from, to } = this.filters;

    const fromDate = from ? new Date(from) : null;
    const toDate = to ? new Date(to) : null;

    this.filteredTx = this.allTx.filter(tx => {
      const inText =
        !q ||
        tx.title.toLowerCase().includes(q) ||
        (tx.subtitle || '').toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q);

      const inCurrency = !currency || tx.currency === currency;
      const inDirection = !direction || tx.direction === direction;

      const d = new Date(tx.date);
      const afterFrom = !fromDate || d >= startOfDay(fromDate);
      const beforeTo = !toDate || d <= endOfDay(toDate);

      return inText && inCurrency && inDirection && afterFrom && beforeTo;
    });
  }

  async openFilters() {
    const m = await this.modalCtrl.create({
      component: TransactionsFilterModalComponent,
      componentProps: { initial: this.filters },
      breakpoints: [0, 0.5, 0.9],
      initialBreakpoint: 0.9,
    });
    await m.present();
    const { data, role } = await m.onDidDismiss<{ filters: TxFilters }>();
    if (role === 'apply' && data?.filters) {
      this.filters = data.filters;
      this.applyFilters();
    }
    if (role === 'reset') {
      this.filters = { currency: '', direction: '', from: null, to: null };
      this.applyFilters();
    }
  }

  async openTx(tx: TransactionItem) {
    const m = await this.modalCtrl.create({
      component: TransactionDetailsModalComponent,
      componentProps: { tx },
    });
    await m.present();
    await m.onDidDismiss();
  }

  async doRefresh(ev: any) {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      ev.target.complete();
    }, 600);
  }
}

/** Helpers */
function startOfDay(d: Date) { const x = new Date(d); x.setHours(0,0,0,0); return x; }
function endOfDay(d: Date) { const x = new Date(d); x.setHours(23,59,59,999); return x; }
