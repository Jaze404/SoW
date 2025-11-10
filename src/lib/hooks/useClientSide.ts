import { useState, useEffect } from 'react';

/**
 * Custom hook to detect if we're on the client side
 * This helps prevent hydration mismatches
 */
export function useClientSide() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}

/**
 * Custom hook to safely access localStorage
 * Returns null during SSR to prevent hydration mismatches
 */
export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const isClient = useClientSide();

  useEffect(() => {
    if (isClient) {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        try {
          setValue(JSON.parse(stored));
        } catch {
          setValue(defaultValue);
        }
      }
    }
  }, [key, defaultValue, isClient]);

  const setStoredValue = (newValue: T) => {
    setValue(newValue);
    if (isClient) {
      localStorage.setItem(key, JSON.stringify(newValue));
    }
  };

  return [value, setStoredValue] as const;
}









