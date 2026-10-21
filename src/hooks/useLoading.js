import { useEffect, useState } from "react";

export function useLoading(minDuration = 1200) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timeoutId;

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

export function useLocalData(loadFn, delay = 280) {
  const [state, setState] = useState({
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
      } catch (error) {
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
