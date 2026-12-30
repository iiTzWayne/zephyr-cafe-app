# Zephyr Café App

A mobile café ordering and e-commerce application built with **Ionic 8**, **Angular 20**, and **Capacitor 7** (Android).

## Features

- **Authentication**: Login and sign-up flows (`loginpage`, `signuppage`)
- **Menu & Product Browsing**: Home catalog and detailed product views (`homepage`, `productdetail`)
- **Favorites**: Save and manage favorite café items (`favoritespage`)
- **Cart & Checkout**: Shopping cart management, payment flow, and order confirmation (`cartpage`, `PaymentPage`, `payment-success-page`)
- **Profile & Order History**: User profile and past transaction history (`profilepage`, `transaction-history-page`)

## Tech Stack

- **Framework**: Ionic Angular (`@ionic/angular` ^8.0.0, `@angular/core` ^20.0.0)
- **Native Runtime**: Capacitor (`@capacitor/core` ^7.4.2, `@capacitor/android` ^7.4.2)
- **UI Carousel**: Swiper (`swiper` ^11.2.10)
- **Language**: TypeScript (~5.8.0)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- [Ionic CLI](https://ionicframework.com/docs/cli) (optional, for `ionic serve` / `ionic cap` commands)
- [Android Studio](https://developer.android.com/studio) (for building and running on Android)

### Installation

```bash
npm install
```

### Run in Browser

```bash
npm start
# or
ionic serve
```

### Build

```bash
npm run build
```

### Run on Android

```bash
npx cap sync android
npx cap open android
```

## Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm start` | `ng serve` | Start local development server |
| `npm run build` | `ng build` | Build the web bundle into `www/` |
| `npm run watch` | `ng build --watch --configuration development` | Watch and rebuild on file changes |
| `npm test` | `ng test` | Run unit tests via Karma/Jasmine |
| `npm run lint` | `ng lint` | Run ESLint checks |
