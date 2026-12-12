import { useEffect, useState } from 'react';

/**
 * Mock "database" for the UI-first phase: state saved in localStorage under `key`,
 * starting from `seed`. Swapped for API calls once the PHP backend exists.
 */
export function usePersistentState<T>(key: string, seed: T) {
  const [value, setValue] = useState<T>(() => readStored(key, seed));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export function readStored<T>(key: string, seed: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : seed;
  } catch {
    return seed;
  }
}
