import React, {createContext, useContext, useState, ReactNode} from 'react';

type Product = {
  id: number;
  name: string;
  price: number;
  rating?: string;
  imageUrl?: string;
  description?: string;
};

type CartContextValue = {
  items: Product[];
  add: (p: Product) => void;
  remove: (id: number) => void;
  toggle: (p: Product) => void;
  isSaved: (id: number) => boolean;
  count: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({children}: {children: ReactNode}) {
  const [items, setItems] = useState<Product[]>([]);

  function add(p: Product) {
    setItems(prev => {
      if (prev.find(x => x.id === p.id)) return prev;
      return [...prev, p];
    });
  }

  function remove(id: number) {
    setItems(prev => prev.filter(x => x.id !== id));
  }

  function toggle(p: Product) {
    setItems(prev => (prev.find(x => x.id === p.id) ? prev.filter(x => x.id !== p.id) : [...prev, p]));
  }

  function isSaved(id: number) {
    return items.some(x => x.id === id);
  }

  const value: CartContextValue = {
    items,
    add,
    remove,
    toggle,
    isSaved,
    count: items.length,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
