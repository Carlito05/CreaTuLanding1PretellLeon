import { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addItem(product, qty = 1) {
    setItems(prev => {
      const i = prev.findIndex(it => it.id === product.id);
      if (i === -1) return [...prev, { ...product, quantity: qty }];
      const copy = [...prev];
      copy[i] = { ...copy[i], quantity: copy[i].quantity + qty };
      return copy;
    });
  }

  function removeItem(id) {
    setItems(prev => prev.filter(it => it.id !== id));
  }

  function clear() {
    setItems([]);
  }

  const totalQuantity = useMemo(
    () => items.reduce((a, it) => a + Number(it.quantity || 0), 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((a, it) => a + Number(it.price || 0) * Number(it.quantity || 0), 0),
    [items]
  );

  const value = { items, addItem, removeItem, clear, totalQuantity, totalPrice };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}


