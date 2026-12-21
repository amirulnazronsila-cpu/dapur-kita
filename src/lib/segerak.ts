// Fasa 17: Segerak antara dua telefon TANPA pelayan.
// Setiap perubahan direkod (bila & oleh telefon mana). Bila dua telefon bertukar kod QR
// (atau fail), setiap rekod yang lebih baru menang — termasuk barang yang dipadam/ditanda.
import { bungkus, type Pakej } from './kongsi';
import { PREFIX, bacaStor, daftarPemerhati, semuaKunci, tulisStorSenyap } from './storage';

/** Data keluarga yang disegerak. Tetapan peranti (suara, pemasa, paparan) tidak. */
export const KUNCI_SEGERAK = [
  'resepi-sendiri',
  'kegemaran',
  'sudah-cuba',
  'senarai',
  'menu',
  'foto-utama',
  'peti-beku',
  'dapur',
  'makanan-pertama',
  'tarikhLahirBayi',
  'raya-pilihan',
  'raya-siap',
  'borong-pilihan',
  'harga-sendiri',
  'zon-solat',
  'musim',
  'teknik-mahir',
  'jurnal'
];
export const disegerak = (k: string) => KUNCI_SEGERAK.includes(k) || k.startsWith('nota:');

/** Label mesra untuk ringkasan. */
export function namaKunci(k: string): string {
  if (k.startsWith('nota:')) return 'nota resepi';
  return (
    {
      'resepi-sendiri': 'resepi kita',
      kegemaran: 'resepi disimpan',
      'sudah-cuba': 'tanda sudah cuba',
      senarai: 'senarai barang',
      menu: 'menu mingguan',
      'foto-utama': 'pilihan foto utama',
      'peti-beku': 'peti beku',
      dapur: 'stor dapur',
      'makanan-pertama': 'makanan pertama bayi',
      tarikhLahirBayi: 'tarikh lahir bayi',
      'raya-pilihan': 'persiapan raya',
      'raya-siap': 'persiapan raya',
      'borong-pilihan': 'masak borong',
      'harga-sendiri': 'harga barang',
      'zon-solat': 'zon waktu solat',
      musim: 'tarikh musim',
      'teknik-mahir': 'teknik dikuasai',
      jurnal: 'jurnal masak'
    } as Record<string, string>
  )[k] ?? k;
}

// ---------- Bentuk data → rekod ----------
type Bentuk = 'id' | 'set' | 'obj' | 'nilai';

function bentukDari(v: unknown): Bentuk {
  if (Array.isArray(v)) {
    if (v.length && v.every((x) => x && typeof x === 'object' && typeof (x as { id?: unknown }).id === 'string')) return 'id';
    return v.length ? 'set' : 'id'; // senarai kosong: anggap ikut id (cth. senarai barang kosong)
  }
  if (v && typeof v === 'object') return 'obj';
  return 'nilai';
}

/** Bentuk tetap bagi kunci yang diketahui (supaya senarai kosong pun betul). */
const BENTUK_TETAP: Record<string, Bentuk> = {
  'resepi-sendiri': 'id',
  senarai: 'id',
  'peti-beku': 'id',
  'makanan-pertama': 'id',
  kegemaran: 'set',
  'sudah-cuba': 'set',
  'raya-siap': 'set',
  'teknik-mahir': 'set',
  jurnal: 'id',
  menu: 'obj',
  'foto-utama': 'obj',
  dapur: 'obj',
  'raya-pilihan': 'obj',
  'borong-pilihan': 'obj',
  'harga-sendiri': 'obj',
  musim: 'obj'
};
const bentukKunci = (k: string, v: unknown): Bentuk => BENTUK_TETAP[k] ?? bentukDari(v);

/** Pecahkan nilai kepada rekod: kunci rekod → JSON. */
function rekod(b: Bentuk, v: unknown): Map<string, string> {
  const m = new Map<string, string>();
  if (v === undefined) return m;
  if (b === 'id' && Array.isArray(v)) for (const x of v) m.set((x as { id: string }).id, JSON.stringify(x));
  else if (b === 'set' && Array.isArray(v)) for (const x of v) m.set(typeof x === 'string' ? x : JSON.stringify(x), '1');
  else if (b === 'obj' && v && typeof v === 'object') for (const [k, x] of Object.entries(v)) m.set(k, JSON.stringify(x));
  else m.set('_', JSON.stringify(v));
  return m;
}

// ---------- Jam: bila setiap rekod berubah ----------
/** [masa logik (ms), masa tempatan diterima/diubah (ms), dipadam 0/1, dari peranti] */
type Tanda = [t: number, s: number, del: 0 | 1, dari?: string];
type Jam = Record<string, Record<string, Tanda>>;
const KUNCI_JAM = PREFIX + '__jam';

let jam: Jam | null = null;
const bacaJam = (): Jam => {
  if (jam) return jam;
  try {
    jam = JSON.parse(localStorage.getItem(KUNCI_JAM) ?? '{}') as Jam;
  } catch {
    jam = {};
  }
  return jam;
};
let tulisJamTertunda = 0;
const simpanJam = () => {
  if (tulisJamTertunda) return;
  tulisJamTertunda = window.setTimeout(() => {
    tulisJamTertunda = 0;
    try {
      localStorage.setItem(KUNCI_JAM, JSON.stringify(bacaJam()));
    } catch {
      /* storan penuh */
    }
  }, 50);
};
/** Baca semula jam dari storan (selepas pulih sandaran). */
export const muatSemulaJam = () => {
  jam = null;
};
export const simpanJamSekarang = () => {
  if (tulisJamTertunda) window.clearTimeout(tulisJamTertunda);
  tulisJamTertunda = 0;
  try {
    localStorage.setItem(KUNCI_JAM, JSON.stringify(bacaJam()));
  } catch {
    /* storan penuh */
  }
};

let jamTerakhir = 0;
/** Masa unik yang sentiasa bertambah (dua perubahan dalam ms yang sama tidak sama). */
const kini = () => (jamTerakhir = Math.max(Date.now(), jamTerakhir + 1));

function jejak(key: string, lama: unknown, baru: unknown) {
  if (!disegerak(key)) return;
  const b = bentukKunci(key, baru ?? lama);
  const a = rekod(b, lama);
  const c = rekod(b, baru);
  const j = bacaJam();
  const tk = (j[key] ??= {});
  let ubah = false;
  for (const [r, v] of c)
    if (a.get(r) !== v) {
      const t = kini();
      tk[r] = [t, t, 0];
      ubah = true;
    }
  for (const r of a.keys())
    if (!c.has(r)) {
      const t = kini();
      tk[r] = [t, t, 1];
      ubah = true;
    }
  if (ubah) simpanJam();
}
daftarPemerhati(jejak);

// ---------- Peranti & pasangan ----------
export interface Peranti {
  id: string;
  nama: string;
}
export interface Pasangan {
  id: string;
  nama: string;
  /** Pasangan sudah ada semua rekod kita yang s ≤ nilai ini (masa tempatan kita). */
  kirimSejak: number;
  /** `sehingga` dari pakej terakhir yang kita terima daripadanya (masa tempatan pasangan). */
  terimaSehingga: number;
  /** Bila terakhir segerak (ISO). */
  terakhir: string;
}

const KUNCI_PERANTI = PREFIX + '__peranti';
const KUNCI_PASANGAN = PREFIX + '__pasangan';

export function peranti(): Peranti {
  try {
    const p = JSON.parse(localStorage.getItem(KUNCI_PERANTI) ?? 'null') as Peranti | null;
    if (p?.id) return p;
  } catch {
    /* buat baru */
  }
  const p = { id: crypto.randomUUID().slice(0, 8), nama: 'Telefon ini' };
  try {
    localStorage.setItem(KUNCI_PERANTI, JSON.stringify(p));
  } catch {
    /* abaikan */
  }
  return p;
}
export function tukarNamaPeranti(nama: string) {
  const p = { ...peranti(), nama: nama.trim().slice(0, 30) || 'Telefon ini' };
  localStorage.setItem(KUNCI_PERANTI, JSON.stringify(p));
  return p;
}
export function senaraiPasangan(): Pasangan[] {
  try {
    return Object.values(JSON.parse(localStorage.getItem(KUNCI_PASANGAN) ?? '{}') as Record<string, Pasangan>).sort((a, b) =>
      b.terakhir.localeCompare(a.terakhir)
    );
  } catch {
    return [];
  }
}
function simpanPasangan(p: Pasangan) {
  let semua: Record<string, Pasangan> = {};
  try {
    semua = JSON.parse(localStorage.getItem(KUNCI_PASANGAN) ?? '{}');
  } catch {
    /* mula baru */
  }
  semua[p.id] = p;
  localStorage.setItem(KUNCI_PASANGAN, JSON.stringify(semua));
}
export function lupakanPasangan(id: string) {
  let semua: Record<string, Pasangan> = {};
  try {
    semua = JSON.parse(localStorage.getItem(KUNCI_PASANGAN) ?? '{}');
  } catch {
    /* tiada */
  }
  delete semua[id];
  localStorage.setItem(KUNCI_PASANGAN, JSON.stringify(semua));
}

// ---------- Pakej segerak ----------
/** [kunci rekod, masa logik, dipadam, nilai JSON] */
type RekodPakej = [r: string, t: number, del: 0 | 1, v?: string];
export interface DataSegerak {
  dari: Peranti;
  untuk?: string;
  /** Masa tempatan pengirim ketika pakej dibuat. */
  sehingga: number;
  /** `sehingga` pakej terakhir yang pengirim terima daripada penerima — pengesahan. */
  terima: number;
  /** Penuh (bukan perubahan sahaja). */
  penuh: boolean;
  data: Record<string, { b: Bentuk; r: RekodPakej[] }>;
}

function bacaMentah(key: string): unknown {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** Bina pakej untuk pasangan (atau penuh jika belum pernah bersegerak). */
export function pakejSegerak(untuk?: string): Pakej & { jenis: 'segerak' } {
  simpanJamSekarang();
  const saya = peranti();
  const p = untuk ? senaraiPasangan().find((x) => x.id === untuk) : undefined;
  const sejak = p?.kirimSejak ?? 0;
  const penuh = sejak === 0;
  const j = bacaJam();
  const data: DataSegerak['data'] = {};
  const kunci = new Set([...semuaKunci().filter(disegerak), ...Object.keys(j).filter(disegerak)]);
  for (const k of kunci) {
    const v = bacaMentah(k);
    const b = bentukKunci(k, v);
    const rek = rekod(b, v);
    const tk = j[k] ?? {};
    const r: RekodPakej[] = [];
    for (const [rid, val] of rek) {
      const tanda = tk[rid];
      if (!penuh && (!tanda || tanda[1] <= sejak)) continue;
      if (tanda?.[3] && tanda[3] === untuk) continue; // datang dari pasangan itu sendiri
      r.push([rid, tanda?.[0] ?? 0, 0, val]);
    }
    // Rekod yang dipadam
    for (const [rid, tanda] of Object.entries(tk)) {
      if (!tanda[2] || rek.has(rid)) continue;
      if (!penuh && tanda[1] <= sejak) continue;
      if (tanda[3] && tanda[3] === untuk) continue;
      r.push([rid, tanda[0], 1]);
    }
    if (r.length) data[k] = { b, r };
  }
  const isi: DataSegerak = { dari: saya, untuk, sehingga: kini(), terima: p?.terimaSehingga ?? 0, penuh, data };
  return bungkus({ jenis: 'segerak', ...isi }) as Pakej & { jenis: 'segerak' };
}

export const bilRekod = (d: DataSegerak) => Object.values(d.data).reduce((n, x) => n + x.r.length, 0);

/** Gunakan rekod pakej pada nilai tempatan. */
function guna(b: Bentuk, lama: unknown, ubah: Map<string, string | null>): unknown {
  if (b === 'nilai') {
    const v = ubah.get('_');
    return v == null ? undefined : JSON.parse(v);
  }
  if (b === 'set') {
    const s = Array.isArray(lama) ? [...(lama as unknown[])] : [];
    const kunciDari = (x: unknown) => (typeof x === 'string' ? x : JSON.stringify(x));
    let hasil = s.filter((x) => ubah.get(kunciDari(x)) !== null);
    for (const [r, v] of ubah) {
      if (v === null || hasil.some((x) => kunciDari(x) === r)) continue;
      let nilai: unknown = r;
      if (r.startsWith('{') || r.startsWith('[')) {
        try {
          nilai = JSON.parse(r);
        } catch {
          /* rentetan biasa */
        }
      }
      hasil = [...hasil, nilai];
    }
    return hasil;
  }
  if (b === 'id') {
    const s = Array.isArray(lama) ? (lama as { id: string }[]) : [];
    const ada = new Set(s.map((x) => x.id));
    const hasil = s.filter((x) => ubah.get(x.id) !== null).map((x) => (ubah.has(x.id) ? JSON.parse(ubah.get(x.id)!) : x));
    const baru = [...ubah].filter(([r, v]) => v !== null && !ada.has(r)).map(([, v]) => JSON.parse(v!));
    return [...hasil, ...baru];
  }
  const o = lama && typeof lama === 'object' && !Array.isArray(lama) ? { ...(lama as Record<string, unknown>) } : {};
  for (const [r, v] of ubah) {
    if (v === null) delete o[r];
    else o[r] = JSON.parse(v);
  }
  return o;
}

export interface HasilSegerak {
  dari: Peranti;
  /** Bilangan rekod yang berubah di telefon ini, ikut label. */
  ubah: Record<string, number>;
  jumlah: number;
  /** Rekod yang telefon ini lebih baru (tidak ditimpa). */
  kekal: number;
}

/** Gabungkan pakej segerak dari telefon lain. */
export function terimaSegerak(d: DataSegerak, pilihan: { simpanPasangan?: boolean } = {}): HasilSegerak {
  const saya = peranti();
  if (d.dari.id === saya.id) throw new Error('Ini kod dari telefon ini sendiri.');
  const j = bacaJam();
  const ubah: Record<string, number> = {};
  let jumlah = 0;
  let kekal = 0;
  const s = kini();
  for (const [k, { b, r }] of Object.entries(d.data)) {
    if (!disegerak(k)) continue;
    const lama = bacaMentah(k);
    const rekLama = rekod(b, lama);
    const tk = (j[k] ??= {});
    const perubahan = new Map<string, string | null>();
    for (const [rid, t, del, v] of r) {
      const tanda = tk[rid];
      const tKita = tanda ? tanda[0] : rekLama.has(rid) ? 0 : -1;
      const sama = del ? !rekLama.has(rid) : rekLama.get(rid) === v;
      const menang = t > tKita || (t === tKita && !sama && d.dari.id > saya.id);
      if (!menang) {
        if (!sama) kekal++;
        continue;
      }
      tk[rid] = [t, s, del, d.dari.id];
      if (sama) continue;
      perubahan.set(rid, del ? null : (v ?? null));
    }
    if (!perubahan.size) continue;
    const baru = guna(b, lama, perubahan);
    if (baru === undefined) {
      tulisStorSenyap(k, '');
    } else tulisStorSenyap(k, baru);
    const label = namaKunci(k);
    ubah[label] = (ubah[label] ?? 0) + perubahan.size;
    jumlah += perubahan.size;
  }
  simpanJamSekarang();
  if (pilihan.simpanPasangan === false) return { dari: d.dari, ubah, jumlah, kekal };
  // Rekod pasangan & pengesahan
  const ada = senaraiPasangan().find((x) => x.id === d.dari.id);
  simpanPasangan({
    id: d.dari.id,
    nama: d.dari.nama,
    // Pasangan mengesahkan dia sudah terima rekod kita sehingga d.terima.
    kirimSejak: Math.max(ada?.kirimSejak ?? 0, d.untuk === saya.id ? d.terima : 0),
    terimaSehingga: Math.max(ada?.terimaSehingga ?? 0, d.sehingga),
    terakhir: new Date().toISOString()
  });
  return { dari: d.dari, ubah, jumlah, kekal };
}

export const adaJam = () => !!localStorage.getItem(KUNCI_JAM);
export const _ujian = { bacaJam, rekod, guna, bentukKunci, bacaStor };
