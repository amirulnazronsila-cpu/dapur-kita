import type { Resepi } from './types';
import { MELAYU } from './resepi/melayu';
import { BERPANTANG } from './resepi/berpantang';
import { BAYI_ANAK } from './resepi/bayiAnak';
import { GAMBAR } from './gambar';

export const RESEPI: Resepi[] = [...MELAYU, ...BERPANTANG, ...BAYI_ANAK].map((r) => ({
  ...r,
  gambar: r.gambar ?? GAMBAR[r.id]
}));

export const resepiById = (id: string) => RESEPI.find((r) => r.id === id);
export const resepiByKategori = (k: string) => RESEPI.filter((r) => r.kategori === k);

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Cari ikut nama resepi, ringkasan, tag atau nama bahan. */
export function cariResepi(q: string): Resepi[] {
  const kata = norm(q).split(/\s+/).filter(Boolean);
  if (!kata.length) return [];
  return RESEPI.filter((r) => {
    const teks = norm(
      [r.nama, r.ringkasan, ...(r.tag ?? []), ...r.bahan.flatMap((k) => k.bahan.map((b) => b.nama))].join(' ')
    );
    return kata.every((k) => teks.includes(k));
  });
}
