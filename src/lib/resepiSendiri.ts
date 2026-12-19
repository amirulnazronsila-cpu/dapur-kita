// Resepi kita sendiri: resepi mak, simpanan TikTok dan ciptaan sendiri.
// Disimpan dalam localStorage telefon ini (kunci 'resepi-sendiri').
import type { AsalResepi, Bahan, KumpulanBahan, Langkah, Resepi } from '../data/types';
import { paparQty } from './format';
import { bacaStor, tulisStor, useStored } from './storage';

export const KUNCI_SENDIRI = 'resepi-sendiri';
const KOSONG: Resepi[] = [];

export const ASAL: { id: AsalResepi; nama: string; label: string }[] = [
  { id: 'mak', nama: 'Resepi mak', label: 'Resepi keluarga' },
  { id: 'tiktok', nama: 'Dari TikTok', label: 'TikTok / video' },
  { id: 'sendiri', nama: 'Ciptaan kita', label: 'Ciptaan sendiri' },
  { id: 'kawan', nama: 'Dari kawan', label: 'Kawan / jiran' },
  { id: 'buku', nama: 'Buku / laman web', label: 'Buku / laman web' }
];
export const namaAsal = (a?: AsalResepi) => ASAL.find((x) => x.id === a)?.nama ?? 'Resepi kita';

export const bacaResepiSendiri = () => bacaStor<Resepi[]>(KUNCI_SENDIRI, KOSONG);
export const useResepiSendiri = () => useStored<Resepi[]>(KUNCI_SENDIRI, KOSONG);

export const idBaru = () => 'kita-' + crypto.randomUUID().slice(0, 8);
export const adalahSendiri = (id: string) => id.startsWith('kita-');

/** Simpan (tambah atau kemas kini ikut id). */
export function simpanResepi(r: Resepi) {
  const kini = new Date().toISOString();
  const semua = bacaResepiSendiri();
  const ada = semua.some((x) => x.id === r.id);
  const rekod: Resepi = { ...r, kategori: 'sendiri', dibuat: r.dibuat ?? kini, dikemas: kini };
  tulisStor(KUNCI_SENDIRI, ada ? semua.map((x) => (x.id === r.id ? rekod : x)) : [rekod, ...semua]);
  return rekod;
}

export function padamResepi(id: string) {
  tulisStor(
    KUNCI_SENDIRI,
    bacaResepiSendiri().filter((x) => x.id !== id)
  );
  for (const k of ['kegemaran', 'sudah-cuba']) {
    const l = bacaStor<string[]>(k, []);
    if (l.includes(id)) tulisStor(k, l.filter((x) => x !== id));
  }
}

// ---------- Tulis bahan & langkah sebagai teks biasa ----------
const PECAHAN_UNI: Record<string, number> = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };

/** Unit yang dikenali (dua perkataan dahulu). Singkatan ditukar ke nama penuh. */
const UNIT: [RegExp, string][] = [
  [/^(sudu besar|sudu makan|sb|s\.b\.?|tbsp)\b/i, 'sudu besar'],
  [/^(sudu teh|st|s\.t\.?|tsp)\b/i, 'sudu teh'],
  [/^(cawan|cwn|cup)\b/i, 'cawan'],
  [/^(gram|gm|g)\b/i, 'g'],
  [/^(kg|kilo)\b/i, 'kg'],
  [/^(ml)\b/i, 'ml'],
  [/^(liter|litre|l)\b/i, 'liter'],
  [
    /^(biji|ulas|batang|helai|tangkai|keping|ekor|kuntum|potong|ikat|cubit|genggam|tin|kotak|paket|peket|bungkus|senduk|inci|ruas|mangkuk|keping)\b/i,
    ''
  ]
];

function bacaNombor(s: string): { n: number; baki: string } | null {
  let m: RegExpMatchArray | null;
  // 1 1/2
  if ((m = s.match(/^(\d+)\s+(\d+)\/(\d+)/))) return { n: Number(m[1]) + Number(m[2]) / Number(m[3]), baki: s.slice(m[0].length).trim() };
  // 1/2
  if ((m = s.match(/^(\d+)\/(\d+)/))) return { n: Number(m[1]) / Number(m[2]), baki: s.slice(m[0].length).trim() };
  // 1.5, 1,5, 2½, 200g, 3-4 (ambil nombor pertama)
  if ((m = s.match(/^(\d+(?:[.,]\d+)?)\s*([½¼¾⅓⅔⅛])?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?/)))
    return { n: parseFloat(m[1].replace(',', '.')) + (m[2] ? PECAHAN_UNI[m[2]] : 0), baki: s.slice(m[0].length).trim() };
  // ½
  if ((m = s.match(/^([½¼¾⅓⅔⅛])/))) return { n: PECAHAN_UNI[m[1]], baki: s.slice(m[0].length).trim() };
  return null;
}

/** "2 cawan tepung gandum (diayak)" → { qty: 2, unit: 'cawan', nama: 'tepung gandum', nota: 'diayak' } */
export function huraiSatuBahan(baris: string): Bahan {
  let s = baris.replace(/^[-•*·▪︎◦\s]+/, '').trim();
  let nota: string | undefined;
  const k = s.match(/\s*\(([^)]*)\)\s*$/);
  if (k) {
    nota = k[1].trim() || undefined;
    s = s.slice(0, k.index).trim();
  } else {
    const d = s.match(/\s+[—–-]\s+(.+)$/);
    if (d) {
      nota = d[1].trim();
      s = s.slice(0, d.index).trim();
    }
  }
  const nom = bacaNombor(s);
  if (!nom) return { nama: s, nota };
  let unit: string | undefined;
  let baki = nom.baki;
  for (const [re, ganti] of UNIT) {
    const u = baki.match(re);
    if (u) {
      unit = ganti || u[1].toLowerCase();
      baki = baki.slice(u[0].length).trim();
      break;
    }
  }
  if (!baki) return { nama: s, nota }; // cth. "2 biji" tanpa nama — simpan seperti ditulis
  return { qty: nom.n, unit, nama: baki, nota };
}

/** Satu bahan setiap baris. Baris yang berakhir dengan ":" jadi tajuk kumpulan. */
export function huraiBahan(teks: string): KumpulanBahan[] {
  const kumpulan: KumpulanBahan[] = [];
  let kini: KumpulanBahan = { bahan: [] };
  for (const mentah of teks.split('\n')) {
    const b = mentah.trim();
    if (!b) continue;
    if (/:$/.test(b) && b.length < 60) {
      if (kini.bahan.length || kini.tajuk) kumpulan.push(kini);
      kini = { tajuk: b.slice(0, -1).trim(), bahan: [] };
      continue;
    }
    kini.bahan.push(huraiSatuBahan(b));
  }
  if (kini.bahan.length || kini.tajuk) kumpulan.push(kini);
  return kumpulan.filter((k) => k.bahan.length);
}

/** Masa dalam langkah, cth. "rebus 15 minit" → 15, "1 jam" → 60. */
function cariMinit(t: string): number | undefined {
  const j = t.match(/(\d+(?:[.,]\d+)?)\s*jam\b/i);
  const m = t.match(/(\d+)\s*(?:minit|min|mins|minutes?)\b/i);
  const n = (j ? parseFloat(j[1].replace(',', '.')) * 60 : 0) + (m ? Number(m[1]) : 0);
  return n > 0 && n <= 600 ? Math.round(n) : undefined;
}

/** Satu langkah setiap baris (atau perenggan). "Tumis: masukkan bawang…" → tajuk "Tumis". */
export function huraiLangkah(teks: string): Langkah[] {
  const baris = teks
    .split(/\n\s*\n|\n(?=\s*(?:\d+[.)]|[-•*])\s)|\n/)
    .map((b) => b.replace(/^\s*(?:\d+[.)]|[-•*])\s*/, '').trim())
    .filter(Boolean);
  return baris.map((b) => {
    const t = b.match(/^([^:.!?]{2,40}):\s+(.+)$/s);
    const tajuk = t ? t[1].trim() : '';
    const isi = t ? t[2].trim() : b;
    return { tajuk, teks: isi, minit: cariMinit(b) };
  });
}

/** Balikkan ke teks untuk disunting semula. */
export function keTeksBahan(k: KumpulanBahan[]): string {
  return k
    .map((g) => {
      const baris = g.bahan.map((b) => {
        const asas = b.qty == null ? b.nama : [paparQty(b.qty), b.unit, b.nama].filter(Boolean).join(' ');
        return b.nota ? `${asas} (${b.nota})` : asas;
      });
      return (g.tajuk ? `${g.tajuk}:\n` : '') + baris.join('\n');
    })
    .join('\n\n');
}

export const keTeksLangkah = (l: Langkah[]) => l.map((x) => (x.tajuk ? `${x.tajuk}: ${x.teks}` : x.teks)).join('\n');

/** Cari pautan pertama dalam teks yang dikongsi (TikTok kongsi "teks + pautan"). */
export function cariPautan(teks: string): string | undefined {
  return teks.match(/https?:\/\/[^\s]+/)?.[0];
}

export const dariTikTok = (u?: string) => !!u && /tiktok\.com/i.test(u);

/** Cuba dapatkan tajuk video TikTok (oEmbed). Jika gagal, pulangkan null tanpa ralat. */
export async function tajukTikTok(url: string): Promise<{ tajuk: string; akaun?: string } | null> {
  if (!dariTikTok(url)) return null;
  try {
    const c = new AbortController();
    const t = window.setTimeout(() => c.abort(), 6000);
    const res = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`, { signal: c.signal });
    window.clearTimeout(t);
    if (!res.ok) return null;
    const d = (await res.json()) as { title?: string; author_name?: string; author_unique_id?: string };
    if (!d.title) return null;
    return { tajuk: d.title, akaun: d.author_unique_id ? '@' + d.author_unique_id : d.author_name };
  } catch {
    return null;
  }
}
