import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'HomePage',
        loadChildren: () => import('../home-page/home-page.module').then(m => m.HomePagePageModule)
      },
      {
        path: 'Fav',
        loadChildren: () => import('../favorites-page/favorites-page.module').then(m => m.FavoritesPagePageModule)
      },
      {
        path: 'CartPage',
        loadChildren: () => import('../cart-page/cart-page.module').then(m => m.CartPagePageModule)
      },
      {
        path: 'TransactionHistory',
        loadChildren: () => import('../transaction-history-page/transaction-history-page.module').then(m => m.TransactionHistoryPagePageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/HomePage',
        pathMatch: "full"
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
