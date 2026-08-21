import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart } = useCart();
  const navigate = useNavigate();

  const totalAmount = cart?.products?.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  if (!cart?.products || cart.products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Your cart is empty</h2>
        <Link to="/" className="text-indigo-600 hover:text-indigo-500 font-medium text-lg">
          Continue Shopping &rarr;
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Shopping Cart</h1>
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <ul role="list" className="divide-y divide-gray-200">
          {cart.products.map((item) => (
            <li key={item.product._id} className="p-4 sm:p-6 flex items-center">
              <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-full h-full object-center object-cover"
                />
              </div>

              <div className="ml-4 flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      <Link to={`/product/${item.product._id}`}>{item.product.title}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">₹{item.product.price}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product._id)}
                    className="text-red-500 hover:text-red-700 font-medium text-sm"
                  >
                    Remove
                  </button>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      onClick={() => updateCartItem(item.product._id, Math.max(1, item.quantity - 1))}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold"
                    >-</button>
                    <span className="px-4 py-1 text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateCartItem(item.product._id, Math.min(item.product.stock, item.quantity + 1))}
                      className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold"
                    >+</button>
                  </div>
                  <p className="text-lg font-bold text-gray-900">₹{item.product.price * item.quantity}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        
        <div className="border-t border-gray-200 p-6 bg-gray-50 flex justify-between items-center">
          <div>
            <p className="text-lg font-medium text-gray-900">Subtotal</p>
            <p className="mt-1 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900 mb-4">₹{totalAmount}</p>
            <button
              onClick={() => navigate('/checkout')}
              className="bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-8 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
