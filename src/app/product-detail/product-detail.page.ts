import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { NavController, ToastController } from '@ionic/angular';
import { StaticListService } from '../services/static-list.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: false
})
export class ProductDetailPage implements OnInit {
  selectedProduct: any;
  totalQuantity: number = 1;
  cartItemCount: number = 0;
  dynamicColor: string = '';
  dynamicGradient: string = '';

  @ViewChild('carousel', { static: false }) carousel?: ElementRef;

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute,
    private database: StaticListService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.activeRoute.paramMap.subscribe((params: ParamMap) => {
      const filterId = Number(params.get('PassId'));
      const filterItem = this.database.getItemById(filterId);
      if (filterItem) {
        this.selectedProduct = filterItem;
        this.dynamicColor = this.selectedProduct.BackgroundColor;
        this.dynamicGradient = this.selectedProduct.BackgroundColor;
        this.totalQuantity = this.selectedProduct.inCart || 1;
        this.updateCartCount();
      } else {
        this.showToast('Product not found', 'danger');
        this.navCtrl.navigateBack('/tabs/HomePage');
      }
    });
  }

  scrollCarousel(direction: 'left' | 'right') {
    if (this.carousel) {
      const scrollAmount = direction === 'right' ? 140 : -140;
      this.carousel.nativeElement.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  }

  async BuyNow() {
    if (this.selectedProduct) {
      this.database.AddToCart(
        this.selectedProduct.Id,
        this.selectedProduct.ProductName,
        this.selectedProduct.ProductPrice,
        this.selectedProduct.ProductImage,
        this.totalQuantity,
        this.selectedProduct.BackgroundColor
      );
      await this.showToast(`${this.selectedProduct.ProductName} added to cart`, 'success');
      this.updateCartCount();
      this.navCtrl.navigateForward('/tabs/CartPage');
    } else {
      await this.showToast('Product not found', 'danger');
    }
  }

  async toggleFavorite() {
    if (this.selectedProduct) {
      const productId = this.selectedProduct.Id;
      const wasFav = this.selectedProduct.IsFav;
      this.database.toggleFavorite(productId);
      // Sync selectedProduct with ProductList
      this.selectedProduct = this.database.getItemById(productId);
      localStorage.setItem('favorites', JSON.stringify(this.database.getFavorites()));
      await this.showToast(
        this.selectedProduct.IsFav
          ? `${this.selectedProduct.ProductName} added to favorites`
          : `${this.selectedProduct.ProductName} removed from favorites`,
        'success',
        () => this.toggleFavorite() // Undo action
      );
    } else {
      await this.showToast('Product not found', 'danger');
    }
  }

  async MinusQuantity() {
    if (this.totalQuantity <= 1) {
      await this.showToast('Quantity cannot be less than 1', 'warning');
      return;
    }
    this.totalQuantity -= 1;
  }

  PlusQuantity() {
    this.totalQuantity += 1;
  }

  BackToHomePage() {
    this.navCtrl.navigateBack('/tabs/HomePage');
  }

  private async showToast(message: string, color: string, undoAction?: () => void) {
    const toast = await this.toastCtrl.create({
      message,
      color,
      duration: 2000,
      position: 'top',
      cssClass: 'custom-toast',
      icon: 'cafe-outline',
      buttons: undoAction
        ? [
            { text: 'Undo', handler: () => { if (undoAction) undoAction(); } },
            { text: 'Dismiss', role: 'cancel' }
          ]
        : [{ text: 'Dismiss', role: 'cancel' }]
    });
    await toast.present();
  }

  private updateCartCount() {
    this.cartItemCount = this.database.getCartCount();
  }
}