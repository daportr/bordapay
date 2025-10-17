import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { FootprintService, FootprintEntry } from '../../core/services/footprint.service';

@Component({
  selector: 'app-footprints',
  standalone: true,
  templateUrl: './footprints.page.html',
  styleUrls: ['./footprints.page.scss'],
  imports: [CommonModule, IonicModule, DatePipe],
})
export class FootprintsPage {
  loading = true;
  items: FootprintEntry[] = [];

  constructor(
    private fp: FootprintService,
    private alert: AlertController,
    private toast: ToastController
  ) {}

  async ionViewWillEnter() {
    this.loading = true;
    this.items = await this.fp.list();
    this.loading = false;
  }

  flagSrc(code: string) {
    return `assets/flags/africa/${code}.svg`; // adjust path if needed
  }

  async clearAll() {
    const a = await this.alert.create({
      header: 'Clear footprints?',
      message: 'This will remove all recorded countries.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Clear', role: 'destructive', handler: async () => {
          await this.fp.clear();
          this.items = [];
          (await this.toast.create({ message: 'Cleared', duration: 1000 })).present();
        }}
      ]
    });
    await a.present();
  }
}
