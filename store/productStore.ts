"use client";
import { create } from "zustand";

type Product = {
  id: number;
  name: string;
  price: number;
};

type CartItem = Product & { quantity: number };

type CartState = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  totalCount: number;
};

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],
  totalCount: 0,
  addToCart: (product) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
        totalCount: get().totalCount + 1,
      });
    } else {
      set({
        cart: [...cart, { ...product, quantity: 1 }],
        totalCount: get().totalCount + 1,
      });
    }
  },
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
      totalCount:
        state.totalCount - (state.cart.find((i) => i.id === id)?.quantity || 0),
    })),
  increase: (id) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      ),
      totalCount: state.totalCount + 1,
    })),
  decrease: (id) =>
    set((state) => {
      const item = state.cart.find((i) => i.id === id);
      if (!item) return state;
      if (item.quantity === 1) {
        return {
          cart: state.cart.filter((i) => i.id !== id),
          totalCount: state.totalCount - 1,
        };
      }
      return {
        cart: state.cart.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        ),
        totalCount: state.totalCount - 1,
      };
    }),
}));
