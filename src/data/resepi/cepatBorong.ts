import type { Resepi } from '../types';

// Cepat & Mudah (bahagian 2): air fryer, masak borong untuk peti beku, dan bekal tadika.
// Suhu dan masa air fryer berbeza ikut jenama — semak pada kali pertama.
// Keju, sosej ayam, mayonis, serbuk roti & tortilla: semak logo halal JAKIM ketika membeli.

export const CEPAT_BORONG: Resepi[] = [
  // ------------------------------------------------------------ AIR FRYER
  {
    id: 'ayam-goreng-berempah-af',
    nama: 'Ayam Goreng Berempah (Air Fryer)',
    ringkasan: 'Rasa ayam goreng kedai mamak, tanpa sekuali minyak memercik. Perap malam, masak 25 minit.',
    kategori: 'cepat',
    cara: ['air-fryer'],
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['ayam goreng', 'berempah', 'air fryer', 'kurang minyak'],
    simpan: { peti: 3, beku: 8, panaskan: 'Air fryer 180°C, 5–6 minit — rangup semula.', nota: 'Boleh bekukan ayam yang sudah diperap (belum masak) sampai 3 bulan.' },
    bahan: [
      {
        bahan: [
          { qty: 8, unit: 'ketul', nama: 'ayam', nota: 'peha & kepak, kelar dalam' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'cm', nama: 'halia' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'bahagian putih' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili', nota: 'kurangkan untuk anak' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk jintan manis & ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung beras', nota: 'untuk rangup' },
          { qty: 1, unit: 'tangkai', nama: 'daun kari', nota: 'pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak', nota: 'untuk sapu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar perapan', teks: 'Kisar bawang merah, bawang putih, halia dan serai dengan sedikit air. Campur dengan semua serbuk dan garam.' },
      { tajuk: 'Perap', teks: 'Lumur ayam sampai masuk ke dalam kelar. Perap sekurang-kurangnya 1 jam, paling baik semalaman dalam peti.', petua: 'Perap dalam beg zip — senang diurut, tiada mangkuk dibasuh.' },
      { tajuk: 'Salut', teks: 'Sebelum masak, gaul ayam dengan tepung beras dan daun kari. Sapu atau sembur sedikit minyak.' },
      { tajuk: 'Air fryer', teks: 'Panaskan air fryer 180°C, 3 minit. Susun ayam satu lapisan, jangan bertindih. Masak 12 minit.', minit: 12 },
      { tajuk: 'Terbalikkan', teks: 'Terbalikkan ayam, sapu sedikit minyak lagi. Naikkan ke 200°C, masak 10–12 minit sampai garing.', minit: 12 },
      { tajuk: 'Semak masak', teks: 'Cucuk bahagian paling tebal — air mesti jernih. Ketul besar mungkin perlu 3–5 minit lagi.' }
    ],
    petua: ['Bakul kecil? Masak dua kali. Bertindih = tidak rangup.', 'Lapik kertas minyak berlubang supaya bakul senang dibasuh.'],
    versiAnak: 'Asingkan 2–3 ketul sebelum masuk serbuk cili. Buang kulit dan tulang, carik untuk si 2 tahun.'
  },
  {
    id: 'kepak-ayam-madu',
    nama: 'Kepak Ayam Madu (Air Fryer)',
    ringkasan: 'Kepak berkilat manis-masin. Budak-budak makan dengan tangan, ibu bapa basuh satu bakul sahaja.',
    kategori: 'cepat',
    cara: ['air-fryer', 'bekal'],
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['kepak ayam', 'madu', 'air fryer', 'bekal', 'anak'],
    simpan: { peti: 3, beku: 8, panaskan: 'Air fryer 180°C, 5 minit.' },
    bahan: [
      {
        tajuk: 'Kepak',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'kepak ayam', nota: 'potong sendi' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' }
        ]
      },
      {
        tajuk: 'Sos madu',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'madu' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 1, unit: 'sudu teh', nama: 'jus limau nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'bijan', nota: 'taburan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul kepak dengan kicap masin, serbuk bawang putih dan lada hitam. Biar 15 minit. Gaul dengan tepung jagung sebelum masak.' },
      { tajuk: 'Air fryer', teks: 'Susun kepak satu lapisan. Masak 180°C, 10 minit. Terbalikkan, masak 8 minit lagi.', minit: 18 },
      { tajuk: 'Sos', teks: 'Sementara itu, campur semua bahan sos madu dalam mangkuk besar.' },
      { tajuk: 'Salut & garingkan', teks: 'Gaul kepak panas dengan sos. Masukkan semula, 200°C 3–4 minit sampai sos melekat berkilat.', minit: 4, petua: 'Jangan lama — madu cepat hangus.' },
      { tajuk: 'Hidang', teks: 'Tabur bijan. Sedap dengan nasi atau kentang wedges.' }
    ],
    petua: ['Madu tidak boleh diberi kepada bayi bawah 1 tahun — risiko botulisme bayi.'],
    versiAnak: 'Sesuai terus untuk si 2 dan 5 tahun (tak pedas). Ajar makan perlahan — tulang kepak kecil. Si baby tidak boleh madu sebelum 1 tahun.'
  },
  {
    id: 'kentang-wedges-af',
    nama: 'Kentang Wedges (Air Fryer)',
    ringkasan: 'Kentang potong baji, kulit rangup, dalam lembut. Sampingan untuk ayam, jejari ikan atau burger.',
    kategori: 'cepat',
    cara: ['air-fryer', '20-minit'],
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['kentang', 'wedges', 'air fryer', 'sampingan', 'snek'],
    simpan: { peti: 2, beku: 0, panaskan: 'Air fryer 200°C, 4 minit.', nota: 'Paling sedap dimakan terus.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'kentang sederhana', nota: 'gosok kulit, potong 8 baji' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun atau minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam', teks: 'Rendam baji kentang dalam air sejuk 10 minit untuk buang kanji. Toskan dan lap betul-betul kering.', petua: 'Tiada masa? Langkau — tetap jadi, cuma kurang rangup.' },
      { tajuk: 'Gaul', teks: 'Gaul dengan minyak, kemudian paprika, bawang putih, garam dan tepung jagung.' },
      { tajuk: 'Air fryer', teks: 'Susun satu lapisan, 200°C. Masak 15–18 minit, goncang bakul pada minit ke-8.', minit: 18 },
      { tajuk: 'Hidang', teks: 'Garingkan 2 minit lagi jika perlu. Hidang dengan sos cili atau mayonis.' }
    ],
    versiAnak: 'Potong baji lebih nipis untuk si 2 tahun, biar sejuk dahulu — bahagian dalam sangat panas.'
  },
  {
    id: 'ayam-popcorn-af',
    nama: 'Ayam Popcorn (Air Fryer)',
    ringkasan: 'Ketul ayam kecil bersalut rangup — sebesar satu suapan budak. Bekukan mentah, masak terus dari beku.',
    kategori: 'cepat',
    cara: ['air-fryer', 'bekal', 'borong'],
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'popcorn', 'air fryer', 'bekal', 'anak', 'peti beku'],
    simpan: { peti: 3, beku: 12, panaskan: 'Dari beku (belum masak): air fryer 190°C, 14–16 minit, goncang separuh masa. Sudah masak: 180°C, 5 minit.', nota: 'Bekukan mentah atas dulang satu lapisan 2 jam, kemudian masuk beg zip — tidak melekat.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi dada ayam', nota: 'potong dadu 2 cm' },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'paprika', nota: 'pilihan' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul' },
          { qty: 1.5, unit: 'cawan', nama: 'serbuk roti', nota: 'atau cornflakes dihancurkan', semakHalal: true },
          { nama: 'minyak sembur', nota: 'atau 1 sudu besar minyak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam susu', teks: 'Rendam ayam dalam susu, bawang putih, garam dan paprika 15 minit — ayam jadi lembut.' },
      { tajuk: 'Salut 3 langkah', teks: 'Toskan. Golek dalam tepung, celup telur, kemudian golek dalam serbuk roti. Tekan supaya melekat.', petua: 'Satu tangan kering (tepung, serbuk roti), satu tangan basah (telur) — jari tak berketul.' },
      { tajuk: 'Asingkan untuk beku', teks: 'Mahu simpan? Susun sebahagian atas dulang berlapik, bekukan 2 jam, pindah ke beg zip berlabel.' },
      { tajuk: 'Air fryer', teks: 'Sembur minyak. Susun satu lapisan, 190°C, 10–12 minit. Goncang separuh masa.', minit: 12 },
      { tajuk: 'Semak', teks: 'Belah satu — isi mesti putih sepenuhnya.' }
    ],
    petua: ['Buat 1 kg sekali gus: separuh makan, separuh bekukan untuk bekal 2 minggu.'],
    versiAnak: 'Untuk si 2 tahun potong lagi kecil (1 cm). Cicah sos tomato atau sos keju. Tiada kacang — sesuai untuk bekal.'
  },
  {
    id: 'jejari-ikan-af',
    nama: 'Jejari Ikan (Air Fryer)',
    ringkasan: 'Fish fingers buatan sendiri dari isi ikan tanpa tulang — lebih banyak ikan, kurang tepung daripada yang dibeli.',
    kategori: 'cepat',
    cara: ['air-fryer', 'bekal', 'borong'],
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ikan', 'fish fingers', 'jejari ikan', 'air fryer', 'bekal', 'anak', 'peti beku'],
    simpan: { peti: 2, beku: 8, panaskan: 'Dari beku (belum masak): air fryer 190°C, 12–14 minit, terbalikkan separuh masa.', nota: 'Bekukan mentah atas dulang dahulu, baru masuk beg zip.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi ikan dori, siakap atau tenggiri', nota: 'tanpa tulang, potong batang 2 × 8 cm' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { nama: 'lada putih', nota: 'secubit' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: 'pukul' },
          { qty: 1.5, unit: 'cawan', nama: 'serbuk roti panko', semakHalal: true },
          { nama: 'minyak sembur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ikan dengan limau, garam dan lada putih. Biar 10 minit, lap kering.' },
      { tajuk: 'Raba tulang', teks: 'Raba setiap batang dengan jari — buang sebarang tulang halus yang tertinggal.', petua: 'Penting untuk anak kecil. Isi dori biasanya bebas tulang.' },
      { tajuk: 'Salut', teks: 'Golek dalam tepung, celup telur, golek dalam panko.' },
      { tajuk: 'Air fryer', teks: 'Sembur minyak. 190°C, 10 minit, terbalikkan pada minit ke-5.', minit: 10 },
      { tajuk: 'Hidang', teks: 'Hidang dengan kentang wedges dan sayur kukus, atau dalam roti sebagai burger ikan.' }
    ],
    versiAnak: 'Ikan — sumber protein & omega-3 untuk otak. Sesuai untuk si 2 tahun (patahkan kecil). Pastikan tiada tulang.'
  },

  // ------------------------------------------------------------ MASAK BORONG / PETI BEKU
  {
    id: 'rempah-asas-beku',
    nama: 'Rempah Asas Beku (Bawang Kisar)',
    ringkasan: 'Bawang merah, bawang putih dan halia dikisar sekali gus, dibekukan dalam acuan ais. Setiap kali masak, ambil 2 kiub — tiada kupas bawang lagi.',
    kategori: 'cepat',
    cara: ['borong'],
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 30,
    tag: ['bawang', 'rempah', 'peti beku', 'persediaan', 'masak borong'],
    simpan: { peti: 3, beku: 12, panaskan: 'Tak perlu cair — masukkan kiub beku terus ke dalam minyak panas, tumis sampai airnya kering dan naik bau.', nota: 'Jangan simpan bawang kisar dalam minyak di suhu bilik — berisiko botulisme. Simpan dalam peti sejuk atau beku sahaja.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'bawang merah', nota: 'kupas' },
          { qty: 250, unit: 'g', nama: 'bawang putih', nota: 'kupas — beli yang sudah dikupas untuk jimat masa' },
          { qty: 100, unit: 'g', nama: 'halia', nota: 'kupas, potong' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk kisar' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar semua bawang dan halia dengan minyak (bukan air) sampai halus. Kisar dalam 2–3 kumpulan jika pengisar kecil.', petua: 'Minyak buat kiub kurang berais dan terus sedia untuk ditumis.' },
      { tajuk: 'Isi acuan', teks: 'Sudukan ke dalam acuan ais (kira-kira 1 sudu besar sekiub) atau ratakan nipis dalam beg zip dan tanda garisan petak dengan belakang pisau.' },
      { tajuk: 'Beku', teks: 'Bekukan 6 jam atau semalaman.' },
      { tajuk: 'Pindah & label', teks: 'Keluarkan kiub, masukkan ke dalam beg zip. Tulis tarikh dan "2 kiub = 1 resepi lauk 4 orang".' }
    ],
    petua: ['2 kiub ≈ 5 ulas bawang merah + 3 ulas bawang putih + 2 cm halia.', 'Buat juga versi bawang besar + bawang putih (tanpa halia) untuk masakan Barat.', 'Bau bawang kuat — balut beg zip dua lapis supaya ais krim tak berbau bawang.'],
    versiAnak: 'Sama untuk semua lauk keluarga. Untuk makanan bayi (selepas 6 bulan), guna sedikit sahaja dan pastikan dimasak sampai masak penuh.'
  },
  {
    id: 'sambal-tumis-balang',
    nama: 'Sambal Tumis Simpan Balang',
    ringkasan: 'Sekali masak, sebulan guna: untuk nasi lemak, telur sambal, sotong sambal, atau terus dengan nasi panas.',
    kategori: 'cepat',
    cara: ['borong'],
    masa: 75,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 20,
    tag: ['sambal', 'cili', 'balang', 'peti beku', 'masak borong', 'nasi lemak'],
    simpan: { peti: 14, beku: 12, panaskan: 'Ambil dengan sudu kering. Panaskan dengan sedikit air untuk dijadikan telur sambal, ikan bilis sambal atau sotong sambal.', nota: 'Guna balang kaca yang dibasuh dan dikeringkan betul-betul. Permukaan sambal mesti diliputi minyak.' },
    bahan: [
      {
        bahan: [
          { qty: 100, unit: 'g', nama: 'cili kering', nota: 'gunting, buang biji, rebus 10 minit' },
          { qty: 300, unit: 'g', nama: 'bawang merah' },
          { qty: 100, unit: 'g', nama: 'bawang putih' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 1, unit: 'sudu besar', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'air asam jawa', nota: 'dari 2 sudu besar asam jawa' },
          { qty: 0.5, unit: 'cawan', nama: 'gula melaka atau gula pasir', nota: 'ikut selera' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar cili kering yang telah direbus, bawang merah, bawang putih dan belacan sampai halus.' },
      { tajuk: 'Tumis lama', teks: 'Panaskan minyak dalam kuali tebal. Masukkan bahan kisar, tumis api sederhana-perlahan. Kacau selalu.', minit: 40, petua: 'Sambal masak bila minyak "pecah" dan naik ke atas, warna merah gelap. Inilah rahsia sambal tahan lama.' },
      { tajuk: 'Perasakan', teks: 'Masukkan air asam jawa, gula dan garam. Masak sampai pekat semula dan minyak naik.', minit: 15 },
      { tajuk: 'Bawang besar', teks: 'Masukkan hirisan bawang besar, masak 5 minit.', minit: 5 },
      { tajuk: 'Sejuk & isi', teks: 'Sejukkan sepenuhnya. Isi ke dalam balang kaca kering; pastikan lapisan minyak menutup permukaan. Selebihnya isi ke dalam bekas kecil untuk peti beku.' }
    ],
    petua: ['Pakai sarung tangan semasa menggunting cili kering — dan jauhkan dari mata.', 'Buka tingkap dan pasang kipas dapur: asap cili pedas untuk bayi dan anak. Masak ketika mereka tidur atau di luar rumah.'],
    amaran: ['Asap menumis cili boleh menyebabkan batuk dan mata pedih — jauhkan bayi baru lahir dari dapur.'],
    versiAnak: 'Terlalu pedas untuk anak. Untuk mereka, asingkan telur rebus atau ikan bilis goreng sebelum masuk sambal.'
  },
  {
    id: 'bebola-daging-beku',
    nama: 'Bebola Daging Beku',
    ringkasan: '40 biji bebola daging sekali buat. Masuk sup, spageti, kuah kari atau goreng terus — protein segera dari peti beku.',
    kategori: 'cepat',
    cara: ['borong', 'bekal'],
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['bebola daging', 'meatball', 'daging', 'peti beku', 'masak borong', 'bekal'],
    simpan: { peti: 3, beku: 12, panaskan: 'Dari beku terus ke dalam sup atau sos yang mendidih, masak 10 minit. Atau air fryer 180°C, 8 minit.', nota: 'Bekukan atas dulang dahulu, kemudian masuk beg zip — boleh ambil berapa biji yang perlu.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu cincang', nota: 'atau separuh ayam cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'parut atau cincang sangat halus' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'parut halus — sayur tersembunyi' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 0.75, unit: 'cawan', nama: 'serbuk roti', semakHalal: true },
          { qty: 0.25, unit: 'cawan', nama: 'susu' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar', nota: 'pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'daun sup', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam roti', teks: 'Campur serbuk roti dengan susu, biar 5 minit sampai lembap.' },
      { tajuk: 'Gaul', teks: 'Dalam mangkuk besar, gaul daging, bawang, bawang putih, lobak, telur, serbuk roti, garam, lada dan daun sup. Gaul sekadar sebati — terlalu lama jadi keras.' },
      { tajuk: 'Rasa dahulu', teks: 'Goreng satu biji kecil, rasa. Betulkan garam sebelum buat semua.' },
      { tajuk: 'Bentuk', teks: 'Basahkan tangan, bulatkan sebesar guli besar (kira-kira 1 sudu besar). Susun atas dulang berlapik kertas minyak.', minit: 15 },
      { tajuk: 'Masak separuh', teks: 'Bakar dalam ketuhar 200°C 15 minit, atau air fryer 190°C 8 minit (berkumpulan). Bebola tidak perlu masak penuh jika akan dimasak semula dalam sup.', minit: 15 },
      { tajuk: 'Sejuk & beku', teks: 'Sejukkan, bekukan atas dulang 2 jam, pindahkan ke beg zip berlabel tarikh.' }
    ],
    petua: ['Cara guna: sup bebola + mi (10 minit), spageti satu periuk, kuah kari, atau goreng untuk bekal.'],
    versiAnak: 'Lembut dan tanpa pedas — sesuai untuk si 2 tahun (potong 4). Lobak parut tersembunyi di dalam.'
  },
  {
    id: 'ayam-perap-beku',
    nama: 'Ayam Perap Beku 3 Rasa',
    ringkasan: 'Hujung minggu: perap 3 beg ayam dengan 3 rasa, terus beku. Hari bekerja: cairkan pagi, petang masak — perapan meresap sendiri.',
    kategori: 'cepat',
    cara: ['borong'],
    masa: 30,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 12,
    tag: ['ayam', 'perap', 'peti beku', 'masak borong', 'persediaan'],
    simpan: { peti: 1, beku: 12, panaskan: 'Cairkan dalam peti sejuk semalaman (bukan atas meja). Masak dengan air fryer, kuali atau ketuhar seperti biasa.', nota: 'Ayam mentah yang telah dicairkan mesti dimasak dalam 24 jam. Jangan bekukan semula.' },
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [{ qty: 3, unit: 'kg', nama: 'ayam', nota: 'potong 24 ketul, bahagi 3 beg zip' }]
      },
      {
        tajuk: 'Beg 1: Kunyit garam (goreng / air fryer)',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Beg 2: Kicap madu halia (bakar / masak kicap)',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 2, unit: 'sudu besar', nama: 'madu' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' }
        ]
      },
      {
        tajuk: 'Beg 3: Rempah kari (kari / ayam bakar)',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'serbuk kari ayam', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'yogurt asli', semakHalal: true },
          { qty: 2, unit: 'kiub', nama: 'rempah asas beku', nota: 'atau 4 ulas bawang merah kisar' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Basuh & bahagi', teks: 'Basuh ayam, toskan sampai kering. Bahagikan sama banyak ke dalam 3 beg zip besar.' },
      { tajuk: 'Masukkan perapan', teks: 'Masukkan bahan perapan setiap beg. Tutup, urut dari luar beg sampai semua ketul bersalut.' },
      { tajuk: 'Label', teks: 'Tulis pada beg: rasa, tarikh, dan cara masak (cth. "Kunyit — air fryer 180°C 25 min").' },
      { tajuk: 'Beku rata', teks: 'Leperkan beg (keluarkan udara), bekukan rata atas dulang — cepat beku dan cepat cair, jimat ruang.' }
    ],
    petua: ['Malam sebelum: pindah satu beg ke peti sejuk. Petang esok terus masak — perapan sudah meresap.', 'Dari beg 3 boleh jadi kari: tumis, masuk ayam, air dan santan, reneh 25 minit.'],
    versiAnak: 'Beg 2 (kicap madu) paling digemari budak-budak. Madu dimasak tetap tidak sesuai untuk bayi bawah 1 tahun.'
  },
  {
    id: 'stok-ayam-asas',
    nama: 'Stok Ayam Asas',
    ringkasan: 'Tulang ayam + sayur + 2 jam reneh = asas sup, mi kuah, bubur dan makanan bayi kelak. Bekukan dalam bekas kecil.',
    kategori: 'cepat',
    cara: ['borong'],
    masa: 150,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 10,
    tag: ['stok', 'sup', 'tulang ayam', 'peti beku', 'masak borong', 'bayi'],
    simpan: { peti: 3, beku: 12, panaskan: 'Cair dalam peti semalaman, atau terus panaskan kiub beku dalam periuk. Didihkan sebelum guna.', nota: 'Bekukan sebahagian dalam acuan ais (2 sudu besar sekiub) untuk makanan bayi nanti.' },
    bahan: [
      {
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'tulang & rangka ayam', nota: 'atau kaki ayam yang dibersihkan' },
          { qty: 12, unit: 'cawan', nama: 'air sejuk' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah dua, dengan kulit' },
          { qty: 2, unit: 'biji', nama: 'lobak merah', nota: 'potong besar' },
          { qty: 2, unit: 'batang', nama: 'saderi', nota: 'pilihan' },
          { qty: 4, unit: 'cm', nama: 'halia', nota: 'ketuk' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam biji' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur tulang', teks: 'Rebus tulang 5 minit, buang air pertama dan bilas tulang — stok jadi jernih.', minit: 5 },
      { tajuk: 'Reneh', teks: 'Masukkan tulang, air sejuk dan semua sayur ke dalam periuk besar. Biar mendidih, kecilkan api sampai berbuih perlahan. Buang buih.', minit: 120, petua: 'Tanpa garam — supaya selamat untuk makanan bayi dan boleh diperasakan ikut masakan.' },
      { tajuk: 'Tapis', teks: 'Tapis dengan penapis halus. Buang tulang dan sayur.' },
      { tajuk: 'Sejukkan cepat', teks: 'Rendam periuk dalam sinki berisi air sejuk supaya cepat sejuk (dalam 2 jam). Simpan dalam peti semalaman; buang lapisan lemak keras di atas.' },
      { tajuk: 'Bahagi & beku', teks: 'Isi ke dalam bekas 2 cawan dan acuan ais. Label tarikh.' }
    ],
    petua: ['Kumpul rangka ayam setiap kali beli ayam seekor — simpan dalam beg di peti beku sampai cukup 1.5 kg.', 'Boleh masak dalam periuk perlahan (slow cooker) semalaman.'],
    versiAnak: 'Tanpa garam — boleh digunakan untuk bubur bayi bila si kecil mula makan pada 6 bulan.'
  },

  // ------------------------------------------------------------ BEKAL TADIKA
  {
    id: 'roti-pizza-mini',
    nama: 'Roti Pizza Mini',
    ringkasan: 'Roti sandwic jadi pizza dalam 8 minit air fryer. Potong 4 segi — muat bekas bekal, senang dipegang tangan kecil.',
    kategori: 'cepat',
    cara: ['bekal', '20-minit', 'air-fryer'],
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['pizza', 'roti', 'keju', 'bekal', 'air fryer', 'anak'],
    simpan: { peti: 2, beku: 4, panaskan: 'Untuk bekal: makan suhu bilik. Panaskan semula air fryer 170°C, 3 minit.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'keping', nama: 'roti sandwic', nota: 'putih atau gandum penuh' },
          { qty: 4, unit: 'sudu besar', nama: 'sos pizza atau sos tomato' },
          { qty: 3, unit: 'batang', nama: 'sosej ayam', nota: 'hiris bulat', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'jagung manis tin' },
          { qty: 0.25, unit: 'biji', nama: 'lada benggala', nota: 'potong dadu kecil' },
          { qty: 1, unit: 'cawan', nama: 'keju mozzarella parut', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'oregano kering', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sapu sos', teks: 'Sapu sos pizza nipis atas setiap keping roti.' },
      { tajuk: 'Hias', teks: 'Biar anak 5 tahun susun sosej, jagung dan lada benggala sendiri — mereka lebih suka makan apa yang mereka buat.' },
      { tajuk: 'Keju', teks: 'Tabur keju dan oregano.' },
      { tajuk: 'Air fryer', teks: '170°C, 6–8 minit sampai keju cair dan tepi roti rangup.', minit: 8, petua: 'Tiada air fryer? Ketuhar 200°C 8 minit, atau kuali bertutup api perlahan 5 minit.' },
      { tajuk: 'Potong', teks: 'Sejukkan 5 minit, potong 4 segi atau segi tiga.' }
    ],
    petua: ['Sosej ayam diproses — jadikan sesekali sahaja, bukan bekal setiap hari. Ganti dengan ayam carik atau tuna.'],
    versiAnak: 'Keju yang cair sangat panas — sejukkan dahulu sebelum beri si 2 tahun. Potong sosej memanjang dahulu, kemudian kecil (bentuk bulat bahaya tercekik).'
  },
  {
    id: 'wrap-ayam',
    nama: 'Wrap Ayam & Sayur',
    ringkasan: 'Tortilla digulung dengan ayam, timun, lobak dan sedikit mayonis — dipotong jadi "roda" yang comel untuk bekal.',
    kategori: 'cepat',
    cara: ['bekal', '20-minit'],
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['wrap', 'tortilla', 'ayam', 'bekal', 'sandwic'],
    simpan: { peti: 1, beku: 0, panaskan: 'Makan sejuk. Dalam beg bekal, letak pek ais.', nota: 'Buat pada pagi atau malam sebelumnya dan simpan dalam peti.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'keping', nama: 'tortilla gandum', semakHalal: true },
          { qty: 2, unit: 'cawan', nama: 'ayam masak carik', nota: 'baki ayam goreng, rebus atau nasi ayam' },
          { qty: 3, unit: 'sudu besar', nama: 'mayonis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'potong batang halus' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'parut' },
          { qty: 4, unit: 'helai', nama: 'daun salad' },
          { qty: 4, unit: 'keping', nama: 'keju hiris', nota: 'pilihan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan tortilla', teks: 'Panaskan tortilla dalam kuali kering 10 saat setiap sisi supaya lembut dan tidak retak bila digulung.', minit: 1 },
      { tajuk: 'Sapu', teks: 'Campur mayonis dan sos tomato. Sapu nipis atas tortilla.' },
      { tajuk: 'Isi', teks: 'Susun salad, keju, ayam, timun dan lobak di sepertiga bawah tortilla.' },
      { tajuk: 'Gulung', teks: 'Lipat tepi kiri dan kanan ke dalam, kemudian gulung ketat dari bawah. Balut dengan plastik atau kertas minyak 5 minit supaya kekal bentuk.' },
      { tajuk: 'Potong', teks: 'Potong 3 cm — jadi "roda". Susun dalam bekas bekal.' }
    ],
    petua: ['Malam sebelum: carik ayam dan potong sayur, simpan dalam peti — pagi tinggal gulung dalam 5 minit.'],
    versiAnak: 'Untuk si 2 tahun potong roda lebih nipis dan buang timun yang keras. Mayonis mengandungi telur — elak jika anak alah telur.'
  },
  {
    id: 'cekodok-pisang',
    nama: 'Cekodok Pisang',
    ringkasan: 'Pisang lebih masak + tepung + 15 minit = snek petang dan bekal kegemaran setiap generasi.',
    kategori: 'cepat',
    cara: ['bekal', '20-minit'],
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['cekodok', 'jemput-jemput', 'pisang', 'kuih', 'bekal', 'snek', 'minum petang'],
    simpan: { peti: 2, beku: 4, panaskan: 'Air fryer 170°C, 3 minit — rangup semula. Untuk bekal, makan suhu bilik.' },
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'pisang emas atau pisang nangka', nota: 'masak ranum' },
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'gula', nota: 'kurangkan jika pisang manis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { nama: 'garam', nota: 'secubit' },
          { qty: 2, unit: 'sudu besar', nama: 'air', nota: 'jika adunan terlalu pekat' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk goreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lenyek', teks: 'Lenyek pisang dalam mangkuk dengan garfu — biar ada sedikit ketulan.' },
      { tajuk: 'Adunan', teks: 'Masukkan tepung, gula, soda dan garam. Gaul sampai jadi adunan pekat yang jatuh perlahan dari sudu.' },
      { tajuk: 'Goreng', teks: 'Panaskan minyak api sederhana. Cedok adunan dengan sudu (atau tangan dalam bentuk kepal). Goreng sampai perang keemasan, terbalikkan.', minit: 8, petua: 'Api terlalu besar = luar hangus, dalam mentah.' },
      { tajuk: 'Toskan', teks: 'Angkat ke atas kertas dapur.' }
    ],
    petua: ['Versi air fryer: sudukan adunan atas kertas minyak, sembur minyak, 180°C 8–10 minit, terbalikkan separuh masa.'],
    versiAnak: 'Sesuai untuk si 2 tahun selepas sejuk — sangat panas di dalam. Tiada telur dan kacang.'
  }
];
