import type { JenisKuih, JenisLauk, Resepi } from './types';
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
import { KOREA_24 } from './resepi/korea24';
import { ARAB_24 } from './resepi/arab24';
import { INDONESIA_24 } from './resepi/indonesia24';
import { RAMADAN } from './resepi/ramadan';
import { CEPAT } from './resepi/cepat';
import { CEPAT_BORONG } from './resepi/cepatBorong';
import { MINUMAN } from './resepi/minuman';
import { EROPAH } from './resepi/eropah';
import { GREEK_TURKI } from './resepi/greekTurki';
import { MEXICO } from './resepi/mexico';
import { VIETNAM } from './resepi/vietnam';
import { INDIA_UTARA } from './resepi/indiaUtara';
import { ANIME } from './resepi/anime';
import { SIHAT } from './resepi/sihat';
import { SOS } from './resepi/sos';
import { AISKRIM } from './resepi/aiskrim';
import { SAMBAL } from './resepi/sambal';
import { LAUT } from './resepi/laut';
import { BORNEO } from './resepi/borneo';
import { BAKERI } from './resepi/bakeri';
import { BISKUT_RAYA } from './resepi/biskutRaya';
import { LAUK_HARIAN } from './resepi/laukHarian';
import { KUIH_23 } from './resepi/kuih23';
import { BAYI_PERTAMA, TEKSTUR_RESEPI } from './resepi/bayiPertama';
import { KOLEKSI_500 } from './resepi/koleksi500';
import { SIMPAN } from './simpan';
import { VERSI_ANAK } from './versiAnak';
import { NEGERI_SUSUNAN } from './kategori';
import { GAMBAR } from './gambar';
import { bacaResepiSendiri } from '../lib/resepiSendiri';

/** Fasa 22: resepi Melayu sedia ada (dari pelbagai kategori) yang masuk cip lauk harian. */
const LAUK_SEDIA: Record<string, JenisLauk> = {
  'ayam-masak-merah': 'ayam', 'ayam-masak-halia': 'ayam', 'ayam-kicap-cepat': 'ayam', 'ayam-kentang-kicap': 'ayam',
  'ayam-masak-terung-asam': 'ayam', 'ayam-percik': 'ayam', 'ayam-pongteh': 'ayam', 'rendang-ayam': 'ayam',
  'ayam-goreng-berempah-af': 'ayam', 'masak-lemak-cili-api': 'ayam', 'ayam-pansuh': 'ayam', 'hati-ayam-kicap': 'ayam',
  'rendang-daging': 'daging', 'daging-masak-kicap': 'daging', 'daging-bakar-air-asam': 'daging', 'serunding-daging': 'daging', 'rendang-tok': 'daging',
  'asam-pedas-ikan': 'ikan', 'ikan-goreng-kunyit': 'ikan', 'ikan-bakar-kunyit': 'ikan', 'ikan-masak-kicap-halia': 'ikan',
  'ikan-kukus-halia': 'ikan', 'sardin-tumis-bawang': 'ikan', 'ikan-tiga-rasa': 'ikan', 'pinasakan-ikan': 'ikan',
  'udang-masak-lemak-nenas': 'udang', 'udang-sambal-petai': 'udang', 'udang-goreng-garam-lada': 'udang',
  'sotong-sambal': 'sotong', 'sotong-masak-hitam': 'sotong', 'sotong-goreng-tepung': 'sotong',
  'ketam-masak-cili': 'ketam-kerang', 'ketam-lada-hitam': 'ketam-kerang', 'lala-masak-halia': 'ketam-kerang', 'kerang-rebus-sos-cili': 'ketam-kerang',
  'sup-ayam': 'sup-gulai', 'sup-tulang': 'sup-gulai', 'sup-daging-lada-hitam': 'sup-gulai', 'sup-ikan-haruan': 'sup-gulai',
  'gulai-kawah': 'sup-gulai', 'gulai-tempoyak-patin': 'sup-gulai', 'sup-sayur-campur': 'sup-gulai',
  'sayur-lemak-labu': 'sayur', 'kangkung-goreng-belacan': 'sayur', 'bayam-masak-air': 'sayur', 'paku-goreng-belacan': 'sayur', 'sawi-tumis-halia': 'sayur',
  'telur-masak-kicap': 'telur', 'telur-dadar-halia': 'telur', 'tauhu-goreng-kicap': 'telur'
};

/** Fasa 23: kuih sedia ada (termasuk dari kategori lain) yang masuk cip Kuih-muih. */
const KUIH_SEDIA: Record<string, JenisKuih> = {
  'seri-muka': 'pulut', 'kuih-lapis': 'kukus', 'onde-onde': 'pulut', 'kuih-ketayap': 'goreng', 'cucur-udang': 'berlauk',
  'bingka-ubi-kayu': 'bakar', 'karipap-kentang': 'berlauk', 'apam-balik': 'bakar',
  'cekodok-pisang': 'goreng', 'tepung-pelita': 'kukus', 'kuih-koci': 'pulut', 'kuih-cincin': 'goreng',
  'popia-goreng': 'berlauk', 'kuih-bahulu': 'bakar', 'pau-ayam': 'berlauk'
};

/** Tiga koleksi: resepi sedia ada dari kategori lain yang turut dipaparkan (kategori asalnya kekal). */
export const KOLEKSI: Record<string, string[]> = {
  telur: [
    'telur-dadar-sayur', 'telur-dadar-halia', 'omurice', 'tamagoyaki', 'chawanmushi', 'gyeran-jjim', 'tortilla-espanola', 'menemen',
    'telur-tomato', 'telur-masak-kicap', 'telur-sambal', 'telur-balado', 'telur-bistik', 'kacang-panjang-goreng-telur', 'sandwich-telur'
  ],
  'puas-hati': [
    'ayam-goreng-korea', 'pizza-rumah', 'mac-and-cheese', 'nachos-guacamole', 'burger-daging', 'kentang-goreng', 'fish-and-chips', 'sotong-goreng-tepung',
    'quesadilla-ayam', 'martabak-manis', 'churros', 'donut-gula', 'cinnamon-roll', 'cheesecake-bakar', 'brownies-coklat', 'milkshake-strawberi'
  ],
  'fine-dining': [
    'lamb-chop', 'risotto-cendawan', 'daging-bourguignon', 'salmon-bakar-lemon', 'paella-ayam-makanan-laut', 'ratatouille', 'panna-cotta-agar', 'tiramisu-tanpa-alkohol'
  ]
};

export const RESEPI: Resepi[] = [
  ...MELAYU,
  ...LAUK_HARIAN,
  ...KUIH_23,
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
  ...KOREA_24,
  ...ARAB,
  ...ARAB_24,
  ...INDONESIA,
  ...INDONESIA_24,
  ...BARAT,
  ...EROPAH,
  ...GREEK_TURKI,
  ...MEXICO,
  ...VIETNAM,
  ...INDIA_UTARA,
  ...ANIME,
  ...KOLEKSI_500,
  ...SIHAT,
  ...SAMBAL,
  ...SOS,
  ...AISKRIM,
  ...MINUMAN
].map((r) => ({
  ...r,
  gambar: r.gambar ?? GAMBAR[r.id],
  jenisLauk: r.jenisLauk ?? LAUK_SEDIA[r.id],
  jenisKuih: r.jenisKuih ?? KUIH_SEDIA[r.id],
  simpan: r.simpan ?? SIMPAN[r.id],
  versiAnak: r.versiAnak ?? VERSI_ANAK[r.id],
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
      : KOLEKSI[k]
        ? // Koleksi: resepi kategori ini dahulu, kemudian pilihan dari kategori lain ikut susunan
          [...RESEPI.filter((r) => r.kategori === k), ...KOLEKSI[k].flatMap((id) => RESEPI.find((r) => r.id === id) ?? [])]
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
