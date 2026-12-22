import type { Resepi } from '../types';

// Masakan Korea versi halal.
// - Gochujang: kajian mendapati hampir semua gochujang biasa mengandungi etanol (주정) sebagai pengawet.
//   Beli yang berlogo halal (JAKIM, MUI atau KMF Korea) — CJ dan Sajo ada versi halal di Malaysia.
// - Tteok (kek beras) kilang juga selalu disembur etanol — pilih berlogo halal.
// - Mirin / soju / cheongju (arak masak) diganti jus pir atau epal parut.
// - Daging babi (samgyeopsal) dalam resepi asal diganti daging lembu.
const GOCHUJANG = 'Gochujang biasa hampir selalu mengandungi alkohol (tertulis 주정 atau "ethanol/spirit") sebagai pengawet. Beli gochujang berlogo halal JAKIM atau MUI — ada di pasar raya besar dan kedai Korea di Malaysia.';
const TANPA_ARAK = 'Resepi asal guna mirin atau arak masak Korea. Di sini diganti pir/epal parut — enzimnya juga melembutkan daging, dan rasa manisnya sama.';

export const KOREA: Resepi[] = [
  {
    id: 'ayam-goreng-korea',
    nama: 'Ayam Goreng Korea (Yangnyeom)',
    ringkasan: 'Ayam digoreng dua kali sampai sangat rangup, kemudian disalut sos gochujang madu yang pedas-manis melekit. Tabur bijan dan kacang.',
    kategori: 'korea',
    negara: 'kr',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    tag: ['ayam', 'goreng', 'budak suka', 'snek'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'kepak ayam atau peha', nota: 'potong kecil' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu teh', nama: 'halia', nota: 'parut' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung jagung' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos yangnyeom',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'gochujang', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 3, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang halus' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' },
          { qty: 3, unit: 'sudu besar', nama: 'air' }
        ]
      },
      {
        tajuk: 'Hiasan',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'sangai' },
          { qty: 2, unit: 'sudu besar', nama: 'kacang tanah', nota: 'hancur, pilihan' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Lap ayam sampai kering. Gaul dengan garam, lada hitam dan halia. Biar 15 minit.', minit: 15 },
      { tajuk: 'Salut', teks: 'Gaul tepung jagung, tepung gandum dan serbuk penaik. Salut ayam rata, tepuk buang lebihan.' },
      { tajuk: 'Goreng pertama', teks: 'Goreng dalam minyak 170°C sampai masak dan kuning pucat. Angkat, toskan dan rehatkan.', minit: 10, petua: 'Jangan masukkan terlalu banyak sekali — minyak akan sejuk dan ayam berminyak.' },
      { tajuk: 'Goreng kedua', teks: 'Naikkan minyak ke 190°C. Goreng semula ayam sampai perang keemasan dan sangat rangup.', minit: 3, petua: 'Goreng dua kali inilah rahsia ayam Korea tetap rangup walaupun disalut sos.' },
      { tajuk: 'Masak sos', teks: 'Dalam kuali lain, masak semua bahan sos atas api sederhana sampai mendidih dan pekat berkilat.', minit: 3 },
      { tajuk: 'Salut & hidang', teks: 'Tutup api. Masukkan ayam, gaul pantas sampai bersalut. Tabur bijan, kacang dan daun bawang. Hidang segera.' }
    ],
    versiAnak: 'Asingkan ayam sebelum disalut — buat sos kicap madu untuk anak: 2 sudu besar kicap, 2 sudu besar madu, 1 ulas bawang putih, masak sampai pekat (ayam "ganjang"). Tinggalkan kacang untuk anak bawah 5 tahun.',
    amaran: [GOCHUJANG],
    petua: ['Air fryer: sembur minyak, 200°C selama 20 minit, terbalikkan separuh masa. Kurang rangup sedikit tetapi jauh lebih mudah.'],
    simpan: { peti: 2, beku: 0, panaskan: 'Panaskan dalam air fryer 180°C 5 minit. Tidak sesuai dibekukan selepas bersos.' }
  },
  {
    id: 'bulgogi-daging',
    nama: 'Bulgogi Daging',
    ringkasan: 'Daging lembu dihiris nipis dan diperap kicap manis dengan pir, bawang putih dan minyak bijan, kemudian dipanggang cepat atas api besar.',
    kategori: 'korea',
    negara: 'kr',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['daging', 'nasi', 'budak suka', 'tak pedas', 'bbq'],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 600, unit: 'g', nama: 'daging lembu (ribeye atau sirloin)', nota: 'hiris sangat nipis' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'potong 4 cm' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'hiris nipis, pilihan' }
        ]
      },
      {
        tajuk: 'Perapan',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'kicap' },
          { qty: 2, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 0.5, unit: 'biji', nama: 'pir atau epal', nota: 'parut halus' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu teh', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'sangai' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'nasi putih' },
          { qty: 1, unit: 'biji', nama: 'salad (daun selada)', nota: 'untuk dibalut, pilihan' },
          { qty: 1, unit: 'cawan', nama: 'kimchi', semakHalal: true, nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Hiris daging', teks: 'Bekukan daging 30–45 minit sampai separa keras, kemudian hiris setipis mungkin melintang urat.', minit: 40, petua: 'Daging hiris nipis untuk shabu-shabu/steamboat di pasar raya juga boleh terus digunakan.' },
      { tajuk: 'Perap', teks: 'Gaul semua bahan perapan. Masukkan daging, bawang besar dan lobak merah. Gaul dengan tangan. Perap sekurang-kurangnya 30 minit, terbaik semalaman.', minit: 30 },
      { tajuk: 'Panggang', teks: 'Panaskan kuali besi atau kuali leper sampai berasap. Masak daging sedikit-sedikit dalam satu lapisan sampai perang dan berkaramel di tepi.', minit: 3, petua: 'Jangan penuhkan kuali — daging akan berair dan rebus, bukan panggang.' },
      { tajuk: 'Daun bawang', teks: 'Masukkan daun bawang di akhir, kacau 30 saat.' },
      { tajuk: 'Hidang', teks: 'Hidang atas nasi panas dengan kimchi, atau balut dalam daun salad dengan sedikit nasi.' }
    ],
    versiAnak: 'Terus sesuai — manis, tak pedas dan lembut. Potong kecil untuk anak 2 tahun.',
    petua: [TANPA_ARAK],
    simpan: { peti: 3, beku: 12, panaskan: 'Bekukan daging yang SUDAH diperap tetapi belum dimasak — cair semalaman dalam peti, terus panggang.' }
  },
  {
    id: 'bibimbap',
    nama: 'Bibimbap',
    ringkasan: 'Semangkuk nasi dengan sayur bertumis yang disusun berwarna-warni, daging cincang manis, telur mata dan sos gochujang — gaul semua sebelum makan.',
    kategori: 'korea',
    negara: 'kr',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['nasi', 'daging', 'sayur', 'telur'],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 250, unit: 'g', nama: 'daging lembu cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap' },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' }
        ]
      },
      {
        tajuk: 'Sayur (namul)',
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'bayam' },
          { qty: 2, unit: 'cawan', nama: 'taugeh' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'potong batang mancis' },
          { qty: 1, unit: 'biji', nama: 'timun atau zucchini', nota: 'potong batang mancis' },
          { qty: 6, unit: 'biji', nama: 'cendawan shiitake', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'sangai' }
        ]
      },
      {
        tajuk: 'Sos bibimbap',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'gochujang', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka beras' },
          { qty: 1, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'nasi putih (beras Jepun atau beras biasa)' },
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Daging', teks: 'Gaul daging cincang dengan kicap, gula, bawang putih dan minyak bijan. Tumis sampai kering dan berkilat. Angkat.', minit: 6 },
      { tajuk: 'Celur sayur hijau', teks: 'Celur bayam 30 saat dan taugeh 2 minit. Bilas air sejuk, perah kering. Gaul setiap satu berasingan dengan sedikit minyak bijan, garam, bawang putih dan bijan.', minit: 5 },
      { tajuk: 'Tumis sayur lain', teks: 'Tumis lobak merah, timun/zucchini dan cendawan berasingan dengan sedikit minyak dan garam, masing-masing 1–2 minit.', minit: 6, petua: 'Masak berasingan supaya setiap sayur kekal warnanya — itulah keindahan bibimbap.' },
      { tajuk: 'Sos', teks: 'Kacau semua bahan sos bibimbap sampai licin.' },
      { tajuk: 'Telur', teks: 'Goreng telur mata, biar kuning masih cair.', minit: 3 },
      { tajuk: 'Susun', teks: 'Letak nasi dalam mangkuk. Susun setiap sayur dan daging dalam kelompok di sekeliling atas nasi. Letak telur di tengah, tabur bijan, hidang dengan sos.', petua: 'Kalau ada mangkuk batu (dolsot) atau kuali besi kecil, panaskan dengan minyak bijan dahulu — nasi bawah jadi kerak rangup.' }
    ],
    versiAnak: 'Hidang tanpa sos gochujang — gaul dengan sedikit kicap dan minyak bijan. Masak telur sampai kuning keras untuk anak kecil.',
    amaran: [GOCHUJANG]
  },
  {
    id: 'japchae',
    nama: 'Japchae',
    ringkasan: 'Sohun ubi keledek Korea yang licin dan kenyal, digaul dengan daging, sayur berwarna dan sos kicap-minyak bijan manis. Hidangan perayaan Korea.',
    kategori: 'korea',
    negara: 'kr',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'daging', 'sayur', 'tak pedas', 'budak suka'],
    bahan: [
      {
        tajuk: 'Utama',
        bahan: [
          { qty: 200, unit: 'g', nama: 'sohun ubi keledek Korea (dangmyeon)' },
          { qty: 200, unit: 'g', nama: 'daging lembu', nota: 'hiris nipis batang' },
          { qty: 1, unit: 'ikat', nama: 'bayam' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'potong batang mancis' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'hiris' },
          { qty: 6, unit: 'biji', nama: 'cendawan shiitake', nota: 'hiris' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'potong 4 cm' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: 'pisahkan kuning & putih, pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'kicap' },
          { qty: 2.5, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'sangai' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sos & daging', teks: 'Gaul semua bahan sos. Ambil 1 sudu besar sos untuk perap daging.' },
      { tajuk: 'Rebus sohun', teks: 'Rebus sohun dalam air mendidih sampai lembut dan lutsinar. Toskan, bilas air sejuk, gunting 2–3 kali supaya tidak terlalu panjang.', minit: 7, petua: 'Gaul sohun dengan 1 sudu teh minyak bijan selepas ditoskan supaya tidak melekat.' },
      { tajuk: 'Telur (jidan)', teks: 'Goreng kuning dan putih telur berasingan sebagai telur dadar sangat nipis, gulung dan hiris halus.', minit: 4 },
      { tajuk: 'Masak sayur', teks: 'Celur bayam 30 saat, perah kering. Tumis bawang besar, lobak merah, lada benggala dan cendawan dengan sedikit garam — masing-masing sekejap, kekalkan rangup.', minit: 8 },
      { tajuk: 'Masak daging', teks: 'Tumis daging yang diperap sampai masak.', minit: 3 },
      { tajuk: 'Gaul', teks: 'Dalam kuali besar atas api perlahan, masukkan sohun dan baki sos, gaul 2 minit sampai sohun menyerap sos dan berkilat. Masukkan semua sayur, daging dan daun bawang, gaul rata.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Hidang suam atau suhu bilik, dihiasi telur hiris dan bijan.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas dan manis. Gunting sohun pendek-pendek untuk anak 2 tahun.',
    petua: ['Dangmyeon diperbuat daripada kanji ubi keledek — lebih tebal dan kenyal daripada sohun kacang hijau biasa. Ada di kedai Korea dan pasar raya besar.', TANPA_ARAK],
    simpan: { peti: 3, beku: 0, panaskan: 'Panaskan dalam kuali dengan sedikit air dan minyak bijan. Sohun jadi keras dalam peti — akan lembut semula bila dipanaskan.' }
  },
  {
    id: 'tteokbokki',
    nama: 'Tteokbokki',
    ringkasan: 'Kek beras kenyal dan kek ikan dimasak dalam sos gochujang merah pekat yang pedas-manis — snek jalanan Korea yang paling terkenal.',
    kategori: 'korea',
    negara: 'kr',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 3,
    tag: ['snek', 'pedas', 'jalanan', 'cepat'],
    bahan: [
      {
        tajuk: 'Utama',
        bahan: [
          { qty: 500, unit: 'g', nama: 'kek beras Korea (tteok)', semakHalal: true },
          { qty: 2, unit: 'keping', nama: 'kek ikan Korea (eomuk) atau fishcake', nota: 'potong segi tiga', semakHalal: true },
          { qty: 2.5, unit: 'cawan', nama: 'stok ikan bilis', nota: 'atau air' },
          { qty: 1, unit: 'cawan', nama: 'kobis', nota: 'potong' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'potong 4 cm' },
          { qty: 2, unit: 'biji', nama: 'telur rebus' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'gochujang', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili Korea (gochugaru)', nota: 'atau serbuk cili biasa ½ sudu besar' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam tteok', teks: 'Jika tteok keras (dari peti beku atau peti), rendam dalam air suam supaya lembut dan tidak retak.', minit: 15 },
      { tajuk: 'Didihkan sos', teks: 'Didihkan stok ikan bilis dalam kuali leper. Masukkan semua bahan sos, kacau sampai larut.', minit: 3 },
      { tajuk: 'Masak tteok', teks: 'Masukkan tteok dan kobis. Masak api sederhana sambil kacau supaya tidak melekat, sampai tteok lembut dan sos memekat.', minit: 8 },
      { tajuk: 'Kek ikan & telur', teks: 'Masukkan kek ikan, telur rebus dan daun bawang. Masak lagi sampai sos pekat berkilat menyalut tteok.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Hidang panas. Tteok akan mengeras bila sejuk.' }
    ],
    versiAnak: 'Untuk anak, buat versi "gungjung tteokbokki" tidak pedas: tumis tteok dengan daging, sayur dan sos kicap-gula-minyak bijan. Potong tteok kepada kepingan kecil.',
    amaran: [
      GOCHUJANG,
      'Tteok kilang biasanya disembur etanol sebagai pengawet — beli yang berlogo halal. Kek ikan (eomuk) juga perlu disemak.',
      'Tteok sangat kenyal dan melekit — bahaya tercekik untuk kanak-kanak kecil. Potong kecil-kecil untuk anak 5 tahun, dan jangan beri kepada anak 2 tahun.'
    ]
  },
  {
    id: 'kimchi-jjigae-daging',
    nama: 'Kimchi Jjigae Daging',
    ringkasan: 'Stew kimchi Korea yang masam-pedas dan berasap, dengan daging lembu dan tauhu lembut — sedap dengan nasi panas pada hari hujan.',
    kategori: 'korea',
    negara: 'kr',
    masa: 40,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['sup', 'daging', 'tauhu', 'pedas'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'kimchi masam (kimchi lama)', nota: 'potong, dengan airnya', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air kimchi' },
          { qty: 250, unit: 'g', nama: 'daging lembu berlemak (brisket)', nota: 'hiris nipis' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili Korea (gochugaru)' },
          { qty: 1, unit: 'sudu besar', nama: 'gochujang', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap' },
          { qty: 3, unit: 'cawan', nama: 'stok ikan bilis atau air' },
          { qty: 1, unit: 'bungkus', nama: 'tauhu lembut', nota: 'potong tebal' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'potong' },
          { qty: 1, unit: 'biji', nama: 'cili hijau', nota: 'hiris, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis daging', teks: 'Dalam periuk, tumis daging dengan minyak bijan sampai berubah warna.', minit: 3 },
      { tajuk: 'Tumis kimchi', teks: 'Masukkan kimchi, bawang besar dan bawang putih. Tumis sampai kimchi layu dan wangi.', minit: 5, petua: 'Menumis kimchi dahulu memberi rasa lebih dalam. Kimchi yang sudah masam (lebih 2 minggu) paling sedap untuk jjigae.' },
      { tajuk: 'Kuah', teks: 'Masukkan gochugaru, gochujang, gula, kicap, air kimchi dan stok. Didihkan, kemudian reneh.', minit: 15 },
      { tajuk: 'Tauhu', teks: 'Masukkan tauhu, daun bawang dan cili hijau. Reneh perlahan tanpa dikacau supaya tauhu tidak hancur.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Hidang menggelegak dalam periuk dengan nasi putih panas.' }
    ],
    versiAnak: 'Terlalu pedas dan masam untuk anak kecil. Asingkan daging dan tauhu sebelum masuk kimchi dan cili — reneh dengan stok, kicap dan sedikit minyak bijan jadi sup tauhu untuk anak.',
    amaran: [
      GOCHUJANG,
      'Kimchi biasanya mengandungi sos ikan atau udang masin (halal), tetapi sesetengah jenama ada pengawet beralkohol — pilih berlogo halal atau buat sendiri.'
    ],
    petua: ['Resepi asal guna daging babi berlemak — di sini diganti brisket lembu yang juga berlemak dan cepat empuk.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Panaskan atas api sederhana. Rasa lebih sedap esok hari.' }
  }
];
