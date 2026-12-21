// Fasa 19: Jurnal Masak — rekod setiap kali kita memasak: bintang, reaksi anak, ubah suai & nota untuk lain kali.
// Disimpan dalam kunci 'jurnal' (senarai ikut id) supaya disegerak antara dua telefon.
import { useStored } from './storage';
import { kunci, dariKunci, tambahHari, isninMinggu } from './menu';

export type ReaksiAnak = 'suka' | 'ok' | 'tak';
export type MasakLagi = 'ya' | 'mungkin' | 'tidak';
export type Pemasak = 'suami' | 'isteri' | 'berdua';

export interface CatatanJurnal {
  id: string;
  resepi: string;
  /** YYYY-MM-DD */
  tarikh: string;
  bintang: number;
  anak?: ReaksiAnak;
  lagi?: MasakLagi;
  oleh?: Pemasak;
  tag: string[];
  /** Nota untuk lain kali. */
  nota?: string;
  /** Id foto dalam galeri Foto Kita (jika ditambah). */
  foto?: string;
  dibuat: number;
}

/** Tag pantas. `ingat: true` = dipapar semula sebagai peringatan bila buka resepi ini lagi. */
export const TAG_JURNAL: { teks: string; ingat?: boolean }[] = [
  { teks: 'Sedap sangat' },
  { teks: 'Anak minta tambah' },
  { teks: 'Kurang garam', ingat: true },
  { teks: 'Terlebih masin', ingat: true },
  { teks: 'Kurang pedas', ingat: true },
  { teks: 'Terlalu pedas', ingat: true },
  { teks: 'Kurang manis', ingat: true },
  { teks: 'Terlalu manis', ingat: true },
  { teks: 'Kuah terlalu cair', ingat: true },
  { teks: 'Kuah terlalu pekat', ingat: true },
  { teks: 'Perlu masa lebih', ingat: true },
  { teks: 'Terlebih masak', ingat: true },
  { teks: 'Bahan ditukar' },
  { teks: 'Masak lebih untuk bekal' }
];
export const TAG_INGAT = new Set(TAG_JURNAL.filter((t) => t.ingat).map((t) => t.teks));

export const REAKSI: { id: ReaksiAnak; nama: string }[] = [
  { id: 'suka', nama: 'Anak suka' },
  { id: 'ok', nama: 'Boleh la' },
  { id: 'tak', nama: 'Tak nak makan' }
];
export const LAGI: { id: MasakLagi; nama: string }[] = [
  { id: 'ya', nama: 'Masak lagi' },
  { id: 'mungkin', nama: 'Mungkin' },
  { id: 'tidak', nama: 'Tak perlu' }
];
export const PEMASAK: { id: Pemasak; nama: string }[] = [
  { id: 'suami', nama: 'Suami' },
  { id: 'isteri', nama: 'Isteri' },
  { id: 'berdua', nama: 'Berdua' }
];

export const useJurnal = () => useStored<CatatanJurnal[]>('jurnal', []);

export const idBaru = () => `j-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

/** Terbaru dahulu. */
export const ikutTarikh = (l: CatatanJurnal[]) => [...l].sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.dibuat - a.dibuat);

export interface RingkasanResepi {
  kali: number;
  purata: number;
  terakhir?: CatatanJurnal;
  /** Peringatan dari catatan terakhir (tag "ingat" + nota). */
  ingat: string[];
  anakSuka: number;
}

export function ringkasResepi(jurnal: CatatanJurnal[], resepi: string): RingkasanResepi {
  const l = ikutTarikh(jurnal.filter((c) => c.resepi === resepi));
  const terakhir = l[0];
  return {
    kali: l.length,
    purata: l.length ? l.reduce((a, c) => a + c.bintang, 0) / l.length : 0,
    terakhir,
    ingat: terakhir ? [...terakhir.tag.filter((t) => TAG_INGAT.has(t)), ...(terakhir.nota ? [terakhir.nota] : [])] : [],
    anakSuka: l.filter((c) => c.anak === 'suka').length
  };
}

/** "Hari ini", "Semalam", "3 hari lepas", "2 minggu lepas"… */
export function berapaLama(tarikh: string, kini = new Date()): string {
  const hari = Math.round((dariKunci(kunci(kini)).getTime() - dariKunci(tarikh).getTime()) / 86400000);
  if (hari <= 0) return 'Hari ini';
  if (hari === 1) return 'Semalam';
  if (hari < 14) return `${hari} hari lepas`;
  if (hari < 60) return `${Math.round(hari / 7)} minggu lepas`;
  if (hari < 365) return `${Math.round(hari / 30)} bulan lepas`;
  return `${Math.round(hari / 365)} tahun lepas`;
}

export interface Statistik {
  bulanIni: number;
  resepiBaru: number;
  /** Minggu berturut-turut (hingga minggu ini/lepas) yang ada sekurang-kurangnya satu catatan. */
  rentetanMinggu: number;
  kegemaran: { resepi: string; kali: number; purata: number }[];
  hariMasak: Set<string>;
}

export function statistik(jurnal: CatatanJurnal[], kini = new Date()): Statistik {
  const awalBulan = kunci(new Date(kini.getFullYear(), kini.getMonth(), 1));
  const dalamBulan = jurnal.filter((c) => c.tarikh >= awalBulan);
  // Resepi baru = kali pertama dimasak berlaku bulan ini
  const pertama = new Map<string, string>();
  for (const c of jurnal) if (!pertama.has(c.resepi) || c.tarikh < pertama.get(c.resepi)!) pertama.set(c.resepi, c.tarikh);
  const resepiBaru = [...pertama.values()].filter((t) => t >= awalBulan).length;

  const minggu = new Set(jurnal.map((c) => kunci(isninMinggu(dariKunci(c.tarikh)))));
  let m = isninMinggu(kini);
  if (!minggu.has(kunci(m))) m = tambahHari(m, -7); // minggu ini belum masak lagi — kira dari minggu lepas
  let rentetan = 0;
  while (minggu.has(kunci(m))) {
    rentetan++;
    m = tambahHari(m, -7);
  }

  const kumpul = new Map<string, { kali: number; jumlah: number }>();
  for (const c of jurnal) {
    const x = kumpul.get(c.resepi) ?? { kali: 0, jumlah: 0 };
    x.kali++;
    x.jumlah += c.bintang;
    kumpul.set(c.resepi, x);
  }
  const kegemaran = [...kumpul.entries()]
    .map(([resepi, x]) => ({ resepi, kali: x.kali, purata: x.jumlah / x.kali }))
    .sort((a, b) => b.purata * Math.min(b.kali, 3) - a.purata * Math.min(a.kali, 3) || b.kali - a.kali)
    .slice(0, 5);

  return { bulanIni: dalamBulan.length, resepiBaru, rentetanMinggu: rentetan, kegemaran, hariMasak: new Set(jurnal.map((c) => c.tarikh)) };
}

export const BULAN_PENUH = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
