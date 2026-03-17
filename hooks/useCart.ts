"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart.store";
import { CartItem } from "@/types";

interface UseCartReturn {
  items: CartItem[];
  hydrated: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (
    productId: string,
    variantId: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  totalItems: number;
}

export function useCart(): UseCartReturn {
  const [hydrated, setHydrated] = useState(false);

  const { items, addItem, removeItem, updateQuantity, clearCart, totalItems } =
    useCartStore();

  useEffect(() => {
    setHydrated(true);
  }, []);

  return {
    items,
    hydrated,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems: totalItems(),
  };
}
