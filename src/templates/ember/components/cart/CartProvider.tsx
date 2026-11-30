'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import {
  cartCount,
  cartReducer,
  cartSubtotal,
  parseStoredCart,
  type CartAction,
  type CartLine,
} from '@/templates/ember/lib/cart';

const STORAGE_KEY = 'ember-cart-v1';

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  /** False until the saved cart has been read after mount (avoids hydration mismatches). */
  ready: boolean;
  dispatch: (action: CartAction) => void;
  add: (line: CartLine) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Bumps whenever something is added, so the header badge can animate. */
  addedTick: number;
  /** Short message for the polite live region ("Added flat white to your order"). */
  announcement: string;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? parseStoredCart(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

/**
 * The one cart shared by the drink builder and the bean shop. It lives in the
 * template layout, so it survives navigation between pages, and is saved to
 * localStorage (when available) so it survives a reload too.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [addedTick, setAddedTick] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    dispatch({ type: 'replace', lines: readStored() });
    setReady(true);
  }, []);

  useEffect(() => {
    // Only write once the saved cart has been read, or we'd overwrite it with [].
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private mode or storage full: the cart still works for this visit.
    }
  }, [lines, ready]);

  const add = useCallback((line: CartLine) => {
    dispatch({ type: 'add', line });
    setAddedTick((t) => t + 1);
    setAnnouncement(`Added ${line.qty} × ${line.name} to your order.`);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: cartCount(lines),
      subtotal: cartSubtotal(lines),
      ready,
      dispatch,
      add,
      open,
      setOpen,
      addedTick,
      announcement,
    }),
    [lines, ready, add, open, addedTick, announcement],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
