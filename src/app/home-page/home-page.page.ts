import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { StaticListService } from 'src/app/services/static-list.service';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.page.html',
  styleUrls: ['./home-page.page.scss'],
  standalone: false
})
export class HomePagePage implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('swiper', { read: ElementRef }) swiper?: ElementRef<HTMLDivElement>;

  ProductList: any[] = [];
  filteredProductList: any[] = [];
  recommendedProducts: any[] = [];
  searchSuggestions: string[] = [];
  cartItemCount: number = 0;
  isDarkMode: boolean = false;
  private cartCountSubscription: Subscription | undefined;
  isLoading: boolean = true;
  isSearching: boolean = false;

  categories = [
    { name: 'All', active: true },
    { name: 'Coffee', active: false },
    { name: 'Pastries', active: false },
    { name: 'Pasta', active: false },
    { name: 'Salads', active: false },
    { name: 'Desserts', active: false },
    { name: 'British Classic Dish', active: false },
    { name: 'Coffee Bean', active: false },
    { name: 'Matcha Powder', active: false }
  ];

  constructor(
    private database: StaticListService,
    private router: Router,
    private toastController: ToastController
  ) {
    this.ProductList = this.database.getProductList();
    this.filteredProductList = [...this.ProductList];
    this.loadCart();
    this.loadRecommendations();
    this.isLoading = false;
  }

  ngOnInit() {
    this.cartCountSubscription = this.database.cartCount$.subscribe(count => {
      this.cartItemCount = count;
    });

    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    this.isDarkMode = darkModeQuery.matches;
    document.body.classList.toggle('dark', this.isDarkMode);
    darkModeQuery.addEventListener('change', (e) => {
      this.isDarkMode = e.matches;
      document.body.classList.toggle('dark', e.matches);
    });
  }

  ngAfterViewInit() {
    if (!this.swiper) return;
    Object.assign(this.swiper.nativeElement, {
      slidesPerView: 1,
      spaceBetween: 10,
      pagination: { clickable: true },
      navigation: true,
      autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
      effect: 'slide',
      loop: true,
      speed: 800
    });
    this.swiper.nativeElement.addEventListener('swiperslidechange', () => {
      Haptics.impact({ style: ImpactStyle.Light });
    });
    // @ts-ignore - web component method
    this.swiper.nativeElement.initialize();
  }

  ngOnDestroy() {
    if (this.cartCountSubscription) {
      this.cartCountSubscription.unsubscribe();
    }
  }

  trackById(index: number, item: any): number {
    return item.Id || index;
  }

  selectCategory(category: string) {
    this.categories.forEach(cat => cat.active = cat.name === category);
    if (category === 'All') {
      this.filteredProductList = [...this.ProductList];
    } else {
      this.filteredProductList = this.ProductList.filter(item => item.Category === category);
    }
    this.presentToast(`Showing ${category} products`);
  }

  searchProducts(event: any) {
    this.isSearching = true;
    const query = event.target.value.toLowerCase().trim();
    if (query) {
      this.filteredProductList = this.ProductList.filter(item => 
        item.ProductName.toLowerCase().includes(query) || 
        item.ProductDescription.toLowerCase().includes(query)
      );
      this.searchSuggestions = this.ProductList
        .filter(item => item.ProductName.toLowerCase().startsWith(query))
        .map(item => item.ProductName)
        .slice(0, 5);

      const categorySuggestions = this.categories
        .filter(cat => cat.name.toLowerCase().includes(query))
        .map(cat => cat.name);
      this.searchSuggestions = [...new Set([...categorySuggestions, ...this.searchSuggestions])];
    } else {
      this.filteredProductList = [...this.ProductList];
      this.searchSuggestions = [];
    }
    this.presentToast(query ? `Searching for "${query}"` : 'Showing all products');
    setTimeout(() => { this.isSearching = false; }, 300);
  }

  selectSuggestion(suggestion: string) {
    const event = { target: { value: suggestion } };
    this.searchProducts(event);
    this.searchSuggestions = [];
  }

  async presentToast(message: string, undoAction?: () => void) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'top',
      color: 'dark',
      cssClass: 'custom-toast',
      buttons: undoAction ? [
        { text: 'Undo', handler: () => { if (undoAction) undoAction(); } },
        { text: 'Dismiss', role: 'cancel' }
      ] : [{ text: 'Dismiss', role: 'cancel' }]
    });
    await toast.present();
  }

  goToProfile() {
    this.router.navigate(['/profilepage']);
  }

  goToCart() {
    this.router.navigate(['/tabs/CartPage']);
  }

  ProductDetails(id: number) {
    const viewed = JSON.parse(localStorage.getItem('viewed') || '[]');
    if (!viewed.includes(id)) {
      localStorage.setItem('viewed', JSON.stringify([...viewed, id]));
    }
    this.loadRecommendations();
    this.router.navigate(['/productdetail', { PassId: id }]);
  }

  toggleFavorite(id: number) {
    const wasFav = this.database.getProductById(id)?.IsFav ?? false;
    this.database.toggleFavorite(id);
    this.ProductList = this.database.getProductList();
    this.filteredProductList = this.ProductList.filter(item => 
      this.filteredProductList.some(f => f.Id === item.Id)
    );
    this.loadRecommendations();
    const item = this.ProductList.find(product => product.Id === id);
    if (item) {
      this.presentToast(item.IsFav ? `${item.ProductName} added to favorites` : `${item.ProductName} removed from favorites`, () => this.toggleFavorite(id));
      localStorage.setItem('favorites', JSON.stringify(this.database.getFavorites()));
    }
  }

  async quickAddToCart(id: number) {
    const product = this.ProductList.find(item => item.Id === id);
    if (product) {
      // Only add 1 item to the cart
      this.database.AddToCart(id, product.ProductName, product.ProductPrice, product.ProductImage, 1, product.BackgroundColor);
      product.inCart = (product.inCart || 0) + 1;
      this.ProductList = this.database.getProductList();
      this.filteredProductList = this.ProductList.filter(item => 
        this.filteredProductList.some(f => f.Id === item.Id)
      );
      this.cartItemCount = this.database.getCartCount();
      localStorage.setItem('cart', JSON.stringify(this.database.getCartList()));
      await Haptics.impact({ style: ImpactStyle.Light });
      this.presentToast(`${product.ProductName} added to cart`, () => this.updateQuantity(id, -1));
    }
  }

  updateQuantity(id: number, change: number) {
    this.database.updateQuantity(id, change);
    this.ProductList = this.database.getProductList();
    this.filteredProductList = this.ProductList.filter(item => 
      this.filteredProductList.some(f => f.Id === item.Id)
    );
    const item = this.ProductList.find(product => product.Id === id);
    if (item) {
      this.cartItemCount = this.database.getCartCount();
      localStorage.setItem('cart', JSON.stringify(this.database.getCartList()));
      this.presentToast(item.inCart > 0 ? `Updated ${item.ProductName} quantity` : `${item.ProductName} removed from cart`);
    }
  }

  loadCart() {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const cartItems = JSON.parse(cart);
      cartItems.forEach((cartItem: any) => {
        const item = this.ProductList.find(p => p.Id === cartItem.CartId);
        if (item) {
          item.inCart = cartItem.ProductQuantity;
        }
      });
    }
    const favorites = localStorage.getItem('favorites');
    if (favorites) {
      const favoriteItems = JSON.parse(favorites);
      favoriteItems.forEach((favItem: any) => {
        const item = this.ProductList.find(p => p.Id === favItem.Id);
        if (item) {
          item.IsFav = true;
        }
      });
    }
    this.cartItemCount = this.database.getCartCount();
  }

  loadViewedHistory() {
    const viewed = JSON.parse(localStorage.getItem('viewed') || '[]');
    return this.ProductList.filter(item => viewed.includes(item.Id));
  }

  loadRecommendations() {
    this.recommendedProducts = this.ProductList.filter(item => item.IsFav).slice(0, 4);
    if (this.recommendedProducts.length < 4) {
      const viewedItems = this.loadViewedHistory().filter(item => !item.IsFav).slice(0, 2);
      const randomItems = this.ProductList
        .filter(item => !item.IsFav && !viewedItems.some(v => v.Id === item.Id))
        .sort(() => 0.5 - Math.random())
        .slice(0, 4 - this.recommendedProducts.length - viewedItems.length);
      this.recommendedProducts = [...this.recommendedProducts, ...viewedItems, ...randomItems];
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark', this.isDarkMode);
  }

  doRefresh(event: any) {
    this.isLoading = true;
    setTimeout(() => {
      this.ProductList = this.database.getProductList();
      this.filteredProductList = [...this.ProductList];
      this.loadCart();
      this.loadRecommendations();
      this.isLoading = false;
      event.target.complete();
    }, 2000);
  }

  async navigateToCategory(category: string) {
    await Haptics.impact({ style: ImpactStyle.Medium });
    this.selectCategory(category);
    const menuTitle = document.getElementById('menu-title');
    if (menuTitle) {
      menuTitle.scrollIntoView({ behavior: 'smooth' });
    }
  }
}