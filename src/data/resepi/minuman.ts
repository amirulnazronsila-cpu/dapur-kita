// Fasa 18: Minuman — kopi, teh, jus buah, smoothie, air tradisional & susu panas.
// Semua bahan halal. Bahan berproses (susu pekat, sirap, Milo, ais krim, teh Thai, cincau)
// ditanda semakHalal: pilih yang ada logo halal JAKIM. Tiada esen vanila beralkohol.
import type { Resepi } from '../types';

const KAFEIN_KOPI =
  'Kafein: ibu menyusu hadkan lebih kurang 2 cawan kopi sehari (≈200 mg kafein), dan elak selepas Asar supaya bayi & ibu boleh tidur. Tidak sesuai untuk kanak-kanak.';
const KAFEIN_TEH =
  'Kafein: teh juga ada kafein (separuh daripada kopi). Ibu menyusu hadkan 3–4 cawan sehari. Tidak sesuai untuk kanak-kanak bawah 5 tahun.';
const JUS_ANAK =
  'Bawah 1 tahun: jangan beri jus — beri buah lenyek. Si 2 tahun: paling banyak ½ cawan (120 ml) sehari, tanpa gula, dalam cawan (bukan botol susu). Si 5 tahun: sehingga ¾ cawan sehari. Buah penuh lebih baik daripada jus.';
const SUAM_PANTANG = 'Ibu berpantang yang mengelak minuman sejuk: hidang suhu bilik atau suam, tanpa ais.';

export const MINUMAN: Resepi[] = [
  // ======================= KOPI =======================
  {
    id: 'kopi-o-kopitiam',
    nama: 'Kopi O Kopitiam',
    ringkasan: 'Kopi hitam manis cara kedai kopi lama — serbuk kopi kampung dibancuh dalam "stokin" kain.',
    kategori: 'minuman',
    minuman: 'kopi',
    kafein: true,
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['kopi', 'panas', 'kopitiam'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'serbuk kopi', nota: 'kopi kampung / kopi Ipoh / kopi Tenom' },
          { qty: 2, unit: 'cawan', nama: 'air mendidih' },
          { qty: 2, unit: 'sudu besar', nama: 'gula', nota: 'ikut rasa' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan teko', teks: 'Bilas teko atau jag dengan sedikit air panas, kemudian buang. Kopi kekal panas lebih lama.' },
      {
        tajuk: 'Bancuh',
        teks: 'Masukkan serbuk kopi dalam penapis kain (stokin kopi) atau terus dalam teko. Tuang air mendidih dan kacau sekali.',
        minit: 4,
        petua: 'Tiada penapis kain? Bancuh dalam jag, biar 4 minit, kemudian tapis dengan penapis teh halus.'
      },
      { tajuk: 'Tapis & tuang semula', teks: 'Angkat penapis dan tuang kopi balik ke atas serbuk sekali lagi — kopi jadi lebih pekat dan wangi. Tapis ke dalam cawan berisi gula, kacau.' }
    ],
    petua: [
      'Kopi O kosong: tanpa gula. Kopi O "kau": 4 sudu besar serbuk untuk 2 cawan.',
      'Serbuk kopi kampung biasanya sudah digoreng dengan sedikit mentega & gula — sebab itu baunya lain dari kopi kafe.'
    ],
    versiAnak: 'Kopi tidak sesuai untuk anak-anak. Untuk "temankan" ayah minum kopi, beri si 5 tahun susu suam dalam cawan kopi kecil.',
    amaran: [KAFEIN_KOPI],
    simpan: { peti: 2, beku: 0, nota: 'Kopi pekat (tanpa gula) boleh disimpan dalam botol kaca di peti sejuk 2 hari untuk kopi ais.' }
  },
  {
    id: 'kopi-susu-kopitiam',
    nama: 'Kopi Susu Kopitiam',
    ringkasan: 'Kopi pekat dengan susu pekat manis di dasar cawan — kacau sendiri bila nak minum.',
    kategori: 'minuman',
    minuman: 'kopi',
    kafein: true,
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['kopi', 'panas', 'kopitiam', 'sarapan'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'serbuk kopi', nota: 'kopi kampung' },
          { qty: 1.5, unit: 'cawan', nama: 'air mendidih' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'susu cair', nota: 'pilihan, untuk "kopi C"', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh kopi pekat', teks: 'Bancuh serbuk kopi dengan air mendidih dalam penapis kain atau jag. Biar 4 minit, kemudian tapis.', minit: 4 },
      { tajuk: 'Susu di bawah', teks: 'Masukkan 1½ sudu besar susu pekat dalam setiap cawan.' },
      { tajuk: 'Tuang', teks: 'Tuang kopi panas perlahan-lahan di atas susu. Hidang dengan sudu — kacau ikut tahap manis yang anda suka.' }
    ],
    petua: ['"Kopi C" = kopi + susu cair + gula. "Kopi" sahaja di kopitiam = kopi + susu pekat.', 'Hidang dengan roti bakar kaya & telur separuh masak untuk sarapan kopitiam di rumah.'],
    versiAnak: 'Tidak sesuai untuk anak. Untuk si 5 tahun, buat "susu kopitiam": susu suam + ½ sudu teh susu pekat dalam cawan yang sama.',
    amaran: [KAFEIN_KOPI]
  },
  {
    id: 'kopi-ais',
    nama: 'Kopi Ais',
    ringkasan: 'Kopi susu sejuk berais — bancuh pekat dahulu supaya tak cair bila ais mencair.',
    kategori: 'minuman',
    minuman: 'kopi',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['kopi', 'sejuk', 'kopitiam'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'serbuk kopi', nota: 'atau 2 sudu teh kopi segera' },
          { qty: 1, unit: 'cawan', nama: 'air mendidih' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'susu cair', semakHalal: true },
          { qty: 2, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kopi dua kali ganda pekat', teks: 'Bancuh serbuk kopi dengan hanya 1 cawan air mendidih. Biar 5 minit, kemudian tapis.', minit: 5, petua: 'Pekat kerana ais akan mencairkannya nanti.' },
      { tajuk: 'Larutkan susu', teks: 'Masukkan susu pekat ke dalam kopi panas dan kacau sehingga larut. Masukkan susu cair.' },
      { tajuk: 'Sejukkan', teks: 'Tuang ke dalam gelas penuh ais. Untuk lebih sedap, sejukkan dahulu kopi di peti 15 minit sebelum tuang atas ais.' }
    ],
    petua: ['Kopi O ais: tanpa susu, gula ikut rasa.', 'Buat ais kiub dari kopi semalam — kopi ais tak jadi cair langsung.'],
    versiAnak: 'Tidak sesuai untuk anak-anak (kafein & gula).',
    amaran: [KAFEIN_KOPI, SUAM_PANTANG]
  },
  {
    id: 'cham-kopi-teh',
    nama: 'Cham (Kopi + Teh)',
    ringkasan: 'Campuran kopi dan teh susu — "yin yong" kedai mamak & kopitiam, untuk yang tak boleh pilih satu.',
    kategori: 'minuman',
    minuman: 'kopi',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['kopi', 'teh', 'panas', 'kopitiam'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'serbuk kopi' },
          { qty: 1.5, unit: 'sudu besar', nama: 'serbuk teh', nota: 'teh debu BOH / Cap Kapal' },
          { qty: 2, unit: 'cawan', nama: 'air mendidih' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'susu cair', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh berasingan', teks: 'Bancuh kopi dengan 1 cawan air mendidih dan teh dengan 1 cawan air mendidih dalam dua jag. Biar 4 minit, tapis kedua-duanya.', minit: 4 },
      { tajuk: 'Campur', teks: 'Satukan kopi dan teh (nisbah 1:1, atau lebih kopi jika suka pahit). Masukkan susu pekat & susu cair, kacau.' },
      { tajuk: 'Tarik (pilihan)', teks: 'Tarik 3–4 kali antara dua jag sehingga berbuih, kemudian tuang ke dalam cawan.' }
    ],
    petua: ['Cham ais: bancuh pekat dengan separuh air, kemudian tuang atas ais.'],
    versiAnak: 'Tidak sesuai untuk anak-anak (kafein dua jenis).',
    amaran: [KAFEIN_KOPI]
  },
  {
    id: 'kopi-dalgona',
    nama: 'Kopi Dalgona',
    ringkasan: 'Buih kopi gebu di atas susu sejuk — kopi segera + gula + air panas, dipukul sampai jadi krim.',
    kategori: 'minuman',
    minuman: 'kopi',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['kopi', 'sejuk', 'viral'],
    bahan: [
      {
        tajuk: 'Krim kopi',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'kopi segera', nota: 'serbuk/butiran, bukan kopi kampung' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'air panas' }
        ]
      },
      {
        tajuk: 'Untuk hidang',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Satukan', teks: 'Masukkan kopi segera, gula dan air panas dalam mangkuk. Nisbahnya mesti sama banyak (1:1:1).' },
      {
        tajuk: 'Pukul',
        teks: 'Pukul dengan pemukul elektrik 3–4 minit (atau whisk tangan 8–10 minit) sehingga warna jadi perang muda dan krim berdiri tegak.',
        minit: 4,
        petua: 'Kopi kampung tidak akan berbuih — mesti kopi segera.'
      },
      { tajuk: 'Hidang', teks: 'Isi gelas dengan ais dan susu sejuk hingga ¾ penuh. Sudukan krim kopi di atasnya. Kacau sebelum minum.' }
    ],
    petua: ['Ganti kopi dengan Milo + sedikit air untuk "Milo dalgona" (tak akan berbuih setinggi kopi, tetapi sedap).'],
    versiAnak: 'Krim kopi tidak sesuai untuk anak. Beri si 5 tahun susu sejuk dengan sedikit buih susu di atas — rupa sama!',
    amaran: [KAFEIN_KOPI]
  },
  {
    id: 'latte-ais-rumah',
    nama: 'Latte Ais Buatan Rumah',
    ringkasan: 'Rasa latte kafe tanpa mesin — kopi pekat dari "french press" atau kopi segera, susu segar & ais.',
    kategori: 'minuman',
    minuman: 'kopi',
    kafein: true,
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 1,
    tag: ['kopi', 'sejuk', 'kafe'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu teh', nama: 'kopi segera', nota: 'atau ¼ cawan kopi pekat dari biji kopi' },
          { qty: 3, unit: 'sudu besar', nama: 'air panas' },
          { qty: 1, unit: 'sudu besar', nama: 'gula melaka cair', nota: 'atau madu / gula, pilihan' },
          { qty: 1, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kopi pekat', teks: 'Larutkan kopi segera dalam air panas. Masukkan gula melaka jika suka manis, kacau.' },
      { tajuk: 'Susun lapisan', teks: 'Isi gelas dengan ais, tuang susu sejuk sehingga ¾ gelas.' },
      { tajuk: 'Tuang kopi', teks: 'Tuang kopi perlahan-lahan di atas belakang sudu — kopi terapung di atas susu. Kacau sebelum minum.' }
    ],
    petua: ['Gula melaka cair: rebus 100 g gula melaka dengan ½ cawan air dan sehelai daun pandan, tapis, simpan dalam peti (tahan 2 minggu).', 'Susu oat atau susu badam pun boleh.'],
    versiAnak: 'Tidak sesuai untuk anak-anak. Tanpa kopi, susu sejuk + gula melaka cair = "susu gula melaka" yang budak suka (sikit sahaja gula).',
    amaran: [KAFEIN_KOPI]
  },

  // ======================= TEH =======================
  {
    id: 'teh-o-ais-limau',
    nama: 'Teh O Ais Limau',
    ringkasan: 'Teh hitam manis, ais dan perahan limau nipis — penghilang dahaga tengah hari paling popular.',
    kategori: 'minuman',
    minuman: 'teh',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['teh', 'sejuk', 'limau'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'serbuk teh', nota: 'atau 3 uncang teh' },
          { qty: 1.5, unit: 'cawan', nama: 'air mendidih' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 2, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh teh pekat', teks: 'Bancuh teh dengan air mendidih, biar 4 minit, kemudian tapis.', minit: 4, petua: 'Jangan lebih 5 minit — teh jadi kelat.' },
      { tajuk: 'Gula semasa panas', teks: 'Masukkan gula ketika teh masih panas, kacau sehingga larut.' },
      { tajuk: 'Limau & ais', teks: 'Masukkan perahan limau (teh akan jadi lebih cerah warnanya). Tuang ke dalam gelas berisi ais. Hiaskan dengan sehiris limau.' }
    ],
    petua: ['Limau kasturi lebih wangi daripada limau nipis.', 'Teh O ais "kosong": tanpa gula, sedap juga dengan limau.'],
    versiAnak: 'Ada kafein — tidak sesuai untuk si 2 tahun. Untuk si 5 tahun, buat "air limau ais" sahaja (lihat Air Limau Asam Boi, tanpa asam boi).',
    amaran: [KAFEIN_TEH, SUAM_PANTANG],
    simpan: { peti: 2, beku: 0, nota: 'Teh manis tanpa limau tahan 2 hari dalam botol tertutup. Masukkan limau ketika hidang.' }
  },
  {
    id: 'teh-halia',
    nama: 'Teh Halia',
    ringkasan: 'Teh susu panas dengan halia tumbuk — memanaskan badan, sedap waktu hujan.',
    kategori: 'minuman',
    minuman: 'teh',
    kafein: true,
    masa: 12,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['teh', 'panas', 'halia', 'mamak'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'tumbuk lumat' },
          { qty: 2.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk teh' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus halia', teks: 'Rebus halia tumbuk dengan air sehingga mendidih, kemudian perlahankan api dan biar 5 minit sehingga air berbau halia kuat.', minit: 5 },
      { tajuk: 'Masukkan teh', teks: 'Tutup api. Masukkan serbuk teh, biar 3 minit.', minit: 3 },
      { tajuk: 'Tapis & susu', teks: 'Tapis ke dalam jag. Masukkan susu pekat, kacau atau tarik beberapa kali sehingga berbuih.' }
    ],
    petua: ['Lebih pedas: tambah halia, atau tumbuk bersama 2 biji buah pelaga.'],
    versiAnak: 'Ada kafein. Untuk anak, rebus halia sedikit sahaja dengan susu (tanpa teh) dan sedikit madu — hanya untuk umur 1 tahun ke atas.',
    amaran: [KAFEIN_TEH]
  },
  {
    id: 'teh-c-special',
    nama: 'Teh C Peng Special (3 Lapis)',
    ringkasan: 'Teh tiga lapisan dari Sarawak — gula melaka di bawah, susu cair di tengah, teh di atas.',
    kategori: 'minuman',
    minuman: 'teh',
    kafein: true,
    negeri: 'Sarawak',
    masa: 15,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 2,
    tag: ['teh', 'sejuk', 'sarawak', 'lapis'],
    bahan: [
      {
        tajuk: 'Lapisan gula melaka',
        bahan: [
          { qty: 80, unit: 'g', nama: 'gula melaka', nota: 'hiris' },
          { qty: 0.25, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'helai', nama: 'daun pandan', nota: 'simpul' }
        ]
      },
      {
        tajuk: 'Lapisan susu & teh',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'susu cair', nota: 'sejuk', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk teh' },
          { qty: 1, unit: 'cawan', nama: 'air mendidih' },
          { qty: 2, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap gula melaka', teks: 'Rebus gula melaka, air dan daun pandan sehingga gula larut dan pekat sedikit. Tapis dan sejukkan.', minit: 5 },
      { tajuk: 'Teh pekat sejuk', teks: 'Bancuh teh dengan air mendidih, biar 5 minit, tapis. Sejukkan dalam peti sehingga sejuk betul.', minit: 5, petua: 'Teh mesti sejuk — teh panas akan bercampur dan lapisan hilang.' },
      { tajuk: 'Lapisan 1 & 2', teks: 'Tuang 2 sudu besar sirap gula melaka di dasar gelas. Penuhkan gelas dengan ais. Tuang susu cair perlahan-lahan di atas ais.' },
      { tajuk: 'Lapisan 3', teks: 'Tuang teh sejuk SANGAT perlahan di atas belakang sudu yang menyentuh dinding gelas. Hidang segera — tunjuk dulu lapisannya, kemudian kacau!' }
    ],
    petua: ['Rahsia lapisan: gula melaka paling berat, susu sederhana, teh paling ringan — tuang ikut susunan itu.'],
    versiAnak: 'Ada kafein & gula tinggi. Anak boleh tengok cara buat lapisan dengan "susu gula melaka" (tanpa teh) — eksperimen sains yang seronok untuk si 5 tahun.',
    amaran: [KAFEIN_TEH, SUAM_PANTANG]
  },
  {
    id: 'teh-susu-thai',
    nama: 'Teh Susu Thai (Cha Yen)',
    ringkasan: 'Teh Thai oren yang wangi, susu pekat dan susu cair atas ais — seperti di kedai tomyam.',
    kategori: 'minuman',
    minuman: 'teh',
    kafein: true,
    masa: 12,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['teh', 'sejuk', 'thai', 'kedai tomyam'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'serbuk teh Thai', nota: 'cth. ChaTraMue', semakHalal: true },
          { qty: 1.5, unit: 'cawan', nama: 'air mendidih' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 4, unit: 'sudu besar', nama: 'susu cair', nota: 'untuk dituang di atas', semakHalal: true },
          { qty: 2, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh teh Thai', teks: 'Bancuh serbuk teh Thai dengan air mendidih, biar 5 minit (warna jadi oren gelap), kemudian tapis dengan kain atau penapis halus.', minit: 5 },
      { tajuk: 'Manis', teks: 'Kacau susu pekat dan gula ke dalam teh panas sehingga larut. Sejukkan sedikit.' },
      { tajuk: 'Hidang', teks: 'Tuang ke dalam gelas penuh ais. Siramkan susu cair di atas — biar ia turun perlahan membentuk awan putih.' }
    ],
    petua: ['Teh hijau Thai (cha khiao): guna serbuk teh hijau Thai dengan cara yang sama.', 'Pilih serbuk teh Thai yang ada logo halal JAKIM — sesetengah jenama import tidak disahkan.'],
    versiAnak: 'Ada kafein dan pewarna. Tidak sesuai untuk anak kecil.',
    amaran: [KAFEIN_TEH]
  },
  {
    id: 'teh-hijau-madu-limau',
    nama: 'Teh Hijau Ais Madu Limau',
    ringkasan: 'Teh hijau ringan, manis madu dan segar limau — kurang kafein, kurang gula.',
    kategori: 'minuman',
    minuman: 'teh',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['teh', 'sejuk', 'kurang manis', 'madu'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'uncang', nama: 'teh hijau' },
          { qty: 2, unit: 'cawan', nama: 'air panas', nota: 'bukan mendidih — ±80°C' },
          { qty: 2, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 4, unit: 'helai', nama: 'daun pudina', nota: 'pilihan' },
          { qty: 1.5, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam teh', teks: 'Biarkan air mendidih sejuk 2 minit dahulu. Rendam uncang teh hijau 3 minit sahaja, kemudian buang uncang.', minit: 3, petua: 'Air terlalu panas atau rendam terlalu lama = teh hijau pahit.' },
      { tajuk: 'Madu', teks: 'Masukkan madu ketika teh masih suam (bukan mendidih), kacau. Masukkan perahan limau.' },
      { tajuk: 'Hidang', teks: 'Tuang atas ais, hiaskan dengan daun pudina dan sehiris limau.' }
    ],
    versiAnak: 'Teh hijau tetap ada kafein — tidak sesuai untuk anak kecil. Madu dilarang sama sekali untuk bayi bawah 1 tahun.',
    amaran: [KAFEIN_TEH]
  },

  // ======================= JUS BUAH =======================
  {
    id: 'jus-tembikai',
    nama: 'Jus Tembikai',
    ringkasan: 'Paling mudah dan paling segar — tembikai, sedikit limau, blend. Hampir tak perlu gula.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 7,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['jus', 'buah', 'sejuk', 'tanpa gula'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'tembikai', nota: '¼ biji sederhana, buang kulit & biji' },
          { qty: 0.5, unit: 'biji', nama: 'limau nipis', nota: 'perah, pilihan' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Potong', teks: 'Buang kulit dan buang biji hitam sebanyak mungkin. Potong isi kiub.' },
      { tajuk: 'Blend', teks: 'Blend isi tembikai tanpa air (tembikai sudah 90% air) selama 30 saat. Masukkan perahan limau.' },
      { tajuk: 'Hidang', teks: 'Tapis jika suka licin, atau biar berhampas untuk lebih serat. Tuang atas ais dan minum segera.' }
    ],
    petua: ['Tembikai susu: blend bersama ½ cawan susu sejuk.', 'Bekukan kiub tembikai — blend terus jadi "slushie" tanpa ais.'],
    versiAnak: JUS_ANAK,
    simpan: { peti: 1, beku: 0, nota: 'Jus segar paling baik diminum dalam 30 minit. Dalam peti sejuk tahan 1 hari — kacau sebelum minum.' }
  },
  {
    id: 'jus-oren-segar',
    nama: 'Jus Oren Perah Segar',
    ringkasan: 'Oren diperah sendiri — tiada gula tambahan, penuh vitamin C.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['jus', 'buah', 'tanpa gula', 'sarapan'],
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'oren', nota: 'oren Sunkist atau limau manis' },
          { qty: 0.5, unit: 'cawan', nama: 'ais batu', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gelek oren', teks: 'Gelek oren di atas meja sambil tekan dengan tapak tangan — lebih banyak jus keluar.' },
      { tajuk: 'Perah', teks: 'Belah dua dan perah dengan pemerah limau (atau tangan). Buang biji.' },
      { tajuk: 'Hidang', teks: 'Minum segera — vitamin C berkurang bila dibiarkan lama.' }
    ],
    petua: ['Tiada pemerah? Kupas, buang biji, blend 15 saat dengan ¼ cawan air, kemudian tapis.'],
    versiAnak: JUS_ANAK,
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'jus-epal-hijau',
    nama: 'Jus Epal Hijau & Timun',
    ringkasan: 'Masam manis, hijau segar — epal hijau, timun dan sedikit pudina.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['jus', 'buah', 'sayur', 'sejuk'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'epal hijau', nota: 'buang empulur, potong' },
          { qty: 0.5, unit: 'biji', nama: 'timun', nota: 'potong' },
          { qty: 5, unit: 'helai', nama: 'daun pudina' },
          { qty: 1, unit: 'cawan', nama: 'air sejuk' },
          { qty: 1, unit: 'sudu besar', nama: 'madu', nota: 'pilihan' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Blend', teks: 'Blend epal, timun, pudina dan air sejuk sehingga halus, 45 saat.' },
      { tajuk: 'Tapis', teks: 'Tapis dengan penapis halus, tekan hampas dengan sudu. Rasa — tambah madu jika terlalu masam.' },
      { tajuk: 'Hidang', teks: 'Tuang atas ais. Perah sedikit limau supaya warna kekal hijau.' }
    ],
    versiAnak: JUS_ANAK + ' Madu hanya untuk umur 1 tahun ke atas.',
    simpan: { peti: 1, beku: 0, nota: 'Jus epal cepat jadi perang — perah limau untuk lambatkan.' }
  },
  {
    id: 'jus-mangga',
    nama: 'Jus Mangga',
    ringkasan: 'Pekat, manis dan wangi — mangga masak ranum diblend dengan sedikit susu atau air.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['jus', 'buah', 'sejuk'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'mangga masak', nota: 'chokanan / harum manis' },
          { qty: 1, unit: 'cawan', nama: 'air sejuk', nota: 'atau susu segar' },
          { qty: 1, unit: 'sudu besar', nama: 'gula', nota: 'jika mangga kurang manis' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Ambil isi', teks: 'Kupas mangga dan hiris isi dari bijinya.' },
      { tajuk: 'Blend', teks: 'Blend isi mangga dengan air sejuk dan ais sehingga licin dan pekat.' },
      { tajuk: 'Hidang', teks: 'Rasa dahulu sebelum tambah gula — mangga masak biasanya sudah cukup manis.' }
    ],
    petua: ['Mangga beku (potong & bekukan masa musim mangga) = jus pekat sepanjang tahun.'],
    versiAnak: JUS_ANAK + ' Untuk bayi 6 bulan+, mangga lenyek (bukan jus) ialah makanan pertama yang bagus.',
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'jus-jambu-batu',
    nama: 'Jus Jambu Batu',
    ringkasan: 'Jus merah jambu pekat yang tinggi vitamin C — jambu batu merah, sedikit gula & asam boi.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 12,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['jus', 'buah', 'sejuk', 'vitamin C'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'jambu batu', nota: 'isi merah, masak' },
          { qty: 2, unit: 'cawan', nama: 'air sejuk' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'biji', nama: 'asam boi', nota: 'pilihan, seperti di gerai' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Potong', teks: 'Basuh jambu, buang hujung. Potong empat (tak perlu kupas).' },
      { tajuk: 'Blend & tapis', teks: 'Blend dengan air dan gula sehingga halus, kemudian tapis untuk buang biji keras.', petua: 'Biji jambu sangat keras — mesti tapis, terutama untuk anak.' },
      { tajuk: 'Hidang', teks: 'Tuang atas ais. Masukkan sebiji asam boi dalam gelas untuk rasa masin-manis ala gerai.' }
    ],
    versiAnak: JUS_ANAK + ' Jangan beri asam boi kepada anak (sangat masin & risiko tercekik biji).',
    amaran: ['Asam boi sangat tinggi garam — satu biji cukup untuk satu gelas dewasa.'],
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'jus-lobak-susu',
    nama: 'Jus Lobak Merah Susu',
    ringkasan: 'Kegemaran gerai jus — lobak merah, susu pekat & susu segar. Oren pekat dan berkrim.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['jus', 'sayur', 'susu', 'sejuk'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'batang', nama: 'lobak merah', nota: 'kupas, potong' },
          { qty: 1, unit: 'cawan', nama: 'air sejuk' },
          { qty: 1, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 2, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Blend lobak', teks: 'Blend lobak merah dengan air sejuk sehingga sangat halus, 1 minit.' },
      { tajuk: 'Tapis', teks: 'Tapis dengan kain atau penapis halus, perah hampas sehingga kering.' },
      { tajuk: 'Campur susu', teks: 'Kacau jus lobak dengan susu segar dan susu pekat. Tuang atas ais.' }
    ],
    petua: ['Hampas lobak jangan buang — masukkan dalam adunan kek, cekodok atau sup.'],
    versiAnak: 'Jus lobak tanpa susu pekat (guna susu segar sahaja) sesuai untuk si 2 & 5 tahun, ½ cawan sehari. Bawah 1 tahun: lobak kukus lenyek, bukan jus.',
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'jus-nanas-pudina',
    nama: 'Jus Nanas Pudina',
    ringkasan: 'Masam manis tropika dengan kesegaran daun pudina — sedap selepas makan berat.',
    kategori: 'minuman',
    minuman: 'jus',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['jus', 'buah', 'sejuk'],
    bahan: [
      {
        bahan: [
          { qty: 0.5, unit: 'biji', nama: 'nanas', nota: 'Josapine / MD2, buang kulit & mata' },
          { qty: 8, unit: 'helai', nama: 'daun pudina' },
          { qty: 1.5, unit: 'cawan', nama: 'air sejuk' },
          { qty: 1, unit: 'sudu besar', nama: 'gula', nota: 'pilihan' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan nanas', teks: 'Buang kulit dan "mata" nanas. Potong isi, buang empulur keras di tengah.' },
      { tajuk: 'Blend', teks: 'Blend nanas, daun pudina dan air sejuk sehingga halus.' },
      { tajuk: 'Tapis & hidang', teks: 'Tapis jika suka licin. Rasa, tambah gula jika perlu. Tuang atas ais.' }
    ],
    versiAnak: JUS_ANAK + ' Nanas masam boleh menyebabkan ruam di mulut budak kecil — cuba sedikit dahulu.',
    simpan: { peti: 1, beku: 0 }
  },

  // ======================= SMOOTHIE & MILKSHAKE =======================
  {
    id: 'smoothie-pisang-oat',
    nama: 'Smoothie Pisang Oat',
    ringkasan: 'Sarapan dalam gelas — pisang, oat, susu & sedikit madu. Kenyang sampai tengah hari.',
    kategori: 'minuman',
    minuman: 'smoothie',
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['smoothie', 'sarapan', 'anak', 'menyusu'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'pisang masak', nota: 'lebih sedap jika dibekukan' },
          { qty: 4, unit: 'sudu besar', nama: 'oat segera' },
          { qty: 1.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega kacang', nota: 'pilihan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'madu', nota: 'pilihan' },
          { qty: 1, unit: 'secubit', nama: 'serbuk kayu manis' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam oat', teks: 'Rendam oat dalam susu 2 minit supaya lembut dan smoothie lebih licin.', minit: 2 },
      { tajuk: 'Blend', teks: 'Masukkan semua bahan dalam blender. Blend 45 saat sehingga licin dan pekat.' },
      { tajuk: 'Hidang', teks: 'Terlalu pekat? Tambah sedikit susu. Taburkan sedikit oat di atas.' }
    ],
    petua: ['Pisang lebih masak (bertompok hitam) = lebih manis, tak perlu madu.', 'Ibu menyusu: oat, pisang & susu — sarapan cepat yang mengenyangkan semasa berjaga malam.'],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun (tanpa madu untuk bawah 1 tahun). Hidang dalam cawan berstraw — bahagian anak ½ cawan. Jika anak alah kacang, tinggalkan mentega kacang.',
    simpan: { peti: 1, beku: 4, nota: 'Tuang ke acuan aiskrim batang — "aiskrim pisang" sihat untuk anak.' }
  },
  {
    id: 'lassi-mangga',
    nama: 'Lassi Mangga',
    ringkasan: 'Minuman yogurt mangga dari India — pekat, berkrim, sedap dengan nasi briyani.',
    kategori: 'minuman',
    minuman: 'smoothie',
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['smoothie', 'yogurt', 'india', 'mamak'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'mangga masak', nota: 'isi sahaja' },
          { qty: 1, unit: 'cawan', nama: 'yogurt asli', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 1, unit: 'sudu besar', nama: 'gula', nota: 'ikut rasa' },
          { qty: 1, unit: 'secubit', nama: 'serbuk buah pelaga', nota: 'pilihan' },
          { qty: 0.5, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Blend', teks: 'Blend mangga, yogurt, susu, gula dan ais sehingga licin dan berbuih.' },
      { tajuk: 'Hidang', teks: 'Tuang ke dalam gelas, taburkan secubit serbuk pelaga di atas.' }
    ],
    petua: ['Lassi masin: yogurt + air + garam + jintan panggang (tanpa mangga) — padan dengan makanan pedas.'],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun (kurangkan gula). Yogurt asli boleh diberi kepada bayi 6 bulan+ sebagai makanan (bukan minuman).',
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'jus-avokado-coklat',
    nama: 'Jus Avokado Coklat',
    ringkasan: 'Gaya Indonesia (es alpukat) — avokado berkrim, susu pekat dan lingkaran sirap coklat di gelas.',
    kategori: 'minuman',
    minuman: 'smoothie',
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['smoothie', 'avokado', 'indonesia'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'avokado masak', nota: 'besar' },
          { qty: 1, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 2, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'ais batu' },
          { qty: 2, unit: 'sudu besar', nama: 'sirap coklat', nota: 'untuk hiasan gelas', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Hias gelas', teks: 'Senget gelas dan alirkan sirap coklat di dinding dalam gelas sambil pusing — jadi corak berlingkar.' },
      { tajuk: 'Blend', teks: 'Blend isi avokado, susu segar, susu pekat dan ais sehingga pekat dan licin.' },
      { tajuk: 'Hidang', teks: 'Tuang perlahan ke dalam gelas berhias. Siram sedikit lagi sirap coklat atau susu pekat di atas.' }
    ],
    petua: ['Avokado masak: kulit gelap, tekan sedikit terasa lembut. Avokado keras = jus pahit.'],
    versiAnak: 'Avokado bagus untuk anak (lemak baik). Untuk si 2 tahun: avokado + susu segar sahaja, tanpa susu pekat & sirap coklat.',
    simpan: { peti: 0, beku: 0, nota: 'Minum segera — avokado jadi perang dalam masa sejam.' }
  },
  {
    id: 'milkshake-strawberi',
    nama: 'Milkshake Strawberi',
    ringkasan: 'Strawberi segar Cameron, susu sejuk & ais krim vanila — merah jambu dan berbuih.',
    kategori: 'minuman',
    minuman: 'smoothie',
    masa: 7,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['milkshake', 'strawberi', 'anak'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'strawberi', nota: 'buang daun, belah dua' },
          { qty: 1.5, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 1, unit: 'cawan', nama: 'ais krim vanila', nota: 'pilih logo halal JAKIM', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula', nota: 'jika strawberi masam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Blend strawberi', teks: 'Blend strawberi dengan susu sehingga licin.' },
      { tajuk: 'Masukkan ais krim', teks: 'Masukkan ais krim dan blend 10 saat sahaja — terlalu lama, milkshake jadi cair.' },
      { tajuk: 'Hidang', teks: 'Tuang ke dalam gelas sejuk, hiaskan dengan sebiji strawberi.' }
    ],
    petua: ['Tanpa ais krim: guna 1 biji pisang beku — sama pekat, kurang gula.'],
    versiAnak: 'Si 2 & 5 tahun suka — versi tanpa ais krim (strawberi + susu + pisang beku) lebih sesuai untuk minuman harian.',
    amaran: ['Sesetengah ais krim mengandungi gelatin — mesti pilih yang ada logo halal JAKIM.', 'Strawberi termasuk buah yang kadang-kadang menyebabkan ruam pada budak kecil — cuba sedikit dahulu.']
  },
  {
    id: 'smoothie-betik-pisang',
    nama: 'Smoothie Betik Pisang',
    ringkasan: 'Betik dan pisang yang lembut untuk perut — oren cantik, sedap dan murah.',
    kategori: 'minuman',
    minuman: 'smoothie',
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['smoothie', 'buah', 'anak', 'sarapan'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'betik masak', nota: 'potong kiub, buang biji' },
          { qty: 1, unit: 'biji', nama: 'pisang' },
          { qty: 0.5, unit: 'cawan', nama: 'yogurt asli', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 0.5, unit: 'biji', nama: 'limau nipis', nota: 'perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Blend', teks: 'Blend semua bahan sehingga licin. Limau menghilangkan bau betik yang kuat.' },
      { tajuk: 'Hidang', teks: 'Minum segera, atau sejukkan 10 minit dalam peti.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun. Betik membantu jika anak sembelit. Bayi 6 bulan+: betik lenyek, bukan smoothie.',
    simpan: { peti: 1, beku: 4, nota: 'Boleh dibekukan dalam acuan aiskrim batang.' }
  },

  // ======================= AIR TRADISIONAL & BAZAR =======================
  {
    id: 'air-limau-asam-boi',
    nama: 'Air Limau Asam Boi',
    ringkasan: 'Limau kasturi ais dengan asam boi — masam, manis, masin. Air paling laris di gerai.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['limau', 'sejuk', 'bazar'],
    bahan: [
      {
        bahan: [
          { qty: 10, unit: 'biji', nama: 'limau kasturi', nota: 'atau 3 biji limau nipis' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'cawan', nama: 'air sejuk' },
          { qty: 2, unit: 'biji', nama: 'asam boi' },
          { qty: 2, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap gula', teks: 'Larutkan gula dalam 3 sudu besar air panas (gula pasir tak larut dalam air sejuk).' },
      { tajuk: 'Perah limau', teks: 'Belah limau kasturi dan perah ke dalam jag melalui penapis (biji limau pahit).' },
      { tajuk: 'Campur', teks: 'Masukkan sirap gula dan air sejuk. Rasa — tambah gula atau limau ikut suka.' },
      { tajuk: 'Hidang', teks: 'Masukkan sebiji asam boi dalam setiap gelas, penuhkan dengan ais dan air limau. Tekan asam boi dengan sudu supaya rasanya keluar.' }
    ],
    petua: ['Air limau panas dengan madu (tanpa asam boi) bagus bila tekak gatal.'],
    versiAnak: 'Tanpa asam boi: air limau kurang manis sesuai untuk si 2 & 5 tahun. Asam boi terlalu masin dan bijinya boleh menyebabkan tercekik.',
    amaran: ['Asam boi tinggi garam — had sebiji segelas. Tidak sesuai untuk kanak-kanak.']
  },
  {
    id: 'air-barli-limau',
    nama: 'Air Barli Limau',
    ringkasan: 'Air barli rebus dengan daun pandan dan perahan limau — "air penyejuk badan" orang tua-tua.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['barli', 'penyejuk badan', 'buat banyak'],
    bahan: [
      {
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'barli', nota: 'basuh & rendam 30 minit' },
          { qty: 2, unit: 'liter', nama: 'air' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 0.5, unit: 'cawan', nama: 'gula batu', nota: 'atau gula pasir, ikut rasa' },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'perah ketika hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus', teks: 'Masukkan barli, air dan daun pandan dalam periuk. Didihkan, kemudian perlahankan api dan reneh 45 minit sehingga barli kembang dan air jadi keruh.', minit: 45, petua: 'Lebih lama direneh = air lebih pekat dan berkrim.' },
      { tajuk: 'Manis', teks: 'Masukkan gula batu, kacau sehingga larut. Buang daun pandan.' },
      { tajuk: 'Hidang', teks: 'Hidang panas atau sejuk. Perah limau ke dalam gelas ketika hidang (bukan ke dalam periuk — limau jadi pahit bila disimpan).' }
    ],
    petua: ['Barli yang sudah direbus boleh dimakan bersama — atau masukkan dalam bubur.', 'Air barli tanpa limau sesuai untuk ibu berpantang (hidang suam).'],
    versiAnak: 'Air barli suam tanpa limau & kurang gula sesuai untuk si 2 & 5 tahun. Tapis barli untuk si 2 tahun.',
    simpan: { peti: 3, beku: 0, nota: 'Simpan dalam botol kaca dalam peti sejuk, 3 hari.' }
  },
  {
    id: 'air-soya-pandan',
    nama: 'Air Soya Pandan',
    ringkasan: 'Susu soya buatan sendiri — kacang soya kisar, perah, rebus dengan pandan. Jauh lebih wangi dari kotak.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['soya', 'buat banyak', 'protein'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kacang soya', nota: 'rendam semalaman (8 jam)' },
          { qty: 1.5, unit: 'liter', nama: 'air', nota: 'untuk kisar' },
          { qty: 4, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 0.5, unit: 'cawan', nama: 'gula', nota: 'ikut rasa' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam & kupas', teks: 'Rendam kacang soya semalaman sehingga kembang dua kali ganda. Gosok-gosok untuk tanggalkan kulit, buang kulit yang terapung.', petua: 'Tak perlu kupas semua — tetapi kurang kulit, kurang bau langu.' },
      { tajuk: 'Kisar', teks: 'Kisar kacang soya bersama air sedikit demi sedikit sehingga sangat halus (2–3 kali kisar).' },
      { tajuk: 'Perah', teks: 'Tapis dengan kain kasa/kain muslin ke dalam periuk, perah sekuat mungkin. Hampas (okara) diketepikan.' },
      {
        tajuk: 'Rebus',
        teks: 'Masukkan daun pandan. Didihkan dengan api sederhana sambil kacau selalu — soya mudah melimpah & hangus di dasar. Selepas mendidih, reneh 10 minit lagi.',
        minit: 15,
        petua: 'Susu soya MESTI dimasak sepenuhnya — soya mentah boleh sakit perut.'
      },
      { tajuk: 'Manis', teks: 'Masukkan gula, kacau. Hidang panas, atau sejukkan untuk air soya ais.' }
    ],
    petua: ['Okara (hampas soya) boleh dicampur dalam cekodok, nuget atau adunan roti.', 'Air soya + cincau = "soya cincau" (lihat resepi Cincau Susu Soya).'],
    versiAnak: 'Air soya kurang gula sesuai untuk si 2 & 5 tahun. Untuk bawah 1 tahun, susu soya buatan sendiri TIDAK boleh menggantikan susu ibu/formula.',
    amaran: ['Kacang soya ialah alahan biasa — perkenalkan sedikit kepada anak dan perhatikan ruam.'],
    simpan: { peti: 3, beku: 0, nota: 'Sejukkan cepat dan simpan dalam botol tertutup, 3 hari. Bau masam = buang.' }
  },
  {
    id: 'air-jagung',
    nama: 'Air Jagung',
    ringkasan: 'Jagung manis kisar dengan susu — pekat, manis semula jadi, kegemaran bazar Ramadan.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['jagung', 'bazar', 'anak'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'batang', nama: 'jagung manis', nota: 'ambil biji (±2 cawan)' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'cawan', nama: 'susu segar', nota: 'atau susu cair' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus jagung', teks: 'Rebus biji jagung dengan air dan daun pandan selama 15 minit sehingga lembut.', minit: 15 },
      { tajuk: 'Kisar', teks: 'Buang daun pandan. Kisar jagung bersama air rebusan sehingga halus (biar sejuk sedikit dahulu).' },
      { tajuk: 'Tapis', teks: 'Tapis untuk buang kulit jagung, tekan hampas dengan sudu.' },
      { tajuk: 'Masak semula', teks: 'Panaskan semula dengan gula, garam dan susu sehingga hampir mendidih. Hidang panas, atau sejukkan dengan ais.', minit: 3 }
    ],
    versiAnak: 'Sangat sesuai untuk si 2 & 5 tahun — kurangkan gula. Mesti ditapis halus supaya kulit jagung tidak tersekat.',
    simpan: { peti: 2, beku: 0 }
  },
  {
    id: 'cincau-susu-soya',
    nama: 'Cincau Susu Soya',
    ringkasan: 'Kiub cincau hitam dalam air soya sejuk — "soya cincau" gerai Cina yang menyegarkan.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['cincau', 'soya', 'sejuk', 'bazar'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ketul', nama: 'cincau', nota: 'ketul 500 g atau 1 tin, potong kiub', semakHalal: true },
          { qty: 4, unit: 'cawan', nama: 'susu soya', nota: 'buatan sendiri atau kotak', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula', nota: 'jika soya tanpa gula' },
          { qty: 2, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Potong cincau', teks: 'Keluarkan cincau dari bekas, potong kiub kecil atau parut panjang dengan pisau beralur.' },
      { tajuk: 'Satukan', teks: 'Masukkan cincau dalam gelas, tambah ais dan tuang susu soya sejuk di atasnya.' }
    ],
    petua: ['Bandung cincau: ganti susu soya dengan air sirap bandung.', 'Cincau ialah jeli daun cincau (tumbuhan) — semula jadi tanpa gelatin, tetapi pilih jenama halal.'],
    versiAnak: 'Sesuai untuk si 5 tahun. Untuk si 2 tahun, potong cincau sangat kecil (jeli licin boleh tersekat di tekak).',
    amaran: ['Jeli (cincau, agar-agar) dalam minuman: potong kecil untuk kanak-kanak — risiko tercekik.']
  },
  {
    id: 'air-kelapa-selasih',
    nama: 'Air Kelapa Muda Selasih',
    ringkasan: 'Air & isi kelapa muda, biji selasih dan sedikit limau — penghilang dahaga semula jadi.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['kelapa', 'sejuk', 'tanpa gula'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'kelapa muda', nota: 'ambil air & kikis isinya' },
          { qty: 1, unit: 'sudu teh', nama: 'biji selasih', nota: 'rendam dalam ¼ cawan air' },
          { qty: 0.5, unit: 'biji', nama: 'limau nipis', nota: 'perah, pilihan' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam selasih', teks: 'Rendam biji selasih dalam air 10 minit sehingga kembang dan berlendir putih.', minit: 10 },
      { tajuk: 'Kelapa', teks: 'Tebuk kelapa, tuang airnya ke dalam jag. Belah kelapa dan kikis isi lembut dengan sudu, hiris panjang.' },
      { tajuk: 'Satukan', teks: 'Campur air kelapa, isi kelapa, biji selasih dan perahan limau. Hidang dengan ais.' }
    ],
    petua: ['Air kelapa muda paling manis jika kelapa disejukkan dalam peti dahulu.', 'Tambah sesudu sirap bandung untuk "air kelapa bandung".'],
    versiAnak: 'Air kelapa tanpa gula sesuai untuk si 2 & 5 tahun. Isi kelapa dihiris halus; biji selasih mesti direndam sepenuhnya (biji kering boleh tersekat).',
    amaran: ['Biji selasih mesti dikembangkan dalam air dahulu — jangan beri biji kering kepada kanak-kanak.'],
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'sirap-selasih-ais',
    nama: 'Air Sirap Selasih',
    ringkasan: 'Air sirap merah ros dengan biji selasih dan limau — air kenduri dan rumah terbuka.',
    kategori: 'minuman',
    minuman: 'tradisional',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['sirap', 'kenduri', 'raya', 'buat banyak'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'sirap ros', nota: 'botol, cth. Sirap Ros', semakHalal: true },
          { qty: 2, unit: 'liter', nama: 'air sejuk' },
          { qty: 2, unit: 'sudu besar', nama: 'biji selasih', nota: 'rendam dalam 1 cawan air' },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'hiris nipis' },
          { qty: 4, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam selasih', teks: 'Rendam biji selasih 10 minit sehingga kembang.', minit: 10 },
      { tajuk: 'Bancuh', teks: 'Bancuh sirap dengan air sejuk dalam bekas besar. Rasa — nisbah biasa 1 sirap : 8 air.' },
      { tajuk: 'Hidang', teks: 'Masukkan biji selasih, hirisan limau dan ais. Kacau sebelum menceduk supaya selasih tidak tenggelam.' }
    ],
    petua: ['Untuk 30 orang tetamu: 1 botol sirap 2 L + ±15 L air.', 'Kurang manis untuk anak: bancuh 1 sirap : 12 air.'],
    versiAnak: 'Sirap ialah gula hampir semata-mata — untuk anak, bancuh sangat cair dan hadkan segelas kecil pada hari istimewa sahaja.',
    amaran: ['Biji selasih mesti dikembangkan dalam air dahulu sebelum diberi kepada kanak-kanak.']
  },

  // ======================= SUSU & MINUMAN PANAS =======================
  {
    id: 'milo-ais-dinosaur',
    nama: 'Milo Ais & Milo Dinosaur',
    ringkasan: 'Milo ais pekat ala mamak — dan versi "dinosaur" dengan timbunan serbuk Milo di atas.',
    kategori: 'minuman',
    minuman: 'susu-panas',
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['milo', 'mamak', 'sejuk', 'anak'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'serbuk Milo', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air panas' },
          { qty: 2, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'susu segar', nota: 'sejuk' },
          { qty: 2, unit: 'cawan', nama: 'ais batu' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk Milo', nota: 'untuk Dinosaur — ditabur di atas', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Larutkan Milo', teks: 'Larutkan 4 sudu besar Milo dan susu pekat dalam air panas sehingga licin tanpa ketulan.', petua: 'Milo tak larut dalam air sejuk — mesti air panas dahulu.' },
      { tajuk: 'Sejukkan', teks: 'Masukkan susu segar sejuk dan kacau.' },
      { tajuk: 'Hidang', teks: 'Tuang ke dalam gelas penuh ais. Milo Dinosaur: timbunkan 1 sudu besar serbuk Milo kering di atas setiap gelas. Makan dengan sudu!' }
    ],
    petua: ['Milo panas: 2 sudu besar Milo + 1 cawan susu panas, tanpa susu pekat.'],
    versiAnak: 'Milo ada sedikit kafein dari koko dan agak tinggi gula. Si 2 & 5 tahun: 1 sudu besar Milo dalam susu, tanpa susu pekat, bukan setiap hari. Milo Dinosaur untuk dewasa sahaja (gula sangat tinggi).',
    amaran: ['Milo Dinosaur: satu gelas boleh mengandungi lebih 40 g gula — had sekali-sekala.']
  },
  {
    id: 'coklat-panas',
    nama: 'Coklat Panas',
    ringkasan: 'Koko sebenar, susu dan sedikit gula — pekat, berkrim, sesuai malam hujan.',
    kategori: 'minuman',
    minuman: 'susu-panas',
    masa: 8,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['coklat', 'panas', 'anak'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'serbuk koko', nota: 'tanpa gula' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'air panas' },
          { qty: 2, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { qty: 1, unit: 'secubit', nama: 'serbuk kayu manis', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pes koko', teks: 'Dalam periuk kecil, kacau koko, gula, garam dan air panas menjadi pes licin.', petua: 'Pes dahulu = tiada ketulan koko.' },
      { tajuk: 'Panaskan susu', teks: 'Masukkan susu sedikit demi sedikit sambil kacau. Panaskan dengan api perlahan sehingga berasap — jangan sampai mendidih.', minit: 4 },
      { tajuk: 'Hidang', teks: 'Pukul dengan whisk supaya berbuih. Tuang ke dalam cawan, tabur kayu manis.' }
    ],
    petua: ['Lebih pekat: masukkan 2 ketul coklat masakan (halal) bersama susu.', 'Marshmallow kebanyakannya mengandungi gelatin — hanya guna jenama berlogo halal.'],
    versiAnak: 'Untuk si 2 & 5 tahun: separuh gula, hidang suam (bukan panas). Koko ada sedikit kafein — elak sebelum tidur untuk si 2 tahun.',
    amaran: ['Hidang suam untuk kanak-kanak — susu panas mudah melecur mulut.']
  },
  {
    id: 'susu-kunyit-madu',
    nama: 'Susu Kunyit Madu',
    ringkasan: 'Susu panas dengan kunyit, halia, lada hitam & madu — "golden milk" yang menenangkan sebelum tidur.',
    kategori: 'minuman',
    minuman: 'susu-panas',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['susu', 'panas', 'kunyit', 'tidur'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'susu segar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit', nota: 'atau 1 inci kunyit hidup, parut' },
          { qty: 0.5, unit: 'inci', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'secubit', nama: 'lada hitam', nota: 'membantu badan serap kunyit' },
          { qty: 1, unit: 'secubit', nama: 'serbuk kayu manis' },
          { qty: 2, unit: 'sudu teh', nama: 'madu', nota: 'masukkan ketika suam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Reneh', teks: 'Panaskan susu dengan kunyit, halia, lada hitam dan kayu manis dengan api perlahan. Reneh 5 minit sambil kacau — jangan mendidih.', minit: 5 },
      { tajuk: 'Tapis', teks: 'Tapis ke dalam cawan (buang hampas halia).' },
      { tajuk: 'Madu', teks: 'Biar suam sedikit, kemudian masukkan madu dan kacau.' }
    ],
    petua: ['Kunyit mengotorkan — basuh periuk & sudu segera.'],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun (tanpa lada hitam, kurang kunyit). MADU DILARANG untuk bayi bawah 1 tahun — risiko botulisme.',
    amaran: ['Madu: jangan beri kepada bayi bawah 12 bulan.']
  }
];
