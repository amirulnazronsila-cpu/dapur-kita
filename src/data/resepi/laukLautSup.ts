import type { Resepi } from '../types';

// Fasa 22A: Lauk Harian Melayu — udang, sotong, ketam, sup, gulai & kari.
// Kicap, sos tiram, belacan, sos tomato, bebola ikan & serbuk rempah: semak logo halal JAKIM.

const ALAHAN = 'Udang, sotong & ketam ialah punca alahan makanan yang biasa. Kenalkan kepada anak sedikit dahulu dan berhenti jika muncul ruam, bengkak bibir atau muntah.';
const SIMPAN_LAUT = { peti: 2, beku: 0, panaskan: 'Panaskan sekali sahaja dalam kuali sampai benar-benar panas.', nota: 'Makanan laut yang dimasak cepat liat bila dipanaskan berulang kali — masak secukupnya.' };
const SIMPAN_KUAH = { peti: 3, beku: 8, panaskan: 'Didihkan semula kuah sehingga menggelegak sekurang-kurangnya 2 minit.' };
const SIMPAN_SANTAN = { peti: 2, beku: 0, panaskan: 'Panaskan perlahan sambil dikacau sampai mendidih kecil.', nota: 'Kuah santan cepat basi — simpan dalam peti sejuk dalam masa 2 jam selepas masak.' };

export const LAUK_LAUT_SUP: Resepi[] = [
  // ───────────────────────── UDANG ─────────────────────────
  {
    id: 'udang-masak-merah',
    nama: 'Udang Masak Merah',
    ringkasan: 'Udang digoreng sekejap kemudian dimasak dalam kuah merah cili kering dan sos tomato yang manis-masam — merah berkilat, sedap dengan nasi minyak atau nasi putih.',
    kategori: 'melayu',
    masa: 40,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'udang',
    tag: ['udang', 'masak merah', 'kenduri'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Udang',
        bahan: [
          { qty: 600, unit: 'g', nama: 'udang besar', nota: 'buang sungut & kaki, belah belakang buang urat' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng (4 sudu besar diguna semula untuk menumis)' }
        ]
      },
      {
        tajuk: 'Kuah merah',
        bahan: [
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 4, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng udang', teks: 'Gaul udang dengan kunyit dan garam. Goreng dalam minyak panas 1–2 minit sehingga bertukar merah sahaja. Angkat.', minit: 2, petua: 'Goreng sekejap sahaja — udang akan masak lagi dalam kuah. Lama digoreng jadi liat.' },
      { tajuk: 'Kisar & tumis', teks: 'Kisar cili kering, bawang merah, bawang putih dan halia. Tumis dalam 4 sudu besar minyak goreng udang bersama serai sehingga pecah minyak.', minit: 12 },
      { tajuk: 'Kuah', teks: 'Masukkan sos tomato, gula, garam dan air. Kacau dan reneh 3 minit sehingga pekat berkilat.', minit: 3 },
      { tajuk: 'Udang', teks: 'Masukkan udang, tomato dan bawang besar. Gaul 2 minit sehingga udang bersalut kuah. Tutup api.', minit: 2 }
    ],
    versiAnak: 'Asingkan beberapa ekor udang goreng kunyit sebelum masuk kuah — kupas kulit dan potong kecil untuk si 2 tahun. Si 5 tahun biasanya suka kuah merah manis jika cili dikurangkan kepada 5 tangkai.',
    amaran: [ALAHAN]
  },
  {
    id: 'udang-masak-kicap',
    nama: 'Udang Masak Kicap Pedas',
    ringkasan: 'Udang ditumis bersama bawang, halia, cili merah dan kicap manis sehingga kuahnya likat berkilat — manis, masin, pedas sedikit. Siap 20 minit.',
    kategori: 'melayu',
    masa: 20,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'udang',
    tag: ['udang', 'kicap', 'cepat'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 500, unit: 'g', nama: 'udang sederhana', nota: 'kupas, tinggal ekor, buang urat' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris serong' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'ketuk, pilihan' },
          { qty: 4, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 4, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'potong 3 cm' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bawang putih, bawang merah dan halia sehingga wangi dan kekuningan.', minit: 3 },
      { tajuk: 'Perasa', teks: 'Masukkan kicap manis, sos tiram, gula dan air. Didihkan.' },
      { tajuk: 'Udang', teks: 'Masukkan udang dan cili merah. Kacau api besar 3 minit sehingga udang merah dan kuah memekat.', minit: 3 },
      { tajuk: 'Akhir', teks: 'Masukkan bawang besar, cili padi dan daun bawang. Kacau 30 saat dan tutup api.' }
    ],
    versiAnak: 'Senduk udang untuk anak sebelum cili padi dimasukkan — rasa kicap manis biasanya disukai si 2 dan 5 tahun. Potong udang kepada kepingan kecil untuk si 2 tahun.',
    amaran: [ALAHAN]
  },
  {
    id: 'udang-goreng-berempah',
    nama: 'Udang Goreng Berempah',
    ringkasan: 'Udang berkulit diperap serbuk cili, kunyit dan ketumbar, disalut sedikit tepung beras dan digoreng bersama daun kari sehingga kulitnya rangup boleh dimakan.',
    kategori: 'melayu',
    masa: 30,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'udang',
    tag: ['udang', 'goreng', 'rangup', 'daun kari'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 500, unit: 'g', nama: 'udang sederhana', nota: 'kekalkan kulit, gunting sungut & kaki, buang urat' },
          { qty: 1.5, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung beras' },
          { qty: 2, unit: 'tangkai', nama: 'daun kari' },
          { qty: 1.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Lap udang sehingga kering. Gaul dengan serbuk cili, kunyit, ketumbar, bawang putih, garam dan gula. Perap 15 minit.', minit: 15 },
      { tajuk: 'Salut', teks: 'Taburkan tepung beras dan gaul sehingga udang bersalut nipis.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas api sederhana tinggi, sedikit-sedikit, 3–4 minit sehingga rangup. Masukkan daun kari pada kumpulan terakhir — awas, ia memercik.', minit: 8, petua: 'Udang yang tidak dikering dahulu akan memercik dan tidak rangup.' },
      { tajuk: 'Toskan', teks: 'Toskan atas tisu dapur. Tabur daun kari goreng di atasnya dan hidang segera.' }
    ],
    versiAnak: 'Perap beberapa ekor tanpa serbuk cili (kunyit, ketumbar & garam sahaja). Kupas kulit untuk anak — kulit rangup boleh tercucuk tekak si 2 tahun.',
    amaran: [ALAHAN]
  },

  // ───────────────────────── SOTONG ─────────────────────────
  {
    id: 'sotong-masak-kicap',
    nama: 'Sotong Masak Kicap',
    ringkasan: 'Sotong lembut ditumis bersama halia, bawang dan cili dalam kuah kicap manis yang pekat — antara lauk sotong paling cepat dan paling disukai anak.',
    kategori: 'melayu',
    masa: 25,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'sotong',
    tag: ['sotong', 'kicap', 'cepat'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 500, unit: 'g', nama: 'sotong', nota: 'bersihkan, potong cincin 1 cm' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 1.5, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 5, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan sotong', teks: 'Tarik kepala sotong, buang kantung dakwat, tulang lutsinar dan mata. Kupas kulit ungu nipis jika mahu. Basuh dan toskan, potong cincin.', petua: 'Kepala dan sesungut juga boleh dimasak — potong di bawah mata.' },
      { tajuk: 'Tumis', teks: 'Tumis bawang putih, bawang merah dan halia dalam minyak panas sehingga wangi, 3 minit.', minit: 3 },
      { tajuk: 'Kuah kicap', teks: 'Masukkan kicap manis, kicap masin, gula dan air. Didihkan.' },
      { tajuk: 'Sotong', teks: 'Masukkan sotong dan cili merah. Masak api besar 3–4 minit sahaja sehingga sotong legap dan melengkung.', minit: 4, petua: 'Sotong ada dua masa masak: 3–4 minit (lembut) atau lebih 30 minit (lembut semula). Di antara itu — getah!' },
      { tajuk: 'Bawang besar', teks: 'Masukkan bawang besar, kacau 1 minit dan tutup api.' }
    ],
    versiAnak: 'Resepi ini hampir tidak pedas — buang cili merah dari bahagian anak. Untuk si 2 tahun, potong cincin sotong kepada kepingan kecil kerana teksturnya kenyal (risiko tercekik).',
    amaran: [ALAHAN]
  },
  {
    id: 'sotong-masak-lemak',
    nama: 'Sotong Masak Lemak Kuning',
    ringkasan: 'Sotong dalam kuah santan kuning berkunyit dengan kentang atau nenas — lemak, sedikit masam dan wangi daun kunyit. Lauk sotong berkuah yang lembut.',
    kategori: 'melayu',
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'sotong',
    tag: ['sotong', 'masak lemak', 'santan', 'kunyit'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'batang', nama: 'serai' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'buang biji' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 500, unit: 'g', nama: 'sotong', nota: 'bersihkan, potong cincin' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong dadu, atau ¼ biji nenas' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar semua bahan kisar dengan sedikit air sehingga halus.' },
      { tajuk: 'Rebus kentang', teks: 'Masukkan bahan kisar, air, kentang dan asam keping ke dalam periuk. Reneh sehingga kentang hampir lembut.', minit: 10 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan daun kunyit. Kacau perlahan sehingga mendidih kecil — jangan tutup periuk.', minit: 4 },
      { tajuk: 'Sotong', teks: 'Masukkan sotong, garam dan gula. Masak 3–4 minit sahaja sehingga sotong masak. Tutup api.', minit: 4 }
    ],
    versiAnak: 'Kuah kuning tanpa cili padi ini memang mesra anak. Kentang lembut dan kuah sangat sedap dengan nasi untuk si 2 tahun — potong sotong kecil-kecil.',
    amaran: [ALAHAN]
  },
  {
    id: 'sotong-bakar-sambal',
    nama: 'Sotong Bakar Sambal',
    ringkasan: 'Sotong sederhana diperap sambal kicap dan dibakar di atas kuali leper atau dalam ketuhar sehingga hujungnya hangus sedikit — dicicah air asam.',
    kategori: 'melayu',
    masa: 40,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'sotong',
    tag: ['sotong', 'bakar', 'sambal', 'air asam'],
    simpan: SIMPAN_LAUT,
    bahan: [
      {
        tajuk: 'Sotong & perapan',
        bahan: [
          { qty: 600, unit: 'g', nama: 'sotong sederhana', nota: 'bersihkan, biar seekor-seekor, kelar badan' },
          { qty: 3, unit: 'sudu besar', nama: 'sambal tumis', nota: 'buatan sendiri, atau kisar 6 cili kering + 4 bawang merah dan tumis' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Air asam',
        bahan: [
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 4, unit: 'biji', nama: 'cili padi', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 2, unit: 'biji', nama: 'limau kasturi', nota: 'perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kelar', teks: 'Kelar badan sotong secara silang di satu sisi (jangan putus) supaya perapan meresap dan sotong tidak mengerekot.' },
      { tajuk: 'Perap', teks: 'Gaul sotong dengan sambal, kicap manis, kunyit, garam dan minyak. Perap 15 minit.', minit: 15 },
      { tajuk: 'Bakar', teks: 'KUALI LEPER / GRILL PAN: panaskan sehingga sangat panas, bakar 3 minit setiap sisi. KETUHAR: grill atas 220°C, 8–10 minit. Sapu baki perapan semasa membakar.', minit: 8, petua: 'Api mesti panas — sotong masak cepat dan dapat kesan hangus yang wangi tanpa menjadi liat.' },
      { tajuk: 'Air asam', teks: 'Campur semua bahan air asam. Potong sotong bakar kepada cincin dan hidang bersama.' }
    ],
    versiAnak: 'Perap 1–2 ekor sotong dengan kicap manis dan kunyit sahaja. Potong sangat kecil untuk si 2 tahun.',
    amaran: [ALAHAN]
  },

  // ───────────────────────── KETAM ─────────────────────────
  {
    id: 'ketam-masak-lemak',
    nama: 'Ketam Masak Lemak Cili Api',
    ringkasan: 'Ketam bunga dalam kuah santan kuning berkunyit dengan cili padi dan nenas — kuahnya manis dari isi ketam. Makan dengan tangan, memang berbaloi!',
    kategori: 'melayu',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 4,
    jenisLauk: 'ketam-kerang',
    tag: ['ketam', 'masak lemak', 'santan', 'cili padi'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'batang', nama: 'serai' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ketam bunga', nota: 'kira-kira 4 ekor, bersihkan & potong dua' },
          { qty: 12, unit: 'biji', nama: 'cili padi', nota: 'kisar berasingan' },
          { qty: 0.25, unit: 'biji', nama: 'nenas', nota: 'potong kiub, pilihan' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan ketam', teks: 'Berus cangkerang ketam di bawah air paip. Buka penutup bawah (perut), tanggalkan cangkerang atas, buang insang berbulu dan kantung kelabu. Potong badan kepada dua. Ketuk sepit sedikit supaya kuah masuk.', petua: 'Masukkan ketam hidup ke dalam peti beku 30 minit sebelum dibersihkan — ia tidak bergerak dan lebih selamat dikendali.' },
      { tajuk: 'Rebus rempah', teks: 'Kisar bahan kisar. Masukkan ke periuk bersama air, nenas dan asam keping. Didihkan dan reneh 5 minit.', minit: 5 },
      { tajuk: 'Ketam', teks: 'Masukkan ketam. Tutup dan masak 8–10 minit sehingga cangkerang bertukar oren-merah.', minit: 10 },
      { tajuk: 'Santan', teks: 'Masukkan santan, daun kunyit, garam dan gula. Buka tutup, kacau perlahan sehingga mendidih kecil.', minit: 4 },
      { tajuk: 'Cili padi', teks: 'Senduk bahagian anak dahulu. Kemudian masukkan cili padi kisar, reneh 2 minit dan tutup api.', minit: 2 }
    ],
    versiAnak: 'Senduk kuah dan seekor ketam sebelum cili padi masuk. Keluarkan isi ketam untuk anak — cangkerang dan serpihan tajam berbahaya untuk si 2 tahun.',
    amaran: [ALAHAN, 'Ketam mesti segar (masih hidup atau baru mati dalam ais) — ketam mati lama cepat rosak dan boleh menyebabkan keracunan.']
  },

  // ───────────────────────── SUP, GULAI & KARI ─────────────────────────
  {
    id: 'gulai-ayam-kampung',
    nama: 'Gulai Ayam Kampung',
    ringkasan: 'Ayam kampung dalam kuah gulai kuning pekat — cili kering, kunyit, lengkuas dan serai dengan santan dan kerisik. Wangi, lemak, sedikit pedas; rasa rumah nenek.',
    kategori: 'melayu',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 5,
    jenisLauk: 'sup-gulai',
    tag: ['ayam', 'gulai', 'santan', 'kerisik', 'kampung'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 2, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 2, unit: 'batang', nama: 'serai' }
        ]
      },
      {
        tajuk: 'Gulai',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam kampung', nota: 'kira-kira 1.2 kg, potong 12 (atau ayam biasa)' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk kari ayam', semakHalal: true },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'hiris halus' },
          { qty: 2, unit: 'sudu besar', nama: 'kerisik', nota: 'pilihan, memekatkan kuah' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar semua bahan kisar sehingga halus.' },
      { tajuk: 'Tumis', teks: 'Tumis bahan kisar dalam minyak panas api sederhana kecil sehingga pecah minyak. Masukkan serbuk kari (bancuh dengan sedikit air), tumis 3 minit lagi.', minit: 15 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam, kacau sehingga bersalut rempah. Masukkan air, kentang dan asam keping. Tutup dan reneh.', minit: 35, petua: 'Ayam kampung lebih liat — perlukan 35–45 minit. Ayam biasa cukup 20 minit.' },
      { tajuk: 'Santan', teks: 'Masukkan santan, kerisik, daun kunyit, garam dan gula. Kacau perlahan tanpa tutup sehingga mendidih dan kuah pekat.', minit: 10 }
    ],
    versiAnak: 'Kurangkan cili kering kepada 4 tangkai jika mahu seluruh keluarga makan bersama. Untuk anak, senduk kentang dan ayam dengan kuah sedikit, campur dengan nasi. Buang tulang untuk si 2 tahun.',
    petua: ['Kerisik: goreng kelapa parut tanpa minyak sehingga perang, kemudian tumbuk sehingga berminyak.'],
    amaran: ['Tulang ayam kampung lebih keras dan tajam bila patah — asingkan isi untuk anak.']
  },
  {
    id: 'sup-ekor',
    nama: 'Sup Ekor',
    ringkasan: 'Ekor lembu direneh perlahan sehingga isinya tertanggal dari tulang, dalam kuah sup berempah dengan kentang, lobak dan tomato — ditabur bawang goreng dan daun sup.',
    kategori: 'melayu',
    masa: 180,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    jenisLauk: 'sup-gulai',
    tag: ['sup', 'ekor', 'daging', 'periuk tekanan', 'tidak pedas'],
    simpan: SIMPAN_KUAH,
    bahan: [
      {
        tajuk: 'Rebus ekor',
        bahan: [
          { qty: 1.2, unit: 'kg', nama: 'ekor lembu', nota: 'potong ikut ruas, minta penjual potong' },
          { qty: 10, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'ketuk' }
        ]
      },
      {
        tajuk: 'Rempah tumbuk',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'sudu besar', nama: 'biji ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan manis' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'biji' }
        ]
      },
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'cengkih' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 2, unit: 'batang', nama: 'lobak merah', nota: 'potong serong tebal' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'tangkai', nama: 'daun sup', nota: 'hiris' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi', nota: 'atau minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur ekor', teks: 'Didihkan air, masukkan ekor dan rebus 5 minit. Buang air pertama yang berbuih dan bilas ekor — sup jadi jernih.', minit: 5 },
      { tajuk: 'Reneh', teks: 'Rebus ekor bersama 10 cawan air dan halia dengan api kecil 2½ jam sehingga isi lembut dan hampir tertanggal (PERIUK TEKANAN: 45 minit).', minit: 150, petua: 'Periuk tekanan elektrik sangat menjimatkan masa dan gas untuk resepi ini.' },
      { tajuk: 'Tumbuk rempah', teks: 'Tumbuk atau kisar kering rempah tumbuk sehingga lumat.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak sapi. Tumis kayu manis, bunga lawang, cengkih dan pelaga sehingga wangi, masukkan rempah tumbuk dan tumis 3 minit sehingga naik bau.', minit: 4 },
      { tajuk: 'Satukan', teks: 'Tuang rempah tumis ke dalam periuk ekor. Masukkan kentang dan lobak, reneh sehingga lembut.', minit: 20 },
      { tajuk: 'Akhir', teks: 'Masukkan tomato dan garam, masak 3 minit. Tabur daun sup, daun bawang dan bawang goreng ketika dihidang.' }
    ],
    versiAnak: 'Sup ini tidak pedas — sesuai untuk semua umur. Untuk si 2 tahun, keluarkan isi dari tulang ekor dan lenyek kentang serta lobak dalam kuah. Lada hitam boleh dikurangkan jika anak tak suka rasa hangat.',
    petua: ['Sejukkan sup dalam peti semalaman — lemak akan membeku di permukaan dan mudah dibuang.', 'Cicah dengan roti atau makan dengan nasi dan sambal kicap untuk orang dewasa.']
  },
  {
    id: 'kari-ikan',
    nama: 'Kari Ikan Melayu',
    ringkasan: 'Ikan dalam kuah kari pekat dengan santan, asam jawa, bendi, terung dan tomato — kari ikan rumah yang masam, lemak dan berempah.',
    kategori: 'melayu',
    masa: 45,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'sup-gulai',
    tag: ['ikan', 'kari', 'santan', 'bendi', 'terung'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Tumis',
        bahan: [
          { qty: 1, unit: 'sudu teh', nama: 'rempah empat beradik', nota: 'halba, jintan manis, jintan putih, biji sawi' },
          { qty: 1, unit: 'tangkai', nama: 'daun kari' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'kisar' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'kisar' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'kisar' },
          { qty: 4, unit: 'sudu besar', nama: 'serbuk kari ikan', semakHalal: true, nota: 'bancuh jadi pes dengan sedikit air' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 600, unit: 'g', nama: 'ikan tenggiri', nota: 'atau ikan merah / kembung, potong' },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan 2 cawan air, tapis' },
          { qty: 200, unit: 'ml', nama: 'santan' },
          { qty: 8, unit: 'biji', nama: 'bendi', nota: 'potong dua' },
          { qty: 1, unit: 'biji', nama: 'terung', nota: 'potong panjang' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 2, unit: 'biji', nama: 'cili hijau', nota: 'belah' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis rempah', teks: 'Panaskan minyak, tumis rempah empat beradik dan daun kari sehingga meletup. Masukkan bahan kisar, tumis sehingga wangi.', minit: 3 },
      { tajuk: 'Pes kari', teks: 'Masukkan pes kari ikan. Tumis api kecil sehingga pecah minyak, kacau selalu.', minit: 8 },
      { tajuk: 'Kuah', teks: 'Masukkan air asam jawa, terung dan bendi. Reneh sehingga sayur hampir lembut.', minit: 8 },
      { tajuk: 'Ikan', teks: 'Masukkan ikan, santan, tomato, cili hijau, garam dan gula. Reneh perlahan 8–10 minit sehingga ikan masak. Goyang periuk, jangan kacau kuat.', minit: 10 }
    ],
    versiAnak: 'Untuk anak, senduk ikan dan sayur dengan sedikit kuah dan campur dengan nasi serta santan tambahan supaya kurang pedas. Bendi dan terung lembut mudah dimakan. Buang semua tulang ikan.',
    amaran: ['Tulang ikan — buang semua tulang halus sebelum diberi kepada anak.']
  },
  {
    id: 'gulai-nangka',
    nama: 'Gulai Lemak Nangka Muda',
    ringkasan: 'Nangka muda yang lembut dimasak dalam kuah lemak kuning berkunyit dengan udang kering — lauk kenduri kampung yang lemak manis dan mengenyangkan.',
    kategori: 'melayu',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    jenisLauk: 'sup-gulai',
    tag: ['nangka', 'gulai', 'santan', 'sayur', 'kenduri'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'batang', nama: 'serai' },
          { qty: 5, unit: 'biji', nama: 'cili padi', nota: 'pilihan — kisar berasingan' },
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam 10 minit' }
        ]
      },
      {
        tajuk: 'Gulai',
        bahan: [
          { qty: 800, unit: 'g', nama: 'nangka muda', nota: 'kupas, potong kiub — atau 1 tin nangka muda dalam air garam, toskan' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan nangka', teks: 'Sapu tangan dan pisau dengan minyak masak (getah nangka sangat melekit). Kupas kulit nangka muda, potong kiub dan rendam dalam air garam. Rebus 10 minit sehingga separuh lembut, toskan.', minit: 10, petua: 'Nangka muda dalam tin menjimatkan masa dan tiada getah — cuma bilas dan toskan.' },
      { tajuk: 'Kisar', teks: 'Kisar semua bahan kisar (kecuali cili padi) bersama udang kering sehingga halus.' },
      { tajuk: 'Rebus rempah', teks: 'Masukkan bahan kisar, air, nangka dan asam keping ke dalam periuk. Reneh sehingga nangka lembut.', minit: 15 },
      { tajuk: 'Santan', teks: 'Masukkan santan, daun kunyit, garam dan gula. Kacau perlahan tanpa tutup sehingga mendidih kecil dan kuah pekat.', minit: 8 },
      { tajuk: 'Cili padi', teks: 'Asingkan bahagian anak, kemudian masukkan cili padi kisar dan reneh 2 minit.', minit: 2 }
    ],
    versiAnak: 'Tanpa cili padi, gulai ini lembut, lemak dan sedikit manis — nangka lembut boleh dilenyek dengan nasi untuk si 2 tahun.',
    petua: ['Tambah 300 g isi ayam, daging rebus atau tulang rawan untuk gulai nangka yang lebih "kenduri".'],
    amaran: ['Udang kering — alahan makanan laut. Gantikan dengan ikan bilis jika anak alah udang.']
  },
  {
    id: 'sup-bebola-ikan',
    nama: 'Sup Bebola Ikan & Sayur',
    ringkasan: 'Sup jernih bawang putih dengan bebola ikan, sawi, lobak dan tauhu — siap 20 minit, ringan dan sangat disukai anak-anak. Penyelamat malam yang penat.',
    kategori: 'melayu',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    jenisLauk: 'sup-gulai',
    tag: ['sup', 'bebola ikan', 'sayur', 'cepat', 'tidak pedas', 'lauk anak'],
    simpan: { peti: 2, beku: 0, panaskan: 'Didihkan semula. Sayur hijau akan layu — tambah sayur segar jika mahu.' },
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 300, unit: 'g', nama: 'bebola ikan', semakHalal: true },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 6, unit: 'cawan', nama: 'air', nota: 'atau stok ayam' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris bulat' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'potong 4 cm' },
          { qty: 1, unit: 'keping', nama: 'tauhu', nota: 'tauhu lembut, potong kiub, pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', nota: 'pilihan' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Tumis bawang putih dan bawang merah dalam minyak sehingga keemasan dan wangi, 2–3 minit.', minit: 3, petua: 'Bawang putih yang ditumis sehingga keemasan ialah "rahsia" sup jernih kedai.' },
      { tajuk: 'Didih', teks: 'Masukkan air dan lobak merah. Didihkan dan reneh 5 minit.', minit: 5 },
      { tajuk: 'Bebola ikan', teks: 'Masukkan bebola ikan dan tauhu. Masak sehingga bebola terapung dan kembang, 3–4 minit.', minit: 4 },
      { tajuk: 'Sayur', teks: 'Masukkan batang sawi dahulu, kemudian daun. Perasakan dengan garam, lada putih dan minyak bijan. Tutup api sebaik daun layu.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Tabur daun bawang dan bawang goreng. Hidang dengan nasi dan kicap cili untuk orang dewasa.' }
    ],
    versiAnak: 'Sup ini memang untuk anak — tiada cili. Untuk si 2 tahun, potong bebola ikan kepada 4 bahagian (bebola bulat kenyal berisiko tercekik) dan kurangkan lada putih.',
    petua: ['Tambah mihun atau mi kuning untuk jadikan hidangan sepinggan.'],
    amaran: ['Bebola ikan bulat dan kenyal — sentiasa potong kecil untuk kanak-kanak bawah 5 tahun.']
  }
];
