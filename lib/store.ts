import { create } from "zustand";
import {Product} from "@/lib/products";

export type CartItem = {
    description: string;
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
};

type CartState = {
    items: CartItem[];
    total: number;
    addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
    addToCart: (product: Product, quantity?: number) => void;
};

export const useCart = create<CartState>((set, get) => ({
    items: [],
    total: 0,

    addItem: (item, quantity = 1) => {
        set((state) => {
            const existing = state.items.find((i) => i.id === item.id);
            if (existing) {
                const updatedItems = state.items.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
                );
                return {
                    items: updatedItems,
                    total: updatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
                };
            } else {
                const newItem = { ...item, quantity };
                const updatedItems = [...state.items, newItem];
                return {
                    items: updatedItems,
                    total: updatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
                };
            }
        });
    },

    removeItem: (id) =>
        set((state) => {
            const updatedItems = state.items.filter((i) => i.id !== id);
            return {
                items: updatedItems,
                total: updatedItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
            };
        }),

    clearCart: () => set({ items: [], total: 0 }),

    addToCart: (item, quantity = 1) => {
        get().addItem(item, quantity);
    },
}));