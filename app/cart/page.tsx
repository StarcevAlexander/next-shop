"use client";

import { useCart } from "@/lib/store";
import Link from "next/link";

export default function CartPage() {
    const { items, total, removeItem, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl">Ваша корзина пуста</h2>
                <Link
                    href="/products"
                    className="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
                >
                    Перейти к покупкам
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Ваша корзина</h1>
            <div className="space-y-6">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex justify-between items-center p-4 border rounded"
                    >
                        <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p>{item.quantity} × {item.price} ₽ = {item.quantity * item.price} ₽</p>
                        </div>
                        <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:text-red-800"
                        >
                            Удалить
                        </button>
                    </div>
                ))}
            </div>
            <div className="mt-8 border-t pt-4">
                <p className="text-xl font-bold">Итого: {total} ₽</p>
                <div className="mt-4 flex gap-4">
                    <button
                        onClick={clearCart}
                        className="bg-gray-600 text-white px-6 py-3 rounded hover:bg-gray-700"
                    >
                        Очистить корзину
                    </button>
                    <Link
                        href="/checkout"
                        className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
                    >
                        Оформить заказ
                    </Link>
                </div>
            </div>
        </div>
    );
}