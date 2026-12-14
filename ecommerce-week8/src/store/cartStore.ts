import { create } from "zustand";
import type { CartItem, Product } from "../types";

interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addToCart: (product) => set((state) => {
    const found = state.items.find((item) => item.product.id === product.id);
    if (found) return { items: state.items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) };
    return { items: [...state.items, { product, quantity: 1 }] };
  }),
  removeFromCart: (productId) => set((state) => ({ items: state.items.filter((item) => item.product.id !== productId) })),
  updateQuantity: (productId, quantity) => set((state) => ({ items: quantity < 1 ? state.items.filter((item) => item.product.id !== productId) : state.items.map((item) => item.product.id === productId ? { ...item, quantity } : item) })),
  clearCart: () => set({ items: [] }),
}));
