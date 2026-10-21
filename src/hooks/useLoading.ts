import { useEffect, useState } from "react";

interface LocalDataState<T> {
  data: T | null;
  loading: boolean;
  error: string;
}

export function useLoading(minDuration = 1200): boolean {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: number | undefined;

    const finish = () => {
      if (cancelled) return;
      timeoutId = window.setTimeout(() => {
        if (!cancelled) setIsLoading(false);
      }, minDuration);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      timeoutId = window.setTimeout(finish, minDuration + 1500);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", finish);
      window.clearTimeout(timeoutId);
    };
  }, [minDuration]);

  return isLoading;
}

export function useLocalData<T>(loadFn: () => T, delay = 280): LocalDataState<T> {
  const [state, setState] = useState<LocalDataState<T>>({
    data: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      try {
        const data = loadFn();
        if (!cancelled) setState({ data, loading: false, error: "" });
      } catch (error: unknown) {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: error instanceof Error ? error.message : "Unable to load data.",
          });
        }
      }
    }, delay);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [loadFn, delay]);

  return state;
}
