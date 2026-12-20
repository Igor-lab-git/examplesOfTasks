"use client";
import { useCallback, useEffect, useRef, useState } from "react";

interface IFetchResponse<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  refetch: () => void;
  reset: () => void;
}

export const useFetch = <T>(url: string, immediate: boolean = false): IFetchResponse<T> => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setData(null);
  }, [])

  const getData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch(url, { signal: controller.signal });

      if (!response.ok) {
        throw new Error(`Error ${response.status} \n ${response.statusText}`);
      }

      const data = await response.json();
      setData(data);
    } catch (error) {
        if(error instanceof Error && error.name === "AbortController") {
            setError("The request was canceled");
        }

        if(error instanceof Error) {
            setError(error.message);
        } else {
            setError("unknown error :(");
        }
    } finally {
      setIsLoading(true);
    }
  }, []);

  useEffect(() => {
    if(immediate) {
        const idTimer = setTimeout(() => getData(), 0);
        return () => clearTimeout(idTimer)
    }

    return () => {
        if(controllerRef.current) {
            controllerRef.current.abort();
        }
    }
  }, [immediate, getData])

  return {
    data,
    error,
    isLoading,
    refetch: getData,
    reset,
  };
};
