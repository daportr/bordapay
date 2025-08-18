import { Component, ElementRef, ViewChild,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';

import { TransactionItem } from '../../models/transaction.model';
import { TransactionItemComponent } from '../../components/transaction-item/transaction-item.component';
import { TransactionDetailsModalComponent } from '../../components/transaction-details-modal/transaction-details-modal.component';


type CardStatus = 'active' | 'frozen' | 'inactive';

interface WalletCard {
  id: string;
  brand: 'VISA' | 'Mastercard' | 'Verve';
  label: string;
  last4: string;
  holder: string;
  currency: string;
  balance: number;
  status: CardStatus;
  gradient: [string, string];
}

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.page.html',
  styleUrls: ['./card.page.scss'],
  imports: [CommonModule, IonicModule, TransactionItemComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],   // 👈 allow <swiper-container> & <swiper-slide>

})
export class CardPage {
  @ViewChild('swiperRef', { static: true }) swiperRef!: ElementRef<any>;

  cards: WalletCard[] = [
    {
      id: 'card_1',
      brand: 'VISA',
      label: 'Main NGN Card',
      last4: '5523',
      holder: 'Akintunde A.',
      currency: 'NGN',
      balance: 250000,
      status: 'active',
      gradient: ['#0a64ff', '#2a7bff'],
    },
    {
      id: 'card_2',
      brand: 'Mastercard',
      label: 'USD Virtual',
      last4: '0912',
      holder: 'Akintunde A.',
      currency: 'USD',
      balance: 820,
      status: 'frozen',
      gradient: ['#0f766e', '#14b8a6'],
    },
    {
      id: 'card_3',
      brand: 'VISA',
      label: 'Travel RWF',
      last4: '7741',
      holder: 'Akintunde A.',
      currency: 'RWF',
      balance: 950000,
      status: 'active',
      gradient: ['#7c3aed', '#8b5cf6'],
    },
  ];

  activeIndex = 0;

  allTx: TransactionItem[] = [
    {
      id: 'TX-C1-1001',
      title: 'POS: Shoprite',
      subtitle: 'POS • 8839201',
      direction: 'debit',
      amount: 11250.5,
      currency: 'NGN',
      date: new Date(),
      status: 'success',
      icon: 'storefront-outline',
      countryCode: 'ng',
    },
    {
      id: 'TX-C1-1002',
      title: 'Wallet Top-up',
      subtitle: 'Card • **** 5523',
      direction: 'credit',
      amount: 50000,
      currency: 'NGN',
      date: new Date(),
      status: 'success',
      icon: 'card-outline',
      countryCode: 'ng',
    },
    {
      id: 'TX-C2-2001',
      title: 'Online: Figma',
      subtitle: 'Web • FIGMA',
      direction: 'debit',
      amount: 18.99,
      currency: 'USD',
      date: new Date(),
      status: 'success',
      icon: 'globe-outline',
      countryCode: 'ng',
    },
    {
      id: 'TX-C3-3001',
      title: 'ATM Withdrawal',
      subtitle: 'Kigali • ATM 002',
      direction: 'debit',
      amount: 40000,
      currency: 'RWF',
      date: new Date(),
      status: 'pending',
      icon: 'cash-outline',
      countryCode: 'rw',
    },
  ];

  // map tx ids to card ids (in real data, tx would include cardId directly)
  txCardMap: Record<string, string[]> = {
    card_1: ['TX-C1-1001', 'TX-C1-1002'],
    card_2: ['TX-C2-2001'],
    card_3: ['TX-C3-3001'],
  };

  constructor(
    private modalCtrl: ModalController,
    private toastCtrl: ToastController
  ) {}

  get activeCard() {
    return this.cards[this.activeIndex];
  }

  get filteredTx(): TransactionItem[] {
    const ids = new Set(this.txCardMap[this.activeCard.id] ?? []);
    return this.allTx.filter(t => ids.has(t.id));
  }

  onSlideChange(ev: any) {
    const swiper = (ev?.target as any)?.swiper;
    if (swiper) this.activeIndex = swiper.activeIndex ?? 0;
  }

  // Manage actions (demo toasts)
  async toggleFreeze() {
    const c = this.activeCard;
    c.status = c.status === 'frozen' ? 'active' : 'frozen';
    (await this.toastCtrl.create({
      message: c.status === 'frozen' ? 'Card frozen' : 'Card unfrozen',
      duration: 1200,
    })).present();
  }

  async showPIN() {
    (await this.toastCtrl.create({ message: 'PIN: •••• (demo)', duration: 1200 })).present();
  }

  async setLimits() {
    (await this.toastCtrl.create({ message: 'Limits updated (demo)', duration: 1200 })).present();
  }

  async replaceCard() {
    (await this.toastCtrl.create({ message: 'Replacement requested (demo)', duration: 1200 })).present();
  }

  async addCard() {
    (await this.toastCtrl.create({ message: 'New card created (demo)', duration: 1200 })).present();
  }

  async openTx(tx: TransactionItem) {
    const m = await this.modalCtrl.create({
      component: TransactionDetailsModalComponent,
      componentProps: { tx },
    });
    await m.present();
    await m.onDidDismiss();
  }
}
