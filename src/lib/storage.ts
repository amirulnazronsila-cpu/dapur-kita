// Simpanan tempatan (localStorage). Setiap telefon simpan datanya sendiri.
import { useCallback, useSyncExternalStore } from 'react';

const PREFIX = 'dapurkita:';
const listeners = new Set<() => void>();
const cache = new Map<string, unknown>();

export function bacaStor<T>(key: string, fallback: T): T {
  return read(key, fallback);
}
export function tulisStor<T>(key: string, val: T) {
  write(key, val);
}

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  let val = fallback;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw != null) val = JSON.parse(raw) as T;
  } catch {
    /* abaikan */
  }
  cache.set(key, val);
  return val;
}

function write<T>(key: string, val: T) {
  cache.set(key, val);
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(val));
  } catch {
    /* storan penuh */
  }
  listeners.forEach((l) => l());
}

export function useStored<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback((cb: () => void) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }, []);
  const val = useSyncExternalStore(subscribe, () => read(key, fallback));
  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      const next = typeof v === 'function' ? (v as (p: T) => T)(read(key, fallback)) : v;
      write(key, next);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key]
  );
  return [val, set];
}

export interface ItemSenarai {
  id: string;
  teks: string;
  resepi?: string;
  siap: boolean;
}

export const useKegemaran = () => useStored<string[]>('kegemaran', []);
export const useSudahCuba = () => useStored<string[]>('sudah-cuba', []);
export const useSenarai = () => useStored<ItemSenarai[]>('senarai', []);
export const useNota = (id: string) => useStored<string>('nota:' + id, '');
