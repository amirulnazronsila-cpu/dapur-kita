import type { Resepi } from '../types';

// Masakan Barat versi halal, gaya kedai "western" Malaysia.
// TIADA wain, bir atau bacon babi — wain diganti stok, bacon diganti daging salai / beef bacon halal.
// Keju (enzim rennet), sos Worcestershire, krim dan daging salai: semak logo halal JAKIM.

export const BARAT: Resepi[] = [
  {
    id: 'kentang-goreng',
    nama: 'Kentang Goreng Rangup',
    ringkasan: 'Kentang goreng rangup di luar, gebu di dalam, guna teknik goreng dua kali. Sama sedap macam kedai makanan segera.',
    kategori: 'barat',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['kentang', 'sampingan', 'budak suka', 'snek'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'kentang russet atau kentang besar', nota: 'kupas, potong batang 1 cm' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka', nota: 'untuk air rebusan' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung', nota: 'pilihan, untuk lebih rangup' },
          { nama: 'minyak untuk menggoreng' },
          { qty: 1, unit: 'sudu teh', nama: 'garam halus' },
          { nama: 'sos tomato & sos cili', semakHalal: true, nota: 'untuk cicah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam', teks: 'Rendam batang kentang dalam air sejuk untuk buang kanji. Tukar air sekali.', minit: 30, petua: 'Kanji yang dibuang = kentang tidak melekat dan lebih rangup.' },
      { tajuk: 'Rebus sekejap', teks: 'Rebus dalam air bergaram dengan cuka sampai hampir lembut tetapi tidak hancur. Toskan dan keringkan atas tuala.', minit: 5 },
      { tajuk: 'Goreng pertama', teks: 'Gaul ringan dengan tepung jagung. Goreng dalam minyak 160°C sampai masak tetapi masih pucat. Angkat dan biar sejuk.', minit: 6 },
      { tajuk: 'Goreng kedua', teks: 'Panaskan minyak ke 190°C (minyak sangat panas). Goreng semula sampai keemasan dan rangup.', minit: 3, petua: 'Boleh bekukan selepas goreng pertama — terus goreng kali kedua bila mahu makan.' },
      { tajuk: 'Garam', teks: 'Toskan dan terus tabur garam ketika panas. Hidang dengan sos tomato.' }
    ],
    versiAnak: 'Terus sesuai. Potong lebih kecil dan kurangkan garam untuk anak 2 tahun.',
    petua: ['Air fryer: selepas rebus, sapu sedikit minyak dan goreng 200°C selama 18–20 minit, goncang di tengah.'],
    amaran: ['Minyak panas — jauhkan anak dari dapur ketika menggoreng.']
  },
  {
    id: 'chicken-chop',
    nama: 'Chicken Chop Sos Lada Hitam',
    ringkasan: 'Peha ayam tanpa tulang dipanggang garing kulit, disiram sos lada hitam pekat, dengan kentang goreng, coleslaw dan kacang panggang.',
    kategori: 'barat',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['ayam', 'western', 'budak suka'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'peha ayam tanpa tulang (berkulit)' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika atau serbuk cili', nota: 'pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos lada hitam',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1.5, unit: 'sudu besar', nama: 'lada hitam tumbuk kasar' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos Worcestershire', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap pekat', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'cawan', nama: 'air atau stok ayam' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan 2 sudu besar air' }
        ]
      },
      {
        tajuk: 'Coleslaw',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'kobis', nota: 'hiris halus' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'parut' },
          { qty: 4, unit: 'sudu besar', nama: 'mayonis', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka atau air limau' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Leperkan peha ayam supaya tebal sekata. Gaul dengan bawang putih, sos tiram, lada hitam, garam dan paprika.', minit: 30 },
      { tajuk: 'Coleslaw', teks: 'Gaul kobis, lobak, mayonis, gula dan cuka. Simpan dalam peti sejuk.' },
      { tajuk: 'Panggang ayam', teks: 'Panaskan kuali leper dengan minyak. Letak ayam bahagian kulit ke bawah, tekan dan masak api sederhana sampai kulit garing keemasan.', minit: 7, petua: 'Jangan alih ayam terlalu awal — biar kulit garing dan lepas sendiri dari kuali.' },
      { tajuk: 'Terbalikkan', teks: 'Terbalikkan dan masak sisi satu lagi sampai masak sepenuhnya.', minit: 6 },
      { tajuk: 'Sos lada hitam', teks: 'Cairkan mentega, tumis bawang besar dan bawang putih. Masukkan lada hitam, kacau sampai wangi. Masukkan air, sos tiram, sos tomato, Worcestershire, kicap pekat dan gula. Pekatkan dengan tepung jagung.', minit: 6 },
      { tajuk: 'Hidang', teks: 'Hidang ayam dengan sos di atas atau di tepi, kentang goreng, coleslaw dan kacang panggang (baked beans).' }
    ],
    versiAnak: 'Asingkan ayam anak sebelum sos lada hitam. Hidang dengan sos cendawan atau sos tomato.',
    petua: ['Chicken chop goreng tepung: salut ayam dengan tepung, telur dan serbuk roti, kemudian goreng.']
  },
  {
    id: 'fish-and-chips',
    nama: 'Fish & Chips',
    ringkasan: 'Isi ikan bersalut adunan rangup ringan, dengan kentang goreng, sos tartar buatan sendiri dan limau.',
    kategori: 'barat',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['ikan', 'goreng', 'western', 'budak suka'],
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 600, unit: 'g', nama: 'isi ikan dori, kurau atau siakap', nota: 'potong 4 keping, keringkan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum', nota: 'untuk salut awal' }
        ]
      },
      {
        tajuk: 'Adunan rangup',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'air soda berkarbonat sejuk', nota: 'atau air ais' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos tartar',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'mayonis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'jeruk timun', nota: 'cincang halus' },
          { qty: 1, unit: 'sudu besar', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 1, unit: 'sudu besar', nama: 'air lemon atau limau' },
          { qty: 1, unit: 'sudu teh', nama: 'daun pasli', nota: 'cincang, pilihan' }
        ]
      },
      { tajuk: 'Hidang', bahan: [{ nama: 'kentang goreng', nota: 'lihat resepi Kentang Goreng Rangup' }, { qty: 1, unit: 'biji', nama: 'lemon', nota: 'potong baji' }] }
    ],
    langkah: [
      { tajuk: 'Sos tartar', teks: 'Gaul semua bahan sos tartar. Simpan sejuk.' },
      { tajuk: 'Perisa ikan', teks: 'Tabur garam dan lada putih atas ikan. Salut nipis dengan tepung gandum.', petua: 'Ikan mesti kering — adunan tidak melekat pada ikan basah.' },
      { tajuk: 'Adunan', teks: 'Gaul tepung, tepung jagung, serbuk penaik dan garam. Masukkan air soda sejuk, kacau ringan — biar sedikit berketul.', petua: 'Adunan sejuk + minyak panas = salutan ringan dan rangup.' },
      { tajuk: 'Goreng', teks: 'Panaskan minyak ke 180°C. Celup ikan dalam adunan, biar lebihan menitis, dan masukkan perlahan menjauhi badan. Goreng sampai keemasan.', minit: 5 },
      { tajuk: 'Toskan', teks: 'Toskan atas rak dawai (bukan kertas) supaya bahagian bawah kekal rangup.' },
      { tajuk: 'Hidang', teks: 'Hidang segera dengan kentang goreng, sos tartar dan lemon.' }
    ],
    versiAnak: 'Potong ikan kecil seperti nuget sebelum disalut. Periksa tiada tulang.',
    amaran: ['Minyak panas — jauhkan anak ketika menggoreng.']
  },
  {
    id: 'spaghetti-bolognese',
    nama: 'Spaghetti Bolognese Daging',
    ringkasan: 'Sos daging cincang dan tomato direneh perlahan sampai pekat dan manis, tanpa wain — kegemaran seisi keluarga.',
    kategori: 'barat',
    masa: 70,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['pasta', 'daging', 'budak suka', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'dadu halus' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'dadu halus' },
          { qty: 1, unit: 'batang', nama: 'saderi', nota: 'dadu halus, pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 1, unit: 'tin (400 g)', nama: 'tomato tin dihancurkan' },
          { qty: 1, unit: 'cawan', nama: 'stok daging', nota: 'ganti wain merah' },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 1, unit: 'helai', nama: 'daun bay', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 500, unit: 'g', nama: 'spageti' },
          { qty: 0.5, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true, nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sayur', teks: 'Panaskan minyak. Tumis bawang besar, lobak dan saderi api sederhana sampai lembut dan manis.', minit: 8 },
      { tajuk: 'Daging', teks: 'Naikkan api. Masukkan bawang putih dan daging cincang. Pecahkan daging dan masak sampai keperangan.', minit: 8, petua: 'Biar daging perang sedikit di dasar periuk — itulah rasa.' },
      { tajuk: 'Tomato', teks: 'Masukkan pes tomato, kacau 1 minit. Masukkan tomato tin, stok, oregano, daun bay, gula, garam dan lada.' },
      { tajuk: 'Reneh', teks: 'Kecilkan api, separuh tutup dan reneh sambil kacau sesekali. Masukkan susu pada 10 minit terakhir.', minit: 40, petua: 'Susu melembutkan rasa masam tomato — rahsia bolognese Itali.' },
      { tajuk: 'Rebus pasta', teks: 'Rebus spageti dalam air bergaram sampai al dente. Simpan secawan air rebusan.', minit: 10 },
      { tajuk: 'Gaul & hidang', teks: 'Gaul spageti dengan sos, tambah sedikit air rebusan jika pekat. Tabur keju parmesan.' }
    ],
    versiAnak: 'Terus sesuai. Potong spageti pendek untuk anak 2 tahun. Sos ini juga boleh dibekukan untuk lain kali.'
  },
  {
    id: 'aglio-olio-udang',
    nama: 'Aglio Olio Udang',
    ringkasan: 'Spageti digaul minyak zaitun, bawang putih keemasan, cili kering dan udang manis. Ringkas, cepat dan sangat wangi.',
    kategori: 'barat',
    masa: 25,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 3,
    tag: ['pasta', 'udang', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'spageti' },
          { qty: 300, unit: 'g', nama: 'udang', nota: 'buang kulit, tinggal ekor' },
          { qty: 10, unit: 'ulas', nama: 'bawang putih', nota: 'hiris nipis' },
          { qty: 0.33, unit: 'cawan', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu teh', nama: 'cili kering hancur (chili flakes)' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'hiris, pilihan' },
          { qty: 1, unit: 'cawan', nama: 'air rebusan pasta' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'kiub', nama: 'kiub pati ayam', semakHalal: true, nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus pasta', teks: 'Rebus spageti dalam air bergaram (rasa seperti air laut) sampai al dente. Simpan air rebusan.', minit: 10 },
      { tajuk: 'Bawang putih', teks: 'Dalam kuali sejuk, masukkan minyak zaitun dan bawang putih. Panaskan perlahan sampai bawang putih keemasan muda.', minit: 4, petua: 'Mula dari minyak sejuk supaya bawang putih tidak hangus dan pahit.' },
      { tajuk: 'Udang', teks: 'Masukkan cili kering, cili padi dan udang. Masak sampai udang merah.', minit: 2 },
      { tajuk: 'Emulsi', teks: 'Masukkan spageti dan 1/2 cawan air rebusan (dan kiub pati ayam jika guna). Gaul laju sampai minyak dan air bercantum jadi sos berkilat.', petua: 'Air rebusan berkanji inilah yang buat sos melekat pada spageti.' },
      { tajuk: 'Hidang', teks: 'Perisakan dengan garam dan lada. Tabur daun pasli. Hidang segera.' }
    ],
    versiAnak: 'Asingkan pasta dan udang anak sebelum masuk cili. Potong udang kecil.',
    amaran: ['Mengandungi udang.']
  },
  {
    id: 'carbonara-ayam',
    nama: 'Carbonara Ayam Berkrim',
    ringkasan: 'Fettuccine dalam sos krim telur dan keju dengan ayam, cendawan dan daging salai halal — gaya kafe Malaysia.',
    kategori: 'barat',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['pasta', 'ayam', 'berkrim', 'budak suka'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'fettuccine atau spageti' },
          { qty: 300, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 100, unit: 'g', nama: 'daging salai atau beef bacon halal', semakHalal: true, nota: 'potong kecil' },
          { qty: 150, unit: 'g', nama: 'cendawan butang', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 1, unit: 'cawan', nama: 'krim masakan', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 2, unit: 'biji', nama: 'kuning telur' },
          { qty: 0.5, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus pasta', teks: 'Rebus pasta sampai al dente. Simpan 1 cawan air rebusan.', minit: 10 },
      { tajuk: 'Garingkan', teks: 'Goreng daging salai dalam kuali kering sampai garing. Masukkan mentega, ayam, bawang besar dan bawang putih. Masak sampai ayam masak.', minit: 7 },
      { tajuk: 'Cendawan', teks: 'Masukkan cendawan, masak sampai layu.', minit: 3 },
      { tajuk: 'Sos', teks: 'Pukul krim, susu, kuning telur dan keju dalam mangkuk. Kecilkan api paling perlahan, masukkan pasta, kemudian tuang sos sambil gaul tidak berhenti.', minit: 2, petua: 'Api mesti kecil — api besar buat telur jadi hancur seperti telur goreng.' },
      { tajuk: 'Hidang', teks: 'Tambah air rebusan jika terlalu pekat. Perisakan dengan garam dan banyak lada hitam. Tabur daun pasli.' }
    ],
    versiAnak: 'Terus sesuai untuk anak — kurangkan lada hitam di bahagian mereka. Pastikan telur masak sepenuhnya dalam sos panas.'
  },
  {
    id: 'burger-daging',
    nama: 'Burger Daging Buatan Sendiri',
    ringkasan: 'Patty daging lembu juicy dibakar garing, keju cair, sayur segar dan sos istimewa dalam roti bun yang dibakar mentega.',
    kategori: 'barat',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['daging', 'burger', 'budak suka'],
    bahan: [
      {
        tajuk: 'Patty',
        bahan: [
          { qty: 600, unit: 'g', nama: 'daging lembu cincang (ada sedikit lemak)' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk bawang putih' }
        ]
      },
      {
        tajuk: 'Sos istimewa',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'mayonis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'mustard', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'jeruk timun', nota: 'cincang' }
        ]
      },
      {
        tajuk: 'Susun',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'roti burger', semakHalal: true },
          { qty: 4, unit: 'keping', nama: 'keju cheddar', semakHalal: true },
          { qty: 4, unit: 'helai', nama: 'daun salad' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'hiris bulat' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris cincin' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bentuk patty', teks: 'Bahagi daging kepada 4. Bentuk bulat leper sedikit lebih besar dari roti. Tekan lekuk kecil di tengah dengan ibu jari.', petua: 'Jangan uli daging terlalu lama — patty jadi keras. Lekuk di tengah elak patty membonjol.' },
      { tajuk: 'Perisa', teks: 'Tabur garam, lada dan serbuk bawang putih kedua-dua belah sejurus sebelum dibakar.' },
      { tajuk: 'Bakar', teks: 'Panaskan kuali besi atau pemanggang sampai sangat panas. Bakar patty tanpa ditekan.', minit: 4 },
      { tajuk: 'Keju', teks: 'Terbalikkan, letak keju di atas, tutup kuali supaya keju cair.', minit: 3, petua: 'Untuk anak dan keluarga, masak daging cincang sampai masak penuh (tiada merah jambu).' },
      { tajuk: 'Bakar roti', teks: 'Sapu mentega pada roti yang dibelah dan bakar sampai keemasan.' },
      { tajuk: 'Susun', teks: 'Roti bawah, sos, salad, patty berkeju, tomato, bawang, sos lagi, roti atas. Hidang dengan kentang goreng.' }
    ],
    versiAnak: 'Buat patty kecil (slider) untuk anak. Tinggalkan bawang dan mustard.'
  },
  {
    id: 'sup-cendawan',
    nama: 'Sup Cendawan Berkrim',
    ringkasan: 'Sup cendawan pekat, lembut dan berkrim dengan wangi bawang putih dan mentega, dicicah roti bawang putih.',
    kategori: 'barat',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sup', 'cendawan', 'budak suka', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'cendawan butang atau campuran', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'mentega' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 3, unit: 'cawan', nama: 'stok ayam' },
          { qty: 1, unit: 'cawan', nama: 'susu segar atau krim masakan', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'daun thyme kering', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 4, unit: 'keping', nama: 'roti bawang putih', nota: 'untuk hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Cairkan mentega. Tumis bawang besar dan bawang putih sampai lembut.', minit: 4 },
      { tajuk: 'Cendawan', teks: 'Masukkan cendawan dan thyme. Masak sampai cendawan keluar air dan kemudian keperangan. Asingkan segenggam untuk hiasan.', minit: 8, petua: 'Cendawan yang keperangan memberi rasa lebih dalam.' },
      { tajuk: 'Tepung', teks: 'Tabur tepung, kacau 1 minit supaya tiada rasa tepung mentah.' },
      { tajuk: 'Stok', teks: 'Masukkan stok sedikit-sedikit sambil kacau supaya tidak berketul. Reneh.', minit: 10 },
      { tajuk: 'Kisar', teks: 'Kisar sup sampai licin (atau separuh jika suka bertekstur). Masukkan susu atau krim, panaskan semula tanpa mendidih.' },
      { tajuk: 'Hidang', teks: 'Perisakan dengan garam dan lada. Hias dengan cendawan yang diasingkan. Hidang dengan roti bawang putih.' }
    ],
    versiAnak: 'Sesuai untuk anak 1 tahun ke atas — kurangkan garam dan kisar sampai sangat licin.'
  },
  {
    id: 'mac-and-cheese',
    nama: 'Mac & Cheese Bakar',
    ringkasan: 'Makaroni dalam sos keju cheddar pekat, ditabur serbuk roti dan keju lalu dibakar sampai garing keemasan di atas.',
    kategori: 'barat',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['pasta', 'keju', 'budak suka', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'makaroni siku' },
          { qty: 3, unit: 'sudu besar', nama: 'mentega' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 3, unit: 'cawan', nama: 'susu segar', nota: 'suam' },
          { qty: 2, unit: 'cawan', nama: 'keju cheddar parut', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'keju mozzarella parut', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk mustard atau mustard', semakHalal: true, nota: 'pilihan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.5, unit: 'cawan', nama: 'serbuk roti', nota: 'gaul dengan 1 sudu besar mentega cair' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus makaroni', teks: 'Rebus makaroni 2 minit kurang dari arahan paket. Toskan.', minit: 7, petua: 'Makaroni akan masak lagi dalam ketuhar.' },
      { tajuk: 'Roux', teks: 'Cairkan mentega, masukkan tepung, kacau 1 minit.' },
      { tajuk: 'Sos putih', teks: 'Masukkan susu suam sedikit-sedikit sambil pukul sampai licin. Reneh sampai pekat menyalut belakang sudu.', minit: 6 },
      { tajuk: 'Keju', teks: 'Tutup api. Masukkan 1.5 cawan cheddar, mustard, garam dan lada. Kacau sampai keju cair.' },
      { tajuk: 'Bakar', teks: 'Gaul makaroni dengan sos. Masukkan dalam bekas pembakar, tabur baki cheddar, mozzarella dan serbuk roti. Bakar 200°C sampai keemasan dan menggelegak.', minit: 20 },
      { tajuk: 'Rehat', teks: 'Biar 5 minit sebelum dipotong supaya sos sedikit pejal.' }
    ],
    versiAnak: 'Kegemaran budak! Untuk anak 1 tahun+, kurangkan garam. Potong makaroni kecil jika perlu.'
  },
  {
    id: 'lamb-chop',
    nama: 'Lamb Chop Rosemary',
    ringkasan: 'Kambing berperap rosemary, bawang putih dan lada hitam, dibakar garing di luar dan juicy di dalam, dengan kentang lenyek dan sos lada hitam.',
    kategori: 'barat',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['kambing', 'western', 'istimewa'],
    bahan: [
      {
        tajuk: 'Kambing',
        bahan: [
          { qty: 8, unit: 'keping', nama: 'lamb chop (kambing biri-biri)', semakHalal: true, nota: 'beli dari pembekal halal' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'tangkai', nama: 'rosemary segar', nota: 'atau 1 sudu teh kering' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu besar', nama: 'air lemon' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam tumbuk' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' }
        ]
      },
      {
        tajuk: 'Kentang lenyek',
        bahan: [
          { qty: 600, unit: 'g', nama: 'kentang', nota: 'kupas, potong besar' },
          { qty: 3, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'cawan', nama: 'susu suam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [{ nama: 'sos lada hitam', nota: 'lihat resepi Chicken Chop, atau sos pudina' }]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul kambing dengan bawang putih, rosemary, minyak zaitun, lemon dan lada hitam. Perap sekurang-kurangnya 1 jam (atau semalaman).', minit: 60 },
      { tajuk: 'Kentang lenyek', teks: 'Rebus kentang sampai sangat lembut. Toskan, lenyek dengan mentega, susu dan garam sampai licin.', minit: 20 },
      { tajuk: 'Suhu bilik', teks: 'Keluarkan kambing dari peti sejuk 20 minit sebelum dibakar. Tabur garam sejurus sebelum masak.' },
      { tajuk: 'Bakar', teks: 'Panaskan kuali besi sampai berasap. Bakar kambing bahagian lemak dahulu (pegang tegak) sampai garing, kemudian 3–4 minit setiap sisi.', minit: 8, petua: 'Masak penuh: tambah 2 minit setiap sisi atau masukkan ketuhar 180°C 5 minit.' },
      { tajuk: 'Mentega', teks: 'Masukkan mentega di akhir, siram atas kambing beberapa kali.' },
      { tajuk: 'Rehat & hidang', teks: 'Rehatkan 5 minit supaya jus kekal di dalam. Hidang dengan kentang lenyek, sayur rebus dan sos lada hitam.' }
    ],
    versiAnak: 'Potong isi kecil dari tulang, masak penuh. Kentang lenyek terus sesuai untuk anak.'
  }
];
