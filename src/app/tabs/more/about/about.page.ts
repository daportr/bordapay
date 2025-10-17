import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  imports: [CommonModule, IonicModule],
})
export class AboutPage {
  appName = 'BordaPay';
  version = '1.0.0'; // TODO: replace with Capacitor App.getInfo().version if you use Capacitor
  year = new Date().getFullYear();

  open(url: string) {
    // For PWA/web this is fine. If using Capacitor, swap to Browser.open({ url })
    window.open(url, '_blank');
  }
}
