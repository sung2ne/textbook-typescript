import { useState, useEffect, useRef } from 'react';
import type { AsyncState } from '../types/async';

interface UseFetchOptions {
  skip?: boolean;
}

function useFetch<T>(
  fetcher: () => Promise<T>,
  options: UseFetchOptions = {}
): AsyncState<T> & { refetch: () => void } {
  const { skip = false } = options;
  const [state, setState] = useState<AsyncState<T>>({ status: 'idle' });
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    if (skip) return;

    let cancelled = false;

    setState({ status: 'loading' });

    fetcherRef.current()
      .then((data) => {
        if (!cancelled) {
          setState({ status: 'success', data });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const error = err instanceof Error ? err : new Error(String(err));
          setState({ status: 'error', error });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [skip, trigger]);

  const refetch = () => setTrigger((n) => n + 1);

  return { ...state, refetch };
}

export default useFetch;
