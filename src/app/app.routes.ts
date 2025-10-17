import { Routes } from '@angular/router';
import { lockedGuard } from './core/guards/locked.guard';

export const routes: Routes = [
  { path: 'intro', loadComponent: () => import('./intro/intro.page').then(m => m.IntroPage) },
  { path: 'onboarding', loadComponent: () => import('./onboarding/onboarding.page').then(m => m.OnboardingPage) },

  {
    path: 'tabs',
    canActivate: [lockedGuard],
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: '',
    loadComponent: () => import('./intro/intro.page').then( m => m.IntroPage)
  },
  {
    path: 'onboarding',
    loadComponent: () => import('./onboarding/onboarding.page').then( m => m.OnboardingPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
];
