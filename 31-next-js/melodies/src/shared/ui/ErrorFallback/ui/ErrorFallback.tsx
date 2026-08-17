"use client";
import Link from "next/link";
import { useEffect } from "react";

interface IErrorFallback {
  error?: Error | null;           // 👈 ПРИХОДИТ ИЗ ErrorBoundary
  resetErrorBoundary?: () => void;
  title: string;
  buttonLink: string;
  buttonText: string;
}

const ErrorFallback = ({ error, resetErrorBoundary, title = "Something went wrong.", buttonLink = "/", buttonText = "back to the main page" }: IErrorFallback) => {

  // ✅ ЛОГИРУЕМ ОШИБКУ
  useEffect(() => {
    // console.error('Ошибка:', error);
    // Отправляем в Sentry
    // Sentry.captureException(error);
  }, [error]);
  return (
    <div>
      <h2>{title}</h2>
      <Link href={buttonLink}>
        {buttonText}
      </Link>
      {resetErrorBoundary && (
        <>
          <span>Or try again</span>
          <button onClick={resetErrorBoundary}>try arain</button>
        </>
      )}
    </div>
  )
};

export default ErrorFallback;
