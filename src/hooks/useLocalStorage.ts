import { useState, useEffect, useCallback } from 'react';

function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // 스토리지가 가득 차거나 시크릿 모드에서 실패할 수 있음
    }
  }, [key, storedValue]);

  const setValue = useCallback((value: T) => {
    setStoredValue(value);
  }, []);

  return [storedValue, setValue];
}

export default useLocalStorage;
