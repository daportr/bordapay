import { Component, Input, ChangeDetectionStrategy, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonItem, IonLabel, IonAvatar, IonIcon, IonRippleEffect } from '@ionic/angular/standalone';
import { TransactionItem } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-item',
  standalone: true,
  imports: [CommonModule, IonItem, IonLabel, IonAvatar, IonIcon, IonRippleEffect],
  templateUrl: './transaction-item.component.html',
  styleUrls: ['./transaction-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionItemComponent {
  @Input() tx!: TransactionItem;
  @Output() open = new EventEmitter<TransactionItem>();

  onOpen() { this.open.emit(this.tx); }

  get isCredit() { return this.tx.direction === 'credit'; }
  get isPending() { return this.tx.status === 'pending'; }
  get isFailed() { return this.tx.status === 'failed'; }

  get amountPrefix() { return this.isCredit ? '+' : '-'; }

  // Nicely formats amount with Intl, falls back to raw.
  formatAmount(value: number, currency: string): string {
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: this.tx.currency,
        currencyDisplay: 'symbol',
        maximumFractionDigits: 2,
      }).format(value);
    } catch {
      return `${value.toFixed(2)} ${currency}`;
    }
  }

  getFlagSrc(): string | null {
    if (!this.tx.countryCode) return null;
    return `assets/flags/africa/${this.tx.countryCode.toLowerCase()}.svg`;
  }

  getStatusLabel(): string {
    if (this.tx.status === 'success') return 'Completed';
    if (this.tx.status === 'pending') return 'Pending';
    return 'Failed';
  }
}
