# e-plantShopping

## Project Overview
e-plantShopping is a modern e-commerce web application designed for purchasing beautiful houseplants. Built with React and Redux, it provides a seamless shopping experience with product browsing and cart management features.

## Company Details
Paradise Nursery specializes in providing high-quality, carefully selected houseplants for homes and offices. Our mission is to bring nature closer to you with an easy-to-use platform and exceptional customer service.

## Technology Stack
- **Frontend Framework**: React
- **State Management**: Redux Toolkit
- **Build Tool**: Vite
- **Styling**: CSS3
- **Package Manager**: npm

## Project Structure
```
e-plantShopping/
├── src/
│   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── AboutUs.jsx
│   │   ├── ProductList.jsx
│   │   ├── CartItem.jsx
│   │   └── Navbar.jsx
│   ├── redux/
│   │   ├── CartSlice.jsx
│   │   └── store.jsx
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Features

### 1. Landing Page
- Company name "Welcome to Paradise Nursery" and branding
- "Get Started" button for navigation
- Professional design with background image

### 2. Product Listing
- Display of six+ unique houseplants per category
- At least three product categories
- Product cards with thumbnail, name, and price
- "Add to Cart" functionality with button state change
- Dynamic cart count indicator

### 3. Shopping Cart
- Display all cart items with details
- Quantity adjustment (increase/decrease)
- Item removal functionality
- Total cost calculation
- Checkout button alert message
- Continue Shopping button

### 4. Navigation
- Responsive navbar with correct className
- Links to Home, Plants, and Cart pages
- Dynamic cart icon with item count

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps
1. Clone the repository
2. Navigate to project directory: `cd e-plantShopping`
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`
5. Open browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Components Documentation

### App.jsx
Main application component that serves as the landing page with company branding and navigation.

### ProductList.jsx
Displays categorized houseplants with add to cart functionality.

### CartItem.jsx
Shopping cart management page with quantity controls and checkout options.

### AboutUs.jsx
Company information and mission details.

### CartSlice.jsx
Redux slice managing cart state and actions with addItem, removeItem, and updateQuantity functions.

## License
This project is part of the e-plantShopping learning platform.

---
**Created for**: e-plantShopping Project  
**Date**: 2026
