import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import Button from '../components/Button'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cart, totalAmount, totalItems, clearCart } = useCart()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any products yet. Start shopping to add items to your cart!
            </p>
            <Link to="/products">
              <Button className="text-lg px-8 py-3">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cart.map(item => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax (estimated)</span>
                    <span>${(totalAmount * 0.1).toFixed(2)}</span>
                  </div>
                </div>

                <hr className="mb-6" />

                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-gray-800">Total:</span>
                  <span className="text-3xl font-bold text-blue-600">
                    ${(totalAmount * 1.1).toFixed(2)}
                  </span>
                </div>

                <div className="space-y-3">
                  <Link to="/checkout">
                    <Button className="w-full text-lg py-3" variant="success">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  <Link to="/products">
                    <Button className="w-full text-lg py-3" variant="secondary">
                      Continue Shopping
                    </Button>
                  </Link>
                  <Button
                    onClick={clearCart}
                    className="w-full text-lg py-3"
                    variant="danger"
                  >
                    Clear Cart
                  </Button>
                </div>

                <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    ✓ Free shipping on orders over $50
                  </p>
                  <p className="text-sm text-blue-800">
                    ✓ Easy returns within 30 days
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
