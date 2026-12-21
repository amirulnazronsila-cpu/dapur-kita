import type { Resepi } from '../types';

// Fasa 21A: Makanan Laut. Semua hidupan laut halal dimakan.
// Belacan, sos tiram, kicap, udang kering & serbuk perasa: semak logo halal JAKIM.

const ALAHAN = 'Udang, ketam, sotong & kerang ialah punca alahan makanan yang biasa. Kenalkan kepada anak sedikit dahulu, dan berhenti jika muncul ruam, bengkak bibir atau muntah.';
const KERANG = 'Kerang dan lala mesti dimasak sampai cangkerang terbuka dan isinya masak sepenuhnya — kerang separuh masak boleh membawa hepatitis A dan keracunan makanan. Buang yang tidak terbuka.';
const SIMPAN_LAUT = { peti: 2, beku: 0, panaskan: 'Panaskan sekali sahaja, dalam kuali dengan sedikit air, sampai benar-benar panas.', nota: 'Makanan laut yang dimasak cepat liat bila dipanaskan berulang kali — masak secukupnya.' };

export const LAUT: Resepi[] = [
  {
    id: 'udang-masak-lemak-nenas',
    nama: 'Udang Masak Lemak Nenas',
    ringkasan: 'Udang segar dalam kuah santan kuning berkunyit dan cili padi, dengan nenas yang masam-manis — lauk kampung yang menyelerakan dengan nasi panas.',
    kategori: 'laut',
    masa: 35,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['udang', 'masak lemak', 'santan', 'nenas', 'lauk kampung'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup', nota: 'atau 1 sudu teh serbuk kunyit' },
          { qty: 8, unit: 'biji', nama: 'cili padi' },
          { qty: 1, unit: 'batang', nama: 'serai' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 500, unit: 'g', nama: 'udang sederhana', nota: 'buang sungut, belah belakang & buang urat' },
          { qty: 0.25, unit: 'biji', nama: 'nenas', nota: 'kira-kira 250 g, potong kiub' },
          { qty: 400, unit: 'ml', nama: 'santan pekat' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul, pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar semua bahan kisar dengan sedikit air sampai halus.' },
      { tajuk: 'Rebus nenas', teks: 'Masukkan bahan kisar, air, nenas dan asam keping ke dalam periuk. Didihkan dan reneh supaya nenas lembut.', minit: 8 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan daun kunyit. Kacau perlahan sampai mendidih kecil (jangan biar santan pecah).', minit: 5, petua: 'Kacau dari bawah ke atas dan jangan tutup periuk supaya santan tidak pecah minyak.' },
      { tajuk: 'Udang', teks: 'Masukkan udang, garam dan gula. Masak 3–4 minit sahaja sampai udang bertukar merah dan melengkung.', minit: 4, petua: 'Udang terlebih masak jadi liat — tutup api sebaik semua bertukar warna.' }
    ],
    versiAnak: 'Senduk kuah dan udang untuk anak sebelum menambah cili padi (kisar cili berasingan dan masuk selepas itu). Buang kulit udang dan potong kecil untuk si 2 tahun.',
    amaran: [ALAHAN]
  },
  {
    id: 'udang-butter',
    nama: 'Udang Butter Berempah',
    ringkasan: 'Udang goreng disalut sos mentega, daun kari, cili padi dan susu cair dengan "benang" telur yang gebu — lauk istimewa kedai makan Cina-Muslim.',
    kategori: 'laut',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['udang', 'mentega', 'daun kari', 'lauk istimewa'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Udang',
        bahan: [
          { qty: 500, unit: 'g', nama: 'udang besar', nota: 'kekalkan kulit atau kupas, belah belakang' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos butter',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'mentega', semakHalal: true },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'tangkai', nama: 'daun kari' },
          { qty: 4, unit: 'biji', nama: 'cili padi', nota: 'hiris, pilihan' },
          { qty: 0.5, unit: 'cawan', nama: 'susu cair' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'kuning telur', nota: 'pukul' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Salut udang', teks: 'Gaul udang dengan garam dan tepung jagung.' },
      { tajuk: 'Goreng', teks: 'Goreng udang dalam minyak panas 2 minit sampai merah dan garing di luar. Toskan.', minit: 3 },
      { tajuk: 'Benang telur', teks: 'Cairkan mentega dalam kuali api perlahan. Tuang kuning telur sedikit demi sedikit sambil dikacau laju dengan garpu/penyepit supaya jadi benang halus kuning.', minit: 3, petua: 'Api mesti perlahan dan tangan mesti laju — itu rahsia "egg floss" yang gebu.' },
      { tajuk: 'Tumis', teks: 'Masukkan bawang putih, daun kari dan cili padi. Tumis sampai daun kari rangup dan wangi.', minit: 2 },
      { tajuk: 'Satukan', teks: 'Masukkan susu cair, gula dan garam; kacau sampai sedikit pekat. Masukkan udang, gaul cepat sampai bersalut dan hidang segera.', minit: 2 }
    ],
    versiAnak: 'Tinggalkan cili padi — rasa lemak manis ini memang digemari kanak-kanak. Kupas udang untuk anak.',
    amaran: [ALAHAN],
    petua: ['Ganti udang dengan isi ayam atau sotong untuk versi lain.']
  },
  {
    id: 'udang-goreng-garam-lada',
    nama: 'Udang Goreng Garam & Lada',
    ringkasan: 'Udang goreng rangup ditumis dengan bawang putih, cili, daun bawang, garam dan lada sulah — mudah, kering dan sangat wangi.',
    kategori: 'laut',
    masa: 25,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['udang', 'goreng', 'lada', 'cina muslim', '20 minit'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'udang sederhana', nota: 'gunting sungut, kekalkan kulit' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih', nota: 'cincang halus' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'hiris, pilihan' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'tumbuk kasar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Keringkan & salut', teks: 'Lap udang sampai kering dengan tisu, kemudian gaul dengan tepung jagung.', petua: 'Udang basah = minyak memercik dan salutan tidak rangup.' },
      { tajuk: 'Goreng', teks: 'Goreng udang dalam minyak panas 2–3 minit sampai kulit rangup. Toskan.', minit: 3 },
      { tajuk: 'Campur perasa', teks: 'Campur garam, lada hitam, lada putih dan gula dalam mangkuk kecil.' },
      { tajuk: 'Tumis', teks: 'Buang minyak, tinggalkan 1 sudu besar. Tumis bawang putih sampai keemasan, masukkan cili. Masukkan udang dan tabur campuran perasa; gaul 1 minit. Tabur daun bawang dan angkat.', minit: 3 }
    ],
    versiAnak: 'Asingkan beberapa ekor udang goreng sebelum ditumis dengan cili & lada. Kupas kulit untuk anak.',
    amaran: [ALAHAN],
    petua: ['Kulit udang yang digoreng rangup boleh dimakan dan kaya kalsium — buang kepalanya sahaja jika tak suka.']
  },
  {
    id: 'udang-sambal-petai',
    nama: 'Udang Sambal Petai',
    ringkasan: 'Udang dan petai dalam sambal cili kering yang garau, masam-manis dengan asam jawa — lauk wajib di kedai nasi campur.',
    kategori: 'laut',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    tag: ['udang', 'petai', 'sambal', 'nasi campur'],
    simpan: { peti: 3, beku: 4, panaskan: 'Panaskan dalam kuali sampai berbuih.', nota: 'Sambal boleh dibekukan tanpa udang — tumis udang segar bila hendak makan.' },
    bahan: [
      {
        tajuk: 'Sambal',
        bahan: [
          { qty: 20, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 500, unit: 'g', nama: 'udang sederhana', nota: 'kupas, tinggal ekor' },
          { qty: 2, unit: 'papan', nama: 'petai', nota: 'kira-kira 1 cawan biji, belah dua' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar cili kering, bawang merah, bawang putih dan belacan dengan sedikit air.' },
      { tajuk: 'Tumis sambal', teks: 'Tumis kisaran dalam minyak api sederhana sampai garau dan minyak terpisah.', minit: 15, petua: 'Sambal yang tak cukup masak akan pahit dan "mentah". Sabar sampai minyak naik ke permukaan.' },
      { tajuk: 'Perasakan', teks: 'Masukkan air asam, gula, garam dan bawang besar. Masak 3 minit.', minit: 3 },
      { tajuk: 'Udang & petai', teks: 'Masukkan petai dan udang. Gaul dan masak 3–4 minit sampai udang masak. Rasa dan angkat.', minit: 4 }
    ],
    versiAnak: 'Terlalu pedas untuk anak. Goreng beberapa ekor udang dengan sedikit kicap manis secara berasingan.',
    amaran: [ALAHAN],
    petua: ['Tiada petai? Ganti dengan terung, kacang buncis atau telur rebus.']
  },
  {
    id: 'sotong-goreng-tepung',
    nama: 'Sotong Goreng Tepung',
    ringkasan: 'Cincin sotong bersalut tepung berempah yang rangup, dicicah sos cili atau mayonis — snek dan lauk yang tidak pernah tinggal.',
    kategori: 'laut',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sotong', 'goreng tepung', 'calamari', 'snek', 'tak pedas'],
    simpan: { peti: 1, beku: 0, panaskan: 'Air fryer 180°C 3 minit untuk kembalikan rangup.', nota: 'Paling sedap dimakan terus.' },
    bahan: [
      {
        tajuk: 'Sotong',
        bahan: [
          { qty: 500, unit: 'g', nama: 'sotong', nota: 'bersihkan, potong bulat 1 cm' },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar', nota: 'untuk rendam — jadikan lembut' },
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Salutan',
        bahan: [
          { qty: 0.75, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili', nota: 'atau paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk bawang putih', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Cicah',
        bahan: [{ qty: 4, unit: 'sudu besar', nama: 'sos cili' }]
      }
    ],
    langkah: [
      { tajuk: 'Rendam', teks: 'Rendam cincin sotong dalam susu 15 minit (dalam peti sejuk). Ini menjadikan sotong lembut, tidak liat.', minit: 15 },
      { tajuk: 'Campur salutan', teks: 'Campur semua bahan salutan dalam bekas.' },
      { tajuk: 'Salut', teks: 'Toskan sotong (jangan lap), terus golek dalam tepung sampai bersalut rata. Ketuk lebihan tepung.' },
      { tajuk: 'Goreng', teks: 'Goreng berkelompok dalam minyak panas (180°C) 1½–2 minit sahaja sampai keemasan. Toskan atas rak dawai.', minit: 2, petua: 'Lebih 2 minit = sotong liat seperti getah. Goreng cepat, api besar.' }
    ],
    versiAnak: 'Sesuai untuk si 5 tahun (potong kecil). Untuk si 2 tahun, sotong mungkin terlalu kenyal — potong halus atau beri yang paling lembut sahaja.',
    amaran: [ALAHAN, 'Sotong yang kenyal boleh menyebabkan tercekik pada kanak-kanak bawah 4 tahun — potong kecil.'],
    petua: ['Air fryer: sembur minyak, 200°C 8 minit, terbalikkan separuh masa.']
  },
  {
    id: 'sotong-sambal',
    nama: 'Sotong Masak Sambal',
    ringkasan: 'Sotong segar dalam sambal tumis merah yang manis-masam — isi nasi lemak yang paling dirindui.',
    kategori: 'laut',
    masa: 40,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['sotong', 'sambal', 'nasi lemak'],
    simpan: { peti: 2, beku: 0, panaskan: 'Panaskan sekejap dalam kuali.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'sotong', nota: 'bersihkan, potong bulat atau kelar' },
          { qty: 1, unit: 'cawan', nama: 'sambal tumis', nota: 'sudah dimasak — lihat Sambal Tumis Simpan Balang', resepi: 'sambal-tumis-balang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 2, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan sambal', teks: 'Panaskan minyak, masukkan sambal tumis dan bawang besar. Tumis sampai bawang layu.', minit: 3 },
      { tajuk: 'Perasakan', teks: 'Masukkan air asam, gula dan garam. Rasa — mesti manis, masam dan pedas seimbang.', minit: 2 },
      { tajuk: 'Sotong', teks: 'Masukkan sotong dan masak api besar 3–4 minit sahaja sampai sotong legap dan melengkung.', minit: 4, petua: 'Sotong mengeluarkan air — jika kuah terlalu cair, angkat sotong dahulu, pekatkan kuah, kemudian masukkan semula.' }
    ],
    versiAnak: 'Asingkan beberapa cincin sotong dan masak dengan kicap manis untuk anak. Potong kecil.',
    amaran: [ALAHAN]
  },
  {
    id: 'sotong-masak-hitam',
    nama: 'Sotong Masak Hitam',
    ringkasan: 'Sotong dimasak dengan dakwatnya sendiri, bawang dan cili — kuah hitam berkilat yang lemak dan manis, lauk kampung Pantai Timur.',
    kategori: 'laut',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['sotong', 'dakwat', 'pantai timur', 'lauk kampung'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        bahan: [
          { qty: 600, unit: 'g', nama: 'sotong segar', nota: 'pilih yang masih ada kantung dakwat — minta penjual jangan buang' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'hiris serong' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan', teks: 'Tarik kepala sotong, keluarkan kantung dakwat (kecil, hitam keperakan) dan simpan dalam mangkuk. Buang tulang lutsinar dan mata. Potong sotong bulat.', petua: 'Pecahkan kantung dakwat dalam 2 sudu besar air — itulah "kuah hitam".' },
      { tajuk: 'Tumis', teks: 'Tumis bawang merah, bawang putih, halia dan serai sampai layu dan wangi.', minit: 4 },
      { tajuk: 'Masak sotong', teks: 'Masukkan sotong dan air dakwat. Masak api sederhana sampai sotong mengeluarkan air.', minit: 5 },
      { tajuk: 'Perasakan', teks: 'Masukkan kicap manis, air asam, gula, garam dan cili merah. Masak sampai kuah pekat hitam berkilat.', minit: 6 }
    ],
    versiAnak: 'Rasa lemak-manis tanpa cili padi — sesuai untuk si 5 tahun (potong kecil). Lidah dan bibir akan jadi hitam sementara!',
    amaran: [ALAHAN]
  },
  {
    id: 'ketam-masak-cili',
    nama: 'Ketam Masak Cili',
    ringkasan: 'Ketam dalam sos cili-tomato yang pekat, manis, masam dan pedas dengan benang telur — dihirup dengan roti man tou goreng atau roti Perancis.',
    kategori: 'laut',
    masa: 50,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 4,
    tag: ['ketam', 'cili', 'sos tomato', 'lauk istimewa', 'makan tangan'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Ketam',
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'ketam nipah', nota: 'kira-kira 3–4 ekor, cuci & potong empat' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'cili merah' },
          { qty: 6, unit: 'biji', nama: 'cili padi' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 0.5, unit: 'sudu teh', nama: 'belacan', nota: 'pilihan', semakHalal: true }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 0.5, unit: 'cawan', nama: 'sos tomato' },
          { qty: 3, unit: 'sudu besar', nama: 'sos cili' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan 3 sudu besar air' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: 'pukul' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan ketam', teks: 'Berus ketam bersih. Buka penutup belakang, buang insang berbulu dan perut. Potong empat dan ketuk sepit sedikit dengan belakang pisau supaya sos meresap.', petua: 'Masukkan ketam hidup ke peti beku 30 minit dahulu supaya ia "tidur" dan mudah dikendalikan.' },
      { tajuk: 'Separuh masak', teks: 'Kukus ketam 8 minit atau goreng sekejap dengan tepung jagung sampai merah. Ketepikan.', minit: 8 },
      { tajuk: 'Tumis', teks: 'Kisar bahan kisar. Tumis dalam minyak sampai wangi dan minyak naik.', minit: 8 },
      { tajuk: 'Sos', teks: 'Masukkan sos tomato, sos cili, sos tiram, gula, garam dan air. Didihkan.', minit: 3 },
      { tajuk: 'Masak ketam', teks: 'Masukkan ketam, gaul dan tutup. Masak 8–10 minit sampai ketam masak sepenuhnya dan isi putih legap.', minit: 10 },
      { tajuk: 'Pekatkan', teks: 'Masukkan bancuhan tepung jagung, kacau sampai pekat. Tuang telur pukul perlahan sambil dikacau supaya jadi benang. Perah limau, tabur daun bawang.', minit: 2 }
    ],
    versiAnak: 'Ambil isi ketam (tanpa cangkerang) dan sedikit kuah untuk si 5 tahun — buat versi kurang pedas dengan mengurangkan cili padi. Periksa serpihan cangkerang dengan teliti.',
    amaran: [ALAHAN, 'Serpihan cangkerang ketam tajam — buang dengan teliti sebelum beri kepada kanak-kanak.'],
    petua: ['Hidang dengan roti man tou goreng atau roti Perancis untuk mencicah kuah.', 'Ganti ketam dengan udang besar untuk versi tanpa cangkerang.']
  },
  {
    id: 'ketam-lada-hitam',
    nama: 'Ketam Lada Hitam',
    ringkasan: 'Ketam disalut sos mentega, lada hitam tumbuk kasar, bawang putih dan daun kari — pedas lada yang wangi, bukan pedas cili.',
    kategori: 'laut',
    masa: 45,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 4,
    tag: ['ketam', 'lada hitam', 'mentega', 'lauk istimewa'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'ketam nipah', nota: 'cuci & potong empat' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' },
          { qty: 4, unit: 'sudu besar', nama: 'mentega', semakHalal: true },
          { qty: 8, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'cincang' },
          { qty: 3, unit: 'tangkai', nama: 'daun kari' },
          { qty: 2, unit: 'sudu besar', nama: 'lada hitam', nota: 'tumbuk kasar — jangan serbuk halus' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan ketam', teks: 'Bersihkan ketam (buang insang & perut), potong empat, ketuk sepit. Tabur tepung jagung.' },
      { tajuk: 'Goreng', teks: 'Goreng ketam dalam minyak panas 4–5 minit sampai merah. Angkat.', minit: 5 },
      { tajuk: 'Sangai lada', teks: 'Dalam kuali kering, sangai lada hitam tumbuk 1 minit sampai wangi.', minit: 1 },
      { tajuk: 'Tumis', teks: 'Cairkan mentega, tumis bawang putih, bawang merah dan daun kari sampai keemasan. Masukkan lada hitam.', minit: 3 },
      { tajuk: 'Sos & ketam', teks: 'Masukkan sos tiram, kicap manis, gula dan air. Masukkan ketam, gaul, tutup dan masak 6–8 minit sampai kuah hampir kering melekat pada ketam.', minit: 8 }
    ],
    versiAnak: 'Lada hitam sangat pedas untuk anak. Kukus beberapa ketul ketam berasingan dan cabut isinya untuk anak 5 tahun.',
    amaran: [ALAHAN, 'Serpihan cangkerang ketam tajam — buang dengan teliti sebelum beri kepada kanak-kanak.'],
    petua: ['Guna resepi sama untuk udang besar atau sotong.']
  },
  {
    id: 'lala-masak-halia',
    nama: 'Lala Masak Halia Serai',
    ringkasan: 'Lala ditumis dengan banyak halia, serai, bawang putih dan cili sampai cangkerang terbuka — kuahnya manis semula jadi dari lala. Tanpa arak masakan.',
    kategori: 'laut',
    masa: 30,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['lala', 'kerang-kerangan', 'halia', 'serai', '20 minit'],
    simpan: { peti: 1, beku: 0, nota: 'Makan pada hari yang sama.' },
    tukarHalal: [{ asal: 'Wain beras / arak masakan Cina (Shaoxing)', ganti: 'Air + sedikit jus limau nipis dan halia lebih' }],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'lala', nota: 'rendam air garam 1 jam supaya keluar pasir' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris halus seperti mancis' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk & hiris' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'ketuk, pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Buang pasir', teks: 'Rendam lala dalam air garam 1 jam, gosok cangkerang dan bilas beberapa kali. Buang yang cangkerangnya pecah atau terbuka dan tidak tertutup bila diketuk.', minit: 60 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis halia sampai sedikit garing, kemudian bawang putih, serai dan cili.', minit: 3 },
      { tajuk: 'Masak lala', teks: 'Masukkan lala, sos tiram, gula dan air. Gaul, tutup kuali dan masak api besar 4–6 minit sambil digoncang sekali-sekala.', minit: 6 },
      { tajuk: 'Semak', teks: 'Pastikan semua cangkerang terbuka. Buang yang masih tertutup. Tabur daun bawang dan hidang dengan kuahnya.' }
    ],
    versiAnak: 'Cabut isi lala untuk si 5 tahun dan beri dengan nasi berkuah. Tidak disyorkan untuk si 2 tahun (risiko tercekik & alahan).',
    amaran: [KERANG, ALAHAN]
  },
  {
    id: 'kerang-rebus-sos-cili',
    nama: 'Kerang Rebus Cicah Sos Cili Kampung',
    ringkasan: 'Kerang direbus sampai masak dan dicicah sos cili kampung yang masam-pedas — macam di gerai tepi pantai, tapi lebih bersih dan selamat di rumah.',
    kategori: 'laut',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['kerang', 'rebus', 'cicah', 'snek', 'gerai'],
    simpan: { peti: 1, beku: 0, nota: 'Makan pada hari yang sama.' },
    bahan: [
      {
        tajuk: 'Kerang',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'kerang', nota: 'gosok & cuci berkali-kali' },
          { qty: 2, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'keping', nama: 'asam keping' }
        ]
      },
      {
        tajuk: 'Sos cili kampung',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'cili merah' },
          { qty: 6, unit: 'biji', nama: 'cili padi' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'limau kasturi', nota: 'perah' },
          { qty: 3, unit: 'sudu besar', nama: 'air masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sos cili', teks: 'Kisar semua bahan sos cili sampai licin. Rasa — mesti masam, manis dan pedas. Tuang dalam mangkuk cicah.' },
      { tajuk: 'Didihkan air', teks: 'Didihkan air dengan serai dan asam keping sampai menggelegak kuat.' },
      { tajuk: 'Rebus kerang', teks: 'Masukkan kerang. Biar mendidih semula dan rebus 3–5 minit sambil dikacau sampai SEMUA cangkerang terbuka dan isi tidak lagi berdarah.', minit: 5, petua: 'Kerang "celur" separuh masak yang berdarah ialah punca keracunan dan hepatitis A. Di rumah, masak sampai betul-betul masak.' },
      { tajuk: 'Hidang', teks: 'Toskan, buang kerang yang tidak terbuka, dan hidang panas dengan sos cili.' }
    ],
    versiAnak: 'Tidak disyorkan untuk si 2 tahun. Si 5 tahun boleh cuba 1–2 biji yang dimasak penuh, dicicah kicap manis.',
    amaran: [KERANG, ALAHAN, 'Ibu mengandung dan ibu berpantang: elakkan kerang separuh masak sama sekali.']
  },
  {
    id: 'ikan-tiga-rasa',
    nama: 'Ikan Tiga Rasa',
    ringkasan: 'Ikan goreng rangup disiram sos pedas, masam dan manis dengan bawang, tomato dan nenas — lauk restoran Thai-Melayu yang mudah dibuat di rumah.',
    kategori: 'laut',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    tag: ['ikan', 'tiga rasa', 'goreng', 'restoran'],
    simpan: { peti: 2, beku: 0, panaskan: 'Panaskan ikan dalam air fryer, sos dalam kuali — satukan semasa hidang.' },
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ikan siakap atau kerapu', nota: 'kira-kira 800 g, kelar 3 kali setiap sisi' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos tiga rasa',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'cili merah' },
          { qty: 6, unit: 'biji', nama: 'cili padi' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kiub' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong baji' },
          { qty: 0.5, unit: 'cawan', nama: 'nenas', nota: 'potong kiub, pilihan' },
          { qty: 3, unit: 'sudu besar', nama: 'sos cili' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 1, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.75, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Lumur ikan dengan kunyit dan garam (masuk ke dalam kelar). Biar 10 minit.', minit: 10 },
      { tajuk: 'Goreng ikan', teks: 'Tabur tepung jagung nipis. Goreng ikan dalam minyak panas 6–7 minit setiap sisi sampai garing. Jangan balik terlalu awal.', minit: 14, petua: 'Ikan melekat? Minyak belum cukup panas. Tunggu minyak berasap nipis.' },
      { tajuk: 'Kisar & tumis', teks: 'Kisar cili, bawang merah, bawang putih dan serai. Tumis dalam 3 sudu besar minyak sampai wangi.', minit: 6 },
      { tajuk: 'Sos', teks: 'Masukkan sos cili, sos tomato, sos ikan, air asam, gula dan air. Didihkan. Masukkan bawang besar, tomato dan nenas; masak 2 minit.', minit: 4 },
      { tajuk: 'Siram', teks: 'Letak ikan atas pinggan dan siram sos panas sejurus sebelum makan supaya ikan kekal rangup.' }
    ],
    versiAnak: 'Asingkan sebahagian ikan goreng tanpa sos untuk anak. Buang tulang dengan teliti.',
    amaran: ['Tulang ikan — periksa dengan teliti sebelum beri kepada kanak-kanak.'],
    petua: ['Guna isi ikan dori atau fillet untuk versi tanpa tulang — goreng 3 minit sahaja.']
  }
];
