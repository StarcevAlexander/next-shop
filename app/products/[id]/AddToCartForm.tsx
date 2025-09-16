"use client";

import React, { useState, useTransition } from "react";
import { useCart } from "@/lib/store";
import { Product } from "@/lib/products";

export function AddToCartForm({ product }: { product: Product }) {
    const [quantity, setQuantity] = useState(1);
    const [isPending, startTransition] = useTransition();
    const addToCart = useCart((state) => state.addToCart);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        startTransition(() => {
            addToCart(product, quantity);
            alert(`Товар добавлен в корзину! Количество: ${quantity}`);
        });
    };

    return (
        <form onSubmit={handleSubmit} className="mt-6">
            <div className="flex items-center gap-4 mb-4">
                <label>Количество:</label>
                <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                    className="border px-2 py-1 rounded w-20"
                />
            </div>
            <button
                type="submit"
                disabled={isPending}
                className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:opacity-50 transition"
            >
                {isPending ? "Добавляем..." : "Добавить в корзину"}
            </button>
        </form>
    );
}