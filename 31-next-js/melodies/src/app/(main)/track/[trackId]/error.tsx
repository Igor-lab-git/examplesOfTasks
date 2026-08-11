// app/trackEmpty/[trackId]/error.tsx

"use client"; // 👈 ОБЯЗАТЕЛЬНО!

import { useEffect } from 'react';
import Link from 'next/link';

interface IErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

const TrackError = ({ error, reset }: IErrorProps) => {
    useEffect(() => {
        console.error('Ошибка на странице трека:', error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center p-4">
            <div className="max-w-md rounded-lg border border-red-200 bg-red-50 p-6 text-center shadow-sm">
                <h2 className="mb-2 text-xl font-bold text-red-800">
                    🎵 Не удалось загрузить трек
                </h2>
                <p className="mb-4 text-red-600">
                    {error.message || 'Произошла ошибка при загрузке информации о треке.'}
                </p>
                <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <button
                        onClick={reset}
                        className="rounded bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
                    >
                        Попробовать снова
                    </button>
                    <Link
                        href="/31-next-js/melodies/public"
                        className="rounded border border-red-600 px-4 py-2 text-red-600 transition hover:bg-red-50"
                    >
                        На главную
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TrackError;