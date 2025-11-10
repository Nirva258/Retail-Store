import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { cartAPI } from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Fetch cart items when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCartItems([]);
      setCartTotal(0);
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    try {
      const response = await cartAPI.getCart();
      setCartItems(response.data.items || []);
      setCartTotal(response.data.total || 0);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (variantId, quantity = 1) => {
    if (!isAuthenticated) {
      return { success: false, error: 'Please login to add items to cart' };
    }

    try {
      const response = await cartAPI.addToCart(variantId, quantity);
      
      // Refresh cart after adding
      await fetchCart();
      return { success: true };
    } catch (error) {
      console.error('Error adding to cart:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to add item to cart' 
      };
    }
  };

  const updateCartItem = async (variantId, quantity) => {
    if (!isAuthenticated) return { success: false, error: 'Please login' };

    try {
      if (quantity <= 0) {
        await cartAPI.removeFromCart(variantId);
      } else {
        await cartAPI.updateCartItem(variantId, quantity);
      }
      
      await fetchCart();
      return { success: true };
    } catch (error) {
      console.error('Error updating cart item:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to update cart item' 
      };
    }
  };

  const removeFromCart = async (variantId) => {
    if (!isAuthenticated) return { success: false, error: 'Please login' };

    try {
      await cartAPI.removeFromCart(variantId);
      await fetchCart();
      return { success: true };
    } catch (error) {
      console.error('Error removing from cart:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to remove item from cart' 
      };
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) return { success: false, error: 'Please login' };

    try {
      await cartAPI.clearCart();
      setCartItems([]);
      setCartTotal(0);
      return { success: true };
    } catch (error) {
      console.error('Error clearing cart:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Failed to clear cart' 
      };
    }
  };

  const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartItem = (variantId) => {
    return cartItems.find(item => item.variant_id === variantId);
  };

  const value = {
    cartItems,
    cartTotal,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    fetchCart,
    getCartItemCount,
    getCartItem
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
