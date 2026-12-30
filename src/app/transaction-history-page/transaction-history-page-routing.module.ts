import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TransactionHistoryPagePage } from './transaction-history-page.page';

const routes: Routes = [
  {
    path: '',
    component: TransactionHistoryPagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TransactionHistoryPagePageRoutingModule {}
