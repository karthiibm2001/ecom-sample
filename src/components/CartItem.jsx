import { useCart } from '../context/CartContext'
import Button from './Button'

const CartItem = ({ item }) => {
  const { removeFromCart, increaseQty, decreaseQty } = useCart()

  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <div className="w-24 h-24 bg-gray-200 rounded overflow-hidden flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-800 text-lg mb-1">
            {item.name}
          </h3>
          <p className="text-gray-600 text-sm">${item.price.toFixed(2)} each</p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              onClick={() => decreaseQty(item.id)}
              variant="secondary"
              className="px-3 py-1 text-sm"
            >
              −
            </Button>
            <span className="font-semibold px-4 py-1 bg-gray-100 rounded">
              {item.quantity}
            </span>
            <Button
              onClick={() => increaseQty(item.id)}
              variant="secondary"
              className="px-3 py-1 text-sm"
            >
              +
            </Button>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="font-semibold text-blue-600">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            <Button
              onClick={() => removeFromCart(item.id)}
              variant="danger"
              className="px-4 py-2 text-sm"
            >
              Remove
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartItem
