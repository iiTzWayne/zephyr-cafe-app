import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, AlertController } from '@ionic/angular';
import { StaticListService } from 'src/app/services/static-list.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private router: Router,
    private database: StaticListService,
    private toastController: ToastController,
    private alertController: AlertController
  ) {}
  
  goToHomePage() {
    this.router.navigate(['/tabs/HomePage']);
  }
  
  goToProfile() {
    this.router.navigate(['/profilepage']);
  }

  goToFavoritePage() {
    this.router.navigate(['/tabs/Fav']);
  }

  goToCart() {
    this.router.navigate(['/tabs/CartPage']);
  }

  goToTransactionHistoryPage() {
    this.router.navigate(['/tabs/TransactionHistory']);
  }
  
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
            localStorage.clear();
            this.showToast('Logged out successfully');
            this.router.navigate(['/loginpage']);
            const menu = document.querySelector('ion-menu');
            if (menu) {
              menu.close();
            }
          }
        }
      ]
    });
    await alert.present();
  }
}
