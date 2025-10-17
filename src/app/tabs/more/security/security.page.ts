import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-security',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './security.page.html',
  styleUrls: ['./security.page.scss'],
})
export class SecurityPage {
  twoFAEnabled = false;
  biometricsEnabled = true;

  constructor(private router: Router, private toast: ToastController) {}

  go(path: string) {
    this.router.navigateByUrl(path);
  }

  async onToggle2FA(v: boolean) {
    this.twoFAEnabled = v;
    // TODO: persist to backend / storage
    (await this.toast.create({ message: `Two-factor ${v ? 'enabled' : 'disabled'}`, duration: 900 })).present();
  }

  async onToggleBiometric(v: boolean) {
    this.biometricsEnabled = v;
    // TODO: wire to Capacitor/Device/Native: enable/disable Biometric auth
    (await this.toast.create({ message: `Biometric ${v ? 'enabled' : 'disabled'}`, duration: 900 })).present();
  }
}
