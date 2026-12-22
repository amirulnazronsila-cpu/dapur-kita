import type { Resepi } from '../types';

// Fasa 20: Greek & Turki. Masakan Turki kebanyakannya sudah halal; masakan Greek
// biasanya guna babi atau wain — di sini diganti ayam, daging lembu atau kambing.
const KEJU_HALAL = 'Keju feta & keju import lain — pilih yang berlogo halal. Feta tulen dibuat dari susu kambing/biri-biri.';

export const GREEK_TURKI: Resepi[] = [
  {
    id: 'souvlaki-ayam',
    nama: 'Souvlaki Ayam dengan Pita & Tzatziki',
    ringkasan: 'Ayam diperap lemon, bawang putih dan oregano, dicucuk dan dipanggang, dibalut dalam roti pita lembut bersama sos yogurt timun tzatziki.',
    kategori: 'greek-turki',
    negara: 'gr',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'panggang', 'budak suka', 'tak pedas', 'bekal'],
    tukarHalal: [{ asal: 'Souvlaki daging babi (paling biasa di Greece)', ganti: 'Peha ayam tanpa tulang' }],
    bahan: [
      {
        tajuk: 'Ayam perap',
        bahan: [
          { qty: 600, unit: 'g', nama: 'peha ayam tanpa tulang', nota: 'potong 3 cm' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 2, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Tzatziki',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'yogurt Greek atau yogurt asli pekat' },
          { qty: 0.5, unit: 'biji', nama: 'timun', nota: 'parut, perah airnya' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu teh', nama: 'jus lemon' },
          { qty: 1, unit: 'sudu besar', nama: 'daun pudina atau dill', nota: 'cincang' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'roti pita atau roti naan' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'hiris' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar ungu', nota: 'hiris nipis' },
          { qty: 1, unit: 'genggam', nama: 'daun salad' },
          { nama: 'lidi sate atau pencucuk besi' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan semua bahan perapan. Tutup dan simpan dalam peti sejuk.', minit: 30, petua: 'Boleh perap semalaman — lagi lembut dan meresap.' },
      { tajuk: 'Tzatziki', teks: 'Parut timun, bungkus dalam kain dan perah sampai kering. Gaul dengan yogurt, bawang putih, minyak zaitun, lemon, herba dan garam. Sejukkan.', petua: 'Timun yang tak diperah akan buat sos cair.' },
      { tajuk: 'Cucuk', teks: 'Rendam lidi kayu dalam air 15 minit. Cucuk ayam 5–6 ketul setiap lidi.' },
      { tajuk: 'Panggang', teks: 'Panggang atas pemanggang, kuali gril atau dalam oven 220°C sampai keemasan dan masak, pusing sekali-sekala.', minit: 12 },
      { tajuk: 'Panaskan pita', teks: 'Panaskan roti pita dalam kuali kering 30 saat setiap sisi sampai lembut.' },
      { tajuk: 'Balut', teks: 'Sapu tzatziki atas pita, letak ayam, tomato, bawang dan salad. Gulung dan balut bahagian bawah dengan kertas.' }
    ],
    versiAnak: 'Tak pedas. Untuk anak 2 tahun, keluarkan ayam dari lidi dan potong kecil; tzatziki tanpa bawang putih mentah lebih lembut.',
    amaran: ['Lidi tajam — keluarkan ayam dari lidi sebelum beri kepada anak kecil.'],
    petua: ['Tzatziki juga sedap sebagai cicah kentang goreng dan sayur mentah.']
  },
  {
    id: 'gyros-daging',
    nama: 'Gyros Daging (Versi Kuali)',
    ringkasan: 'Daging lembu dan kambing kisar berempah dibentuk jadi roti daging, dibakar, kemudian dihiris nipis dan digoreng garing — rasa doner/gyros kedai tanpa alat pemutar.',
    kategori: 'greek-turki',
    negara: 'gr',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 5,
    tag: ['daging', 'kambing', 'oven', 'bekal'],
    tukarHalal: [{ asal: 'Gyros babi (Greece)', ganti: 'Campuran daging lembu & kambing kisar' }],
    bahan: [
      {
        tajuk: 'Daging gyros',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 250, unit: 'g', nama: 'daging kambing kisar', nota: 'atau tambah lembu' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'parut, perah airnya' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 2, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'kayu manis serbuk' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 5, unit: 'keping', nama: 'roti pita' },
          { qty: 1, unit: 'cawan', nama: 'tzatziki atau sos yogurt bawang putih' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'dadu' },
          { qty: 1, unit: 'biji', nama: 'bawang besar ungu', nota: 'hiris nipis' },
          { qty: 2, unit: 'cawan', nama: 'kentang goreng', nota: 'pilihan, gaya Greece' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul & uli', teks: 'Masukkan semua bahan daging gyros dalam mangkuk besar. Uli dengan tangan 3–4 minit sampai daging jadi melekit seperti doh.', petua: 'Uli lama = tekstur padat yang boleh dihiris nipis seperti gyros kedai. Pemproses makanan pun boleh.' },
      { tajuk: 'Bentuk', teks: 'Tekan daging ke dalam loyang roti (loaf) atau bentuk jadi roti panjang atas dulang berlapik kertas.' },
      { tajuk: 'Bakar', teks: 'Bakar 175°C sampai masak di tengah. Buang air dan lemak yang keluar.', minit: 50 },
      { tajuk: 'Rehat & hiris', teks: 'Rehat 10 minit, kemudian hiris senipis mungkin.', minit: 10 },
      { tajuk: 'Garingkan', teks: 'Goreng hirisan dalam kuali panas dengan sedikit minyak sampai tepinya garing.', minit: 4, petua: 'Langkah ini yang buat rasa seperti dipanggang di pemutar.' },
      { tajuk: 'Hidang', teks: 'Isi pita dengan tzatziki, daging garing, tomato, bawang dan beberapa batang kentang goreng. Gulung.' }
    ],
    versiAnak: 'Tak pedas. Hiris daging kecil dan hidang dengan nasi atau roti untuk anak 2 tahun.',
    simpan: { peti: 4, beku: 8, panaskan: 'Hiris dan goreng dalam kuali sampai garing.' }
  },
  {
    id: 'moussaka',
    nama: 'Moussaka',
    ringkasan: 'Lapisan terung goreng, sos daging kisar berempah kayu manis dan sos putih tebal yang dibakar keemasan — lasagna Greece tanpa pasta.',
    kategori: 'greek-turki',
    negara: 'gr',
    masa: 120,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 8,
    tag: ['daging', 'terung', 'oven', 'kenduri', 'tak pedas'],
    tukarHalal: [{ asal: 'Wain merah dalam sos daging', ganti: 'Stok daging + 1 sudu besar cuka epal' }],
    bahan: [
      {
        tajuk: 'Terung & kentang',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'terung panjang besar', nota: 'hiris panjang 1 cm' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'hiris bulat 5 mm' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sos daging',
        bahan: [
          { qty: 600, unit: 'g', nama: 'daging lembu atau kambing kisar' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 1, unit: 'tin', nama: 'tomato hancur dalam tin (400 g)' },
          { qty: 0.5, unit: 'cawan', nama: 'stok daging' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka epal' },
          { qty: 1, unit: 'batang', nama: 'kayu manis', nota: 'atau 0.5 sudu teh serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Sos putih',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'mentega' },
          { qty: 5, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 3, unit: 'cawan', nama: 'susu segar' },
          { qty: 2, unit: 'biji', nama: 'kuning telur' },
          { qty: 0.5, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Garamkan terung', teks: 'Tabur garam atas hirisan terung dan biar 20 minit. Lap air yang keluar.', minit: 20, petua: 'Ini buang rasa pahit dan kurangkan minyak yang diserap.' },
      { tajuk: 'Bakar terung & kentang', teks: 'Sapu minyak zaitun pada terung dan kentang, susun atas dulang dan bakar 200°C sampai lembut dan keperangan. (Lebih ringan dari menggoreng.)', minit: 25 },
      { tajuk: 'Sos daging', teks: 'Perangkan daging kisar. Masukkan bawang besar dan bawang putih, masak sampai lembut. Masukkan pes tomato, tomato tin, stok, cuka, kayu manis, oregano, garam dan lada. Reneh sampai pekat dan hampir kering.', minit: 30 },
      { tajuk: 'Sos putih', teks: 'Cairkan mentega, masukkan tepung, kacau 1 minit. Pukul masuk susu sedikit-sedikit dan masak sampai pekat. Tutup api, pukul masuk kuning telur, separuh keju, pala dan garam.', minit: 10, petua: 'Sos putih moussaka lebih pekat dari lasagna — supaya berdiri tegak bila dipotong.' },
      { tajuk: 'Susun', teks: 'Dalam bekas pembakar: lapisan kentang, separuh terung, semua sos daging, baki terung, kemudian sos putih. Tabur baki keju.' },
      { tajuk: 'Bakar', teks: 'Bakar 180°C sampai atas perang keemasan.', minit: 45 },
      { tajuk: 'Rehat', teks: 'Rehatkan sekurang-kurangnya 30 minit sebelum dipotong — kalau tidak, lapisan akan runtuh.', minit: 30 }
    ],
    versiAnak: 'Tak pedas; kayu manis memberi rasa manis lembut. Potong kecil untuk anak 2 tahun.',
    petua: [KEJU_HALAL],
    simpan: { peti: 3, beku: 8, panaskan: 'Oven 170°C bertutup 25 minit.' }
  },
  {
    id: 'spanakopita',
    nama: 'Spanakopita (Pai Bayam & Keju)',
    ringkasan: 'Lapisan kulit filo yang rangup bersepai, berisi bayam, daun bawang dan keju feta. Sedap sebagai minum petang atau makan tengah hari ringan.',
    kategori: 'greek-turki',
    negara: 'gr',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['sayur', 'keju', 'oven', 'minum petang', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daun bayam', nota: 'cuci, potong kasar' },
          { qty: 1, unit: 'ikat', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 200, unit: 'g', nama: 'keju feta', nota: 'hancurkan', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'keju kotej atau ricotta', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'daun dill atau pasli', nota: 'cincang' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 12, unit: 'keping', nama: 'kulit pastri filo', nota: 'cairkan dari beku', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'mentega cair', nota: 'campur 2 sudu besar minyak zaitun' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Layukan bayam', teks: 'Tumis bawang besar dalam minyak zaitun sampai lembut. Masukkan bayam sedikit demi sedikit sampai layu. Masukkan daun bawang.', minit: 8 },
      { tajuk: 'Perah kering', teks: 'Toskan bayam dan perah sekuat-kuatnya sampai tiada air lagi. Biar sejuk.', petua: 'Bayam berair = dasar pai lembik. Perah sungguh-sungguh.' },
      { tajuk: 'Inti', teks: 'Gaul bayam dengan feta, keju kotej, telur, herba, pala dan lada. Feta sudah masin — rasa dulu sebelum tambah garam.' },
      { tajuk: 'Lapisan bawah', teks: 'Sapu loyang 23 x 33 cm dengan mentega. Letak sekeping filo, sapu mentega, ulang sampai 6 lapis.', petua: 'Tutup baki filo dengan kain lembap — filo cepat kering dan retak.' },
      { tajuk: 'Isi & tutup', teks: 'Ratakan inti. Tutup dengan 6 lapis filo lagi, sapu mentega setiap lapis. Selitkan tepi ke dalam.' },
      { tajuk: 'Torehkan', teks: 'Toreh lapisan atas jadi 8–12 segi empat (jangan sampai dasar) supaya senang dipotong selepas masak.' },
      { tajuk: 'Bakar', teks: 'Bakar 180°C sampai keemasan dan rangup.', minit: 45 },
      { tajuk: 'Rehat', teks: 'Rehat 10 minit, potong ikut torehan.', minit: 10 }
    ],
    versiAnak: 'Anak-anak suka bunyi rangup filo. Pastikan telur dalam inti masak penuh. Kurangkan feta untuk anak 2 tahun (masin).',
    petua: [KEJU_HALAL, 'Tiada filo? Guna kulit pastri puff beku — rasa berbeza sedikit tetapi tetap sedap.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Oven 180°C 10–15 minit supaya rangup semula (bukan ketuhar gelombang mikro).' }
  },
  {
    id: 'kofte-kebab',
    nama: 'Köfte Kebab Turki',
    ringkasan: 'Daging kambing dan lembu kisar berempah dibentuk memanjang pada lidi dan dipanggang, dihidang dengan nasi mentega, salad bawang sumac dan yogurt.',
    kategori: 'greek-turki',
    negara: 'tr',
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['daging', 'kambing', 'panggang', 'aidiladha'],
    bahan: [
      {
        tajuk: 'Köfte',
        bahan: [
          { qty: 300, unit: 'g', nama: 'daging kambing kisar' },
          { qty: 300, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'parut, perah airnya' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 3, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang halus' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'cili kering kepingan (pul biber)', nota: 'kurangkan untuk anak' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Salad bawang & hidang',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'bawang besar ungu', nota: 'hiris nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'sumac', nota: 'atau perahan lemon + paprika' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong baji' },
          { qty: 2, unit: 'biji', nama: 'cili hijau besar', nota: 'panggang sekali' },
          { qty: 1, unit: 'cawan', nama: 'yogurt asli', nota: 'campur sedikit garam & bawang putih' },
          { qty: 4, unit: 'cawan', nama: 'nasi putih atau nasi pilaf mentega' },
          { nama: 'lidi sate leper atau pencucuk besi' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul', teks: 'Gaul semua bahan köfte dan uli 3 minit sampai melekit. Sejukkan 20 minit.', minit: 20, petua: 'Daging sejuk dan melekit = köfte tak jatuh dari lidi.' },
      { tajuk: 'Bentuk', teks: 'Bahagi 8. Dengan tangan basah, picit setiap bahagian memanjang mengelilingi lidi, kira-kira 12 cm, dan tekan dengan jari supaya ada lekuk.' },
      { tajuk: 'Panggang', teks: 'Panggang atas bara, kuali gril atau gril oven (api tinggi) sampai perang di luar dan masak di dalam, pusing 2–3 kali. Panggang tomato dan cili hijau sekali.', minit: 10 },
      { tajuk: 'Salad bawang', teks: 'Ramas bawang ungu dengan secubit garam, kemudian gaul sumac dan pasli.' },
      { tajuk: 'Hidang', teks: 'Susun köfte atas nasi, dengan salad bawang, tomato dan cili panggang, serta yogurt.' }
    ],
    versiAnak: 'Asingkan adunan untuk anak sebelum masukkan cili kepingan. Keluarkan dari lidi dan potong kecil.',
    amaran: ['Lidi tajam — keluarkan daging dari lidi sebelum beri kepada anak.'],
    petua: ['Sesuai untuk daging korban Aidiladha — guna bahagian berlemak sedikit supaya köfte tak kering.']
  },
  {
    id: 'menemen',
    nama: 'Menemen (Telur Tomato Turki)',
    ringkasan: 'Sarapan Turki — tomato dan lada dimasak dengan minyak zaitun sampai berjem, kemudian telur dikacau lembut. Dicicah roti. Siap 20 minit.',
    kategori: 'greek-turki',
    negara: 'tr',
    masa: 20,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 3,
    tag: ['telur', 'sarapan', 'satu kuali', 'murah', '20 minit'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun atau mentega' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'dadu, pilihan' },
          { qty: 2, unit: 'biji', nama: 'cili hijau besar atau lada benggala hijau', nota: 'hiris' },
          { qty: 4, unit: 'biji', nama: 'tomato masak ranum', nota: 'parut atau dadu halus' },
          { qty: 5, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'cili kering kepingan atau paprika' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 2, unit: 'sudu besar', nama: 'keju feta', nota: 'pilihan', semakHalal: true },
          { nama: 'roti bagel, roti Perancis atau roti biasa' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lembutkan lada', teks: 'Panaskan minyak dalam kuali. Masak bawang dan cili hijau sampai lembut.', minit: 4 },
      { tajuk: 'Masak tomato', teks: 'Masukkan tomato dan garam. Masak sampai air tomato kering dan jadi seperti sos pekat.', minit: 8, petua: 'Tomato yang betul-betul ranum memberi rasa manis — tak perlu gula.' },
      { tajuk: 'Masukkan telur', teks: 'Pecahkan telur terus ke dalam kuali. Kacau perlahan dan jarang-jarang supaya telur masak berketul lembut dalam sos.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Tutup api bila telur masak (untuk anak, masak penuh). Tabur cili kepingan, lada hitam dan feta. Hidang terus dari kuali dengan roti.' }
    ],
    versiAnak: 'Asingkan bahagian anak sebelum tabur cili kepingan. Guna lada benggala hijau (tak pedas) gantikan cili hijau.'
  },
  {
    id: 'baklava',
    nama: 'Baklava',
    ringkasan: 'Lapisan kulit filo nipis bermentega dengan kacang pistachio dan walnut, dibakar rangup kemudian disiram sirap gula lemon. Manisan kenduri Turki.',
    kategori: 'greek-turki',
    negara: 'tr',
    masa: 120,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 24,
    tag: ['manis', 'oven', 'raya', 'kenduri'],
    bahan: [
      {
        tajuk: 'Baklava',
        bahan: [
          { qty: 450, unit: 'g', nama: 'kulit pastri filo', nota: 'cairkan dari beku', semakHalal: true },
          { qty: 200, unit: 'g', nama: 'mentega tanpa garam', nota: 'cairkan (atau minyak sapi)' },
          { qty: 2, unit: 'cawan', nama: 'kacang pistachio dan walnut', nota: 'cincang halus' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'kayu manis serbuk' }
        ]
      },
      {
        tajuk: 'Sirap',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'gula' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 2, unit: 'sudu besar', nama: 'madu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap dulu', teks: 'Rebus gula dan air sampai larut, reneh 10 minit. Masukkan lemon dan madu. Biar SEJUK sepenuhnya.', minit: 12, petua: 'Peraturan baklava: sirap sejuk atas baklava panas (atau sebaliknya). Kalau kedua-dua panas, baklava jadi lembik.' },
      { tajuk: 'Inti kacang', teks: 'Gaul kacang cincang dengan gula dan kayu manis.' },
      { tajuk: 'Lapisan bawah', teks: 'Sapu loyang 23 x 33 cm dengan mentega. Susun 10 keping filo, sapu mentega pada setiap keping.', petua: 'Tutup filo yang belum guna dengan kain lembap.' },
      { tajuk: 'Kacang & lapisan tengah', teks: 'Tabur separuh kacang. Susun 6 keping filo bermentega. Tabur baki kacang.' },
      { tajuk: 'Lapisan atas', teks: 'Susun baki filo (10 keping), sapu mentega pada setiap satu. Sapu banyak mentega pada lapisan paling atas.' },
      { tajuk: 'Potong sebelum bakar', teks: 'Dengan pisau tajam, potong sampai ke dasar jadi bentuk berlian atau segi empat.', petua: 'Filo yang sudah dibakar tidak boleh dipotong kemas — potong sekarang.' },
      { tajuk: 'Bakar', teks: 'Bakar 170°C sampai keemasan dalam dan rangup.', minit: 50 },
      { tajuk: 'Siram sirap', teks: 'Sebaik keluar oven, siram sirap sejuk perlahan-lahan atas semua potongan. Akan berbunyi berdesir.' },
      { tajuk: 'Rehat', teks: 'Biar tanpa tutup sekurang-kurangnya 4 jam (lebih baik semalaman) supaya sirap meresap.', minit: 240 }
    ],
    amaran: ['Kacang — alahan. Kacang cincang halus boleh menyebabkan tercekik pada anak bawah 4 tahun; beri secubit kecil sahaja dan pantau.'],
    petua: ['Simpan dalam bekas TANPA ditutup rapat pada suhu bilik sampai 1 minggu — dalam peti sejuk filo jadi lembik.'],
    simpan: { bilik: '7 hari', peti: 0, beku: 0, nota: 'Guna bekas yang tidak bertutup rapat supaya filo kekal rangup.' }
  }
];
