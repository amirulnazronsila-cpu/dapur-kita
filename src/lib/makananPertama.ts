// Catatan Makanan Pertama bayi — disimpan dalam telefon ini.
import { ALAHAN, MAKANAN, makananById, type MakananPertama } from '../data/makananPertama';
import { useStored } from './storage';

export type Rasa = 'suka' | 'biasa' | 'tak-suka';
export type Reaksi = 'tiada' | 'ringan' | 'teruk';

export interface Catatan {
  id: string;
  makanan: string;
  /** YYYY-MM-DD */
  tarikh: string;
  rasa: Rasa;
  reaksi: Reaksi;
  nota?: string;
}

export const KUNCI_MAKANAN_PERTAMA = 'makanan-pertama';
export const useCatatan = () => useStored<Catatan[]>(KUNCI_MAKANAN_PERTAMA, []);
export const useTarikhLahir = () => useStored<string>('tarikhLahirBayi', '');

export const RASA: { id: Rasa; nama: string }[] = [
  { id: 'suka', nama: 'Suka' },
  { id: 'biasa', nama: 'Biasa' },
  { id: 'tak-suka', nama: 'Tak suka' }
];
export const REAKSI: { id: Reaksi; nama: string; ket: string }[] = [
  { id: 'tiada', nama: 'Tiada reaksi', ket: 'Bayi seperti biasa' },
  { id: 'ringan', nama: 'Ada tanda ringan', ket: 'Ruam, bintat, bengkak bibir/mata, muntah' },
  { id: 'teruk', nama: 'Teruk', ket: 'Sukar bernafas, batuk berterusan, pucat & lembik' }
];

const pad = (n: number) => String(n).padStart(2, '0');
export const kunciTarikh = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dariKunciTarikh = (k: string) => new Date(k + 'T00:00:00');
export const bezaHariTarikh = (dari: string, ke: Date = new Date()) =>
  Math.round((dariKunciTarikh(kunciTarikh(ke)).getTime() - dariKunciTarikh(dari).getTime()) / 86400000);

/** Umur dalam bulan penuh dan baki hari. */
export function kiraUmur(lahir: Date, kini = new Date()) {
  let bulan = (kini.getFullYear() - lahir.getFullYear()) * 12 + (kini.getMonth() - lahir.getMonth());
  if (kini.getDate() < lahir.getDate()) bulan--;
  const tanda = new Date(lahir);
  tanda.setMonth(lahir.getMonth() + bulan);
  const hari = Math.floor((kini.getTime() - tanda.getTime()) / 86400000);
  return { bulan, hari };
}

export const teksUmur = (u: { bulan: number; hari: number }) =>
  u.bulan >= 24 ? `${Math.floor(u.bulan / 12)} tahun ${u.bulan % 12} bulan` : u.bulan === 0 ? `${u.hari} hari` : `${u.bulan} bulan ${u.hari} hari`;

/** Tarikh bayi genap 6 bulan. */
export const enamBulan = (lahir: Date) => new Date(lahir.getFullYear(), lahir.getMonth() + 6, lahir.getDate());

export function lahirSah(k: string): Date | null {
  if (!k) return null;
  const d = dariKunciTarikh(k);
  return isNaN(d.getTime()) || d.getTime() > Date.now() ? null : d;
}

export interface StatusMakanan {
  m: MakananPertama;
  kali: number;
  /** Kali diberi tanpa sebarang reaksi. */
  selamat: number;
  /** Ada sekurang-kurangnya satu reaksi alahan. */
  reaksi: Reaksi | null;
  terakhir?: string;
  rasa?: Rasa;
}

export function statusMakanan(id: string, log: Catatan[]): StatusMakanan {
  const m = makananById(id)!;
  const c = log.filter((x) => x.makanan === id).sort((a, b) => a.tarikh.localeCompare(b.tarikh));
  const teruk = c.some((x) => x.reaksi === 'teruk');
  const ringan = c.some((x) => x.reaksi === 'ringan');
  return {
    m,
    kali: c.length,
    selamat: c.filter((x) => x.reaksi === 'tiada').length,
    reaksi: teruk ? 'teruk' : ringan ? 'ringan' : null,
    terakhir: c.at(-1)?.tarikh,
    rasa: c.at(-1)?.rasa
  };
}

/** Langkah alahan: 0 belum, 1 = cuba pertama (¼ sudu teh), 2 = kali kedua (lebih sikit), 3 = sudah kenal. */
export const langkahAlahan = (s: StatusMakanan) => (s.reaksi ? 0 : Math.min(3, s.selamat));

export const LANGKAH_ALAHAN = [
  'Belum dicuba',
  'Cuba pertama — ¼ sudu teh',
  'Kali kedua — ½ sudu teh',
  'Sudah kenal — teruskan 2× seminggu'
];

/** Alahan yang sudah dikenalkan tetapi lama tidak diberi (lebih 7 hari). */
export const HARI_ULANG = 7;
export function alahanPerluUlang(log: Catatan[], kini = new Date()) {
  return ALAHAN.map((m) => statusMakanan(m.id, log)).filter(
    (s) => !s.reaksi && s.selamat > 0 && s.terakhir && bezaHariTarikh(s.terakhir, kini) >= HARI_ULANG
  );
}

export const makananBerreaksi = (log: Catatan[]) => MAKANAN.map((m) => statusMakanan(m.id, log)).filter((s) => s.reaksi);

/** Alahan baru yang dicuba (kali pertama) dalam 2 hari lepas — elak mula dua alahan baru serentak. */
export function alahanBaruTerkini(log: Catatan[], kini = new Date()) {
  return ALAHAN.map((m) => {
    const pertama = log.filter((x) => x.makanan === m.id).map((x) => x.tarikh).sort()[0];
    return { m, pertama };
  }).filter((x) => x.pertama && bezaHariTarikh(x.pertama, kini) < 2);
}

export const tarikhCatatan = (k: string) => dariKunciTarikh(k).toLocaleDateString('ms-MY', { day: 'numeric', month: 'short' });
export const tarikhPanjang = (d: Date) => d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });

export function teksBilaLepas(k: string, kini = new Date()) {
  const n = bezaHariTarikh(k, kini);
  return n <= 0 ? 'hari ini' : n === 1 ? 'semalam' : `${n} hari lalu`;
}
