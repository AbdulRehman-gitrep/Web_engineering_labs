import { useEffect, useState } from "react";

/**
 * useLocalStorage
 * - Keeps a piece of state in sync with localStorage.
 * - Useful for dark mode, persisted preferences, etc.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // If storage fails (private mode), we silently ignore.
    }
  }, [key, value]);

  return [value, setValue];
}