"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { sneakers, type Sneaker } from "@/lib/data";

export type CartLine = {
  id: string;
  sneakerId: string;
  size: number;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  addItem: (sneakerId: string, size: number) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  getSneaker: (sneakerId: string) => Sneaker | undefined;
};

const STORAGE_KEY = "northshore-sneakers-cart";

const CartContext = createContext<CartContextValue | null>(null);

function lineIdFor(sneakerId: string, size: number) {
  return `${sneakerId}__${size}`;
}

function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(lines: CartLine[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event("northshore-cart"));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("northshore-cart", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("northshore-cart", onStoreChange);
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, readCart, () => []);

  const updateLines = useCallback((updater: (current: CartLine[]) => CartLine[]) => {
    writeCart(updater(readCart()));
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const getSneaker = (sneakerId: string) =>
      sneakers.find((item) => item.id === sneakerId);

    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = lines.reduce((sum, line) => {
      const sneaker = getSneaker(line.sneakerId);
      return sum + (sneaker?.price ?? 0) * line.quantity;
    }, 0);

    return {
      lines,
      itemCount,
      subtotal,
      getSneaker,
      addItem: (sneakerId, size) => {
        const id = lineIdFor(sneakerId, size);
        updateLines((current) => {
          const existing = current.find((line) => line.id === id);
          if (existing) {
            return current.map((line) =>
              line.id === id
                ? { ...line, quantity: Math.min(line.quantity + 1, 6) }
                : line,
            );
          }
          return [...current, { id, sneakerId, size, quantity: 1 }];
        });
      },
      setQuantity: (lineId, quantity) => {
        updateLines((current) =>
          current
            .map((line) =>
              line.id === lineId
                ? { ...line, quantity: Math.max(0, Math.min(quantity, 6)) }
                : line,
            )
            .filter((line) => line.quantity > 0),
        );
      },
      removeLine: (lineId) => {
        updateLines((current) => current.filter((line) => line.id !== lineId));
      },
      clearCart: () => updateLines(() => []),
    };
  }, [lines, updateLines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
