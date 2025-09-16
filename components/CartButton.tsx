"use client";

import { useCart } from "@/lib/store";
import Link from "next/link";
import { Cart } from "react-bootstrap-icons";

export default function CartButton() {
    const itemCount = useCart((state) =>
        state.items.reduce((sum, item) => sum + item.quantity, 0)
    );

    return (
        <Link href="/cart" className="position-relative text-decoration-none">
            <Cart size={24} className="text-body" /> {}
            {itemCount > 0 && (
                <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: "0.75rem", minWidth: "1.25rem", height: "1.25rem" }}
                >
          {itemCount}
                    <span className="visually-hidden">товаров в корзине</span>
        </span>
            )}
        </Link>
    );
}