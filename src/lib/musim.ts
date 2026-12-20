// Musim Ramadan, Syawal & Aidiladha: tarikh, kiraan hari dan anggaran waktu solat.
// Tarikh rasmi diumumkan oleh Penyimpan Mohor Besar Raja-Raja selepas rukyah —
// tarikh di bawah ialah anggaran dan boleh dikemas kini dalam aplikasi.
import { bacaStor, useStored } from './storage';
import { dariKunci, kunci, tambahHari } from './menu';

export interface TarikhMusim {
  /** 1 Ramadan */
  ramadan: string;
  /** 1 Syawal (Hari Raya Aidilfitri). Ramadan berakhir sehari sebelumnya. */
  syawal: string;
  /** 10 Zulhijjah (Hari Raya Aidiladha) */
  aidiladha: string;
  /** Tahun Hijrah untuk paparan */
  hijrah: number;
}

export const TARIKH_ANGGARAN: TarikhMusim = { ramadan: '2027-02-08', syawal: '2027-03-10', aidiladha: '2027-05-17', hijrah: 1448 };

const KUNCI_MUSIM = 'musim';
export const useMusim = () => useStored<TarikhMusim>(KUNCI_MUSIM, TARIKH_ANGGARAN);
export const bacaMusim = () => bacaStor<TarikhMusim>(KUNCI_MUSIM, TARIKH_ANGGARAN);
export const sudahUbah = (m: TarikhMusim) =>
  m.ramadan !== TARIKH_ANGGARAN.ramadan || m.syawal !== TARIKH_ANGGARAN.syawal || m.aidiladha !== TARIKH_ANGGARAN.aidiladha;

const hariAntara = (a: string, b: string) => Math.round((dariKunci(b).getTime() - dariKunci(a).getTime()) / 86400000);

/** Hari ke berapa Ramadan (1–30) untuk tarikh k, atau null jika bukan Ramadan. */
export function hariRamadan(k: string, m: TarikhMusim = bacaMusim()) {
  if (k < m.ramadan || k >= m.syawal) return null;
  return hariAntara(m.ramadan, k) + 1;
}
export const bilanganHariRamadan = (m: TarikhMusim) => hariAntara(m.ramadan, m.syawal);
export const dalamRamadan = (k: string, m?: TarikhMusim) => hariRamadan(k, m) != null;

export type Fasa =
  | { jenis: 'sebelum-ramadan'; lagi: number }
  | { jenis: 'ramadan'; hari: number; jumlah: number; lagiRaya: number }
  | { jenis: 'syawal'; hari: number }
  | { jenis: 'sebelum-aidiladha'; lagi: number }
  | { jenis: 'aidiladha'; hari: number }
  | { jenis: 'luar' };

/** Di mana kita sekarang dalam musim. Paparan bermula 75 hari sebelum Ramadan. */
export function fasaMusim(hariIni = new Date(), m: TarikhMusim = bacaMusim()): Fasa {
  const k = kunci(hariIni);
  const keRamadan = hariAntara(k, m.ramadan);
  if (keRamadan > 0) return keRamadan <= 75 ? { jenis: 'sebelum-ramadan', lagi: keRamadan } : { jenis: 'luar' };
  const r = hariRamadan(k, m);
  if (r != null) return { jenis: 'ramadan', hari: r, jumlah: bilanganHariRamadan(m), lagiRaya: hariAntara(k, m.syawal) };
  const syawal = hariAntara(m.syawal, k) + 1;
  if (syawal <= 30) return { jenis: 'syawal', hari: syawal };
  const keHaji = hariAntara(k, m.aidiladha);
  if (keHaji > 0) return { jenis: 'sebelum-aidiladha', lagi: keHaji };
  if (keHaji > -4) return { jenis: 'aidiladha', hari: 1 - keHaji };
  return { jenis: 'luar' };
}

export const tarikhPanjang = (k: string) =>
  dariKunci(k).toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const tarikhSederhana = (k: string) => dariKunci(k).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long' });
export { tambahHari };

// ---------------------------------------------------------------------------
// Anggaran waktu solat (Subuh 20°, Isyak 18° — kaedah JAKIM), dikira dalam telefon.
// Tiada internet diperlukan. Ketepatan biasanya dalam lingkungan 1–2 minit;
// sentiasa ikut azan masjid atau e-Solat JAKIM untuk waktu rasmi.

export interface Zon {
  id: string;
  nama: string;
  negeri: string;
  lat: number;
  lng: number;
}

export const ZON: Zon[] = [
  { id: 'kangar', nama: 'Kangar', negeri: 'Perlis', lat: 6.4414, lng: 100.1986 },
  { id: 'alor-setar', nama: 'Alor Setar', negeri: 'Kedah', lat: 6.1248, lng: 100.3678 },
  { id: 'george-town', nama: 'George Town', negeri: 'Pulau Pinang', lat: 5.4141, lng: 100.3288 },
  { id: 'ipoh', nama: 'Ipoh', negeri: 'Perak', lat: 4.5975, lng: 101.0901 },
  { id: 'kuala-lumpur', nama: 'Kuala Lumpur', negeri: 'Wilayah Persekutuan', lat: 3.139, lng: 101.6869 },
  { id: 'putrajaya', nama: 'Putrajaya', negeri: 'Wilayah Persekutuan', lat: 2.9264, lng: 101.6964 },
  { id: 'shah-alam', nama: 'Shah Alam', negeri: 'Selangor', lat: 3.0733, lng: 101.5185 },
  { id: 'seremban', nama: 'Seremban', negeri: 'Negeri Sembilan', lat: 2.7258, lng: 101.9424 },
  { id: 'melaka', nama: 'Bandar Melaka', negeri: 'Melaka', lat: 2.1896, lng: 102.2501 },
  { id: 'johor-bahru', nama: 'Johor Bahru', negeri: 'Johor', lat: 1.4927, lng: 103.7414 },
  { id: 'kuantan', nama: 'Kuantan', negeri: 'Pahang', lat: 3.8077, lng: 103.326 },
  { id: 'kuala-terengganu', nama: 'Kuala Terengganu', negeri: 'Terengganu', lat: 5.3302, lng: 103.1408 },
  { id: 'kota-bharu', nama: 'Kota Bharu', negeri: 'Kelantan', lat: 6.1254, lng: 102.2381 },
  { id: 'kota-kinabalu', nama: 'Kota Kinabalu', negeri: 'Sabah', lat: 5.9804, lng: 116.0735 },
  { id: 'sandakan', nama: 'Sandakan', negeri: 'Sabah', lat: 5.8402, lng: 118.1179 },
  { id: 'tawau', nama: 'Tawau', negeri: 'Sabah', lat: 4.2448, lng: 117.8912 },
  { id: 'kuching', nama: 'Kuching', negeri: 'Sarawak', lat: 1.5535, lng: 110.3593 },
  { id: 'miri', nama: 'Miri', negeri: 'Sarawak', lat: 4.3995, lng: 113.9914 },
  { id: 'labuan', nama: 'Labuan', negeri: 'Wilayah Persekutuan', lat: 5.2831, lng: 115.2308 }
];

export const useZon = () => useStored<string>('zon-solat', 'kuala-lumpur');
export const zonById = (id: string) => ZON.find((z) => z.id === id) ?? ZON[4];

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const fix = (a: number, b: number) => {
  const x = a - b * Math.floor(a / b);
  return x < 0 ? x + b : x;
};

function julian(y: number, m: number, d: number) {
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

function posisiMatahari(jd: number) {
  const D = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * D, 360);
  const q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360);
  const e = 23.439 - 0.00000036 * D;
  const RA = deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15;
  const eqt = q / 15 - fix(RA, 24);
  const decl = deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L))));
  return { decl, eqt };
}

export interface WaktuSolat {
  imsak: Date;
  subuh: Date;
  syuruk: Date;
  zohor: Date;
  maghrib: Date;
  isyak: Date;
}

/**
 * Anggaran waktu solat untuk satu tarikh tempatan di zon Malaysia (UTC+8).
 * Ihtiyati 2 minit ditambah seperti amalan JAKIM; imsak = 10 minit sebelum Subuh.
 */
export function waktuSolat(tarikh: Date, zon: Zon): WaktuSolat {
  const y = tarikh.getFullYear();
  const mo = tarikh.getMonth() + 1;
  const d = tarikh.getDate();
  const jd = julian(y, mo, d) - zon.lng / (15 * 24);
  const lat = rad(zon.lat);

  const tengah = (t: number) => fix(12 - posisiMatahari(jd + t / 24).eqt, 24);
  const sudut = (angle: number, t: number, sebelum: boolean) => {
    const { decl } = posisiMatahari(jd + t / 24);
    const dc = rad(decl);
    const T = deg(Math.acos((-Math.sin(rad(angle)) - Math.sin(dc) * Math.sin(lat)) / (Math.cos(dc) * Math.cos(lat)))) / 15;
    const n = tengah(t);
    return n + (sebelum ? -T : T);
  };

  // Dua pusingan untuk ketepatan
  let jam = { subuh: 5, syuruk: 6, zohor: 12, maghrib: 18, isyak: 18 };
  for (let i = 0; i < 2; i++) {
    jam = {
      subuh: sudut(20, jam.subuh, true),
      syuruk: sudut(0.833, jam.syuruk, true),
      zohor: tengah(jam.zohor),
      maghrib: sudut(0.833, jam.maghrib, false),
      isyak: sudut(18, jam.isyak, false)
    };
  }
  const anjak = 8 - zon.lng / 15;
  const keTarikh = (h: number, tambahMinit: number) => {
    const minit = Math.ceil((h + anjak) * 60 + tambahMinit);
    return new Date(y, mo - 1, d, 0, minit);
  };
  const subuh = keTarikh(jam.subuh, 2);
  return {
    imsak: new Date(subuh.getTime() - 10 * 60000),
    subuh,
    syuruk: keTarikh(jam.syuruk, -2),
    zohor: keTarikh(jam.zohor, 2),
    maghrib: keTarikh(jam.maghrib, 2),
    isyak: keTarikh(jam.isyak, 2)
  };
}

export const jamMinit = (d: Date) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
/** Jam 12 tanpa am/pm — konteks (Subuh, Maghrib) sudah jelas. */
export const jam12 = (d: Date) => `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`;

/** "2 jam 13 minit" */
export function bakiMasa(ms: number) {
  const minit = Math.max(0, Math.ceil(ms / 60000));
  const j = Math.floor(minit / 60);
  const m = minit % 60;
  return j ? `${j} jam${m ? ` ${m} minit` : ''}` : `${m} minit`;
}
