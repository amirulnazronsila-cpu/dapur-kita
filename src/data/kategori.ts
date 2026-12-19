import type { Kategori } from './types';

export const KATEGORI: Kategori[] = [
  { id: 'melayu', nama: 'Melayu', keterangan: 'Lauk harian & klasik kenduri' },
  { id: 'berpantang', nama: 'Ibu Berpantang', keterangan: 'Sup, halia & lauk berkhasiat selepas bersalin' },
  { id: 'bayi-anak', nama: 'Bayi & Anak', keterangan: 'Bayi 6 bulan+, budak 2 & 5 tahun' },
  { id: 'kuih', nama: 'Kuih-muih', keterangan: 'Seri muka, lapis, onde-onde, karipap' },
  { id: 'pencuci-mulut', nama: 'Pencuci Mulut', keterangan: 'Bubur, cendol, agar-agar, kek batik' },
  { id: 'mamak-india', nama: 'Mamak & India', keterangan: 'Roti, kari, dal, mi goreng', akanDatang: true },
  { id: 'cina-halal', nama: 'Cina Halal', keterangan: 'Nasi ayam, kuey teow, dim sum', akanDatang: true }
];

export const kategoriById = (id: string) => KATEGORI.find((k) => k.id === id);
