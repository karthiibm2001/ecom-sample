import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import { useCart } from '../context/CartContext'

const Checkout = () => {
  const { cart, totalAmount, clearCart, totalItems } = useCart()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  })
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.firstName || !formData.email || !formData.address) {
      alert('Please fill in all required fields')
      return
    }

    // Place order
    setOrderPlaced(true)
    setTimeout(() => {
      clearCart()
      navigate('/order-summary', {
        state: {
          orderData: formData,
          orderTotal: totalAmount * 1.1,
          itemCount: totalItems
        }
      })
    }, 2000)
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">No items in cart</h1>
          <Link to="/products">
            <Button>Go Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-12 rounded-lg shadow-lg">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-3xl font-bold text-green-600 mb-4">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-8">Redirecting to order summary...</p>
          <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
              {/* Shipping Information */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Shipping Address</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name *"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name *"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2 md:col-span-2"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone *"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2 md:col-span-2"
                    required
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address *"
                    value={formData.address}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2 md:col-span-2"
                    required
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2"
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State/Province *"
                    value={formData.state}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2"
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code *"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="border border-gray-300 rounded px-4 py-2"
                    required
                  />
                </div>
              </div>

              {/* Payment Information */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Payment Details</h2>
                <div className="bg-blue-50 p-4 rounded mb-4">
                  <p className="text-sm text-blue-800">
                    🔒 This is a demo checkout. Enter any valid card details.
                  </p>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number (demo) *"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2"
                    required
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/YY *"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      className="border border-gray-300 rounded px-4 py-2"
                      required
                    />
                    <input
                      type="text"
                      name="cvv"
                      placeholder="CVV *"
                      value={formData.cvv}
                      onChange={handleChange}
                      className="border border-gray-300 rounded px-4 py-2"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="mb-8 flex items-start gap-3">
                <input type="checkbox" id="terms" className="mt-1" required />
                <label htmlFor="terms" className="text-gray-600">
                  I agree to the terms and conditions and privacy policy *
                </label>
              </div>

              <Button type="submit" className="w-full text-lg py-3" variant="success">
                Complete Purchase
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-700">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <hr className="mb-6" />

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%)</span>
                  <span>${(totalAmount * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <hr className="mb-6" />

              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-3xl font-bold text-blue-600">
                  ${(totalAmount * 1.1).toFixed(2)}
                </span>
              </div>

              <div className="mt-6 bg-green-50 p-4 rounded">
                <p className="text-xs text-green-800">✓ Secure checkout</p>
                <p className="text-xs text-green-800">✓ Money-back guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
