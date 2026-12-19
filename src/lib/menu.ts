// Perancang menu mingguan: tarikh, waktu makan, isi automatik dan senarai barang.
import type { Bahan, Resepi } from '../data/types';
import { RESEPI, resepiById } from '../data';
import { skalaBahan } from './format';
import { useStored, type ItemSenarai } from './storage';

export type Waktu = 'sarapan' | 'tengahari' | 'petang' | 'malam';
export const WAKTU: { id: Waktu; nama: string }[] = [
  { id: 'sarapan', nama: 'Sarapan' },
  { id: 'tengahari', nama: 'Tengah hari' },
  { id: 'petang', nama: 'Minum petang' },
  { id: 'malam', nama: 'Makan malam' }
];

/** Menu disimpan ikut tarikh: { '2026-12-21': { malam: ['rendang-daging'] } } */
export type Menu = Record<string, Partial<Record<Waktu, string[]>>>;
export const useMenu = () => useStored<Menu>('menu', {});

const HARI = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];

/** Tarikh tempatan → 'YYYY-MM-DD'. */
export function kunci(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function dariKunci(k: string) {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export const tambahHari = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const namaHari = (d: Date) => HARI[d.getDay()];
export const tarikhPendek = (d: Date) => `${d.getDate()} ${BULAN[d.getMonth()]}`;
export const tarikhPenuh = (d: Date) => `${tarikhPendek(d)} ${d.getFullYear()}`;

/** Isnin bagi minggu yang mengandungi tarikh d (minggu bermula Isnin). */
export function isninMinggu(d: Date) {
  const beza = (d.getDay() + 6) % 7;
  return tambahHari(new Date(d.getFullYear(), d.getMonth(), d.getDate()), -beza);
}
export const hariMinggu = (isnin: Date) => Array.from({ length: 7 }, (_, i) => tambahHari(isnin, i));

export function labelMinggu(isnin: Date) {
  const ahad = tambahHari(isnin, 6);
  return isnin.getMonth() === ahad.getMonth()
    ? `${isnin.getDate()}–${ahad.getDate()} ${BULAN[ahad.getMonth()]}`
    : `${tarikhPendek(isnin)} – ${tarikhPendek(ahad)}`;
}

/** Bilangan hari berpantang (1–44) jika tarikh bersalin disimpan, selain itu null. */
export function hariPantang(lahir: string, hariIni = new Date()) {
  if (!lahir) return null;
  const n = Math.floor((dariKunci(kunci(hariIni)).getTime() - dariKunci(lahir).getTime()) / 86400000) + 1;
  return n >= 1 && n <= 44 ? n : null;
}

// ---------- Kumpulan resepi untuk isi automatik ----------
const SARAPAN = new Set([
  'nasi-lemak', 'roti-canai', 'thosai', 'capati', 'pau-ayam', 'nasi-goreng-kampung', 'nasi-goreng-cina',
  'mi-goreng-mamak', 'bihun-goreng-anak', 'pancake-pisang', 'sandwich-telur', 'murtabak-ayam',
  'siu-mai-ayam', 'bubur-nasi-ikan-halia', 'kuah-dal', 'nasi-dagang', 'nasi-kerabu', 'mee-rebus',
  'laksa-sarawak', 'onigiri-tuna', 'tamagoyaki'
]);
const SAYUR = new Set(['sayur-lemak-labu', 'bayam-masak-air', 'sawi-tumis-halia', 'sup-sayur-campur', 'sayur-campur-sos-tiram', 'telur-tomato',
  'kailan-ikan-masin', 'somtam', 'sup-miso']);
const SAYUR_PANTANG = ['bayam-masak-air', 'sawi-tumis-halia', 'sup-sayur-campur'];
const MINUMAN = new Set(['teh-tarik', 'air-halia-kurma']);
/** Kategori untuk hidangan utama tengah hari / malam. */
const KAT_LAUK = new Set(['melayu', 'berpantang', 'mamak-india', 'cina-halal', 'negeri', 'thai', 'jepun', 'barat']);
/** Sampingan / snek / manisan — bukan lauk utama. */
const BUKAN_LAUK = new Set(['kentang-goreng', 'sup-cendawan', 'chawanmushi', 'pulut-mangga', 'hinava']);
/** Snek atau manisan yang sesuai untuk minum petang. */
const PETANG_LAIN = new Set(['rojak-mamak', 'pulut-mangga', 'kentang-goreng', 'onigiri-tuna', 'satay-ayam', 'chawanmushi']);

/** Resepi yang sesuai untuk satu waktu (untuk cadangan dalam pemilih). */
export function sesuaiUntuk(r: Resepi, w: Waktu) {
  if (w === 'sarapan') return SARAPAN.has(r.id) || (r.kategori === 'bayi-anak' && (r.umurMin ?? 0) >= 12);
  if (w === 'petang') return r.kategori === 'kuih' || r.kategori === 'pencuci-mulut' || MINUMAN.has(r.id) || PETANG_LAIN.has(r.id);
  return KAT_LAUK.has(r.kategori) && !MINUMAN.has(r.id) && !BUKAN_LAUK.has(r.id) && !['roti-canai', 'thosai', 'capati'].includes(r.id);
}

const kocok = <T,>(l: T[]) => {
  const a = [...l];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * Isi waktu tengah hari & malam yang masih kosong untuk 7 hari.
 * Satu lauk utama setiap waktu, ditambah satu sayur pada waktu malam.
 * Mod berpantang: lauk dan sayur dari kategori Ibu Berpantang sahaja.
 */
export function isiAutomatik(menu: Menu, hari: Date[], opsyen: { pantang: boolean; sarapan: boolean }): Menu {
  const sudahAda = new Set(hari.flatMap((d) => Object.values(menu[kunci(d)] ?? {}).flat()));
  const lauk = RESEPI.filter(
    (r) =>
      !SAYUR.has(r.id) &&
      !MINUMAN.has(r.id) &&
      !SARAPAN.has(r.id) &&
      !BUKAN_LAUK.has(r.id) &&
      (opsyen.pantang ? r.kategori === 'berpantang' : KAT_LAUK.has(r.kategori) && r.kategori !== 'berpantang')
  ).map((r) => r.id);
  const sayur = opsyen.pantang ? SAYUR_PANTANG : [...SAYUR];
  const sarapan = [...SARAPAN].filter((id) => !opsyen.pantang || resepiById(id)?.pedas === 0);

  // Barisan giliran: elak ulang dalam minggu yang sama selagi boleh
  const barisan = (pool: string[]) => {
    let q = kocok(pool.filter((id) => !sudahAda.has(id)));
    return () => {
      if (!q.length) q = kocok(pool);
      return q.shift()!;
    };
  };
  const ambilLauk = barisan(lauk);
  const ambilSayur = barisan(sayur);
  const ambilSarapan = barisan(sarapan);

  const baru: Menu = { ...menu };
  for (const d of hari) {
    const k = kunci(d);
    const hariIni = { ...(baru[k] ?? {}) };
    if (opsyen.sarapan && !hariIni.sarapan?.length) hariIni.sarapan = [ambilSarapan()];
    if (!hariIni.tengahari?.length) hariIni.tengahari = [ambilLauk()];
    if (!hariIni.malam?.length) hariIni.malam = [ambilLauk(), ambilSayur()];
    baru[k] = hariIni;
  }
  return baru;
}

// ---------- Senarai barang dari menu ----------
const AIR = /^air( suam| mendidih| ais| sejuk| panas| kosong| rebusan.*| asam jawa)?$/;
const STOK_DAPUR =
  /^(garam|gula( pasir| halus)?$|minyak( masak| bijan| untuk)|minyak$|lada (putih|hitam)|tepung jagung|serbuk (kunyit|cili)|kicap|sos (tiram|tomato|cili)|cuka)/;

const singkat = (n: string) => n.replace(/\s*\(.*\)$/, '');

/**
 * Gabungkan bahan semua resepi dalam menu: bahan sama (nama + unit) dijumlahkan.
 * Pulangkan dua kumpulan untuk halaman Senarai Barang.
 */
export function senaraiDariMenu(menu: Menu, hari: Date[], namaKumpulan: string): ItemSenarai[] {
  const kira = new Map<string, { b: Bahan; qty?: number; resepi: Set<string> }>();
  for (const d of hari) {
    for (const ids of Object.values(menu[kunci(d)] ?? {})) {
      for (const id of ids ?? []) {
        const r = resepiById(id);
        if (!r) continue;
        for (const b of r.bahan.flatMap((k) => k.bahan)) {
          const nama = b.nama.trim().toLowerCase();
          if (AIR.test(nama)) continue;
          const k = `${nama}|${b.unit ?? ''}`;
          const ada = kira.get(k);
          if (ada) {
            if (b.qty != null) ada.qty = (ada.qty ?? 0) + b.qty;
            ada.resepi.add(r.nama);
          } else kira.set(k, { b, qty: b.qty, resepi: new Set([r.nama]) });
        }
      }
    }
  }
  const beli: ItemSenarai[] = [];
  const stok: ItemSenarai[] = [];
  for (const { b, qty, resepi } of [...kira.values()].sort((x, y) => x.b.nama.localeCompare(y.b.nama, 'ms'))) {
    const nama = b.nama.trim().toLowerCase();
    const r = [...resepi];
    const untuk = r.length === 1 ? singkat(r[0]) : r.length <= 3 ? r.map(singkat).join(', ') : `${r.length} resepi`;
    const teks = `${skalaBahan({ ...b, qty }, 1)} · ${untuk}`;
    const item = { id: crypto.randomUUID(), teks, siap: false };
    if (STOK_DAPUR.test(nama)) stok.push({ ...item, resepi: 'Semak stok dapur' });
    else beli.push({ ...item, resepi: namaKumpulan });
  }
  return [...beli, ...stok];
}

export const bilanganHidangan = (menu: Menu, hari: Date[]) =>
  hari.reduce((n, d) => n + Object.values(menu[kunci(d)] ?? {}).reduce((m, l) => m + (l?.length ?? 0), 0), 0);
