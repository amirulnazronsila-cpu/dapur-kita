// Fasa 20B: pautkan bahan seperti "mayonis" atau "sos tomato" kepada resepi sos buatan sendiri.
import type { Bahan } from '../data/types';

/** Susunan penting: padanan pertama menang (Thousand Island sebelum mayonis). */
const PERATURAN: [RegExp, string][] = [
  [/thousand island/, 'sos-thousand-island'],
  [/dressing caesar|sos caesar/, 'dressing-caesar'],
  [/madu mustard|honey mustard/, 'vinaigrette-madu-mustard'],
  [/dressing bijan|sos bijan|dressing goma/, 'dressing-bijan'],
  [/mayonis|mayonnaise|\bmayo\b/, 'mayonis-rumah'],
  [/sos barbeku|sos bbq|barbecue/, 'sos-barbeku'],
  [/sos teriyaki/, 'sos-teriyaki'],
  [/\bpesto\b/, 'pesto-selasih'],
  [/tzatziki/, 'tzatziki'],
  [/sos lada hitam/, 'sos-lada-hitam'],
  [/sos cili/, 'sos-cili-rumah'],
  [/sos tomato|ketchup/, 'sos-tomato-rumah'],
  // Fasa 21A: sambal buatan sendiri
  [/sambal belacan/, 'sambal-belacan'],
  [/sambal tempoyak/, 'sambal-tempoyak'],
  [/sambal kicap/, 'sambal-kicap'],
  [/sambal matah/, 'sambal-matah'],
  [/sambal hijau|sambal ijo/, 'sambal-hijau'],
  [/sambal (garing|udang kering)/, 'sambal-garing'],
  [/sambal nyet|sambal bilis garing/, 'sambal-bilis-garing']
];

/** Id resepi sos buatan sendiri untuk bahan ini, atau undefined. Tidak pautkan resepi kepada dirinya sendiri. */
/** Bukan sos itu sendiri (cth. sardin dalam sos tomato) atau sos khas resepi lain. */
const BUKAN = /sardin|tuna|dalam sos|nasi ayam/;

export function sosBuatSendiri(b: Bahan, resepiIni: string): string | undefined {
  const nama = b.nama.toLowerCase();
  const id = b.resepi ?? (BUKAN.test(nama) ? undefined : PERATURAN.find(([re]) => re.test(nama))?.[1]);
  return id && id !== resepiIni ? id : undefined;
}
