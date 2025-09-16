"use client";

import React, {useState} from "react";
import {useCart} from "@/lib/store";
import Link from "next/link";

export default function CheckoutPage() {
    const {items, total, clearCart} = useCart();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Заказ оформлен!\nИмя: ${formData.name}\nСумма: ${total} ₽`);
        clearCart();
    };

    if (items.length === 0) {
        return (
            <div className="text-center py-5 my-5">
                <p className="lead">Нечего оформлять — корзина пуста.</p>
                <Link href="/products" className="btn btn-outline-primary mt-3">
                    Вернуться к покупкам
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h1 className="display-5 fw-bold mb-4">Оформление заказа</h1>

            <form onSubmit={handleSubmit} className="card p-4 shadow-sm bg-light rounded-3">
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Имя</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="form-control"
                        placeholder="Введите ваше имя"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="form-control"
                        placeholder="example@mail.ru"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="address" className="form-label">Адрес доставки</label>
                    <input
                        id="address"
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="form-control"
                        placeholder="Улица, дом, квартира"
                    />
                </div>

                <div className="mb-4 p-3 bg-white border rounded-2">
                    <h5 className="mb-0 fw-bold">Итого: <span className="text-primary">{total} ₽</span></h5>
                </div>

                <button
                    type="submit"
                    className="btn btn-success w-100 py-3 fs-5"
                >
                    Оплатить и оформить
                </button>
            </form>
        </div>
    );
}