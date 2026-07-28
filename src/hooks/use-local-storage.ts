import { useCallback, useEffect, useState } from "react";
import { readStorage, writeStorage } from "@/lib/storage";

/**
 * useState backed by localStorage, namespaced under "skillforge:".
 * Falls back gracefully when window/localStorage is unavailable (SSR-safe).
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const remove = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  return [value, setValue, remove] as const;
}
