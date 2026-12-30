import { Component, OnInit } from '@angular/core';
import { StaticListService } from 'src/app/services/static-list.service';
import { Router } from '@angular/router';
import { ToastController, AnimationController } from '@ionic/angular';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-transaction-history-page',
  templateUrl: './transaction-history-page.page.html',
  styleUrls: ['./transaction-history-page.page.scss'],
  standalone: false,
  animations: [
    trigger('expandCollapse', [
      state('open', style({ height: '*', opacity: 1 })),
      state('closed', style({ height: 0, opacity: 0, overflow: 'hidden' })),
      transition('closed <=> open', animate('300ms ease-in-out'))
    ])
  ]
})
export class TransactionHistoryPagePage implements OnInit {
  transactions: any[] = [];
  filteredTransactions: any[] = [];
  expandedTransaction: number | null = null;
  filterType: string = 'all';
  sortOrder: 'asc' | 'desc' = 'desc';
  totalSpent: number = 0;
  totalPoints: number = 0;
  isLoading: boolean = false;
  loadError: boolean = false;
  errorMessage: string = 'Failed to load transactions. Please try again.';
  searchQuery: string = '';
  isFilterCollapsed: boolean = false;

  constructor(
    private database: StaticListService,
    private router: Router,
    private toastCtrl: ToastController,
    private animationCtrl: AnimationController
  ) {}

  ngOnInit() {
    this.loadTransactions();
  }

  async loadTransactions() {
    this.isLoading = true;
    try {
      this.transactions = await this.database.getTransactionList();
      this.totalSpent = this.transactions.reduce((sum, t) => sum + t.total, 0);
      this.totalPoints = this.transactions.reduce((sum, t) => sum + (t.points || 0), 0);
      this.applyFilter();
    } catch (error) {
      this.loadError = true;
      this.errorMessage = error instanceof Error ? error.message : 'Failed to load transactions. Please try again.';
      await this.showToast(this.errorMessage, 'danger');
    } finally {
      this.isLoading = false;
    }
  }

  async retryLoad() {
    this.loadError = false;
    await this.loadTransactions();
  }

  searchTransactions() {
    this.applyFilter();
  }

  applyFilter() {
    let filtered = this.transactions;
    
    // Apply status filter
    if (this.filterType !== 'all') {
      filtered = filtered.filter(t => t.status.toLowerCase() === this.filterType);
    }

    // Apply search query
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(t => 
        t.date.toLowerCase().includes(query) ||
        t.items.some((item: any) => item.ProductName.toLowerCase().includes(query))
      );
    }

    // Apply sorting
    this.filteredTransactions = filtered.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });
  }

  toggleSort() {
    this.sortOrder = this.sortOrder === 'desc' ? 'asc' : 'desc';
    this.applyFilter();
    this.showToast(`Sorted by date (${this.sortOrder === 'desc' ? 'newest first' : 'oldest first'})`, 'primary');
  }

  toggleFilterBar() {
    this.isFilterCollapsed = !this.isFilterCollapsed;
  }

  toggleExpand(id: number) {
    this.expandedTransaction = this.expandedTransaction === id ? null : id;
  }

  handleKey(event: KeyboardEvent, id: number) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggleExpand(id);
    }
  }

  async reorder(transaction: any) {
    try {
      transaction.items.forEach((item: any) => {
        this.database.AddToCart(
          item.CartId,
          item.ProductName,
          item.ProductPrice,
          item.ProductImage,
          item.ProductQuantity,
          item.BackgroundColor
        );
      });
      await this.showToast('Items added to cart', 'success');
      this.router.navigate(['/tabs/CartPage']);
    } catch (error) {
      await this.showToast('Failed to reorder items', 'danger');
    }
  }

  async shareReceipt(transaction: any) {
    // Placeholder for sharing logic (e.g., Web Share API or social share)
    await this.showToast('Receipt sharing is not implemented yet', 'warning');
  }

  goToProfile() {
    this.router.navigate(['/profilepage']);
  }

  goToHome(event: Event) {
    event.preventDefault();
    this.router.navigate(['/tabs/HomePage']);
  }

  async doRefresh(event: any) {
    await this.loadTransactions();
    event.target.complete();
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      color,
      duration: 2000,
      position: 'bottom',
      buttons: [{ text: 'Dismiss', role: 'cancel' }],
      cssClass: 'custom-toast'
    });
    await toast.present();
  }
}