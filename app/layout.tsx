import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import React from "react";

const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
    title: "My Shop — Качественные товары",
    description: "Интернет-магазин с 10 товарами, построенный на Next.js 14",
};

export default function RootLayout({children}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="ru">
        <body className={`${inter.className} d-flex flex-column min-vh-100`}>
        <Header/>
        <main className="flex-grow-1 container-fluid py-4">
            {children}
        </main>
        <Footer/>
        </body>
        </html>
    );
}