import type { Resepi } from '../types';

// Pencuci mulut. Agar-agar (rumpai laut) sahaja — tiada gelatin.
const SANTAN_PECAH = 'Selepas masukkan santan, kecilkan api dan kacau. Jangan biar menggelegak kuat — santan akan pecah berminyak.';

export const PENCUCI_MULUT: Resepi[] = [
  {
    id: 'bubur-kacang-hijau',
    nama: 'Bubur Kacang Hijau',
    ringkasan: 'Kacang hijau lembut dalam kuah santan gula melaka. Manis lemak, sedap panas atau sejuk.',
    kategori: 'pencuci-mulut',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['bubur', 'gula melaka', 'santan', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'kacang hijau', nota: 'basuh, rendam 2 jam' },
          { qty: 1.5, unit: 'liter', nama: 'air' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir', nota: 'ikut citarasa' },
          { qty: 2, unit: 'sudu besar', nama: 'sagu kecil', nota: 'pilihan' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus kacang', teks: 'Rebus kacang hijau dan pandan dalam air sehingga kacang kembang dan pecah.', minit: 40, petua: 'Tambah air panas jika terlalu pekat.' },
      { tajuk: 'Gula', teks: 'Masukkan gula melaka, gula pasir dan sagu. Masak sehingga sagu jernih.', minit: 10 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan garam. ' + SANTAN_PECAH, minit: 5 },
      { tajuk: 'Hidang', teks: 'Buang pandan. Hidang panas, atau sejukkan dalam peti untuk hari panas.' }
    ],
    versiAnak: 'Untuk si 2 tahun, cedok bahagian anak sebelum masukkan semua gula — tambah sedikit sahaja.',
    amaran: ['Tidak sesuai untuk bayi bawah 12 bulan kerana bergula.']
  },
  {
    id: 'pengat-pisang',
    nama: 'Pengat Pisang',
    ringkasan: 'Pisang raja dimasak dalam kuah santan gula melaka. Mudah, cepat dan sangat kampung.',
    kategori: 'pencuci-mulut',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['pisang', 'santan', 'gula melaka', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 8, unit: 'biji', nama: 'pisang raja atau pisang tanduk', nota: 'masak, potong serong' },
          { qty: 300, unit: 'ml', nama: 'air' },
          { qty: 120, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Air gula', teks: 'Didihkan air, gula melaka dan pandan sehingga gula cair.', minit: 5 },
      { tajuk: 'Pisang', teks: 'Masukkan pisang dan masak sehingga lembut tetapi masih berbentuk.', minit: 5 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan garam. ' + SANTAN_PECAH, minit: 5 },
      { tajuk: 'Hidang', teks: 'Hidang suam.' }
    ],
    petua: ['Tambah ubi keledek dadu atau sagu untuk pengat yang lebih mengenyangkan.'],
    versiAnak: 'Lenyek sedikit pisang untuk si 2 tahun dan biar suam.'
  },
  {
    id: 'sago-gula-melaka',
    nama: 'Sago Gula Melaka',
    ringkasan: 'Puding sagu kenyal yang sejuk, disiram santan dan sirap gula melaka pekat.',
    kategori: 'pencuci-mulut',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['sagu', 'gula melaka', 'santan', 'sejuk'],
    bahan: [
      {
        tajuk: 'Sagu',
        bahan: [
          { qty: 200, unit: 'g', nama: 'sagu (mutiara)' },
          { qty: 2, unit: 'liter', nama: 'air' }
        ]
      },
      {
        tajuk: 'Sirap & santan',
        bahan: [
          { qty: 200, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 100, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan' },
          { qty: 250, unit: 'ml', nama: 'santan pekat' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus sagu', teks: 'Masukkan sagu ke dalam air yang mendidih kuat. Kacau supaya tidak melekat.', minit: 12 },
      {
        tajuk: 'Tutup',
        teks: 'Bila sagu hampir jernih dengan titik putih kecil di tengah, tutup api dan tutup periuk. Biar sehingga titik putih hilang.',
        minit: 10
      },
      { tajuk: 'Bilas', teks: 'Tuang ke dalam penapis dan bilas di bawah air paip sejuk sehingga kanji hilang.' },
      { tajuk: 'Acuan', teks: 'Isi ke dalam cawan kecil atau acuan dan sejukkan dalam peti.', minit: 120 },
      { tajuk: 'Sirap', teks: 'Masak gula melaka, air dan pandan sehingga pekat sedikit. Tapis.', minit: 8 },
      { tajuk: 'Santan', teks: 'Panaskan santan dan garam dengan api kecil (jangan mendidih), kemudian sejukkan.' },
      { tajuk: 'Hidang', teks: 'Terbalikkan sagu ke dalam mangkuk. Siram santan dan sirap gula melaka.' }
    ],
    versiAnak: 'Sagu licin dan melekit — beri sedikit-sedikit kepada si 2 tahun.'
  },
  {
    id: 'bubur-cha-cha',
    nama: 'Bubur Cha Cha',
    ringkasan: 'Ubi keledek oren dan ungu, keladi serta sagu dalam kuah santan pandan. Berwarna-warni!',
    kategori: 'pencuci-mulut',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['bubur', 'ubi', 'santan', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'ubi keledek oren', nota: 'potong dadu 1.5 cm' },
          { qty: 200, unit: 'g', nama: 'ubi keledek ungu', nota: 'potong dadu 1.5 cm' },
          { qty: 200, unit: 'g', nama: 'keladi', nota: 'potong dadu 1.5 cm' },
          { qty: 50, unit: 'g', nama: 'sagu kecil' },
          { qty: 800, unit: 'ml', nama: 'air' },
          { qty: 100, unit: 'g', nama: 'gula pasir' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Kukus ubi',
        teks: 'Kukus ubi keledek dan keladi secara berasingan sehingga lembut tetapi masih berbentuk.',
        minit: 15,
        petua: 'Kukus berasingan supaya warna ungu tidak melunturkan yang lain.'
      },
      { tajuk: 'Sagu', teks: 'Rebus sagu dalam periuk lain sehingga jernih. Tapis dan bilas.', minit: 10 },
      { tajuk: 'Kuah', teks: 'Didihkan air, gula dan pandan. Masukkan santan dan garam. ' + SANTAN_PECAH, minit: 5 },
      { tajuk: 'Satukan', teks: 'Masukkan ubi, keladi dan sagu. Panaskan 2 minit dan tutup api.', minit: 2 }
    ],
    amaran: ['Pakai sarung tangan semasa mengupas keladi — getahnya menyebabkan gatal. Keladi mesti masak sepenuhnya.']
  },
  {
    id: 'puding-roti',
    nama: 'Puding Roti',
    ringkasan: 'Cara terbaik habiskan roti lebih — lembut seperti kastard dengan kismis dan kayu manis.',
    kategori: 'pencuci-mulut',
    masa: 70,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['bakar', 'roti', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 8, unit: 'keping', nama: 'roti putih', nota: 'sehari dua lebih elok, potong dadu' },
          { qty: 500, unit: 'ml', nama: 'susu segar' },
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 80, unit: 'g', nama: 'gula pasir' },
          { qty: 40, unit: 'g', nama: 'mentega', nota: 'cairkan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', nota: 'pilih yang bebas alkohol', semakHalal: true },
          { qty: 50, unit: 'g', nama: 'kismis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kayu manis' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 170°C. Sapu mentega pada bekas pembakar.' },
      { tajuk: 'Kastard', teks: 'Pukul telur dan gula. Masukkan susu, mentega cair dan vanila.' },
      { tajuk: 'Rendam', teks: 'Susun roti dan kismis dalam bekas. Tuang kastard dan tekan roti supaya terendam. Tabur kayu manis.', minit: 15 },
      {
        tajuk: 'Bakar',
        teks: 'Letak bekas dalam dulang berisi air panas (separas 2 cm). Bakar sehingga set dan atasnya keemasan.',
        minit: 45,
        petua: 'Cara "mandi air" ini menjadikan puding lembut dan tidak berlubang.'
      }
    ],
    petua: ['Esen vanila biasa mengandungi alkohol — pilih yang berlogo halal, atau tinggalkan terus.'],
    versiAnak: 'Sesuai untuk si 2 tahun (telur masak penuh). Kismis — potong kecil untuk bawah 3 tahun.'
  },
  {
    id: 'kek-batik',
    nama: 'Kek Batik',
    ringkasan: 'Kek coklat biskut Marie tanpa bakar. Sejuk, pekat dan wajib di setiap rumah terbuka.',
    kategori: 'pencuci-mulut',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    tag: ['tanpa bakar', 'coklat', 'biskut', 'mesra-anak'],
    bahan: [
      {
        tajuk: 'Kek',
        bahan: [
          { qty: 400, unit: 'g', nama: 'biskut Marie', nota: 'patah 4', semakHalal: true },
          { qty: 200, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 1, unit: 'tin', nama: 'susu pekat manis (390 g)', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'serbuk koko', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'serbuk minuman coklat malt', semakHalal: true }
        ]
      },
      {
        tajuk: 'Salutan (pilihan)',
        bahan: [
          { qty: 150, unit: 'g', nama: 'coklat masakan', semakHalal: true },
          { qty: 100, unit: 'ml', nama: 'krim putar', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lapik loyang', teks: 'Lapik loyang roti (±23 × 13 cm) dengan kertas minyak.' },
      { tajuk: 'Cairkan', teks: 'Cairkan mentega dengan api kecil. Masukkan susu pekat, koko dan serbuk coklat malt.' },
      { tajuk: 'Masak', teks: 'Kacau berterusan dengan api kecil sehingga licin, berkilat dan pekat sedikit.', minit: 5 },
      { tajuk: 'Gaul biskut', teks: 'Tutup api. Masukkan biskut dan kaup sehingga semua bersalut.' },
      { tajuk: 'Mampatkan', teks: 'Masukkan ke dalam loyang dan tekan sekuat-kuatnya supaya tiada ruang kosong.' },
      { tajuk: 'Salutan', teks: 'Panaskan krim sehingga hampir mendidih, tuang atas coklat cincang dan kacau sehingga licin. Siram di atas kek.' },
      { tajuk: 'Sejukkan', teks: 'Simpan dalam peti sejuk sehingga keras sebelum dipotong.', minit: 240 }
    ],
    petua: ['Potong dengan pisau yang dicelup air panas dan dilap kering untuk potongan cantik.', 'Tahan 1 minggu dalam peti sejuk.'],
    amaran: ['Banyak gula — sepotong kecil sudah cukup untuk si 2 dan 5 tahun.']
  },
  {
    id: 'cendol',
    nama: 'Cendol',
    ringkasan: 'Cendol pandan buatan sendiri dengan santan, gula melaka dan ais kisar. Penawar hari panas.',
    kategori: 'pencuci-mulut',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['sejuk', 'gula melaka', 'pandan', 'santan'],
    bahan: [
      {
        tajuk: 'Cendol',
        bahan: [
          { qty: 100, unit: 'g', nama: 'tepung hun kwe', semakHalal: true },
          { qty: 600, unit: 'ml', nama: 'jus pandan', nota: 'kisar 20 helai daun pandan dengan 600 ml air, tapis' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { nama: 'semangkuk besar air berais' }
        ]
      },
      {
        tajuk: 'Sirap gula melaka',
        bahan: [
          { qty: 250, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 150, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan' }
        ]
      },
      {
        tajuk: 'Hidangan',
        bahan: [
          { qty: 500, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'tin', nama: 'kacang merah manis', nota: 'pilihan', semakHalal: true },
          { nama: 'ais kisar atau ais ketul' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap', teks: 'Masak gula melaka, air dan pandan sehingga pekat sedikit. Tapis dan sejukkan.', minit: 10 },
      { tajuk: 'Santan', teks: 'Panaskan santan dan garam dengan api kecil (jangan mendidih). Sejukkan dalam peti.', minit: 5 },
      { tajuk: 'Bancuh tepung', teks: 'Bancuh tepung hun kwe, jus pandan, gula dan garam sehingga tiada ketul.' },
      {
        tajuk: 'Masak',
        teks: 'Kacau berterusan dengan api sederhana sehingga adunan pekat, jernih dan berkilat.',
        minit: 8,
        petua: 'Jangan berhenti kacau — tepung cepat berketul di dasar periuk.'
      },
      {
        tajuk: 'Tekan',
        teks: 'Semasa masih panas, tekan adunan melalui acuan cendol atau penapis berlubang besar terus ke dalam air berais.',
        petua: 'Tiada acuan? Isi dalam beg plastik tebal, potong hujung dan picit.'
      },
      { tajuk: 'Rendam', teks: 'Biar cendol dalam air berais sehingga keras sedikit, kemudian toskan.', minit: 10 },
      { tajuk: 'Hidang', teks: 'Dalam mangkuk: ais, cendol, kacang merah, santan dan siram sirap gula melaka.' }
    ],
    petua: ['Cendol tahan 2 hari dalam peti sejuk jika direndam dalam air sejuk.'],
    versiAnak: 'Untuk si 2 tahun, kurangkan ais dan sirap. Cendol licin — beri sedikit-sedikit.'
  },
  {
    id: 'agar-agar-santan',
    nama: 'Agar-agar Gula Melaka Santan',
    ringkasan: 'Puding dua lapis — gula melaka di bawah, santan putih di atas. Set sendiri tanpa peti!',
    kategori: 'pencuci-mulut',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    tag: ['agar-agar', 'gula melaka', 'santan', 'sejuk', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 10, unit: 'g', nama: 'serbuk agar-agar', nota: '1 paket — rumpai laut, BUKAN gelatin', semakHalal: true },
          { qty: 1, unit: 'liter', nama: 'air' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 60, unit: 'g', nama: 'gula pasir' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 300, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Larutkan agar-agar',
        teks: 'Tabur serbuk agar-agar ke dalam air sejuk dan kacau. Didihkan sambil dikacau sehingga larut sepenuhnya.',
        minit: 5,
        petua: 'Agar-agar mesti mendidih betul-betul, jika tidak ia tidak akan set.'
      },
      { tajuk: 'Gula', teks: 'Masukkan gula melaka, gula pasir dan pandan. Masak sehingga gula larut. Buang pandan dan tapis.', minit: 3 },
      { tajuk: 'Lapis bawah', teks: 'Tuang separuh ke dalam acuan atau bekas 20 cm. Biar sehingga permukaan berkulit tetapi masih melekit apabila disentuh.', minit: 10 },
      {
        tajuk: 'Lapis atas',
        teks: 'Masukkan santan dan garam ke dalam baki adunan. Panaskan dengan api kecil (jangan mendidih kuat). Tuang perlahan-lahan menggunakan sudu ke atas lapisan pertama.',
        petua: 'Jika lapisan bawah terlalu keras, dua lapisan akan terpisah semasa dipotong.'
      },
      { tajuk: 'Set', teks: 'Biar set pada suhu bilik, kemudian sejukkan dalam peti sebelum dipotong.', minit: 60 }
    ],
    petua: ['Agar-agar set pada suhu bilik dan tidak cair dalam cuaca panas — sesuai untuk dibawa ke kenduri.'],
    versiAnak: 'Potong dadu kecil untuk si 2 tahun. Sesuai sebagai snek sejuk selepas tidur petang.'
  }
];
