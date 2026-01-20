import { Link } from 'react-router-dom'
import Button from '../components/Button'

const Home = () => {
  const categories = [
    { name: 'Electronics', icon: '⚡', color: 'bg-blue-100', count: 3 },
    { name: 'Accessories', icon: '🎧', color: 'bg-green-100', count: 4 },
    { name: 'Cables', icon: '🔌', color: 'bg-yellow-100', count: 2 },
    { name: 'Storage', icon: '💾', color: 'bg-purple-100', count: 1 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Welcome to EComm Store
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Discover high-quality electronics and accessories at unbeatable prices. Shop the latest tech today!
              </p>
              <Link to="/products">
                <Button className="text-lg px-8 py-3" variant="secondary">
                  Shop Now
                </Button>
              </Link>
            </div>
            <div className="text-center">
              <div className="text-8xl">🛍️</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Shop by Category</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className={`${category.color} p-6 rounded-lg text-center cursor-pointer hover:shadow-lg transition-shadow`}
            >
              <div className="text-5xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {category.name}
              </h3>
              <p className="text-gray-600 mb-4">
                {category.count} {category.count === 1 ? 'product' : 'products'}
              </p>
              <Link to="/products">
                <Button variant="primary" className="w-full">
                  Browse
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Shop With Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Quick and reliable delivery to your doorstep
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-2">Best Prices</h3>
              <p className="text-gray-600">
                Competitive pricing on all our products
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold mb-2">Secure Shopping</h3>
              <p className="text-gray-600">
                Your transactions are always safe and secure
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Shop?</h2>
          <p className="text-lg text-blue-100 mb-6">
            Browse our complete collection of premium electronics
          </p>
          <Link to="/products">
            <Button className="text-lg px-8 py-3" variant="secondary">
              Start Shopping
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
