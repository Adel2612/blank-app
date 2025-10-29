import { useEffect, useState } from 'react';

const isBrowser = typeof window !== 'undefined';

export default function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (!isBrowser) {
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }

    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.warn(`Не удалось прочитать ключ ${key} из localStorage`, error);
    }

    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    if (!isBrowser) return;

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Не удалось сохранить ключ ${key} в localStorage`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
