import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart, clearCartState } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    clearCartState();
    navigate('/');
  };

  const totalCartItems = cart?.products?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold flex items-center gap-2">
              <span className="bg-white text-indigo-600 p-1 rounded-md">⚡</span>
              ElectroStore
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="hover:text-indigo-200 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
            
            {user ? (
              <>
                {user.role === 'buyer' && (
                  <>
                    <Link to="/cart" className="hover:text-indigo-200 px-3 py-2 rounded-md text-sm font-medium relative">
                      Cart
                      {totalCartItems > 0 && (
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full transform translate-x-1/4 -translate-y-1/4">
                          {totalCartItems}
                        </span>
                      )}
                    </Link>
                    <Link to="/orders" className="hover:text-indigo-200 px-3 py-2 rounded-md text-sm font-medium">Orders</Link>
                  </>
                )}
                {user.role === 'seller' && (
                  <Link to="/seller-dashboard" className="hover:text-indigo-200 px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin-dashboard" className="hover:text-indigo-200 px-3 py-2 rounded-md text-sm font-medium">Admin Panel</Link>
                )}
                <span className="text-indigo-200 text-sm italic mr-2">Hi, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-indigo-700 hover:bg-indigo-800 px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-indigo-200 px-3 py-2 rounded-md text-sm font-medium">Login</Link>
                <Link to="/signup" className="bg-white text-indigo-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
