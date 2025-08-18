import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// 👇 Ionicons local registration
import { addIcons } from 'ionicons';
import {
  downloadOutline,
  sendOutline,
  qrCodeOutline,
  cardOutline,
  trendingUpOutline,
  homeOutline,
  swapHorizontalOutline,
  ellipsisHorizontalOutline,
  filterOutline,
} from 'ionicons/icons';
import { register } from 'swiper/element/bundle';  // Web Component version

addIcons({
  'download-outline': downloadOutline,
  'send-outline': sendOutline,
  'qr-code-outline': qrCodeOutline,
  'card-outline': cardOutline,
  'trending-up-outline': trendingUpOutline,
  'home-outline': homeOutline,
  'swap-horizontal-outline': swapHorizontalOutline,
  'ellipsis-horizontal-outline':ellipsisHorizontalOutline,
  'filter-outline': filterOutline
});
register();

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
