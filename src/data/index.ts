import type { Resepi } from './types';
import { MELAYU } from './resepi/melayu';
import { BERPANTANG } from './resepi/berpantang';
import { BAYI_ANAK } from './resepi/bayiAnak';
import { BAYI } from './resepi/bayi';
import { ANAK } from './resepi/anak';
import { KUIH } from './resepi/kuih';
import { PENCUCI_MULUT } from './resepi/pencuciMulut';
import { MAMAK } from './resepi/mamak';
import { CINA } from './resepi/cina';
import { NEGERI } from './resepi/negeri';
import { THAI } from './resepi/thai';
import { BARAT } from './resepi/barat';
import { JEPUN } from './resepi/jepun';
import { KOREA } from './resepi/korea';
import { ARAB } from './resepi/arab';
import { INDONESIA } from './resepi/indonesia';
import { RAMADAN } from './resepi/ramadan';
import { CEPAT } from './resepi/cepat';
import { CEPAT_BORONG } from './resepi/cepatBorong';
import { MINUMAN } from './resepi/minuman';
import { EROPAH } from './resepi/eropah';
import { GREEK_TURKI } from './resepi/greekTurki';
import { MEXICO } from './resepi/mexico';
import { ANIME } from './resepi/anime';
import { SIHAT } from './resepi/sihat';
import { SOS } from './resepi/sos';
import { AISKRIM } from './resepi/aiskrim';
import { SAMBAL } from './resepi/sambal';
import { LAUT } from './resepi/laut';
import { BORNEO } from './resepi/borneo';
import { BAKERI } from './resepi/bakeri';
import { BISKUT_RAYA } from './resepi/biskutRaya';
import { BAYI_PERTAMA, TEKSTUR_RESEPI } from './resepi/bayiPertama';
import { SIMPAN } from './simpan';
import { NEGERI_SUSUNAN } from './kategori';
import { GAMBAR } from './gambar';
import { bacaResepiSendiri } from '../lib/resepiSendiri';

export const RESEPI: Resepi[] = [
  ...MELAYU,
  ...CEPAT,
  ...CEPAT_BORONG,
  ...RAMADAN,
  ...BISKUT_RAYA,
  ...BERPANTANG,
  // Bayi & anak disusun ikut umur minimum
  ...[...BAYI_ANAK, ...BAYI, ...BAYI_PERTAMA, ...ANAK].sort((a, b) => (a.umurMin ?? 0) - (b.umurMin ?? 0)),
  ...BAKERI,
  ...KUIH,
  ...PENCUCI_MULUT,
  ...MAMAK,
  ...CINA,
  ...LAUT,
  ...[...NEGERI, ...BORNEO].sort((a, b) => NEGERI_SUSUNAN.indexOf(a.negeri ?? '') - NEGERI_SUSUNAN.indexOf(b.negeri ?? '')),
  ...THAI,
  ...JEPUN,
  ...KOREA,
  ...ARAB,
  ...INDONESIA,
  ...BARAT,
  ...EROPAH,
  ...GREEK_TURKI,
  ...MEXICO,
  ...ANIME,
  ...SIHAT,
  ...SAMBAL,
  ...SOS,
  ...AISKRIM,
  ...MINUMAN
].map((r) => ({
  ...r,
  gambar: r.gambar ?? GAMBAR[r.id],
  simpan: r.simpan ?? SIMPAN[r.id],
  tekstur: r.tekstur ?? TEKSTUR_RESEPI[r.id]?.tekstur,
  kenalkan: r.kenalkan ?? TEKSTUR_RESEPI[r.id]?.kenalkan
}));

/** Resepi terbina + resepi kita sendiri (dari telefon ini). */
export const semuaResepi = (): Resepi[] => [...bacaResepiSendiri(), ...RESEPI];
export const resepiById = (id: string) => RESEPI.find((r) => r.id === id) ?? bacaResepiSendiri().find((r) => r.id === id);
export const resepiByKategori = (k: string) =>
  k === 'sendiri'
    ? bacaResepiSendiri()
    : k === 'minuman'
      ? // Minuman: termasuk minuman dari kategori lain (teh tarik, sirap bandung, air halia kurma…)
        RESEPI.filter((r) => r.kategori === 'minuman' || !!r.minuman)
      : RESEPI.filter((r) => r.kategori === k);

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Cari ikut nama resepi, ringkasan, tag atau nama bahan. */
export function cariResepi(q: string): Resepi[] {
  const kata = norm(q).split(/\s+/).filter(Boolean);
  if (!kata.length) return [];
  return semuaResepi().filter((r) => {
    const teks = norm(
      [r.nama, r.ringkasan, r.negeri ?? '', r.dariSiapa ?? '', ...(r.tag ?? []), ...r.bahan.flatMap((k) => k.bahan.map((b) => b.nama))].join(' ')
    );
    return kata.every((k) => teks.includes(k));
  });
}
