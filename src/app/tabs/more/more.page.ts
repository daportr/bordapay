import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, AlertController, ToastController } from '@ionic/angular';
import { LanguageModalComponent, AppLanguage } from './language-modal/language-modal.component';
import { Router } from '@angular/router';
import { ProfilePage } from './profile/profile.page';
import { Preferences } from '@capacitor/preferences';
// If you already have an AuthService from login, import it:
import { AuthService } from '../../core/services/auth.service';

type MoreItem = { icon: string; label: string; action: () => void };

@Component({
  selector: 'app-more',
  standalone: true,
  templateUrl: './more.page.html',
  styleUrls: ['./more.page.scss'],
  imports: [IonicModule, CommonModule],
})
export class MorePage {
  currentLanguage: AppLanguage = { code: 'en', name: 'English', flag: 'ng' };
  currentYear = new Date().getFullYear();
  avatarSrc = 'https://lh3.googleusercontent.com/a/ACg8ocLLLQo7iATOWa8Qz2CFcTvkk_RxOh61qfp_iBHf3fgaq4PG78QT=s83-c-mo';

  constructor(
    private modalCtrl: ModalController,
    private router: Router,
    private alert: AlertController,
    private toast: ToastController,
    // Optional but recommended if you have it:
    private auth?: AuthService,
  ) {}

  items: MoreItem[] = [
    { icon: 'person-outline', label: 'Profile', action: () => this.nav('/tabs/profile') },
    { icon: 'shield-checkmark-outline', label: 'Security', action: () => this.nav('tabs/security') },
    { icon: 'language-outline', label: 'Language', action: () => this.openLanguage() },
    { icon: 'footsteps-outline', label: 'Footprint', action: () => this.nav('/tabs/footprints') },
    { icon: 'information-circle-outline', label: 'About BordaPay', action: () => this.nav('tabs/about') },
    { icon: 'chatbox-ellipses-outline', label: 'Talk to us', action: () => this.openLanguage() }, // TODO: replace with support modal
    { icon: 'log-out-outline', label: 'Sign out', action: () => this.signOut() },                 // 👈 updated
  ];

  nav(path: string) {
    this.router.navigateByUrl(path);
  }

  async openLanguage() {
    const m = await this.modalCtrl.create({
      component: LanguageModalComponent,
      componentProps: { selected: this.currentLanguage }
    });
    await m.present();
    const { data, role } = await m.onDidDismiss<{ language: AppLanguage }>();
    if (role === 'apply' && data?.language) {
      this.currentLanguage = data.language;
    }
  }

  async openProfile() {
    const m = await this.modalCtrl.create({ component: ProfilePage });
    await m.present();
    await m.onDidDismiss();
  }

  // ====== SIGN OUT ======
  private async clearSession() {
    try {
      // Preferred: call your backend/session service
      if (this.auth && (this.auth as any).logout) {
        await (this.auth as any).logout();
      }
    } catch (_) { /* swallow */ }

    // Clear local app state (adjust keys to your app)
    try { await Preferences.clear(); } catch (_) {}
    try { localStorage.clear(); } catch (_) {}
    try { sessionStorage.clear(); } catch (_) {}
  }

  async signOut() {
    const a = await this.alert.create({
      header: 'Sign out?',
      message: 'You will need to enter your credentials again to sign back in.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Sign out',
          role: 'destructive',
          handler: async () => {
            await this.clearSession();
            (await this.toast.create({ message: 'Signed out', duration: 900 })).present();
            // Navigate to login and replace history so back button won’t return to tabs
            this.router.navigateByUrl('/login', { replaceUrl: true });
          }
        }
      ]
    });
    await a.present();
  }
}
