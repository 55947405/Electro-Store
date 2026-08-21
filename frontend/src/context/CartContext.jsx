import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ products: [] });
  const { user, token } = useAuth();

  useEffect(() => {
    if (user && token) {
      fetchCart();
    } else {
      setCart({ products: [] });
    }
  }, [user, token]);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get('/cart');
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { data } = await axios.post('/cart', { productId, quantity });
      setCart(data);
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      const { data } = await axios.put(`/cart/${productId}`, { quantity });
      setCart(data);
    } catch (error) {
      console.error('Error updating cart item:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await axios.delete(`/cart/${productId}`);
      setCart(data);
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };
  
  const clearCartState = () => {
    setCart({ products: [] });
  }

  const value = {
    cart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCartState
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
