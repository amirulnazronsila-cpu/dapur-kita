import type { Resepi } from '../types';

// Resepi bayi 6–12 bulan. Tiada garam, gula atau madu.
const TIADA_GARAM = 'Tiada garam, gula atau madu untuk bayi bawah 12 bulan.';
const SUAM = 'Uji suhu di pergelangan tangan sebelum menyuap — mesti suam, bukan panas.';

export const BAYI: Resepi[] = [
  {
    id: 'bubur-nasi-pertama',
    nama: 'Bubur Nasi Pertama',
    ringkasan: 'Bubur nasi yang sangat licin — makanan pertama yang lembut dan mudah dihadam.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['bayi', 'bubur', 'makanan pertama'],
    bahan: [
      {
        bahan: [
          { qty: 0.25, unit: 'cawan', nama: 'beras', nota: 'basuh sampai air jernih' },
          { qty: 2.5, unit: 'cawan', nama: 'air' },
          { nama: 'susu ibu atau susu formula', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam', teks: 'Rendam beras dalam air 30 minit supaya cepat lembut.', minit: 30 },
      {
        tajuk: 'Rebus',
        teks: 'Masukkan beras dan air dalam periuk. Biar mendidih, kemudian kecilkan api. Masak sambil kacau sekali-sekala sehingga beras kembang dan hancur.',
        minit: 30
      },
      { tajuk: 'Kisar licin', teks: 'Kisar atau tapis bubur sehingga sangat licin, tiada ketul langsung.' },
      {
        tajuk: 'Cairkan',
        teks: 'Campurkan susu ibu atau formula sedikit demi sedikit sehingga cair seperti krim. Mulakan dengan 1–2 sudu teh sahaja.'
      }
    ],
    petua: [
      'Bila bayi sudah biasa, campurkan bubur ini dengan puri labu atau ubi keledek.',
      'Bekukan dalam acuan ais. Tahan 1 bulan dalam peti beku.'
    ],
    amaran: [TIADA_GARAM, SUAM, 'Mulakan makanan pejal hanya bila doktor/klinik kata sudah sedia (biasanya 6 bulan).']
  },
  {
    id: 'puri-ubi-keledek',
    nama: 'Puri Ubi Keledek',
    ringkasan: 'Manis semula jadi, licin dan kaya vitamin A. Antara puri kegemaran bayi.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['bayi', 'puri'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'ubi keledek oren (±250 g)', nota: 'kupas, potong dadu' },
          { nama: 'air kukusan, susu ibu atau formula', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus', teks: 'Kukus ubi keledek sehingga sangat lembut dan mudah dihancurkan dengan garpu.', minit: 20 },
      { tajuk: 'Kisar', teks: 'Kisar sehingga licin. Masukkan sedikit air kukusan atau susu sampai cair seperti yogurt.' },
      { tajuk: 'Hidang', teks: 'Biar suam dan suap 1–3 sudu teh. Selebihnya sejukkan atau bekukan.' }
    ],
    petua: ['Untuk 8 bulan ke atas, lenyek sahaja dengan garpu — sedikit bertekstur.', 'Sedap dicampur dengan sedikit puri epal.'],
    amaran: [TIADA_GARAM, SUAM]
  },
  {
    id: 'puri-epal',
    nama: 'Puri Epal Kukus',
    ringkasan: 'Epal dikukus sampai lembut dan dikisar — manis, segar dan senang disediakan.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['bayi', 'puri', 'buah'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'epal merah manis', nota: 'kupas, buang empulur, potong kecil' },
          { qty: 2, unit: 'sudu besar', nama: 'air masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus', teks: 'Kukus epal sehingga lembut dan hampir hancur.', minit: 10 },
      { tajuk: 'Kisar', teks: 'Kisar dengan sedikit air sehingga licin.' },
      { tajuk: 'Sejukkan', teks: 'Biar suam. Simpan dalam bekas bersih di peti sejuk sehingga 2 hari.' }
    ],
    petua: ['Boleh ganti epal dengan pir — cara sama.'],
    amaran: [
      TIADA_GARAM,
      'Epal MENTAH yang keras adalah bahaya tercekik untuk budak bawah 4 tahun. Sentiasa kukus atau parut halus.'
    ]
  },
  {
    id: 'puri-avokado-pisang',
    nama: 'Lenyek Avokado & Pisang',
    ringkasan: 'Tanpa masak, siap dalam 3 minit. Lemak sihat untuk otak bayi yang sedang membesar.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['bayi', 'tanpa masak', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 0.5, unit: 'biji', nama: 'avokado masak', nota: 'lembut bila ditekan' },
          { qty: 0.5, unit: 'biji', nama: 'pisang masak', nota: 'yang ada bintik coklat paling manis' },
          { nama: 'susu ibu atau formula', nota: 'pilihan, untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Cedok', teks: 'Cedok isi avokado dan kupas pisang. Masukkan ke dalam mangkuk.' },
      { tajuk: 'Lenyek', teks: 'Lenyek dengan garpu sehingga licin. Cairkan dengan sedikit susu jika terlalu pekat.' },
      { tajuk: 'Hidang segera', teks: 'Hidang terus — avokado cepat bertukar perang.' }
    ],
    petua: ['Untuk 9 bulan ke atas, potong avokado dan pisang jadi batang panjang untuk dipegang sendiri (makanan jari).'],
    amaran: [TIADA_GARAM]
  },
  {
    id: 'bubur-ikan-bayam',
    nama: 'Bubur Ikan & Bayam',
    ringkasan: 'Bubur berprotein dengan ikan putih dan bayam — memperkenalkan ikan kepada si kecil.',
    kategori: 'bayi-anak',
    umur: '8 bulan+',
    umurMin: 8,
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['bayi', 'bubur', 'ikan'],
    bahan: [
      {
        bahan: [
          { qty: 0.25, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 2.5, unit: 'cawan', nama: 'air' },
          { qty: 60, unit: 'g', nama: 'isi ikan putih', nota: 'siakap, kerapu atau ikan merah — tanpa tulang' },
          { qty: 1, unit: 'genggam', nama: 'daun bayam', nota: 'hiris halus' },
          { qty: 1, unit: 'cm', nama: 'halia', nota: 'hiris (buang selepas masak)' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak zaitun' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus beras', teks: 'Rebus beras, air dan halia. Bila mendidih, kecilkan api.', minit: 20 },
      {
        tajuk: 'Periksa ikan',
        teks: 'Raba isi ikan dengan jari untuk pastikan TIADA tulang langsung. Potong kecil.',
        petua: 'Langkah paling penting. Tulang halus boleh tersangkut di tekak bayi.'
      },
      { tajuk: 'Masak ikan', teks: 'Masukkan ikan. Masak sampai isi putih legap dan mudah hancur.', minit: 8 },
      { tajuk: 'Bayam', teks: 'Masukkan bayam dan masak 2 minit sahaja.', minit: 2 },
      {
        tajuk: 'Ikut umur',
        teks: 'Buang halia. Masukkan minyak zaitun. 8–9 bulan: kisar sedikit. 10 bulan ke atas: lenyek dengan garpu sahaja.'
      }
    ],
    petua: ['Ikan kaya omega-3 untuk perkembangan otak. Cuba 2 kali seminggu.'],
    amaran: [
      TIADA_GARAM,
      'Ikan ialah alahan biasa. Kali pertama, beri sedikit pada waktu pagi dan perhatikan ruam, bengkak atau muntah.',
      'Elak ikan tinggi merkuri untuk budak: ikan todak, jerung dan marlin.'
    ]
  },
  {
    id: 'lenyek-kentang-ayam',
    nama: 'Lenyek Kentang, Lobak & Ayam',
    ringkasan: 'Kentang lenyek berkrim dengan lobak merah dan ayam carik. Mengenyangkan dan lembut.',
    kategori: 'bayi-anak',
    umur: '9 bulan+',
    umurMin: 9,
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['bayi', 'ayam'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'kentang sederhana', nota: 'kupas, potong dadu' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'potong bulat nipis' },
          { qty: 60, unit: 'g', nama: 'isi dada ayam' },
          { qty: 1, unit: 'sudu teh', nama: 'mentega tanpa garam', semakHalal: true },
          { nama: 'susu ibu, formula atau air rebusan', nota: 'untuk lembutkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ayam', teks: 'Rebus ayam dalam air sehingga masak sepenuhnya (tiada warna merah jambu di tengah).', minit: 15 },
      { tajuk: 'Kukus sayur', teks: 'Kukus atau rebus kentang dan lobak merah sehingga sangat lembut.', minit: 15 },
      { tajuk: 'Carik ayam', teks: 'Carik ayam halus-halus, atau cincang dengan pisau.' },
      {
        tajuk: 'Lenyek',
        teks: 'Lenyek kentang dan lobak dengan mentega. Masukkan sedikit cecair sampai lembut. Gaul dengan ayam carik.'
      }
    ],
    petua: ['Simpan air rebusan ayam (tanpa garam) — guna sebagai stok untuk bubur.'],
    amaran: [TIADA_GARAM, SUAM]
  },
  {
    id: 'pancake-pisang',
    nama: 'Pancake Pisang & Oat',
    ringkasan: 'Tiga bahan sahaja, tanpa gula. Lembut, mudah dipegang — makanan jari yang sempurna.',
    kategori: 'bayi-anak',
    umur: '9 bulan+',
    umurMin: 9,
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['bayi', 'budak', 'sarapan', 'makanan jari'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'pisang masak', nota: 'lenyek' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 4, unit: 'sudu besar', nama: 'oat segera' },
          { nama: 'sedikit mentega atau minyak', nota: 'untuk kuali', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul', teks: 'Gaul pisang lenyek, telur dan oat sehingga sebati. Biar 5 minit supaya oat kembang.', minit: 5 },
      { tajuk: 'Panaskan kuali', teks: 'Panaskan kuali tidak melekat dengan api KECIL. Sapu sedikit mentega.' },
      {
        tajuk: 'Masak',
        teks: 'Letak 1 sudu besar adunan setiap satu. Masak 2 minit, terbalikkan dan masak 1–2 minit lagi sampai masak di tengah.',
        minit: 4
      },
      { tajuk: 'Potong', teks: 'Sejukkan dan potong jadi jalur sebesar jari orang dewasa supaya senang dipegang.' }
    ],
    petua: ['Untuk si 2 dan 5 tahun, hidang dengan sedikit madu (bukan untuk bayi!) atau buah potong.'],
    amaran: [
      'Telur ialah alahan biasa. Pastikan bayi sudah pernah cuba telur masak penuh sebelum ini.',
      'Pastikan telur masak sepenuhnya — tiada bahagian cair.'
    ]
  },
  {
    id: 'telur-dadar-sayur',
    nama: 'Telur Dadar Sayur Jari',
    ringkasan: 'Telur dadar lembut dengan sayur halus, dipotong jalur. Sesuai untuk bayi hingga budak sekolah.',
    kategori: 'bayi-anak',
    umur: '9 bulan+',
    umurMin: 9,
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['bayi', 'budak', 'telur', 'cepat', 'makanan jari'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'lobak merah', nota: 'parut halus' },
          { qty: 1, unit: 'sudu besar', nama: 'daun bawang atau bayam', nota: 'hiris sangat halus' },
          { qty: 1, unit: 'sudu besar', nama: 'susu' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul telur dan susu. Masukkan sayur dan gaul.' },
      { tajuk: 'Masak perlahan', teks: 'Panaskan minyak dengan api kecil. Tuang telur, tutup kuali dan biar masak perlahan.', minit: 4 },
      { tajuk: 'Terbalik', teks: 'Terbalikkan dan masak 1 minit lagi sampai masak penuh — tiada bahagian cair.', minit: 1 },
      { tajuk: 'Potong', teks: 'Potong jadi jalur panjang untuk bayi, atau bentuk segi tiga untuk budak.' }
    ],
    versiAnak: 'Untuk si 2 dan 5 tahun, boleh tambah secubit garam dan sedikit keju parut (berlogo halal).',
    amaran: ['Tiada garam untuk bayi bawah 12 bulan.', 'Telur mesti masak penuh untuk bayi dan budak kecil.']
  }
];
