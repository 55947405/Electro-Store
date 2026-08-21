import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cart, clearCartState } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const totalAmount = cart?.products?.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handlePayment = async () => {
    setLoading(true);
    try {
      // 1. Prepare order items
      const orderItems = cart.products.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price,
      }));

      // 2. Create order on our backend to get Razorpay order ID
      const { data: orderData } = await axios.post('/orders', {
        orderItems,
        totalAmount,
      });

      // 3. Configure Razorpay options
      const options = {
        key: 'rzp_test_TRySzp9rMXEITU',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'ElectroStore',
        description: 'Test Transaction',
        order_id: orderData.razorpayOrderId,
        handler: async function (response) {
          try {
            // 4. Verify payment on backend
            await axios.post('/orders/verify', {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              orderId: orderData.orderId,
            });

            clearCartState();
            alert('Payment Successful!');
            navigate('/orders');
          } catch (error) {
            alert('Payment verification failed.');
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: '#4f46e5',
        },
      };

      // 5. Open Razorpay modal
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        alert('Payment Failed');
      });
      rzp.open();
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Checkout failed.');
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.products?.length) {
    return <div className="text-center py-20 text-xl">Cart is empty</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Checkout Summary</h1>
      <div className="bg-white shadow sm:rounded-lg mb-8">
        <ul role="list" className="divide-y divide-gray-200">
          {cart.products.map((item) => (
            <li key={item.product._id} className="p-4 sm:p-6 flex items-center justify-between">
              <div className="flex items-center">
                <img src={item.product.image} alt={item.product.title} className="w-16 h-16 rounded object-cover" />
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">{item.product.title}</h4>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-900">₹{item.product.price * item.quantity}</p>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-200 p-4 sm:p-6 flex justify-between">
          <dt className="text-base font-medium text-gray-900">Total amount</dt>
          <dd className="text-base font-medium text-gray-900">₹{totalAmount}</dd>
        </div>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500 disabled:opacity-50"
      >
        {loading ? 'Processing...' : `Pay ₹${totalAmount} with Razorpay`}
      </button>
    </div>
  );
};

export default Checkout;
