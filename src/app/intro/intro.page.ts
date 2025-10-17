import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { OnboardingService } from '../core/services/onboarding.service';
import 'swiper/element/bundle'; // registers <swiper-container>/<swiper-slide>

@Component({
  selector: 'app-intro',
  standalone: true,
  templateUrl: './intro.page.html',
  styleUrls: ['./intro.page.scss'],
  imports: [CommonModule, IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class IntroPage {
  // Update these to your latest Figma images/text
  active = 0;
  slides = [
    {
      img: '../assets/intro/hero-1.jpg',
      title: 'Money Moving Freely',
      sub: 'Send and receive across Africa with transparent rates.',
    },
    {
      img: 'assets/intro/hero-2.jpg',
      title: 'One Africa, One Wallet',
      sub: 'Pay instantly with QR anywhere BordaPay is accepted.',
    },
    {
      img: 'assets/intro/hero-3.jpg',
      title: 'Fast & Secure',
      sub: 'Your funds are protected with modern security.',
    },
  ];

  // “Slide to get started” value (0..100)
  goVal = 0;
  dragging = false;

  constructor(private router: Router, private ob: OnboardingService) { }

  async ionViewWillEnter() {
    if (await this.ob.isDone()) {
      this.router.navigateByUrl('/tabs', { replaceUrl: true });
    }
  }

  skip() { this.finish(); }
  start() { this.finish(); }

  onGoInput(ev: CustomEvent) {
    const v: any = ev?.detail?.value;
    const num = typeof v === 'number' ? v : (v?.upper ?? v?.lower ?? 0);
    this.goVal = Number(num) || 0;

    if (this.goVal >= 95) {
      // optional: haptic or small delay
      this.finish();
    }
  }

  onSlideChange(ev: Event) {
    // Swiper Web Component exposes the Swiper instance on target.swiper
    const swiperEl = ev.target as any;
    const swiper = swiperEl?.swiper;
    this.active = typeof swiper?.activeIndex === 'number' ? swiper.activeIndex : 0;
  }
  onStartDrag() { this.dragging = true; }
  onEndDrag() {
    this.dragging = false;
    if (this.goVal >= 95) {
      this.finish();
    } else {
      setTimeout(() => (this.goVal = 0), 80); // softer snap-back
    }
  }


  private finish() {
    // Optionally mark onboarding done in your service
    // await this.ob.setDone(true);
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
