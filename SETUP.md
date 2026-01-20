# Setup & Installation Guide

## Prerequisites

Before you can run this project, you need to install Node.js and npm.

### Step 1: Install Node.js

1. Go to https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the default options
4. Verify installation by opening a terminal and running:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install Dependencies

After Node.js is installed, navigate to the project directory and run:

```bash
npm install
```

This will install all required packages:
- react
- react-dom
- react-router-dom
- tailwindcss
- vite
- and more

### Step 3: Start Development Server

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Step 4: Build for Production

To create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist/` folder.

## Troubleshooting

### Issue: "node is not recognized"
- **Solution**: Node.js is not installed or not in PATH. Download and install from nodejs.org

### Issue: "port 3000 is already in use"
- **Solution**: Another app is using port 3000. Either close that app or change the port in `vite.config.js`

### Issue: Module not found errors
- **Solution**: Run `npm install` again to ensure all dependencies are installed

## Project Files Created

✅ **Configuration Files**:
- `package.json` - Project dependencies and scripts
- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `index.html` - HTML entry point

✅ **Source Code Structure**:
- `src/main.jsx` - React entry point
- `src/App.jsx` - Main app component with routing
- `src/index.css` - Global styles

✅ **Components** (`src/components/`):
- `Button.jsx` - Reusable button component
- `Navbar.jsx` - Navigation bar with cart badge
- `Footer.jsx` - Footer section
- `ProductCard.jsx` - Product display card
- `CartItem.jsx` - Cart item component

✅ **Pages** (`src/pages/`):
- `Home.jsx` - Landing page
- `ProductList.jsx` - Products listing with filters
- `ProductDetail.jsx` - Product detail view
- `Cart.jsx` - Shopping cart page
- `Checkout.jsx` - Checkout form
- `OrderSummary.jsx` - Order confirmation

✅ **State Management** (`src/context/`):
- `CartContext.jsx` - Cart context and useCart hook

✅ **Data** (`src/data/`):
- `products.json` - Static product data (10 products)

✅ **Documentation**:
- `README.md` - Project documentation
- `.gitignore` - Git ignore file
- `SETUP.md` - This file

## Quick Start (After Node.js Installation)

```bash
cd d:\AI\ecom
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## What's Included?

This e-commerce prototype includes:

📱 **Pages**: Home, Products, Product Details, Cart, Checkout, Order Summary
🛒 **Features**: Add to cart, remove items, quantity control, order placement
🎨 **Styling**: Fully responsive Tailwind CSS design
🔗 **Routing**: Multi-page experience with React Router
📊 **State**: Cart management with Context API
📦 **Data**: 10 sample products in different categories

## Next Steps After Setup

1. Explore the home page and product listing
2. Add items to the cart
3. Go through the checkout process
4. Review the order summary
5. Check the code to understand how it works

## Learning Path

1. Start with `App.jsx` to see the routing
2. Check `CartContext.jsx` for state management
3. Explore component files to see reusable patterns
4. Review pages to understand page structure
5. Study Tailwind classes for styling examples

Happy learning! 🚀
