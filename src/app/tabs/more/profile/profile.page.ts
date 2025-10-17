import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';

type UserProfile = {
  fullName: string;
  email: string;
  phone: string;
  dob?: string;           // ISO string "1994-06-12"
  tag?: string;           // "@akisoft"
  avatarUrl?: string;
};

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage {
  user: UserProfile = {
    fullName: 'Akin Tunde',
    email:    'akintunde@gmail.com',
    phone:    '+234 801 234 5678',
    dob:      '1994-06-12',
    tag:      '@akisoft',
    avatarUrl: 'assets/avatars/me.jpg', // <- point to your image
  };

  constructor(private toast: ToastController) {}

  async editProfile() {
    (await this.toast.create({ message: 'Edit profile coming soon', duration: 900 })).present();
  }

  get dobPretty(): string | undefined {
    if (!this.user.dob) return;
    // format to "Jun 12, 1994"
    const d = new Date(this.user.dob);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
