# ShopEase E-commerce Mobile App

A React Native mobile e-commerce application built with Expo, featuring a product catalog, product details screen, and navigation with tabs and stack navigation.

## Features

- **Product Listing**: Browse a grid of products with images, names, prices, and ratings
- **Product Details**: View detailed information about a product with quantity selector
- **Navigation**: Bottom tab navigation for Home, Cart, and Profile screens
- **Stack Navigation**: Navigate from Home to Product Details with route parameters
- **Quantity Selector**: Increase/decrease product quantity with state management
- **Add to Cart**: Add products to cart with selected quantity
- **Reusable Components**: Product card component with props for flexibility

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Boakye-Charles/shopease-ecommerce-mobile-app.git
   cd shopease-ecommerce-mobile-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo development server:
   ```bash
   npm start
   ```

4. Open the app on your device or emulator:
   - Press `i` for iOS
   - Press `a` for Android
   - Press `w` for web

## Project Structure

```
shopease-ecommerce-mobile-app/
├── App.js                 # Main app entry point with navigation setup
├── screens/
│   ├── HomeScreen.js      # Product listing screen
│   ├── ProductDetailsScreen.js # Product details with quantity selector
│   ├── CartScreen.js      # Shopping cart placeholder
│   └── ProfileScreen.js   # User profile placeholder
├── components/
│   └── ProductCard.js     # Reusable product card component
├── data/
│   └── products.js        # Sample product data
├── package.json
└── app.json
```

## Key Components

### ProductCard
Reusable component that displays a product with:
- Product image
- Product name
- Star rating
- Price
- Touch handler for navigation

### HomeScreen
- Displays products in a 2-column grid
- Uses FlatList for efficient rendering
- Navigates to ProductDetailsScreen on product tap

### ProductDetailsScreen
- Shows full product details
- Quantity selector with increase/decrease buttons
- Add to Cart button with confirmation
- Scrollable content

## Navigation Structure

- **Bottom Tab Navigator**
  - Home (Stack Navigator)
    - HomeScreen
    - ProductDetailsScreen
  - Cart
  - Profile

## Styling

- Color Scheme:
  - Primary Red: `#FF6B6B`
  - Background: `#ffffff`
  - Light Gray: `#F5F5F5`
  - Text: `#000000`
  - Gold Stars: `#FFB800`

- Uses flat colors and simple icons from Ionicons
- Responsive design with flexbox layouts

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Ionicons** - Icon library

## Future Enhancements

- Implement cart state management (Context API or Redux)
- Add product search and filtering
- Implement user authentication
- Add checkout flow
- Integrate with backend API
- Add product reviews and comments
- Implement wishlist functionality

## License

MIT License
