// Fasa 17: Anggaran khasiat (zat) & kos (RM) setiap resepi.
// Setiap bahan dalam resepi dipadankan kepada bahan asas (lib/dapur.ts), kemudian
// sukatan (cawan, sudu, biji…) ditukar kepada gram. Nilai khasiat ialah purata per 100 g
// bahagian boleh dimakan (rujukan: USDA FoodData Central & Jadual Komposisi Makanan Malaysia),
// dan harga ialah anggaran runcit Semenanjung 2026 (rujukan: data KPDN PriceCatcher).
// Semuanya ANGGARAN — cukup untuk banding resepi, bukan untuk diet perubatan.
import type { Bahan, Resepi } from '../data/types';
import { bahanDapur, bahanOpsyen, pecahNama } from './dapur';
import { bacaStor, useStored } from './storage';

/** Kumpulan Pinggan Sihat Malaysia (suku-suku separuh) + yang lain. */
export type Pinggan = 'karbo' | 'protein' | 'sayur' | 'buah' | 'susu' | 'lemak' | 'gula' | 'perasa';

/** [kcal, protein g, karbohidrat g, lemak g, serat g, gula g, natrium mg] per 100 g boleh dimakan. */
type Z = [number, number, number, number, number, number, number];

type UnitKunci =
  | 'cawan' | 'sb' | 'st' | 'biji' | 'ulas' | 'batang' | 'helai' | 'keping' | 'ekor' | 'tangkai'
  | 'kuntum' | 'ketul' | 'potong' | 'ikat' | 'genggam' | 'inci' | 'cm' | 'secubit' | 'tin' | 'kiub'
  | 'set' | 'kotak' | 'bungkus' | 'paket';

interface Spek {
  z: Z;
  p: Pinggan;
  /** Harga RM bagi unit belian `beli` (lalai: 1 kg). */
  rm: number;
  /** Unit belian untuk paparan & suntingan harga: [label, gram]. */
  beli?: [string, number];
  /** Ketumpatan g/ml (lalai 1) — untuk ml, liter, cawan & sudu. */
  d?: number;
  /** Berat (gram seperti dibeli) bagi satu unit. */
  u?: Partial<Record<UnitKunci, number>>;
  /** Bahagian boleh dimakan (tulang, kulit, kulit udang, rempah yang dibuang). */
  bdm?: number;
}

// Berat lalai satu unit (gram) jika bahan tiada nilai sendiri.
const UNIT_LALAI: Partial<Record<UnitKunci, number>> = {
  biji: 50, ulas: 5, batang: 30, helai: 2, keping: 30, ekor: 300, tangkai: 3, kuntum: 2, ketul: 100,
  potong: 100, ikat: 200, genggam: 40, inci: 8, cm: 3, secubit: 0.4, tin: 400, kiub: 10, set: 5,
  kotak: 300, bungkus: 500, paket: 200
};

/** Harga sekilogram (unit belian lalai). */
const kg = (rm: number) => rm;

export const SPEK: Record<string, Spek> = {
  // ---------- Ayam, daging & ikan ----------
  ayam: { z: [200, 19, 0, 13.5, 0, 0, 75], p: 'protein', rm: kg(9.5), bdm: 0.72, u: { ekor: 1500, ketul: 120, keping: 150, cawan: 140 } },
  daging: { z: [180, 20, 0, 11, 0, 0, 60], p: 'protein', rm: kg(35), u: { bungkus: 500, keping: 100, cawan: 150 } },
  kambing: { z: [230, 17, 0, 18, 0, 0, 60], p: 'protein', rm: kg(40), bdm: 0.8, u: { keping: 120 } },
  ikan: { z: [115, 19, 0, 4.5, 0, 0, 70], p: 'protein', rm: kg(18), bdm: 0.8, u: { ekor: 300, potong: 100, keping: 100 } },
  udang: { z: [85, 20, 0, 0.5, 0, 0, 120], p: 'protein', rm: kg(35), bdm: 0.7, u: { ekor: 20, cawan: 150 } },
  sotong: { z: [92, 15.6, 3.1, 1.4, 0, 0, 44], p: 'protein', rm: kg(36), bdm: 0.85, u: { ekor: 120 } },
  kerang: { z: [74, 12.8, 2.6, 1, 0, 0, 56], p: 'protein', rm: kg(12), bdm: 0.35, u: { cawan: 200 } },
  telur: { z: [143, 12.6, 0.7, 9.5, 0, 0.4, 142], p: 'protein', rm: 14.1, beli: ['papan 30 biji', 1800], bdm: 0.88, u: { biji: 60, keping: 60 } },
  tauhu: { z: [120, 12.5, 2.5, 7, 1, 0.6, 10], p: 'protein', rm: 1.3, beli: ['keping', 120], u: { keping: 120, kotak: 300, cawan: 200 } },
  tempe: { z: [192, 20, 7.6, 10.8, 1.4, 0, 9], p: 'protein', rm: 2.5, beli: ['keping 200 g', 200], u: { keping: 100 } },

  // ---------- Sayur ----------
  kentang: { z: [77, 2, 17.5, 0.1, 2.2, 0.8, 6], p: 'karbo', rm: kg(4.5), bdm: 0.85, u: { biji: 170, cawan: 150 } },
  'lobak-merah': { z: [41, 0.9, 9.6, 0.2, 2.8, 4.7, 69], p: 'sayur', rm: kg(3.7), bdm: 0.9, u: { batang: 100, biji: 100, cawan: 130, sb: 8 } },
  tomato: { z: [18, 0.9, 3.9, 0.2, 1.2, 2.6, 5], p: 'sayur', rm: kg(8), u: { biji: 120, cawan: 180 } },
  zukini: { z: [17, 1.2, 3.1, 0.3, 1, 2.5, 8], p: 'sayur', rm: kg(12), bdm: 0.95, u: { biji: 200, cawan: 125 } },
  timun: { z: [15, 0.7, 3.6, 0.1, 0.5, 1.7, 2], p: 'sayur', rm: kg(3.7), bdm: 0.9, u: { biji: 300, batang: 250, cawan: 130 } },
  kobis: { z: [25, 1.3, 5.8, 0.1, 2.5, 3.2, 18], p: 'sayur', rm: kg(5), bdm: 0.9, u: { biji: 900, genggam: 50, cawan: 70 } },
  sawi: { z: [13, 1.5, 2.2, 0.2, 1, 1.2, 65], p: 'sayur', rm: kg(5.5), bdm: 0.85, u: { ikat: 250, genggam: 50, cawan: 70 } },
  bayam: { z: [23, 2.9, 3.6, 0.4, 2.2, 0.4, 79], p: 'sayur', rm: kg(5), bdm: 0.7, u: { ikat: 250, genggam: 40, cawan: 30 } },
  kangkung: { z: [19, 2.6, 3.1, 0.2, 2.1, 0, 113], p: 'sayur', rm: kg(5), bdm: 0.7, u: { ikat: 250, genggam: 50, cawan: 40 } },
  kailan: { z: [26, 1.9, 4.4, 0.4, 2.6, 1, 20], p: 'sayur', rm: kg(8), bdm: 0.85, u: { ikat: 250, batang: 40 } },
  brokoli: { z: [34, 2.8, 6.6, 0.4, 2.6, 1.7, 33], p: 'sayur', rm: kg(14), bdm: 0.8, u: { kuntum: 15, biji: 350, cawan: 90 } },
  taugeh: { z: [30, 3, 6, 0.2, 1.8, 4.1, 6], p: 'sayur', rm: kg(4), u: { cawan: 100, genggam: 50 } },
  cendawan: { z: [22, 3.1, 3.3, 0.3, 1, 2, 5], p: 'sayur', rm: kg(18), u: { biji: 15, cawan: 70, paket: 200 } },
  'kacang-panjang': { z: [47, 2.8, 8.4, 0.4, 3.6, 1.5, 4], p: 'sayur', rm: kg(7), u: { batang: 12, ikat: 250, cawan: 100 } },
  buncis: { z: [31, 1.8, 7, 0.2, 2.7, 3.3, 6], p: 'sayur', rm: kg(9), u: { batang: 6, biji: 6, genggam: 60, cawan: 100 } },
  bendi: { z: [33, 1.9, 7.5, 0.2, 3.2, 1.5, 7], p: 'sayur', rm: kg(8), u: { batang: 12, biji: 12 } },
  terung: { z: [25, 1, 5.9, 0.2, 3, 3.5, 2], p: 'sayur', rm: kg(6), u: { biji: 250, batang: 250 } },
  labu: { z: [26, 1, 6.5, 0.1, 0.5, 2.8, 1], p: 'sayur', rm: kg(4), bdm: 0.8, u: { cawan: 120 } },
  jagung: { z: [86, 3.3, 19, 1.4, 2, 6.3, 15], p: 'karbo', rm: 2, beli: ['batang', 250], u: { batang: 250, cawan: 150, tin: 400 }, bdm: 0.6 },
  'lada-benggala': { z: [26, 1, 6, 0.3, 2.1, 4.2, 4], p: 'sayur', rm: kg(18), bdm: 0.85, u: { biji: 160, cawan: 150 } },
  'lobak-putih': { z: [18, 0.6, 4.1, 0.1, 1.6, 2.5, 21], p: 'sayur', rm: kg(4), bdm: 0.9, u: { batang: 500, biji: 500, cawan: 120 } },
  sengkuang: { z: [38, 0.7, 8.8, 0.1, 4.9, 1.8, 4], p: 'sayur', rm: kg(4), bdm: 0.85, u: { biji: 400, cawan: 130 } },
  keledek: { z: [86, 1.6, 20, 0.1, 3, 4.2, 55], p: 'karbo', rm: kg(5), bdm: 0.85, u: { biji: 200, cawan: 135 } },
  'ubi-kayu': { z: [160, 1.4, 38, 0.3, 1.8, 1.7, 14], p: 'karbo', rm: kg(3), bdm: 0.8, u: { batang: 400, cawan: 200 } },
  salad: { z: [15, 1.4, 2.9, 0.2, 1.3, 0.8, 28], p: 'sayur', rm: kg(10), u: { helai: 10, biji: 300, cawan: 50 } },
  'cili-merah': { z: [40, 1.9, 8.8, 0.4, 1.5, 5.3, 9], p: 'sayur', rm: kg(15), u: { biji: 12, batang: 12, cawan: 100 } },
  'cili-hijau': { z: [40, 2, 9.5, 0.2, 1.5, 5.1, 7], p: 'sayur', rm: kg(12), u: { biji: 12, batang: 12 } },
  'cili-padi': { z: [40, 1.9, 8.8, 0.4, 1.5, 5.3, 9], p: 'sayur', rm: kg(22), u: { biji: 2, cawan: 100 } },
  halia: { z: [80, 1.8, 18, 0.8, 2, 1.7, 13], p: 'perasa', rm: kg(9), u: { inci: 8, cm: 3, sb: 6, st: 2 } },
  lengkuas: { z: [70, 1.2, 15, 1, 2, 0, 5], p: 'perasa', rm: kg(8), u: { inci: 10, cm: 4, sb: 6 } },
  serai: { z: [99, 1.8, 25, 0.5, 0, 0, 6], p: 'perasa', rm: kg(6), bdm: 0.25, u: { batang: 25 } },
  'kunyit-hidup': { z: [80, 1.8, 17, 1, 3, 3, 10], p: 'perasa', rm: kg(10), u: { inci: 8, cm: 3, secubit: 1 } },

  // ---------- Daun & herba ----------
  'daun-bawang': { z: [32, 1.8, 7.3, 0.2, 2.6, 2.3, 16], p: 'sayur', rm: kg(12), u: { batang: 15, tangkai: 15, genggam: 30, sb: 6 } },
  'daun-sup': { z: [20, 1.5, 3.5, 0.3, 1.8, 0.5, 70], p: 'sayur', rm: kg(15), u: { batang: 10, tangkai: 8, sb: 4, st: 1.5, cawan: 50 } },
  'daun-ketumbar': { z: [23, 2.1, 3.7, 0.5, 2.8, 0.9, 46], p: 'sayur', rm: kg(15), u: { tangkai: 5, sb: 4, cawan: 20 } },
  'daun-pandan': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(10), bdm: 0, u: { helai: 4, cawan: 30 } },
  'daun-kari': { z: [100, 6, 18, 1, 6, 0, 0], p: 'perasa', rm: kg(20), bdm: 0.3, u: { tangkai: 2, helai: 0.2 } },
  'daun-limau': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(30), bdm: 0, u: { helai: 0.5 } },
  'daun-kunyit': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(10), bdm: 0, u: { helai: 15 } },
  'daun-kesum': { z: [30, 2, 5, 0.5, 2, 0, 10], p: 'sayur', rm: kg(15), u: { tangkai: 3, helai: 0.3, genggam: 20, ikat: 60 } },
  'bunga-kantan': { z: [30, 1, 6, 0.5, 2, 0, 5], p: 'sayur', rm: 1.5, beli: ['kuntum', 30], u: { kuntum: 30 } },
  'daun-pudina': { z: [44, 3.3, 8.4, 0.7, 6.8, 0, 30], p: 'sayur', rm: kg(20), u: { genggam: 15, ikat: 50, tangkai: 3 } },
  'daun-selasih': { z: [23, 3.2, 2.7, 0.6, 1.6, 0.3, 4], p: 'sayur', rm: kg(15), u: { genggam: 15, ikat: 50 } },
  'daun-pisang': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(5), bdm: 0, u: { helai: 50, keping: 10 } },

  // ---------- Buah ----------
  limau: { z: [25, 0.4, 8.4, 0.1, 0.4, 1.7, 1], p: 'buah', rm: kg(8), bdm: 0.45, u: { biji: 30 } },
  pisang: { z: [89, 1.1, 22.8, 0.3, 2.6, 12.2, 1], p: 'buah', rm: kg(5), bdm: 0.65, u: { biji: 120 } },
  nanas: { z: [50, 0.5, 13, 0.1, 1.4, 9.9, 1], p: 'buah', rm: 3.5, beli: ['biji', 1400], bdm: 0.55, u: { biji: 1400, cawan: 165 } },
  epal: { z: [52, 0.3, 13.8, 0.2, 2.4, 10.4, 1], p: 'buah', rm: kg(8), bdm: 0.9, u: { biji: 180 } },
  mangga: { z: [60, 0.8, 15, 0.4, 1.6, 13.7, 1], p: 'buah', rm: kg(8), bdm: 0.7, u: { biji: 350, cawan: 165 } },
  avokado: { z: [160, 2, 8.5, 14.7, 6.7, 0.7, 7], p: 'buah', rm: kg(20), bdm: 0.7, u: { biji: 200 } },
  betik: { z: [43, 0.5, 10.8, 0.3, 1.7, 7.8, 8], p: 'buah', rm: kg(4), bdm: 0.75, u: { biji: 1200, cawan: 145 } },

  // ---------- Peti sejuk & beku ----------
  santan: { z: [230, 2.3, 5.5, 23.8, 2.2, 3.3, 15], p: 'lemak', rm: 4.5, beli: ['kotak 200 ml', 200], d: 1.0 },
  kelapa: { z: [354, 3.3, 15, 33, 9, 6.2, 20], p: 'lemak', rm: kg(8), u: { cawan: 80, biji: 400 } },
  susu: { z: [61, 3.2, 4.8, 3.3, 0, 5, 43], p: 'susu', rm: 8.5, beli: ['kotak 1 liter', 1030], d: 1.03 },
  mentega: { z: [717, 0.9, 0.1, 81, 0, 0.1, 580], p: 'lemak', rm: 12, beli: ['blok 250 g', 250], u: { sb: 14, st: 5, cawan: 227 } },
  keju: { z: [350, 22, 2, 28, 0, 1, 650], p: 'susu', rm: kg(50), u: { keping: 20, cawan: 110, sb: 7 } },
  // Fasa 24A
  'kacang-fava': { z: [100, 7.5, 16, 0.5, 5.5, 1.5, 260], p: 'protein', rm: 9, beli: ['tin 400 g', 400], u: { tin: 400, cawan: 170 } },
  bulgur: { z: [342, 12.3, 76, 1.3, 12.5, 0.4, 17], p: 'karbo', rm: 12, beli: ['paket 500 g', 500], u: { cawan: 150, sb: 10 } },
  keluak: { z: [270, 10, 13, 24, 2, 0, 5], p: 'perasa', rm: kg(40), bdm: 0.4, u: { biji: 15 } },
  // Fasa 24B
  paneer: { z: [300, 18, 4, 24, 0, 3, 25], p: 'susu', rm: kg(45), u: { cawan: 130, kiub: 8 } },
  yogurt: { z: [61, 3.5, 4.7, 3.3, 0, 4.7, 46], p: 'susu', rm: kg(12), d: 1.03 },
  kimchi: { z: [15, 1.1, 2.4, 0.5, 1.6, 1.1, 500], p: 'sayur', rm: kg(30), u: { cawan: 150 } },
  krim: { z: [340, 2, 3, 36, 0, 3, 30], p: 'lemak', rm: kg(25), d: 1.0 },
  sosej: { z: [250, 12, 10, 18, 0.5, 2, 800], p: 'protein', rm: kg(18), u: { batang: 40, biji: 20, cawan: 140 } },
  'sayur-beku': { z: [65, 3.5, 12, 0.5, 4, 3, 50], p: 'sayur', rm: kg(12), u: { cawan: 140 } },
  'kulit-pastri': { z: [290, 8, 60, 1.5, 2, 1, 500], p: 'karbo', rm: kg(10), u: { helai: 15, keping: 15, biji: 15 } },

  // ---------- Beras, mi & tepung ----------
  beras: { z: [360, 6.6, 80, 0.6, 1.3, 0.1, 1], p: 'karbo', rm: 27, beli: ['beg 10 kg', 10000], u: { cawan: 200 } },
  pulut: { z: [370, 6.8, 81, 0.6, 2.8, 0, 7], p: 'karbo', rm: kg(6), u: { cawan: 200 } },
  mi: { z: [170, 5, 32, 2, 1.2, 0.5, 250], p: 'karbo', rm: kg(4), u: { keping: 70, cawan: 120 } },
  bihun: { z: [360, 6, 82, 0.6, 1.6, 0, 20], p: 'karbo', rm: 3.2, beli: ['paket 400 g', 400], u: { cawan: 60 } },
  'kuey-teow': { z: [150, 2, 33, 1, 0.5, 0, 10], p: 'karbo', rm: kg(4), u: { cawan: 150 } },
  pasta: { z: [371, 13, 75, 1.5, 3.2, 2.7, 6], p: 'karbo', rm: 5, beli: ['paket 500 g', 500], u: { cawan: 100 } },
  roti: { z: [266, 8.9, 49, 3.3, 2.7, 5, 490], p: 'karbo', rm: 4.5, beli: ['buku 600 g', 600], u: { keping: 30, batang: 250, biji: 60, cawan: 30 } },
  oat: { z: [389, 16.9, 66, 6.9, 10.6, 1, 2], p: 'karbo', rm: 10, beli: ['tin 800 g', 800], u: { cawan: 90, sb: 6 } },
  'tepung-gandum': { z: [364, 10.3, 76, 1, 2.7, 0.3, 2], p: 'karbo', rm: kg(3.2), u: { cawan: 125, sb: 8, st: 3 } },
  'tepung-jagung': { z: [381, 0.3, 91, 0.1, 0.9, 0, 9], p: 'karbo', rm: kg(8), u: { cawan: 128, sb: 8, st: 3 } },
  'tepung-beras': { z: [366, 6, 80, 1.4, 2.4, 0.1, 0], p: 'karbo', rm: 2, beli: ['paket 500 g', 500], u: { cawan: 158, sb: 10, st: 3 } },
  'tepung-pulut': { z: [370, 6.7, 80, 1.4, 2, 0, 5], p: 'karbo', rm: 3, beli: ['paket 500 g', 500], u: { cawan: 150, sb: 10 } },
  'tepung-roti': { z: [395, 13, 72, 5, 4.5, 6, 730], p: 'karbo', rm: kg(12), u: { cawan: 90, sb: 7 } },
  penaik: { z: [53, 0, 28, 0, 0.2, 0, 10600], p: 'perasa', rm: kg(30), u: { st: 4.5, sb: 13 } },

  // ---------- Bawang & rempah ----------
  'bawang-merah': { z: [72, 2.5, 16.8, 0.1, 3.2, 7.9, 12], p: 'sayur', rm: kg(6.7), bdm: 0.9, u: { ulas: 10, biji: 12, sb: 9, cawan: 150 } },
  'bawang-putih': { z: [149, 6.4, 33, 0.5, 2.1, 1, 17], p: 'perasa', rm: kg(9.1), bdm: 0.9, u: { ulas: 4, biji: 4, keping: 4, st: 3, sb: 9 } },
  'bawang-besar': { z: [40, 1.1, 9.3, 0.1, 1.7, 4.2, 4], p: 'sayur', rm: kg(4.1), bdm: 0.9, u: { biji: 150, sb: 10, cawan: 160 } },
  'cili-kering': { z: [324, 12, 70, 6, 28, 41, 90], p: 'perasa', rm: kg(30), bdm: 0.85, u: { tangkai: 1, biji: 1, batang: 1, sb: 6, st: 2 } },
  'lada-hitam': { z: [251, 10, 64, 3.3, 25, 0.6, 20], p: 'perasa', rm: kg(80), u: { st: 2.3, sb: 7, secubit: 0.3 } },
  'lada-putih': { z: [296, 10, 69, 2, 26, 0, 5], p: 'perasa', rm: kg(80), u: { st: 2.4, sb: 7, secubit: 0.3 } },
  'serbuk-kunyit': { z: [312, 9.7, 67, 3.3, 22, 3.2, 27], p: 'perasa', rm: kg(30), u: { st: 3, sb: 9 } },
  'serbuk-cili': { z: [300, 12, 55, 13, 30, 10, 70], p: 'perasa', rm: kg(30), u: { st: 2.5, sb: 7.5 } },
  'serbuk-kari': { z: [325, 14, 58, 14, 33, 2.8, 52], p: 'perasa', rm: kg(30), u: { st: 2.2, sb: 6.5, cawan: 100 } },
  'rempah-ratus': { z: [250, 5, 75, 4, 40, 2, 20], p: 'perasa', rm: kg(60), bdm: 0.3, u: { batang: 2, kuntum: 0.5, biji: 0.2, st: 2, sb: 6, set: 5 } },
  'ketumbar-jintan': { z: [298, 12, 55, 18, 42, 0, 35], p: 'perasa', rm: kg(20), u: { st: 2, sb: 6, genggam: 20 } },
  'herba-kering': { z: [265, 9, 69, 4, 42, 4, 25], p: 'perasa', rm: kg(100), u: { st: 1, sb: 3, helai: 0.2, tangkai: 1, genggam: 10 } },

  // ---------- Sos & perasa ----------
  garam: { z: [0, 0, 0, 0, 0, 0, 38758], p: 'perasa', rm: kg(1.2), u: { st: 6, sb: 18, secubit: 0.4 } },
  gula: { z: [387, 0, 100, 0, 0, 100, 1], p: 'gula', rm: kg(2.85), u: { cawan: 200, sb: 12.5, st: 4.2 } },
  'gula-melaka': { z: [375, 0.5, 94, 0.1, 0, 90, 30], p: 'gula', rm: kg(10), u: { cawan: 200, sb: 15, st: 5, keping: 30, ketul: 30 } },
  minyak: { z: [884, 0, 0, 100, 0, 0, 0], p: 'lemak', rm: 30.9, beli: ['botol 5 kg', 5000], d: 0.92 },
  'minyak-bijan': { z: [884, 0, 0, 100, 0, 0, 0], p: 'lemak', rm: 12, beli: ['botol 320 ml', 295], d: 0.92 },
  'minyak-zaitun': { z: [884, 0, 0, 100, 0, 0, 2], p: 'lemak', rm: 25, beli: ['botol 500 ml', 460], d: 0.92 },
  'minyak-sapi': { z: [876, 0.3, 0, 99.5, 0, 0, 2], p: 'lemak', rm: 22, beli: ['tin 400 g', 400], d: 0.9 },
  'kicap-manis': { z: [280, 2.5, 66, 0, 0, 55, 3800], p: 'perasa', rm: 4.5, beli: ['botol 345 ml', 430], d: 1.25 },
  kicap: { z: [53, 8, 5, 0.1, 0.8, 0.4, 5500], p: 'perasa', rm: 4, beli: ['botol 340 ml', 390], d: 1.15 },
  'kicap-jepun': { z: [60, 10, 5.6, 0.1, 0.8, 0.4, 5600], p: 'perasa', rm: 9, beli: ['botol 250 ml', 290], d: 1.15 },
  'sos-tiram': { z: [51, 1.4, 11, 0.3, 0.3, 7, 2733], p: 'perasa', rm: 6.5, beli: ['botol 510 g', 510], d: 1.2 },
  'sos-tomato': { z: [112, 1.2, 26, 0.1, 0.3, 22, 900], p: 'perasa', rm: 5, beli: ['botol 500 g', 500], d: 1.15 },
  'sos-cili': { z: [120, 1, 27, 0.5, 1.5, 20, 1400], p: 'perasa', rm: 5, beli: ['botol 500 g', 500], d: 1.15 },
  'sos-ikan': { z: [35, 5, 3.6, 0, 0, 3.6, 7850], p: 'perasa', rm: 5, beli: ['botol 300 ml', 360], d: 1.2 },
  // Stok dikira sebagai air rebusan siap (1 kiub = kira-kira 500 ml stok).
  stok: { z: [6, 0.6, 0.4, 0.2, 0, 0.2, 350], p: 'perasa', rm: 0.8, beli: ['kiub (≈500 ml stok)', 500], u: { kiub: 500, cawan: 250 } },
  cuka: { z: [18, 0, 0.04, 0, 0, 0, 2], p: 'perasa', rm: 4, beli: ['botol 1 liter', 1000] },
  madu: { z: [304, 0.3, 82, 0, 0.2, 82, 4], p: 'gula', rm: 25, beli: ['botol 500 g', 500], d: 1.42 },
  mayonis: { z: [680, 1, 0.6, 75, 0, 0.6, 635], p: 'lemak', rm: 9, beli: ['botol 470 ml', 440], u: { sb: 14, st: 5, cawan: 220 } },
  gochujang: { z: [220, 4, 48, 1.5, 2, 25, 2500], p: 'perasa', rm: 18, beli: ['bekas 500 g', 500], u: { sb: 20, st: 7 } },
  tahini: { z: [595, 17, 21, 54, 9.3, 0.5, 115], p: 'lemak', rm: 20, beli: ['balang 400 g', 400], u: { sb: 15, st: 5, cawan: 240 } },
  perisa: { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: 4, beli: ['botol 30 ml', 30], u: { st: 4, sb: 12 } },

  // ---------- Tin, kering & lain-lain ----------
  'asam-jawa': { z: [239, 2.8, 62.5, 0.6, 5.1, 57, 28], p: 'perasa', rm: kg(8), bdm: 0.4, u: { sb: 15, st: 5, cawan: 30, genggam: 30 } },
  'asam-keping': { z: [300, 2, 70, 1, 20, 10, 10], p: 'perasa', rm: kg(20), bdm: 0.2, u: { keping: 3 } },
  belacan: { z: [230, 30, 16, 2, 0, 0, 10000], p: 'perasa', rm: kg(25), u: { st: 5, sb: 15, keping: 10, cm: 5 } },
  'ikan-bilis': { z: [290, 58, 1, 5, 0, 0, 3000], p: 'protein', rm: kg(35), u: { cawan: 60, genggam: 30, sb: 6 } },
  'udang-kering': { z: [250, 50, 3, 3, 0, 0, 3500], p: 'protein', rm: kg(60), u: { sb: 8, st: 3, cawan: 100 } },
  'ikan-masin': { z: [270, 50, 0, 7, 0, 0, 9000], p: 'protein', rm: kg(40), u: { keping: 20 } },
  kerisik: { z: [600, 6, 20, 57, 16, 6, 25], p: 'lemak', rm: kg(30), u: { sb: 15, st: 5, cawan: 200 } },
  sardin: { z: [180, 16, 4, 11, 0, 2, 400], p: 'protein', rm: 3.5, beli: ['tin 155 g', 155], u: { tin: 155 } },
  'tomato-tin': { z: [32, 1.6, 7.3, 0.3, 1.9, 4.4, 180], p: 'sayur', rm: 5, beli: ['tin 400 g', 400], u: { tin: 400, sb: 16 } },
  'susu-tin': { z: [134, 6.8, 10, 7.6, 0, 10, 106], p: 'susu', rm: 3.8, beli: ['tin 390 g', 390], d: 1.05, u: { tin: 390 } },
  'kacang-tanah': { z: [585, 24, 21, 50, 8, 4, 6], p: 'lemak', rm: kg(12), u: { cawan: 146, sb: 9, genggam: 30, biji: 1.5 } },
  'kacang-hijau': { z: [347, 24, 63, 1.2, 16, 6.6, 15], p: 'protein', rm: kg(8), u: { cawan: 200, sb: 12 } },
  'kacang-dal': { z: [352, 24.6, 63, 1.1, 10.7, 2, 6], p: 'protein', rm: kg(9), u: { cawan: 190, sb: 12 } },
  'kacang-merah': { z: [127, 8.7, 22.8, 0.5, 6.4, 0.3, 250], p: 'protein', rm: 5, beli: ['tin 400 g', 400], u: { tin: 400, cawan: 180, sb: 11 }, bdm: 0.6 },
  'kacang-kuda': { z: [139, 7, 22.5, 2.6, 7.6, 4, 240], p: 'protein', rm: 5, beli: ['tin 400 g', 400], u: { tin: 400, cawan: 165, sb: 10 }, bdm: 0.6 },
  'buah-keras': { z: [620, 19, 8, 62, 6, 0, 6], p: 'lemak', rm: kg(25), u: { biji: 4, sb: 9 } },
  bijan: { z: [573, 17.7, 23, 49.7, 11.8, 0.3, 11], p: 'lemak', rm: kg(25), u: { sb: 9, st: 3, cawan: 145 } },
  kurma: { z: [282, 2.5, 75, 0.4, 8, 63, 2], p: 'buah', rm: kg(20), bdm: 0.9, u: { biji: 10, cawan: 150 } },
  kismis: { z: [299, 3, 79, 0.5, 3.7, 59, 11], p: 'buah', rm: kg(25), u: { sb: 9, cawan: 145, genggam: 30 } },
  badam: { z: [579, 21, 22, 50, 12.5, 4.4, 1], p: 'lemak', rm: kg(50), u: { sb: 9, cawan: 140, biji: 1.2 } },
  agar: { z: [306, 6.2, 81, 0.3, 7.7, 3, 102], p: 'perasa', rm: 1.2, beli: ['paket 10 g', 10], u: { paket: 10, st: 2, sb: 6 } },
  sagu: { z: [358, 0.2, 88.7, 0, 0.9, 3.4, 1], p: 'karbo', rm: kg(8), u: { sb: 12, cawan: 152 } },
  coklat: { z: [546, 4.9, 61, 31, 7, 48, 24], p: 'gula', rm: kg(40), u: { sb: 7, cawan: 170, keping: 10 } },
  // ---------- Minuman (Fasa 18) ----------
  // Kopi & teh: nilai ialah apa yang larut dalam air (serbuk kopi/teh sendiri dibuang).
  kopi: { z: [20, 1, 3, 0, 0, 0, 10], p: 'perasa', rm: 32, beli: ['bungkus 1 kg', 1000], u: { sb: 6, st: 2 } },
  'kopi-segera': { z: [353, 12, 75, 0.5, 0, 0, 37], p: 'perasa', rm: 22, beli: ['botol 200 g', 200], u: { sb: 6, st: 2, paket: 2 } },
  teh: { z: [10, 0.5, 2, 0, 0, 0, 5], p: 'perasa', rm: 25, beli: ['bungkus 1 kg', 1000], u: { sb: 5, st: 2, biji: 2 } },
  milo: { z: [404, 8.7, 74, 8.6, 4, 45, 120], p: 'gula', rm: 31, beli: ['paket 1 kg', 1000], u: { sb: 8, st: 3 } },
  sirap: { z: [270, 0, 68, 0, 0, 68, 10], p: 'gula', rm: 9, beli: ['botol 2 L', 2600], d: 1.3 },
  cincau: { z: [15, 0.1, 3.5, 0, 1, 0, 10], p: 'perasa', rm: 3, beli: ['ketul 500 g', 500], u: { ketul: 500, tin: 540 } },
  'asam-boi': { z: [250, 1, 60, 0.5, 3, 40, 3000], p: 'perasa', rm: 5, beli: ['paket 100 g', 100], bdm: 0.8, u: { biji: 6 } },
  barli: { z: [352, 9.9, 77.7, 1.2, 15.6, 0.8, 9], p: 'karbo', rm: 6.5, beli: ['paket 500 g', 500], u: { cawan: 200, sb: 12 } },
  'kacang-soya': { z: [446, 36, 30, 20, 9.3, 7, 2], p: 'protein', rm: 5, beli: ['paket 500 g', 500], bdm: 0.65, u: { cawan: 190, sb: 12 } },
  'biji-selasih': { z: [490, 20, 42, 25, 38, 1, 10], p: 'perasa', rm: 3.5, beli: ['paket 100 g', 100], u: { sb: 10, st: 4 } },
  'ais-krim': { z: [207, 3.5, 24, 11, 0.7, 21, 80], p: 'gula', rm: 18, beli: ['tub 1.5 L', 900], d: 0.6, u: { cawan: 140, biji: 60 } },
  anggur: { z: [60, 0.4, 15, 0.1, 0.2, 14, 5], p: 'buah', rm: kg(12), d: 1.05, u: { cawan: 250, biji: 5 } },
  tembikai: { z: [30, 0.6, 7.6, 0.2, 0.4, 6.2, 1], p: 'buah', rm: 2.5, bdm: 0.55, u: { biji: 4000, cawan: 150, potong: 1000 } },
  oren: { z: [47, 0.9, 11.8, 0.1, 2.4, 9.4, 0], p: 'buah', rm: 8, bdm: 0.73, u: { biji: 180 } },
  'jambu-batu': { z: [68, 2.6, 14.3, 1, 5.4, 8.9, 2], p: 'buah', rm: 7, bdm: 0.9, u: { biji: 200 } },
  strawberi: { z: [32, 0.7, 7.7, 0.3, 2, 4.9, 1], p: 'buah', rm: 10, beli: ['kotak 250 g', 250], bdm: 0.94, u: { biji: 15, cawan: 150, kotak: 250 } },
  nori: { z: [35, 5.8, 5.1, 0.3, 0.3, 0.5, 48], p: 'sayur', rm: 4, beli: ['paket 10 helai', 25], u: { helai: 2.5, sb: 2, st: 1 } },
  // ---------- Fasa 20B ----------
  quinoa: { z: [368, 14.1, 64, 6.1, 7, 0, 5], p: 'karbo', rm: 20, beli: ['paket 500 g', 500], u: { cawan: 170, sb: 11 } },
  zaitun: { z: [115, 0.8, 6, 10.7, 3.2, 0, 735], p: 'lemak', rm: 9, beli: ['balang 340 g', 340], u: { cawan: 135, biji: 4, sb: 9 } },
  mustard: { z: [60, 3.7, 5.8, 3.3, 4, 0.9, 1100], p: 'perasa', rm: 6, beli: ['botol 255 g', 255], u: { st: 5, sb: 15 } },
  'jeruk-timun': { z: [30, 0.5, 7, 0.2, 1, 5, 800], p: 'perasa', rm: 9, beli: ['balang 480 g', 480], u: { sb: 15, biji: 60, cawan: 150 } },
  durian: { z: [147, 1.5, 27, 5.3, 3.8, 0, 2], p: 'buah', rm: kg(30), u: { cawan: 243, ulas: 40 } },
  laici: { z: [76, 0.4, 19, 0.4, 0.5, 17, 2], p: 'buah', rm: 5, beli: ['tin 565 g', 565], u: { tin: 565, biji: 15, cawan: 190 } },
  cendol: { z: [70, 0.2, 17, 0.1, 0.3, 2, 5], p: 'karbo', rm: 3, beli: ['bungkus 250 g', 250], u: { cawan: 160, bungkus: 250 } },
  asparagus: { z: [20, 2.2, 3.9, 0.1, 2.1, 1.9, 2], p: 'sayur', rm: 8, beli: ['ikat 250 g', 250], bdm: 0.8, u: { ikat: 250, batang: 20 } },
  ulam: { z: [35, 3, 5, 0.5, 3, 1, 10], p: 'sayur', rm: 2, beli: ['ikat', 150], bdm: 0.7, u: { ikat: 150, genggam: 30, cawan: 40 } },
  ketam: { z: [87, 18, 0, 1.1, 0, 0, 290], p: 'protein', rm: kg(40), bdm: 0.3, u: { ekor: 300 } },
  petai: { z: [100, 6, 15, 2, 2, 0, 5], p: 'sayur', rm: 4, beli: ['papan', 100], bdm: 0.6, u: { keping: 100, genggam: 50, cawan: 120 } },
  tempoyak: { z: [150, 3, 25, 5, 3, 15, 600], p: 'perasa', rm: kg(30), u: { sb: 18, st: 6, cawan: 250 } },
  paku: { z: [34, 4.6, 5.5, 0.4, 3, 0, 1], p: 'sayur', rm: kg(10), bdm: 0.6, u: { ikat: 300, genggam: 50, cawan: 40 } },
  // Fasa 22A
  'pucuk-ubi': { z: [37, 3.7, 7, 0.5, 2.5, 0, 4], p: 'sayur', rm: kg(8), bdm: 0.6, u: { ikat: 300, genggam: 50, cawan: 40 } },
  'nangka-muda': { z: [50, 2, 9, 0.3, 3, 1, 2], p: 'sayur', rm: kg(8), bdm: 0.7, u: { biji: 1500, cawan: 150, tin: 280 } },
  'daun-salam': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(30), bdm: 0, u: { helai: 0.5 } },
  'bunga-telang': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(40), bdm: 0, u: { kuntum: 0.3 } },
  'air-kapur': { z: [0, 0, 0, 0, 0, 0, 0], p: 'perasa', rm: kg(10), bdm: 0, u: { st: 5, sb: 15 } },
  'sambal-tumis': { z: [180, 2, 15, 13, 3, 10, 600], p: 'perasa', rm: kg(25), u: { sb: 18, st: 6, cawan: 250 } },
  'tepung-ubi': { z: [358, 0.2, 88, 0, 0.9, 3, 1], p: 'karbo', rm: kg(5), u: { cawan: 120, sb: 8, st: 3 } },
  ceri: { z: [250, 0.4, 63, 0.2, 1, 50, 10], p: 'buah', rm: 6, beli: ['balang 200 g', 200], u: { biji: 5, sb: 15 } },
  nestum: { z: [400, 10, 78, 4, 4, 20, 150], p: 'karbo', rm: 12, beli: ['kotak 500 g', 500], u: { cawan: 50, sb: 4 } },
  ovalette: { z: [400, 0, 30, 30, 0, 0, 0], p: 'perasa', rm: 5, beli: ['bekas 100 g', 100], u: { sb: 15, st: 5 } },
  'cream-tartar': { z: [258, 0, 62, 0, 0.2, 0, 52], p: 'perasa', rm: 8, beli: ['botol 50 g', 50], u: { st: 3, sb: 9 } },
  walnut: { z: [654, 15, 14, 65, 7, 2.6, 2], p: 'lemak', rm: kg(80), u: { cawan: 120, sb: 8, genggam: 30 } },
  'taburan-warna': { z: [470, 1, 90, 12, 0, 80, 10], p: 'gula', rm: 4, beli: ['paket 100 g', 100], u: { sb: 12, st: 4 } },
  biskut: { z: [391, 8, 78, 4.3, 1, 40, 180], p: 'gula', rm: 12, beli: ['paket 200 g', 200], u: { keping: 11, cawan: 90 } }
};

// ---------- Varian ikut nama (cth. santan cair lebih cair, dada ayam lebih kurus) ----------
type Varian = [id: string, padan: RegExp, ubah: Partial<Spek>];
const VARIAN: Varian[] = [
  ['santan', /santan cair/, { z: [90, 0.9, 2.2, 9, 0.9, 1.3, 6], rm: 2.5 }],
  ['ayam', /\bham\b/, { z: [110, 18, 2, 3.5, 0, 1, 1000], bdm: 1, rm: kg(30), u: { keping: 15 } }],
  ['ayam', /dada|isi ayam|fillet|tanpa kulit/, { z: [120, 22.5, 0, 2.6, 0, 0, 50], bdm: 1, rm: kg(14) }],
  ['ayam', /tanpa tulang|kisar/, { bdm: 1, rm: kg(13) }],
  ['ayam', /tulang|rangka|kaki ayam|ceker/, { bdm: 0.15, rm: kg(5) }],
  ['daging', /batang pinang/, { z: [155, 21.5, 0, 7.5, 0, 0, 55], rm: kg(85) }],
  ['daging', /salai/, { z: [130, 20, 2, 4.5, 0, 1, 1000], rm: kg(70) }],
  ['kerang', /kekapis/, { z: [75, 14, 3.5, 0.6, 0, 0, 390], bdm: 1, rm: kg(90), u: { biji: 25 } }],
  ['daging', /tanpa tulang/, {}],
  ['daging', /tulang|rusuk|tetelan/, { bdm: 0.35, rm: kg(22) }],
  ['daging', /kisar/, { z: [250, 17, 0, 20, 0, 0, 66] }],
  ['terung', /terung asam/, { z: [30, 1, 6, 0.2, 2, 3, 2], u: { biji: 100 } }],
  ['ikan', /fillet|isi ikan|dori/, { bdm: 1 }],
  ['ikan', /salmon/, { z: [208, 20, 0, 13, 0, 0, 59], rm: kg(70), bdm: 1 }],
  // Kuning / putih sahaja: tetap beli sebiji telur, tetapi yang dimakan hanya sebahagian.
  ['telur', /kuning telur/, { z: [322, 15.9, 3.6, 26.5, 0, 0.6, 48], bdm: 0.29 }],
  ['telur', /putih telur/, { z: [52, 10.9, 0.7, 0.2, 0, 0.7, 166], bdm: 0.55 }],
  ['tauhu', /sutera|lembut|telur/, { z: [55, 5, 2, 3, 0.2, 0.7, 7] }],
  ['tauhu', /fucuk|kulit tauhu|tauhu (pok|goreng)/, { z: [270, 20, 9, 18, 1, 1, 15] }],
  ['cili-kering', /cili boh|cili kisar|pes cili/, { z: [90, 3, 15, 3, 6, 9, 30], bdm: 1, rm: kg(15), u: { sb: 15, st: 5, cawan: 240 } }],
  ['kulit-pastri', /puff/, { z: [551, 7.3, 45, 38, 1.5, 0.8, 250], rm: kg(24) }],
  // Kulit beras kering (bánh tráng) lebih nipis daripada kulit popia gandum
  ['kulit-pastri', /rice paper/, { z: [340, 4, 82, 0.3, 1, 0, 300], rm: kg(25), u: { keping: 9, helai: 9 } }],
  ['susu-tin', /pekat/, { z: [321, 7.9, 54, 8.7, 0, 54, 127], d: 1.3, rm: 3.6, beli: ['tin 500 g', 500], u: { tin: 500 } }],
  ['susu-tin', /tepung/, { z: [496, 26, 38, 27, 0, 38, 371], rm: 32, beli: ['paket 1 kg', 1000], u: { cawan: 128, sb: 8, st: 2.6 } }],
  ['tomato-tin', /pes tomato/, { z: [82, 4.3, 19, 0.5, 4.1, 12, 59], rm: 4, beli: ['tin 170 g', 170], u: { tin: 170, sb: 16 } }],
  ['kacang-kuda', /kering|rendam/, { z: [364, 19, 61, 6, 17, 11, 24], bdm: 1, rm: kg(14), u: { cawan: 200 } }],
  ['coklat', /koko/, { z: [228, 19.6, 58, 13.7, 37, 1.8, 21], u: { sb: 5, st: 2, cawan: 85 } }],
  ['kelapa', /kelapa muda|isi kelapa muda/, { z: [70, 0.7, 6, 5, 2, 3, 20] }],
  ['gula', /gula (aising|halus)/, { u: { cawan: 120, sb: 8, st: 3 } }],
  ['mi', /kering|segera|ramen|udon kering/, { z: [440, 9, 63, 17, 2.4, 1, 1100], rm: kg(12), u: { keping: 70, cawan: 120, paket: 80 } }],
  ['sayur-beku', /edamame/, { z: [121, 11.9, 8.9, 5.2, 5.2, 2.2, 6], rm: kg(20), u: { cawan: 155 } }],
  ['brokoli', /kembang kol/, { z: [25, 1.9, 5, 0.3, 2, 1.9, 30], rm: kg(10), u: { biji: 600 } }],
  ['mayonis', /dressing caesar/, { z: [430, 2.5, 5, 44, 0.2, 3, 950] }],
  ['beras', /nasi/, { z: [130, 2.7, 28, 0.3, 0.4, 0, 1], rm: 27 / 2.5, u: { cawan: 160 } }]
];

const DIBENAM = new Map<string, Spek>();
function spekUntuk(id: string, nama: string): Spek | undefined {
  const asas = SPEK[id];
  if (!asas) return undefined;
  const v = VARIAN.find(([i, re]) => i === id && re.test(nama));
  if (!v) return asas;
  const k = `${id}|${v[1].source}`;
  let s = DIBENAM.get(k);
  if (!s) {
    s = { ...asas, ...v[2], u: { ...asas.u, ...v[2].u } };
    DIBENAM.set(k, s);
  }
  return s;
}

// ---------- Harga sendiri ----------
export const KUNCI_HARGA = 'harga-sendiri';
/** Harga yang diubah sendiri: id → RM bagi unit belian. */
export type HargaSendiri = Record<string, number>;
export const useHargaSendiri = () => useStored<HargaSendiri>(KUNCI_HARGA, {});

export function hargaBahan(id: string, sendiri: HargaSendiri = bacaStor<HargaSendiri>(KUNCI_HARGA, {})) {
  const s = SPEK[id];
  if (!s) return undefined;
  const beli = s.beli ?? ['1 kg', 1000];
  const ubah = sendiri[id];
  return { label: beli[0], gram: beli[1], lalai: s.rm, rm: ubah ?? s.rm, diubah: ubah != null };
}

/** Bahan yang ada dalam jadual harga (untuk halaman Harga Barang). */
export const ADA_HARGA = (id: string) => id in SPEK;

// ---------- Sukatan → gram ----------
function kunciUnit(unit: string): { k: UnitKunci | 'g' | 'kg' | 'ml' | 'l'; gram?: number; x?: number } | null {
  const u = unit.toLowerCase().trim();
  const dlm = u.match(/\(\s*[±~]?\s*(\d+(?:[.,]\d+)?)\s*(g|ml)\s*\)/);
  const asas = u.replace(/\(.*\)/, '').trim();
  const peta: Record<string, UnitKunci | 'g' | 'kg' | 'ml' | 'l'> = {
    g: 'g', gram: 'g', kg: 'kg', ml: 'ml', l: 'l', liter: 'l', cawan: 'cawan', 'sudu besar': 'sb', 'sudu teh': 'st',
    'sudu kecil': 'st', biji: 'biji', ulas: 'ulas', batang: 'batang', helai: 'helai', keping: 'keping', ekor: 'ekor',
    tangkai: 'tangkai', kuntum: 'kuntum', ketul: 'ketul', potong: 'potong', ikat: 'ikat', genggam: 'genggam',
    'genggam besar': 'genggam', inci: 'inci', cm: 'cm', secubit: 'secubit', cubit: 'secubit', tin: 'tin', kiub: 'kiub',
    set: 'set', kotak: 'kotak', bungkus: 'bungkus', paket: 'paket', papan: 'keping', uncang: 'biji', tongkol: 'biji'
  };
  const k = peta[asas];
  if (!k) return null;
  return { k, gram: dlm ? parseFloat(dlm[1].replace(',', '.')) : undefined, x: asas === 'genggam besar' ? 1.5 : 1 };
}

/** Gram seperti dibeli bagi satu baris bahan (null jika tiada sukatan / unit tak dikenali). */
function gramBeli(b: Bahan, s: Spek): number | null | 'unit' {
  if (b.qty == null) return null;
  if (!b.unit) {
    // "2 kentang", "3 telur" — anggap biji.
    const w = s.u?.biji ?? UNIT_LALAI.biji!;
    return b.qty * w;
  }
  const ku = kunciUnit(b.unit);
  if (!ku) return 'unit';
  const d = s.d ?? 1;
  const q = b.qty * (ku.x ?? 1);
  if (ku.gram) return q * ku.gram;
  // "1 ekor ayam (1.2 kg)", "2 biji kentang (300 g)": berat dalam nama menang.
  if (!['g', 'kg', 'ml', 'l', 'cawan', 'sb', 'st'].includes(ku.k)) {
    const w = `${b.nama} ${b.nota ?? ''}`.match(/\(\s*[±~]?\s*(\d+(?:[.,]\d+)?)\s*(kg|g)\b[^)]*\)/i);
    if (w) {
      const v = parseFloat(w[1].replace(',', '.')) * (w[2].toLowerCase() === 'kg' ? 1000 : 1);
      // berat untuk seluruh kuantiti jika qty > 1 dan berat besar ("3 keping (500 g)")
      return ku.k === 'ekor' || b.qty === 1 ? q * v : v;
    }
  }
  switch (ku.k) {
    case 'g': return q;
    case 'kg': return q * 1000;
    case 'ml': return q * d;
    case 'l': return q * 1000 * d;
    case 'cawan': return q * (s.u?.cawan ?? 250 * d);
    case 'sb': return q * (s.u?.sb ?? 15 * d);
    case 'st': return q * (s.u?.st ?? 5 * d);
    default: {
      const w = s.u?.[ku.k] ?? UNIT_LALAI[ku.k];
      return w == null ? 'unit' : q * w;
    }
  }
}

// ---------- Kira ----------
export interface Zat {
  kcal: number;
  protein: number;
  karbo: number;
  lemak: number;
  serat: number;
  gula: number;
  natrium: number;
}
const KOSONG = (): Zat => ({ kcal: 0, protein: 0, karbo: 0, lemak: 0, serat: 0, gula: 0, natrium: 0 });
const KUNCI_ZAT: (keyof Zat)[] = ['kcal', 'protein', 'karbo', 'lemak', 'serat', 'gula', 'natrium'];
const bahagi = (z: Zat, n: number): Zat => Object.fromEntries(KUNCI_ZAT.map((k) => [k, z[k] / n])) as unknown as Zat;

export interface BarisKiraan {
  nama: string;
  id: string;
  /** Gram seperti dibeli. */
  g: number;
  kcal: number;
  rm: number;
  anggaran?: string;
}

export interface Kiraan {
  /** Jumlah untuk seluruh resepi (ikut bilangan hidangan asal). */
  jumlah: Zat;
  sehidang: Zat;
  /** Kos seluruh resepi (RM). */
  kos: number;
  kosSehidang: number;
  /** Berat (g boleh dimakan) ikut kumpulan pinggan. */
  pinggan: Record<Pinggan, number>;
  baris: BarisKiraan[];
  /** Nama bahan yang tidak dapat dikira. */
  tidak: string[];
  /** 0–1: bahagian baris bahan yang dapat dikira. */
  liputan: number;
  anggaran: string[];
}

const GARAM_BUANG = /gosok|lumur|cuci|buang lendir|rendam|kasar/;
const GORENG = /menggoreng|untuk goreng|deep.?fry|goreng celup|goreng rendam/;

const cache = new WeakMap<HargaSendiri, Map<string, Kiraan>>();

export function kiraResepi(r: Resepi): Kiraan {
  const sendiri = bacaStor<HargaSendiri>(KUNCI_HARGA, {});
  let m = cache.get(sendiri);
  if (!m) cache.set(sendiri, (m = new Map()));
  const k = `${r.id}|${r.dikemas ?? ''}|${r.hidangan}`;
  const ada = m.get(k);
  if (ada) return ada;
  const hasil = kira(r, sendiri);
  m.set(k, hasil);
  return hasil;
}

function kira(r: Resepi, sendiri: HargaSendiri): Kiraan {
  const jumlah = KOSONG();
  const pinggan: Record<Pinggan, number> = { karbo: 0, protein: 0, sayur: 0, buah: 0, susu: 0, lemak: 0, gula: 0, perasa: 0 };
  const baris: BarisKiraan[] = [];
  const tidak: string[] = [];
  const anggaran = new Set<string>();
  let kos = 0;
  let dikira = 0;
  let dikenal = 0;
  const n = Math.max(1, r.hidangan);

  for (const kump of r.bahan)
    for (const b of kump.bahan) {
      if (bahanOpsyen(b)) continue;
      const bahagian = pecahNama(b.nama).filter((x) => !x.abai);
      if (!bahagian.length) continue; // air
      const teks = `${b.nama} ${b.nota ?? ''}`.toLowerCase();
      for (const kp of bahagian) {
        const id = kp.pilihan[0];
        const s = id ? spekUntuk(id, teks) : undefined;
        if (!id || !s) {
          dikenal++;
          if (!tidak.includes(b.nama)) tidak.push(b.nama);
          continue;
        }
        let g = gramBeli(b, s);
        let nota: string | undefined;
        if (g === 'unit') {
          dikenal++;
          if (!tidak.includes(b.nama)) tidak.push(b.nama);
          continue;
        }
        if (g == null) {
          // Tiada sukatan: garam & minyak menggoreng dianggar, yang lain (hiasan, secukup rasa) diabaikan.
          if (id === 'garam') {
            g = 1 * n;
            nota = 'garam secukup rasa dianggar 1 g sehidang';
          } else if (s.p === 'lemak' && id.startsWith('minyak')) {
            g = 10 * n;
            nota = 'minyak menggoreng: dianggar 10 g diserap sehidang';
          } else continue;
        } else g /= bahagian.length; // "garam & lada" berkongsi satu sukatan
        dikenal++;
        dikira++;
        let makan = g * (s.bdm ?? 1);
        let gKos = g;
        if (id.startsWith('minyak') && GORENG.test(teks) && b.qty != null) {
          // Minyak untuk menggoreng: kebanyakan tinggal dalam kuali.
          // Kuih kecil yang banyak (n besar) tidak menyerap 10 g sebiji — had 25% minyak dalam kuali.
          const serap = Math.min(10 * n, g * 0.25);
          if (makan > serap) {
            makan = serap;
            gKos = Math.min(g, serap * 3);
            nota = 'minyak menggoreng: dikira yang diserap sahaja';
          }
        }
        if (id === 'garam' && GARAM_BUANG.test(teks)) {
          makan *= 0.2; // garam untuk gosok / cuci / buang lendir — kebanyakannya dibilas
          nota = 'garam untuk gosok/cuci dikira 20% sahaja';
        }
        if (nota) anggaran.add(nota);
        const f = makan / 100;
        KUNCI_ZAT.forEach((kz, i) => (jumlah[kz] += s.z[i] * f));
        pinggan[s.p] += makan;
        const beli = s.beli ?? ['1 kg', 1000];
        const rm = ((sendiri[id] ?? s.rm) / beli[1]) * gKos;
        kos += rm;
        baris.push({ nama: bahanDapur(id)?.nama ?? b.nama, id, g, kcal: s.z[0] * f, rm, anggaran: nota });
      }
    }

  // Satukan baris bahan yang sama (cth. bawang merah dalam bahan kisar & tumis).
  const satu = new Map<string, BarisKiraan>();
  for (const x of baris) {
    const a = satu.get(x.id);
    if (a) {
      a.g += x.g;
      a.kcal += x.kcal;
      a.rm += x.rm;
    } else satu.set(x.id, { ...x });
  }

  return {
    jumlah,
    sehidang: bahagi(jumlah, n),
    kos,
    kosSehidang: kos / n,
    pinggan,
    baris: [...satu.values()],
    tidak,
    liputan: dikenal ? dikira / dikenal : 0,
    anggaran: [...anggaran]
  };
}

// ---------- Rujukan harian ----------
/** Nilai Rujukan Nutrien (NRV) Malaysia untuk dewasa; natrium & gula ikut had WHO. */
export const RUJUKAN: Record<keyof Zat, { nama: string; nilai: number; unit: string; had?: boolean }> = {
  kcal: { nama: 'Tenaga', nilai: 2000, unit: 'kcal' },
  protein: { nama: 'Protein', nilai: 50, unit: 'g' },
  karbo: { nama: 'Karbohidrat', nilai: 300, unit: 'g' },
  lemak: { nama: 'Lemak', nilai: 67, unit: 'g', had: true },
  serat: { nama: 'Serat', nilai: 25, unit: 'g' },
  gula: { nama: 'Gula', nilai: 50, unit: 'g', had: true },
  natrium: { nama: 'Natrium (garam)', nilai: 2000, unit: 'mg', had: true }
};

/** Anggaran keperluan tenaga harian anak (kcal) — kira-kira, ikut umur. */
export const TENAGA_ANAK = [
  { umur: '2 tahun', kcal: 1000 },
  { umur: '5 tahun', kcal: 1300 }
];

export interface Lencana {
  teks: string;
  nada: 'baik' | 'awas' | 'biasa';
}

export function lencanaZat(z: Zat): Lencana[] {
  const l: Lencana[] = [];
  if (z.protein >= 20) l.push({ teks: 'Tinggi protein', nada: 'baik' });
  if (z.serat >= 6) l.push({ teks: 'Tinggi serat', nada: 'baik' });
  else if (z.serat >= 3) l.push({ teks: 'Sumber serat', nada: 'baik' });
  if (z.kcal > 0 && z.kcal < 300) l.push({ teks: 'Ringan', nada: 'biasa' });
  if (z.natrium > 800) l.push({ teks: 'Masin — tinggi natrium', nada: 'awas' });
  if (z.lemak > 25) l.push({ teks: 'Tinggi lemak', nada: 'awas' });
  if (z.gula > 25) l.push({ teks: 'Tinggi gula', nada: 'awas' });
  return l;
}

/** % tenaga daripada protein, karbohidrat & lemak. */
export function pecahanTenaga(z: Zat) {
  const p = z.protein * 4;
  const k = z.karbo * 4;
  const l = z.lemak * 9;
  const t = p + k + l || 1;
  return { protein: p / t, karbo: k / t, lemak: l / t };
}

/** Pinggan Sihat Malaysia: suku karbohidrat, suku protein, separuh sayur & buah. */
export function pingganSihat(p: Record<Pinggan, number>) {
  const karbo = p.karbo;
  const protein = p.protein;
  const sayur = p.sayur + p.buah;
  const t = karbo + protein + sayur || 1;
  return { karbo: karbo / t, protein: protein / t, sayur: sayur / t, ada: karbo + protein + sayur > 0 };
}

// ---------- Format ----------
export const rm = (n: number) => `RM${n < 10 ? n.toFixed(2) : n < 100 ? n.toFixed(1).replace(/\.0$/, '') : Math.round(n)}`;
export const rm2 = (n: number) => `RM${n.toFixed(2)}`;
export const bulat = (n: number) => (n >= 100 ? String(Math.round(n)) : n >= 10 ? String(Math.round(n)) : n.toFixed(1).replace(/\.0$/, ''));

// ---------- Senarai barang ----------
/** Ringkasan beberapa resepi (satu hari dalam menu): tenaga seorang & kos seluruh resepi. */
export function ringkasResepi(list: Resepi[]) {
  let kcal = 0;
  let kos = 0;
  let n = 0;
  for (const r of list) {
    const k = kiraResepi(r);
    if (r.draf || k.liputan < 0.6 || !k.jumlah.kcal) continue;
    kcal += k.sehidang.kcal;
    kos += k.kos;
    n++;
  }
  return { kcal, kos, n, semua: n === list.length };
}

/**
 * Anggaran harga satu baris dalam senarai barang ("500 g ayam", "3 sudu besar sos tiram").
 * Barang berbungkus (sos, minyak, santan kotak) dikira ikut bilangan bungkus yang perlu dibeli.
 */
export function hargaBaris(teks: string): number | null {
  const m = teks
    .split('·')[0]
    .trim()
    .match(/^([\d.,½¼¾⅓⅔⅛]+)\s*(g|kg|ml|liter|l|cawan|sudu besar|sudu teh|biji|ulas|batang|helai|tin|paket|kotak|ikat|keping|ekor|tangkai|kuntum|genggam|inci|cm|kiub|ketul|potong|secubit|bungkus)?\s+(.+)$/i);
  if (!m) return null;
  const qty = keNombor(m[1]);
  if (qty == null) return null;
  const nama = m[3].toLowerCase();
  const bah = pecahNama(nama).filter((x) => !x.abai);
  if (!bah.length) return 0;
  let jum = 0;
  for (const kp of bah) {
    const id = kp.pilihan[0];
    const s = id ? spekUntuk(id, nama) : undefined;
    if (!id || !s) return null;
    const g = gramBeli({ qty, unit: m[2], nama }, s);
    if (g == null || g === 'unit') return null;
    const harga = bacaStor<HargaSendiri>(KUNCI_HARGA, {})[id] ?? s.rm;
    const gram = g / bah.length;
    jum += s.beli && s.beli[1] <= 1100 ? Math.max(1, Math.ceil(gram / s.beli[1] - 0.05)) * harga : (gram / (s.beli?.[1] ?? 1000)) * harga;
  }
  return jum;
}

function keNombor(s: string): number | null {
  const p: Record<string, number> = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };
  let n = 0;
  let ada = false;
  const asas = s.replace(/[½¼¾⅓⅔⅛]/g, (c) => {
    n += p[c];
    ada = true;
    return '';
  });
  if (asas) {
    const v = parseFloat(asas.replace(',', '.'));
    if (Number.isNaN(v)) return null;
    n += v;
    ada = true;
  }
  return ada ? n : null;
}
