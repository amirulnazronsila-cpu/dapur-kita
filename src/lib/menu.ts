// Perancang menu mingguan: tarikh, waktu makan, isi automatik dan senarai barang.
import type { Bahan, Resepi } from '../data/types';
import { RESEPI, resepiById } from '../data';
import { skalaBahan } from './format';
import { useStored, type ItemSenarai } from './storage';
import { dalamRamadan } from './musim';

export type Waktu = 'sarapan' | 'tengahari' | 'petang' | 'malam' | 'sahur' | 'berbuka' | 'moreh' | 'bekal';
export interface InfoWaktu {
  id: Waktu;
  nama: string;
}
export const WAKTU: InfoWaktu[] = [
  { id: 'sarapan', nama: 'Sarapan' },
  { id: 'tengahari', nama: 'Tengah hari' },
  { id: 'petang', nama: 'Minum petang' },
  { id: 'malam', nama: 'Makan malam' }
];
/** Waktu makan dalam bulan Ramadan. */
export const WAKTU_RAMADAN: InfoWaktu[] = [
  { id: 'sahur', nama: 'Sahur' },
  { id: 'berbuka', nama: 'Berbuka' },
  { id: 'moreh', nama: 'Moreh' }
];
/** Bekal tadika (Isnin–Jumaat) — dipapar bila ada isi atau resepi sesuai bekal. */
export const WAKTU_BEKAL: InfoWaktu = { id: 'bekal', nama: 'Bekal anak' };
/** Semua waktu ikut susunan hari — untuk paparan & teks kongsi. */
export const WAKTU_SEMUA: InfoWaktu[] = [
  WAKTU_RAMADAN[0],
  WAKTU[0],
  WAKTU_BEKAL,
  WAKTU[1],
  WAKTU[2],
  WAKTU_RAMADAN[1],
  WAKTU[3],
  WAKTU_RAMADAN[2]
];
export const namaWaktu = (w: Waktu) => WAKTU_SEMUA.find((x) => x.id === w)?.nama ?? w;

/**
 * Waktu yang dipapar untuk satu hari dalam perancang: Sahur/Berbuka/Moreh dalam Ramadan,
 * selain itu waktu biasa. Waktu lain yang sudah ada isi tetap dipapar supaya tiada yang hilang.
 */
export function waktuHari(k: string, menu?: Menu, opsyen?: { bekal?: boolean }): InfoWaktu[] {
  const ramadan = dalamRamadan(k);
  const utama = ramadan ? WAKTU_RAMADAN : WAKTU;
  const bekal = opsyen?.bekal && hariSekolah(k);
  return WAKTU_SEMUA.filter((w) => utama.includes(w) || (bekal && w === WAKTU_BEKAL) || (menu?.[k]?.[w.id]?.length ?? 0) > 0);
}

/** Isnin–Jumaat. */
export const hariSekolah = (k: string) => {
  const h = dariKunci(k).getDay();
  return h >= 1 && h <= 5;
};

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
  'laksa-sarawak', 'onigiri-tuna', 'tamagoyaki', 'aloo-paratha'
]);
const SAYUR = new Set(['kangkung-goreng-belacan', 'sayur-lemak-labu', 'bayam-masak-air', 'sawi-tumis-halia', 'sup-sayur-campur', 'sayur-campur-sos-tiram', 'telur-tomato',
  'kailan-ikan-masin', 'somtam', 'sup-miso', 'aloo-gobi', 'palak-paneer', 'fattoush', 'tabbouleh']);
// Fasa 22: semua lauk bertanda sayur juga boleh jadi sayur waktu malam
for (const r of RESEPI) if (r.jenisLauk === 'sayur') SAYUR.add(r.id);
const SAYUR_PANTANG = ['bayam-masak-air', 'sawi-tumis-halia', 'sup-sayur-campur'];
const MINUMAN = new Set(['teh-tarik', 'air-halia-kurma']);
/** Kategori untuk hidangan utama tengah hari / malam. */
const KAT_LAUK = new Set(['melayu', 'cepat', 'berpantang', 'mamak-india', 'cina-halal', 'negeri', 'thai', 'jepun', 'korea', 'arab', 'indonesia', 'barat', 'ramadan', 'eropah', 'greek-turki', 'mexico', 'vietnam', 'india-utara', 'anime', 'sihat', 'laut']);
/** Sampingan / snek / manisan — bukan lauk utama. */
const BUKAN_LAUK = new Set([
  // Fasa 24: Vietnam & India Utara — snek, roti, nasi kosong & manisan
  'goi-cuon', 'cha-gio', 'naan-kuali', 'aloo-paratha', 'paneer-rumah', 'nasi-jeera-raita', 'gulab-jamun', 'kheer',
  'haemul-pajeon', 'gyeran-jjim', 'hotteok', 'baba-ghanoush', 'ful-medames', 'umm-ali', 'basbousa', 'pempek-palembang', 'martabak-manis', 'perkedel-kentang',
  // Fasa 20: manisan, snek & sampingan antarabangsa
  'churros', 'baklava', 'dorayaki', 'hanami-dango', 'melon-pan', 'crepe', 'nachos-guacamole', 'spanakopita', 'tortilla-espanola', 'menemen', 'bacon-telur-howl', 'gyoza-ayam',
  'kentang-goreng', 'sup-cendawan', 'chawanmushi', 'pulut-mangga', 'hinava', 'hummus', 'falafel', 'tteokbokki', 'telur-balado']);
/** Resepi Cepat & Mudah yang bukan hidangan utama (persediaan, snek, sampingan). */
const BUKAN_LAUK_CEPAT = new Set(['rempah-asas-beku', 'sambal-tumis-balang', 'stok-ayam-asas', 'ayam-perap-beku', 'kek-pisang-periuk-nasi',
  'cekodok-pisang', 'kentang-wedges-af', 'roti-pizza-mini', 'wrap-ayam', 'bebola-daging-beku']);
/** Snek atau manisan yang sesuai untuk minum petang. */
const PETANG_LAIN = new Set(['cekodok-pisang', 'kek-pisang-periuk-nasi', 'roti-pizza-mini', 'kentang-wedges-af', 'rojak-mamak', 'pulut-mangga', 'kentang-goreng', 'onigiri-tuna', 'satay-ayam', 'chawanmushi', 'falafel', 'tteokbokki', 'ayam-goreng-korea',
  'goi-cuon', 'cha-gio', 'aloo-paratha', 'gulab-jamun', 'kheer',
  'haemul-pajeon', 'hotteok', 'umm-ali', 'basbousa', 'pempek-palembang', 'martabak-manis', 'perkedel-kentang']);

// Ramadan: juadah berbuka & minuman, dan lauk yang mengenyangkan untuk sahur
const JUADAH_LAIN = new Set(['murtabak-ayam', 'falafel', 'shorbat-adas', 'hummus', 'cucur-udang', 'karipap-kentang', 'apam-balik', 'satay-ayam', 'ayam-percik', 'onde-onde',
  'seri-muka', 'kuih-lapis', 'kuih-ketayap', 'bingka-ubi-kayu', 'cendol', 'bubur-kacang-hijau', 'bubur-cha-cha', 'agar-agar-santan', 'sago-gula-melaka',
  'cha-gio', 'gulab-jamun', 'kheer', 'umm-ali', 'basbousa', 'martabak-manis', 'pempek-palembang']);
const MINUMAN_BUKA = new Set(['sirap-bandung', 'air-mata-kucing', 'milkshake-kurma', 'teh-tarik', 'air-halia-kurma']);
const SAHUR_LAIN = new Set(['nasi-goreng-kampung', 'sup-ayam', 'bubur-nasi-ikan-halia', 'telur-dadar-sayur', 'ikan-goreng-kunyit', 'ayam-masak-halia',
  'ikan-masak-kicap-halia', 'sup-sayur-campur', 'kurma-ayam', 'ayam-masak-merah', 'nasi-goreng-cina', 'telur-tomato', 'ikan-kukus-halia', 'shorbat-adas', 'samgyetang']);
/** Resepi sedia ada yang sesuai untuk bekal tadika. */
export const BEKAL_LAIN = new Set(['sandwich-telur', 'onigiri-tuna', 'nuget-ayam', 'bihun-goreng-anak', 'pancake-pisang', 'muffin-pisang',
  'tamagoyaki', 'nasi-goreng-cina', 'telur-dadar-sayur', 'karipap-kentang', 'pau-ayam', 'ayam-goreng-madu',
  'aloo-paratha', 'kimbap', 'perkedel-kentang', 'roti-sosej-ayam', 'muffin-coklat', 'roti-sandwich', 'roti-kelapa']);
/** Fasa 18: minuman (kategori Minuman atau ditanda `minuman`). */
const minuman = (r: Resepi) => r.kategori === 'minuman' || !!r.minuman || MINUMAN.has(r.id) || MINUMAN_BUKA.has(r.id);
const juadah = (r: Resepi) => (r.musim === 'berbuka' && !MINUMAN_BUKA.has(r.id)) || JUADAH_LAIN.has(r.id);

/** Resepi yang sesuai untuk satu waktu (untuk cadangan dalam pemilih). */
export function sesuaiUntuk(r: Resepi, w: Waktu): boolean {
  if (w === 'bekal') return !!r.cara?.includes('bekal') || BEKAL_LAIN.has(r.id);
  if (w === 'sahur') return r.musim === 'sahur' || SAHUR_LAIN.has(r.id);
  if (w === 'berbuka') return juadah(r) || minuman(r) || r.musim === 'raya' || sesuaiUntuk(r, 'malam');
  if (w === 'moreh') return juadah(r) || minuman(r) || r.kategori === 'kuih' || r.kategori === 'bakeri' || r.kategori === 'pencuci-mulut' || r.musim === 'kuih-raya';
  // Ful medames: boleh dipilih sendiri, tetapi tidak pernah diisi automatik (kacang fava bahaya jika ada G6PD)
  // Koleksi 500: boleh dipilih sendiri, tetapi tidak pernah diisi automatik (telur kuning cair, makanan berat & hidangan istimewa)
  if (w === 'sarapan') return SARAPAN.has(r.id) || r.kategori === 'telur' || r.id === 'ful-medames' || (minuman(r) && r.minuman !== 'tradisional') || (r.kategori === 'bayi-anak' && (r.umurMin ?? 0) >= 12);
  if (w === 'petang') return r.kategori === 'kuih' || !!r.jenisKuih || r.kategori === 'bakeri' || r.kategori === 'pencuci-mulut' || minuman(r) || PETANG_LAIN.has(r.id) || ['corn-dog-mozzarella', 'kentang-banjir-keju', 'lava-coklat'].includes(r.id);
  if (r.kategori === 'puas-hati' || r.kategori === 'fine-dining') return !['corn-dog-mozzarella', 'kentang-banjir-keju', 'lava-coklat'].includes(r.id);
  return laukUtama(r) && !['roti-canai', 'thosai', 'capati'].includes(r.id);
}

/** Lauk utama: bukan minuman, kuih, sampingan, nasi impit/kuah, atau biskut raya. */
function laukUtama(r: Resepi) {
  if (!KAT_LAUK.has(r.kategori) || minuman(r) || BUKAN_LAUK.has(r.id)) return false;
  if (r.kategori === 'ramadan') return r.lauk === true;
  if (r.kategori === 'cepat') return !BUKAN_LAUK_CEPAT.has(r.id);
  return true;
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
      !SARAPAN.has(r.id) &&
      laukUtama(r) &&
      (opsyen.pantang ? r.kategori === 'berpantang' : r.kategori !== 'berpantang')
  ).map((r) => r.id);
  const sahur = RESEPI.filter((r) => sesuaiUntuk(r, 'sahur')).map((r) => r.id);
  const kuihBuka = RESEPI.filter(juadah).map((r) => r.id);
  // Berbuka: air bazar, jus & smoothie (tanpa kafein supaya mudah tidur untuk tarawih & sahur)
  const minum = RESEPI.filter((r) => minuman(r) && !r.kafein && r.minuman !== 'susu-panas').map((r) => r.id);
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
  const ambilSahur = barisan(sahur);
  const ambilJuadah = barisan(kuihBuka);
  const ambilMinum = barisan(minum);

  const baru: Menu = { ...menu };
  for (const d of hari) {
    const k = kunci(d);
    const hariIni = { ...(baru[k] ?? {}) };
    if (dalamRamadan(k)) {
      // Sahur: satu lauk mengenyangkan. Berbuka: lauk, sayur, satu juadah & satu minuman.
      if (!hariIni.sahur?.length) hariIni.sahur = [ambilSahur()];
      if (!hariIni.berbuka?.length) hariIni.berbuka = [ambilLauk(), ambilSayur(), ambilJuadah(), ambilMinum()];
      baru[k] = hariIni;
      continue;
    }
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
 * Gabungkan bahan beberapa resepi: bahan sama (nama + unit) dijumlahkan.
 * `kali` = gandaan resepi (1 = seperti resepi; 2 = dua kali ganda).
 * Garam, gula, minyak, kicap dan sos diasingkan ke kumpulan "Semak stok dapur".
 */
export function gabungBahan(senarai: { r: Resepi; kali: number }[], namaKumpulan: string): ItemSenarai[] {
  const kira = new Map<string, { b: Bahan; qty?: number; resepi: Set<string> }>();
  for (const { r, kali } of senarai) {
    for (const b of r.bahan.flatMap((k) => k.bahan)) {
      const nama = b.nama.trim().toLowerCase();
      if (AIR.test(nama)) continue;
      const k = `${nama}|${b.unit ?? ''}`;
      const q = b.qty != null ? b.qty * kali : undefined;
      const ada = kira.get(k);
      if (ada) {
        if (q != null) ada.qty = (ada.qty ?? 0) + q;
        ada.resepi.add(r.nama);
      } else kira.set(k, { b, qty: q, resepi: new Set([r.nama]) });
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

/** Senarai barang untuk semua hidangan dalam menu beberapa hari. */
export function senaraiDariMenu(menu: Menu, hari: Date[], namaKumpulan: string): ItemSenarai[] {
  const l: { r: Resepi; kali: number }[] = [];
  for (const d of hari)
    for (const ids of Object.values(menu[kunci(d)] ?? {}))
      for (const id of ids ?? []) {
        const r = resepiById(id);
        if (r) l.push({ r, kali: 1 });
      }
  return gabungBahan(l, namaKumpulan);
}

export const bilanganHidangan = (menu: Menu, hari: Date[]) =>
  hari.reduce((n, d) => n + Object.values(menu[kunci(d)] ?? {}).reduce((m, l) => m + (l?.length ?? 0), 0), 0);
