import { useCallback, useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

/**
 * Generic CRUD hook over a localStorage-backed array of records.
 * Every feature (projects, tasks, habits, notes...) uses this so swapping
 * to Supabase later means replacing this hook's internals, not call sites.
 */
export function useCollection<T extends { id: string }>(key: string, seed: T[]) {
  const [items, setItems] = useLocalStorage<T[]>(key, seed);

  const add = useCallback(
    (item: T) => {
      setItems((prev) => [item, ...prev]);
    },
    [setItems]
  );

  const update = useCallback(
    (id: string, patch: Partial<T>) => {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
    },
    [setItems]
  );

  const remove = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [setItems]
  );

  const replace = useCallback(
    (next: T[]) => {
      setItems(next);
    },
    [setItems]
  );

  return useMemo(() => ({ items, add, update, remove, replace }), [items, add, update, remove, replace]);
}
