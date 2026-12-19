import type { Resepi } from '../types';

export const MELAYU: Resepi[] = [
  {
    id: 'nasi-lemak',
    nama: 'Nasi Lemak Sambal Ikan Bilis',
    ringkasan: 'Nasi santan wangi pandan dengan sambal ikan bilis manis pedas. Sarapan kebangsaan kita.',
    kategori: 'melayu',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    tag: ['sarapan', 'klasik'],
    bahan: [
      {
        tajuk: 'Nasi lemak',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras', nota: 'basuh 3 kali' },
          { qty: 1, unit: 'cawan', nama: 'santan pekat' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris nipis' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sambal ikan bilis',
        bahan: [
          { qty: 20, unit: 'tangkai', nama: 'cili kering', nota: 'buang biji, rendam air panas 15 minit' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 0.5, unit: 'cawan', nama: 'ikan bilis', nota: 'basuh, toskan' },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan ½ cawan air, tapis' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hiasan',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'rebus 10 minit' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang tanah goreng' },
          { qty: 0.5, unit: 'cawan', nama: 'ikan bilis goreng' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Masak nasi',
        teks: 'Masukkan beras, santan, air, garam, daun pandan, halia dan serai ke dalam periuk nasi. Kacau sekali supaya garam rata, kemudian tekan butang masak.',
        minit: 30,
        petua: 'Bila siap, gaul nasi perlahan-lahan dengan senduk kayu supaya santan sebati dan nasi tak berketul.'
      },
      {
        tajuk: 'Kisar rempah sambal',
        teks: 'Toskan cili kering yang sudah direndam. Kisar cili, bawang merah, bawang putih dan belacan dengan sedikit air sehingga halus.'
      },
      {
        tajuk: 'Goreng ikan bilis',
        teks: 'Panaskan minyak dalam kuali. Goreng ikan bilis sampai garing dan keemasan. Angkat dan ketepikan separuh untuk hiasan, separuh lagi untuk sambal.',
        minit: 4
      },
      {
        tajuk: 'Tumis sampai pecah minyak',
        teks: 'Dalam minyak yang sama, masukkan bahan kisar. Tumis dengan api sederhana kecil, kacau selalu, sehingga warna jadi merah gelap dan minyak naik terpisah di tepi.',
        minit: 15,
        petua: 'Inilah rahsia sambal sedap. Kalau tak cukup masak, sambal rasa mentah dan boleh buat sakit perut.'
      },
      {
        tajuk: 'Masukkan perasa',
        teks: 'Masukkan bawang besar dan air asam jawa. Kacau, kemudian masukkan gula dan garam. Masak 5 minit sampai bawang layu dan sambal pekat berkilat.',
        minit: 5
      },
      {
        tajuk: 'Satukan ikan bilis',
        teks: 'Masukkan separuh ikan bilis goreng ke dalam sambal. Gaul rata dan tutup api. Rasa — tambah gula atau garam ikut citarasa.'
      },
      {
        tajuk: 'Hidang',
        teks: 'Sendukkan nasi lemak ke pinggan. Letak sambal, telur rebus, timun, kacang dan ikan bilis goreng di sekelilingnya.'
      }
    ],
    versiAnak:
      'Anak-anak boleh makan nasi lemak dengan telur, timun dan ikan bilis goreng (yang lembut/kecil) tanpa sambal. Untuk si 5 tahun, cuba ½ sudu teh sambal sahaja.',
    petua: [
      'Sambal boleh disimpan dalam bekas kedap udara di peti sejuk hingga 1 minggu.',
      'Nak lebih wangi? Masukkan sedikit halba (biji) semasa masak nasi.'
    ],
    amaran: ['Kacang tanah — alahan biasa. Jangan beri kacang bulat kepada budak bawah 5 tahun (risiko tercekik).']
  },
  {
    id: 'ayam-masak-merah',
    nama: 'Ayam Masak Merah',
    ringkasan: 'Lauk kenduri kegemaran — ayam goreng dalam kuah merah manis, masam dan pedas sedikit.',
    kategori: 'melayu',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['kenduri', 'klasik', 'ayam'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (±1.2 kg)', nota: 'potong 12' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 4, unit: 'sudu besar', nama: 'cili kering kisar (cili boh)' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 6, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis', nota: 'pilihan' },
          { nama: 'daun ketumbar', nota: 'untuk hiasan' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Perap ayam',
        teks: 'Gaul ayam dengan serbuk kunyit dan garam sampai rata. Biarkan 15 minit.',
        minit: 15
      },
      {
        tajuk: 'Goreng ayam separuh masak',
        teks: 'Panaskan minyak banyak. Goreng ayam sampai kulit keemasan, lebih kurang 8–10 minit. Tak perlu sampai garing. Angkat dan toskan.',
        minit: 10,
        petua: 'Goreng berperingkat — jangan penuhkan kuali, nanti suhu minyak jatuh dan ayam jadi berminyak.'
      },
      {
        tajuk: 'Tumis rempah',
        teks: 'Tinggalkan 4 sudu besar minyak dalam kuali. Tumis kayu manis, bunga lawang, cengkih dan pelaga sampai naik bau. Masukkan bahan kisar dan serai.'
      },
      {
        tajuk: 'Masak sampai pecah minyak',
        teks: 'Tumis dengan api sederhana kecil sambil kacau selalu, sehingga rempah garau dan minyak terpisah.',
        minit: 12
      },
      {
        tajuk: 'Masukkan sos & air',
        teks: 'Masukkan sos tomato dan air. Kacau dan biar mendidih. Masukkan gula dan garam.',
        minit: 3
      },
      {
        tajuk: 'Masukkan ayam',
        teks: 'Masukkan ayam goreng. Gaul supaya semua ketul bersalut kuah. Masak dengan api perlahan sampai kuah pekat dan melekat pada ayam.',
        minit: 10
      },
      {
        tajuk: 'Siapkan',
        teks: 'Masukkan tomato, bawang besar dan kacang pis. Kacau 2 minit sahaja supaya bawang masih rangup. Tabur daun ketumbar dan tutup api.',
        minit: 2
      }
    ],
    versiAnak:
      'Selepas langkah 2, asingkan 3–4 ketul ayam goreng. Masak sendiri dengan 2 sudu besar sos tomato, sedikit bawang besar, secubit gula dan 3 sudu besar air — jadi "ayam masak merah tak pedas" untuk si 2 dan 5 tahun. Buang tulang dan carik kecil untuk si 2 tahun.',
    petua: ['Lagi sedap esok hari — rempah lebih meresap.', 'Nak kuah lebih berkrim? Masukkan ½ cawan susu cair sebelum langkah 7.']
  },
  {
    id: 'rendang-daging',
    nama: 'Rendang Daging',
    ringkasan: 'Daging dimasak perlahan dalam santan dan rempah sehingga kering, berminyak dan lembut. Wajib hari raya.',
    kategori: 'melayu',
    masa: 210,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 8,
    tag: ['raya', 'kenduri', 'daging'],
    bahan: [
      {
        tajuk: 'Utama',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu', nota: 'potong kiub 4 cm' },
          { qty: 2, unit: 'cawan', nama: 'santan pekat' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 4, unit: 'sudu besar', nama: 'kerisik' },
          { qty: 4, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'hiris halus' },
          { qty: 5, unit: 'helai', nama: 'daun limau purut', nota: 'koyak' },
          { qty: 1, unit: 'sudu besar', nama: 'gula melaka', nota: 'atau gula biasa' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'inci', nama: 'lengkuas' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 15, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' }
        ]
      },
      {
        tajuk: 'Rempah empat beradik',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar rempah', teks: 'Kisar semua bahan kisar dengan sedikit air sehingga halus.' },
      {
        tajuk: 'Tumis rempah',
        teks: 'Panaskan minyak dalam periuk tebal. Tumis rempah empat beradik sampai wangi, kemudian masukkan bahan kisar dan serai. Tumis dengan api sederhana kecil sampai pecah minyak.',
        minit: 15,
        petua: 'Jangan gopoh — tumisan yang cukup masak beri warna gelap dan rasa dalam.'
      },
      { tajuk: 'Masukkan daging', teks: 'Masukkan daging dan gaul rata dengan rempah. Masak 5 minit sehingga daging berubah warna.', minit: 5 },
      {
        tajuk: 'Reneh dengan santan',
        teks: 'Masukkan santan, air dan asam keping. Biar mendidih, kemudian kecilkan api. Reneh tanpa tutup, kacau setiap 15 minit supaya tak melekat.',
        minit: 90
      },
      {
        tajuk: 'Masukkan kerisik & daun',
        teks: 'Bila kuah sudah separuh kering dan daging lembut, masukkan kerisik, gula melaka, garam, daun limau purut dan daun kunyit.'
      },
      {
        tajuk: 'Masak sampai kering',
        teks: 'Teruskan masak dengan api perlahan, kacau lebih kerap sekarang, sehingga rendang gelap, kering dan minyak keluar berkilat.',
        minit: 40,
        petua: 'Kalau nak rendang basah (kalio), berhenti lebih awal semasa kuah masih pekat.'
      }
    ],
    versiAnak:
      'Rendang ni pedas sederhana. Untuk anak, carik daging kecil-kecil dan hidang dengan nasi + sayur. Si 2 tahun mungkin lebih suka daging yang dibasuh sedikit kuahnya atau dihidang dengan sup.',
    petua: ['Kerisik: sangai kelapa parut atas api perlahan sampai coklat keemasan, kemudian tumbuk sampai keluar minyak.', 'Rendang tahan 3–4 hari dalam peti sejuk dan boleh dibekukan.']
  },
  {
    id: 'asam-pedas-ikan',
    nama: 'Asam Pedas Ikan',
    ringkasan: 'Kuah merah masam pedas dengan daun kesum dan bunga kantan. Gaya Melaka/Johor.',
    kategori: 'melayu',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 4,
    tag: ['ikan', 'berkuah'],
    bahan: [
      {
        tajuk: 'Utama',
        bahan: [
          { qty: 500, unit: 'g', nama: 'ikan pari atau tenggiri', nota: 'potong' },
          { qty: 2, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan 3 cawan air, tapis' },
          { qty: 8, unit: 'batang', nama: 'bendi', nota: 'potong 2' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 1, unit: 'genggam', nama: 'daun kesum' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan', nota: 'belah 4 (pilihan)' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 15, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar rempah', teks: 'Kisar semua bahan kisar sehingga halus.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bahan kisar dan serai dengan api sederhana sampai pecah minyak.', minit: 12 },
      {
        tajuk: 'Masukkan air asam',
        teks: 'Masukkan air asam jawa, daun kesum dan bunga kantan. Biar mendidih.',
        minit: 5
      },
      { tajuk: 'Masak bendi', teks: 'Masukkan bendi. Masak 3 minit.', minit: 3 },
      {
        tajuk: 'Masukkan ikan',
        teks: 'Masukkan ikan, tomato, gula dan garam. Jangan kacau kuat — goyangkan periuk sahaja supaya ikan tak hancur. Masak dengan api sederhana.',
        minit: 8,
        petua: 'Ikan cepat masak. Bila isi bertukar putih legap, ia sudah siap.'
      },
      { tajuk: 'Rasa & hidang', teks: 'Rasa kuah — masam, pedas, sedikit manis dan masin. Laraskan dan hidang panas dengan nasi putih.' }
    ],
    versiAnak:
      'Kuah ini pedas. Untuk anak, goreng atau kukus 2 ketul ikan secara berasingan dengan secubit garam dan kunyit. Buang semua tulang dengan teliti sebelum beri.',
    amaran: ['Tulang ikan — periksa setiap suapan untuk si 2 dan 5 tahun.']
  },
  {
    id: 'sayur-lemak-labu',
    nama: 'Sayur Lemak Labu Kuning',
    ringkasan: 'Labu manis dalam kuah santan kuning yang lemak. Lembut dan disukai budak-budak.',
    kategori: 'melayu',
    masa: 30,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['sayur', 'mesra-anak', 'berkuah'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'labu kuning', nota: 'kupas, potong dadu 3 cm' },
          { qty: 1, unit: 'cawan', nama: 'santan' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam 10 minit' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1, unit: 'cm', nama: 'kunyit hidup', nota: 'atau ½ sudu teh serbuk' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'pilihan' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk bahan', teks: 'Tumbuk atau kisar kasar bawang merah, kunyit dan udang kering. (Cili padi diasingkan dulu.)' },
      { tajuk: 'Didihkan', teks: 'Masukkan air, bahan tumbuk dan serai ke dalam periuk. Biar mendidih.', minit: 5 },
      { tajuk: 'Masak labu', teks: 'Masukkan labu. Masak sampai labu hampir empuk bila dicucuk garpu.', minit: 8 },
      {
        tajuk: 'Masukkan santan',
        teks: 'Kecilkan api. Masukkan santan dan garam. Kacau perlahan-lahan dan berterusan sehingga mendidih semula.',
        minit: 4,
        petua: 'Kacau berterusan supaya santan tak pecah berminyak.'
      },
      { tajuk: 'Cili padi', teks: 'Asingkan bahagian anak dahulu. Kemudian masukkan cili padi yang dititik ke dalam periuk untuk orang dewasa. Tutup api.' }
    ],
    versiAnak:
      'Asingkan sebelum masuk cili padi. Untuk si 2 tahun, lenyek sedikit labu dengan nasi. Si kecil 6 bulan+ boleh rasa labu kukus yang dilenyek — lihat resepi "Puri Labu Pertama".',
    amaran: ['Udang kering — alahan makanan laut. Boleh ganti dengan ikan bilis atau tinggalkan.']
  },
  {
    id: 'nasi-goreng-kampung',
    nama: 'Nasi Goreng Kampung',
    ringkasan: 'Nasi goreng ikan bilis, kangkung dan cili padi tumbuk. Cara terbaik habiskan nasi semalam.',
    kategori: 'melayu',
    masa: 25,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 3,
    tag: ['cepat', 'nasi'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'nasi sejuk', nota: 'nasi semalam paling baik' },
          { qty: 0.5, unit: 'cawan', nama: 'ikan bilis', nota: 'basuh, toskan' },
          { qty: 1, unit: 'genggam', nama: 'kangkung', nota: 'potong 5 cm' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 6, unit: 'biji', nama: 'cili padi' },
          { qty: 0.5, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true, nota: 'pilihan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk', teks: 'Tumbuk bawang merah, bawang putih dan belacan sehingga lumat. Asingkan cili padi — tumbuk berasingan.' },
      { tajuk: 'Goreng ikan bilis', teks: 'Panaskan minyak, goreng ikan bilis sampai garing. Angkat separuh untuk tabur nanti.', minit: 4 },
      { tajuk: 'Tumis bawang', teks: 'Masukkan bawang tumbuk dan tumis sampai wangi dan kekuningan.', minit: 3 },
      { tajuk: 'Telur', teks: 'Tolak tumisan ke tepi. Pecahkan telur dan kacau orak-arik sampai separuh masak.' },
      {
        tajuk: 'Masukkan nasi',
        teks: 'Masukkan nasi, garam dan kicap. Gaul dengan api besar sehingga nasi panas dan rata.',
        minit: 4,
        petua: 'Ini masa untuk asingkan bahagian anak — sebelum cili padi masuk.'
      },
      { tajuk: 'Cili & kangkung', teks: 'Masukkan cili padi tumbuk dan kangkung. Gaul 1–2 minit sampai kangkung layu. Tabur ikan bilis goreng dan hidang.', minit: 2 }
    ],
    versiAnak:
      'Selepas langkah 5, cedok dulu 1–2 senduk nasi untuk anak-anak — jadi "nasi goreng telur". Si 2 tahun: pastikan ikan bilis lembut atau buang yang keras.'
  },
  {
    id: 'ikan-goreng-kunyit',
    nama: 'Ikan Kembung Goreng Kunyit',
    ringkasan: 'Lauk paling ringkas tapi paling kena — ikan kembung garing berperap kunyit dan garam.',
    kategori: 'melayu',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ikan', 'cepat', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'ekor', nama: 'ikan kembung', nota: 'siang, toreh 2–3 kali setiap sisi' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan, untuk dewasa' },
          { nama: 'minyak untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Lumur ikan dengan kunyit dan garam, termasuk dalam torehan dan perut. Biar 15 minit.', minit: 15 },
      {
        tajuk: 'Panaskan minyak',
        teks: 'Panaskan minyak secukupnya (separuh tenggelam ikan) dengan api sederhana besar.',
        petua: 'Lap ikan dengan tisu dulu — kurang percikan minyak.'
      },
      { tajuk: 'Goreng sisi pertama', teks: 'Masukkan ikan perlahan-lahan. Jangan alih! Biar garing.', minit: 5 },
      { tajuk: 'Terbalikkan', teks: 'Terbalikkan dan goreng sisi kedua sampai keemasan dan garing.', minit: 4 },
      { tajuk: 'Toskan', teks: 'Angkat dan letak atas tisu dapur. Hidang dengan nasi panas, kicap dan ulam.' }
    ],
    versiAnak:
      'Sesuai untuk semua. Untuk si 2 tahun, ambil isi di bahagian belakang (kurang tulang halus), lenyek dengan nasi dan sedikit kuah sayur.',
    amaran: ['Tulang ikan kembung halus — buang dengan teliti untuk budak-budak.']
  },
  {
    id: 'sup-ayam',
    nama: 'Sup Ayam Kampung',
    ringkasan: 'Sup ayam rempah yang menghangatkan dengan kentang dan lobak merah. Kegemaran seisi rumah.',
    kategori: 'melayu',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['sup', 'mesra-anak', 'ayam'],
    bahan: [
      {
        tajuk: 'Utama',
        bahan: [
          { qty: 0.5, unit: 'ekor', nama: 'ayam', nota: 'potong kecil' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong bulat' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 6, unit: 'cawan', nama: 'air' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { nama: 'daun sup & daun bawang', nota: 'hiris' },
          { nama: 'bawang goreng', nota: 'untuk tabur' }
        ]
      },
      {
        tajuk: 'Bahan tumbuk & rempah',
        bahan: [
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'sudu besar', nama: 'rempah sup', semakHalal: true },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 1, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 3, unit: 'biji', nama: 'bunga cengkih' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk', teks: 'Tumbuk bawang merah, bawang putih dan halia. Bancuh rempah sup dengan 3 sudu besar air jadi pes.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis kayu manis, bunga lawang dan cengkih, kemudian bahan tumbuk sampai wangi. Masukkan pes rempah sup, tumis sebentar.', minit: 4 },
      { tajuk: 'Masukkan ayam', teks: 'Masukkan ayam dan gaul sehingga ayam berubah warna.', minit: 3 },
      { tajuk: 'Rebus', teks: 'Masukkan air. Biar mendidih, kemudian kecilkan api dan reneh.', minit: 20 },
      { tajuk: 'Sayur', teks: 'Masukkan kentang dan lobak merah. Masak sehingga empuk.', minit: 15 },
      { tajuk: 'Siapkan', teks: 'Masukkan tomato dan garam. Masak 2 minit. Tabur daun sup, daun bawang dan bawang goreng.', minit: 2 }
    ],
    versiAnak:
      'Sup ini memang mesra anak. Untuk si 2 tahun, carik ayam dan lenyek kentang dengan nasi. Kurangkan garam pada mangkuk dia (tambah garam orang dewasa di mangkuk sendiri).'
  }
];
