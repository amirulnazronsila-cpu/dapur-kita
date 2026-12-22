// Peti Beku Kita: apa yang sudah dimasak dan disimpan, dan bila perlu digunakan.
import type { Resepi } from '../data/types';
import { useStored } from './storage';
import { dariKunci, kunci, tambahHari } from './menu';

export type Tempat = 'beku' | 'peti';

export interface ItemPeti {
  id: string;
  nama: string;
  /** Id resepi, jika dari resepi dalam aplikasi. */
  resepi?: string;
  /** Bilangan bekas / beg (1 bekas ≈ 1 kali makan sekeluarga). */
  bekas: number;
  tempat: Tempat;
  /** Tarikh dimasak / disimpan, 'YYYY-MM-DD'. */
  dibuat: string;
  /** Guna sebelum, 'YYYY-MM-DD'. */
  tamat: string;
  /** Sudah dicairkan dari peti beku — jangan bekukan semula. */
  dicair?: boolean;
}

export const usePeti = () => useStored<ItemPeti[]>('peti-beku', []);

/** Tempoh lalai jika resepi tiada maklumat simpan. */
const LALAI = { peti: 3, beku: 8 };
/** Makanan yang dicairkan dalam peti sejuk: guna dalam 2 hari. */
export const HARI_CAIR = 2;

/** Bilangan hari tahan untuk satu resepi di satu tempat. null = tidak sesuai (cth. sayur hijau dalam peti beku). */
export function tahanHari(r: Resepi | undefined, tempat: Tempat): number | null {
  if (tempat === 'peti') {
    const h = r?.simpan?.peti ?? LALAI.peti;
    return h > 0 ? h : null;
  }
  const m = r?.simpan?.beku ?? LALAI.beku;
  return m > 0 ? m * 7 : null;
}

export const bolehBeku = (r: Resepi | undefined) => tahanHari(r, 'beku') != null;
export const bolehPeti = (r: Resepi | undefined) => tahanHari(r, 'peti') != null;

export const bezaHari = (a: string, b: string) => Math.round((dariKunci(b).getTime() - dariKunci(a).getTime()) / 86400000);

export type Status = { jenis: 'lewat' | 'segera' | 'ok'; lagi: number };

/** Lewat = sudah lepas tarikh. Segera = peti sejuk ≤1 hari, peti beku ≤7 hari. */
export function statusItem(x: ItemPeti, hariIni = kunci(new Date())): Status {
  const lagi = bezaHari(hariIni, x.tamat);
  if (lagi < 0) return { jenis: 'lewat', lagi };
  if (lagi <= (x.tempat === 'peti' ? 1 : 7)) return { jenis: 'segera', lagi };
  return { jenis: 'ok', lagi };
}

export function teksLagi(s: Status, tempat: Tempat) {
  if (s.jenis === 'lewat') return tempat === 'peti' ? 'Sudah lepas tarikh — buang' : 'Lepas tarikh terbaik — semak bau & rupa';
  if (s.lagi === 0) return 'Guna hari ini';
  if (s.lagi === 1) return 'Guna esok';
  if (s.lagi < 14) return `Lagi ${s.lagi} hari`;
  if (s.lagi < 60) return `Lagi ${Math.round(s.lagi / 7)} minggu`;
  return `Lagi ${Math.round(s.lagi / 30)} bulan`;
}

/** Tambah ke stok. Resepi, tempat & tarikh sama → bekas dijumlahkan. */
export function tambahStok(
  senarai: ItemPeti[],
  baru: { nama: string; resepi?: string; bekas: number; tempat: Tempat; dibuat: string; hari: number }
): ItemPeti[] {
  const tamat = kunci(tambahHari(dariKunci(baru.dibuat), baru.hari));
  const ada = senarai.find((x) => x.nama === baru.nama && x.tempat === baru.tempat && x.dibuat === baru.dibuat && !x.dicair);
  if (ada) return senarai.map((x) => (x === ada ? { ...x, bekas: x.bekas + baru.bekas } : x));
  return [
    ...senarai,
    { id: crypto.randomUUID(), nama: baru.nama, resepi: baru.resepi, bekas: baru.bekas, tempat: baru.tempat, dibuat: baru.dibuat, tamat }
  ];
}

/** Ambil satu bekas (makan). Habis → dibuang dari senarai. */
export const ambilSatu = (senarai: ItemPeti[], id: string) =>
  senarai.flatMap((x) => (x.id !== id ? [x] : x.bekas > 1 ? [{ ...x, bekas: x.bekas - 1 }] : []));

/** Pindah satu bekas dari peti beku ke peti sejuk untuk dicairkan (guna dalam 2 hari). */
export function cairkanSatu(senarai: ItemPeti[], id: string, hariIni = kunci(new Date())): ItemPeti[] {
  const x = senarai.find((i) => i.id === id);
  if (!x || x.tempat !== 'beku') return senarai;
  const baki = ambilSatu(senarai, id);
  const tamat = kunci(tambahHari(dariKunci(hariIni), HARI_CAIR));
  const sedia = baki.find((i) => i.dicair && i.nama === x.nama && i.tamat === tamat);
  if (sedia) return baki.map((i) => (i === sedia ? { ...i, bekas: i.bekas + 1 } : i));
  return [...baki, { ...x, id: crypto.randomUUID(), bekas: 1, tempat: 'peti', tamat, dicair: true }];
}

/** Susun ikut tarikh tamat paling dekat. */
export const ikutTamat = (a: ItemPeti, b: ItemPeti) => a.tamat.localeCompare(b.tamat);
