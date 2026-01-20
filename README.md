# EComm Store - React E-Commerce Prototype

A beginner-friendly e-commerce prototype built with React, Context API, and Tailwind CSS. Perfect for learning React concepts and creating demo projects.

## 🎯 Features

✅ **Responsive UI** - Mobile-first design with Tailwind CSS  
✅ **Product Catalog** - Browse and filter products by category  
✅ **Product Details** - Detailed view with related products  
✅ **Shopping Cart** - Add, remove, and modify item quantities  
✅ **Order Checkout** - Dummy checkout process (no payment processing)  
✅ **Order Summary** - Confirmation page with order details  
✅ **Context API** - Global state management for cart  
✅ **React Router** - Client-side routing  

## 📦 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router 6** - Client-side routing
- **Context API** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Static JSON** - Product data (no database)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx      # Button component
│   ├── Navbar.jsx      # Navigation bar with cart badge
│   ├── Footer.jsx      # Footer section
│   ├── ProductCard.jsx # Product card display
│   └── CartItem.jsx    # Cart item component
├── context/            # State management
│   └── CartContext.jsx # Cart context with hooks
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── ProductList.jsx # Product listing with filters
│   ├── ProductDetail.jsx # Single product view
│   ├── Cart.jsx        # Shopping cart page
│   ├── Checkout.jsx    # Checkout form
│   └── OrderSummary.jsx # Order confirmation
├── data/
│   └── products.json   # Static product data
├── App.jsx             # Main app with routing
├── main.jsx            # React DOM entry point
└── index.css           # Global styles
```

## 🎨 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with categories and features |
| Products | `/products` | Product list with filtering and sorting |
| Product Detail | `/products/:id` | Single product with details |
| Cart | `/cart` | Shopping cart with order summary |
| Checkout | `/checkout` | Dummy checkout form |
| Order Summary | `/order-summary` | Order confirmation page |

## 🛒 Cart Context API

The app uses Context API for state management with the following functions:

```javascript
const { 
  cart,              // Array of cart items
  addToCart,         // Add product to cart
  removeFromCart,    // Remove product from cart
  increaseQty,       // Increase item quantity
  decreaseQty,       // Decrease item quantity
  totalItems,        // Total number of items
  totalAmount,       // Total price
  clearCart          // Clear all items
} = useCart()
```

## 📊 Product Data Structure

Each product in `products.json` has:

```json
{
  "id": 1,
  "name": "Product Name",
  "price": 99.99,
  "description": "Product description",
  "image": "https://image-url.com/image.jpg",
  "category": "Electronics",
  "stock": 15
}
```

## 🎯 Features Details

### Add to Cart
- Click "Add to Cart" on any product card
- Specify quantity on product detail page
- Cart badge shows total items in navbar

### Product Filtering
- Filter by category
- Sort by name, price (low to high, high to low)

### Cart Management
- View all items in cart
- Increase/decrease item quantity
- Remove individual items
- Clear entire cart

### Checkout Flow
- Fill shipping and payment information
- Review order summary
- Place order (dummy process)
- View order confirmation with order number

## 🛠️ Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 💡 Learning Concepts

This project teaches:

- ✅ React Functional Components & Hooks
- ✅ React Router for multi-page navigation
- ✅ Context API for global state management
- ✅ Responsive design with Tailwind CSS
- ✅ Component composition and reusability
- ✅ Form handling and validation
- ✅ Conditional rendering
- ✅ Array methods and state updates

## 🎓 Beginner Tips

1. **Understanding Cart Flow**: Track how products move from ProductCard → Cart → Checkout
2. **Context Usage**: See how `CartProvider` wraps the app and `useCart` hook provides access
3. **Routing**: Observe how React Router enables multi-page feel without page reloads
4. **Tailwind Classes**: Check component JSX to learn Tailwind utility classes
5. **Component Props**: Notice how components receive and use props effectively

## 📝 Notes

- This is a **demo/learning project** - not production-ready
- No backend, database, or authentication
- No actual payment processing
- Images are from Unsplash (may vary over time)
- All data is static (products.json)
- Cart data persists only during the session

## 🚀 Next Steps (Advanced)

To extend this project:

1. Add LocalStorage persistence for cart
2. Integrate a real backend API
3. Add user authentication
4. Implement real payment gateway (Stripe, PayPal)
5. Add product reviews and ratings
6. Create admin panel for product management
7. Add search functionality
8. Implement wishlists

## 📄 License

This is an educational project. Feel free to use it for learning purposes.

## 🤝 Support

For questions or issues, refer to the code comments or check React/Tailwind documentation.

---

Happy coding! 🎉
