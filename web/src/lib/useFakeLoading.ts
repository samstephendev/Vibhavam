import { useEffect, useState } from 'react';

// Mock-only: simulates an API delay so skeleton loaders are visible.
// Remove once screens fetch from the PHP API.
export function useFakeLoading(ms = 500, key?: unknown): boolean {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(t);
  }, [ms, key]);
  return loading;
}
