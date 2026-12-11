import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Product } from '../../../lib/types';
import { getProductById } from '../data/products';

// Mock cart kept in localStorage. Later this syncs with /api/cart.
export interface CartLine {
  product_id: number;
  quantity: number;
}

export interface CartLineWithProduct extends CartLine {
  product: Product;
}

interface CartContextValue {
  lines: CartLineWithProduct[];
  count: number;
  subtotal: number; // paise
  shippingFee: number; // paise
  total: number; // paise
  add: (productId: number, quantity?: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
}

const STORAGE_KEY = 'vibhavam.cart';
export const FREE_SHIPPING_FROM = 99900; // ₹999
const SHIPPING_FEE = 7900; // ₹79

const CartContext = createContext<CartContextValue | null>(null);

function load(): CartLine[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CartLine[];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
    } catch {
      // Storage full or disabled: the cart still works for this visit.
    }
  }, [raw]);

  const value = useMemo<CartContextValue>(() => {
    const lines = raw
      .map((l) => ({ ...l, product: getProductById(l.product_id) }))
      .filter((l): l is CartLineWithProduct => Boolean(l.product));
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
    const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;

    const setQuantity = (productId: number, quantity: number) =>
      setRaw((prev) =>
        quantity <= 0
          ? prev.filter((l) => l.product_id !== productId)
          : prev.map((l) => (l.product_id === productId ? { ...l, quantity } : l)),
      );

    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      add: (productId, quantity = 1) =>
        setRaw((prev) => {
          const stock = getProductById(productId)?.stock ?? 0;
          const found = prev.find((l) => l.product_id === productId);
          const next = Math.min((found?.quantity ?? 0) + quantity, stock);
          if (next <= 0) return prev;
          if (found) {
            return prev.map((l) => (l.product_id === productId ? { ...l, quantity: next } : l));
          }
          return [...prev, { product_id: productId, quantity: next }];
        }),
      setQuantity,
      remove: (productId) => setQuantity(productId, 0),
      clear: () => setRaw([]),
    };
  }, [raw]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
