import { useEffect, useState } from 'react';

/** Short fake delay so skeleton loaders are visible with mock data. */
export function useMockLoading(ms = 450): boolean {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return loading;
}
