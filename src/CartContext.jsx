import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cart_items_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cart_items_v1', JSON.stringify(cartItems));
    } catch {
      // ignore persistence errors
    }
  }, [cartItems]);

  const addToCart = (product, options = {}) => {
    const {
      size = Array.isArray(product.sizes) && product.sizes.length > 0 ? product.sizes[0] : undefined,
      color = Array.isArray(product.colors) && product.colors.length > 0 ? product.colors[0] : undefined,
      quantity = 1,
    } = options;

    const itemToAdd = {
      id: product.id,
      name: product.name,
      price: product.price, // number
      image: product.img,
      size,
      color,
      quantity,
    };

    setCartItems(prev => {
      const index = prev.findIndex(
        it => it.id === itemToAdd.id && it.size === itemToAdd.size && it.color === itemToAdd.color
      );
      if (index >= 0) {
        const updated = [...prev];
        updated[index] = { ...updated[index], quantity: updated[index].quantity + itemToAdd.quantity };
        return updated;
      }
      return [...prev, itemToAdd];
    });
  };

  const removeFromCart = (id, size, color) => {
    setCartItems(prev => prev.filter(it => !(it.id === id && it.size === size && it.color === color)));
  };

  const updateQuantity = (id, size, color, quantity) => {
    setCartItems(prev =>
      prev.map(it =>
        it.id === id && it.size === size && it.color === color
          ? { ...it, quantity: Math.max(1, quantity) }
          : it
      )
    );
  };

  const value = useMemo(
    () => ({ cartItems, addToCart, removeFromCart, updateQuantity }),
    [cartItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};


