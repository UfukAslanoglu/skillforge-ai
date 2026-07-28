/**
 * Typed localStorage wrapper.
 * Every feature that doesn't yet have a Supabase table persists through this
 * so swapping in real persistence later only means changing this file's
 * implementation, not every call site.
 */

const NAMESPACE = "skillforge";

function key(name: string): string {
  return `${NAMESPACE}:${name}`;
}

export function readStorage<T>(name: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key(name));
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(name: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key(name), JSON.stringify(value));
  } catch {
    // Storage may be full or unavailable (private browsing) — fail silently.
  }
}

export function removeStorage(name: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(key(name));
}
