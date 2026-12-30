import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { StaticListService } from '../services/static-list.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart-page.page.html',
  styleUrls: ['./cart-page.page.scss'],
  standalone: false
})
export class CartPagePage implements OnInit {
  mycartItem: any[] = [];
  cartItemCount: number = 0;

  constructor(
    private staticListService: StaticListService,
    private navCtrl: NavController,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  ionViewWillEnter() {
    this.loadCart();
  }

  loadCart() {
    this.mycartItem = this.staticListService.getCartList().map(item => {
      const product = this.staticListService.getItemById(item.CartId);
      return { ...item, isFavorite: product?.IsFav || false, BackgroundColor: item.BackgroundColor || this.getRandomBackgroundColor() };
    });
    this.updateCartCount();
  }

  goToHome() {
    this.navCtrl.navigateBack('/tabs/HomePage');
  }

  goToProfile() {
    this.router.navigate(['/profilepage']);
  }

  minusQty(cartId: number) {
    const item = this.mycartItem.find(i => i.CartId === cartId);
    if (item && item.ProductQuantity > 0) {
      this.staticListService.updateQuantity(cartId, -1);
      this.loadCart();
      this.showToast(item.ProductQuantity > 0 ? `${item.ProductName} quantity decreased` : `${item.ProductName} removed from cart`, 'success');
    } else {
      this.showToast('Item not found or quantity is zero', 'warning');
    }
  }

  plusQty(cartId: number) {
    const item = this.mycartItem.find(i => i.CartId === cartId);
    if (item) {
      this.staticListService.updateQuantity(cartId, 1);
      this.loadCart();
      this.showToast(`${item.ProductName} quantity increased`, 'success');
    } else {
      this.showToast('Item not found', 'danger');
    }
  }

  removeItem(cartId: number) {
    const item = this.mycartItem.find(i => i.CartId === cartId);
    if (item) {
      this.staticListService.updateQuantity(cartId, -item.ProductQuantity);
      this.loadCart();
      this.showToast(`${item.ProductName} removed from cart`, 'success');
    } else {
      this.showToast('Item not found', 'danger');
    }
  }

  toggleFavorite(cartId: number) {
    this.staticListService.toggleFavorite(cartId);
    this.loadCart();
    const item = this.staticListService.getItemById(cartId);
    if (item) {
      this.showToast(item.IsFav ? `${item.ProductName} added to favorites` : `${item.ProductName} removed from favorites`, 'success');
    } else {
      this.showToast('Item not found', 'danger');
    }
  }

  calculateTotalPrice() {
    return this.mycartItem.reduce((total, item) => total + item.ProductPrice * item.ProductQuantity, 0);
  }
  
  checkout() {
    this.showToast('Proceeding to payment', 'success');
    this.navCtrl.navigateForward('/PaymentPage');
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      color,
      duration: 2000,
      position: 'top',
    });
    await toast.present();
  }

  private updateCartCount() {
    this.cartItemCount = this.staticListService.getCartCount();
  }

  private getRandomBackgroundColor(): string {
    const colors = ['#f9e4c7', '#e8d4b5', '#d9c2a6', '#c8b099'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}