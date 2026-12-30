import { Component, OnInit } from '@angular/core';
import { StaticListService } from 'src/app/services/static-list.service';
import { Router } from '@angular/router';
import { NavController, ToastController, ModalController, AlertController } from '@ionic/angular';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-payment-page',
  templateUrl: './payment-page.page.html',
  styleUrls: ['./payment-page.page.scss'],
  standalone: false
})
export class PaymentPagePage implements OnInit {
  cartItems: any[] = [];
  total: number = 0;
  discountedTotal: number = 0;
  promoCode: string = '';
  selectedPaymentMethod: string = '';
  cardDetails = {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  };
  saveCard: boolean = false;
  useBiometrics: boolean = false;
  acceptTerms: boolean = false;
  formErrors: any = {};
  isFormValid: boolean = false;
  isProcessing: boolean = false;
  isCvvFocused: boolean = false;
  formattedCardNumber: string = '';
  cardType: string = ''; // 'visa', 'mastercard', etc.

  constructor(
    private database: StaticListService,
    private router: Router,
    private navCtrl: NavController,
    private toastController: ToastController,
    private modalController: ModalController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.loadCartSummary();
    this.validateForm();
  }

  loadCartSummary() {
    this.cartItems = this.database.getCartList();
    this.total = this.cartItems.reduce((sum, item) => sum + item.ProductPrice * item.ProductQuantity, 0);
    this.discountedTotal = this.total;
  }

  getDiscountedTotal() {
    return this.discountedTotal;
  }

  validatePromoCode() {
    this.formErrors.promoCode = this.promoCode && !/^[A-Z0-9]{6,10}$/.test(this.promoCode)
      ? 'Promo code must be 6-10 alphanumeric characters.'
      : '';
    this.validateForm();
  }

  async applyPromo() {
    if (this.formErrors.promoCode) {
      await this.presentToast('Invalid promo code format.', 'warning');
      return;
    }
    if (this.promoCode.toUpperCase() === 'COFFEE10') {
      this.discountedTotal = this.total * 0.9;
      await this.presentToast('Promo applied! 10% off.', 'success');
    } else {
      this.discountedTotal = this.total;
      await this.presentToast('Invalid promo code.', 'warning');
    }
    this.validateForm();
  }

  validateForm() {
    this.formErrors = {};
    let isValid = true;

    if (!this.selectedPaymentMethod) {
      this.formErrors.paymentMethod = 'Please select a payment method.';
      isValid = false;
    }

    if (['credit', 'debit', 'banking'].includes(this.selectedPaymentMethod)) {
      if (!this.cardDetails.cardNumber || !/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/.test(this.cardDetails.cardNumber.trim())) {
        this.formErrors.cardNumber = 'Enter a valid 16-digit card number (e.g., 1234 5678 9012 3456).';
        isValid = false;
      }

      if (!this.cardDetails.expiryDate || !/^(0[1-9]|1[0-2])\/(\d{2})$/.test(this.cardDetails.expiryDate)) {
        this.formErrors.expiryDate = 'Enter a valid expiry date (MM/YY).';
        isValid = false;
      } else {
        const [month, year] = this.cardDetails.expiryDate.split('/');
        const currentYear = new Date().getFullYear() % 100;
        const currentMonth = new Date().getMonth() + 1;
        if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
          this.formErrors.expiryDate = 'Card has expired. Please use a valid card.';
          isValid = false;
        }
      }

      if (!this.cardDetails.cvv || !/^\d{3}$/.test(this.cardDetails.cvv)) {
        this.formErrors.cvv = 'Enter a valid 3-digit CVV.';
        isValid = false;
      }

      if (!this.cardDetails.cardholderName || this.cardDetails.cardholderName.trim().length < 2) {
        this.formErrors.cardholderName = 'Enter a valid cardholder name.';
        isValid = false;
      }
    }

    if (!this.acceptTerms) {
      this.formErrors.terms = 'You must accept the terms and conditions.';
      isValid = false;
    }

    this.isFormValid = isValid;
  }

  formatCardNumber() {
    let value = this.cardDetails.cardNumber.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    this.cardDetails.cardNumber = value.replace(/(.{4})/g, '$1 ').trim();
    this.formattedCardNumber = this.cardDetails.cardNumber;
    this.detectCardType(value);
    this.validateForm();
  }

  detectCardType(number: string) {
    if (/^4/.test(number)) this.cardType = 'visa';
    else if (/^5[1-5]/.test(number)) this.cardType = 'mastercard';
    // Add more as needed (e.g., amex: /^3[47]/)
    else this.cardType = '';
  }

  getCardTypeIcon() {
    if (this.cardType === 'visa') return '/assets/visa.png';
    if (this.cardType === 'mastercard') return '/assets/mastercard.png';
    return '/assets/generic-card.png';
  }

  formatExpiryDate() {
    let value = this.cardDetails.expiryDate.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) value = value.slice(0, 2) + '/' + value.slice(2);
    this.cardDetails.expiryDate = value;
    this.validateForm();
  }

  async onFocus(field: string) {
    if (field === 'cvv') this.isCvvFocused = true;
    await Haptics.impact({ style: ImpactStyle.Light });
  }

  onBlur(field: string) {
    if (field === 'cvv') this.isCvvFocused = false;
  }

  async showCvvTooltip() {
    const alert = await this.alertController.create({
      header: 'Where is the CVV?',
      message: 'The CVV is the 3-digit code on the back of your card. For American Express, it\'s the 4-digit code on the front.',
      buttons: ['OK'],
      cssClass: 'cvv-alert'
    });
    await alert.present();
  }

  goBack() {
    this.navCtrl.back();
  }

  goToProfile() {
    this.router.navigate(['/profilepage']);
  }

  async viewTerms(event: Event) {
    event.preventDefault();
    await this.presentToast('Terms and conditions opened.', 'primary');
  }

  async confirmPayment() {
    this.validateForm();
    if (!this.isFormValid) {
      await this.presentToast('Please fix the errors in the form.', 'warning');
      return;
    }

    if (this.cartItems.length === 0) {
      await this.presentToast('Your cart is empty.', 'warning');
      return;
    }

    this.isProcessing = true;
    setTimeout(async () => {
      this.database.addTransaction(this.cartItems, this.discountedTotal);
      this.database.clearCart();
      if (this.saveCard) {
        // Simulate saving card
        await this.presentToast('Card saved for future use.', 'success');
      }
      if (this.useBiometrics) {
        // Simulate enabling biometrics
        await this.presentToast('Biometrics enabled for payments.', 'success');
      }
      await this.presentToast('Payment successful! Your order is on the way.', 'success');
      this.isProcessing = false;
      this.navCtrl.navigateRoot('/payment-success-page');
    }, 1500);
  }

  async presentToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top',
      color,
      cssClass: 'custom-toast',
      buttons: [{ text: 'Dismiss', role: 'cancel' }]
    });
    await toast.present();
  }
}