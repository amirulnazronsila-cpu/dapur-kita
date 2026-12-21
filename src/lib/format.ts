import type { Bahan } from '../data/types';

const PECAHAN: [number, string][] = [
  [0.125, '⅛'],
  [0.25, '¼'],
  [0.333, '⅓'],
  [0.5, '½'],
  [0.667, '⅔'],
  [0.75, '¾']
];

/** Papar nombor dengan pecahan mesra dapur: 1.5 → "1½", 0.25 → "¼". */
export function paparQty(n: number): string {
  if (n >= 20) return String(Math.round(n));
  const bulat = Math.floor(n);
  const baki = n - bulat;
  if (baki < 0.06) return String(bulat || (n > 0 ? '¼' : '0'));
  if (baki > 0.94) return String(bulat + 1);
  let terbaik = PECAHAN[0];
  for (const p of PECAHAN) if (Math.abs(p[0] - baki) < Math.abs(terbaik[0] - baki)) terbaik = p;
  return (bulat ? String(bulat) : '') + terbaik[1];
}

/** Bilangan yang dikira (biji, ulas…) dibundarkan; sukatan lain kekal pecahan. */
const UNIT_BULAT = ['biji', 'ulas', 'tangkai', 'helai', 'batang', 'ekor', 'keping', 'kuntum', 'potong', 'ikat', 'g'];

export function skalaBahan(b: Bahan, faktor: number): string {
  if (b.qty == null) return b.nama;
  let q = b.qty * faktor;
  if (b.unit && UNIT_BULAT.includes(b.unit) && q >= 1) q = b.unit === 'g' ? Math.round(q / 5) * 5 : Math.round(q);
  return [paparQty(q), b.unit, b.nama].filter(Boolean).join(' ');
}

export function paparMasa(min: number): string {
  if (min < 60) return `${min} min`;
  const j = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${j} jam ${m} min` : `${j} jam`;
}

/** Label bilangan hidangan: "4 orang", atau ikut sukatan resepi (cth. "24 sudu besar" untuk sos). */
export const labelHidangan = (r: { sukatan?: string }, n: number) => `${n} ${r.sukatan ?? 'orang'}`;
/** Label satu hidangan: "Seorang" atau "1 sudu besar". */
export const labelSatu = (r: { sukatan?: string }) => (r.sukatan ? `1 ${r.sukatan}` : 'Seorang');
