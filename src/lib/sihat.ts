// Fasa 20B: penapis "Rendah kalori" & "Tinggi protein" merentas semua kategori.
import type { KategoriId, Resepi } from '../data/types';
import { kiraResepi } from './zat';

/** Bukan hidangan utama — tidak dimasukkan dalam penapis sihat. */
const BUKAN_HIDANGAN = new Set<KategoriId>(['kuih', 'pencuci-mulut', 'minuman', 'aiskrim', 'sos', 'sambal', 'bakeri', 'bayi-anak', 'sendiri']);

/** Snek, manisan & sampingan (dikira sekeping/sebiji) — bukan satu hidangan. */
const TAG_BUKAN = new Set(['manis', 'snek', 'sampingan', 'pencuci mulut', 'kuih', 'minuman', 'sos']);
const bukanHidangan = (r: Resepi) =>
  BUKAN_HIDANGAN.has(r.kategori) || r.hidangan > 10 || (r.tag ?? []).some((t) => TAG_BUKAN.has(t.toLowerCase()));

export type PenapisSihat = 'rendah-kalori' | 'tinggi-protein';

export const PENAPIS_SIHAT: { id: PenapisSihat; nama: string; keterangan: string }[] = [
  { id: 'rendah-kalori', nama: 'Rendah kalori', keterangan: 'Hidangan 150–450 kcal sehidang dengan sekurang-kurangnya 10 g protein — dari semua kategori, paling ringan dahulu' },
  { id: 'tinggi-protein', nama: 'Tinggi protein', keterangan: 'Sekurang-kurangnya 25 g protein & 700 kcal ke bawah sehidang — paling banyak protein bagi setiap kalori dahulu' }
];

export interface HasilSihat {
  r: Resepi;
  kcal: number;
  protein: number;
}

/** Resepi yang sesuai dengan penapis, siap disusun. Hanya resepi yang ≥85% bahannya dapat dikira. */
export function tapisSihat(semua: Resepi[], p: PenapisSihat): HasilSihat[] {
  const hasil: HasilSihat[] = [];
  for (const r of semua) {
    if (bukanHidangan(r) || r.draf || r.minuman || r.sos) continue;
    const k = kiraResepi(r);
    if (k.liputan < 0.85) continue;
    const { kcal, protein } = k.sehidang;
    // Rendah kalori: mesti juga ada protein (≥ 10 g) supaya betul-betul sepinggan makan, bukan sekadar sayur sampingan.
    if (p === 'rendah-kalori' ? kcal >= 150 && kcal <= 450 && protein >= 10 : protein >= 25 && kcal <= 700) hasil.push({ r, kcal, protein });
  }
  return hasil.sort((a, b) => (p === 'rendah-kalori' ? a.kcal - b.kcal : b.protein / b.kcal - a.protein / a.kcal));
}

export const notaSihat = (h: HasilSihat) => `${Math.round(h.kcal)} kcal · ${Math.round(h.protein)} g protein sehidang`;
