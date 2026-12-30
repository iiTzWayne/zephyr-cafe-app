import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TransactionHistoryPagePageRoutingModule } from './transaction-history-page-routing.module';

import { TransactionHistoryPagePage } from './transaction-history-page.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TransactionHistoryPagePageRoutingModule
  ],
  declarations: [TransactionHistoryPagePage]
})
export class TransactionHistoryPagePageModule {}
