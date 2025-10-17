import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadComponent: () => import('./tab1/tab1.page').then((m) => m.Tab1Page),
      },
      {
        path: 'transactions',
        loadComponent: () => import('./transactions/transactions.page').then((m) => m.TransactionsPage),
      },
      {
        path: 'cards',
        loadComponent: () => import('./card/card.page').then(m => m.CardPage),
      },
      {
        path: 'more',
        loadComponent: () => import('./more/more.page').then(m => m.MorePage),
      },
      {
        path: 'footprints',
        loadComponent: () => import('./footprints/footprints.page').then(m => m.FootprintsPage),
      },
      {
        path: 'profile',
        loadComponent: () => import('./more/profile/profile.page').then( m => m.ProfilePage)
      },
      {
        path: 'security',
        loadComponent: () => import('./more/security/security.page').then( m => m.SecurityPage)
      },
      {
        path: 'security/change-pin',
        loadComponent: () => import('./more/security/change-pin/change-pin.page').then(m => m.ChangePinPage)
      },
      {
        path: 'security/change-password',
        loadComponent: () => import('./more/security/change-password/change-password.page').then(m => m.ChangePasswordPage)
      },
      {
        path: 'security/devices',
        loadComponent: () => import('./more/security/devices/devices.page').then(m => m.DevicesPage)
      },
      {
        path: 'about',
        loadComponent: () => import('./more/about/about.page').then( m => m.AboutPage)
      },
      {
        path: 'rates',
        loadComponent: () => import('./rates/rates.page').then(m => m.RatesPage),
      },
      {
        path: 'send',
        loadComponent: () => import('./send/send.page').then(m => m.SendPage),
      },
      {
        path: '',
        redirectTo: 'tab1',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'profile',
    loadComponent: () => import('./more/profile/profile.page').then( m => m.ProfilePage)
  },
  {
    path: 'security',
    loadComponent: () => import('./more/security/security.page').then( m => m.SecurityPage)
  },
  {
    path: 'change-pin',
    loadComponent: () => import('./more/security/change-pin/change-pin.page').then( m => m.ChangePinPage)
  },
  {
    path: 'change-password',
    loadComponent: () => import('./more/security/change-password/change-password.page').then( m => m.ChangePasswordPage)
  },
  {
    path: 'devices',
    loadComponent: () => import('./more/security/devices/devices.page').then( m => m.DevicesPage)
  },
  {
    path: 'about',
    loadComponent: () => import('./more/about/about.page').then( m => m.AboutPage)
  },
];