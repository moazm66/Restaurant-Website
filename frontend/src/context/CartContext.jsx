import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('tastehub-cart') || '[]'));
  useEffect(() => localStorage.setItem('tastehub-cart', JSON.stringify(items)), [items]);
  const addToCart = (product) => setItems(old => { const found = old.find(x => x.id === product.id); return found ? old.map(x => x.id === product.id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { ...product, quantity: 1 }]; });
  const updateQuantity = (id, quantity) => setItems(old => quantity <= 0 ? old.filter(x => x.id !== id) : old.map(x => x.id === id ? { ...x, quantity } : x));
  const removeFromCart = id => setItems(old => old.filter(x => x.id !== id));
  const clearCart = () => setItems([]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return <CartContext.Provider value={{ items, total, count, addToCart, updateQuantity, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
