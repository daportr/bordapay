import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ModalController } from '@ionic/angular';

import { TransactionItem } from '../../models/transaction.model';
import { TransactionItemComponent } from '../../components/transaction-item/transaction-item.component';
import { TransactionDetailsModalComponent } from '../../components/transaction-details-modal/transaction-details-modal.component';
import { WalletService } from '../../core/services/wallet.service';
import { HeaderBarComponent } from '../../components/header-bar/header-bar.component';


@Component({
  selector: 'app-tab1',
  standalone: true,
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    CommonModule,
    IonicModule,
    CurrencyPipe,
    HeaderBarComponent,
    TransactionItemComponent
  ],
})
export class Tab1Page {
  baseCurrency = 'NGN';
  localCurrency = 'RWF';
  balance = 50000;
  fxRate = 0.86;

  avatarSrc= 'https://lh3.googleusercontent.com/a/ACg8ocLLLQo7iATOWa8Qz2CFcTvkk_RxOh61qfp_iBHf3fgaq4PG78QT=s83-c-mo';

  loading = true;
  recentTx: any[] = [];
  userName = 'Akintunde';
  // avatarSrc = 'assets/avatars/akin.jpg'; // or leave undefined to use initials
  headerSubtitle = 'Good evening';

  onAvatar() { /* open profile */ }
  onName() { /* open profile/settings */ }
  onNotif() { /* open notifications */ }

  txs: TransactionItem[] = [
    {
      id: '1',
      title: 'Transfer to Ade',
      subtitle: 'GTB • 0123456789',
      direction: 'debit',
      amount: 15000,
      currency: 'NGN',
      date: new Date(),
      status: 'success',
      icon: 'send-outline',
      countryCode: 'ng',
    },
    {
      id: '2',
      title: 'Wallet Top-up',
      subtitle: 'Card • **** 5523',
      direction: 'credit',
      amount: 250000,
      currency: 'NGN',
      date: new Date(),
      status: 'pending',
      icon: 'card-outline',
      countryCode: 'ng',
      fx: { baseCurrency: 'USD', rate: 1540.12 },
    },
    {
      id: '3',
      title: 'Merchant: Shoprite',
      subtitle: 'POS • 8839201',
      direction: 'debit',
      amount: 11250.5,
      currency: 'NGN',
      date: new Date(),
      status: 'failed',
      icon: 'storefront-outline',
      countryCode: 'ng',
    },
  ];

  constructor(
    private wallet: WalletService,
    private modalCtrl: ModalController,
    private router: Router
  ) {
    // Simulate loading
    setTimeout(() => (this.loading = false), 900);
  }

  ionViewWillEnter() {
    this.recentTx = this.wallet.getRecent();
  }

  async openTx(tx: TransactionItem) {
    const m = await this.modalCtrl.create({
      component: TransactionDetailsModalComponent,
      componentProps: { tx },
    });
    await m.present();

    const { data } = await m.onDidDismiss();
    if (data?.action === 'dispute') {
      // TODO: navigate to dispute form or open dispute modal
      // this.router.navigate(['/disputes', tx.id]);
    }
  }

  fundWallet() {
    // TODO: open fund wallet flow
  }

  sendMoney() {
    // TODO: navigate to send money flow
  }

  scanQR() {
    // TODO: open QR scanner
  }

  nav(path: string) {
    this.router.navigate(['/', path]);
  }
}
