import { useCallback, useEffect, useState } from 'react';

// Runs an async function and tracks loading / error / data.
// `fetcher` receives an AbortSignal, so a stale request is cancelled when the
// inputs change (e.g. a new filter) or the component unmounts.
//
// "Loading" is derived rather than stored: a result belongs to one set of inputs (its key),
// and we're loading whenever the latest result is for an older key.
export function useRequest(fetcher, deps) {
  const [reloadCount, setReloadCount] = useState(0);
  const requestKey = `${JSON.stringify(deps)}#${reloadCount}`;
  const [result, setResult] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();
    fetcher(controller.signal)
      .then((data) => setResult({ key: requestKey, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ key: requestKey, data: null, error });
      });
    return () => controller.abort();
    // The key captures every input, so the effect re-runs exactly when they change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const reload = useCallback(() => setReloadCount((n) => n + 1), []);
  const isLoading = result.key !== requestKey;

  return {
    data: isLoading ? null : result.data,
    error: isLoading ? null : result.error,
    isLoading,
    status: isLoading ? 'loading' : result.error ? 'error' : 'success',
    reload,
  };
}
