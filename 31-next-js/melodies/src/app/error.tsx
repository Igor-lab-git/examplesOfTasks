// app/error.tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ErrorFallback } from '@/shared';

interface IErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: IErrorProps) {
  useEffect(() => {
    // Отправка ошибки в сервис мониторинга (например, Sentry)
    console.error('Глобальная ошибка приложения:', error);
    // Здесь можно добавить вызов API для логирования
    // await fetch('/api/log-error', { method: 'POST', body: JSON.stringify({ error }) });
  }, [error]);

  return (
   <ErrorFallback 
          error={error}
            resetErrorBoundary={reset}
            title="Что-то пошло не так"
            buttonText="Попробовать снова"
            buttonLink="/"/>
  );
}


// 🏢 КАК ДЕЛАЮТ В РЕАЛЬНЫХ ПРОЕКТАХ
// 1. Виджет с RTK Query
// tsx
// // widgets/trackEmpty-detaileds/ui/TrackDetails.tsx

// const TrackDetails = ({ trackId }) => {
//     const { data, isLoading, isError, error } = useGetDetailsTrackQuery({ trackId });
    
//     // 👇 ОЖИДАЕМЫЕ ОШИБКИ
//     if (isLoading) return <SkeletonWrapper />;
//     if (isError) return <NotFound />;
    
//     // 👇 ВНУТРЕННЯЯ СТРАХОВКА
//     if (!data) return <NotFound />;
    
//     return <div>{data.title}</div>;
// };