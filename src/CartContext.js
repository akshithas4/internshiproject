import React, { createContext, useContext, useState } from 'react';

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

  const addToCart = (item) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.id === item.id && cartItem.grams === item.grams);
      
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.id === item.id && cartItem.grams === item.grams
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity, totalPrice: (cartItem.quantity + item.quantity) * parseInt(cartItem.price.replace('₹', '')) }
            : cartItem
        );
      } else {
        return [...prevItems, item];
      }
    });
  };

  const removeFromCart = (itemId, grams) => {
    setCartItems(prevItems => prevItems.filter(item => !(item.id === itemId && item.grams === grams)));
  };

  const updateQuantity = (itemId, grams, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId, grams);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId && item.grams === grams
          ? { ...item, quantity: newQuantity, totalPrice: newQuantity * parseInt(item.price.replace('₹', '')) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.totalPrice, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};