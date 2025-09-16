"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-red-600">Ошибка загрузки</h2>
            <p className="mt-2">{error.message}</p>
            <button
                onClick={reset}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
                Попробовать снова
            </button>
        </div>
    );
}