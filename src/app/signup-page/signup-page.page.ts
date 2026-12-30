import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { NgForm } from '@angular/forms';

// This component controls the signup page
@Component({
  selector: 'app-signup-page',
  templateUrl: './signup-page.page.html',
  styleUrls: ['./signup-page.page.scss'],
  standalone: false
})
export class SignupPagePage implements OnInit {
  // Form variables
  username: string = '';
  email: string = '';
  phoneNumber: string = '';
  password: string = '';
  confirmPassword: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  usernameInvalid: boolean = false;
  emailInvalid: boolean = false;
  phoneInvalid: boolean = false;
  passwordInvalid: boolean = false;
  confirmPasswordInvalid: boolean = false;
  isLoading: boolean = false;
  signupError: string = '';
  stayLoggedIn: boolean = false;

  constructor(
    private router: Router, // For navigating between pages
    private toastController: ToastController // For showing popup messages
  ) {}

  // Runs when the page loads
  ngOnInit() {
    // Apply dark mode if saved in local storage
    document.body.classList.toggle('dark', localStorage.getItem('darkMode') === 'true');
    // Check if already logged in
    if (localStorage.getItem('stayLoggedIn') === 'true' && localStorage.getItem('user')) {
      this.router.navigate(['/profile-page']);
    }
  }

  // Validate username (min 3 characters, letters and numbers only)
  validateUsername() {
    const usernamePattern = /^[a-zA-Z0-9]{3,}$/;
    this.usernameInvalid = !usernamePattern.test(this.username);
  }

  // Validate email format
  validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    this.emailInvalid = !emailPattern.test(this.email);
  }

  // Validate phone number (10-12 digits)
  validatePhoneNumber() {
    const phonePattern = /^[0-9]{10,12}$/;
    this.phoneInvalid = !phonePattern.test(this.phoneNumber);
  }

  // Validate password length
  validatePassword() {
    this.passwordInvalid = this.password.length < 6;
    this.validateConfirmPassword();
  }

  // Validate confirm password matches password
  validateConfirmPassword() {
    this.confirmPasswordInvalid = this.password !== this.confirmPassword;
  }

  // Toggle password visibility
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  // Toggle confirm password visibility
  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  // Clear error message
  clearError() {
    this.signupError = '';
  }

  // Handle signup form submission
  async signup(form: NgForm) {
    this.validateUsername();
    this.validateEmail();
    this.validatePhoneNumber();
    this.validatePassword();
    this.validateConfirmPassword();

    if (!form.valid || this.usernameInvalid || this.emailInvalid || this.phoneInvalid || this.passwordInvalid || this.confirmPasswordInvalid) {
      await this.showToast('Please fill in all fields correctly', 'danger');
      return;
    }

    this.isLoading = true;
    this.signupError = '';

    try {
      // Check if user already exists
      const storedUser = localStorage.getItem('user');
      if (storedUser && JSON.parse(storedUser).email === this.email) {
        throw new Error('Email already registered. Please log in.');
      }

      // Save user data to local storage
      const user = {
        username: this.username,
        email: this.email,
        phoneNumber: this.phoneNumber,
        password: this.password
      };
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('stayLoggedIn', this.stayLoggedIn.toString());

      await this.showToast('Sign up successful! Please log in.', 'success');
      form.resetForm();
      this.username = '';
      this.email = '';
      this.phoneNumber = '';
      this.password = '';
      this.confirmPassword = '';
      this.router.navigate(['/login-page']);
    } catch (error: any) {
      this.signupError = error.message || 'Sign up failed. Please try again.';
      await this.showToast(this.signupError, 'danger');
    } finally {
      this.isLoading = false;
    }
  }

  // Navigate to login page
  goToLogin() {
    this.router.navigate(['/loginpage']);
  }

  // Show a popup message (toast)
  async showToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
      position: 'bottom',
      cssClass: 'custom-toast'
    });
    await toast.present();
  }
}