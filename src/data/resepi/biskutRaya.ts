import type { Resepi } from '../types';

// Fasa 21B: biskut raya tambahan (kategori Ramadan & Raya → Kuih raya).
// Sedia ada: tart nenas, semperit, cornflakes madu, almond london, biskut makmur.
// Mentega, marjerin, minyak sapi, esen & ceri — semak logo halal.

const BALANG = 'Balang kedap udara, suhu bilik: 3–4 minggu.';

export const BISKUT_RAYA: Resepi[] = [
  {
    id: 'biskut-dahlia',
    nama: 'Biskut Dahlia',
    ringkasan: 'Biskut susu rapuh berbentuk bunga dahlia yang ditekan dengan acuan semperit dan dihias ceri — cair di mulut sebaik digigit.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 80,
    tag: ['kuih raya', 'biskut raya', 'dahlia', 'susu', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'mentega', nota: 'suhu bilik', semakHalal: true },
          { qty: 80, unit: 'g', nama: 'gula aising' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 50, unit: 'g', nama: 'susu tepung' },
          { qty: 50, unit: 'g', nama: 'tepung jagung' },
          { qty: 220, unit: 'g', nama: 'tepung gandum' },
          { qty: 20, unit: 'biji', nama: 'ceri merah', nota: 'potong kecil', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul mentega dan gula aising sampai pucat dan gebu. Masukkan kuning telur dan vanila.', minit: 5 },
      { tajuk: 'Tepung', teks: 'Ayak susu tepung, tepung jagung dan tepung gandum. Gaul dengan spatula sampai jadi doh lembut yang boleh ditekan.' },
      { tajuk: 'Tekan', teks: 'Panaskan ketuhar 160°C. Isi doh dalam acuan semperit dengan kepingan bunga dahlia (atau beg paip muncung bintang besar). Tekan atas dulang berlapik, jarak 2 cm.' },
      { tajuk: 'Hias & bakar', teks: 'Letak secebis ceri di tengah. Bakar sampai dasar keemasan, atas masih pucat.', minit: 15 },
      { tajuk: 'Sejuk', teks: 'Biar sejuk di atas dulang 5 minit sebelum dipindah — biskut sangat rapuh semasa panas.' }
    ],
    versiAnak: 'Si 5 tahun boleh letak ceri. Potong ceri halus untuk si 2 tahun.',
    petua: ['Doh terlalu keras untuk ditekan? Tambah 1 sb mentega lembut.']
  },
  {
    id: 'kuih-bangkit',
    nama: 'Kuih Bangkit Santan',
    ringkasan: 'Kuih putih ringan dari tepung ubi yang disangai, rangup di luar dan hancur seperti salji di dalam mulut — kuih raya warisan nenek.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 120,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 100,
    tag: ['kuih raya', 'biskut raya', 'bangkit', 'santan', 'tradisional', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung ubi', nota: 'tepung tapioka' },
          { qty: 6, unit: 'helai', nama: 'daun pandan', nota: 'potong pendek' },
          { qty: 2, unit: 'biji', nama: 'kuning telur' },
          { qty: 150, unit: 'g', nama: 'gula aising' },
          { qty: 200, unit: 'ml', nama: 'santan pekat', nota: 'dimasak sekejap & disejukkan' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sangai tepung', teks: 'Sangai tepung ubi bersama daun pandan dalam kuali api perlahan, kacau berterusan sampai tepung ringan dan daun pandan kering rapuh. Ayak dan sejukkan semalaman.', minit: 40, petua: 'Tepung yang cukup disangai = kuih ringan; kurang sangai = kuih keras.' },
      { tajuk: 'Pukul', teks: 'Pukul kuning telur dan gula aising sampai pucat. Masukkan santan dan garam.' },
      { tajuk: 'Doh', teks: 'Masukkan tepung sedikit demi sedikit sambil diuli perlahan sampai jadi doh lembut yang tidak melekat. Simpan sedikit tepung untuk canai.', petua: 'Tutup doh dengan kain lembap — doh bangkit cepat kering.' },
      { tajuk: 'Terap', teks: 'Panaskan ketuhar 150°C. Canai doh setebal 1 cm, terap dengan acuan bunga kecil. Cubit corak dengan penyepit kuih jika ada.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai kuih kering dan dasar sedikit kekuningan — kuih kekal putih di atas.', minit: 20 }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun — kuih hancur di mulut. Si 5 tahun suka terap bentuk.'
  },
  {
    id: 'biskut-suji',
    nama: 'Biskut Suji Minyak Sapi',
    ringkasan: 'Biskut kecil bulat yang hancur lebur di mulut, diperbuat daripada minyak sapi dan tepung — tiga bahan sahaja, sangat wangi.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 80,
    tag: ['kuih raya', 'biskut raya', 'suji', 'minyak sapi', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'minyak sapi', nota: 'ghee', semakHalal: true },
          { qty: 120, unit: 'g', nama: 'gula aising' },
          { qty: 300, unit: 'g', nama: 'tepung gandum', nota: 'sangai sekejap, sejukkan' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sangai', teks: 'Sangai tepung gandum dalam kuali kering api perlahan 8 minit sampai wangi (jangan bertukar perang). Ayak dan sejukkan.', minit: 8 },
      { tajuk: 'Gaul', teks: 'Gaul minyak sapi dan gula aising sampai sebati. Masukkan tepung dan garam sedikit-sedikit, uli sampai jadi doh licin yang boleh dibentuk tanpa retak.' },
      { tajuk: 'Bentuk', teks: 'Panaskan ketuhar 150°C. Gentel doh sebesar guli dan bentuk bulat atau bujur, susun atas dulang.' },
      { tajuk: 'Bakar', teks: 'Bakar api rendah sampai masak tetapi masih putih pucat.', minit: 25, petua: 'Suji yang perang = terlebih bakar dan hilang rasa cair di mulut.' },
      { tajuk: 'Sejuk', teks: 'Jangan sentuh semasa panas — biarkan sejuk atas dulang sepenuhnya.' }
    ],
    versiAnak: 'Si 2 & 5 tahun boleh tolong gentel bola. Biskut lembut, sesuai si 2 tahun.'
  },
  {
    id: 'biskut-mazola',
    nama: 'Biskut Mazola Kacang',
    ringkasan: 'Biskut kacang tanah yang rapuh dan hancur, dibuat dengan minyak jagung (Mazola) dan kacang tanah sangai kisar — dihias kuning telur berkilat.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 80,
    tag: ['kuih raya', 'biskut raya', 'kacang', 'mazola', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'kacang tanah', nota: 'sangai, buang kulit ari, kisar halus' },
          { qty: 300, unit: 'g', nama: 'tepung gandum', nota: 'sangai sekejap' },
          { qty: 150, unit: 'g', nama: 'gula aising' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 150, unit: 'ml', nama: 'minyak jagung', nota: 'tambah sedikit jika doh kering' },
          { qty: 2, unit: 'biji', nama: 'kuning telur', nota: 'pukul — untuk sapu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Campur', teks: 'Gaul kacang kisar, tepung, gula aising dan garam.' },
      { tajuk: 'Minyak', teks: 'Tuang minyak jagung sedikit demi sedikit sambil digaul sampai jadi doh lembut yang boleh dibentuk.' },
      { tajuk: 'Terap', teks: 'Panaskan ketuhar 160°C. Canai setebal 1 cm dan terap bentuk bunga atau bulat. Susun atas dulang.' },
      { tajuk: 'Sapu & bakar', teks: 'Sapu kuning telur di atas. Bakar sampai keemasan.', minit: 18 }
    ],
    versiAnak: 'Si 5 tahun boleh terap bentuk.',
    amaran: ['Mengandungi kacang tanah — alahan kacang.']
  },
  {
    id: 'biskut-cip-coklat',
    nama: 'Biskut Cip Coklat Rangup',
    ringkasan: 'Biskut cip coklat kecil yang rangup ala balang raya, penuh cip coklat dan badam — habis dulu sebelum biskut lain di rumah terbuka.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 80,
    tag: ['kuih raya', 'biskut raya', 'cip coklat', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'gula perang' },
          { qty: 50, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 250, unit: 'g', nama: 'cip coklat', semakHalal: true },
          { qty: 80, unit: 'g', nama: 'kacang badam', nota: 'cincang & sangai, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul mentega dengan gula perang dan gula halus sampai sebati dan berkrim. Masukkan telur dan vanila.', minit: 3 },
      { tajuk: 'Tepung', teks: 'Ayak tepung, soda dan garam, gaul sampai jadi doh. Masukkan cip coklat dan badam.' },
      { tajuk: 'Bentuk', teks: 'Panaskan ketuhar 170°C. Ambil doh sebesar ½ sudu teh, bulatkan dan susun atas dulang jarak 3 cm (biskut akan merebak).' },
      { tajuk: 'Bakar', teks: 'Bakar sampai keemasan rata untuk biskut rangup.', minit: 15, petua: 'Mahu lembut-kenyal? Bakar 10 minit sahaja dan buat bola lebih besar.' },
      { tajuk: 'Sejuk', teks: 'Biar sejuk sepenuhnya atas rak — biskut menjadi rangup bila sejuk.' }
    ],
    versiAnak: 'Si 5 tahun boleh tolong bulatkan doh. Tinggalkan badam untuk si 2 tahun.',
    amaran: ['Kacang badam — alahan kacang pokok.']
  },
  {
    id: 'kuih-bahulu',
    nama: 'Kuih Bahulu Bakar',
    ringkasan: 'Kek kecil berbentuk bunga dan ikan yang rangup di kulit dan gebu di dalam — tiga bahan utama: telur, gula dan tepung.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 50,
    tag: ['kuih raya', 'bahulu', 'tradisional', 'bakar', 'tak pedas'],
    buatAwal: { hari: 5, simpan: 'Balang kedap udara, suhu bilik: 1–2 minggu.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur gred A', nota: 'suhu bilik' },
          { qty: 150, unit: 'g', nama: 'gula halus' },
          { qty: 150, unit: 'g', nama: 'tepung gandum', nota: 'sangai sekejap, ayak 2 kali' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak', nota: 'untuk sapu acuan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan acuan', teks: 'Panaskan ketuhar 200°C bersama acuan bahulu di dalamnya 10 minit. Sapu acuan dengan minyak.', minit: 10, petua: 'Tiada acuan bahulu? Guna dulang muffin mini — bentuknya bulat tetapi rasanya sama.' },
      { tajuk: 'Pukul', teks: 'Pukul telur dan gula dengan kelajuan tinggi sampai sangat kembang, putih dan pekat seperti reben.', minit: 10 },
      { tajuk: 'Kaup', teks: 'Masukkan vanila. Kaup tepung + serbuk penaik perlahan dalam 3 bahagian sampai sebati.' },
      { tajuk: 'Bakar', teks: 'Isi acuan panas penuh sampai ke bibir. Bakar sampai keemasan.', minit: 10 },
      { tajuk: 'Ulang', teks: 'Keluarkan bahulu dengan lidi, sapu acuan semula dan ulang sampai adunan habis. Sejukkan atas rak sebelum disimpan.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun — lembut dan tak terlalu manis.',
    amaran: ['Mengandungi telur & gluten.']
  },
  {
    id: 'biskut-batang-buruk',
    nama: 'Kuih Batang Buruk',
    ringkasan: 'Gulungan pastri nipis yang digoreng rangup dan diisi serbuk kacang hijau bergula — kuih raya Melayu klasik yang rapuh berderai.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 120,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 60,
    tag: ['kuih raya', 'batang buruk', 'kacang hijau', 'tradisional', 'goreng'],
    buatAwal: { hari: 10, simpan: BALANG },
    bahan: [
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 50, unit: 'g', nama: 'minyak sapi', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 120, unit: 'ml', nama: 'santan', nota: 'secukupnya' },
          { qty: 1, unit: 'liter', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 200, unit: 'g', nama: 'kacang hijau kupas', nota: 'sangai sampai wangi, kisar halus' },
          { qty: 150, unit: 'g', nama: 'gula aising' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Gaul serbuk kacang hijau dan gula aising. Ayak supaya halus.' },
      { tajuk: 'Doh', teks: 'Gaul tepung, minyak sapi, kuning telur dan garam. Masukkan santan sedikit demi sedikit, uli sampai licin. Rehat 20 minit.', minit: 20 },
      { tajuk: 'Gulung', teks: 'Canai doh sangat nipis, potong segi empat 6×6 cm. Gulung setiap kepingan pada batang kayu kecil (atau batang straw tebal), lekatkan hujung dengan sedikit air.' },
      { tajuk: 'Goreng', teks: 'Goreng bersama batang dalam minyak sederhana panas sampai keemasan. Tarik keluar batang semasa masih panas.', minit: 30, petua: 'Pakai sepit — gulungan panas.' },
      { tajuk: 'Isi', teks: 'Bila sejuk, isi serbuk kacang hijau ke dalam setiap gulungan dengan sudu kecil atau corong kertas, ketuk perlahan supaya padat.' }
    ],
    versiAnak: 'Si 5 tahun boleh tolong isi serbuk kacang. Rapuh berderai — awasi si 2 tahun.',
    amaran: ['Minyak panas — anak jauh dari dapur semasa menggoreng.']
  },
  {
    id: 'biskut-nestum',
    nama: 'Biskut Nestum Madu',
    ringkasan: 'Biskut rangup bersalut bijirin Nestum, wangi mentega dan madu — mudah dan menjadi kegemaran kanak-kanak.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 70,
    tag: ['kuih raya', 'biskut raya', 'nestum', 'madu', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'gula aising' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 100, unit: 'g', nama: 'bijirin Nestum', nota: 'separuh dalam doh, separuh untuk salut', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul mentega, gula aising dan madu sampai gebu. Masukkan kuning telur.', minit: 4 },
      { tajuk: 'Doh', teks: 'Masukkan tepung, serbuk penaik dan separuh Nestum. Gaul jadi doh lembut.' },
      { tajuk: 'Salut', teks: 'Panaskan ketuhar 160°C. Gentel doh sebesar guli, golek dalam baki Nestum dan susun atas dulang.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai keemasan.', minit: 18 }
    ],
    versiAnak: 'Si 2 & 5 tahun boleh golek bola dalam Nestum. Kurang rapuh — sesuai untuk si 2 tahun.'
  },
  {
    id: 'biskut-mentega-susu',
    nama: 'Biskut Mentega Susu (Butter Cookies)',
    ringkasan: 'Biskut mentega dipaip berbentuk pusaran dan bunga seperti dalam tin biru — rangup, wangi susu dan mentega.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 50,
    tag: ['kuih raya', 'biskut raya', 'mentega', 'butter cookies', 'bakar'],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'mentega', nota: 'suhu bilik', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'gula aising' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 280, unit: 'g', nama: 'tepung gandum' },
          { qty: 30, unit: 'g', nama: 'susu tepung' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'gula kasar', nota: 'untuk tabur, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul mentega dan gula aising sampai sangat gebu dan pucat. Masukkan telur dan vanila.', minit: 6 },
      { tajuk: 'Tepung', teks: 'Ayak tepung, susu tepung dan garam. Kaup sampai jadi adunan lembut yang boleh dipaip.' },
      { tajuk: 'Paip', teks: 'Panaskan ketuhar 170°C. Isi beg paip dengan muncung bintang besar, paip pusaran 4 cm atas dulang berlapik. Tabur gula kasar.', petua: 'Adunan terlalu keras untuk dipaip? Panaskan beg dengan tangan seminit.' },
      { tajuk: 'Sejukkan', teks: 'Sejukkan dulang dalam peti 15 minit supaya bentuk kekal tajam semasa dibakar.', minit: 15 },
      { tajuk: 'Bakar', teks: 'Bakar sampai tepi keemasan.', minit: 15 }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun.'
  },
  {
    id: 'biskut-kacang-tanah',
    nama: 'Biskut Kacang Tanah Cair di Mulut',
    ringkasan: 'Biskut bulat kecil daripada kacang tanah kisar dan tepung, hancur lebur di mulut dengan rasa kacang yang pekat — kuih raya kedai Cina versi rumah.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 80,
    tag: ['kuih raya', 'biskut raya', 'kacang tanah', 'bakar'],
    tukarHalal: [{ asal: 'Minyak babi (lard) dalam resepi asal', ganti: 'Minyak masak atau minyak sapi' }],
    buatAwal: { hari: 14, simpan: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'kacang tanah', nota: 'sangai, buang kulit ari, kisar halus' },
          { qty: 250, unit: 'g', nama: 'tepung gandum', nota: 'sangai sekejap' },
          { qty: 130, unit: 'g', nama: 'gula aising' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 130, unit: 'ml', nama: 'minyak masak', nota: 'atau minyak sapi' },
          { qty: 1, unit: 'biji', nama: 'kuning telur', nota: 'pukul — untuk sapu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Campur', teks: 'Gaul kacang kisar, tepung, gula aising dan garam sampai rata.' },
      { tajuk: 'Minyak', teks: 'Masukkan minyak sedikit demi sedikit sambil digaul sampai doh boleh digentel tanpa retak.' },
      { tajuk: 'Bentuk', teks: 'Panaskan ketuhar 160°C. Gentel bola 2 cm, susun atas dulang dan tekan sedikit.' },
      { tajuk: 'Bakar', teks: 'Sapu kuning telur, bakar sampai keemasan.', minit: 18 }
    ],
    versiAnak: 'Lembut dan hancur — sesuai untuk si 2 & 5 tahun yang tiada alahan kacang.',
    amaran: ['Mengandungi kacang tanah — alahan kacang.']
  },
  {
    id: 'biskut-coklat-badam',
    nama: 'Biskut Coklat Badam (Choc Almond)',
    ringkasan: 'Biskut coklat rapuh berisi badam panggang, dicelup separuh dalam coklat cair — biskut raya "mewah" yang cantik dalam balang.',
    kategori: 'ramadan',
    musim: 'kuih-raya',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 70,
    tag: ['kuih raya', 'biskut raya', 'coklat', 'badam', 'bakar'],
    buatAwal: { hari: 14, simpan: 'Balang kedap udara, suhu bilik sejuk: 3 minggu. Jauhkan dari panas supaya coklat tidak cair.' },
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'gula aising' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 30, unit: 'g', nama: 'serbuk koko' },
          { qty: 100, unit: 'g', nama: 'kacang badam', nota: 'panggang, cincang kasar' },
          { qty: 200, unit: 'g', nama: 'coklat masakan', nota: 'cairkan, untuk celup', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul mentega dan gula aising sampai gebu. Masukkan kuning telur.', minit: 4 },
      { tajuk: 'Doh', teks: 'Ayak tepung dan koko, gaul jadi doh. Masukkan badam cincang.' },
      { tajuk: 'Bentuk', teks: 'Panaskan ketuhar 160°C. Bentuk bujur kecil atau bulat, susun atas dulang.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai bahagian bawah kering.', minit: 18 },
      { tajuk: 'Celup', teks: 'Bila sejuk sepenuhnya, celup separuh biskut ke dalam coklat cair. Letak atas kertas minyak dan biar coklat keras (masuk peti 10 minit).', minit: 10 }
    ],
    versiAnak: 'Si 5 tahun boleh celup coklat. Untuk si 2 tahun, buat sebahagian tanpa badam.',
    amaran: ['Kacang badam — alahan kacang pokok.']
  }
];
