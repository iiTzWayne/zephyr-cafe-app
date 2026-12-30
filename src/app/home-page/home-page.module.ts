import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HomePagePageRoutingModule } from './home-page-routing.module';

import { HomePagePage } from './home-page.page';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'; // Import if using custom elements like Swiper

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomePagePageRoutingModule
  ],
  declarations: [HomePagePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] // Add this line if you are using custom elements like Swiper
})
export class HomePagePageModule {}
