import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { count } from 'rxjs';
import { StaticListService } from 'src/app/services/static-list.service';
import { ToastController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone:false
})
export class TabsPage implements OnInit {
  cartItemCount: number = 0;

  constructor(
    private router: Router,
    private database: StaticListService,
    private toastController: ToastController,
    private alertController: AlertController
  ) {
    this.loadCart();
  }

  ngOnInit() {}

    async showToast(message: string, color: string = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 2500,
      position: 'bottom',
      color,
      buttons: [{ text: 'OK', role: 'cancel' }]
    });
    await toast.present();
  }


  loadCart() {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const cartItems = JSON.parse(cart);
      this.cartItemCount = cartItems.reduce((sum: number, item: any) => sum + (item.inCart || 0), 0);
    }
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to log out?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Logout',
          handler: () => {
            localStorage.clear(); // Clear all local storage for clean logout
            this.showToast('Logged out successfully');
            this.router.navigate(['/loginpage']);
          }
        }
      ]
    });
    await alert.present();
  }
}