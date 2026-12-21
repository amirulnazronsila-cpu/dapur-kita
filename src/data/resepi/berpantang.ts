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
  },
  {
    id: 'ikan-kukus-halia',
    nama: 'Ikan Kukus Halia',
    ringkasan: 'Ikan siakap kukus dengan halia, bawang dan sedikit kicap. Ringan, berkhasiat dan cepat.',
    kategori: 'berpantang',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['ikan', 'kukus', 'berpantang', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ikan siakap atau ikan merah (±600 g)', nota: 'siang, kelar 2–3 di setiap sisi' },
          { qty: 2, unit: 'inci', nama: 'halia tua', nota: 'hiris halus memanjang' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'potong 3 cm' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'air panas' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Susun', teks: 'Letak ikan di atas pinggan tahan panas. Sumbat sedikit halia dalam kelar dan perut ikan, selebihnya tabur di atas.' },
      { tajuk: 'Kukus', teks: 'Kukus dalam pengukus yang airnya sudah mendidih kuat sehingga isi putih legap dan mudah tercabut dari tulang.', minit: 12 },
      { tajuk: 'Sos', teks: 'Campurkan kicap, minyak bijan, gula dan air panas.' },
      { tajuk: 'Bawang putih', teks: 'Panaskan minyak masak dan goreng bawang putih sampai keemasan.', minit: 2 },
      { tajuk: 'Siram', teks: 'Buang air kukusan dalam pinggan. Tabur daun bawang, siram sos dan minyak bawang putih panas. Hidang segera.' }
    ],
    petua: ['Air pengukus mesti mendidih dulu sebelum ikan masuk — isi lebih manis dan tidak hanyir.'],
    versiAnak: 'Asingkan isi untuk anak dan raba dengan jari untuk pastikan tiada tulang.',
    amaran: [NASIHAT]
  },
  {
    id: 'ikan-bakar-kunyit',
    nama: 'Ikan Bakar Kunyit',
    ringkasan: 'Ikan diperap kunyit dan garam, dibakar dalam ketuhar atau atas kuali leper. Tanpa santan, tanpa cili.',
    kategori: 'berpantang',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['ikan', 'bakar', 'berpantang'],
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 3, unit: 'potong', nama: 'ikan kurau, tenggiri atau haruan', nota: 'tebal ±2 cm' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'parut, ambil jusnya' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak' }
        ]
      },
      {
        tajuk: 'Kicap cicah',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris sangat halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'jus limau kasturi' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Lumur ikan dengan kunyit, garam, jus halia dan minyak.', minit: 15 },
      {
        tajuk: 'Bakar',
        teks: 'Bakar dalam ketuhar 200°C atas dulang berlapik kertas minyak, atau panggang atas kuali leper dengan api sederhana. Terbalikkan sekali.',
        minit: 15,
        petua: 'Jangan terbalikkan terlalu awal — tunggu sampai bahagian bawah perang dan mudah tercabut.'
      },
      { tajuk: 'Kicap cicah', teks: 'Gaul semua bahan kicap cicah.' },
      { tajuk: 'Hidang', teks: 'Hidang dengan nasi putih panas, sup dan sayur.' }
    ],
    petua: ['Ikan bakar lebih ringan daripada ikan goreng — pilihan baik untuk hari-hari awal berpantang.'],
    amaran: [NASIHAT]
  },
  {
    id: 'ikan-masak-kicap-halia',
    nama: 'Ikan Masak Kicap Halia',
    ringkasan: 'Ikan goreng sekejap kemudian dimasak dalam kuah kicap halia yang manis dan hangat.',
    kategori: 'berpantang',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ikan', 'kicap', 'berpantang', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'potong', nama: 'ikan tenggiri atau kurau' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris halus memanjang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap pekat', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam', nota: 'tumbuk' },
          { nama: 'minyak untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap & goreng', teks: 'Perap ikan dengan kunyit dan garam. Goreng sehingga masak dan sedikit garing. Angkat.', minit: 8 },
      { tajuk: 'Tumis', teks: 'Tinggalkan 2 sudu besar minyak. Tumis halia sampai kekuningan, kemudian bawang putih dan separuh bawang besar.', minit: 4 },
      { tajuk: 'Kuah', teks: 'Masukkan kicap, air dan lada hitam. Biar menggelegak sehingga pekat sedikit.', minit: 3 },
      { tajuk: 'Satukan', teks: 'Masukkan ikan dan baki bawang besar. Siram kuah ke atas ikan dan masak sebentar.', minit: 2 }
    ],
    versiAnak: 'Lauk kegemaran budak — buang tulang dan gaul isi dengan nasi dan sedikit kuah.',
    amaran: [NASIHAT]
  },
  {
    id: 'sup-daging-lada-hitam',
    nama: 'Sup Daging Lada Hitam',
    ringkasan: 'Sup daging dan tulang yang direneh lama dengan halia dan lada hitam. Hangat dan mengenyangkan.',
    kategori: 'berpantang',
    masa: 120,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 5,
    tag: ['sup', 'daging', 'berpantang'],
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging dan tulang lembu', nota: 'potong kecil' },
          { qty: 2, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'lada hitam biji', nota: 'tumbuk kasar' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong bulat' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak' },
          { nama: 'daun sup dan daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur', teks: 'Celur daging dan tulang dalam air mendidih. Buang air dan bilas — sup jadi lebih jernih.', minit: 5 },
      { tajuk: 'Tumis', teks: 'Tumis bawang merah, bawang putih, halia, kayu manis dan bunga lawang sampai wangi.', minit: 3 },
      { tajuk: 'Reneh', teks: 'Masukkan daging, air dan lada hitam. Biar mendidih, kemudian reneh dengan api kecil sehingga daging empuk.', minit: 90, petua: 'Periuk tekanan: 30 minit sahaja.' },
      { tajuk: 'Sayur', teks: 'Masukkan kentang, lobak dan garam. Masak sehingga lembut.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Tabur daun sup dan daun bawang. Hidang panas.' }
    ],
    versiAnak: 'Ambil sup sebelum masukkan semua lada hitam, atau tapis. Carik daging halus untuk si 2 tahun.',
    amaran: [NASIHAT]
  },
  {
    id: 'hati-ayam-kicap',
    nama: 'Hati Ayam Masak Kicap',
    ringkasan: 'Hati ayam lembut dalam kicap halia. Kaya zat besi untuk ibu yang baru kehilangan darah semasa bersalin.',
    kategori: 'berpantang',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['ayam', 'zat besi', 'berpantang', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'hati ayam', nota: 'buang urat hijau, potong 2' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 0.25, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'potong' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan', teks: 'Bilas hati ayam dan buang urat hijau (hempedu) — ia sangat pahit. Toskan.' },
      { tajuk: 'Tumis', teks: 'Tumis halia sampai kekuningan, kemudian bawang putih dan bawang besar.', minit: 4 },
      { tajuk: 'Hati', teks: 'Masukkan hati ayam dan gaul dengan api besar sehingga berubah warna.', minit: 3 },
      { tajuk: 'Kuah', teks: 'Masukkan kicap, sos tiram, air dan lada hitam. Masak sehingga hati masak di tengah dan kuah pekat.', minit: 5, petua: 'Jangan masak terlalu lama — hati jadi keras dan berpasir.' },
      { tajuk: 'Siapkan', teks: 'Masukkan daun bawang dan tutup api.' }
    ],
    petua: ['Makan bersama sayur hijau dan buah (oren, jambu) — vitamin C membantu badan menyerap zat besi.'],
    amaran: [NASIHAT, 'Hati tinggi vitamin A — cukup 1–2 kali seminggu.']
  },
  {
    id: 'bayam-masak-air',
    nama: 'Bayam Masak Air',
    ringkasan: 'Sayur bening bayam dengan bawang dan ikan bilis — kuah jernih yang ringan untuk setiap hidangan.',
    kategori: 'berpantang',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'sup', 'berpantang', 'cepat', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'bayam hijau atau merah', nota: 'petik, basuh' },
          { qty: 1, unit: 'genggam', nama: 'ikan bilis', nota: 'basuh' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris (pilihan)' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Didihkan', teks: 'Didihkan air bersama ikan bilis, bawang merah, bawang putih dan halia.', minit: 5 },
      { tajuk: 'Bayam', teks: 'Masukkan batang bayam dahulu, kemudian daun. Masak sekejap sahaja sehingga layu.', minit: 2 },
      { tajuk: 'Perasa', teks: 'Masukkan garam, rasa dan tutup api. Hidang segera.' }
    ],
    petua: ['Jangan masak bayam terlalu lama — warna jadi gelap dan khasiat berkurang.', 'Tambah segenggam jagung manis untuk rasa manis semula jadi (seperti dalam foto).'],
    versiAnak: 'Ambil sayur bayam sebelum masukkan garam untuk si kecil; cincang halus untuk si 2 tahun.',
    amaran: [NASIHAT]
  },
  {
    id: 'sawi-tumis-halia',
    nama: 'Sawi Tumis Halia',
    ringkasan: 'Sawi hijau ditumis cepat dengan bawang putih dan halia. Rangup, hijau dan siap dalam 10 minit.',
    kategori: 'berpantang',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['sayur', 'tumis', 'berpantang', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'sawi hijau', nota: 'potong 5 cm, asingkan batang dan daun' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak dengan api besar. Tumis halia dan bawang putih sampai wangi — jangan sampai hangus.', minit: 1 },
      { tajuk: 'Batang', teks: 'Masukkan batang sawi dan air. Gaul.', minit: 2 },
      { tajuk: 'Daun', teks: 'Masukkan daun sawi, sos tiram dan garam. Gaul cepat sehingga layu.', minit: 1 },
      { tajuk: 'Hidang', teks: 'Angkat segera supaya sawi kekal hijau dan rangup.' }
    ],
    amaran: [NASIHAT]
  },
  {
    id: 'telur-dadar-halia',
    nama: 'Telur Dadar Halia',
    ringkasan: 'Telur dadar tebal dengan halia, bawang dan daun bawang. Protein cepat untuk hari yang penat.',
    kategori: 'berpantang',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['telur', 'berpantang', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris sangat halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'sudu teh', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'secubit', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan atau minyak masak', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Garingkan halia', teks: 'Panaskan minyak dengan api sederhana kecil. Goreng halia sampai kekuningan.', minit: 3 },
      { tajuk: 'Pukul telur', teks: 'Pukul telur, bawang merah, daun bawang, kicap dan lada hitam.' },
      { tajuk: 'Masak', teks: 'Tuang telur ke atas halia. Biar set di bawah, kemudian terbalikkan. Masak sehingga masak penuh.', minit: 4 },
      { tajuk: 'Hidang', teks: 'Potong dan hidang dengan nasi panas atau bubur.' }
    ],
    amaran: [NASIHAT]
  },
  {
    id: 'bubur-nasi-ikan-halia',
    nama: 'Bubur Nasi Ikan Halia',
    ringkasan: 'Bubur lembut dengan hirisan ikan dan halia. Mudah dihadam pada hari-hari pertama selepas bersalin.',
    kategori: 'berpantang',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['bubur', 'ikan', 'berpantang'],
    bahan: [
      {
        bahan: [
          { qty: 0.75, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 6, unit: 'cawan', nama: 'air atau stok ikan/ayam' },
          { qty: 200, unit: 'g', nama: 'isi ikan putih', nota: 'hiris nipis — siakap, merah atau haruan' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'separuh ketuk, separuh hiris halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true },
          { qty: 1, unit: 'secubit', nama: 'lada putih' },
          { nama: 'daun bawang dan bawang goreng', nota: 'untuk tabur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak bubur', teks: 'Masak beras, air dan halia ketuk. Biar mendidih, kecilkan api dan kacau sekali-sekala sehingga beras kembang dan pekat.', minit: 40 },
      { tajuk: 'Perap ikan', teks: 'Gaul ikan dengan halia hiris, minyak bijan dan lada putih.' },
      { tajuk: 'Ikan', teks: 'Masukkan ikan ke dalam bubur mendidih. Kacau perlahan dan masak sehingga ikan putih legap.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Masukkan garam. Tabur daun bawang dan bawang goreng.' }
    ],
    versiAnak: 'Untuk si 2 tahun, buang halia hiris dan hancurkan ikan. Bayi 8 bulan+: lihat Bubur Ikan & Bayam (tanpa garam).',
    amaran: [NASIHAT]
  },
  {
    id: 'sup-sayur-campur',
    nama: 'Sup Sayur Campur',
    ringkasan: 'Sup sayur jernih dengan lobak, kobis, kentang dan sedikit ayam. Serat untuk melancarkan pencernaan.',
    kategori: 'berpantang',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sup', 'sayur', 'berpantang', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 150, unit: 'g', nama: 'isi ayam atau tulang ayam', nota: 'untuk stok' },
          { qty: 1.5, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong bulat' },
          { qty: 1, unit: 'biji', nama: 'kentang', nota: 'potong dadu' },
          { qty: 0.25, unit: 'biji', nama: 'kobis', nota: 'potong besar' },
          { qty: 1, unit: 'genggam', nama: 'kacang buncis', nota: 'potong 3 cm' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'secubit', nama: 'lada putih' },
          { nama: 'daun sup', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Stok', teks: 'Rebus ayam, halia dan bawang putih dalam air. Buang buih.', minit: 15 },
      { tajuk: 'Sayur keras', teks: 'Masukkan lobak dan kentang.', minit: 10 },
      { tajuk: 'Sayur lembut', teks: 'Masukkan kobis dan kacang buncis. Masak sehingga lembut tetapi masih berwarna.', minit: 5 },
      { tajuk: 'Perasa', teks: 'Masukkan garam dan lada. Tabur daun sup.' }
    ],
    amaran: [NASIHAT]
  },
  {
    id: 'air-halia-kurma',
    nama: 'Air Halia Kurma',
    ringkasan: 'Minuman suam halia dan kurma — manis semula jadi, menghangatkan badan sepanjang hari.',
    kategori: 'berpantang',
    minuman: 'susu-panas',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['minuman', 'halia', 'kurma', 'berpantang'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'inci', nama: 'halia tua', nota: 'hiris nipis atau ketuk' },
          { qty: 8, unit: 'biji', nama: 'kurma', nota: 'buang biji, belah' },
          { qty: 1, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'batang', nama: 'kayu manis', nota: 'pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'madu', nota: 'pilihan, masukkan bila suam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus', teks: 'Rebus halia, kurma dan kayu manis dalam air. Biar mendidih, kemudian reneh dengan api kecil.', minit: 20 },
      { tajuk: 'Tapis', teks: 'Tapis. Kurma lembut boleh dimakan.' },
      { tajuk: 'Hidang suam', teks: 'Bila suam, kacau madu jika mahu. Simpan dalam termos dan minum sepanjang hari.' }
    ],
    petua: ['Ibu menyusu perlukan banyak air — sasarkan segelas setiap kali menyusukan bayi.'],
    amaran: [NASIHAT, 'Ibu yang ada kencing manis: kurangkan kurma dan jangan tambah madu.', 'Madu tidak sesuai untuk bayi bawah 1 tahun — jangan beri air ini kepada bayi.']
  }
];
