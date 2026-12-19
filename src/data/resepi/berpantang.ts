import type { Resepi } from '../types';

const NASIHAT =
  'Amalan berpantang berbeza ikut keluarga. Ikut nasihat doktor atau jururawat, terutama jika bersalin secara pembedahan (czer), ada darah tinggi atau kencing manis.';

export const BERPANTANG: Resepi[] = [
  {
    id: 'sup-ikan-haruan',
    nama: 'Sup Ikan Haruan',
    ringkasan: 'Sup jernih berhalia dan lada hitam. Haruan dipercayai membantu luka cepat sembuh selepas bersalin.',
    kategori: 'berpantang',
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 3,
    tag: ['sup', 'ikan', 'berpantang'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ikan haruan (±500 g)', nota: 'siang, potong 5' },
          { qty: 1, unit: 'sudu besar', nama: 'garam kasar', nota: 'untuk buang lendir' },
          { qty: 1, unit: 'biji', nama: 'limau nipis' },
          { qty: 2, unit: 'inci', nama: 'halia tua', nota: 'hiris nipis' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'tumbuk kasar' },
          { qty: 5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Buang lendir',
        teks: 'Gosok ikan dengan garam kasar dan perahan limau nipis. Biar 5 minit, kemudian bilas bersih-bersih dengan air.',
        minit: 5,
        petua: 'Langkah ini penting — haruan berlendir dan berbau hanyir kalau tak dibersihkan.'
      },
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis halia, bawang merah dan bawang putih sampai wangi dan halia sedikit kekuningan.', minit: 3 },
      { tajuk: 'Didihkan air', teks: 'Masukkan air dan lada hitam. Biar mendidih.', minit: 5 },
      {
        tajuk: 'Masukkan ikan',
        teks: 'Masukkan ikan. Kecilkan api dan reneh perlahan. Jangan kacau supaya ikan tidak hancur.',
        minit: 15
      },
      { tajuk: 'Perasa', teks: 'Masukkan garam. Rasa — sup patut jernih, hangat halia dan lada. Hidang panas.' }
    ],
    petua: ['Boleh minta penjual di pasar siang dan potongkan ikan haruan.', 'Sup ini juga boleh dimasak dengan ikan merah atau ikan jenahak jika tiada haruan.'],
    amaran: [NASIHAT]
  },
  {
    id: 'ayam-masak-halia',
    nama: 'Ayam Masak Halia',
    ringkasan: 'Ayam tumis halia banyak dengan sedikit kicap dan minyak bijan. Panas badan, lauk berpantang klasik.',
    kategori: 'berpantang',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'berpantang', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 0.5, unit: 'ekor', nama: 'ayam', nota: 'potong kecil' },
          { qty: 3, unit: 'inci', nama: 'halia tua', nota: 'hiris halus memanjang' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak bijan', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap pekat', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam', nota: 'tumbuk' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'potong 3 cm' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Garingkan halia',
        teks: 'Panaskan minyak bijan dengan api sederhana kecil. Tumis halia sampai kekuningan dan wangi.',
        minit: 5,
        petua: 'Minyak bijan cepat hangit — jangan guna api besar.'
      },
      { tajuk: 'Bawang', teks: 'Masukkan bawang putih dan bawang merah. Tumis sampai wangi.', minit: 2 },
      { tajuk: 'Masukkan ayam', teks: 'Masukkan ayam dan gaul sehingga ayam berubah warna di semua sisi.', minit: 5 },
      {
        tajuk: 'Sos & reneh',
        teks: 'Masukkan sos tiram, kicap pekat, kicap manis, lada hitam dan air. Tutup dan masak dengan api perlahan sampai ayam empuk dan kuah pekat.',
        minit: 15
      },
      { tajuk: 'Siapkan', teks: 'Masukkan daun bawang, gaul sekejap dan tutup api.' }
    ],
    petua: [
      'Versi masakan Cina biasanya guna arak beras (wain). Kami TIDAK guna — rasa halia dan minyak bijan sudah cukup.',
      'Pilih sos tiram dan minyak bijan yang ada logo halal.'
    ],
    versiAnak: 'Tidak pedas — sesuai untuk si 2 dan 5 tahun. Buang tulang dan kurangkan halia pada pinggan mereka.',
    amaran: [NASIHAT]
  }
];
