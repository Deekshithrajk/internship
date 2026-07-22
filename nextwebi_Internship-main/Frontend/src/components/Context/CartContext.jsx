import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const loadedOnce = useRef(false); 


  useEffect(() => {
    axios.get('/api/cart/load', { withCredentials: true })
      .then(res => {
        if (Array.isArray(res.data)) {
          console.log('✅ Loaded cart from backend:', res.data);
          setCartItems(res.data);
          loadedOnce.current = true;
        }
      })
      .catch(err => console.error('❌ Error loading cart:', err));
  }, []);

  useEffect(() => {
    if (!loadedOnce.current) return;

    axios.post('/api/cart/save', { items: cartItems }, { withCredentials: true })
      .then(() => console.log('🧾 Cart saved to backend:', cartItems))
      .catch(err => console.error('❌ Error saving cart:', err));
  }, [cartItems]);

  const setItemQuantityByName = (name, newQuantity, itemDetails = {}) => {
    setCartItems((prev) => {
      const index = prev.findIndex(i => i.name === name);
      let updatedCart;

      if (newQuantity <= 0) {
        updatedCart = prev.filter((_, i) => i !== index);
      } else if (index !== -1) {
        updatedCart = [...prev];
        updatedCart[index].quantity = newQuantity;
      } else {
        updatedCart = [...prev, { ...itemDetails, name, quantity: newQuantity }];
      }

      return updatedCart;
    });
  };

  const updateItemQuantity = (index, newQuantity) => {
    setCartItems((prev) => {
      if (newQuantity < 1) return prev.filter((_, i) => i !== index);
      const updated = [...prev];
      updated[index].quantity = newQuantity;
      return updated;
    });
  };

  const removeItem = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, setItemQuantityByName, updateItemQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
