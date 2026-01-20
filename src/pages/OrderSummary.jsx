import { useLocation, Link } from 'react-router-dom'
import Button from '../components/Button'

const OrderSummary = () => {
  const location = useLocation()
  const { orderData, orderTotal, itemCount } = location.state || {}

  if (!orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">No order found</h1>
          <Link to="/products">
            <Button>Back to Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  const orderNumber = Math.floor(Math.random() * 1000000) + 100000

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✓</div>
            <h1 className="text-4xl font-bold text-green-600 mb-2">
              Thank You for Your Order!
            </h1>
            <p className="text-gray-600 text-lg">
              Your order has been placed successfully
            </p>
          </div>

          {/* Order Number */}
          <div className="bg-blue-50 p-6 rounded-lg mb-8 text-center">
            <p className="text-gray-700 mb-2">Order Number</p>
            <p className="text-3xl font-bold text-blue-600">#{orderNumber}</p>
            <p className="text-sm text-gray-600 mt-2">
              You will receive a confirmation email at {orderData.email}
            </p>
          </div>

          {/* Delivery Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Delivery Address</h2>
            <div className="bg-gray-50 p-4 rounded">
              <p className="font-semibold text-gray-800">
                {orderData.firstName} {orderData.lastName}
              </p>
              <p className="text-gray-600">{orderData.address}</p>
              <p className="text-gray-600">
                {orderData.city}, {orderData.state} {orderData.zipCode}
              </p>
              <p className="text-gray-600">📞 {orderData.phone}</p>
            </div>
          </div>

          {/* Order Details */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Details</h2>
            <div className="space-y-3 bg-gray-50 p-4 rounded">
              <div className="flex justify-between">
                <span className="text-gray-700">Items</span>
                <span className="font-semibold">{itemCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Shipping</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg">
                <span className="font-bold text-gray-800">Total Amount</span>
                <span className="font-bold text-blue-600">
                  ${orderTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="mb-8 bg-green-50 p-6 rounded">
            <h3 className="font-bold text-green-800 mb-3">What's Next?</h3>
            <ul className="space-y-2 text-green-800">
              <li>✓ Order confirmation email sent</li>
              <li>✓ Your items will be prepared for shipment</li>
              <li>✓ Tracking information will be sent to you</li>
              <li>✓ Expected delivery: 5-7 business days</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link to="/products">
              <Button className="w-full text-lg py-3">
                Continue Shopping
              </Button>
            </Link>
            <Link to="/">
              <Button className="w-full text-lg py-3" variant="secondary">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h3 className="font-semibold text-gray-800 mb-2">Need Help?</h3>
          <p className="text-gray-600 mb-4">
            Our customer support team is here to help
          </p>
          <p className="text-gray-700">
            📧 support@ecomm.com | 📞 +1 (555) 123-4567
          </p>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
