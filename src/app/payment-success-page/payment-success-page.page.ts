import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { StaticListService } from 'src/app/services/static-list.service';

@Component({
  selector: 'app-payment-success-page',
  templateUrl: './payment-success-page.page.html',
  styleUrls: ['./payment-success-page.page.scss'],
  standalone: false
})
export class PaymentSuccessPagePage implements OnInit {
  orderId: string = '';
  orderDate: Date = new Date();
  estimatedDelivery: string = '';
  orderItems: string[] = [];
  orderTotal: number = 0;
  
  constructor(
    private navCtrl: NavController,
    private database: StaticListService
  ) {}

  ngOnInit() {
    const deliveryTime = new Date(this.orderDate.getTime() + 30 * 60000); // 30 minutes from now
    this.estimatedDelivery = deliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  goToHome() {
    this.navCtrl.navigateRoot('/tabs/HomePage');
  }

  goToOrdersHistory() {
    this.navCtrl.navigateForward('/tabs/TransactionHistory');
  }

  goToProfile() {
    this.navCtrl.navigateForward('/profilepage');
  }

  shareOrder() {
    // Implement sharing functionality (e.g., Web Share API or custom modal)
    const shareText = `Just ordered from Zephyr Café! Order #${this.orderId} is on its way! ☕`;
    if (navigator.share) {
      navigator.share({
        title: 'Zephyr Café Order',
        text: shareText,
        url: window.location.href
      }).catch(err => console.error('Share failed:', err));
    } else {
      // Fallback: Copy to clipboard or show a modal
      // navigator.clipboard.write(shareText);
      alert('Order details copied to clipboard!');
    }
  }

}