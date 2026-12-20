import type { Resepi } from '../types';

// Fasa 14: resepi untuk mengenalkan makanan alahan dan peringkat tekstur.
// Tiada garam, gula atau madu. Semua bahan masak penuh.
const TIADA_GARAM = 'Tiada garam, gula, kicap atau madu untuk bayi bawah 12 bulan.';
const SUAM = 'Uji suhu di pergelangan tangan sebelum menyuap — mesti suam, bukan panas.';
const ALAHAN_PERTAMA =
  'Kali pertama: ¼ sudu teh sahaja, waktu siang di rumah, ketika bayi sihat. Satu alahan baru pada satu masa. Jika tiada reaksi, kali seterusnya ½ sudu teh dan tambah sedikit demi sedikit.';
const BEKU_KIUB = 'Bekukan dalam acuan ais bertutup. Tahan 1 bulan. Cairkan dalam peti sejuk semalaman.';

export const BAYI_PERTAMA: Resepi[] = [
  {
    id: 'puri-labu-telur',
    nama: 'Puri Labu & Telur Rebus',
    ringkasan: 'Cara paling mudah kenalkan telur: telur rebus masak penuh dilenyek ke dalam puri labu yang bayi sudah biasa.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    tekstur: 'licin',
    kenalkan: ['telur', 'labu'],
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['bayi', 'telur', 'alahan', 'puri'],
    bahan: [
      {
        bahan: [
          { qty: 150, unit: 'g', nama: 'labu kuning', nota: 'kupas, potong dadu' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { nama: 'susu ibu atau formula', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus labu', teks: 'Kukus labu sehingga sangat lembut, kira-kira 12 minit.', minit: 12 },
      {
        tajuk: 'Rebus telur masak penuh',
        teks: 'Masukkan telur dalam air mendidih dan rebus 10 minit. Rendam dalam air sejuk dan kupas. Kuning dan putih mesti keras sepenuhnya.',
        minit: 10
      },
      { tajuk: 'Kisar labu', teks: 'Kisar labu sehingga licin. Cairkan dengan susu ibu atau formula.' },
      {
        tajuk: 'Campur sedikit telur',
        teks: 'Lenyek telur dengan garpu sehingga halus. Kali pertama, campur ¼ sudu teh telur ke dalam 2–3 sudu besar puri labu. Baki telur boleh dimakan orang dewasa.',
        petua: 'Guna telur keseluruhan (kuning dan putih) — alahan biasanya pada putih telur, jadi kedua-duanya perlu dikenalkan.'
      },
      { tajuk: 'Perhatikan', teks: 'Suap pada waktu pagi atau tengah hari, dan perhatikan bayi selepas makan. Catat dalam Makanan Pertama.' }
    ],
    petua: ['Bila bayi sudah biasa dengan telur, beri lebih kurang 2 kali seminggu supaya badannya kekal biasa.', BEKU_KIUB],
    amaran: [ALAHAN_PERTAMA, 'Telur mesti masak penuh — jangan telur separuh masak.', TIADA_GARAM, SUAM]
  },
  {
    id: 'bubur-oat-kacang',
    nama: 'Bubur Oat & Mentega Kacang',
    ringkasan: 'Kenalkan kacang tanah dengan selamat: mentega kacang licin dicairkan ke dalam bubur oat pisang.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    tekstur: 'licin',
    kenalkan: ['kacang-tanah', 'oat', 'pisang'],
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['bayi', 'kacang tanah', 'alahan', 'bubur'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'oat segera' },
          { qty: 0.5, unit: 'cawan', nama: 'air', nota: 'atau susu ibu/formula' },
          { qty: 0.25, unit: 'biji', nama: 'pisang masak', nota: 'lenyek' },
          { qty: 0.25, unit: 'sudu teh', nama: 'mentega kacang licin', nota: 'tanpa garam & gula tambahan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'air panas', nota: 'untuk cairkan mentega kacang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak oat', teks: 'Masak oat dengan air atas api kecil sambil dikacau sehingga lembut dan pekat.', minit: 4 },
      { tajuk: 'Kisar', teks: 'Kisar atau lenyek sehingga licin. Campurkan pisang lenyek.' },
      {
        tajuk: 'Cairkan mentega kacang',
        teks: 'Dalam mangkuk kecil, kacau ¼ sudu teh mentega kacang dengan 1 sudu teh air panas sehingga cair seperti sos. Biar suam.',
        petua: 'Mentega kacang pekat boleh melekat di lelangit dan tekak bayi — mesti dicairkan.'
      },
      { tajuk: 'Campur & suap', teks: 'Kacau mentega kacang cair ke dalam bubur. Suap pada waktu siang dan perhatikan bayi.' }
    ],
    petua: ['Bila sudah kenal, campur ½–1 sudu teh mentega kacang 2 kali seminggu ke dalam bubur, puri atau lenyek ubi.'],
    amaran: [
      ALAHAN_PERTAMA,
      'JANGAN beri kacang utuh, kacang cincang atau mentega kacang pekat terus — bahaya tercekik sehingga 5 tahun.',
      'Bayi dengan ekzema teruk atau sudah ada alahan telur: bincang dengan doktor dahulu cara mengenalkan kacang.',
      TIADA_GARAM
    ]
  },
  {
    id: 'lenyek-ikan-kentang',
    nama: 'Lenyek Ikan & Kentang',
    ringkasan: 'Ikan kukus tanpa tulang dilenyek dengan kentang — protein dan omega-3 untuk otak bayi.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    tekstur: 'licin',
    kenalkan: ['ikan', 'kentang'],
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['bayi', 'ikan', 'alahan'],
    bahan: [
      {
        bahan: [
          { qty: 60, unit: 'g', nama: 'isi ikan salmon atau siakap', nota: 'tanpa kulit & tulang' },
          { qty: 1, unit: 'biji', nama: 'kentang sederhana', nota: 'kupas, potong dadu' },
          { qty: 1, unit: 'cm', nama: 'halia', nota: 'hiris, untuk kukus (buang)' },
          { nama: 'susu ibu atau formula', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus kentang', teks: 'Rebus kentang sehingga sangat lembut.', minit: 12 },
      { tajuk: 'Kukus ikan', teks: 'Kukus ikan bersama hirisan halia sehingga isi mudah dipecah dan legap di tengah.', minit: 8 },
      {
        tajuk: 'Raba tulang',
        teks: 'Pecahkan isi ikan dengan jari dan raba setiap bahagian untuk tulang halus. Buang halia.',
        petua: 'Tulang ikan adalah punca tercekik yang biasa — jangan langkau langkah ini.'
      },
      { tajuk: 'Lenyek', teks: 'Lenyek kentang dan ikan bersama, cairkan dengan susu ibu sehingga licin. Bayi 7 bulan+: biar sedikit berketul.' }
    ],
    petua: ['Ikan kembung dan ikan sardin segar juga baik, tetapi tulangnya lebih halus — raba dengan teliti.', BEKU_KIUB],
    amaran: [ALAHAN_PERTAMA, 'Elak ikan tinggi merkuri: todak, jerung, marlin.', TIADA_GARAM, SUAM]
  },
  {
    id: 'yogurt-pisang',
    nama: 'Yogurt Pisang Lenyek',
    ringkasan: 'Tanpa masak, siap 2 minit. Cara mudah kenalkan susu lembu melalui yogurt asli.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    tekstur: 'licin',
    kenalkan: ['susu-lembu', 'pisang'],
    masa: 2,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 1,
    tag: ['bayi', 'yogurt', 'alahan', 'tanpa masak'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'yogurt asli', nota: 'tanpa gula, penuh krim', semakHalal: true },
          { qty: 0.25, unit: 'biji', nama: 'pisang masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lenyek pisang', teks: 'Lenyek pisang dengan garpu sehingga licin.' },
      {
        tajuk: 'Campur yogurt',
        teks: 'Kali pertama, campur ¼ sudu teh yogurt ke dalam pisang lenyek. Bila sudah biasa, campur 1–2 sudu besar.'
      }
    ],
    petua: ['Pilih yogurt asli penuh krim — yogurt perisa dan yogurt "kanak-kanak" biasanya tinggi gula.'],
    amaran: [ALAHAN_PERTAMA, 'Susu lembu bukan minuman utama sebelum 12 bulan — yogurt dan sedikit susu dalam masakan tidak mengapa.', TIADA_GARAM]
  },
  {
    id: 'tauhu-bayam-lenyek',
    nama: 'Tauhu Sutera & Bayam Lenyek',
    ringkasan: 'Tauhu sutera kukus yang lembut seperti puding, dengan bayam — kenalkan soya dan zat besi.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    tekstur: 'licin',
    kenalkan: ['soya', 'bayam'],
    masa: 12,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['bayi', 'tauhu', 'soya', 'alahan'],
    bahan: [
      {
        bahan: [
          { qty: 100, unit: 'g', nama: 'tauhu sutera (silken)', nota: 'semak logo halal', semakHalal: true },
          { qty: 1, unit: 'genggam', nama: 'daun bayam', nota: 'basuh' },
          { nama: 'air kukusan atau susu ibu', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus tauhu', teks: 'Kukus tauhu 5 minit sehingga panas di tengah.', minit: 5 },
      { tajuk: 'Celur bayam', teks: 'Celur bayam dalam air mendidih 2 minit, toskan.', minit: 2 },
      { tajuk: 'Kisar', teks: 'Kisar tauhu dan bayam sehingga licin. Untuk 7 bulan+, lenyek dengan garpu sahaja.' }
    ],
    petua: ['Campur dengan bubur nasi supaya lebih mengenyangkan.'],
    amaran: [ALAHAN_PERTAMA, TIADA_GARAM, SUAM]
  },
  {
    id: 'bubur-daging-lobak',
    nama: 'Bubur Daging & Lobak',
    ringkasan: 'Daging cincang direbus lembut dalam bubur — sumber zat besi terbaik selepas 6 bulan.',
    kategori: 'bayi-anak',
    umur: '7 bulan+',
    umurMin: 7,
    tekstur: 'lenyek',
    kenalkan: ['daging', 'lobak-merah', 'beras'],
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['bayi', 'daging', 'zat besi', 'bubur'],
    bahan: [
      {
        bahan: [
          { qty: 0.25, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 60, unit: 'g', nama: 'daging lembu cincang', nota: 'tanpa lemak' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'parut halus' },
          { qty: 1, unit: 'cm', nama: 'halia', nota: 'ketuk (buang selepas masak)' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus bubur', teks: 'Rebus beras, air dan halia. Bila mendidih, kecilkan api.', minit: 10 },
      { tajuk: 'Masukkan daging', teks: 'Masukkan daging cincang sedikit demi sedikit sambil dikacau supaya tidak bergumpal.' },
      { tajuk: 'Masak perlahan', teks: 'Masukkan lobak. Masak 30 minit atas api kecil sehingga beras hancur dan daging sangat lembut.', minit: 30 },
      { tajuk: 'Lenyek', teks: 'Buang halia. Lenyek atau kisar sebentar — biar ada ketul lembut untuk 7–8 bulan.' }
    ],
    petua: ['Campur sedikit puri tomato atau oren selepas masak — vitamin C membantu penyerapan zat besi.', BEKU_KIUB],
    amaran: ['Daging mesti masak penuh — tiada warna merah jambu.', TIADA_GARAM, SUAM]
  },
  {
    id: 'bubur-udang-labu',
    nama: 'Bubur Udang & Labu',
    ringkasan: 'Udang masak dikisar halus dalam bubur labu — untuk mengenalkan udang dan kerang-kerangan.',
    kategori: 'bayi-anak',
    umur: '8 bulan+',
    umurMin: 8,
    tekstur: 'lenyek',
    kenalkan: ['kerang', 'labu', 'beras'],
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['bayi', 'udang', 'alahan', 'bubur'],
    bahan: [
      {
        bahan: [
          { qty: 0.25, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 2.5, unit: 'cawan', nama: 'air' },
          { qty: 80, unit: 'g', nama: 'labu kuning', nota: 'potong dadu kecil' },
          { qty: 3, unit: 'ekor', nama: 'udang', nota: 'buang kulit, kepala & urat' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus bubur', teks: 'Rebus beras, air dan labu atas api kecil sehingga beras kembang dan labu hancur.', minit: 35 },
      { tajuk: 'Masak udang', teks: 'Masukkan udang dan masak sehingga merah dan legap sepenuhnya.', minit: 4 },
      {
        tajuk: 'Kisar udang',
        teks: 'Angkat udang, cincang sangat halus atau kisar. Kali pertama, kacau ¼ sudu teh udang ke dalam semangkuk kecil bubur.'
      }
    ],
    petua: ['Bila sudah kenal, potong udang kecil-kecil (bukan utuh) untuk bayi 9 bulan+.'],
    amaran: [ALAHAN_PERTAMA, 'Udang mesti masak penuh. Jangan beri kerang/lala — sukar dipastikan masak sepenuhnya.', TIADA_GARAM, SUAM]
  },
  {
    id: 'jejari-sayur-kukus',
    nama: 'Jejari Sayur Kukus',
    ringkasan: 'Makanan jari pertama: batang sayur kukus yang lembut, senang digenggam dan dikunyah dengan gusi.',
    kategori: 'bayi-anak',
    umur: '8 bulan+',
    umurMin: 8,
    tekstur: 'jari',
    kenalkan: ['brokoli', 'lobak-merah', 'keledek'],
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['bayi', 'makanan jari', 'sayur'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'kuntum', nama: 'brokoli', nota: 'biar batang panjang untuk dipegang' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'potong batang sebesar jari dewasa' },
          { qty: 0.5, unit: 'biji', nama: 'ubi keledek', nota: 'potong batang tebal' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Potong', teks: 'Potong semua sayur sebesar dan sepanjang jari dewasa — cukup panjang untuk digenggam dengan hujung terkeluar dari tangan bayi.' },
      { tajuk: 'Kukus', teks: 'Kukus 10–12 minit sehingga sangat lembut.', minit: 12 },
      {
        tajuk: 'Uji kelembutan',
        teks: 'Tekan sebatang antara ibu jari dan jari telunjuk — mesti penyek dengan mudah. Jika tidak, kukus lagi.',
        petua: 'Ujian penyek ini guna untuk semua makanan jari bayi.'
      },
      { tajuk: 'Sejukkan & hidang', teks: 'Biar suam. Letak 2–3 batang atas dulang kerusi tinggi dan biar bayi meneroka sendiri.' }
    ],
    petua: ['Tersedak (gagging) — batuk dan muka merah — adalah normal semasa belajar. Tercekik adalah senyap; kenal bezanya.'],
    amaran: [
      'Bayi mesti duduk tegak dan sentiasa diawasi. Jangan biar makan sambil berbaring atau berjalan.',
      'Jangan beri lobak merah atau epal mentah — terlalu keras.',
      SUAM
    ]
  },
  {
    id: 'roti-telur-jari',
    nama: 'Roti Telur Jari',
    ringkasan: 'Roti dicelup telur dan dimasak lembut, dipotong jejari — kenalkan gandum, telur dan susu sekali gus.',
    kategori: 'bayi-anak',
    umur: '9 bulan+',
    umurMin: 9,
    tekstur: 'jari',
    kenalkan: ['gandum', 'telur', 'susu-lembu'],
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['bayi', 'makanan jari', 'telur', 'sarapan'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'keping', nama: 'roti gandum', nota: 'buang kulit keras' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'susu segar', nota: 'atau susu ibu' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kayu manis', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'mentega tanpa garam', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul telur', teks: 'Pukul telur, susu dan kayu manis dalam pinggan cetek.' },
      { tajuk: 'Celup roti', teks: 'Celup kedua-dua belah roti sehingga meresap.' },
      { tajuk: 'Masak', teks: 'Panaskan mentega dalam kuali api kecil. Masak roti 2 minit setiap belah sehingga telur masak sepenuhnya.', minit: 4 },
      { tajuk: 'Potong jejari', teks: 'Potong setiap keping kepada 3–4 jejari. Biar suam sebelum diberi.' }
    ],
    petua: ['Hanya beri resepi ini selepas telur, gandum dan susu lembu sudah dikenalkan satu persatu.', 'Untuk 12 bulan+, hidang dengan pisang hiris — tanpa sirap atau madu.'],
    amaran: ['Telur mesti masak penuh di tengah roti.', TIADA_GARAM, SUAM]
  }
];

/** Tag tekstur & makanan dikenalkan untuk resepi bayi/anak yang sedia ada. */
export const TEKSTUR_RESEPI: Record<string, Pick<Resepi, 'tekstur' | 'kenalkan'>> = {
  'bubur-nasi-pertama': { tekstur: 'licin', kenalkan: ['beras'] },
  'puri-ubi-keledek': { tekstur: 'licin', kenalkan: ['keledek'] },
  'puri-epal': { tekstur: 'licin', kenalkan: ['epal'] },
  'puri-labu': { tekstur: 'licin', kenalkan: ['labu'] },
  'puri-avokado-pisang': { tekstur: 'licin', kenalkan: ['avokado', 'pisang'] },
  'bubur-ikan-bayam': { tekstur: 'lenyek', kenalkan: ['ikan', 'bayam', 'beras'] },
  'lenyek-kentang-ayam': { tekstur: 'lenyek', kenalkan: ['kentang', 'lobak-merah', 'ayam'] },
  'bubur-nasi-ayam-labu': { tekstur: 'lenyek', kenalkan: ['ayam', 'labu', 'lobak-merah', 'beras'] },
  'pancake-pisang': { tekstur: 'jari', kenalkan: ['pisang', 'telur', 'oat'] },
  'telur-dadar-sayur': { tekstur: 'jari', kenalkan: ['telur', 'lobak-merah', 'bayam', 'susu-lembu'] },
  'mi-sup-ayam': { tekstur: 'keluarga', kenalkan: ['gandum', 'ayam', 'sawi'] },
  'sup-bebola-ayam': { tekstur: 'keluarga', kenalkan: ['ayam'] },
  'muffin-pisang': { tekstur: 'keluarga', kenalkan: ['gandum', 'telur', 'pisang'] }
};
