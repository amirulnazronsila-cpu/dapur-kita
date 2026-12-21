// Simpanan tempatan (localStorage). Setiap telefon simpan datanya sendiri.
import { useCallback, useSyncExternalStore } from 'react';

export const PREFIX = 'dapurkita:';
const listeners = new Set<() => void>();
const cache = new Map<string, unknown>();

/** Dipanggil setiap kali data berubah di telefon ini (untuk jejak perubahan segerak). */
type Pemerhati = (key: string, lama: unknown, baru: unknown) => void;
let pemerhati: Pemerhati | null = null;
export const daftarPemerhati = (fn: Pemerhati) => {
  pemerhati = fn;
};

export function bacaStor<T>(key: string, fallback: T): T {
  return read(key, fallback);
}
export function tulisStor<T>(key: string, val: T) {
  write(key, val);
}
/** Tulis tanpa direkod sebagai perubahan baru (data yang diterima dari telefon lain / dipulihkan). */
export function tulisStorSenyap<T>(key: string, val: T) {
  write(key, val, true);
}
/** Buang kunci sepenuhnya (pulih sandaran). */
export function padamStor(key: string) {
  cache.delete(key);
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* abaikan */
  }
  listeners.forEach((l) => l());
}
/** Semua kunci data Dapur Kita yang ada di telefon ini (tanpa awalan). */
export function semuaKunci(): string[] {
  const k: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const x = localStorage.key(i);
      if (x?.startsWith(PREFIX)) k.push(x.slice(PREFIX.length));
    }
  } catch {
    /* abaikan */
  }
  return k;
}
/** Kosongkan cache (selepas pulih) supaya semua dibaca semula dari localStorage. */
export function segarSemula() {
  cache.clear();
  listeners.forEach((l) => l());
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

function write<T>(key: string, val: T, senyap = false) {
  if (!senyap && pemerhati) {
    try {
      pemerhati(key, read<unknown>(key, undefined), val);
    } catch {
      /* jejak gagal tidak boleh halang simpanan */
    }
  }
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
/** Fasa 19: teknik asas yang dah dikuasai (disegerak). */
export const useTeknikMahir = () => useStored<string[]>('teknik-mahir', []);
