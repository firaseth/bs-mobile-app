# 📱 B&S Mobile App

![B&S App](https://img.shields.io/badge/Platform-iOS%20%7C%20Android-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.73-green)
![Expo](https://img.shields.io/badge/Expo-50.0-black)
![License](https://img.shields.io/badge/License-MIT-yellow)

A complete business management mobile application with dual interfaces for **Sellers** and **Buyers**. Built with React Native and Expo for seamless cross-platform performance.

## 🎯 Overview

**B&S** (Buy & Sell) is a comprehensive mobile commerce platform that enables:
- 📦 **Sellers** to manage their inventory, track orders, and analyze business performance
- 🛍️ **Buyers** to browse products, make purchases, and track deliveries

## ✨ Features

### 👨‍💼 For Sellers:

- **📊 Dashboard Analytics**
  - Real-time revenue tracking
  - Order statistics
  - Growth metrics
  - Performance insights

- **📦 Order Management**
  - Order tracking with status updates
  - Customer details
  - Location-based delivery tracking
  - Order history

- **📈 Business Analytics**
  - Sales charts and graphs
  - Top-selling products
  - Customer insights
  - Revenue trends

- **👥 Customer Management**
  - Customer database
  - Purchase history
  - Contact information
  - Activity tracking

- **📱 Inventory Control**
  - Stock level monitoring
  - Low stock alerts
  - Product management
  - Category organization

### 🛍️ For Buyers:

- **🏪 Marketplace**
  - Product browsing
  - Category filters
  - Search functionality
  - Product ratings & reviews

- **🛒 Shopping Cart**
  - Add/remove items
  - Quantity adjustment
  - Real-time total calculation
  - Persistent cart state

- **💳 Secure Checkout**
  - Card payment interface
  - Order summary
  - Delivery address
  - Payment confirmation

- **📍 Location Services**
  - Delivery address management
  - Location-based features
  - Tracking support

- **🔔 Notifications**
  - Order updates
  - Special offers
  - Stock alerts
  - Delivery status

## 🛠️ Tech Stack

- **Framework:** React Native 0.73
- **Platform:** Expo 50.0
- **UI Components:** React Native Core Components
- **Styling:** StyleSheet API
- **State Management:** React Hooks (useState, useEffect)
- **Gradients:** expo-linear-gradient
- **Navigation:** Native navigation patterns
- **Icons:** Emoji icons (no external dependencies)

## 📦 Dependencies

```json
{
  "expo": "~50.0.0",
  "react": "18.2.0",
  "react-native": "0.73.0",
  "expo-linear-gradient": "~13.0.2",
  "expo-status-bar": "~1.11.1"
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app (on your phone)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/bs-mobile-app.git
   cd bs-mobile-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Run on your device:**
   - Install **Expo Go** from App Store (iOS) or Play Store (Android)
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - App will load on your device

## 📱 App Structure

```
bs-mobile-app/
├── App.js                 # Main application entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── .gitignore           # Git ignore rules
├── assets/              # Images, icons, splash screens
└── README.md            # Project documentation
```

## 🎮 How to Use

### First Launch:
1. Choose your role: **Seller** or **Buyer**
2. Explore the interface
3. Test all features

### Seller Mode:
1. View dashboard with business metrics
2. Check recent orders
3. Manage inventory
4. Track customer data
5. Navigate using bottom tabs

### Buyer Mode:
1. Browse product marketplace
2. Use search and filters
3. Add items to cart
4. Proceed to checkout
5. Complete purchase

## 🔧 Development

### Start Development:
```bash
npx expo start
```

### Clear Cache:
```bash
npx expo start -c
```

### Run on Specific Platform:
```bash
npx expo start --android
npx expo start --ios
```

### Reload App:
- Press 'r' in terminal
- Or shake device to open developer menu

## 🎨 Customization

### Change App Name:
Edit `app.json`:
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug"
  }
}
```

### Modify Colors:
In `App.js`, update gradient colors:
```javascript
// Primary gradient (Yellow/Gold)
colors={['#fbbf24', '#f59e0b']}

// Secondary gradient (Blue)
colors={['#0ea5e9', '#0284c7']}
```

### Add Products:
Find the `products` array in `App.js` and add new items:
```javascript
{
  id: 9,
  name: 'Your Product',
  price: 99,
  category: 'Category',
  stock: 50,
  image: '📱',
  seller: 'Your Store',
  rating: 4.9,
  reviews: 100,
  desc: 'Product description'
}
```

## 🏗️ Build for Production

### Android APK:
```bash
eas build --platform android
```

### iOS IPA:
```bash
eas build --platform ios
```

*Note: Requires Expo Application Services (EAS) account*

## 📸 Screenshots

### Role Selection
<img src="screenshots/role-selection.png" width="250" alt="Role Selection">

### Seller Dashboard
<img src="screenshots/seller-dashboard.png" width="250" alt="Seller Dashboard">

### Buyer Marketplace
<img src="screenshots/buyer-marketplace.png" width="250" alt="Marketplace">

*Add your own screenshots to `/screenshots` folder*

## 🐛 Known Issues

- None currently reported

## 🗺️ Roadmap

- [ ] Backend API integration
- [ ] Real payment gateway (Stripe/PayPal)
- [ ] Push notifications implementation
- [ ] User authentication with Firebase
- [ ] Image upload functionality
- [ ] Chat support between buyers and sellers
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Offline mode with local storage
- [ ] Social sharing features

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👤 Author

**Your Name**
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev)
- Powered by [React Native](https://reactnative.dev)
- Icons from Emoji Unicode Standard
- Inspired by modern e-commerce platforms

## 📞 Support

For support, email your.email@example.com or open an issue in this repository.

## 📈 Stats

![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/bs-mobile-app?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR-USERNAME/bs-mobile-app?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/YOUR-USERNAME/bs-mobile-app?style=social)

---

**Made with ❤️ and React Native**

*If you found this project helpful, please give it a ⭐️!*
