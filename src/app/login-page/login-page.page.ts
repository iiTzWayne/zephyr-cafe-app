import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonInput } from '@ionic/angular';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login-page.page.html',
  styleUrls: ['./login-page.page.scss'],
  standalone: false
})
export class LoginPagePage {
  @ViewChild('passwordInput') passwordInput!: IonInput; // Add ! here

  username: string = '';
  password: string = '';
  showPassword: boolean = false;
  usernameInvalid: boolean = false;
  passwordInvalid: boolean = false;
  loginError: string = '';
  isLoading: boolean = false;

  constructor(private router: Router) { }

  validateUsername() {
    this.usernameInvalid = this.username.length < 4;
  }

  validatePassword() {
    this.passwordInvalid = this.password.length < 6;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  focusPassword() {
    this.passwordInput.setFocus();
  }

  login(form: NgForm) {
    if (!form.valid) return;
    this.isLoading = true;

    setTimeout(() => {
      if (this.username === 'Wayne' && this.password === '123456') {
        this.loginError = '';
        this.router.navigate(['/tabs/HomePage']);
      } else {
        this.loginError = 'Invalid username or password';
      }
      this.isLoading = false;
    }, 1000);
  }

  clearError() {
    this.loginError = '';
  }
}