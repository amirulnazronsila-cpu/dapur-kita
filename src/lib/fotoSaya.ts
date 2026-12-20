// Foto masakan kita sendiri. Disimpan dalam IndexedDB pada telefon ini sahaja
// (localStorage terlalu kecil untuk gambar). Setiap foto disimpan dua saiz:
// besar (1600px) untuk paparan penuh dan kecil (640px) untuk kad.
import { useMemo, useSyncExternalStore } from 'react';
import { useStored } from './storage';

export interface FotoSaya {
  id: string;
  resepi: string;
  tarikh: string; // ISO
  kapsyen: string;
  besar: Blob;
  kecil: Blob;
}

/** Foto dalam bentuk teks (data URL) untuk dihantar dalam fail. */
export interface FotoEksport {
  id: string;
  resepi: string;
  tarikh: string;
  kapsyen: string;
  besar: string;
  kecil: string;
}

export interface FotoPapar extends FotoSaya {
  url: string;
  urlKecil: string;
}

const NAMA_DB = 'dapurkita';
const STOR = 'foto';
/** Titik pulih automatik (Fasa 17) — salinan data tanpa foto. */
export const STOR_TITIK = 'titik';

let dbJanji: Promise<IDBDatabase> | null = null;
export function db() {
  if (!dbJanji) {
    dbJanji = new Promise((ok, gagal) => {
      const q = indexedDB.open(NAMA_DB, 2);
      q.onupgradeneeded = () => {
        const d = q.result;
        if (!d.objectStoreNames.contains(STOR)) {
          const s = d.createObjectStore(STOR, { keyPath: 'id' });
          s.createIndex('resepi', 'resepi');
        }
        if (!d.objectStoreNames.contains(STOR_TITIK)) d.createObjectStore(STOR_TITIK, { keyPath: 'id' });
      };
      q.onsuccess = () => {
        q.result.onversionchange = () => q.result.close();
        ok(q.result);
      };
      q.onerror = () => gagal(q.error);
    });
  }
  return dbJanji;
}

async function jalan<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  const d = await db();
  return new Promise((ok, gagal) => {
    const t = d.transaction(STOR, mode);
    const r = fn(t.objectStore(STOR));
    t.oncomplete = () => ok(r ? r.result : undefined);
    t.onerror = () => gagal(t.error);
    t.onabort = () => gagal(t.error);
  });
}

// ---------- Keadaan dalam memori ----------
let semua: FotoPapar[] = [];
let dimuat = false;
const pendengar = new Set<() => void>();
const umum = () => pendengar.forEach((l) => l());

const papar = (f: FotoSaya): FotoPapar => ({ ...f, url: URL.createObjectURL(f.besar), urlKecil: URL.createObjectURL(f.kecil) });
const susun = (a: FotoPapar, b: FotoPapar) => b.tarikh.localeCompare(a.tarikh);

async function muat() {
  if (dimuat) return;
  dimuat = true;
  try {
    const rows = ((await jalan('readonly', (s) => s.getAll())) ?? []) as FotoSaya[];
    semua = rows.map(papar).sort(susun);
    umum();
  } catch {
    /* IndexedDB tiada (cth. mod peribadi lama) */
  }
}

function langgan(cb: () => void) {
  pendengar.add(cb);
  void muat();
  return () => {
    pendengar.delete(cb);
  };
}

const ambil = () => semua;

export function useFotoSemua() {
  return useSyncExternalStore(langgan, ambil);
}

export function useFotoResepi(id: string) {
  const s = useFotoSemua();
  return useMemo(() => s.filter((f) => f.resepi === id), [s, id]);
}

/** Pilihan gambar utama setiap resepi: id foto kita, atau 'asal' untuk guna foto asal. */
export const usePilihanUtama = () => useStored<Record<string, string>>('foto-utama', {});

/** Foto kita yang dijadikan gambar utama resepi ini (jika ada). */
export function useFotoUtama(resepiId: string): FotoPapar | undefined {
  const s = useFotoSemua();
  const [pilihan] = usePilihanUtama();
  const p = pilihan[resepiId];
  if (!p || p === 'asal') return undefined;
  return s.find((f) => f.id === p);
}

// ---------- Kecilkan gambar ----------
async function bukaGambar(fail: Blob): Promise<{ src: CanvasImageSource; w: number; h: number; tutup: () => void }> {
  try {
    const bmp = await createImageBitmap(fail, { imageOrientation: 'from-image' });
    return { src: bmp, w: bmp.width, h: bmp.height, tutup: () => bmp.close() };
  } catch {
    const url = URL.createObjectURL(fail);
    const img = new Image();
    img.src = url;
    await img.decode();
    return { src: img, w: img.naturalWidth, h: img.naturalHeight, tutup: () => URL.revokeObjectURL(url) };
  }
}

function lukis(src: CanvasImageSource, w: number, h: number, maks: number, kualiti: number): Promise<Blob> {
  const k = Math.min(1, maks / Math.max(w, h));
  const c = document.createElement('canvas');
  c.width = Math.round(w * k);
  c.height = Math.round(h * k);
  const ctx = c.getContext('2d');
  if (!ctx) return Promise.reject(new Error('Kanvas tidak tersedia'));
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return new Promise((ok, gagal) => c.toBlob((b) => (b ? ok(b) : gagal(new Error('Gagal simpan gambar'))), 'image/jpeg', kualiti));
}

// ---------- Tindakan ----------
/** Simpan fail gambar sebagai foto resepi. Pulangkan foto yang berjaya disimpan. */
export async function tambahFoto(resepi: string, fail: File[]): Promise<FotoPapar[]> {
  await muat();
  void navigator.storage?.persist?.().catch(() => undefined);
  const baru: FotoPapar[] = [];
  for (const f of fail) {
    if (!f.type.startsWith('image/') && f.type !== '') continue;
    const g = await bukaGambar(f);
    try {
      const rekod: FotoSaya = {
        id: crypto.randomUUID(),
        resepi,
        tarikh: new Date().toISOString(),
        kapsyen: '',
        besar: await lukis(g.src, g.w, g.h, 1600, 0.82),
        kecil: await lukis(g.src, g.w, g.h, 640, 0.78)
      };
      await jalan('readwrite', (s) => s.put(rekod));
      baru.push(papar(rekod));
    } finally {
      g.tutup();
    }
  }
  if (baru.length) {
    semua = [...baru, ...semua].sort(susun);
    umum();
  }
  return baru;
}

export async function buangFoto(id: string) {
  await jalan('readwrite', (s) => s.delete(id));
  const f = semua.find((x) => x.id === id);
  if (f) {
    URL.revokeObjectURL(f.url);
    URL.revokeObjectURL(f.urlKecil);
  }
  semua = semua.filter((x) => x.id !== id);
  umum();
}

export async function tukarKapsyen(id: string, kapsyen: string) {
  const f = semua.find((x) => x.id === id);
  if (!f) return;
  const { url: _u, urlKecil: _k, ...rekod } = f;
  void _u;
  void _k;
  await jalan('readwrite', (s) => s.put({ ...rekod, kapsyen }));
  semua = semua.map((x) => (x.id === id ? { ...x, kapsyen } : x));
  umum();
}

/** Kongsi foto (WhatsApp, simpan ke galeri) melalui menu kongsi telefon; jika tiada, muat turun. */
export async function kongsiFoto(f: FotoPapar, nama: string): Promise<'kongsi' | 'muat-turun' | 'batal'> {
  const namaFail = `${f.resepi}-${f.tarikh.slice(0, 10)}.jpg`;
  const fail = new File([f.besar], namaFail, { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [fail] })) {
    try {
      await navigator.share({ files: [fail], title: nama, text: f.kapsyen || nama });
      return 'kongsi';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'batal';
    }
  }
  const a = document.createElement('a');
  a.href = f.url;
  a.download = namaFail;
  document.body.appendChild(a);
  a.click();
  a.remove();
  return 'muat-turun';
}

// ---------- Eksport / import (pindah ke telefon lain) ----------
const keDataUrl = (b: Blob) =>
  new Promise<string>((ok, gagal) => {
    const r = new FileReader();
    r.onload = () => ok(r.result as string);
    r.onerror = () => gagal(r.error);
    r.readAsDataURL(b);
  });

/** Foto untuk resepi tertentu (atau semua) sebagai teks. */
export async function eksportFoto(resepi?: string[], had = Infinity): Promise<FotoEksport[]> {
  await muat();
  const pilih = (resepi ? semua.filter((f) => resepi.includes(f.resepi)) : semua).slice(0, had);
  return Promise.all(
    pilih.map(async (f) => ({
      id: f.id,
      resepi: f.resepi,
      tarikh: f.tarikh,
      kapsyen: f.kapsyen,
      besar: await keDataUrl(f.besar),
      kecil: await keDataUrl(f.kecil)
    }))
  );
}

/** Masukkan foto yang diterima. Foto yang sudah ada (id sama) dilangkau. Pulangkan bilangan foto baru. */
export async function importFoto(list: FotoEksport[]): Promise<number> {
  await muat();
  const baru: FotoPapar[] = [];
  for (const e of list) {
    if (semua.some((f) => f.id === e.id)) continue;
    try {
      const [besar, kecil] = await Promise.all([fetch(e.besar).then((r) => r.blob()), fetch(e.kecil).then((r) => r.blob())]);
      const rekod: FotoSaya = { id: e.id, resepi: e.resepi, tarikh: e.tarikh, kapsyen: e.kapsyen, besar, kecil };
      await jalan('readwrite', (s) => s.put(rekod));
      baru.push(papar(rekod));
    } catch {
      /* langkau foto rosak */
    }
  }
  if (baru.length) {
    semua = [...baru, ...semua].sort(susun);
    umum();
  }
  return baru.length;
}
