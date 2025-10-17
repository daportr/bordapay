import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';

type Platform = 'iOS' | 'Android' | 'Web' | 'Mac' | 'Windows' | 'Linux';

export interface Device {
  id: string;
  name: string;        // e.g. "iPhone 13 mini"
  platform: Platform;  // for icon + quick grouping
  browser?: string;    // for web
  lastActive: Date;
  ip?: string;
  location?: string;   // city, country (from server if you have it)
  trusted: boolean;
  current: boolean;    // is this the device we’re on
}

/** You can replace this with your real service later */
function mockDevices(): Device[] {
  const now = new Date();
  return [
    {
      id: 'd1',
      name: 'iPhone 13 mini',
      platform: 'iOS',
      lastActive: now,
      ip: '102.88.10.5',
      location: 'Lagos, NG',
      trusted: true,
      current: true,
    },
    {
      id: 'd2',
      name: 'Pixel 7',
      platform: 'Android',
      lastActive: new Date(now.getTime() - 1000 * 60 * 42), // 42m ago
      ip: '41.58.200.17',
      location: 'Kigali, RW',
      trusted: true,
      current: false,
    },
    {
      id: 'd3',
      name: 'Chrome on MacBook',
      platform: 'Mac',
      browser: 'Chrome 126',
      lastActive: new Date(now.getTime() - 1000 * 60 * 60 * 26), // 26h ago
      ip: '196.10.4.22',
      location: 'Nairobi, KE',
      trusted: false,
      current: false,
    },
  ];
}

@Component({
  selector: 'app-devices',
  standalone: true,
  templateUrl: './devices.page.html',
  styleUrls: ['./devices.page.scss'],
  imports: [CommonModule, IonicModule],
})
export class DevicesPage {
  loading = false;
  devices: Device[] = mockDevices();

  constructor(
    private alert: AlertController,
    private toast: ToastController,
  ) {}

  iconFor(d: Device): string {
    switch (d.platform) {
      case 'iOS': return 'phone-portrait-outline';
      case 'Android': return 'logo-android';
      case 'Web': return 'globe-outline';
      case 'Mac': return 'laptop-outline';
      case 'Windows': return 'logo-windows';
      case 'Linux': return 'server-outline';
      default: return 'devices-outline' as any;
    }
  }

  async toggleTrusted(d: Device) {
    d.trusted = !d.trusted;
    // TODO: call API to persist
    (await this.toast.create({ message: d.trusted ? 'Device trusted' : 'Device untrusted', duration: 900 })).present();
  }

  async rename(d: Device) {
    const a = await this.alert.create({
      header: 'Rename device',
      inputs: [{ name: 'name', type: 'text', value: d.name, placeholder: 'Device name' }],
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Save',
          handler: (data) => {
            const name = (data?.name || '').toString().trim();
            if (name) {
              d.name = name;
              // TODO: API: update device
            }
          }
        },
      ]
    });
    await a.present();
  }

  async revoke(d: Device) {
    if (d.current) {
      (await this.toast.create({ message: 'You can’t revoke the current device here', duration: 1200, color: 'warning' })).present();
      return;
    }
    const a = await this.alert.create({
      header: 'Sign out this device?',
      message: `${d.name} will be signed out immediately.`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Sign out',
          role: 'destructive',
          handler: async () => {
            // TODO: API: revoke device session by id
            this.devices = this.devices.filter(x => x.id !== d.id);
            (await this.toast.create({ message: 'Device signed out', duration: 1000 })).present();
          }
        }
      ]
    });
    await a.present();
  }

  get otherDevices() { return this.devices.filter(d => !d.current); }
  get currentDevice() { return this.devices.find(d => d.current)!; }

  async signOutOthers() {
    const a = await this.alert.create({
      header: 'Sign out of other devices?',
      message: 'All devices except this one will be signed out.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Sign out others',
          role: 'destructive',
          handler: async () => {
            // TODO: API: revoke all other sessions
            this.devices = this.devices.filter(d => d.current);
            (await this.toast.create({ message: 'Signed out of other devices', duration: 1100 })).present();
          }
        }
      ]
    });
    await a.present();
  }
}
