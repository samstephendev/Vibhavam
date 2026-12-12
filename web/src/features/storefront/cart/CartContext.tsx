import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartLine, Product } from '../../../lib/types';
import { productById } from '../data/products';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (productId: number, qty?: number) => void;
  setQuantity: (productId: number, qty: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);
const KEY = 'vaibhavam.cart';

function load(): CartLine[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((l) => Number.isInteger(l?.product_id) && Number.isInteger(l?.quantity)) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const value = useMemo<CartValue>(() => {
    const items = lines
      .map((l) => ({ product: productById(l.product_id), quantity: l.quantity }))
      .filter((i): i is CartItem => Boolean(i.product) && i.product!.stock > 0)
      .map((i) => ({ ...i, quantity: Math.min(Math.max(1, i.quantity), i.product.stock) }));

    const setQuantity = (productId: number, qty: number) =>
      setLines((prev) => prev.map((l) => (l.product_id === productId ? { ...l, quantity: qty } : l)));

    return {
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: items.reduce((n, i) => n + i.product.price * i.quantity, 0),
      add: (productId, qty = 1) =>
        setLines((prev) => {
          const found = prev.find((l) => l.product_id === productId);
          if (!found) return [...prev, { product_id: productId, quantity: qty }];
          return prev.map((l) => (l.product_id === productId ? { ...l, quantity: l.quantity + qty } : l));
        }),
      setQuantity,
      remove: (productId) => setLines((prev) => prev.filter((l) => l.product_id !== productId)),
      clear: () => setLines([]),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
