// Makanan Pertama bayi: senarai makanan untuk dikenalkan, 9 alahan utama, dan peringkat tekstur.
// Rujukan: WHO (2023) pemakanan pelengkap 6–23 bulan; KKM — mula makanan pejal pada 6 bulan;
// ASCIA (2024) How to introduce solid foods — alahan biasa dikenalkan sebelum 12 bulan dan diberi
// secara berterusan (cth. telur masak penuh & mentega kacang licin 2 kali seminggu).
import type { Tekstur } from './types';

export type KumpulanMakanan = 'Bijirin & ubi' | 'Sayur' | 'Buah' | 'Daging & kekacang' | 'Alahan utama';
export const KUMPULAN_MAKANAN: KumpulanMakanan[] = ['Alahan utama', 'Bijirin & ubi', 'Sayur', 'Buah', 'Daging & kekacang'];

export interface MakananPertama {
  id: string;
  nama: string;
  kumpulan: KumpulanMakanan;
  /** Umur biasa (bulan) untuk mula. */
  umurMin: number;
  /** Cara sediakan kali pertama. */
  cara: string;
  alahan?: boolean;
  /** Amaran tercekik atau keselamatan. */
  amaran?: string;
  /** Untuk alahan: bentuk yang TIDAK selamat. */
  jangan?: string;
  semakHalal?: boolean;
}

export const MAKANAN: MakananPertama[] = [
  // ---- 9 alahan utama ----
  {
    id: 'telur',
    nama: 'Telur',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    cara: 'Rebus telur sehingga kuning dan putih keras (10 minit). Lenyek dan campur ¼ sudu teh ke dalam puri biasa.',
    jangan: 'Telur separuh masak, telur mentah dalam kek/kuih yang belum dibakar.'
  },
  {
    id: 'kacang-tanah',
    nama: 'Kacang tanah',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    semakHalal: true,
    cara: 'Mentega kacang LICIN (tanpa garam & gula tambahan). Cairkan ¼ sudu teh dengan sedikit air panas atau susu ibu, sejukkan, kemudian campur ke dalam puri.',
    jangan: 'Kacang utuh, kacang cincang, atau mentega kacang pekat terus dari sudu — bahaya tercekik.'
  },
  {
    id: 'susu-lembu',
    nama: 'Susu lembu (yogurt, keju)',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    semakHalal: true,
    cara: 'Yogurt asli tanpa gula, atau sedikit susu lembu/keju dalam masakan (cth. bubur, lenyek kentang).',
    jangan: 'Susu lembu sebagai minuman utama sebelum 12 bulan. Susu ibu atau formula kekal susu utama.'
  },
  {
    id: 'gandum',
    nama: 'Gandum (roti, mi)',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    cara: 'Roti gandum dicelup susu ibu dan dilenyek, atau mi gandum yang dimasak lembik dan dipotong sangat pendek.',
    jangan: 'Biskut keras atau roti bakar keras yang mudah pecah berketul.'
  },
  {
    id: 'ikan',
    nama: 'Ikan',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    cara: 'Kukus isi ikan (salmon, siakap, kembung) sehingga masak, raba tulang halus dengan jari, kemudian lenyek ke dalam bubur atau puri.',
    jangan: 'Ikan tinggi merkuri (todak, jerung, marlin) dan ikan masin.',
    amaran: 'Tulang halus — raba isi dengan jari setiap kali.'
  },
  {
    id: 'kerang',
    nama: 'Udang & kerang',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    cara: 'Udang yang dimasak penuh, dikisar halus dan dicampur ke dalam bubur.',
    jangan: 'Udang separuh masak, kerang mentah atau kerang rebus separuh masak.'
  },
  {
    id: 'soya',
    nama: 'Soya (tauhu)',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    cara: 'Tauhu sutera dikukus 5 minit dan dilenyek, atau dicampur dalam bubur.',
    jangan: 'Tauhu goreng keras dan tauhu bersos (tinggi garam).'
  },
  {
    id: 'bijan',
    nama: 'Bijan',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    semakHalal: true,
    cara: 'Pes bijan licin (tahini) — ¼ sudu teh dicampur ke dalam puri atau bubur.',
    jangan: 'Bijan utuh yang ditabur banyak, atau minyak bijan sahaja (tiada protein bijan, jadi tidak dikira).'
  },
  {
    id: 'kacang-pokok',
    nama: 'Badam & gajus',
    kumpulan: 'Alahan utama',
    umurMin: 6,
    alahan: true,
    semakHalal: true,
    cara: 'Serbuk badam yang sangat halus, atau mentega badam/gajus licin dicairkan — ¼ sudu teh dalam bubur.',
    jangan: 'Badam atau gajus utuh, cincang kasar, atau kepingan badam — bahaya tercekik.'
  },

  // ---- Bijirin & ubi ----
  { id: 'beras', nama: 'Beras (bubur nasi)', kumpulan: 'Bijirin & ubi', umurMin: 6, cara: 'Bubur nasi dikisar licin dan dicairkan dengan susu ibu atau formula.' },
  { id: 'oat', nama: 'Oat', kumpulan: 'Bijirin & ubi', umurMin: 6, cara: 'Oat segera dimasak dengan air atau susu ibu sehingga lembut dan licin.' },
  { id: 'keledek', nama: 'Ubi keledek', kumpulan: 'Bijirin & ubi', umurMin: 6, cara: 'Kukus sehingga sangat lembut, kisar atau lenyek.' },
  { id: 'kentang', nama: 'Kentang', kumpulan: 'Bijirin & ubi', umurMin: 6, cara: 'Rebus, lenyek dengan sedikit susu ibu. Jangan tambah garam atau mentega masin.' },
  { id: 'bihun', nama: 'Bihun / mi beras', kumpulan: 'Bijirin & ubi', umurMin: 8, cara: 'Rebus sangat lembik dan potong pendek, masukkan dalam sup atau bubur.' },

  // ---- Sayur ----
  { id: 'labu', nama: 'Labu', kumpulan: 'Sayur', umurMin: 6, cara: 'Kukus dan kisar licin. Manis semula jadi — sesuai sebagai sayur pertama.' },
  { id: 'lobak-merah', nama: 'Lobak merah', kumpulan: 'Sayur', umurMin: 6, cara: 'Kukus sehingga sangat lembut dan kisar.', amaran: 'Lobak mentah keras — jangan beri batang mentah.' },
  { id: 'brokoli', nama: 'Brokoli', kumpulan: 'Sayur', umurMin: 6, cara: 'Kukus kuntum sehingga lembut — kisar, atau beri sebagai makanan jari (batang dipegang).' },
  { id: 'bayam', nama: 'Bayam', kumpulan: 'Sayur', umurMin: 6, cara: 'Celur dan kisar halus bersama bubur atau kentang.' },
  { id: 'kacang-pis', nama: 'Kacang pis', kumpulan: 'Sayur', umurMin: 6, cara: 'Rebus dan kisar licin. Kemudian, penyek setiap biji sebelum diberi.', amaran: 'Biji utuh boleh tersekat — penyek dahulu.' },
  { id: 'kobis-bunga', nama: 'Kobis bunga', kumpulan: 'Sayur', umurMin: 6, cara: 'Kukus lembut dan kisar, atau lenyek bersama kentang.' },
  { id: 'sawi', nama: 'Sawi / pak choy', kumpulan: 'Sayur', umurMin: 7, cara: 'Celur, cincang sangat halus dan campur ke dalam bubur.' },
  { id: 'tomato', nama: 'Tomato (masak)', kumpulan: 'Sayur', umurMin: 7, cara: 'Buang kulit dan biji, masak dalam bubur atau sup.' },
  { id: 'jagung', nama: 'Jagung manis', kumpulan: 'Sayur', umurMin: 8, cara: 'Kisar halus dalam bubur atau sup.', amaran: 'Biji jagung utuh — kisar dahulu.' },

  // ---- Buah ----
  { id: 'pisang', nama: 'Pisang', kumpulan: 'Buah', umurMin: 6, cara: 'Pisang masak (ada bintik coklat) dilenyek licin. Tiada masak.' },
  { id: 'epal', nama: 'Epal', kumpulan: 'Buah', umurMin: 6, cara: 'Kukus sehingga lembut dan kisar.', amaran: 'Epal mentah keras — kukus atau parut halus.' },
  { id: 'pir', nama: 'Pir', kumpulan: 'Buah', umurMin: 6, cara: 'Pir masak dikukus dan dikisar licin.' },
  { id: 'avokado', nama: 'Avokado', kumpulan: 'Buah', umurMin: 6, cara: 'Avokado masak dilenyek licin. Tiada masak.' },
  { id: 'betik', nama: 'Betik', kumpulan: 'Buah', umurMin: 6, cara: 'Betik masak dilenyek. Baik untuk bayi yang sembelit.' },
  { id: 'mangga', nama: 'Mangga', kumpulan: 'Buah', umurMin: 6, cara: 'Mangga masak dilenyek atau dikisar.' },
  { id: 'naga', nama: 'Buah naga', kumpulan: 'Buah', umurMin: 6, cara: 'Lenyek isi. Najis mungkin berwarna merah jambu — itu normal.' },
  { id: 'tembikai', nama: 'Tembikai', kumpulan: 'Buah', umurMin: 8, cara: 'Buang semua biji, beri kepingan lembut sebagai makanan jari.' },
  { id: 'kurma', nama: 'Kurma', kumpulan: 'Buah', umurMin: 7, cara: 'Buang biji, rendam dalam air panas dan lenyek — pemanis semula jadi untuk bubur.', amaran: 'Kurma utuh melekit — jangan beri utuh.' },

  // ---- Daging & kekacang ----
  { id: 'ayam', nama: 'Ayam', kumpulan: 'Daging & kekacang', umurMin: 6, cara: 'Rebus isi ayam tanpa kulit dan kisar halus bersama bubur.' },
  { id: 'daging', nama: 'Daging lembu', kumpulan: 'Daging & kekacang', umurMin: 6, cara: 'Daging cincang direbus lama dan dikisar. Sumber zat besi terbaik selepas 6 bulan.' },
  { id: 'hati-ayam', nama: 'Hati ayam', kumpulan: 'Daging & kekacang', umurMin: 7, cara: 'Rebus masak penuh dan kisar dalam bubur. Tinggi zat besi — cukup sekali seminggu (vitamin A tinggi).' },
  { id: 'dal', nama: 'Kacang dal', kumpulan: 'Daging & kekacang', umurMin: 7, cara: 'Masak dal sehingga hancur, tanpa garam dan cili.' }
];

export const makananById = (id: string) => MAKANAN.find((m) => m.id === id);
export const ALAHAN = MAKANAN.filter((m) => m.alahan);

export interface PeringkatTekstur {
  id: Tekstur;
  nama: string;
  umur: string;
  dariBulan: number;
  teks: string;
}

export const TEKSTUR: PeringkatTekstur[] = [
  { id: 'licin', nama: 'Puri licin', umur: '6 bulan', dariBulan: 6, teks: 'Puri atau bubur yang sangat licin dan cair. Mula 1–2 sudu teh, sekali sehari, kemudian tambah ikut selera.' },
  { id: 'lenyek', nama: 'Lenyek berketul', umur: '7–8 bulan', dariBulan: 7, teks: 'Lebih pekat — dilenyek dengan garpu, ada ketul lembut. 2–3 kali sehari. Jangan kekal pada puri licin terlalu lama.' },
  { id: 'jari', nama: 'Cincang & makanan jari', umur: '9–11 bulan', dariBulan: 9, teks: 'Dicincang halus, dan makanan jari lembut yang boleh dipenyek antara ibu jari dan jari. 3 kali sehari + snek.' },
  { id: 'keluarga', nama: 'Makanan keluarga', umur: '12 bulan+', dariBulan: 12, teks: 'Makanan keluarga yang dipotong kecil, kurang garam dan tidak pedas. 3 hidangan + 1–2 snek.' }
];

export const peringkatIkutUmur = (bulan: number) => [...TEKSTUR].reverse().find((t) => bulan >= t.dariBulan) ?? TEKSTUR[0];
