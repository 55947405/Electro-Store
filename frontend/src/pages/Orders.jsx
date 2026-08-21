import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/orders/myorders');
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="text-center py-20 text-xl">Loading Orders...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center text-gray-500 py-10">You have no orders yet.</div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul role="list" className="divide-y divide-gray-200">
            {orders.map((order) => (
              <li key={order._id} className="px-4 py-6 sm:px-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Order ID: {order._id}</p>
                    <p className="text-sm text-gray-500">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${order.paymentStatus === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {order.paymentStatus.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Items:</h4>
                  <ul className="divide-y divide-gray-100">
                    {order.products.map((item, index) => (
                      <li key={index} className="py-2 flex items-center justify-between">
                        <div className="flex items-center">
                          <img src={item.product?.image || 'https://via.placeholder.com/50'} alt="" className="w-10 h-10 object-cover rounded mr-3" />
                          <span className="text-sm text-gray-600">{item.product?.title || 'Product Unavailable'} x {item.quantity}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">₹{item.price * item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <p className="text-lg font-bold text-indigo-600">Total: ₹{order.totalAmount}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Orders;
