// Struktur data resepi Dapur Kita.
// Semua teks dalam Bahasa Melayu. Semua bahan mesti halal.

export type KategoriId =
  | 'sendiri'
  | 'melayu'
  | 'cepat'
  | 'ramadan'
  | 'berpantang'
  | 'bayi-anak'
  | 'mamak-india'
  | 'cina-halal'
  | 'negeri'
  | 'thai'
  | 'barat'
  | 'jepun'
  | 'arab'
  | 'indonesia'
  | 'korea'
  | 'kuih'
  | 'pencuci-mulut'
  | 'minuman'
  | 'eropah'
  | 'greek-turki'
  | 'mexico'
  | 'vietnam'
  | 'india-utara'
  | 'anime'
  | 'sihat'
  | 'sos'
  | 'aiskrim'
  | 'sambal'
  | 'laut'
  | 'bakeri'
  | 'telur'
  | 'puas-hati'
  | 'fine-dining';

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
  /** Fasa 20B: id resepi buatan sendiri untuk bahan ini (cth. 'mayonis-rumah'). */
  resepi?: string;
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

/** Peringkat tekstur makanan bayi (Fasa 14). */
export type Tekstur = 'licin' | 'lenyek' | 'jari' | 'keluarga';

/** Cara masak cepat untuk ibu bapa yang penat (kategori Cepat & Mudah). */
export type Cara = '20-minit' | 'satu-periuk' | 'periuk-nasi' | 'air-fryer' | 'borong' | 'bekal';

/** Bahagian dalam kategori Sos & Dressing (Fasa 20B). */
export type JenisSos = 'sos' | 'dressing';
/** Fasa 21B: jenis dalam kategori Bakeri. */
export type JenisBakeri = 'kek' | 'roti' | 'pastri';
/** Fasa 22: bahan utama lauk harian — untuk penapis cip di halaman Melayu. */
export type JenisLauk = 'ayam' | 'daging' | 'ikan' | 'udang' | 'sotong' | 'ketam-kerang' | 'sup-gulai' | 'sayur' | 'telur';
/** Fasa 23: jenis kuih-muih ikut cara masak. */
export type JenisKuih = 'kukus' | 'goreng' | 'bakar' | 'pulut' | 'berlauk';

/** Bahagian dalam kategori Minuman (Fasa 18). */
export type JenisMinuman = 'kopi' | 'teh' | 'jus' | 'smoothie' | 'tradisional' | 'susu-panas';

/** Berapa lama tahan selepas dimasak, dan cara panaskan semula. */
export interface Simpan {
  /** Tempoh pada suhu bilik dalam bekas kedap (teks), cth. '3–4 minggu' untuk biskut. */
  bilik?: string;
  /** Hari dalam peti sejuk (4°C). 0 = jangan / tak perlu masuk peti. */
  peti?: number;
  /** MINGGU (bukan hari) dalam peti beku (-18°C). 0 = tidak sesuai dibekukan. */
  beku?: number;
  panaskan?: string;
  nota?: string;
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
  /** Untuk resepi bayi: peringkat tekstur. */
  tekstur?: Tekstur;
  /** Untuk resepi bayi: id makanan pertama yang dikenalkan (lihat data/makananPertama.ts). */
  kenalkan?: string[];
  /** Untuk resepi warisan negeri: nama negeri asal. */
  negeri?: string;
  /** Untuk kategori Ramadan & Raya. */
  musim?: Musim;
  /** Lauk utama (untuk isi menu automatik) — resepi Ramadan yang bukan kuih/minuman/sampingan. */
  lauk?: boolean;
  buatAwal?: BuatAwal;
  /** Untuk kategori Cepat & Mudah (boleh lebih dari satu). */
  cara?: Cara[];
  simpan?: Simpan;
  /** Minuman: bahagian dalam kategori Minuman (juga untuk minuman dari kategori lain). */
  minuman?: JenisMinuman;
  /** Minuman mengandungi kafein (kopi, teh) — tidak sesuai untuk anak kecil. */
  kafein?: boolean;
  /** Fasa 20: negara asal hidangan (kod bendera 2 huruf, cth. 'it', 'fr') — untuk kategori yang ada banyak negara. */
  negara?: string;
  /** Fasa 20: anime yang membuat hidangan ini terkenal, cth. "Naruto". */
  anime?: string;
  /** Fasa 20: bahan asal yang tidak halal / beralkohol dan apa yang kita guna sebagai ganti. */
  tukarHalal?: TukarHalal[];
  /** Fasa 20B: sos atau dressing (kategori Sos & Dressing). */
  sos?: JenisSos;
  bakeri?: JenisBakeri;
  /** Fasa 22: cip bahan utama (ayam, daging, ikan…) untuk lauk harian Melayu. */
  jenisLauk?: JenisLauk;
  /** Fasa 23: cip dalam Kuih-muih (boleh dari kategori lain). */
  jenisKuih?: JenisKuih;
  /** Fasa 20B: sukatan satu hidangan bila bukan "orang", cth. 'sudu besar' untuk sos. */
  sukatan?: string;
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

export interface TukarHalal {
  /** Bahan dalam resepi asal, cth. "Daging babi (tonkatsu)". */
  asal: string;
  /** Ganti yang kita guna, cth. "Peha ayam tanpa tulang". */
  ganti: string;
}

export type AsalResepi = 'mak' | 'tiktok' | 'sendiri' | 'kawan' | 'buku';

export interface Kategori {
  id: KategoriId;
  nama: string;
  keterangan: string;
  akanDatang?: boolean;
}
