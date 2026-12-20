// Struktur data resepi Dapur Kita.
// Semua teks dalam Bahasa Melayu. Semua bahan mesti halal.

export type KategoriId =
  | 'sendiri'
  | 'melayu'
  | 'ramadan'
  | 'berpantang'
  | 'bayi-anak'
  | 'mamak-india'
  | 'cina-halal'
  | 'negeri'
  | 'thai'
  | 'barat'
  | 'jepun'
  | 'kuih'
  | 'pencuci-mulut';

export type Tahap = 'Mudah' | 'Sederhana' | 'Mencabar';

export interface Bahan {
  /** Kuantiti dalam bentuk nombor supaya boleh diskala ikut bilangan hidangan. */
  qty?: number;
  /** Unit: cawan, sudu besar, sudu teh, g, kg, biji, ulas, batang, helai… */
  unit?: string;
  nama: string;
  /** Nota kecil, cth. "hiris nipis" atau "pilihan". */
  nota?: string;
  /** Tanda bahan yang perlu disemak logo halal JAKIM ketika membeli. */
  semakHalal?: boolean;
}

export interface KumpulanBahan {
  tajuk?: string;
  bahan: Bahan[];
}

export interface Langkah {
  tajuk: string;
  teks: string;
  /** Masa pemasa (minit) untuk langkah ini, jika ada. */
  minit?: number;
  petua?: string;
}

export interface Gambar {
  /** Laluan fail dalam /public/img, cth. "img/nasi-lemak.webp". */
  src: string;
  kredit?: string;
  lesen?: string;
  sumber?: string;
}

/** Bahagian dalam kategori Ramadan & Raya. */
export type Musim = 'sahur' | 'berbuka' | 'raya' | 'kuih-raya' | 'aidiladha';

/** Untuk persiapan raya: berapa hari awal boleh dimasak dan berapa lama tahan. */
export interface BuatAwal {
  /** Bilangan hari sebelum hari raya (0 = pagi raya). */
  hari: number;
  /** Cara simpan dan tempoh tahan. */
  simpan: string;
}

export interface Resepi {
  id: string;
  nama: string;
  ringkasan: string;
  kategori: KategoriId;
  /** Jumlah masa (minit) termasuk penyediaan. */
  masa: number;
  tahap: Tahap;
  /** Tahap pedas 0–3. */
  pedas: 0 | 1 | 2 | 3;
  hidangan: number;
  /** Untuk resepi bayi/anak: umur yang sesuai (teks paparan). */
  umur?: string;
  /** Umur minimum dalam bulan — untuk penapis peringkat. */
  umurMin?: number;
  /** Untuk resepi warisan negeri: nama negeri asal. */
  negeri?: string;
  /** Untuk kategori Ramadan & Raya. */
  musim?: Musim;
  /** Lauk utama (untuk isi menu automatik) — resepi Ramadan yang bukan kuih/minuman/sampingan. */
  lauk?: boolean;
  buatAwal?: BuatAwal;
  gambar?: Gambar;
  bahan: KumpulanBahan[];
  langkah: Langkah[];
  /** Cara asingkan bahagian untuk anak-anak sebelum masuk cili/garam lebih. */
  versiAnak?: string;
  petua?: string[];
  /** Amaran keselamatan (tercekik, alahan, nasihat doktor…). */
  amaran?: string[];
  tag?: string[];
  // ---- Untuk resepi kita sendiri (disimpan dalam telefon) ----
  /** Dari mana resepi ini: mak, TikTok, ciptaan sendiri… */
  asal?: AsalResepi;
  /** Siapa yang beri resepi, cth. "Mak", "Mak mertua", "@akaun TikTok". */
  dariSiapa?: string;
  /** Pautan video/laman asal (TikTok, YouTube, blog). */
  pautan?: string;
  /** Pautan sahaja, belum ditulis bahan & langkah. */
  draf?: boolean;
  dibuat?: string;
  dikemas?: string;
}

export type AsalResepi = 'mak' | 'tiktok' | 'sendiri' | 'kawan' | 'buku';

export interface Kategori {
  id: KategoriId;
  nama: string;
  keterangan: string;
  akanDatang?: boolean;
}
