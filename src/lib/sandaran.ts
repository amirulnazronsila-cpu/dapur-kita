// Fasa 17: Sistem sandaran.
// 1. Sandaran penuh dalam satu fail (semua data + foto) — simpan di Google Drive / iCloud / WhatsApp.
// 2. Titik pulih automatik dalam telefon (IndexedDB): setiap hari, dan sebelum segerak / pulih / terima fail.
// 3. Peringatan sandaran jika lama tidak disandar.
import { useSyncExternalStore } from 'react';
import { eksportFoto, importFoto, db, STOR_TITIK, type FotoEksport } from './fotoSaya';
import { bungkus, type Pakej } from './kongsi';
import { PREFIX, padamStor, segarSemula, semuaKunci, tulisStor, tulisStorSenyap } from './storage';
import { disegerak, muatSemulaJam, peranti, simpanJamSekarang, terimaSegerak, type DataSegerak, type HasilSegerak } from './segerak';

/** Kunci dalaman yang khusus untuk telefon ini — tidak disandar / dipulihkan. */
const KHUSUS_PERANTI = ['__peranti', '__pasangan', '__sandaran-terakhir', '__ingat-tunda', '__titik-terakhir'];

/** Semua data telefon ini, tepat seperti disimpan (tanpa foto). */
export function ambilStor(): Record<string, unknown> {
  simpanJamSekarang();
  const stor: Record<string, unknown> = {};
  for (const k of semuaKunci()) {
    if (KHUSUS_PERANTI.includes(k)) continue;
    try {
      stor[k] = JSON.parse(localStorage.getItem(PREFIX + k) ?? 'null');
    } catch {
      /* abaikan nilai rosak */
    }
  }
  return stor;
}

/** Ada data milik kita (bukan sekadar tetapan)? */
export function adaDataSendiri(stor = ambilStor()) {
  const isi = (k: string) => {
    const v = stor[k];
    return Array.isArray(v) ? v.length > 0 : v && typeof v === 'object' ? Object.keys(v).length > 0 : !!v;
  };
  return ['resepi-sendiri', 'kegemaran', 'senarai', 'menu', 'peti-beku', 'makanan-pertama', 'dapur', 'jurnal'].some(isi) || Object.keys(stor).some((k) => k.startsWith('nota:') && stor[k]);
}

export interface Ringkasan {
  resepi: number;
  simpanan: number;
  barang: number;
  hariMenu: number;
  peti: number;
  catatanBayi: number;
  nota: number;
  jurnal: number;
}
export function ringkas(stor: Record<string, unknown>): Ringkasan {
  const pjg = (k: string) => (Array.isArray(stor[k]) ? (stor[k] as unknown[]).length : 0);
  return {
    resepi: pjg('resepi-sendiri'),
    simpanan: pjg('kegemaran'),
    barang: pjg('senarai'),
    hariMenu: stor.menu && typeof stor.menu === 'object' ? Object.keys(stor.menu as object).length : 0,
    peti: pjg('peti-beku'),
    catatanBayi: pjg('makanan-pertama'),
    nota: Object.keys(stor).filter((k) => k.startsWith('nota:') && stor[k]).length,
    jurnal: pjg('jurnal')
  };
}
export const teksRingkas = (r: Ringkasan) =>
  [
    r.resepi && `${r.resepi} resepi kita`,
    r.simpanan && `${r.simpanan} simpanan`,
    r.hariMenu && `${r.hariMenu} hari menu`,
    r.barang && `${r.barang} barang`,
    r.peti && `${r.peti} dalam peti beku`,
    r.catatanBayi && `${r.catatanBayi} catatan bayi`,
    r.nota && `${r.nota} nota`,
    r.jurnal && `${r.jurnal} catatan jurnal`
  ]
    .filter(Boolean)
    .join(' · ') || 'Tiada data sendiri lagi';

// ---------- Fail sandaran ----------
export async function pakejSandaran(denganFoto: boolean): Promise<Pakej> {
  return bungkus({ jenis: 'sandaran', dari: peranti().nama, stor: ambilStor(), foto: denganFoto ? await eksportFoto() : undefined });
}

const KUNCI_TERAKHIR = PREFIX + '__sandaran-terakhir';
const KUNCI_TUNDA = PREFIX + '__ingat-tunda';
const pendengar = new Set<() => void>();
const maklum = () => pendengar.forEach((l) => l());

export function tandaSudahSandar() {
  localStorage.setItem(KUNCI_TERAKHIR, new Date().toISOString());
  maklum();
}
export const sandaranTerakhir = () => localStorage.getItem(KUNCI_TERAKHIR);
export const useSandaranTerakhir = () =>
  useSyncExternalStore(
    (cb) => {
      pendengar.add(cb);
      return () => pendengar.delete(cb);
    },
    sandaranTerakhir
  );

/** Perlu ingatkan? Ada data sendiri dan sudah ≥14 hari (atau belum pernah) disandar. */
export function perluIngat(): number | null {
  const tunda = localStorage.getItem(KUNCI_TUNDA);
  if (tunda && Date.now() < Date.parse(tunda)) return null;
  if (!adaDataSendiri()) return null;
  const t = sandaranTerakhir();
  const hari = t ? Math.floor((Date.now() - Date.parse(t)) / 86400000) : Infinity;
  return hari >= 14 ? hari : null;
}
export function tundaIngat(hari = 7) {
  localStorage.setItem(KUNCI_TUNDA, new Date(Date.now() + hari * 86400000).toISOString());
  maklum();
}

// ---------- Pulih ----------
/**
 * Ganti data telefon ini dengan sandaran. Kunci disegerak ditulis sebagai perubahan baru
 * (supaya segerak seterusnya menghantar keadaan yang dipulihkan ke telefon pasangan).
 * Telefon baru (tiada data) pula mengambil semula jam asal dari sandaran.
 */
export async function gantiSemua(stor: Record<string, unknown>, foto?: FotoEksport[]) {
  const baru = !adaDataSendiri();
  const sedia = new Set(semuaKunci().filter((k) => !KHUSUS_PERANTI.includes(k)));
  const masuk = Object.keys(stor).filter((k) => !KHUSUS_PERANTI.includes(k) && (k !== '__jam' || baru));
  if (baru && stor.__jam) {
    localStorage.setItem(PREFIX + '__jam', JSON.stringify(stor.__jam));
    muatSemulaJam();
  }
  for (const k of masuk) {
    if (k === '__jam') continue;
    if (baru || !disegerak(k)) tulisStorSenyap(k, stor[k]);
    else tulisStor(k, stor[k]);
  }
  for (const k of sedia) {
    if (k === '__jam' || masuk.includes(k)) continue;
    if (disegerak(k) && !baru) {
      // direkod sebagai padam (nilai kosong ikut bentuk)
      const lama = JSON.parse(localStorage.getItem(PREFIX + k) ?? 'null');
      tulisStor(k, Array.isArray(lama) ? [] : lama && typeof lama === 'object' ? {} : '');
    }
    padamStor(k);
  }
  simpanJamSekarang();
  segarSemula();
  return foto?.length ? await importFoto(foto) : 0;
}

/** Gabung sandaran (tidak padam apa-apa yang lebih baru di telefon ini). */
export function gabungSandaran(stor: Record<string, unknown>, nama: string): HasilSegerak {
  const jam = (stor.__jam ?? {}) as Record<string, Record<string, [number, number, 0 | 1]>>;
  const data: DataSegerak['data'] = {};
  for (const [k, v] of Object.entries(stor)) {
    if (!disegerak(k)) continue;
    const tk = jam[k] ?? {};
    const r: [string, number, 0 | 1, string?][] = [];
    const bentuk = Array.isArray(v)
      ? v.length && v.every((x) => x && typeof x === 'object' && 'id' in (x as object))
        ? 'id'
        : 'set'
      : v && typeof v === 'object'
        ? 'obj'
        : 'nilai';
    if (bentuk === 'id') for (const x of v as { id: string }[]) r.push([x.id, tk[x.id]?.[0] ?? 0, 0, JSON.stringify(x)]);
    else if (bentuk === 'set') for (const x of v as unknown[]) { const id = typeof x === 'string' ? x : JSON.stringify(x); r.push([id, tk[id]?.[0] ?? 0, 0, '1']); }
    else if (bentuk === 'obj') for (const [id, x] of Object.entries(v as object)) r.push([id, tk[id]?.[0] ?? 0, 0, JSON.stringify(x)]);
    else r.push(['_', tk._?.[0] ?? 0, 0, JSON.stringify(v)]);
    data[k] = { b: bentuk, r };
  }
  return terimaSegerak({ dari: { id: 'sandaran', nama }, sehingga: 0, terima: 0, penuh: true, data }, { simpanPasangan: false });
}

// ---------- Titik pulih automatik ----------
export interface TitikPulih {
  id: string;
  tarikh: string;
  sebab: string;
  ringkasan: string;
  saiz: number;
  stor: Record<string, unknown>;
}
const HAD_TITIK = 12;

async function jalanTitik<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  const d = await db();
  return new Promise((ok, gagal) => {
    const t = d.transaction(STOR_TITIK, mode);
    const r = fn(t.objectStore(STOR_TITIK));
    t.oncomplete = () => ok(r ? r.result : undefined);
    t.onerror = () => gagal(t.error);
    t.onabort = () => gagal(t.error);
  });
}

export async function senaraiTitik(): Promise<TitikPulih[]> {
  try {
    const semua = ((await jalanTitik('readonly', (s) => s.getAll())) ?? []) as TitikPulih[];
    return semua.sort((a, b) => b.tarikh.localeCompare(a.tarikh));
  } catch {
    return [];
  }
}

const cap = (stor: Record<string, unknown>) => {
  const { __jam: _, ...isi } = stor;
  return JSON.stringify(isi);
};

/** Simpan titik pulih. `jikaBerubah`: langkau jika sama dengan titik terakhir. */
export async function buatTitik(sebab: string, jikaBerubah = false): Promise<TitikPulih | null> {
  try {
    const stor = ambilStor();
    if (!adaDataSendiri(stor)) return null;
    const json = cap(stor);
    const ada = await senaraiTitik();
    if (jikaBerubah && ada[0] && cap(ada[0].stor) === json) return null;
    const t: TitikPulih = {
      id: crypto.randomUUID(),
      tarikh: new Date().toISOString(),
      sebab,
      ringkasan: teksRingkas(ringkas(stor)),
      saiz: json.length,
      stor
    };
    await jalanTitik('readwrite', (s) => {
      s.put(t);
      // Buang yang paling lama melebihi had
      for (const lama of ada.slice(HAD_TITIK - 1)) s.delete(lama.id);
    });
    localStorage.setItem(PREFIX + '__titik-terakhir', t.tarikh);
    maklum();
    return t;
  } catch {
    return null;
  }
}

/** Sekali sehari semasa aplikasi dibuka. */
export async function titikHarian() {
  const t = localStorage.getItem(PREFIX + '__titik-terakhir');
  if (t && Date.now() - Date.parse(t) < 20 * 3600000) return;
  await buatTitik('Automatik harian', true);
}

export async function pulihTitik(id: string) {
  const t = (await senaraiTitik()).find((x) => x.id === id);
  if (!t) throw new Error('Titik pulih tidak dijumpai.');
  await buatTitik('Sebelum pulih');
  await gantiSemua(t.stor);
}

export async function buangTitik(id: string) {
  await jalanTitik('readwrite', (s) => {
    s.delete(id);
  });
  maklum();
}

// ---------- Storan kekal ----------
export async function statusStoran() {
  const kekal = (await navigator.storage?.persisted?.()) ?? false;
  const est = await navigator.storage?.estimate?.();
  return { kekal, guna: est?.usage ?? 0, kuota: est?.quota ?? 0 };
}
export async function mintaKekal() {
  return (await navigator.storage?.persist?.()) ?? false;
}
