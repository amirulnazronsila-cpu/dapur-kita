import type { Resepi } from '../types';

// Ramadan & Raya: sahur, juadah berbuka, hidangan pagi raya, kuih raya dan Aidiladha.
// Mentega, coklat, ceri, rempah kari, sos tiram, mayonis, kulit popia & taburan warna:
// semak logo halal JAKIM ketika membeli.

export const RAMADAN: Resepi[] = [
  // ------------------------------------------------------------ SAHUR
  {
    id: 'oat-kurma-semalaman',
    nama: 'Oat Kurma Semalaman',
    ringkasan: 'Bancuh selepas tarawih, simpan dalam peti — pukul 4 pagi terus makan. Kenyang lama, tak perlu masak.',
    kategori: 'ramadan',
    musim: 'sahur',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['sahur', 'oat', 'kurma', 'tanpa masak', 'sarapan'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'oat gulung (rolled oats)', nota: 'bukan oat segera' },
          { qty: 1.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 3, unit: 'sudu besar', nama: 'yogurt asli', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'biji chia', nota: 'pilihan' },
          { qty: 6, unit: 'biji', nama: 'kurma', nota: 'buang biji, cincang halus' },
          { qty: 1, unit: 'biji', nama: 'pisang', nota: 'hiris, masuk pagi' },
          { qty: 1, unit: 'sudu besar', nama: 'madu', nota: 'pilihan' },
          { nama: 'serbuk kayu manis', nota: 'secubit' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Campur', teks: 'Dalam dua balang atau bekas bertutup, bahagikan oat, susu, yogurt, biji chia, kurma dan kayu manis. Kacau rata.' },
      { tajuk: 'Simpan semalaman', teks: 'Tutup dan simpan dalam peti sejuk sekurang-kurangnya 4 jam — bancuh selepas tarawih supaya siap untuk sahur.' },
      { tajuk: 'Waktu sahur', teks: 'Kacau, tambah susu sedikit jika terlalu pekat. Letak hirisan pisang dan madu di atas. Makan sejuk atau panaskan 1 minit.' }
    ],
    petua: [
      'Oat gulung lambat dihadam — tenaga keluar perlahan sampai tengah hari.',
      'Boleh bancuh untuk 2 hari sekali gus; tahan 48 jam dalam peti.',
      'Minum 2 gelas air kosong bersama sahur, bukan teh atau kopi sahaja.'
    ],
    versiAnak: 'Si 5 tahun yang berlatih puasa: separuh balang cukup. Cincang kurma halus-halus untuk si 2 tahun (bahaya tercekik jika ketul besar).'
  },
  {
    id: 'telur-masak-kicap',
    nama: 'Telur Masak Kicap',
    ringkasan: 'Telur rebus dalam kuah kicap manis bawang — lauk sahur 15 minit yang semua anak suka.',
    kategori: 'ramadan',
    musim: 'sahur',
    lauk: true,
    masa: 25,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['sahur', 'telur', 'kicap', 'lauk cepat'],
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'telur', nota: 'rebus 10 minit, kupas' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris serong' },
          { qty: 4, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng telur', teks: 'Panaskan minyak. Goreng telur rebus seketika sampai kulitnya berkerut keperangan. Angkat.', minit: 3 },
      { tajuk: 'Tumis', teks: 'Dalam minyak sama, tumis bawang merah dan bawang putih sampai wangi.', minit: 2 },
      { tajuk: 'Kuah kicap', teks: 'Masukkan air, kicap manis, kicap masin dan gula. Biar mendidih.' },
      { tajuk: 'Reneh', teks: 'Masukkan telur. Reneh api perlahan sampai kuah pekat sedikit dan telur berwarna.', minit: 6 },
      { tajuk: 'Akhir', teks: 'Masukkan bawang besar dan cili merah. Kacau sekejap — bawang masih rangup. Tutup api.' }
    ],
    petua: [
      'Rebus telur dan kupas malam sebelumnya. Waktu sahur tinggal goreng dan masak kuah.',
      'Kuah kicap ini sedap disiram atas nasi putih panas.'
    ],
    versiAnak: 'Ceduk telur dan kuah untuk anak sebelum masuk cili merah.'
  },
  {
    id: 'daging-masak-kicap',
    nama: 'Daging Masak Kicap',
    ringkasan: 'Daging empuk dalam kuah kicap berempah. Masak seperiuk hujung minggu — cukup untuk tiga kali sahur.',
    kategori: 'ramadan',
    musim: 'sahur',
    lauk: true,
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['sahur', 'daging', 'kicap', 'masak awal', 'simpan peti'],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 800, unit: 'g', nama: 'daging lembu', nota: 'potong nipis melawan urat' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4, pilihan' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 2, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Rempah',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'tumbuk' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'tumbuk' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 6, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap pekat' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'kisar kasar' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis rempah', teks: 'Panaskan minyak. Tumis kayu manis, bunga lawang dan cengkih sekejap, kemudian masukkan bawang merah, bawang putih dan halia tumbuk sampai garing keemasan.', minit: 4 },
      { tajuk: 'Masak daging', teks: 'Masukkan daging. Kacau sampai daging berubah warna dan keluar air sendiri.', minit: 5 },
      { tajuk: 'Kicap & reneh', teks: 'Masukkan kicap manis, kicap pekat, sos tiram, lada hitam dan air. Tutup separuh dan reneh api perlahan sampai daging empuk.', minit: 50, petua: 'Periuk tekanan: 20 minit sahaja.' },
      { tajuk: 'Kentang', teks: 'Masukkan kentang. Reneh sampai kentang lembut dan kuah pekat berkilat.', minit: 15 },
      { tajuk: 'Bawang besar', teks: 'Masukkan bawang besar di hujung, kacau 1 minit. Rasa — tambah garam atau gula jika perlu.' }
    ],
    petua: [
      'Sejukkan, bahagi dalam 3 bekas. Tahan 3 hari dalam peti atau sebulan dalam peti beku.',
      'Waktu sahur: panaskan satu bekas dalam ketuhar gelombang mikro 3 minit — siap.',
      'Daging + nasi memberi protein dan tenaga perlahan; tambah timun atau ulam untuk air.'
    ],
    versiAnak: 'Lada hitam tidak pedas sangat; kalau anak sensitif, kurangkan kepada separuh sudu teh. Potong daging kecil-kecil untuk si 2 tahun.'
  },
  {
    id: 'milkshake-kurma',
    nama: 'Milkshake Kurma',
    ringkasan: 'Kurma, susu sejuk dan pisang dikisar pekat. Sahur yang laju untuk pagi yang terlewat bangun, atau minuman berbuka yang mengenyangkan.',
    kategori: 'ramadan',
    minuman: 'smoothie',
    musim: 'sahur',
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['sahur', 'berbuka', 'minuman', 'kurma', 'susu'],
    bahan: [
      {
        bahan: [
          { qty: 8, unit: 'biji', nama: 'kurma', nota: 'buang biji' },
          { qty: 2, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 1, unit: 'biji', nama: 'pisang' },
          { qty: 2, unit: 'sudu besar', nama: 'oat gulung', nota: 'pilihan, lebih kenyang' },
          { nama: 'serbuk kayu manis', nota: 'secubit' },
          { nama: 'ais batu', nota: 'secukupnya' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam kurma', teks: 'Jika kurma keras, rendam dalam sedikit susu suam 10 minit supaya lembut dan senang kisar.' },
      { tajuk: 'Kisar', teks: 'Masukkan semua bahan dalam pengisar. Kisar sampai licin dan berbuih, kira-kira 1 minit.' },
      { tajuk: 'Hidang', teks: 'Tuang dalam gelas. Tabur kayu manis sedikit di atas.' }
    ],
    petua: [
      'Kurma sudah manis — tak perlu gula.',
      'Untuk sahur, minum perlahan bersama segelas air kosong.'
    ],
    versiAnak: 'Anak 2 tahun boleh minum separuh gelas. Tanpa ais untuk anak yang mudah selsema.'
  },

  // ------------------------------------------------------------ BERBUKA
  {
    id: 'bubur-lambuk',
    nama: 'Bubur Lambuk',
    ringkasan: 'Bubur berempah, berdaging dan bersantan seperti yang diagih di masjid setiap petang Ramadan. Wangi rempah ratus dan daun sup.',
    kategori: 'ramadan',
    musim: 'berbuka',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['berbuka', 'bubur', 'masjid', 'daging', 'kampung baru'],
    bahan: [
      {
        tajuk: 'Bubur',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 300, unit: 'g', nama: 'daging lembu cincang', nota: 'atau ayam cincang' },
          { qty: 3, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam, tumbuk kasar' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'cawan', nama: 'santan' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong dadu kecil' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong dadu kecil' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Rempah tumis',
        bahan: [
          { qty: 8, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 4, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam biji', nota: 'ketuk' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Tabur',
        bahan: [
          { qty: 3, unit: 'tangkai', nama: 'daun sup', nota: 'hiris' },
          { qty: 2, unit: 'tangkai', nama: 'daun bawang', nota: 'hiris' },
          { nama: 'bawang goreng', nota: 'secukupnya' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Dalam periuk besar, panaskan minyak. Tumis rempah ratus (kayu manis, bunga lawang, pelaga, cengkih, lada hitam) sekejap, kemudian bawang merah, bawang putih dan halia sampai keemasan.', minit: 4 },
      { tajuk: 'Daging & udang kering', teks: 'Masukkan daging cincang dan udang kering. Kacau sampai daging masak dan wangi.', minit: 5 },
      { tajuk: 'Masak beras', teks: 'Masukkan beras dan air bersama daun pandan. Didihkan, kemudian kecilkan api. Kacau sekali-sekala supaya tidak berkerak di dasar.', minit: 40 },
      { tajuk: 'Sayur', teks: 'Bila beras sudah kembang dan pecah, masukkan kentang dan lobak merah. Masak sampai lembut.', minit: 15 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan garam. Kacau rata dan biar menggelegak perlahan seketika. Tambah air panas jika terlalu pekat.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Tabur daun sup, daun bawang dan bawang goreng. Hidang panas, atau bungkus untuk jiran.' }
    ],
    petua: [
      'Bubur akan memekat bila sejuk. Simpan lebihan dalam peti dan cairkan dengan air panas ketika memanaskan.',
      'Bawa sebekas ke rumah jiran — amalan bersedekah juadah berbuka.'
    ],
    versiAnak: 'Sesuai untuk anak dari 1 tahun: asingkan sebelum tabur lada dan buang rempah ratus yang keras. Si 2 tahun suka dengan sedikit kicap manis.',
    amaran: ['Buang semua rempah ratus (kayu manis, bunga lawang, cengkih) sebelum dihidang kepada kanak-kanak — boleh tercekik.']
  },
  {
    id: 'popia-goreng',
    nama: 'Popia Goreng',
    ringkasan: 'Kulit rangup berisi sengkuang, lobak dan taugeh. Juadah wajib bazar Ramadan — boleh dibuat awal dan disimpan beku.',
    kategori: 'ramadan',
    musim: 'berbuka',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    tag: ['berbuka', 'bazar ramadan', 'goreng', 'sayur', 'simpan beku'],
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 400, unit: 'g', nama: 'sengkuang', nota: 'hiris halus seperti mancis' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris halus' },
          { qty: 0.25, unit: 'biji', nama: 'kubis', nota: 'hiris halus' },
          { qty: 150, unit: 'g', nama: 'taugeh', nota: 'buang ekor' },
          { qty: 50, unit: 'g', nama: 'bihun', nota: 'rendam, gunting pendek — pilihan' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam, cincang — pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Balut & goreng',
        bahan: [
          { qty: 20, unit: 'helai', nama: 'kulit popia', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum', nota: 'bancuh dengan 3 sb air — gam' },
          { nama: 'minyak untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis bawang putih dan udang kering sampai wangi.', minit: 2 },
      { tajuk: 'Masak inti', teks: 'Masukkan sengkuang dan lobak merah. Kacau sampai layu, kemudian kubis, bihun, sos tiram, kicap dan lada putih.', minit: 6 },
      { tajuk: 'Taugeh & keringkan', teks: 'Masukkan taugeh, kacau sekejap. Toskan inti dalam penapis sampai sejuk — inti mesti kering supaya kulit tidak koyak.', minit: 15, petua: 'Air inti yang menitis inilah punca popia lembik dan meletup bila digoreng.' },
      { tajuk: 'Balut', teks: 'Letak 1 sudu besar inti di hujung kulit. Lipat bahagian tepi ke dalam, gulung ketat, lekat hujung dengan gam tepung.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sampai keemasan dan rangup. Toskan atas kertas dapur.', minit: 4 },
      { tajuk: 'Hidang', teks: 'Hidang dengan sos cili. Makan panas-panas.' }
    ],
    petua: [
      'Simpan beku sebelum goreng: susun atas dulang beralas plastik, beku 2 jam, baru masuk beg. Tahan sebulan. Goreng terus dari beku.',
      'Kulit popia cepat kering — tutup dengan kain lembap sementara membalut.'
    ],
    versiAnak: 'Si 5 tahun boleh tolong membalut. Popia tanpa sos cili untuk anak.'
  },
  {
    id: 'roti-john',
    nama: 'Roti John',
    ringkasan: 'Roti panjang disalut telur dan daging cincang, digoreng atas kuali, disiram mayonis dan sos. Bintang bazar Ramadan.',
    kategori: 'ramadan',
    musim: 'berbuka',
    masa: 30,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['berbuka', 'bazar ramadan', 'roti', 'daging', 'telur'],
    bahan: [
      {
        tajuk: 'Salutan',
        bahan: [
          { qty: 2, unit: 'batang', nama: 'roti panjang (roti benggali / baguette)', nota: 'belah dua memanjang' },
          { qty: 250, unit: 'g', nama: 'daging lembu cincang', nota: 'atau ayam cincang' },
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 2, unit: 'biji', nama: 'cili hijau', nota: 'cincang' },
          { qty: 2, unit: 'tangkai', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kari daging', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega atau marjerin', semakHalal: true }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { nama: 'mayonis', semakHalal: true },
          { nama: 'sos cili' },
          { nama: 'sos tomato' },
          { nama: 'salad & timun', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh salutan', teks: 'Dalam mangkuk, pukul telur. Masukkan daging cincang, bawang besar, cili hijau, daun bawang, serbuk kari, garam dan lada hitam. Gaul rata.' },
      { tajuk: 'Panaskan kuali', teks: 'Cairkan sedikit mentega atas kuali leper atau pan besar, api sederhana.' },
      { tajuk: 'Goreng', teks: 'Tuang sebahagian salutan atas kuali, terus telangkupkan roti (bahagian dalam) di atasnya. Tekan sedikit. Goreng sampai telur dan daging masak dan keperangan.', minit: 4, petua: 'Daging mesti masak sepenuhnya — jangan terlalu tebal salutan.' },
      { tajuk: 'Panggang belakang', teks: 'Balikkan, panggang bahagian kulit roti sekejap supaya rangup.', minit: 1 },
      { tajuk: 'Hidang', teks: 'Potong 4, siram mayonis, sos cili dan sos tomato berselang. Letak salad dan timun.' }
    ],
    petua: ['Roti sehari lama lebih elok — tak mudah hancur.', 'Daging cincang boleh diganti sardin tin yang dihancurkan.'],
    versiAnak: 'Asingkan salutan anak sebelum masuk cili hijau. Hidang dengan sos tomato sahaja.'
  },
  {
    id: 'tepung-pelita',
    nama: 'Tepung Pelita',
    ringkasan: 'Dua lapis lembut dalam bekas daun pisang: hijau pandan manis di bawah, santan masin lemak di atas. Kuih Ramadan klasik.',
    kategori: 'ramadan',
    musim: 'berbuka',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    tag: ['berbuka', 'kuih', 'pandan', 'santan', 'kukus', 'bazar ramadan'],
    bahan: [
      {
        tajuk: 'Lapisan pandan (bawah)',
        bahan: [
          { qty: 10, unit: 'helai', nama: 'daun pandan', nota: 'kisar dengan air, tapis' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung beras' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 0.5, unit: 'cawan', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Lapisan santan (atas)',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'santan pekat' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung beras' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Bekas',
        bahan: [{ nama: 'daun pisang', nota: 'layur, potong 20 keping 15×15 cm, lipat jadi bekas & semat lidi' }]
      }
    ],
    langkah: [
      { tajuk: 'Sedia bekas', teks: 'Layur daun pisang atas api supaya lembut. Lipat setiap keping jadi bekas segi empat, semat penjuru dengan lidi atau stapler. Susun dalam dulang pengukus.' },
      { tajuk: 'Masak lapisan pandan', teks: 'Campur air pandan, tepung beras, tepung jagung dan gula dalam periuk. Kacau berterusan atas api sederhana sampai pekat dan licin seperti kastard.', minit: 8 },
      { tajuk: 'Isi bekas', teks: 'Isi setiap bekas daun pisang separuh dengan adunan pandan.' },
      { tajuk: 'Masak lapisan santan', teks: 'Dalam periuk lain, campur semua bahan lapisan santan. Kacau atas api perlahan sampai pekat sedikit. Jangan biar mendidih kuat — santan pecah minyak.', minit: 6 },
      { tajuk: 'Tuang & kukus', teks: 'Tuang lapisan santan di atas lapisan pandan sampai penuh. Kukus api sederhana.', minit: 15 },
      { tajuk: 'Sejukkan', teks: 'Biarkan sejuk betul sebelum dihidang — kuih akan set dan senang disudu.', minit: 30 }
    ],
    petua: ['Makan sejuk dari peti lebih sedap pada waktu berbuka.', 'Tiada daun pisang? Guna cawan kertas kecil — rasa sama, kurang wangi.'],
    versiAnak: 'Sesuai untuk anak dari 1 tahun — lembut dan mudah ditelan.'
  },
  {
    id: 'kuih-koci',
    nama: 'Kuih Koci',
    ringkasan: 'Kulit pulut lembut berbentuk piramid, berinti kelapa gula melaka, dibalut daun pisang dan dikukus.',
    kategori: 'ramadan',
    musim: 'berbuka',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 15,
    tag: ['berbuka', 'kuih', 'pulut', 'gula melaka', 'kukus'],
    bahan: [
      {
        tajuk: 'Inti kelapa',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { nama: 'garam', nota: 'secubit' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'tepung pulut' },
          { qty: 0.75, unit: 'cawan', nama: 'santan' },
          { qty: 0.25, unit: 'cawan', nama: 'air pandan', nota: 'atau air biasa' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Balut',
        bahan: [{ nama: 'daun pisang', nota: 'layur, potong 15 keping 18×18 cm, sapu minyak' }]
      }
    ],
    langkah: [
      { tajuk: 'Masak inti', teks: 'Cairkan gula melaka, gula pasir dan air bersama daun pandan. Tapis, masukkan kelapa parut dan garam. Kacau api perlahan sampai kering dan berkilat. Sejukkan.', minit: 15 },
      { tajuk: 'Uli kulit', teks: 'Campur tepung pulut dan garam. Masukkan santan dan air pandan sedikit demi sedikit, uli sampai lembut tidak melekat. Masukkan minyak, uli lagi.' },
      { tajuk: 'Bulat', teks: 'Ambil doh sebesar bola pingpong, leperkan, letak 1 sudu inti, tutup dan bulatkan.' },
      { tajuk: 'Balut piramid', teks: 'Gulung daun pisang jadi kon, masukkan bulatan doh, lipat bahagian atas ke bawah membentuk piramid. Tidak perlu semat.' },
      { tajuk: 'Kukus', teks: 'Susun dengan lipatan menghadap bawah. Kukus api sederhana.', minit: 20 },
      { tajuk: 'Sejuk', teks: 'Biar suam sebelum dibuka — kulit masih melekit jika panas.' }
    ],
    petua: ['Versi pulut hitam: ganti separuh tepung pulut dengan tepung pulut hitam.', 'Tahan 1 hari suhu bilik. Kukus semula 5 minit jika keras.'],
    amaran: ['Pulut melekit — potong kecil untuk si 2 tahun dan awasi ketika makan.']
  },
  {
    id: 'sirap-bandung',
    nama: 'Air Sirap Bandung',
    ringkasan: 'Sirap mawar merah jambu bersama susu — minuman ikonik berbuka. Termasuk cara buat sirap sendiri.',
    kategori: 'ramadan',
    minuman: 'tradisional',
    musim: 'berbuka',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['berbuka', 'minuman', 'sirap', 'susu', 'mawar'],
    bahan: [
      {
        tajuk: 'Sirap mawar (sebotol)',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'gula' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'sudu teh', nama: 'esen ros', semakHalal: true },
          { nama: 'pewarna merah', nota: 'beberapa titik', semakHalal: true }
        ]
      },
      {
        tajuk: 'Bandung (1 jag)',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'sirap mawar', nota: 'buatan sendiri atau botol' },
          { qty: 1, unit: 'cawan', nama: 'susu sejat' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis' },
          { qty: 4, unit: 'cawan', nama: 'air sejuk' },
          { nama: 'ais batu', nota: 'secukupnya' },
          { nama: 'biji selasih', nota: 'rendam, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak sirap', teks: 'Didihkan gula, air dan daun pandan sampai gula larut dan sirap sedikit pekat.', minit: 10 },
      { tajuk: 'Perisa', teks: 'Tutup api. Buang daun pandan. Masukkan esen ros dan pewarna merah. Sejukkan, simpan dalam botol bersih.' },
      { tajuk: 'Bancuh bandung', teks: 'Dalam jag, kacau sirap, susu sejat, susu pekat dan air sampai sekata merah jambu. Rasa — tambah sirap jika mahu lebih manis.' },
      { tajuk: 'Hidang', teks: 'Masukkan ais dan biji selasih. Hidang sejuk.' }
    ],
    petua: [
      'Sirap simpanan tahan 2–3 minggu dalam peti sejuk.',
      'Berbuka dengan kurma dan air kosong dulu, baru minuman manis — perut lebih selesa.'
    ],
    versiAnak: 'Kurangkan sirap untuk anak. Anak bawah 2 tahun — elakkan minuman bergula.'
  },
  {
    id: 'air-mata-kucing',
    nama: 'Air Mata Kucing',
    ringkasan: 'Minuman sejuk dari longan kering, buah monk dan kundur kering — manis semula jadi, "penyejuk badan" kegemaran bazar.',
    kategori: 'ramadan',
    minuman: 'tradisional',
    musim: 'berbuka',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['berbuka', 'minuman', 'longan', 'bazar ramadan', 'petaling street'],
    bahan: [
      {
        bahan: [
          { qty: 80, unit: 'g', nama: 'isi longan kering (mata kucing)' },
          { qty: 1, unit: 'biji', nama: 'buah monk (lo han kuo)', nota: 'ketuk pecah' },
          { qty: 150, unit: 'g', nama: 'kundur kering bergula', nota: 'hiris' },
          { qty: 100, unit: 'g', nama: 'gula batu', nota: 'ikut rasa' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 2.5, unit: 'liter', nama: 'air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Basuh', teks: 'Bilas longan kering sekali untuk buang habuk.' },
      { tajuk: 'Rebus', teks: 'Masukkan air, buah monk, kundur kering dan daun pandan dalam periuk. Didihkan, kemudian reneh api perlahan.', minit: 30 },
      { tajuk: 'Longan & gula', teks: 'Masukkan longan dan gula batu. Reneh lagi sampai longan kembang dan air keperangan jernih.', minit: 10 },
      { tajuk: 'Sejukkan', teks: 'Buang daun pandan dan kulit buah monk. Sejukkan, simpan dalam peti. Hidang dengan ais dan beberapa isi longan.' }
    ],
    petua: ['Kundur dan buah monk sudah manis — rasa dulu sebelum tambah gula batu.', 'Tahan 3 hari dalam peti sejuk.'],
    versiAnak: 'Ceduk isi longan untuk si 2 tahun dan potong kecil — liat.'
  },

  // ------------------------------------------------------------ PAGI RAYA
  {
    id: 'nasi-impit',
    nama: 'Nasi Impit',
    ringkasan: 'Ganti ketupat paling mudah: nasi lembik dimampatkan, disejukkan dan dipotong kiub. Pasangan kuah kacang, rendang dan lontong.',
    kategori: 'ramadan',
    musim: 'raya',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 10,
    tag: ['raya', 'nasi', 'ketupat', 'pagi raya', 'rumah terbuka'],
    buatAwal: { hari: 1, simpan: 'Malam raya. Selepas sejuk dan padat, balut rapat dan masuk peti sejuk. Pagi raya, kukus 10 minit supaya lembut semula.' },
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 7, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak lembik', teks: 'Masak beras, air, garam dan daun pandan dalam periuk nasi atau periuk biasa sampai nasi lembik dan melekit (lebih air daripada biasa).', minit: 30 },
      { tajuk: 'Lenyek', teks: 'Selagi panas, kacau dan lenyek nasi dengan senduk kayu supaya butir separuh hancur.', minit: 3 },
      { tajuk: 'Mampat', teks: 'Lapik loyang segi empat dengan plastik atau daun pisang. Masukkan nasi, ratakan, tutup dengan plastik dan tekan kuat-kuat.' },
      { tajuk: 'Tindih', teks: 'Letak loyang lain di atas dan tindih dengan benda berat (lesung, botol air) sampai sejuk betul.', minit: 120, petua: 'Lebih lama ditindih, lebih padat dan cantik potongannya.' },
      { tajuk: 'Potong', teks: 'Terbalikkan atas papan. Potong kiub dengan pisau dibasahkan air.' }
    ],
    petua: [
      'Periuk nasi elektrik: guna nisbah 1 cawan beras : 2⅓ cawan air.',
      'Untuk 30 tetamu, masak 2 kali ganda dalam dua loyang.'
    ],
    versiAnak: 'Lembut — anak 1 tahun boleh makan dengan kuah lontong yang tak pedas.'
  },
  {
    id: 'kuah-kacang',
    nama: 'Kuah Kacang',
    ringkasan: 'Kuah kacang tanah kasar, manis-pedas berlemak. Wajib dengan nasi impit, ketupat dan sate pagi raya.',
    kategori: 'ramadan',
    musim: 'raya',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 12,
    tag: ['raya', 'kuah kacang', 'kacang tanah', 'ketupat', 'satay'],
    buatAwal: { hari: 2, simpan: 'Bekas tertutup dalam peti sejuk sehingga seminggu. Panaskan dengan sedikit air.' },
    bahan: [
      {
        tajuk: 'Kacang',
        bahan: [{ qty: 500, unit: 'g', nama: 'kacang tanah', nota: 'goreng tanpa minyak atau bakar, buang kulit, kisar kasar' }]
      },
      {
        tajuk: 'Kisar',
        bahan: [
          { qty: 20, unit: 'biji', nama: 'cili kering', nota: 'rendam air panas, buang biji' },
          { qty: 12, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'minyak masak' },
          { qty: 1.5, unit: 'liter', nama: 'air' },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa', nota: 'pekat' },
          { qty: 150, unit: 'g', nama: 'gula melaka' },
          { qty: 4, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kacang', teks: 'Goreng kacang tanpa minyak atas api perlahan sampai garing, gosok buang kulit. Kisar kasar — jangan sampai jadi pes.', minit: 15 },
      { tajuk: 'Tumis lama', teks: 'Panaskan minyak. Tumis bahan kisar atas api perlahan sampai pecah minyak dan merah gelap.', minit: 20, petua: 'Tumis yang cukup masak = kuah tahan lama dan tak masam.' },
      { tajuk: 'Air & kacang', teks: 'Masukkan air dan kacang kisar. Kacau sampai mendidih.' },
      { tajuk: 'Perasa', teks: 'Masukkan air asam jawa, gula melaka, gula dan garam. Reneh api perlahan, kacau selalu supaya tak hangus di dasar, sampai kuah pekat dan minyak naik.', minit: 30 },
      { tajuk: 'Rasa', teks: 'Seimbangkan manis, masin dan masam. Kuah akan memekat bila sejuk.' }
    ],
    petua: ['Kacau dari dasar periuk — kacang cepat melekat dan hangus.', 'Tambah air panas ketika memanaskan semula.'],
    versiAnak: 'Asingkan sedikit kacang kisar dan masak dengan air, gula melaka dan garam tanpa cili untuk anak.',
    amaran: ['Kacang tanah — alahan biasa. Perkenalkan kepada bayi secara berasingan; jangan beri kacang utuh kepada anak bawah 4 tahun.']
  },
  {
    id: 'lontong',
    nama: 'Lontong Sayur Lodeh',
    ringkasan: 'Kuah lemak kuning penuh sayur, tempe dan tauhu, dicurah atas nasi impit dengan telur rebus dan serunding. Sarapan pagi raya orang Johor & Selangor.',
    kategori: 'ramadan',
    musim: 'raya',
    lauk: true,
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 8,
    tag: ['raya', 'lontong', 'lodeh', 'santan', 'pagi raya', 'johor'],
    buatAwal: { hari: 0, simpan: 'Masak pagi raya. Rempah boleh dikisar & ditumis malam raya, simpan dalam peti; sayur jangan dimasak awal — jadi lembik.' },
    bahan: [
      {
        tajuk: 'Kisar',
        bahan: [
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 5, unit: 'biji', nama: 'cili kering', nota: 'pilihan, untuk sedikit merah' },
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam' }
        ]
      },
      {
        tajuk: 'Sayur & isi',
        bahan: [
          { qty: 0.25, unit: 'biji', nama: 'kubis', nota: 'potong besar' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris' },
          { qty: 300, unit: 'g', nama: 'sengkuang', nota: 'hiris batang' },
          { qty: 10, unit: 'batang', nama: 'kacang panjang', nota: 'potong 5 cm' },
          { qty: 2, unit: 'keping', nama: 'tempe', nota: 'potong dadu, goreng' },
          { qty: 4, unit: 'keping', nama: 'tauhu keras', nota: 'potong 4, goreng' },
          { qty: 50, unit: 'g', nama: "so'un", nota: 'rendam' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'helai', nama: 'daun salam', nota: 'atau daun kari' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'santan' },
          { qty: 4, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang bersama',
        bahan: [
          { nama: 'nasi impit', nota: 'lihat resepi Nasi Impit' },
          { qty: 8, unit: 'biji', nama: 'telur rebus' },
          { nama: 'serunding & sambal goreng', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bahan kisar bersama serai dan daun salam sampai wangi dan pecah minyak.', minit: 8 },
      { tajuk: 'Air & sayur keras', teks: 'Masukkan air. Bila mendidih, masukkan lobak merah dan sengkuang. Masak sampai separuh lembut.', minit: 8 },
      { tajuk: 'Sayur lembut', teks: 'Masukkan kubis dan kacang panjang. Masak sampai layu.', minit: 5 },
      { tajuk: 'Santan & isi', teks: 'Masukkan santan, tempe, tauhu dan so\'un. Kacau perlahan supaya santan tak pecah. Perasakan dengan garam dan gula.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Susun nasi impit dalam mangkuk, curah kuah lodeh, letak telur rebus belah dua dan sesudu serunding atau sambal goreng.' }
    ],
    petua: ['Kuah lodeh sepatutnya cair dan banyak — nasi impit akan menyerapnya.'],
    versiAnak: 'Tanpa cili kering, kuah ini tidak pedas langsung — terus sesuai untuk anak.'
  },
  {
    id: 'rendang-ayam',
    nama: 'Rendang Ayam',
    ringkasan: 'Ayam dimasak perlahan dalam santan, kerisik dan rempah sampai kering berminyak. Lebih cepat daripada rendang daging, sama wanginya.',
    kategori: 'ramadan',
    musim: 'raya',
    lauk: true,
    masa: 100,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 8,
    tag: ['raya', 'rendang', 'ayam', 'kerisik', 'santan'],
    buatAwal: { hari: 1, simpan: 'Masak malam raya — lebih sedap esoknya. Tahan 4 hari dalam peti sejuk, 1 bulan dalam peti beku.' },
    bahan: [
      {
        tajuk: 'Kisar',
        bahan: [
          { qty: 20, unit: 'biji', nama: 'cili kering', nota: 'rendam, buang biji' },
          { qty: 12, unit: 'ulas', nama: 'bawang merah' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'inci', nama: 'lengkuas' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 3, unit: 'batang', nama: 'serai' }
        ]
      },
      {
        tajuk: 'Rendang',
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'ayam', nota: 'potong 16, toskan' },
          { qty: 3, unit: 'cawan', nama: 'santan' },
          { qty: 5, unit: 'sudu besar', nama: 'kerisik' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul, kemudian hiris halus' },
          { qty: 5, unit: 'helai', nama: 'daun limau purut', nota: 'koyak' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 50, unit: 'g', nama: 'gula melaka' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak dalam kuali besar. Tumis bahan kisar dan serai ketuk sampai garing dan pecah minyak.', minit: 15 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam. Gaul sampai bersalut rempah dan ayam mula mengeluarkan air.', minit: 5 },
      { tajuk: 'Santan', teks: 'Masukkan santan, asam keping dan daun limau purut. Didihkan, kemudian kecilkan api.', minit: 30 },
      { tajuk: 'Kerisik', teks: 'Masukkan kerisik, gula melaka dan garam. Kacau selalu supaya tak melekat.', minit: 30 },
      { tajuk: 'Keringkan', teks: 'Masukkan daun kunyit hiris. Teruskan api perlahan sampai kuah hampir kering, berminyak dan rendang perang gelap.', minit: 15, petua: 'Jangan tinggal dapur di peringkat ini — rendang cepat hangus.' }
    ],
    petua: ['Kerisik: sangai kelapa parut sampai perang gelap, tumbuk lumat sampai berminyak.', 'Daun kunyit ialah rahsia bau rendang — jangan tinggal.'],
    versiAnak: 'Ambil beberapa ketul ayam selepas langkah santan, masak berasingan dengan santan, kerisik dan sedikit gula — tanpa bahan kisar cili.'
  },
  {
    id: 'serunding-daging',
    nama: 'Serunding Daging',
    ringkasan: 'Daging rebus dicarik halus dan dikacau berjam-jam dengan kelapa dan rempah sampai kering berserabut. Tahan lama, pasangan ketupat & lemang.',
    kategori: 'ramadan',
    musim: 'raya',
    masa: 210,
    tahap: 'Mencabar',
    pedas: 1,
    hidangan: 20,
    tag: ['raya', 'serunding', 'daging', 'kelapa', 'tahan lama'],
    buatAwal: { hari: 7, simpan: 'Sejukkan betul-betul, simpan dalam bekas kedap: 2 minggu suhu bilik, 1 bulan dalam peti sejuk.' },
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu batang pinang', nota: 'tanpa lemak' },
          { qty: 1.5, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kisar',
        bahan: [
          { qty: 15, unit: 'ulas', nama: 'bawang merah' },
          { qty: 8, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'inci', nama: 'lengkuas' },
          { qty: 4, unit: 'batang', nama: 'serai' },
          { qty: 10, unit: 'biji', nama: 'cili kering', nota: 'rendam' }
        ]
      },
      {
        tajuk: 'Serunding',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 1, unit: 'cawan', nama: 'santan pekat' },
          { qty: 2, unit: 'sudu besar', nama: 'biji ketumbar', nota: 'sangai, tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih', nota: 'sangai, tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan manis', nota: 'sangai, tumbuk' },
          { qty: 150, unit: 'g', nama: 'gula melaka' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 2, unit: 'sudu teh', nama: 'garam', nota: 'ikut rasa' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus daging', teks: 'Rebus daging dengan air dan garam sampai sangat empuk.', minit: 60, petua: 'Periuk tekanan: 25 minit.' },
      { tajuk: 'Carik', teks: 'Toskan (simpan 1 cawan air rebusan). Bila suam, tumbuk perlahan dalam lesung dan carik halus mengikut urat.', minit: 30 },
      { tajuk: 'Campur', teks: 'Dalam kuali besar tanpa minyak, masukkan daging carik, kelapa parut, bahan kisar, santan, rempah tumbuk, gula melaka, gula, asam keping dan air rebusan. Gaul rata.' },
      { tajuk: 'Kacau lama', teks: 'Masak api sederhana sambil dikacau sampai airnya kering, kemudian kecilkan api dan terus kacau.', minit: 60 },
      { tajuk: 'Kering', teks: 'Kacau berterusan atas api paling perlahan sampai serunding kering, berserabut dan perang keemasan. Buang asam keping.', minit: 45, petua: 'Bergilir mengacau dengan pasangan — ini kerja berdua.' },
      { tajuk: 'Sejuk', teks: 'Ratakan atas dulang sampai sejuk sepenuhnya sebelum masuk bekas. Wap yang terperangkap menyebabkan kulat.' }
    ],
    petua: ['Serunding ayam: ganti dengan isi dada ayam, rebus 20 minit sahaja.', 'Boleh dibuat 2 minggu sebelum raya — kerja besar siap awal.'],
    versiAnak: 'Kurangkan cili kering kepada 3 biji untuk versi anak; serunding ayam lebih lembut untuk si 2 tahun.'
  },
  {
    id: 'nasi-minyak',
    nama: 'Nasi Minyak',
    ringkasan: 'Nasi basmathi wangi minyak sapi dan rempah empat sekawan, berwarna-warni dan bertabur kismis. Hidangan rumah terbuka dan kenduri.',
    kategori: 'ramadan',
    musim: 'raya',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['raya', 'nasi', 'minyak sapi', 'kenduri', 'rumah terbuka'],
    buatAwal: { hari: 0, simpan: 'Masak pada hari rumah terbuka. Panas lebih sedap; simpan dalam periuk nasi mod panas.' },
    bahan: [
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'beras basmathi', nota: 'basuh, rendam 20 minit' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak sapi', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga', nota: 'ketuk' },
          { qty: 5, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 4.5, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'cawan', nama: 'susu sejat' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hiasan',
        bahan: [
          { nama: 'pewarna makanan merah & kuning', nota: 'beberapa titik, pilihan', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'kismis', nota: 'goreng sekejap' },
          { qty: 3, unit: 'sudu besar', nama: 'gajus', nota: 'goreng, pilihan' },
          { nama: 'bawang goreng' },
          { qty: 2, unit: 'tangkai', nama: 'daun ketumbar', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak sapi dan minyak. Tumis rempah empat sekawan sekejap, masukkan bawang merah, bawang putih dan halia sampai layu keemasan.', minit: 4 },
      { tajuk: 'Beras', teks: 'Masukkan beras yang ditoskan. Kacau perlahan 2 minit supaya bersalut minyak.', minit: 2 },
      { tajuk: 'Masak', teks: 'Pindahkan ke periuk nasi. Masukkan air, susu sejat, daun pandan dan garam. Masak seperti biasa.', minit: 25 },
      { tajuk: 'Warna', teks: 'Bila nasi hampir masak, titiskan pewarna merah dan kuning di beberapa tempat. Tutup semula 10 minit, kemudian gemburkan supaya berbelang.', minit: 10 },
      { tajuk: 'Hias', teks: 'Hidang bertabur kismis, gajus, bawang goreng dan daun ketumbar. Pasangan: ayam masak merah, dalca dan acar.' }
    ],
    petua: ['Nisbah basmathi: 1 cawan beras : 1⅛ cawan cecair (air + susu).', 'Pewarna boleh ditinggalkan — nasi tetap wangi.'],
    versiAnak: 'Asingkan rempah keras sebelum menghidang kepada anak. Kismis dipotong kecil untuk si 2 tahun.',
    amaran: ['Gajus — alahan kekacang. Tinggalkan jika ada tetamu kanak-kanak yang alah.']
  },
  {
    id: 'sambal-goreng-jawa',
    nama: 'Sambal Goreng Jawa',
    ringkasan: 'Tempe, tauhu, kentang dan daging digoreng lalu digaul dalam sambal manis pedas. Pendamping lontong dan nasi impit di pagi raya.',
    kategori: 'ramadan',
    musim: 'raya',
    lauk: true,
    masa: 70,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 10,
    tag: ['raya', 'sambal goreng', 'tempe', 'tauhu', 'jawa', 'johor'],
    buatAwal: { hari: 2, simpan: 'Bekas tertutup dalam peti sejuk sehingga 5 hari. Panaskan dalam kuali tanpa air.' },
    bahan: [
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 300, unit: 'g', nama: 'daging lembu', nota: 'rebus, hiris nipis' },
          { qty: 3, unit: 'keping', nama: 'tempe', nota: 'potong batang, goreng garing' },
          { qty: 4, unit: 'keping', nama: 'tauhu keras', nota: 'potong dadu, goreng' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong batang, goreng' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang tanah', nota: 'goreng' },
          { qty: 50, unit: 'g', nama: "so'un", nota: 'rendam, pilihan' },
          { qty: 0.5, unit: 'cawan', nama: 'ikan bilis', nota: 'goreng, pilihan' }
        ]
      },
      {
        tajuk: 'Sambal',
        bahan: [
          { qty: 20, unit: 'biji', nama: 'cili kering', nota: 'rendam, kisar' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah', nota: 'kisar' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'kisar' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'bakar', semakHalal: true },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'helai', nama: 'daun salam', nota: 'pilihan' },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 80, unit: 'g', nama: 'gula melaka' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng isi', teks: 'Goreng tempe, tauhu, kentang dan kacang tanah berasingan sampai garing. Toskan.', minit: 20 },
      { tajuk: 'Tumis sambal', teks: 'Panaskan minyak. Tumis bahan kisar, belacan, serai dan daun salam atas api perlahan sampai pecah minyak.', minit: 15 },
      { tajuk: 'Perasa', teks: 'Masukkan air asam jawa, gula melaka, kicap manis dan garam. Masak sampai sambal pekat berkilat.', minit: 5 },
      { tajuk: 'Daging', teks: "Masukkan daging hiris (dan so'un jika guna). Gaul sampai daging bersalut sambal.", minit: 3 },
      { tajuk: 'Gaul', teks: 'Tutup api. Masukkan tempe, tauhu, kentang, kacang dan ikan bilis. Gaul rata supaya kekal rangup.' }
    ],
    petua: ['Masukkan bahan goreng di hujung sahaja — kalau dimasak lama, semuanya jadi lembik.'],
    versiAnak: 'Asingkan tempe, tauhu dan kentang goreng untuk anak sebelum digaul dengan sambal; cicah dengan kicap manis.',
    amaran: ['Kacang tanah — alahan biasa.']
  },

  // ------------------------------------------------------------ KUIH RAYA
  {
    id: 'tart-nenas',
    nama: 'Tart Nenas',
    ringkasan: 'Pastri mentega rapuh-cair dengan jem nenas buatan sendiri yang berkayu manis. Raja biskut raya.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 180,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 80,
    tag: ['kuih raya', 'biskut raya', 'nenas', 'tart', 'bakar'],
    buatAwal: { hari: 14, simpan: 'Sejukkan sepenuhnya, simpan dalam balang kedap: 3–4 minggu suhu bilik.' },
    bahan: [
      {
        tajuk: 'Jem nenas (buat sehari awal)',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'nenas masak', nota: 'parut, perah sedikit air' },
          { qty: 250, unit: 'g', nama: 'gula' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 3, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 1, unit: 'kuntum', nama: 'bunga lawang' }
        ]
      },
      {
        tajuk: 'Pastri',
        bahan: [
          { qty: 250, unit: 'g', nama: 'mentega', nota: 'sejuk, potong dadu', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula aising' },
          { qty: 2, unit: 'biji', nama: 'kuning telur' },
          { qty: 450, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'susu tepung' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { nama: 'garam', nota: 'secubit' }
        ]
      },
      {
        tajuk: 'Sapuan',
        bahan: [{ qty: 2, unit: 'biji', nama: 'kuning telur', nota: 'pukul dengan 1 sb susu' }]
      }
    ],
    langkah: [
      { tajuk: 'Masak jem', teks: 'Masak nenas parut, gula dan rempah dalam kuali tidak melekat atas api sederhana. Kacau selalu sampai pekat, kering, keperangan dan boleh dibentuk.', minit: 75, petua: 'Jem yang masih berair akan meleleh ketika dibakar.' },
      { tajuk: 'Bentuk jem', teks: 'Buang rempah. Sejukkan, kemudian gentel jem jadi bulatan kecil sebesar guli. Simpan dalam peti semalaman (lebih mudah).' },
      { tajuk: 'Pastri', teks: 'Pukul mentega dan gula aising sekejap, masukkan kuning telur. Masukkan tepung, susu tepung, tepung jagung dan garam. Gaul sampai jadi doh lembut — jangan uli lama.' },
      { tajuk: 'Rehat', teks: 'Bungkus doh, rehatkan dalam peti sejuk.', minit: 30 },
      { tajuk: 'Bentuk', teks: 'Panaskan ketuhar 170°C. Ambil doh sebesar 1 sudu teh, leperkan, letak bulatan jem, bungkus dan bentuk bujur (gaya nastar). Atau gelek doh dan tekan acuan tart terbuka, isi jem di tengah.' },
      { tajuk: 'Sapu & bakar', teks: 'Sapu kuning telur. Bakar sampai keemasan.', minit: 22 },
      { tajuk: 'Sejuk', teks: 'Biarkan sejuk atas rak sepenuhnya sebelum masuk balang.' }
    ],
    petua: ['Bahagi kerja: hari pertama jem, hari kedua pastri.', 'Satu adunan = kira-kira 80 biji, cukup untuk 2 balang.'],
    versiAnak: 'Si 5 tahun boleh tolong menggentel jem dan menyapu telur. Ingatkan cuci tangan dan jangan rasa doh mentah (ada telur mentah).'
  },
  {
    id: 'biskut-semperit',
    nama: 'Biskut Semperit',
    ringkasan: 'Biskut mentega rapuh yang ditekan acuan bunga dan dihias sekeping ceri merah. Cair di mulut.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 70,
    tag: ['kuih raya', 'biskut raya', 'semperit', 'mentega', 'bakar'],
    buatAwal: { hari: 14, simpan: 'Balang kedap, suhu bilik: 3–4 minggu.' },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'mentega', nota: 'suhu bilik', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'gula aising' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 50, unit: 'g', nama: 'tepung kastard', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 20, unit: 'biji', nama: 'ceri merah', nota: 'potong kecil, hiasan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul mentega dan gula aising sampai kembang dan pucat.', minit: 5 },
      { tajuk: 'Telur', teks: 'Masukkan kuning telur dan esen vanila, pukul sebati.' },
      { tajuk: 'Tepung', teks: 'Ayak tepung gandum, tepung kastard dan tepung jagung. Gaul perlahan dengan spatula sampai jadi doh lembut yang boleh ditekan.' },
      { tajuk: 'Tekan', teks: 'Panaskan ketuhar 160°C. Isi doh dalam acuan semperit (atau beg paip dengan muncung bintang). Tekan atas dulang beralas kertas, jarak 2 cm.' },
      { tajuk: 'Hias & bakar', teks: 'Letak sekeping ceri di tengah. Bakar sampai bahagian bawah keemasan, atas masih pucat.', minit: 16 },
      { tajuk: 'Sejuk', teks: 'Biar sejuk atas dulang 5 minit (masih rapuh), kemudian pindah ke rak.' }
    ],
    petua: ['Doh terlalu keras untuk ditekan? Tambah 1 sb mentega cair.', 'Ceri boleh diganti sedikit jem atau kacang badam.'],
    versiAnak: 'Si 5 tahun suka meletak ceri. Si 2 tahun: biskut lembut cair, tetapi potong ceri halus.'
  },
  {
    id: 'cornflakes-madu',
    nama: 'Cornflakes Madu',
    ringkasan: 'Cornflakes bersalut mentega madu, dibakar dalam cawan kertas kecil dan ditabur taburan warna. Kuih raya pertama yang anak boleh buat sendiri.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 60,
    tag: ['kuih raya', 'biskut raya', 'cornflakes', 'madu', 'anak boleh buat'],
    buatAwal: { hari: 14, simpan: 'Sejukkan sampai rangup, balang kedap suhu bilik: 2–3 minggu.' },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'cornflakes', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'madu' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'taburan warna (sprinkles)', semakHalal: true },
          { qty: 60, unit: 'biji', nama: 'cawan kertas kecil' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 150°C. Susun cawan kertas atas dulang.' },
      { tajuk: 'Cairkan', teks: 'Cairkan mentega, madu dan gula dalam periuk atas api perlahan sampai gula larut. Jangan sampai mendidih kuat.', minit: 4 },
      { tajuk: 'Gaul', teks: 'Tutup api. Masukkan cornflakes, gaul perlahan sampai semua bersalut.' },
      { tajuk: 'Isi cawan', teks: 'Sudu ke dalam cawan kertas. Tabur taburan warna.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai berkilat dan sedikit keemasan.', minit: 10 },
      { tajuk: 'Sejuk', teks: 'Biar sejuk sepenuhnya — cornflakes jadi rangup bila sejuk.', minit: 20 }
    ],
    petua: ['Tiada ketuhar? Boleh dibakar dalam penggoreng udara 140°C, 6 minit, berkelompok.'],
    versiAnak: 'Si 5 tahun boleh isi cawan dan tabur sprinkles sendiri. Orang dewasa urus periuk panas dan ketuhar.',
    amaran: ['Salutan mentega gula sangat panas — biar suam dulu sebelum anak menyudu.']
  },
  {
    id: 'almond-london',
    nama: 'Almond London',
    ringkasan: 'Biskut mentega membalut sebiji badam bakar, dicelup coklat dan ditabur badam cincang. Kegemaran semua beraya.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 70,
    tag: ['kuih raya', 'biskut raya', 'badam', 'coklat', 'bakar'],
    buatAwal: { hari: 10, simpan: 'Balang kedap di tempat sejuk (coklat mudah cair): 2–3 minggu.' },
    bahan: [
      {
        tajuk: 'Biskut',
        bahan: [
          { qty: 200, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 80, unit: 'g', nama: 'gula aising' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 30, unit: 'g', nama: 'tepung jagung' },
          { qty: 50, unit: 'g', nama: 'serbuk badam' },
          { qty: 150, unit: 'g', nama: 'badam utuh', nota: 'bakar 160°C 10 minit' }
        ]
      },
      {
        tajuk: 'Salutan',
        bahan: [
          { qty: 400, unit: 'g', nama: 'coklat masakan (cooking chocolate)', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'badam cincang', nota: 'bakar' },
          { qty: 70, unit: 'biji', nama: 'cawan kertas kecil' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Pukul mentega dan gula aising sampai kembang. Masukkan kuning telur. Masukkan tepung gandum, tepung jagung dan serbuk badam, gaul jadi doh lembut.' },
      { tajuk: 'Balut badam', teks: 'Panaskan ketuhar 170°C. Ambil doh sebesar 1 sudu teh, balut sebiji badam, bentuk bujur.' },
      { tajuk: 'Bakar', teks: 'Susun atas dulang dan bakar sampai bahagian bawah keperangan.', minit: 18 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan sepenuhnya — biskut panas akan mencairkan coklat.', minit: 30 },
      { tajuk: 'Cairkan coklat', teks: 'Cairkan coklat secara double-boiler (mangkuk atas periuk air panas, api perlahan). Jangan biar setitik air masuk.', minit: 6 },
      { tajuk: 'Celup', teks: 'Celup biskut dalam coklat guna garpu, ketuk lebihan, terus guling dalam badam cincang. Letak dalam cawan kertas.' },
      { tajuk: 'Set', teks: 'Biarkan coklat set di tempat sejuk atau 10 minit dalam peti.', minit: 15 }
    ],
    petua: ['Coklat masakan lebih mudah set daripada coklat bar biasa.', 'Dapur panas? Celup waktu malam ketika suhu lebih sejuk.'],
    amaran: ['Badam — alahan kekacang. Badam utuh bahaya tercekik untuk si 2 tahun; berikan biskut tanpa badam tengah.']
  },
  {
    id: 'biskut-makmur',
    nama: 'Biskut Makmur',
    ringkasan: 'Biskut minyak sapi yang hancur di mulut, berinti kacang tanah manis dan bersalut gula aising. Klasik raya orang Melayu.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 60,
    tag: ['kuih raya', 'biskut raya', 'makmur', 'minyak sapi', 'kacang'],
    buatAwal: { hari: 14, simpan: 'Balang kedap suhu bilik: 3–4 minggu. Tabur gula aising semula sebelum hidang.' },
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 200, unit: 'g', nama: 'kacang tanah', nota: 'sangai, buang kulit, tumbuk kasar' },
          { qty: 4, unit: 'sudu besar', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung gandum', nota: 'sangai 10 minit, sejukkan, ayak' },
          { qty: 250, unit: 'g', nama: 'minyak sapi', nota: 'cair', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'gula aising' },
          { nama: 'garam', nota: 'secubit' }
        ]
      },
      {
        tajuk: 'Salut',
        bahan: [{ qty: 150, unit: 'g', nama: 'gula aising', nota: 'untuk bergolek' }]
      }
    ],
    langkah: [
      { tajuk: 'Sangai tepung', teks: 'Sangai tepung dalam kuali kering atas api perlahan, kacau berterusan sampai ringan dan berbau wangi — jangan sampai berubah warna. Sejukkan dan ayak.', minit: 10, petua: 'Tepung yang disangai menghasilkan biskut yang hancur di mulut.' },
      { tajuk: 'Inti', teks: 'Campur kacang tumbuk dan gula.' },
      { tajuk: 'Doh', teks: 'Campur tepung, gula aising dan garam. Masukkan minyak sapi cair sedikit demi sedikit, gaul sampai doh boleh dikepal dan tidak retak.' },
      { tajuk: 'Bentuk', teks: 'Panaskan ketuhar 160°C. Ambil doh sebesar guli besar, leperkan, isi ½ sudu teh inti, bulatkan atau bentuk dengan penyepit makmur.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai bahagian bawah sedikit keperangan — atas mesti kekal pucat.', minit: 20 },
      { tajuk: 'Salut gula', teks: 'Biar suam, kemudian golek dalam gula aising. Bila sejuk betul, golek sekali lagi.' }
    ],
    petua: ['Makmur pucat ialah makmur yang betul — perang bermakna terlebih bakar.'],
    amaran: ['Kacang tanah — alahan biasa.']
  },

  // ------------------------------------------------------------ AIDILADHA
  {
    id: 'gulai-kawah',
    nama: 'Gulai Kawah Daging',
    ringkasan: 'Gulai daging dan kentang berkuah pekat yang dimasak dalam kawah ketika korban dan kenduri. Resepi ini untuk periuk di rumah — skala sampai 30 orang.',
    kategori: 'ramadan',
    musim: 'aidiladha',
    lauk: true,
    masa: 150,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 12,
    tag: ['aidiladha', 'korban', 'gulai', 'daging', 'kenduri'],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 2, unit: 'kg', nama: 'daging korban', nota: 'potong ketul sederhana' },
          { qty: 500, unit: 'g', nama: 'tulang daging', nota: 'pilihan, untuk kuah' },
          { qty: 1, unit: 'kg', nama: 'kentang', nota: 'potong 4' },
          { qty: 2, unit: 'liter', nama: 'air' }
        ]
      },
      {
        tajuk: 'Kisar',
        bahan: [
          { qty: 15, unit: 'ulas', nama: 'bawang merah' },
          { qty: 8, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'inci', nama: 'lengkuas' },
          { qty: 4, unit: 'batang', nama: 'serai' }
        ]
      },
      {
        tajuk: 'Gulai',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'serbuk kari daging', nota: 'bancuh dengan air jadi pes', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'cili kisar' },
          { qty: 2, unit: 'batang', nama: 'kayu manis' },
          { qty: 3, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 6, unit: 'biji', nama: 'buah pelaga' },
          { qty: 6, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 4, unit: 'cawan', nama: 'santan' },
          { qty: 3, unit: 'sudu besar', nama: 'kerisik' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'tangkai', nama: 'daun kari' },
          { qty: 1, unit: 'sudu besar', nama: 'garam', nota: 'ikut rasa' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis rempah', teks: 'Panaskan minyak dalam periuk besar. Tumis rempah empat sekawan dan daun kari, kemudian bahan kisar sampai wangi.', minit: 8 },
      { tajuk: 'Pes kari', teks: 'Masukkan pes kari dan cili kisar. Tumis api perlahan sampai pecah minyak — ini rahsia gulai kawah.', minit: 15 },
      { tajuk: 'Daging', teks: 'Masukkan daging dan tulang. Gaul sampai bersalut rempah, tutup dan biar daging keluar air.', minit: 10 },
      { tajuk: 'Reneh', teks: 'Masukkan air dan asam keping. Reneh sampai daging empuk.', minit: 75, petua: 'Daging korban segar lebih liat — rehatkan dalam peti 1 malam sebelum dimasak, atau reneh lebih lama.' },
      { tajuk: 'Kentang & santan', teks: 'Masukkan kentang, santan dan kerisik. Masak api perlahan sampai kentang lembut dan kuah pekat berminyak.', minit: 25 },
      { tajuk: 'Rasa', teks: 'Perasakan dengan garam. Hidang dengan nasi putih atau roti.' }
    ],
    petua: [
      'Untuk 30 orang, skala bilangan hidangan — bahan dikira semula automatik.',
      'Gulai lebih sedap esoknya. Tahan 3 hari dalam peti, 1 bulan dalam peti beku.'
    ],
    versiAnak: 'Ambil daging dan kentang untuk anak selepas langkah reneh (sebelum santan), masak dengan sedikit santan dan garam — tanpa cili.'
  },
  {
    id: 'sup-tulang',
    nama: 'Sup Tulang',
    ringkasan: 'Tulang dan daging direneh lama dengan rempah sup sampai kuah manis berlemak. Cara terbaik guna tulang korban.',
    kategori: 'ramadan',
    musim: 'aidiladha',
    lauk: true,
    masa: 150,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 6,
    tag: ['aidiladha', 'korban', 'sup', 'tulang', 'daging'],
    bahan: [
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'tulang daging berisi', nota: 'atau tulang rusuk/ekor' },
          { qty: 300, unit: 'g', nama: 'daging', nota: 'potong dadu, pilihan' },
          { qty: 3, unit: 'liter', nama: 'air' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong serong' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Rempah',
        bahan: [
          { qty: 8, unit: 'ulas', nama: 'bawang merah', nota: 'tumbuk' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'tumbuk' },
          { qty: 3, unit: 'sudu besar', nama: 'rempah sup', nota: 'biji ketumbar, jintan manis, jintan putih, lada hitam — atau serbuk rempah sup', semakHalal: true },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Tabur',
        bahan: [
          { qty: 3, unit: 'tangkai', nama: 'daun sup', nota: 'hiris' },
          { qty: 2, unit: 'tangkai', nama: 'daun bawang', nota: 'hiris' },
          { nama: 'bawang goreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur tulang', teks: 'Didihkan tulang dalam air 5 minit, buang air yang berbuih keruh, bilas tulang. Kuah akan lebih jernih.', minit: 5 },
      { tajuk: 'Tumis', teks: 'Dalam periuk besar, tumis rempah ratus sekejap, kemudian bawang merah, bawang putih, halia dan rempah sup sampai wangi.', minit: 4 },
      { tajuk: 'Reneh lama', teks: 'Masukkan tulang, daging dan air. Didihkan, kemudian reneh api perlahan dengan periuk bertutup separuh. Buang buih yang naik.', minit: 120, petua: 'Periuk tekanan: 45 minit.' },
      { tajuk: 'Sayur', teks: 'Masukkan kentang dan lobak merah, masak sampai lembut. Masukkan tomato dan garam di hujung.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Tabur daun sup, daun bawang dan bawang goreng. Hidang dengan nasi, roti benggali atau sambal kicap cili padi.' }
    ],
    petua: ['Sejukkan dalam peti semalaman, buang lapisan lemak putih di atas untuk sup yang lebih ringan.'],
    versiAnak: 'Sup ini tidak pedas jika lada hitam dikurangkan — sangat sesuai untuk anak. Si 2 tahun: isi daging dicarik halus, tulang diasingkan.',
    amaran: ['Pastikan tiada serpihan tulang dalam mangkuk anak.']
  },
  {
    id: 'daging-bakar-air-asam',
    nama: 'Daging Bakar Air Asam',
    ringkasan: 'Daging diperap kicap, madu dan lada hitam, dibakar atas bara sampai berasap, dicicah air asam pedas masam. Malam pertama selepas korban.',
    kategori: 'ramadan',
    musim: 'aidiladha',
    lauk: true,
    masa: 50,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 6,
    tag: ['aidiladha', 'korban', 'bakar', 'daging', 'air asam', 'bbq'],
    bahan: [
      {
        tajuk: 'Daging & perapan',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu', nota: 'bahagian lembut (sirloin/batang pinang), hiris tebal 2 cm' },
          { qty: 4, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu besar', nama: 'lada hitam', nota: 'kisar kasar' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'parut' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Air asam',
        bahan: [
          { qty: 10, unit: 'biji', nama: 'cili padi' },
          { qty: 3, unit: 'biji', nama: 'cili merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'dadu kecil' },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 4, unit: 'biji', nama: 'limau kasturi', nota: 'perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul daging dengan semua bahan perapan. Perap dalam peti sekurang-kurangnya 2 jam, lebih baik semalaman.', minit: 120 },
      { tajuk: 'Air asam', teks: 'Tumbuk kasar cili padi, cili merah dan bawang merah. Campur tomato, air asam jawa, kicap, gula dan air limau kasturi. Rasa — patut masam, pedas dan sedikit manis.' },
      { tajuk: 'Suhu bilik', teks: 'Keluarkan daging dari peti 20 minit sebelum dibakar supaya masak sekata.', minit: 20 },
      { tajuk: 'Bakar', teks: 'Bakar atas bara panas atau pan gril berminyak, 4–5 minit sebelah, sampai luar berkaramel. Sapu baki perapan sekali-sekala.', minit: 10 },
      { tajuk: 'Rehat & hiris', teks: 'Rehatkan daging 5 minit, kemudian hiris nipis melawan urat. Hidang dengan air asam, nasi panas dan ulam.', minit: 5 }
    ],
    petua: ['Hiris melawan urat — itu beza daging lembut dengan daging liat.', 'Untuk keluarga dengan anak kecil, masak sampai masak penuh (tiada merah di tengah).'],
    versiAnak: 'Daging bakar ini sendiri tidak pedas — beri tanpa air asam, hiris halus untuk si 2 tahun.'
  }
];
