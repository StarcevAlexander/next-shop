"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/store";
import { useState } from "react";
import {Product} from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
    const router = useRouter();
    const addToCart = useCart((state) => state.addToCart);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    return (
        <div className="card h-100 shadow-sm hover:shadow-md transition-shadow border rounded-3">
            <div className="ratio ratio-16x9">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover rounded-top-3"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={false}
                />
            </div>
            <div className="card-body d-flex flex-column">
                <h3 className="card-title h5 fw-semibold">{product.name}</h3>
                <p className="card-text text-muted small mb-2">{product.description}</p>
                <p className="text-xl fw-bold text-primary mb-3">{product.price} ₽</p>

                <div className="mt-auto d-grid gap-2 d-sm-flex">
                    <button
                        onClick={handleAddToCart}
                        className="btn btn-primary flex-grow-1"
                    >
                        В корзину
                    </button>
                    <button
                        onClick={() => router.push(`/products/${product.id}`)}
                        className="btn btn-outline-secondary flex-grow-1"
                    >
                        Подробнее
                    </button>
                </div>
            </div>
        </div>
    );
}