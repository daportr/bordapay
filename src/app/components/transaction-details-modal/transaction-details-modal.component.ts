import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon,
  IonContent, IonItem, IonLabel, IonBadge, IonList, IonFooter
} from '@ionic/angular/standalone';
import { ModalController, ToastController } from '@ionic/angular';
import { Clipboard } from '@capacitor/clipboard';
import { Share } from '@capacitor/share';
import { TransactionItem } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-details-modal',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon,
    IonContent, IonItem, IonLabel, IonBadge, IonList, IonFooter
  ],
  templateUrl: './transaction-details-modal.component.html',
  styleUrls: ['./transaction-details-modal.component.scss']
})
export class TransactionDetailsModalComponent {
  @Input() tx!: TransactionItem;

  constructor(
    private modalCtrl: ModalController,
    private toastCtrl: ToastController
  ) {}

  close() { this.modalCtrl.dismiss(); }

  async copyRef() {
    await Clipboard.write({ string: this.tx.id });
    const t = await this.toastCtrl.create({ message: 'Reference copied', duration: 1200 });
    await t.present();
  }

  async shareReceipt() {
    // Minimal share text; we’ll improve to image/PDF later
    const amount = new Intl.NumberFormat(undefined, { style:'currency', currency: this.tx.currency }).format(this.tx.amount);
    const text = `BordaPay Receipt\n${this.tx.title}\n${amount} • ${this.tx.status.toUpperCase()}\nRef: ${this.tx.id}`;
    await Share.share({ title: 'BordaPay Receipt', text });
  }

  raiseDispute() {
    // Hook into your dispute flow or open a form modal
    this.modalCtrl.dismiss({ action: 'dispute', txId: this.tx.id });
  }
}
