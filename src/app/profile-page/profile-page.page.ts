import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.page.html',
  styleUrls: ['./profile-page.page.scss'],
  standalone: false
})
export class ProfilePagePage implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;

  profilePic: string = localStorage.getItem('profilePic') || '/assets/ShopLogo.png';
  username: string = localStorage.getItem('username') || 'Wayne Loke';
  phoneNum: string = localStorage.getItem('phoneNum') || '+60182718727';
  email: string = localStorage.getItem('email') || 'wayneloke@gmail.com';
  statusMessage: string = localStorage.getItem('statusMessage') || '';
  originalStatus: string = '';
  originalUsername: string = '';
  originalPhone: string = '';
  originalEmail: string = '';
  isDarkMode: boolean = localStorage.getItem('darkMode') === 'true';
  isStatusEditable: boolean = false;
  isEditingUsername: boolean = false;
  isEditingContact: boolean = false;
  isProfilePicLoading: boolean = false;
  usernameError: string = '';
  statusError: string = '';
  phoneError: string = '';
  emailError: string = '';

  constructor(
    private router: Router,
    private toastController: ToastController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    document.body.classList.toggle('dark', this.isDarkMode);
  }

  async showToast(message: string, color: string = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 2500,
      position: 'bottom',
      color,
      buttons: [{ text: 'OK', role: 'cancel' }],
      cssClass: 'custom-toast'
    });
    await toast.present();
  }

  goToHome() {
    this.router.navigate(['/tabs/HomePage']);
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark', this.isDarkMode);
    localStorage.setItem('darkMode', this.isDarkMode.toString());
    this.showToast(`Dark mode ${this.isDarkMode ? 'enabled' : 'disabled'}`);
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      if (!file.type.startsWith('image/')) {
        this.showToast('Please select a valid image file', 'danger');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        this.showToast('Image size must be under 5MB', 'danger');
        return;
      }

      this.isProfilePicLoading = true;
      const reader = new FileReader();
      reader.onload = () => {
        // Simulate cropping (for demo; integrate a cropper library like Cropper.js for real cropping)
        this.profilePic = reader.result as string;
        localStorage.setItem('profilePic', this.profilePic);
        this.isProfilePicLoading = false;
        this.showToast('Profile picture updated successfully');
      };
      reader.onerror = () => {
        this.isProfilePicLoading = false;
        this.showToast('Error loading image', 'danger');
      };
      reader.readAsDataURL(file);
    }
  }

  handleImageError() {
    this.profilePic = 'https://ionicframework.com/docs/img/demos/avatar.svg';
    this.isProfilePicLoading = false;
  }

  validateUsername() {
    this.usernameError = '';
    if (!this.username.trim()) {
      this.usernameError = 'Username cannot be empty';
    } else if (this.username.length > 30) {
      this.usernameError = 'Username must be 30 characters or less';
    }
  }

  toggleUsernameEdit() {
    this.originalUsername = this.username;
    this.isEditingUsername = true;
    this.usernameError = '';
  }

  saveUsername() {
    this.validateUsername();
    if (this.usernameError) {
      this.showToast(this.usernameError, 'danger');
      return;
    }
    localStorage.setItem('username', this.username.trim());
    this.isEditingUsername = false;
    this.showToast('Username updated');
  }

  cancelUsernameEdit() {
    this.username = this.originalUsername;
    this.isEditingUsername = false;
    this.usernameError = '';
  }

  validateStatus() {
    this.statusError = '';
    if (this.statusMessage.length > 120) {
      this.statusError = 'Status must be 120 characters or less';
    }
  }

  toggleStatusEdit() {
    this.originalStatus = this.statusMessage;
    this.isStatusEditable = !this.isStatusEditable;
    this.statusError = '';
  }

  saveStatus() {
    this.validateStatus();
    if (this.statusError) {
      this.showToast(this.statusError, 'danger');
      return;
    }
    localStorage.setItem('statusMessage', this.statusMessage.trim());
    this.isStatusEditable = false;
    this.showToast('Status updated');
  }

  cancelStatusEdit() {
    this.statusMessage = this.originalStatus;
    this.isStatusEditable = false;
    this.statusError = '';
  }

  validatePhone() {
    this.phoneError = '';
    if (!this.phoneNum || !/^\+\d{10,15}$/.test(this.phoneNum)) {
      this.phoneError = 'Invalid phone number format (e.g., +1234567890)';
    }
  }

  validateEmail() {
    this.emailError = '';
    if (!this.email || !/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(this.email)) {
      this.emailError = 'Invalid email format';
    }
  }

  toggleContactEdit() {
    this.originalPhone = this.phoneNum;
    this.originalEmail = this.email;
    this.isEditingContact = true;
    this.phoneError = '';
    this.emailError = '';
  }

  saveContact() {
    this.validatePhone();
    this.validateEmail();
    if (this.phoneError || this.emailError) {
      this.showToast(this.phoneError || this.emailError, 'danger');
      return;
    }
    localStorage.setItem('phoneNum', this.phoneNum.trim());
    localStorage.setItem('email', this.email.trim());
    this.isEditingContact = false;
    this.showToast('Contact information updated');
  }

  cancelContactEdit() {
    this.phoneNum = this.originalPhone;
    this.email = this.originalEmail;
    this.isEditingContact = false;
    this.phoneError = '';
    this.emailError = '';
  }

  openOrderHistory() {
    this.router.navigate(['/tabs/TransactionHistory']);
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
          }
        }
      ]
    });
    await alert.present();
  }
}