import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { StaticListService } from 'src/app/services/static-list.service';
import { ToastController, AlertController } from '@ionic/angular';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false
})
export class TabsPage implements OnInit, OnDestroy {
  cartItemCount: number = 0;
  private cartCountSubscription: Subscription | undefined;

  constructor(
    private router: Router,
    private database: StaticListService,
    private toastController: ToastController,
    private alertController: AlertController
  ) {
    this.loadCart();
  }

  ngOnInit() {
    this.cartCountSubscription = this.database.cartCount$.subscribe(count => {
      this.cartItemCount = count;
      this.presentToast(`Cart updated: ${count} item${count !== 1 ? 's' : ''}`, 'primary');
    });

    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    document.body.classList.toggle('dark', darkModeQuery.matches);
    darkModeQuery.addEventListener('change', (e) => {
      document.body.classList.toggle('dark', e.matches);
    });
  }

  ngOnDestroy() {
    if (this.cartCountSubscription) {
      this.cartCountSubscription.unsubscribe();
    }
  }

  async presentToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top',
      color,
      cssClass: 'custom-toast',
      icon: 'cafe-outline',
      buttons: [{ text: 'Dismiss', role: 'cancel' }]
    });
    await toast.present();
  }

  loadCart() {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const cartItems = JSON.parse(cart);
      this.cartItemCount = cartItems.reduce((sum: number, item: any) => sum + (item.ProductQuantity || 0), 0);
    }
  }

  goToCart() {
    this.router.navigate(['/tabs/CartPage']);
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to log out?',
      cssClass: 'custom-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'alert-cancel'
        },
        {
          text: 'Logout',
          cssClass: 'alert-confirm',
          handler: () => {
            localStorage.clear();
            this.presentToast('Logged out successfully', 'success');
            this.router.navigate(['/loginpage']);
          }
        }
      ]
    });
    await alert.present();
  }
}