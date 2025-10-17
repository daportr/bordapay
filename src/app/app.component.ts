import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController, Platform } from '@ionic/angular';
import { RouterOutlet } from '@angular/router';
import { IdleService } from './core/services/idle.service';
import { LockScreenComponent } from './core/components/lock-screen/lock-screen.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule, RouterOutlet],
  template: '<router-outlet />'
})
export class AppComponent implements OnInit {
  private lockModalPresent = false;

  constructor(
    private idle: IdleService,
    private modalCtrl: ModalController,
    private platform: Platform
  ) {}

  async ngOnInit() {
    // Start idle timer
    this.idle.timeout = 100_000; // 20 seconds (tune for production)
    this.idle.start();

    // Optional: lock immediately when app goes to background
    this.platform.pause.subscribe(() => this.idle.lockNow());

    // Watch lock state to show/hide the lock screen
    // this.idle.locked$.subscribe(async (locked) => {
    //   if (locked && !this.lockModalPresent) {
    //     this.lockModalPresent = true;
    //     const m = await this.modalCtrl.create({
    //       component: LockScreenComponent,
    //       canDismiss: true,
    //       backdropDismiss: false,
    //       cssClass: 'lock-fullscreen'
    //     });
    //     await m.present();
    //     await m.onDidDismiss();
    //     this.lockModalPresent = false;
    //   }
    // });
  }
}
