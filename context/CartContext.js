'use client';
import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  function addItem(product) {
    setItems(prev => {
      const exists = prev.find(i =>
        i.id === product.id &&
        i.color === product.color &&
        i.size === product.size
      );
      if (exists) {
        return prev.map(i =>
          i.id === product.id && i.color === product.color && i.size === product.size
            ? { ...i, qty: i.qty + (product.qty || 1) }
            : i
        );
      }
      return [...prev, { ...product, qty: product.qty || 1 }];
    });
    setIsOpen(true);
  }

  function removeItem(id, color, size) {
    setItems(prev => prev.filter(i =>
      !(i.id === id && i.color === color && i.size === size)
    ));
  }

  function updateQty(id, color, size, qty) {
    if (qty <= 0) { removeItem(id, color, size); return; }
    setItems(prev => prev.map(i =>
      i.id === id && i.color === color && i.size === size
        ? { ...i, qty }
        : i
    ));
  }

  function clearCart() { setItems([]); }

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      totalItems,
      totalPrice,
      isOpen,
      setIsOpen,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
