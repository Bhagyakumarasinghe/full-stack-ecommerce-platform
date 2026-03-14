import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import * as cartService from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cartItems: action.payload.items || [], totalPrice: action.payload.totalPrice || 0, loading: false };
    case 'CLEAR_CART':
      return { ...state, cartItems: [], totalPrice: 0 };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { cartItems: [], totalPrice: 0, loading: false });
  const { isAuthenticated } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      dispatch({ type: 'CLEAR_CART' });
      return;
    }
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const { data } = await cartService.getCart();
      dispatch({ type: 'SET_CART', payload: data });
    } catch {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { data } = await cartService.addToCart(productId, quantity);
      dispatch({ type: 'SET_CART', payload: data });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to add to cart' };
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await cartService.removeFromCart(productId);
      dispatch({ type: 'SET_CART', payload: data });
    } catch (error) {
      console.error('Remove from cart error:', error);
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      dispatch({ type: 'CLEAR_CART' });
    } catch (error) {
      console.error('Clear cart error:', error);
    }
  };

  const cartCount = state.cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: state.cartItems,
        totalPrice: state.totalPrice,
        loading: state.loading,
        cartCount,
        addToCart,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
