# Quick Reference Guide

## 🚀 Quick Start (3 Steps)

```bash
# 1. Navigate to project
cd d:\AI\ecom

# 2. Install dependencies (requires Node.js installed first)
npm install

# 3. Start development server
npm run dev
```

Then open: **http://localhost:3000**

## 🗺️ App Navigation Map

```
Home (/)
├── Hero Section
├── Category Cards → ProductList
└── Features + CTA → ProductList

ProductList (/products)
├── Category Filter (All, Electronics, Accessories, Cables, Storage)
├── Sort Options (Name, Price Low→High, Price High→Low)
├── Product Grid (4 columns)
└── ProductCard → ProductDetail

ProductDetail (/products/:id)
├── Large Product Image
├── Product Info & Price
├── Quantity Selector
├── Add to Cart / Buy Now
└── Related Products

Navbar (on all pages)
├── Logo → Home
├── Links → Home, Products
└── Cart Badge → Cart Page

Cart Page (/cart)
├── Cart Items List (can modify quantities, remove)
├── Order Summary (Subtotal, Shipping, Tax, Total)
└── Action Buttons
    ├── Proceed to Checkout → Checkout
    ├── Continue Shopping → ProductList
    └── Clear Cart

Checkout (/checkout)
├── Shipping Form (First Name, Last Name, Email, Phone, Address, City, State, ZIP)
├── Payment Form (Card Number, Expiry, CVV)
├── Terms & Conditions Checkbox
├── Order Summary (all items, totals)
└── Complete Purchase → OrderSummary

OrderSummary (/order-summary)
├── Success Message ✓
├── Order Number (random)
├── Delivery Address
├── Order Details
├── Next Steps Info
└── Action Buttons
    ├── Continue Shopping → ProductList
    └── Back to Home → Home
```

## 📦 State Management (CartContext)

```javascript
// Access cart state anywhere in app
const { 
  cart,              // Array: [{id, name, price, image, quantity, ...}]
  addToCart,         // Function: (product) => void
  removeFromCart,    // Function: (id) => void
  increaseQty,       // Function: (id) => void
  decreaseQty,       // Function: (id) => void
  totalItems,        // Number: total quantity
  totalAmount,       // Number: sum of (price * qty)
  clearCart          // Function: () => void
} = useCart()
```

**Usage in components:**
```jsx
import { useCart } from '../context/CartContext'

function MyComponent() {
  const { addToCart, totalItems } = useCart()
  
  return (
    <>
      <p>Items in cart: {totalItems}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </>
  )
}
```

## 🎨 Component Props

### Button
```jsx
<Button 
  onClick={handleClick}           // function
  variant="primary"               // primary|secondary|danger|success
  className="additional-classes"  // string (optional)
  disabled={false}                // boolean (optional)
  type="button"                   // button|submit (optional)
>
  Click Me
</Button>
```

### ProductCard
```jsx
<ProductCard 
  product={{
    id: 1,
    name: "Product",
    price: 99.99,
    description: "...",
    image: "url",
    category: "Electronics",
    stock: 10
  }}
/>
```

## 🎯 Common Tasks

### Add a New Product
Edit `src/data/products.json`:
```json
{
  "id": 11,
  "name": "New Product",
  "price": 49.99,
  "description": "Description",
  "image": "https://...",
  "category": "Electronics",
  "stock": 20
}
```

### Add a New Category
1. Add product with new category to products.json
2. ProductList.jsx automatically detects it

### Customize Colors
Edit `tailwind.config.js` theme section

### Change App Logo
Edit `Navbar.jsx` line with "EComm"

### Modify Product Grid Columns
- Home category cards: `grid md:grid-cols-4`
- ProductList: `grid md:grid-cols-3 lg:grid-cols-4`
- Related products: `grid md:grid-cols-4`

## 📱 Responsive Breakpoints

- **Mobile** (default): full width
- **Tablet** (md: 768px): 2-3 columns
- **Desktop** (lg: 1024px): 4 columns

## 🛒 Cart Calculation Example

```javascript
// Example: 3 items in cart
// Item 1: $50 × 2 = $100
// Item 2: $30 × 1 = $30
// Total Amount = $130
// Total Items = 3
// Subtotal = $130
// Tax (10%) = $13
// Shipping = Free
// Final Total = $143
```

## 🔍 File Locations

| What | Where |
|------|-------|
| Cart Logic | `src/context/CartContext.jsx` |
| Routes | `src/App.jsx` |
| Product Data | `src/data/products.json` |
| All Components | `src/components/` |
| All Pages | `src/pages/` |
| Global Styles | `src/index.css` |
| Tailwind Config | `tailwind.config.js` |

## 🐛 Debugging Tips

### Check what's in cart:
```jsx
const { cart } = useCart()
console.log(cart)
```

### See all routes:
Check `App.jsx` Routes section

### Tailwind not working:
- Make sure Tailwind classes are used (not custom CSS)
- Restart dev server after config changes

### Cart not persisting:
- This is normal - cart only exists during session
- To add persistence, use localStorage

## ⚡ Performance Tips

1. **Lazy load related products** on ProductDetail
2. **Memoize product cards** with React.memo
3. **Use images from same CDN** (Unsplash)
4. **Debounce filter changes** in ProductList

## 🎓 Code Reading Order

1. `App.jsx` - See routing and structure
2. `CartContext.jsx` - Understand state management
3. `Navbar.jsx` - Simple component example
4. `Home.jsx` - Complex page example
5. `ProductList.jsx` - Filtering and sorting logic
6. `Checkout.jsx` - Form handling
7. Other files - Deep dive

## 📝 Important Notes

- ✅ No backend server needed
- ✅ No database
- ✅ No authentication
- ✅ No payment processing
- ✅ Cart resets on page refresh
- ✅ All data is static JSON
- ✅ Images from Unsplash (may change)

## 🚢 Deploy Ready

After running `npm run build`, deploy the `dist/` folder to:
- Vercel (recommended for Vite)
- Netlify
- GitHub Pages
- Any static host

---

**Need help?** Check README.md or PROJECT_COMPLETE.md
