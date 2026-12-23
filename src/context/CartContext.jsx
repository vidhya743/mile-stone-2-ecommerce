import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('cart'));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = ({ id, title, price, image }) =>
    setItems((current) =>
      current.some((item) => item.id === id)
        ? current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...current, { id, title, price, image, quantity: 1 }]
    );

  // A quantity of zero removes the item.
  const setQuantity = (id, quantity) =>
    setItems((current) =>
      quantity < 1
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, quantity } : item))
    );

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  // Add in cents to avoid decimal rounding errors.
  const total =
    items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;

  return (
    <CartContext.Provider value={{ items, count, total, addToCart, setQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
