import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { StaticListService } from '../services/static-list.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites-page.page.html',
  styleUrls: ['./favorites-page.page.scss'],
  standalone: false
})
export class FavoritesPagePage implements OnInit {
  favoriteItems: any[] = [];
  filteredFavoriteItems: any[] = [];
  cartCount: number = 0;

  constructor(
    private navCtrl: NavController,
    private staticListService: StaticListService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.loadFavorites();
    this.updateCartCount();
  }

  ionViewWillEnter() {
    this.loadFavorites();
    this.updateCartCount();
  }

  loadFavorites() {
    this.favoriteItems = this.staticListService.getFavorites();
    this.filteredFavoriteItems = [...this.favoriteItems];
  }

  goToHome() {
    this.navCtrl.navigateBack('/tabs/HomePage');
  }

  goToProfile() {
    this.navCtrl.navigateForward('/profilepage');
  }
  
  ProductDetails(id: number) {
    this.router.navigate(['/productdetail', { PassId: id }]);
  }

  async toggleFavorite(id: number) {
    this.staticListService.toggleFavorite(id);
    this.loadFavorites();
    const item = this.staticListService.getItemById(id);
    if (item) {
      await this.showToast(
        item.IsFav ? `${item.ProductName} added to favorites` : `${item.ProductName} removed from favorites`,
        'success'
      );
    } else {
      await this.showToast('Item not found', 'danger');
    }
  }

  async updateQuantity(id: number, change: number) {
    this.staticListService.updateQuantity(id, change);
    this.loadFavorites();
    const item = this.staticListService.getItemById(id);
    if (item) {
      await this.showToast(
        change > 0 ? `${item.ProductName} quantity increased` : `${item.ProductName} quantity decreased`,
        'success'
      );
      this.updateCartCount();
    } else {
      await this.showToast('Item not found', 'danger');
    }
  }

  async quickAddToCart(id: number) {
    this.staticListService.quickAddToCart(id);
    this.loadFavorites();
    const item = this.staticListService.getItemById(id);
    if (item) {
      await this.showToast(`${item.ProductName} added to cart`, 'success');
      this.updateCartCount();
    } else {
      await this.showToast('Item not found', 'danger');
    }
  }

  filterFavorites(event: any) {
    const filterValue = event.detail.value;
    this.filteredFavoriteItems = this.favoriteItems.filter(item => {
      if (filterValue === 'all') return true;
      if (filterValue === 'coffee') {
        return ['Cappuccino', 'Matcha Latte', 'Caramel Macchiato', 'Mocha', 'Espresso', 'Americano', 'Flat White', 'Iced Coffee', 'Affogato', 'Cold Brew'].includes(item.ProductName);
      }
      if (filterValue === 'pastries') {
        return ['Croissants (3pcs)', 'Mushroom Quiche', 'Blueberry Cheesecake Slice', 'Bagel with black & white sesame', 'Tiramisu', 'Avocado Toast'].includes(item.ProductName);
      }
      if (filterValue === 'pasta') {
        return ['Pesto Pasta', 'Carbonara'].includes(item.ProductName);
      }
      return false;
    });
  }

  sortFavorites(event: any) {
    const sortValue = event.detail.value;
    this.filteredFavoriteItems.sort((a, b) => {
      if (sortValue === 'name-asc') {
        return a.ProductName.localeCompare(b.ProductName);
      }
      if (sortValue === 'name-desc') {
        return b.ProductName.localeCompare(a.ProductName);
      }
      if (sortValue === 'price-asc') {
        return a.ProductPrice - b.ProductPrice;
      }
      if (sortValue === 'price-desc') {
        return b.ProductPrice - a.ProductPrice;
      }
      return 0;
    });
    this.filteredFavoriteItems = [...this.filteredFavoriteItems]; // Trigger change detection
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
    this.cartCount = this.staticListService.getCartCount();
  }
}