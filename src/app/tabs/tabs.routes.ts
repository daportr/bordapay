import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadComponent: () =>
          import('./tab1/tab1.page').then((m) => m.Tab1Page),
      },
      {
        path: 'transactions',
        loadComponent: () =>
          import('./transactions/transactions.page').then((m) => m.TransactionsPage),
      },
      {
        path: 'cards',
        loadComponent: () => import('./card/card.page').then(m => m.CardPage),
      },
      
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full',
  },
  {
    path: 'more',
    loadComponent: () => import('./more/more.page').then( m => m.MorePage)
  },
  {
    path: 'transactions',
    loadComponent: () => import('./transactions/transactions.page').then( m => m.TransactionsPage)
  },
  {
    path: 'card',
    loadComponent: () => import('./card/card.page').then( m => m.CardPage)
  },
];
