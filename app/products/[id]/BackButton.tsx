"use client";

export default function BackButton() {
    return (
        <button
            onClick={() => window.history.back()}
            className="mt-6 text-gray-500 hover:text-gray-700"
        >
            ← Назад к товарам
        </button>
    );
}