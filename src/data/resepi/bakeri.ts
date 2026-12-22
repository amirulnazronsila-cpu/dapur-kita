import type { Resepi } from '../types';

// Fasa 21B: Bakeri — kek, roti & donat, pastri. Semua dengan ketuhar rumah biasa.
// Halal: mentega, marjerin, krim keju, esen, pewarna, yis & ovalette — semak logo halal.
// Tiada rum, wain, likur kopi atau gelatin. Esen vanila dipilih (bukan ekstrak beralkohol).

const KEK_SIMPAN = { peti: 5, beku: 8, nota: 'Balut rapat dengan plastik pembalut. Suhu bilik 2 hari.' } as const;
const ROTI_SIMPAN = { peti: 4, beku: 4, panaskan: 'Ketuhar 160°C 5 minit atau microwave 15 saat.', nota: 'Suhu bilik 2 hari dalam bekas kedap.' } as const;
const ALAHAN_KEK = 'Mengandungi gluten, telur & susu.';

export const BAKERI: Resepi[] = [
  // ---------------- KEK ----------------
  {
    id: 'kek-span-vanila',
    nama: 'Kek Span Vanila Gebu',
    ringkasan: 'Kek span ringan dan gebu yang naik dengan telur dipukul — asas untuk kek hari jadi, kek gulung atau dimakan dengan teh.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 10,
    tag: ['kek', 'bakar', 'manis', 'hari jadi', 'tak pedas'],
    simpan: KEK_SIMPAN,
    bahan: [
      {
        bahan: [
          { qty: 5, unit: 'biji', nama: 'telur gred A', nota: 'suhu bilik' },
          { qty: 150, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu besar', nama: 'ovalette', nota: 'pilihan — kek lebih gebu & stabil', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'tepung kek', nota: 'atau tepung gandum + 2 sb tepung jagung' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 80, unit: 'ml', nama: 'susu segar' },
          { qty: 80, unit: 'g', nama: 'mentega', nota: 'cairkan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 170°C (api atas-bawah). Lapik dasar loyang bulat 8 inci dengan kertas minyak; jangan sapu dinding loyang supaya kek boleh "memanjat".' },
      { tajuk: 'Pukul telur', teks: 'Pukul telur, gula dan ovalette dengan kelajuan tinggi sampai sangat kembang, putih dan pekat — bila diangkat, adunan meninggalkan jejak reben yang tahan 3 saat.', minit: 8, petua: 'Tiada ovalette? Pukul telur + gula atas mangkuk air suam 2 minit dahulu, kemudian pukul 10–12 minit.' },
      { tajuk: 'Kaup tepung', teks: 'Ayak tepung dan serbuk penaik ke atas adunan dalam 3 bahagian. Kaup perlahan dengan spatula dari bawah ke atas — jangan kacau bulat, nanti udara keluar.' },
      { tajuk: 'Cecair', teks: 'Campur susu, mentega cair dan vanila. Ambil 2 senduk adunan, gaul dengan cecair ini dahulu, kemudian tuang semula ke adunan utama dan kaup sampai sebati.', petua: 'Mentega yang dituang terus akan tenggelam ke dasar dan jadi lapisan bantat.' },
      { tajuk: 'Bakar', teks: 'Tuang ke loyang, hentak perlahan 2 kali. Bakar di rak tengah sampai permukaan perang dan lidi keluar bersih.', minit: 35, petua: 'Jangan buka pintu ketuhar 20 minit pertama.' },
      { tajuk: 'Sejukkan', teks: 'Terbalikkan loyang atas rak dawai dan biar sejuk sepenuhnya sebelum dikeluarkan.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun. Untuk si 2 tahun, beri sekeping kecil tanpa krim.',
    amaran: [ALAHAN_KEK],
    petua: ['Belah dua dan sapu krim putar + buah strawberi untuk kek hari jadi ringkas.']
  },
  {
    id: 'kek-coklat-moist',
    nama: 'Kek Coklat Moist',
    ringkasan: 'Kek coklat lembap dan gelap dengan ganache coklat berkilat — guna minyak, bukan mentega, jadi kekal lembut walaupun disimpan dalam peti sejuk.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    tag: ['kek', 'coklat', 'bakar', 'manis', 'hari jadi', 'tak pedas'],
    tukarHalal: [{ asal: 'Likur kopi / rum dalam kek', ganti: 'Kopi segera dibancuh air panas' }],
    simpan: { peti: 5, beku: 8, nota: 'Ada krim — simpan dalam peti sejuk, balut rapat. Keluarkan 20 minit sebelum makan; jangan tinggal di suhu bilik lebih 2 jam.' },
    bahan: [
      {
        tajuk: 'Kek',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 60, unit: 'g', nama: 'serbuk koko' },
          { qty: 300, unit: 'g', nama: 'gula perang', nota: 'atau gula halus' },
          { qty: 1.5, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 250, unit: 'ml', nama: 'susu segar', nota: 'campur 1 sb cuka, biar 5 minit' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka' },
          { qty: 160, unit: 'ml', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kopi segera', nota: 'pilihan — perkuat rasa coklat' },
          { qty: 200, unit: 'ml', nama: 'air panas' }
        ]
      },
      {
        tajuk: 'Ganache',
        bahan: [
          { qty: 200, unit: 'g', nama: 'coklat masakan', nota: 'cincang', semakHalal: true },
          { qty: 200, unit: 'ml', nama: 'krim putar', nota: 'whipping cream', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 170°C. Sapu dan lapik loyang segi empat 9 inci.' },
      { tajuk: 'Bahan kering', teks: 'Ayak tepung, koko, soda, serbuk penaik dan garam ke mangkuk besar. Masukkan gula, gaul.' },
      { tajuk: 'Bahan basah', teks: 'Pukul telur, susu bercuka, minyak dan vanila. Tuang ke bahan kering dan gaul dengan whisk sampai sebati.' },
      { tajuk: 'Air kopi', teks: 'Larutkan kopi dalam air panas, tuang ke adunan sambil dikacau. Adunan akan jadi cair — memang begitu.', petua: 'Adunan cair inilah rahsia kek moist.' },
      { tajuk: 'Bakar', teks: 'Tuang ke loyang dan bakar sampai lidi keluar dengan sedikit serdak lembap (bukan adunan basah).', minit: 45 },
      { tajuk: 'Ganache', teks: 'Panaskan krim sampai hampir mendidih, tuang atas coklat cincang. Biar 2 minit, kemudian kacau sampai licin dan berkilat. Biar memekat 15 minit.', minit: 15 },
      { tajuk: 'Siap', teks: 'Bila kek sudah sejuk, tuang ganache dan ratakan. Sejukkan dalam peti 30 minit sebelum dipotong.' }
    ],
    versiAnak: 'Kopi boleh ditinggalkan untuk kanak-kanak — ganti dengan air panas sahaja. Sekeping kecil untuk si 2 tahun.',
    amaran: [ALAHAN_KEK],
    petua: ['Kukus pun boleh: tutup loyang dengan foil, kukus api sederhana 60 minit.']
  },
  {
    id: 'kek-marble',
    nama: 'Kek Marble Mentega',
    ringkasan: 'Kek mentega padat dan wangi dengan corak marmar coklat-vanila — kek "kedai runcit" klasik yang dimakan dengan kopi O.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 80,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    tag: ['kek', 'mentega', 'coklat', 'bakar', 'manis', 'tak pedas'],
    simpan: { peti: 7, beku: 8, nota: 'Suhu bilik 4 hari dalam bekas kedap — kek mentega tahan lama.' },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'mentega', nota: 'suhu bilik', semakHalal: true },
          { qty: 200, unit: 'g', nama: 'gula halus' },
          { qty: 5, unit: 'biji', nama: 'telur', nota: 'suhu bilik' },
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 1.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 100, unit: 'ml', nama: 'susu segar' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk koko', nota: 'bancuh dengan 3 sb air panas' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 170°C. Sapu dan lapik loyang roti (loaf) 9×5 inci atau loyang bulat 8 inci.' },
      { tajuk: 'Pukul mentega', teks: 'Pukul mentega dan gula sampai pucat dan gebu.', minit: 5 },
      { tajuk: 'Telur', teks: 'Masukkan telur sebiji demi sebiji, pukul sebati setiap kali.', petua: 'Adunan nampak pecah? Masukkan 1 sb tepung bersama telur seterusnya.' },
      { tajuk: 'Tepung & susu', teks: 'Kaup tepung + serbuk penaik berselang-seli dengan susu dan vanila sampai sebati.' },
      { tajuk: 'Marmar', teks: 'Asingkan ⅓ adunan, gaul dengan pes koko. Senduk adunan putih dan coklat berselang-seli dalam loyang, kemudian lorek sekali dua dengan lidi membentuk corak.', petua: 'Jangan lorek terlalu banyak — nanti warna bercampur jadi perang sahaja.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai lidi keluar bersih.', minit: 55 },
      { tajuk: 'Sejukkan', teks: 'Biar 10 minit dalam loyang, kemudian keluarkan ke rak dawai.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun — si 5 tahun boleh tolong melorek corak.',
    amaran: [ALAHAN_KEK]
  },
  {
    id: 'kek-pandan-gula-melaka',
    nama: 'Kek Pandan Gula Melaka',
    ringkasan: 'Kek span hijau wangi pandan asli dengan sirap gula melaka disiram di atas — rasa kuih Melayu dalam bentuk kek.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 10,
    tag: ['kek', 'pandan', 'gula melaka', 'bakar', 'manis', 'tak pedas'],
    simpan: { peti: 4, beku: 8, nota: 'Ada santan — simpan dalam peti sejuk, balut rapat. Jangan tinggal di suhu bilik lebih 2 jam.' },
    bahan: [
      {
        tajuk: 'Jus pandan',
        bahan: [
          { qty: 10, unit: 'helai', nama: 'daun pandan', nota: 'potong kecil' },
          { qty: 100, unit: 'ml', nama: 'santan' }
        ]
      },
      {
        tajuk: 'Kek',
        bahan: [
          { qty: 5, unit: 'biji', nama: 'telur', nota: 'asingkan kuning & putih' },
          { qty: 120, unit: 'g', nama: 'gula halus', nota: 'bahagi dua' },
          { qty: 80, unit: 'ml', nama: 'minyak masak' },
          { qty: 130, unit: 'g', nama: 'tepung kek', nota: 'atau tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'cream of tartar', nota: 'atau ½ st jus limau nipis' }
        ]
      },
      {
        tajuk: 'Sirap gula melaka',
        bahan: [
          { qty: 100, unit: 'g', nama: 'gula melaka' },
          { qty: 100, unit: 'ml', nama: 'santan' },
          { qty: 1, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Jus pandan', teks: 'Kisar daun pandan dengan santan, perah dan tapis. Perlu kira-kira 100 ml cecair hijau pekat.' },
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 160°C. Lapik dasar loyang bulat 8 inci (jangan sapu dinding).' },
      { tajuk: 'Adunan kuning', teks: 'Pukul kuning telur dengan separuh gula, kemudian masukkan minyak dan jus pandan. Ayak tepung, serbuk penaik dan garam, whisk sampai licin.' },
      { tajuk: 'Meringue', teks: 'Dalam mangkuk bersih tanpa minyak, pukul putih telur dan cream of tartar sampai berbuih, masukkan baki gula sedikit-sedikit, pukul sampai puncak tegak berkilat.', minit: 6, petua: 'Setitik kuning telur dalam putih telur = meringue tak naik.' },
      { tajuk: 'Kaup', teks: 'Kaup ⅓ meringue ke adunan kuning untuk melonggarkannya, kemudian kaup baki meringue perlahan-lahan dalam 2 bahagian.' },
      { tajuk: 'Bakar', teks: 'Tuang ke loyang dan bakar sampai permukaan melantun bila ditekan.', minit: 40 },
      { tajuk: 'Sirap', teks: 'Masak gula melaka, santan, pandan dan garam api perlahan sampai larut dan sedikit pekat. Siram atas hirisan kek semasa hidang.', minit: 8 }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun. Kurangkan sirap untuk si 2 tahun.',
    amaran: [ALAHAN_KEK],
    petua: ['Tiada daun pandan? Guna 1 st pes pandan + 100 ml santan.']
  },
  {
    id: 'cupcake-red-velvet',
    nama: 'Cupcake Red Velvet & Frosting Krim Keju',
    ringkasan: 'Cupcake merah baldu yang lembut dengan rasa koko ringan dan frosting krim keju masam-manis — paling cantik untuk majlis hari jadi anak.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    tag: ['kek', 'cupcake', 'red velvet', 'hari jadi', 'bakar', 'manis', 'tak pedas'],
    simpan: { peti: 4, beku: 4, nota: 'Ada krim keju — simpan dalam peti sejuk; keluarkan 20 minit sebelum makan.' },
    bahan: [
      {
        tajuk: 'Cupcake',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk koko' },
          { qty: 1, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 200, unit: 'g', nama: 'gula halus' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 180, unit: 'ml', nama: 'minyak masak' },
          { qty: 240, unit: 'ml', nama: 'susu segar', nota: 'campur 1 sb cuka — "buttermilk" rumah' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka' },
          { qty: 1, unit: 'sudu besar', nama: 'pewarna merah', nota: 'gel lebih pekat', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      },
      {
        tajuk: 'Frosting krim keju',
        bahan: [
          { qty: 250, unit: 'g', nama: 'krim keju', nota: 'sejuk dari peti', semakHalal: true },
          { qty: 80, unit: 'g', nama: 'mentega', nota: 'suhu bilik', semakHalal: true },
          { qty: 200, unit: 'g', nama: 'gula aising' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 170°C. Susun 16 cawan kertas dalam dulang muffin.' },
      { tajuk: 'Bahan kering', teks: 'Ayak tepung, koko, soda dan garam. Masukkan gula.' },
      { tajuk: 'Bahan basah', teks: 'Pukul telur, minyak, susu bercuka, pewarna dan vanila sampai merah rata.' },
      { tajuk: 'Gaul', teks: 'Tuang bahan basah ke kering, gaul dengan whisk sekadar sebati — jangan pukul lama.' },
      { tajuk: 'Bakar', teks: 'Isi cawan ⅔ penuh. Bakar sampai lidi keluar bersih.', minit: 20 },
      { tajuk: 'Frosting', teks: 'Pukul mentega sampai licin, masukkan krim keju dan pukul sekejap. Masukkan gula aising dan vanila, pukul sampai gebu — jangan terlebih pukul, nanti cair.', minit: 4 },
      { tajuk: 'Hias', teks: 'Bila cupcake benar-benar sejuk, paip atau sapu frosting di atas. Tabur serdak cupcake merah sebagai hiasan.' }
    ],
    versiAnak: 'Si 5 tahun boleh tolong sapu frosting. Pewarna boleh dikurangkan atau diganti 2 sb jus bit untuk warna semula jadi.',
    amaran: [ALAHAN_KEK]
  },
  {
    id: 'cheesecake-bakar',
    nama: 'Cheesecake Bakar (Burnt Cheesecake)',
    ringkasan: 'Cheesecake gaya Basque dengan permukaan hangus karamel dan bahagian tengah lembut berkrim — tanpa kerak biskut, tanpa gelatin, lima bahan sahaja.',
    kategori: 'bakeri',
    bakeri: 'kek',
    negara: 'es',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 10,
    tag: ['kek', 'cheesecake', 'keju', 'bakar', 'manis', 'tanpa gelatin', 'tak pedas'],
    simpan: { peti: 4, beku: 4, nota: 'Mesti disimpan dalam peti sejuk.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'krim keju', nota: 'suhu bilik', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'gula halus' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'suhu bilik' },
          { qty: 250, unit: 'ml', nama: 'krim putar', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 220°C. Lapik loyang bulat 7 inci dengan 2 helai kertas minyak yang dikronyok dahulu, biar kertas melebihi tepi loyang 5 cm.', petua: 'Kertas dikronyok lebih mudah mengikut bentuk loyang.' },
      { tajuk: 'Krim keju', teks: 'Pukul krim keju dan gula dengan kelajuan rendah sampai licin tanpa ketul.' },
      { tajuk: 'Telur & krim', teks: 'Masukkan telur sebiji demi sebiji, kemudian krim putar dan vanila. Ayak tepung ke atas dan gaul sampai licin. Adunan memang cair.' },
      { tajuk: 'Bakar panas', teks: 'Tapis adunan ke loyang. Bakar sampai permukaan perang gelap hampir hitam, dan bahagian tengah masih bergoyang seperti puding bila loyang digoncang.', minit: 30, petua: 'Hangus di atas itulah rasanya — jangan takut.' },
      { tajuk: 'Sejukkan', teks: 'Biar sejuk pada suhu bilik (kek akan turun di tengah), kemudian sejukkan dalam peti sekurang-kurangnya 4 jam.', minit: 240 }
    ],
    versiAnak: 'Sesuai untuk si 5 tahun dalam hirisan nipis. Si 2 tahun: sedikit sahaja — sangat berlemak.',
    amaran: ['Mengandungi susu & telur.']
  },
  {
    id: 'kek-gulung-swiss',
    nama: 'Kek Gulung Jem (Swiss Roll)',
    ringkasan: 'Kek span nipis dibakar dalam dulang, disapu jem strawberi dan digulung semasa panas — kek petang yang cantik bila dihiris berpusar.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 10,
    tag: ['kek', 'kek gulung', 'jem', 'bakar', 'manis', 'tak pedas'],
    simpan: KEK_SIMPAN,
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'suhu bilik' },
          { qty: 100, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'ovalette', nota: 'pilihan', semakHalal: true },
          { qty: 90, unit: 'g', nama: 'tepung kek', nota: 'atau tepung gandum' },
          { qty: 30, unit: 'g', nama: 'mentega', nota: 'cairkan', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'susu segar' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 6, unit: 'sudu besar', nama: 'jem strawberi', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula aising', nota: 'untuk tabur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 190°C. Lapik dulang pembakar (kira-kira 30×25 cm) dengan kertas minyak.' },
      { tajuk: 'Pukul', teks: 'Pukul telur, gula dan ovalette sampai sangat kembang dan pekat seperti reben.', minit: 8 },
      { tajuk: 'Kaup', teks: 'Ayak tepung dan kaup perlahan. Campur mentega cair, susu dan vanila dengan sedikit adunan, kemudian kaup ke adunan utama.' },
      { tajuk: 'Bakar', teks: 'Ratakan nipis dalam dulang. Bakar sampai permukaan keemasan dan melantun.', minit: 10, petua: 'Terlebih bakar = kek retak bila digulung.' },
      { tajuk: 'Gulung panas', teks: 'Terbalikkan atas kertas minyak yang ditabur gula aising, kopek kertas dasar. Gulung bersama kertas semasa panas, biar sejuk 15 minit dalam bentuk gulungan.', minit: 15 },
      { tajuk: 'Jem', teks: 'Buka gulungan perlahan, sapu jem rata (tinggalkan 2 cm di hujung), gulung semula ketat. Hiris dengan pisau bergerigi.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun. Guna jem kurang gula atau sapu buah lenyek untuk si 2 tahun.',
    amaran: [ALAHAN_KEK],
    petua: ['Ganti jem dengan kaya atau krim putar + mangga potong.']
  },
  {
    id: 'kek-lobak-merah',
    nama: 'Kek Lobak Merah & Krim Keju',
    ringkasan: 'Kek lembap berempah kayu manis dengan lobak merah parut dan walnut, bersalut frosting krim keju — cara sedap untuk anak makan sayur.',
    kategori: 'bakeri',
    bakeri: 'kek',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    tag: ['kek', 'lobak merah', 'kayu manis', 'bakar', 'manis', 'tak pedas'],
    simpan: { peti: 5, beku: 8, nota: 'Ada krim keju — simpan dalam peti sejuk.' },
    bahan: [
      {
        tajuk: 'Kek',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 200, unit: 'g', nama: 'gula perang' },
          { qty: 200, unit: 'ml', nama: 'minyak masak' },
          { qty: 300, unit: 'g', nama: 'lobak merah', nota: 'parut halus, kira-kira 3 batang' },
          { qty: 80, unit: 'g', nama: 'walnut', nota: 'cincang kasar, pilihan' },
          { qty: 50, unit: 'g', nama: 'kismis', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Frosting',
        bahan: [
          { qty: 200, unit: 'g', nama: 'krim keju', semakHalal: true },
          { qty: 60, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'gula aising' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 170°C. Sapu dan lapik loyang segi empat 9 inci.' },
      { tajuk: 'Bahan kering', teks: 'Ayak tepung, soda, serbuk penaik, kayu manis dan garam.' },
      { tajuk: 'Bahan basah', teks: 'Whisk telur, gula perang dan minyak sampai sebati. Masukkan lobak merah.' },
      { tajuk: 'Satukan', teks: 'Gaul bahan kering ke bahan basah sekadar sebati, kemudian masukkan walnut dan kismis.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai lidi keluar bersih.', minit: 40 },
      { tajuk: 'Frosting', teks: 'Pukul mentega, krim keju dan gula aising sampai gebu. Sapu atas kek yang sudah sejuk sepenuhnya.' }
    ],
    versiAnak: 'Tinggalkan walnut & kismis untuk si 2 tahun (risiko tercekik). Si 5 tahun boleh tolong parut lobak bersama ibu bapa.',
    amaran: [ALAHAN_KEK, 'Walnut — alahan kacang pokok.']
  },

  // ---------------- ROTI & DONAT ----------------
  {
    id: 'roti-sandwich',
    nama: 'Roti Sandwic Lembut (Roti Buku)',
    ringkasan: 'Roti putih buatan sendiri yang lembut dan gebu dalam loyang roti — tanpa pengawet, sesuai untuk sandwic bekal tadika dan roti bakar.',
    kategori: 'bakeri',
    bakeri: 'roti',
    masa: 180,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 12,
    tag: ['roti', 'yis', 'bakar', 'bekal', 'sarapan', 'tak pedas'],
    simpan: ROTI_SIMPAN,
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung roti', nota: 'tepung protein tinggi' },
          { qty: 1, unit: 'paket', nama: 'yis segera', nota: '11 g', semakHalal: true },
          { qty: 40, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 250, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 50, unit: 'g', nama: 'mentega', nota: 'lembut', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Uli', teks: 'Campur tepung, yis dan gula. Masukkan telur dan susu suam, uli 5 minit. Masukkan garam dan mentega, uli lagi sampai doh licin, anjal dan boleh diregang nipis tanpa koyak ("windowpane").', minit: 15, petua: 'Tiada mesin? Uli dengan tangan atas meja kira-kira 15 minit — penat tapi menjadi.' },
      { tajuk: 'Naik pertama', teks: 'Bulatkan doh, letak dalam mangkuk bersapu minyak, tutup dan rehatkan sampai naik dua kali ganda.', minit: 60 },
      { tajuk: 'Bentuk', teks: 'Tumbuk doh keluarkan angin, bahagi 3. Canai setiap bahagian bujur, gulung seperti gulungan kain, susun dalam loyang roti 9×5 inci yang disapu mentega.' },
      { tajuk: 'Naik kedua', teks: 'Tutup dan biar naik sampai doh separas bibir loyang.', minit: 45 },
      { tajuk: 'Bakar', teks: 'Sapu atas dengan susu. Bakar 180°C sampai perang keemasan dan bunyi kosong bila diketuk bawahnya.', minit: 30 },
      { tajuk: 'Sejukkan', teks: 'Sapu mentega di atas semasa panas, keluarkan dari loyang dan biar sejuk sepenuhnya sebelum dihiris.', petua: 'Hiris semasa panas = roti jadi leper dan melekit.' }
    ],
    versiAnak: 'Sesuai untuk semua anak. Si 5 tahun suka tolong uli dan bentuk doh.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'roti-sosej-ayam',
    nama: 'Roti Sosej Ayam',
    ringkasan: 'Roti lembut berbalut sosej ayam berlilit seperti di kedai roti, disapu telur dan ditabur bijan — kegemaran bekal anak.',
    kategori: 'bakeri',
    bakeri: 'roti',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 12,
    tag: ['roti', 'yis', 'sosej', 'bekal', 'bakar', 'tak pedas'],
    tukarHalal: [{ asal: 'Sosej babi', ganti: 'Sosej ayam halal' }],
    simpan: { peti: 3, beku: 4, panaskan: 'Ketuhar 160°C 5 minit atau microwave sehingga sosej panas berasap.', nota: 'Ada sosej — jangan tinggal di suhu bilik lebih 2 jam. Untuk bekal, guna beg sejuk.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung roti' },
          { qty: 1, unit: 'paket', nama: 'yis segera', nota: '11 g', semakHalal: true },
          { qty: 60, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 230, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 50, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 12, unit: 'batang', nama: 'sosej ayam', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul — untuk sapu' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato', nota: 'pilihan, hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Uli doh seperti Roti Sandwic: tepung, yis, gula, telur, susu, kemudian garam dan mentega sampai licin dan anjal.', minit: 15 },
      { tajuk: 'Naik', teks: 'Tutup dan rehatkan sampai naik dua kali ganda.', minit: 60 },
      { tajuk: 'Bentuk', teks: 'Bahagi doh 12 bahagian (kira-kira 70 g). Gulung setiap satu jadi tali 40 cm, lilit mengelilingi sosej. Susun atas dulang berlapik.', petua: 'Bentuk daun: canai doh bujur, letak sosej, potong serong 8 kali dengan gunting dan pusingkan ke kiri-kanan.' },
      { tajuk: 'Naik kedua', teks: 'Tutup dan biar kembang.', minit: 30 },
      { tajuk: 'Bakar', teks: 'Sapu telur, tabur bijan. Bakar 180°C sampai keemasan.', minit: 15 },
      { tajuk: 'Siap', teks: 'Sapu mentega semasa panas supaya kulit lembut. Picit garis sos tomato jika suka.' }
    ],
    versiAnak: 'Untuk si 2 tahun, potong sosej memanjang dan kecil (sosej bulat berisiko tercekik).',
    amaran: ['Sosej bulat — potong memanjang untuk kanak-kanak bawah 4 tahun.', 'Mengandungi gluten, telur & susu.']
  },
  {
    id: 'roti-kelapa',
    nama: 'Roti Kelapa Gula Melaka',
    ringkasan: 'Roti bun lembut berinti kelapa parut dimasak gula melaka — wangi, manis dan lekit seperti inti kuih tepung pelita versi roti.',
    kategori: 'bakeri',
    bakeri: 'roti',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 12,
    tag: ['roti', 'yis', 'kelapa', 'gula melaka', 'bakar', 'manis', 'tak pedas'],
    simpan: { peti: 4, beku: 4, panaskan: 'Ketuhar 160°C 5 minit atau microwave 15 saat.', nota: 'Suhu bilik sehari sahaja — inti kelapa cepat basi.' },
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 200, unit: 'g', nama: 'kelapa parut', nota: 'putih' },
          { qty: 120, unit: 'g', nama: 'gula melaka', nota: 'hiris' },
          { qty: 50, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung roti' },
          { qty: 1, unit: 'paket', nama: 'yis segera', nota: '11 g', semakHalal: true },
          { qty: 60, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 230, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 50, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul — untuk sapu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Masak gula melaka, air, pandan dan garam sampai larut. Masukkan kelapa, kacau api perlahan sampai kering dan berkilat. Sejukkan.', minit: 15 },
      { tajuk: 'Doh', teks: 'Uli doh sampai licin dan anjal (seperti Roti Sandwic). Rehatkan sampai naik dua kali ganda.', minit: 75 },
      { tajuk: 'Bentuk', teks: 'Bahagi 12. Leperkan setiap doh, letak 1 sb inti, cantum dan bulatkan dengan cantuman di bawah. Susun dalam loyang segi empat berlapik, rapat-rapat.' },
      { tajuk: 'Naik kedua', teks: 'Tutup dan biar kembang sampai bersentuhan.', minit: 30 },
      { tajuk: 'Bakar', teks: 'Sapu telur, bakar 180°C sampai keemasan. Sapu mentega semasa panas.', minit: 18 }
    ],
    versiAnak: 'Sesuai untuk semua anak — inti kelapa lembut. Sekeping kecil untuk si 2 tahun.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'cinnamon-roll',
    nama: 'Cinnamon Roll Gula Perang',
    ringkasan: 'Roti gulung berpusar dengan inti mentega, gula perang dan kayu manis, disiram aising susu — bau seluruh rumah macam kedai roti.',
    kategori: 'bakeri',
    bakeri: 'roti',
    negara: 'us',
    masa: 165,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 12,
    tag: ['roti', 'yis', 'kayu manis', 'bakar', 'manis', 'tak pedas'],
    simpan: ROTI_SIMPAN,
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung roti' },
          { qty: 1, unit: 'paket', nama: 'yis segera', nota: '11 g', semakHalal: true },
          { qty: 60, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 240, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 60, unit: 'g', nama: 'mentega', semakHalal: true }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 80, unit: 'g', nama: 'mentega', nota: 'sangat lembut', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'gula perang' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk kayu manis' }
        ]
      },
      {
        tajuk: 'Aising',
        bahan: [
          { qty: 120, unit: 'g', nama: 'gula aising' },
          { qty: 2, unit: 'sudu besar', nama: 'susu segar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Uli doh sampai licin dan anjal. Rehatkan sampai naik dua kali ganda.', minit: 75 },
      { tajuk: 'Canai', teks: 'Canai doh segi empat kira-kira 45×30 cm. Sapu mentega lembut rata, tabur gula perang + kayu manis.' },
      { tajuk: 'Gulung & potong', teks: 'Gulung ketat dari sisi panjang. Potong 12 dengan benang atau pisau tajam. Susun dalam loyang 9×13 inci berlapik.', petua: 'Benang jahit dililit dan ditarik memotong lebih kemas daripada pisau.' },
      { tajuk: 'Naik kedua', teks: 'Tutup dan biar kembang sampai bersentuhan.', minit: 30 },
      { tajuk: 'Bakar', teks: 'Bakar 180°C sampai keemasan.', minit: 22 },
      { tajuk: 'Aising', teks: 'Bancuh gula aising, susu dan vanila. Siram atas roll semasa masih suam.' }
    ],
    versiAnak: 'Sesuai untuk si 5 tahun. Untuk si 2 tahun, sekeping kecil tanpa aising.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'bun-burger',
    nama: 'Bun Burger Bijan Lembut',
    ringkasan: 'Bun burger buatan sendiri yang gebu dan sedikit manis dengan taburan bijan — tahan dipicit, tidak hancur bila disumbat patty.',
    kategori: 'bakeri',
    bakeri: 'roti',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['roti', 'yis', 'burger', 'bakar', 'tak pedas'],
    simpan: ROTI_SIMPAN,
    bahan: [
      {
        bahan: [
          { qty: 450, unit: 'g', nama: 'tepung roti' },
          { qty: 1, unit: 'paket', nama: 'yis segera', nota: '11 g', semakHalal: true },
          { qty: 30, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 220, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 40, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul — untuk sapu' },
          { qty: 2, unit: 'sudu besar', nama: 'bijan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Uli semua bahan doh (kecuali telur sapu & bijan) sampai licin dan anjal. Rehatkan sampai naik dua kali ganda.', minit: 75 },
      { tajuk: 'Bentuk', teks: 'Bahagi 8 (kira-kira 95 g). Bulatkan tegang, susun atas dulang berlapik jarak 5 cm, tekan sedikit dengan tapak tangan supaya leper.' },
      { tajuk: 'Naik kedua', teks: 'Tutup dan biar kembang.', minit: 40 },
      { tajuk: 'Bakar', teks: 'Sapu telur, tabur bijan. Bakar 190°C sampai perang keemasan.', minit: 15 },
      { tajuk: 'Sejukkan', teks: 'Tutup dengan kain bersih semasa menyejuk supaya kulit kekal lembut.' }
    ],
    versiAnak: 'Buat bun kecil (40 g) untuk "slider" anak — si 5 tahun suka burger saiz tangan sendiri.',
    amaran: ['Mengandungi gluten, telur, susu & bijan.'],
    petua: ['Hidang dengan Burger Daging Rumah atau ayam goreng dalam kategori Barat.']
  },
  {
    id: 'focaccia',
    nama: 'Focaccia Minyak Zaitun & Rosemary',
    ringkasan: 'Roti leper Itali yang rangup di luar dan berlubang lembut di dalam, dibanjiri minyak zaitun dan rosemary — doh tanpa uli, cuma lipat.',
    kategori: 'bakeri',
    bakeri: 'roti',
    negara: 'it',
    masa: 210,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['roti', 'yis', 'itali', 'tanpa uli', 'bakar', 'tak pedas'],
    simpan: { peti: 3, beku: 4, panaskan: 'Ketuhar 180°C 5 minit supaya rangup semula.', nota: 'Suhu bilik 1 hari.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung roti' },
          { qty: 7, unit: 'g', nama: 'yis segera', semakHalal: true },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 420, unit: 'ml', nama: 'air suam' },
          { qty: 6, unit: 'sudu besar', nama: 'minyak zaitun', nota: 'bahagi' },
          { qty: 2, unit: 'tangkai', nama: 'rosemary segar', nota: 'atau 1 st rosemary kering' },
          { qty: 10, unit: 'biji', nama: 'tomato ceri', nota: 'belah dua, pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam kasar', nota: 'untuk tabur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul', teks: 'Gaul tepung, yis, garam dan air suam dengan spatula sampai tiada tepung kering. Adunan memang melekit. Tutup.', minit: 5 },
      { tajuk: 'Lipat', teks: 'Setiap 30 minit, dengan tangan basah, tarik tepi doh ke atas dan lipat ke tengah (4 sisi). Ulang 3 kali.', minit: 90, petua: 'Lipatan menggantikan uli — doh jadi licin dan berlubang dengan sendirinya.' },
      { tajuk: 'Ke loyang', teks: 'Tuang 3 sb minyak zaitun dalam loyang 9×13 inci. Masukkan doh, balikkan supaya bersalut minyak, regang perlahan ke bucu. Biar naik.', minit: 60 },
      { tajuk: 'Lesung jari', teks: 'Panaskan ketuhar 220°C. Siram baki minyak, tekan jari sampai ke dasar di seluruh doh. Tabur rosemary, tomato ceri dan garam kasar.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai perang keemasan dan dasar rangup.', minit: 25 }
    ],
    versiAnak: 'Sesuai untuk semua anak — cicah sup. Kurangkan garam tabur untuk si 2 tahun.',
    amaran: ['Mengandungi gluten.']
  },
  {
    id: 'donat-gebu',
    nama: 'Donat Gebu Gula & Coklat',
    ringkasan: 'Donat yis yang lembut seperti kapas, digoreng keemasan dan disalut gula halus atau dicelup coklat — macam donat gerai pasar malam.',
    kategori: 'bakeri',
    bakeri: 'roti',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 15,
    tag: ['donat', 'yis', 'goreng', 'manis', 'minum petang', 'tak pedas'],
    simpan: { peti: 2, beku: 4, panaskan: 'Microwave 10 saat.', nota: 'Paling sedap hari yang sama.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung roti' },
          { qty: 1, unit: 'paket', nama: 'yis segera', nota: '11 g', semakHalal: true },
          { qty: 60, unit: 'g', nama: 'gula halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'kuning telur' },
          { qty: 250, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 50, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 1, unit: 'liter', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Salutan',
        bahan: [
          { qty: 100, unit: 'g', nama: 'gula halus', nota: 'untuk golek' },
          { qty: 150, unit: 'g', nama: 'coklat masakan', nota: 'cairkan, pilihan', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'taburan warna', nota: 'pilihan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Uli doh sampai sangat licin dan lembut. Rehatkan sampai naik dua kali ganda.', minit: 75 },
      { tajuk: 'Potong', teks: 'Canai setebal 1.5 cm. Terap dengan pemotong bulat 8 cm, tebuk tengah dengan penutup botol. Letak setiap donat atas segi empat kertas minyak.' },
      { tajuk: 'Naik kedua', teks: 'Tutup dan biar kembang sampai ringan bila disentuh.', minit: 30 },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak 170°C (api sederhana) bersama kertasnya — kertas tertanggal sendiri. Goreng 1 minit setiap sisi sampai keemasan dengan gelang putih di tengah.', minit: 15, petua: 'Minyak terlalu panas = luar perang, dalam mentah.' },
      { tajuk: 'Salut', teks: 'Golek dalam gula semasa suam, atau tunggu sejuk dan celup dalam coklat cair + taburan warna.' }
    ],
    versiAnak: 'Si 5 tahun suka hias dengan taburan warna. Si 2 tahun: separuh donat bergula sahaja.',
    amaran: ['Minyak panas — anak jauh dari dapur semasa menggoreng.', 'Mengandungi gluten, telur & susu.']
  },

  // ---------------- PASTRI, BROWNIES & MUFFIN ----------------
  {
    id: 'brownies-coklat',
    nama: 'Brownies Coklat Kerak Berkilat',
    ringkasan: 'Brownies padat dan "fudgy" dengan kerak nipis berkilat yang retak di atas — guna coklat masakan sebenar, satu mangkuk sahaja.',
    kategori: 'bakeri',
    bakeri: 'pastri',
    negara: 'us',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    tag: ['brownies', 'coklat', 'bakar', 'manis', 'satu mangkuk', 'tak pedas'],
    simpan: { peti: 7, beku: 8, nota: 'Suhu bilik 3 hari dalam bekas kedap.' },
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'coklat masakan', nota: 'cincang', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 250, unit: 'g', nama: 'gula halus' },
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'tepung gandum' },
          { qty: 30, unit: 'g', nama: 'serbuk koko' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 80, unit: 'g', nama: 'cip coklat', nota: 'pilihan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 175°C. Lapik loyang segi empat 8 inci dengan kertas minyak.' },
      { tajuk: 'Cairkan', teks: 'Cairkan coklat dan mentega secara double boil atau microwave (30 saat sekali, kacau). Biar suam.' },
      { tajuk: 'Gula & telur', teks: 'Masukkan gula, whisk 1 minit. Masukkan telur sebiji demi sebiji dan vanila, whisk kuat 2 minit sampai adunan berkilat dan pekat.', minit: 3, petua: 'Whisk kuat di sini yang menghasilkan kerak berkilat di atas.' },
      { tajuk: 'Tepung', teks: 'Ayak tepung, koko dan garam, kaup sekadar sebati. Masukkan cip coklat.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai tepi set dan tengah masih sedikit lembap — lidi keluar dengan serdak lembap.', minit: 25, petua: 'Terlebih bakar = brownies kering macam kek.' },
      { tajuk: 'Sejukkan', teks: 'Biar sejuk sepenuhnya dalam loyang (lebih baik sejukkan 1 jam dalam peti) sebelum dipotong 16.' }
    ],
    versiAnak: 'Sesuai untuk si 5 tahun — sepotong kecil. Si 2 tahun: secebis sahaja, tinggi gula & coklat.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'muffin-coklat',
    nama: 'Muffin Coklat Cip Gebu',
    ringkasan: 'Muffin coklat berkubah tinggi seperti di kafe, berinti cip coklat — gaul dua mangkuk, siap dalam 35 minit.',
    kategori: 'bakeri',
    bakeri: 'pastri',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    tag: ['muffin', 'coklat', 'bakar', 'manis', 'bekal', 'tak pedas'],
    simpan: { peti: 4, beku: 8, panaskan: 'Microwave 15 saat.', nota: 'Suhu bilik 2 hari.' },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 40, unit: 'g', nama: 'serbuk koko' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.5, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 180, unit: 'g', nama: 'gula halus' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 240, unit: 'ml', nama: 'susu segar' },
          { qty: 120, unit: 'ml', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'cip coklat', nota: 'bahagi', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 210°C. Susun 12 cawan kertas dalam dulang muffin.' },
      { tajuk: 'Kering', teks: 'Ayak tepung, koko, serbuk penaik, soda dan garam. Masukkan gula.' },
      { tajuk: 'Basah', teks: 'Whisk telur, susu, minyak dan vanila.' },
      { tajuk: 'Gaul', teks: 'Tuang basah ke kering, gaul dengan spatula hanya 10–12 kali sampai tiada tepung kering — adunan berketul tidak mengapa. Masukkan ⅔ cip coklat.', petua: 'Gaul terlalu lama = muffin keras & berlubang terowong.' },
      { tajuk: 'Bakar', teks: 'Isi cawan penuh sampai ke bibir, tabur baki cip coklat. Bakar 5 minit pada 210°C, kemudian turunkan ke 180°C tanpa buka pintu dan bakar lagi.', minit: 20, petua: 'Suhu tinggi di awal menolak muffin naik membentuk kubah.' }
    ],
    versiAnak: 'Sesuai untuk bekal si 5 tahun. Versi kurang manis untuk si 2 tahun: lihat Muffin Pisang Kurang Manis.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'scone-mentega',
    nama: 'Scone Mentega & Jem',
    ringkasan: 'Scone gaya Inggeris yang naik tinggi dan rapuh berlapis, dihidang suam dengan jem strawberi dan krim — minum petang yang ringkas.',
    kategori: 'bakeri',
    bakeri: 'pastri',
    negara: 'gb',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['scone', 'bakar', 'minum petang', 'manis', 'tak pedas'],
    simpan: { peti: 3, beku: 8, panaskan: 'Ketuhar 160°C 5 minit.', nota: 'Paling sedap hari yang sama.' },
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk penaik' },
          { qty: 40, unit: 'g', nama: 'gula halus' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 80, unit: 'g', nama: 'mentega', nota: 'sejuk dari peti, potong dadu', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 120, unit: 'ml', nama: 'susu segar', nota: 'sejuk' },
          { qty: 1, unit: 'sudu besar', nama: 'susu segar', nota: 'untuk sapu' },
          { qty: 6, unit: 'sudu besar', nama: 'jem strawberi', nota: 'untuk hidang', semakHalal: true },
          { qty: 100, unit: 'ml', nama: 'krim putar', nota: 'putar, untuk hidang', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia', teks: 'Panaskan ketuhar 210°C. Lapik dulang.' },
      { tajuk: 'Gosok mentega', teks: 'Campur tepung, serbuk penaik, gula dan garam. Gosok mentega sejuk dengan hujung jari sampai jadi seperti serdak roti.', minit: 5, petua: 'Mentega mesti sejuk — cebisan mentega yang cair dalam ketuhar menghasilkan lapisan.' },
      { tajuk: 'Doh', teks: 'Pukul telur dengan susu, tuang ke tepung dan gaul dengan garpu sekadar bercantum. Jangan uli.' },
      { tajuk: 'Terap', teks: 'Tepuk doh setebal 2.5 cm. Terap dengan pemotong bulat — tekan terus ke bawah, jangan pusing. Susun rapat atas dulang, sapu susu di atas.', petua: 'Memusing pemotong menutup tepi scone, nanti tak naik.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai naik tinggi dan atas keemasan.', minit: 13 },
      { tajuk: 'Hidang', teks: 'Belah scone suam, sapu jem dan krim putar.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun — tanpa jem untuk si 2 tahun.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'pai-epal',
    nama: 'Pai Epal Kayu Manis',
    ringkasan: 'Pai berkulit pastri mentega rapuh dengan inti epal berkayu manis yang lembut — dihidang suam dengan aiskrim vanila.',
    kategori: 'bakeri',
    bakeri: 'pastri',
    negara: 'us',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['pai', 'epal', 'kayu manis', 'pastri', 'bakar', 'manis', 'tak pedas'],
    simpan: { peti: 4, beku: 8, panaskan: 'Ketuhar 170°C 10 minit.', nota: 'Suhu bilik 1 hari.' },
    bahan: [
      {
        tajuk: 'Pastri',
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu besar', nama: 'gula halus' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 200, unit: 'g', nama: 'mentega', nota: 'sejuk, potong dadu', semakHalal: true },
          { qty: 6, unit: 'sudu besar', nama: 'air ais' },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul — untuk sapu' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'epal hijau', nota: 'kupas, hiris nipis — kira-kira 1 kg' },
          { qty: 100, unit: 'g', nama: 'gula perang' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 20, unit: 'g', nama: 'mentega', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pastri', teks: 'Gosok mentega sejuk ke dalam tepung, gula dan garam sampai ada cebisan sebesar kacang. Masukkan air ais sedikit-sedikit sampai doh bercantum. Bahagi 2, balut dan sejukkan.', minit: 30, petua: 'Jangan uli — cebisan mentega yang kelihatan menjadikan pastri berlapis rapuh.' },
      { tajuk: 'Inti', teks: 'Gaul epal dengan gula perang, kayu manis, tepung jagung dan jus lemon. Biar 15 minit.' },
      { tajuk: 'Lapik', teks: 'Panaskan ketuhar 200°C. Canai separuh pastri dan lapik pinggan pai 9 inci. Isi epal (tinggalkan jus berlebihan), letak cebisan mentega.' },
      { tajuk: 'Tutup', teks: 'Canai baki pastri, tutup pai atau potong jalur dan anyam. Rapatkan tepi dengan garpu. Toreh 4 lubang wap. Sapu telur.' },
      { tajuk: 'Bakar', teks: 'Bakar 200°C 20 minit, kemudian turunkan ke 180°C dan bakar sampai keemasan dan inti menggelegak di celah lubang.', minit: 50, petua: 'Tepi cepat hangus? Tutup tepi dengan jalur foil.' },
      { tajuk: 'Rehat', teks: 'Biar sejuk sekurang-kurangnya 1 jam supaya inti set sebelum dipotong.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun — potong epal kecil untuk si 2 tahun.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'tart-telur',
    nama: 'Tart Telur Kedai Dim Sum',
    ringkasan: 'Tart rapuh berinti kastard telur kuning berkilat yang licin dan bergoyang — macam tart telur kedai dim sum, tanpa minyak babi dalam pastri.',
    kategori: 'bakeri',
    bakeri: 'pastri',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 14,
    tag: ['tart', 'telur', 'kastard', 'dim sum', 'bakar', 'manis', 'tak pedas'],
    tukarHalal: [{ asal: 'Minyak babi (lard) dalam pastri tart', ganti: 'Mentega' }],
    simpan: { peti: 2, beku: 0, panaskan: 'Ketuhar 160°C 5 minit.', nota: 'Paling sedap suam pada hari yang sama.' },
    bahan: [
      {
        tajuk: 'Pastri',
        bahan: [
          { qty: 200, unit: 'g', nama: 'tepung gandum' },
          { qty: 40, unit: 'g', nama: 'gula aising' },
          { qty: 120, unit: 'g', nama: 'mentega', nota: 'sejuk, potong dadu', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 1, unit: 'sudu besar', nama: 'air ais' }
        ]
      },
      {
        tajuk: 'Inti kastard',
        bahan: [
          { qty: 80, unit: 'g', nama: 'gula halus' },
          { qty: 150, unit: 'ml', nama: 'air panas' },
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 100, unit: 'ml', nama: 'susu cair' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pastri', teks: 'Gosok mentega ke tepung dan gula aising, masukkan kuning telur dan air ais sampai bercantum jadi doh. Balut dan sejukkan.', minit: 30 },
      { tajuk: 'Sirap', teks: 'Larutkan gula dalam air panas. Biar sejuk sepenuhnya.', petua: 'Sirap panas akan memasak telur — kastard jadi berbintik.' },
      { tajuk: 'Kastard', teks: 'Pukul telur perlahan (jangan berbuih), masukkan sirap sejuk, susu cair dan vanila. Tapis 2 kali.' },
      { tajuk: 'Lapik acuan', teks: 'Panaskan ketuhar 200°C. Ambil doh sebesar guli, tekan nipis ke dalam acuan tart atau dulang muffin mini sampai naik sedikit melebihi bibir.' },
      { tajuk: 'Bakar', teks: 'Isi kastard 90% penuh. Bakar 200°C 10 minit, kemudian turunkan ke 170°C dan bakar sampai kastard set tetapi masih bergoyang sedikit di tengah.', minit: 20, petua: 'Kastard mengembung? Buka pintu ketuhar sedikit 10 saat untuk turunkan suhu.' },
      { tajuk: 'Sejuk', teks: 'Biar 10 minit sebelum dikeluarkan dari acuan.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun — kastard lembut. Pastikan kastard masak sepenuhnya untuk si kecil.',
    amaran: ['Mengandungi gluten, telur & susu.']
  },
  {
    id: 'pai-ayam',
    nama: 'Pai Ayam Cendawan',
    ringkasan: 'Pai pastri mentega berinti ayam dan cendawan dalam sos putih berkrim dengan kentang dan lobak — hidangan kenduri kecil yang mengenyangkan.',
    kategori: 'bakeri',
    bakeri: 'pastri',
    masa: 100,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['pai', 'ayam', 'pastri', 'bakar', 'tak pedas'],
    tukarHalal: [{ asal: 'Bacon / wain putih dalam inti', ganti: 'Tiada — guna stok ayam & sedikit lada hitam' }],
    simpan: { peti: 3, beku: 4, panaskan: 'Ketuhar 180°C 15 minit (bukan microwave, nanti pastri lembik).' },
    bahan: [
      {
        tajuk: 'Pastri',
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 200, unit: 'g', nama: 'mentega', nota: 'sejuk, potong dadu', semakHalal: true },
          { qty: 6, unit: 'sudu besar', nama: 'air ais' },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul — untuk sapu' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi ayam', nota: 'dadu kecil' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'dadu' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 150, unit: 'g', nama: 'cendawan butang', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'kentang', nota: 'dadu kecil' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'dadu kecil' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis', nota: 'beku' },
          { qty: 30, unit: 'g', nama: 'mentega', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 300, unit: 'ml', nama: 'stok ayam' },
          { qty: 150, unit: 'ml', nama: 'susu segar' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pastri', teks: 'Gosok mentega sejuk ke dalam tepung dan garam, masukkan air ais sampai bercantum. Bahagi 2 (⅔ dan ⅓), balut dan sejukkan.', minit: 30 },
      { tajuk: 'Tumis', teks: 'Cairkan mentega, tumis bawang besar dan bawang putih. Masukkan ayam, masak sampai berubah warna. Masukkan cendawan, kentang dan lobak.', minit: 8 },
      { tajuk: 'Sos putih', teks: 'Tabur tepung, kacau 1 minit. Masukkan stok dan susu sedikit-sedikit sambil dikacau. Reneh sampai pekat dan kentang empuk. Masukkan kacang pis, garam dan lada. Sejukkan sepenuhnya.', minit: 12, petua: 'Inti panas akan mencairkan pastri — tunggu sejuk.' },
      { tajuk: 'Pasang', teks: 'Panaskan ketuhar 200°C. Canai ⅔ pastri, lapik pinggan pai 9 inci. Isi inti, tutup dengan baki pastri, rapatkan tepi dan toreh lubang wap. Sapu telur.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai keemasan.', minit: 35 },
      { tajuk: 'Rehat', teks: 'Biar 10 minit sebelum dipotong.' }
    ],
    versiAnak: 'Tak pedas — sesuai untuk si 2 & 5 tahun. Kurangkan lada hitam untuk anak.',
    amaran: ['Mengandungi gluten, telur & susu.'],
    petua: ['Pai mini: guna dulang muffin, bakar 25 minit — mudah dibawa bekal.']
  }
];
