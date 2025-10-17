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
  arrowBackCircleOutline,
  flagOutline,
  businessOutline,
  gridOutline,
  mailOutline,
  lockClosedOutline,
  chevronDownOutline,
  searchOutline,
  chevronBackOutline,
  person,
  personOutline,
  callOutline,
  shieldCheckmarkOutline,
  globeOutline,
  planetOutline,
  languageOutline,
  footstepsOutline,
  informationCircleOutline,
  logOutOutline,
  chatboxEllipsesOutline,
  calendarOutline,
  at,
  atOutline,
  keyOutline,
  fingerPrintOutline,
  phonePortraitOutline,
  checkmarkCircleOutline,
  eyeOffOutline,
  eye,
  eyeOutline,
  openOutline,
  logoX,
  logoInstagram,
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
  'filter-outline': filterOutline,
  'arrow-down-circle-outline':arrowBackCircleOutline,
  'flash-outline':flagOutline,
  'business-outline': businessOutline,
  'grid-outline':gridOutline,
  'mail-outline':mailOutline,
  'lock-closed-outline': lockClosedOutline,
  'chevron-down-outline': chevronDownOutline,
  'search-outline':searchOutline,
  'chevron-back-outline':chevronBackOutline,
  'person-outline':personOutline,
  'call-outline': callOutline,
  'shield-checkmark-outline':shieldCheckmarkOutline,
  'globe-outline': globeOutline,
  'planet-outline':planetOutline,
  'language-outline':languageOutline,
  'footsteps-outline':footstepsOutline,
  'information-circle-outline':informationCircleOutline,
  'log-out-outline':logOutOutline,
  'chatbox-ellipses-outline':chatboxEllipsesOutline,
  'calendar-outline': calendarOutline,
  'at-outline':atOutline,
  'key-outline':keyOutline,
  'finger-print-outline':fingerPrintOutline,
  'phone-portrait-outline':phonePortraitOutline,
  'checkmark-circle-outline':checkmarkCircleOutline,
  'eye-off-outline':eyeOffOutline,
  'eye-outline':eyeOutline,
  'open-outline':openOutline,
  'logo-twitter':logoX,
  'logo-instagram':logoInstagram


});
register();

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
