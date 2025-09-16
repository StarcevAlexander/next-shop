"use client";

import Link from "next/link";
import CartButton from "./CartButton";
import { useState } from "react";

export default function Header() {
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {}
                    <div className="flex-shrink-0">
                        <Link
                            href="/products"
                            className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-2xl font-extrabold tracking-tight"
                        >
                            My Shop
                        </Link>
                    </div>

                    {}
                    <nav className="hidden md:flex items-center space-x-3">
                        <Link
                            href="/products"
                            className="px-4 py-2 text-gray-700 hover:text-white font-medium rounded-xl bg-gray-100 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md"
                        >
                            Товары
                        </Link>
                        <Link
                            href="/cart"
                            className="px-4 py-2 text-gray-700 hover:text-white font-medium rounded-xl bg-gray-100 hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md"
                        >
                            Корзина
                        </Link>
                        <Link
                            href="/checkout"
                            className="px-4 py-2 text-white font-medium rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
                        >
                            Оформить
                        </Link>
                    </nav>

                    {}
                    <div className="hidden md:block">
                        <CartButton />
                    </div>

                    {}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsNavOpen(!isNavOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-full text-gray-700 hover:text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                            aria-controls="mobile-menu"
                            aria-expanded={isNavOpen}
                        >
                            <span className="sr-only">Открыть меню</span>
                            {!isNavOpen ? (
                                <svg
                                    className="block h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="block h-6 w-6"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {}
            <div className={`md:hidden transition-all duration-300 ease-in-out ${isNavOpen ? "block" : "hidden"}`}>
                <div className="px-4 pt-4 pb-5 space-y-3 bg-white border-t border-gray-100">
                    <Link
                        href="/products"
                        className="block w-full text-center px-5 py-3 text-gray-700 hover:text-white font-medium rounded-xl bg-gray-100 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-500 transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md"
                        onClick={() => setIsNavOpen(false)}
                    >
                        Товары
                    </Link>
                    <Link
                        href="/cart"
                        className="block w-full text-center px-5 py-3 text-gray-700 hover:text-white font-medium rounded-xl bg-gray-100 hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 transition-all duration-300 transform hover:-translate-y-0.5 shadow-sm hover:shadow-md"
                        onClick={() => setIsNavOpen(false)}
                    >
                        Корзина
                    </Link>
                    <Link
                        href="/checkout"
                        className="block w-full text-center px-5 py-3 text-white font-medium rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
                        onClick={() => setIsNavOpen(false)}
                    >
                        Оформить
                    </Link>

                    {}
                    <div className="pt-4">
                        <div className="flex justify-center">
                            <CartButton />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}