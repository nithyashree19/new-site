import React, { useState, useMemo } from 'react';
import { CartContext } from './CartContextBase.js';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]); // {id, name, price, qty, sku}

  const addItem = (product, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, sku: product.sku, qty }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id);
    setItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(p => p.id !== id));
  };

  const clear = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((acc, i) => acc + i.price * i.qty, 0);
    const taxRate = 0.10; // 10% tax sample
    const tax = +(subtotal * taxRate).toFixed(2);
    const grand = +(subtotal + tax).toFixed(2);
    return { subtotal: +subtotal.toFixed(2), tax, grand, taxRate };
  }, [items]);

  const generateInvoiceData = () => {
    const ts = new Date();
    return {
      id: 'INV-' + ts.getTime(),
      date: ts.toLocaleString(),
      items,
      ...totals
    };
  };

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clear, totals, generateInvoiceData }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
