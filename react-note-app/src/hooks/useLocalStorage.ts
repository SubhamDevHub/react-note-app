import { useEffect, useState } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);

      return storedValue
        ? (JSON.parse(storedValue) as T)
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(value),
      );
    } catch {
      // Continue working in memory if localStorage is unavailable.
    }
  }, [key, value]);

  return [value, setValue] as const;
}