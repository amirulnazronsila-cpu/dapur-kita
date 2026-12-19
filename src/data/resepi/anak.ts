import type { Resepi } from '../types';

// Resepi budak 1 tahun ke atas — termasuk bekal sekolah untuk si 5 tahun.
export const ANAK: Resepi[] = [
  {
    id: 'mi-sup-ayam',
    nama: 'Mi Sup Ayam Anak',
    ringkasan: 'Mi lembut dalam sup ayam jernih dengan sayur. Menghangatkan, terutama bila anak kurang sihat.',
    kategori: 'bayi-anak',
    umur: '1 tahun+',
    umurMin: 12,
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['budak', 'sup', 'mi', 'ayam'],
    bahan: [
      {
        bahan: [
          { qty: 150, unit: 'g', nama: 'ayam (bahagian peha)', nota: 'dengan tulang, untuk stok' },
          { qty: 4, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'cm', nama: 'halia' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'potong dadu kecil' },
          { qty: 1, unit: 'genggam', nama: 'sawi atau bayam', nota: 'hiris' },
          { qty: 1, unit: 'keping', nama: 'mi telur atau bihun', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam', nota: 'untuk 1 tahun ke atas sahaja' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Buat stok', teks: 'Rebus ayam, bawang putih dan halia dalam air. Buang buih yang naik.', minit: 25 },
      { tajuk: 'Carik ayam', teks: 'Angkat ayam. Buang tulang dan kulit, kemudian carik isi kecil-kecil.' },
      { tajuk: 'Sayur', teks: 'Masukkan lobak merah ke dalam stok. Masak sampai lembut.', minit: 8 },
      { tajuk: 'Mi', teks: 'Masukkan mi dan sayur hijau. Masak sampai mi lembut — sedikit lebih lembut daripada biasa.', minit: 4 },
      { tajuk: 'Siapkan', teks: 'Masukkan ayam carik dan garam. Potong mi pendek dengan gunting untuk si kecil.' }
    ],
    versiAnak: 'Untuk dewasa, tambah sambal kicap cili padi dan bawang goreng dalam mangkuk sendiri.',
    amaran: ['Potong mi pendek (2–3 cm) untuk budak bawah 2 tahun.']
  },
  {
    id: 'sup-bebola-ayam',
    nama: 'Sup Bebola Ayam',
    ringkasan: 'Bebola ayam lembut buatan sendiri dalam sup sayur. Anak suka "bola-bola"!',
    kategori: 'bayi-anak',
    umur: '1 tahun+',
    umurMin: 12,
    masa: 45,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['budak', 'sup', 'ayam'],
    bahan: [
      {
        tajuk: 'Bebola ayam',
        bahan: [
          { qty: 250, unit: 'g', nama: 'ayam kisar' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu besar', nama: 'lobak merah', nota: 'parut halus' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'secubit', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 5, unit: 'cawan', nama: 'air atau stok ayam tanpa garam' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'kentang', nota: 'potong dadu' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'potong bulat' },
          { qty: 1, unit: 'genggam', nama: 'kobis', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Adunan bebola', teks: 'Gaul semua bahan bebola sehingga melekit. Sejukkan dalam peti 10 minit.', minit: 10 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak dan tumis bawang putih sampai wangi. Masukkan air dan biar mendidih.' },
      { tajuk: 'Sayur keras', teks: 'Masukkan kentang dan lobak merah.', minit: 10 },
      {
        tajuk: 'Bentuk bebola',
        teks: 'Basahkan tangan. Bentuk bebola sebesar guli besar dan masukkan terus ke dalam sup yang mendidih perlahan.',
        petua: 'Jangan kacau 2 minit pertama supaya bebola tak pecah.'
      },
      { tajuk: 'Masak', teks: 'Masak sampai bebola timbul dan masak di tengah. Masukkan kobis dan garam.', minit: 8 }
    ],
    versiAnak: 'Untuk si 1–2 tahun, potong bebola jadi 4 sebelum diberi.',
    amaran: ['Bebola bulat boleh menyebabkan tercekik — potong 4 untuk budak bawah 3 tahun.']
  },
  {
    id: 'muffin-pisang',
    nama: 'Muffin Pisang Kurang Manis',
    ringkasan: 'Muffin lembut guna pisang masak sebagai pemanis utama. Snek petang dan bekal yang sihat.',
    kategori: 'bayi-anak',
    umur: '1 tahun+',
    umurMin: 12,
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    tag: ['budak', 'snek', 'bekal', 'bakar'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'biji', nama: 'pisang sangat masak', nota: 'lenyek' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 0.33, unit: 'cawan', nama: 'minyak sayuran atau mentega cair', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula perang', nota: 'boleh kurang' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true, nota: 'pilih yang bebas alkohol' },
          { qty: 1.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kayu manis', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 180°C. Lapik bekas muffin dengan cawan kertas.' },
      { tajuk: 'Bahan basah', teks: 'Gaul pisang lenyek, telur, minyak, gula dan vanila sehingga sebati.' },
      {
        tajuk: 'Bahan kering',
        teks: 'Masukkan tepung, serbuk penaik, soda dan kayu manis. Kaup balik perlahan sehingga TIADA tepung kering kelihatan.',
        petua: 'Jangan gaul terlalu lama — muffin jadi keras.'
      },
      { tajuk: 'Bakar', teks: 'Isi 3/4 penuh setiap cawan. Bakar sampai lidi yang dicucuk keluar bersih.', minit: 20 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan atas rak. Simpan dalam bekas kedap udara 3 hari, atau bekukan 1 bulan.' }
    ],
    petua: ['Esen vanila biasa mengandungi alkohol. Pilih yang berlogo halal / "alcohol-free", atau tinggalkan terus.'],
    amaran: ['Mengandungi telur dan gandum (alahan biasa).']
  },
  {
    id: 'ayam-goreng-madu',
    nama: 'Ayam Goreng Madu',
    ringkasan: 'Ayam goreng garing bersalut sos madu manis berkilat. Tidak pedas — anak-anak minta tambah.',
    kategori: 'bayi-anak',
    umur: '2 tahun+',
    umurMin: 24,
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['budak', 'ayam', 'mesra-anak'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi peha ayam tanpa tulang', nota: 'potong kiub' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 4, unit: 'sudu besar', nama: 'tepung jagung' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos madu',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'bijan putih', nota: 'pilihan, untuk tabur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan garam dan lada. Kemudian salut dengan tepung jagung.', minit: 10 },
      { tajuk: 'Goreng', teks: 'Goreng ayam dalam minyak panas sederhana sampai keemasan dan garing. Toskan.', minit: 8 },
      { tajuk: 'Sos', teks: 'Dalam kuali bersih, tumis bawang putih dengan 1 sudu besar minyak. Masukkan madu, kicap, sos tomato dan air. Biar menggelegak sampai pekat sedikit.', minit: 2 },
      { tajuk: 'Salut', teks: 'Masukkan ayam goreng dan gaul cepat sampai bersalut. Tutup api dan tabur bijan.' }
    ],
    versiAnak: 'Untuk dewasa, tambah 1 sudu teh cili flakes atau sos cili dalam sos selepas asingkan bahagian anak.',
    amaran: ['MADU: jangan beri kepada bayi bawah 12 bulan.', 'Potong kecil untuk si 2 tahun. Bijan ialah alahan bagi sesetengah budak.']
  },
  {
    id: 'bihun-goreng-anak',
    nama: 'Bihun Goreng Anak (Tak Pedas)',
    ringkasan: 'Bihun goreng ringkas dengan ayam, telur dan sayur — tanpa cili. Sesuai untuk bekal.',
    kategori: 'bayi-anak',
    umur: '2 tahun+',
    umurMin: 24,
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['budak', 'bekal', 'mi'],
    bahan: [
      {
        bahan: [
          { qty: 150, unit: 'g', nama: 'bihun', nota: 'rendam air suam 10 minit, toskan' },
          { qty: 100, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'hiris halus memanjang' },
          { qty: 1, unit: 'genggam', nama: 'kobis atau sawi', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'taugeh', nota: 'pilihan' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam bihun', teks: 'Rendam bihun dalam air suam sampai lembut. Toskan dan gunting pendek sedikit.', minit: 10 },
      { tajuk: 'Tumis', teks: 'Tumis bawang putih sampai wangi. Masukkan ayam dan masak sampai berubah warna.', minit: 4 },
      { tajuk: 'Telur', teks: 'Tolak ke tepi. Pecahkan telur dan kacau orak-arik.' },
      { tajuk: 'Sayur', teks: 'Masukkan lobak merah dan kobis. Gaul 2 minit.', minit: 2 },
      {
        tajuk: 'Bihun',
        teks: 'Masukkan bihun, kedua-dua kicap dan air. Gaul dengan penyepit sampai rata dan air kering.',
        minit: 4,
        petua: 'Guna penyepit, bukan senduk — bihun tak hancur.'
      }
    ],
    versiAnak: 'Untuk dewasa, hidang dengan sambal atau cili padi kicap di tepi.',
    amaran: ['Gunting bihun pendek untuk si 2 tahun.']
  },
  {
    id: 'sandwich-telur',
    nama: 'Sandwic Telur Mayo',
    ringkasan: 'Sandwic telur lembut berkrim — bekal sekolah klasik yang siap dalam 15 minit.',
    kategori: 'bayi-anak',
    umur: '3 tahun+',
    umurMin: 36,
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['budak', 'bekal', 'telur', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'mayones', semakHalal: true },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { qty: 1, unit: 'secubit', nama: 'lada hitam', nota: 'pilihan' },
          { qty: 4, unit: 'keping', nama: 'roti', nota: 'putih atau gandum penuh' },
          { qty: 2, unit: 'helai', nama: 'daun salad', nota: 'pilihan' },
          { qty: 0.25, unit: 'biji', nama: 'timun', nota: 'hiris nipis, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus telur', teks: 'Masukkan telur ke dalam air mendidih. Rebus.', minit: 10 },
      { tajuk: 'Sejukkan', teks: 'Rendam telur dalam air sejuk supaya senang dikupas. Kupas.', minit: 3 },
      { tajuk: 'Lenyek', teks: 'Lenyek telur dengan garpu. Gaul dengan mayones, garam dan lada.' },
      { tajuk: 'Susun', teks: 'Sapu inti atas roti. Letak salad dan timun, tutup dengan roti lagi.' },
      { tajuk: 'Potong', teks: 'Buang kulit roti jika anak tak suka. Potong segi tiga atau guna pemotong bentuk.' }
    ],
    petua: ['Untuk bekal, simpan dalam bekas sejuk dengan ais pek — mayones tidak tahan panas lama.'],
    amaran: ['Mayones: pilih berlogo halal.', 'Mengandungi telur dan gandum.']
  }
];
