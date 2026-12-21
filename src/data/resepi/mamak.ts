import type { Resepi } from '../types';

// Mamak & India. Semua daging mesti dari sumber halal.
// Minyak sapi (ghee), susu pekat, mi kuning dan serbuk rempah: semak logo halal JAKIM.
const TIP_ANAK_KARI =
  'Sendukkan sedikit kuah sebelum masukkan cili kering / serbuk cili, kemudian cairkan dengan sedikit santan atau air untuk si 2 dan 5 tahun.';

export const MAMAK: Resepi[] = [
  {
    id: 'roti-canai',
    nama: 'Roti Canai',
    ringkasan: 'Roti lapis rangup di luar, lembut berlapis di dalam. Makan dengan kuah dal atau kari — sarapan mamak paling klasik.',
    kategori: 'mamak-india',
    masa: 600,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 8,
    tag: ['roti', 'sarapan', 'mamak'],
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung gandum', nota: 'tepung serbaguna' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi (ghee)', semakHalal: true },
          { qty: 230, unit: 'ml', nama: 'air suam', nota: 'tambah sedikit-sedikit' }
        ]
      },
      {
        tajuk: 'Untuk rendam & tebar',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'minyak masak' },
          { qty: 3, unit: 'sudu besar', nama: 'marjerin atau minyak sapi', semakHalal: true }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Uli doh',
        teks: 'Campur tepung, garam dan gula. Masukkan telur, susu pekat, minyak sapi dan air sedikit demi sedikit. Uli 10 minit sehingga licin, lembut dan tidak melekit di tangan.',
        minit: 10
      },
      { tajuk: 'Rehat pertama', teks: 'Tutup doh dan rehatkan.', minit: 20 },
      {
        tajuk: 'Bahagi & rendam minyak',
        teks: 'Bahagi kepada 8 bebola (±100 g). Gulung licin, susun dalam bekas, lumur rata dengan minyak sampai bebola hampir tenggelam. Tutup dan rehatkan sekurang-kurangnya 8 jam (atau semalaman pada suhu bilik).',
        minit: 480,
        petua: 'Rehat lama inilah rahsia doh boleh ditebar nipis tanpa koyak. Buat malam sebelum, masak pagi esoknya.'
      },
      {
        tajuk: 'Tebar nipis',
        teks: 'Sapu minyak di atas meja. Tekan bebola jadi leper, kemudian tarik dan regang perlahan-lahan dengan hujung jari sehingga sangat nipis — hampir boleh nampak meja. Koyak kecil tidak mengapa.',
        petua: 'Tak pandai tebar ala mamak? Gelek dengan penggelek seluas mungkin, kemudian tarik tepinya dengan jari.'
      },
      {
        tajuk: 'Lipat',
        teks: 'Sapu sedikit marjerin. Lipat tepi atas dan bawah ke tengah, kemudian kiri dan kanan supaya jadi segi empat berlapis. Atau gulung jadi tali dan pusing jadi lingkaran, kemudian tekan leper.'
      },
      {
        tajuk: 'Masak',
        teks: 'Panaskan kuali leper / tawa dengan sedikit minyak, api sederhana. Masak 2–3 minit setiap belah sehingga perang keemasan dan garing.',
        minit: 5
      },
      {
        tajuk: 'Tepuk',
        teks: 'Angkat dan terus tepuk dari tepi ke tengah dengan kedua-dua tapak tangan (berhati-hati, panas) supaya lapisan terbuka dan gebu.'
      }
    ],
    petua: [
      'Roti telur: pecahkan sebiji telur di tengah doh yang ditebar sebelum dilipat.',
      'Simpan doh yang sudah direndam minyak dalam peti sejuk sehingga 2 hari. Keluarkan 1 jam sebelum ditebar.'
    ],
    versiAnak: 'Roti kosong sesuai untuk si 2 tahun — koyak kecil-kecil dan cicah kuah dal yang tidak pedas. Si 5 tahun suka roti telur atau roti gula.',
    amaran: ['Mengandungi gluten, telur dan susu.']
  },
  {
    id: 'kuah-dal',
    nama: 'Kuah Dal',
    ringkasan: 'Kuah kacang dal kuning yang lemak berempah dengan sayur — teman roti canai, capati dan thosai.',
    kategori: 'mamak-india',
    masa: 50,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 6,
    tag: ['dal', 'kuah', 'sayur', 'mamak'],
    bahan: [
      {
        tajuk: 'Rebus dal',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kacang dal kuning (toor / masoor)', nota: 'basuh, rendam 30 minit' },
          { qty: 5, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'biji', nama: 'kentang', nota: 'potong dadu' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong dadu' },
          { qty: 1, unit: 'biji', nama: 'terung kecil', nota: 'potong, pilihan' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 4' }
        ]
      },
      {
        tajuk: 'Tumis (tadka)',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak atau minyak sapi', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'biji sawi' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih' },
          { qty: 2, unit: 'tangkai', nama: 'daun kari' },
          { qty: 3, unit: 'batang', nama: 'cili kering', nota: 'patah dua' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk kari daging', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'santan', nota: 'pilihan, untuk lebih lemak' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Rebus dal',
        teks: 'Rebus dal bersama air dan kunyit sehingga lembut dan mula hancur. Buang buih yang naik.',
        minit: 25,
        petua: 'Periuk tekanan: 3 wisel sahaja.'
      },
      { tajuk: 'Masukkan sayur', teks: 'Masukkan kentang, lobak dan terung. Reneh sehingga empuk.', minit: 12 },
      {
        tajuk: 'Tadka',
        teks: 'Dalam kuali lain, panaskan minyak. Masukkan biji sawi — bila meletup, masukkan jintan, daun kari dan cili kering. Kemudian bawang besar dan bawang putih, tumis sehingga layu keperangan.',
        minit: 5
      },
      { tajuk: 'Rempah', teks: 'Masukkan serbuk kari bersama 2 sudu besar air. Kacau sehingga garing dan naik minyak.', minit: 3 },
      {
        tajuk: 'Satukan',
        teks: 'Tuang tumisan ke dalam periuk dal. Masukkan tomato, santan dan garam. Reneh sehingga pekat seperti kuah roti canai. Tambah air jika terlalu pekat.',
        minit: 5
      }
    ],
    petua: ['Dal akan memekat bila sejuk — cairkan dengan air panas ketika dipanaskan semula.'],
    versiAnak: 'Asingkan dal dan sayur selepas langkah 2, sebelum tadka bercili. Tumis sedikit bawang tanpa cili untuk bahagian anak. Dal lembut sesuai juga untuk bayi 8 bulan+ (tanpa garam).',
  },
  {
    id: 'kari-ayam-mamak',
    nama: 'Kari Ayam Mamak',
    ringkasan: 'Kari ayam kental berkentang dengan bau rempah tumis dan daun kari — sesuai dengan nasi atau roti.',
    kategori: 'mamak-india',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['kari', 'ayam', 'mamak'],
    bahan: [
      {
        tajuk: 'Perap',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (±1.5 kg)', nota: 'potong 12' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Rempah',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'serbuk kari ayam', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili', nota: 'kurangkan jika tak suka pedas' },
          { qty: 4, unit: 'sudu besar', nama: 'air', nota: 'bancuh jadi pes' }
        ]
      },
      {
        tajuk: 'Tumisan',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' },
          { qty: 1, unit: 'set', nama: 'rempah empat sekawan', nota: 'kayu manis, bunga lawang, buah pelaga, cengkih' },
          { qty: 2, unit: 'tangkai', nama: 'daun kari' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'kisar' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'kisar' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'kisar' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'belah 4' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 250, unit: 'ml', nama: 'santan' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap ayam', teks: 'Gaul ayam dengan kunyit dan garam. Biarkan sementara menyediakan bahan lain.', minit: 15 },
      {
        tajuk: 'Tumis rempah kering',
        teks: 'Panaskan minyak. Masukkan rempah empat sekawan dan daun kari sehingga naik bau.',
        minit: 1
      },
      { tajuk: 'Bahan kisar', teks: 'Masukkan bawang, bawang putih dan halia kisar. Tumis sehingga keperangan dan tidak berbau mentah.', minit: 8 },
      {
        tajuk: 'Pes kari',
        teks: 'Masukkan pes kari dan cili. Kacau api sederhana sehingga pekat, garing dan minyak terpisah (pecah minyak).',
        minit: 10,
        petua: 'Jangan cepat-cepat — rempah yang cukup masak tidak berpasir dan tak buat sakit perut.'
      },
      { tajuk: 'Ayam', teks: 'Masukkan ayam, gaul rata dengan rempah dan masak sehingga ayam bertukar warna.', minit: 5 },
      { tajuk: 'Reneh', teks: 'Masukkan air dan kentang. Tutup dan reneh sehingga ayam dan kentang empuk.', minit: 25 },
      {
        tajuk: 'Santan',
        teks: 'Masukkan santan, tomato dan garam. Kacau perlahan dan biarkan mendidih sekejap. Jangan tutup selepas masuk santan.',
        minit: 5
      }
    ],
    petua: ['Lebih sedap keesokan hari — rempah lebih meresap.', 'Ganti ayam dengan daging: reneh 1½ jam sebelum masuk kentang.'],
    versiAnak: TIP_ANAK_KARI + ' Atau kurangkan serbuk cili dan gunakan serbuk kari "tidak pedas" untuk seluruh periuk.',
    amaran: ['Tulang ayam kecil — buang untuk si 2 tahun.']
  },
  {
    id: 'kurma-ayam',
    nama: 'Kurma Ayam',
    ringkasan: 'Kuah putih lemak berempah wangi, langsung tak pedas. Kegemaran budak-budak dan wajib di majlis kenduri.',
    kategori: 'mamak-india',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['kurma', 'ayam', 'kenduri', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (±1.5 kg)', nota: 'potong 12' },
          { qty: 4, unit: 'sudu besar', nama: 'rempah kurma', semakHalal: true, nota: 'bancuh dengan sedikit air' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak sapi atau minyak masak', semakHalal: true },
          { qty: 1, unit: 'set', nama: 'rempah empat sekawan' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: '1 kisar, 1 hiris bulat' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'kisar' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'kisar' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'belah 4' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong serong' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'sudu besar', nama: 'susu cair atau yogurt asli', semakHalal: true, nota: 'pilihan' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 2, unit: 'batang', nama: 'cili hijau', nota: 'belah, untuk bau sahaja' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak sapi. Tumis rempah empat sekawan sehingga wangi, kemudian bawang, bawang putih dan halia kisar sehingga layu (jangan sampai perang).', minit: 6 },
      { tajuk: 'Rempah kurma', teks: 'Masukkan pes kurma. Kacau api perlahan sehingga pekat dan naik minyak.', minit: 6 },
      { tajuk: 'Ayam & sayur', teks: 'Masukkan ayam, gaul rata. Tuang air, masukkan kentang dan lobak. Tutup dan reneh.', minit: 25 },
      {
        tajuk: 'Santan',
        teks: 'Masukkan santan, susu, gula dan garam. Kacau perlahan sehingga mendidih.',
        minit: 5
      },
      { tajuk: 'Siap', teks: 'Masukkan tomato, bawang hiris bulat dan cili hijau. Masak 2 minit lagi lalu tutup api.', minit: 2 }
    ],
    petua: ['Kuah kurma sepatutnya kuning pucat dan pekat sederhana, bukan merah.'],
    versiAnak: 'Ini lauk paling selamat untuk budak — buang cili hijau sebelum menyenduk. Lenyek kentang dengan kuah untuk si 2 tahun.',
    amaran: ['Tulang ayam kecil — buang untuk si 2 tahun.']
  },
  {
    id: 'mi-goreng-mamak',
    nama: 'Mi Goreng Mamak',
    ringkasan: 'Mi kuning goreng masam manis pedas dengan tauhu, kentang, sotong dan sayur sawi. Perah limau kasturi!',
    kategori: 'mamak-india',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 3,
    tag: ['mi', 'goreng', 'mamak', 'cepat'],
    bahan: [
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'cili boh', nota: 'tambah ikut tahap pedas' }
        ]
      },
      {
        tajuk: 'Mi',
        bahan: [
          { qty: 400, unit: 'g', nama: 'mi kuning', semakHalal: true, nota: 'bilas dengan air panas' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 150, unit: 'g', nama: 'udang atau sotong', nota: 'pilihan' },
          { qty: 1, unit: 'keping', nama: 'tauhu keras', nota: 'goreng, potong dadu' },
          { qty: 1, unit: 'biji', nama: 'kentang rebus', nota: 'potong dadu' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'potong 2 inci' },
          { qty: 1, unit: 'cawan', nama: 'taugeh' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong ulas' },
          { qty: 3, unit: 'biji', nama: 'limau kasturi', nota: 'untuk hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh sos', teks: 'Campurkan semua bahan sos dalam mangkuk. Sediakan semua bahan berhampiran dapur — mi goreng dimasak dengan cepat.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak dengan api besar. Tumis bawang putih dan bawang besar sehingga wangi. Masukkan udang / sotong sehingga hampir masak.', minit: 2 },
      { tajuk: 'Telur', teks: 'Tolak ke tepi. Pecahkan telur di tengah kuali, kacau hancur kasar.', minit: 1 },
      { tajuk: 'Mi & sos', teks: 'Masukkan mi dan sos. Gaul laju sehingga mi bersalut warna sekata.', minit: 2 },
      { tajuk: 'Isi', teks: 'Masukkan tauhu, kentang (biar hancur sedikit — itu rahsia mi mamak yang "basah"), sawi, taugeh dan tomato. Gaul 1–2 minit sahaja supaya sayur masih rangup.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Hidang panas dengan limau kasturi dan hirisan timun.' }
    ],
    petua: ['Masak satu atau dua hidangan setiap kali — kuali yang terlalu penuh akan buat mi lembik, bukan "wok hei".'],
    versiAnak: 'Ketepikan sebahagian mi selepas langkah 3, goreng dengan kicap manis dan sos tomato sahaja (tanpa sos cili dan cili boh). Potong mi pendek untuk si 2 tahun.',
    amaran: ['Udang dan sotong — alahan makanan laut. Mi kuning mengandungi gluten dan telur.']
  },
  {
    id: 'nasi-briyani-ayam',
    nama: 'Nasi Briyani Ayam',
    ringkasan: 'Nasi basmathi wangi berlapis dengan ayam masala, bawang goreng, daun pudina dan sedikit kunyit.',
    kategori: 'mamak-india',
    masa: 120,
    tahap: 'Mencabar',
    pedas: 1,
    hidangan: 6,
    tag: ['nasi', 'briyani', 'ayam', 'kenduri'],
    bahan: [
      {
        tajuk: 'Ayam masala',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (±1.5 kg)', nota: 'potong 12' },
          { qty: 1, unit: 'cawan', nama: 'yogurt asli', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'rempah briyani', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 1, unit: 'sudu besar', nama: 'halia & bawang putih kisar' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong dadu' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina & ketumbar' }
        ]
      },
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras basmathi', nota: 'basuh, rendam 30 minit' },
          { qty: 1, unit: 'set', nama: 'rempah empat sekawan' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak sapi', semakHalal: true }
        ]
      },
      {
        tajuk: 'Lapisan',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis, goreng garing' },
          { qty: 0.25, unit: 'cawan', nama: 'susu segar suam', semakHalal: true },
          { qty: 1, unit: 'cubit', nama: 'kunyit atau pewarna kuning', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan yogurt, rempah briyani, serbuk cili, halia-bawang putih dan garam. Perap sekurang-kurangnya 1 jam (semalaman lebih sedap).', minit: 60 },
      { tajuk: 'Bawang goreng', teks: 'Goreng bawang hiris dalam minyak banyak, api sederhana, sehingga perang keemasan dan garing. Toskan di atas tisu. Simpan minyaknya.', minit: 12 },
      {
        tajuk: 'Masak ayam',
        teks: 'Dalam periuk berat, panaskan 3 sudu minyak bawang tadi. Masukkan ayam perap, tomato dan separuh bawang goreng. Masak, kemudian tutup dan reneh sehingga ayam empuk dan kuah pekat.',
        minit: 30
      },
      {
        tajuk: 'Celur nasi',
        teks: 'Didihkan air banyak dengan rempah empat sekawan, pandan dan garam (masin seperti air laut). Masukkan beras dan rebus sehingga 70% masak — bila dipicit, tengahnya masih keras.',
        minit: 6,
        petua: 'Jangan rebus sampai masak penuh — nasi akan masak lagi semasa "dum".'
      },
      {
        tajuk: 'Lapis',
        teks: 'Toskan nasi. Ratakan nasi di atas ayam dalam periuk. Tabur baki bawang goreng, pudina dan ketumbar. Renjis susu yang dicampur kunyit di beberapa tempat dan siram minyak sapi.'
      },
      {
        tajuk: '"Dum"',
        teks: 'Tutup periuk rapat (lapik dengan kain atau aluminium foil). Masak api paling perlahan.',
        minit: 25,
        petua: 'Letak kuali leper di bawah periuk supaya bahagian bawah tidak hangus.'
      },
      { tajuk: 'Hidang', teks: 'Gaul perlahan dari bawah supaya warna putih dan kuning bercampur. Hidang dengan acar timun dan dalca.' }
    ],
    petua: ['Basmathi mesti direndam dan dicelur dalam air banyak — itulah yang membuatkan butirnya panjang dan tidak melekat.'],
    versiAnak: 'Kurangkan serbuk cili kepada ½ sudu teh dan budak-budak boleh makan sekali. Buang rempah keras (kayu manis, bunga lawang, cengkih) dari pinggan anak.',
    amaran: ['Rempah keras seperti bunga lawang dan cengkih boleh menyebabkan tercekik — keluarkan dari pinggan budak.']
  },
  {
    id: 'murtabak-ayam',
    nama: 'Murtabak Ayam',
    ringkasan: 'Roti nipis berinti daging ayam cincang, telur dan bawang — garing di luar, berjus di dalam. Cicah kari dan acar bawang.',
    kategori: 'mamak-india',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['murtabak', 'ayam', 'ramadan', 'mamak'],
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 400, unit: 'g', nama: 'ayam cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: '1 cincang, 1 hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk kari daging', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 5, unit: 'biji', nama: 'telur' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'doh roti canai', nota: 'lihat resepi Roti Canai, atau beli doh beku', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'minyak sapi atau minyak masak', semakHalal: true }
        ]
      },
      {
        tajuk: 'Acar bawang',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'potong dadu' },
          { qty: 2, unit: 'sudu besar', nama: 'cuka', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak inti', teks: 'Tumis bawang cincang dan bawang putih sehingga wangi. Masukkan serbuk kari dengan sedikit air, masak sehingga garing. Masukkan ayam cincang, garam dan gula. Masak sehingga kering. Sejukkan.', minit: 15 },
      { tajuk: 'Campur telur', teks: 'Sebelum membalut, campurkan ¼ inti dengan sebiji telur, sedikit bawang hiris dan daun bawang. Buat satu-satu supaya inti tidak berair.' },
      { tajuk: 'Tebar doh', teks: 'Tebar doh roti canai senipis dan seluas mungkin di atas meja berminyak (lihat resepi Roti Canai).' },
      { tajuk: 'Balut', teks: 'Letak doh di atas kuali leper panas. Terus tuang inti di tengah dan ratakan jadi segi empat. Lipat keempat-empat sisi doh ke atas inti seperti sampul surat.' },
      {
        tajuk: 'Goreng',
        teks: 'Siram minyak sapi di sekeliling. Masak api sederhana 3–4 minit setiap belah sehingga perang garing dan telur di dalam masak. Balikkan dengan berhati-hati.',
        minit: 8
      },
      { tajuk: 'Acar & hidang', teks: 'Gaul semua bahan acar. Potong murtabak jadi 9 petak dan hidang dengan acar bawang serta kuah kari ayam atau dal.' }
    ],
    petua: ['Doh terlalu tebal = murtabak keras. Kalau susah tebar, guna kulit popia besar sebagai jalan pintas.'],
    versiAnak: 'Kurangkan serbuk kari kepada 1 sudu besar — murtabak ayam memang tidak pedas. Budak suka cicah dengan sos tomato.',
    amaran: ['Mengandungi gluten dan telur.']
  },
  {
    id: 'thosai',
    nama: 'Thosai & Chutney Kelapa',
    ringkasan: 'Lempeng nipis rangup dari adunan beras dan kacang dal yang ditapai semalaman. Ringan dan berkhasiat untuk sarapan.',
    kategori: 'mamak-india',
    masa: 900,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['thosai', 'sarapan', 'india', 'tanpa gluten'],
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras biasa' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang urad dal (dal putih tanpa kulit)' },
          { qty: 1, unit: 'sudu teh', nama: 'biji halba' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'air', nota: 'untuk mengisar' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi atau minyak', semakHalal: true, nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Chutney kelapa',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kelapa parut putih' },
          { qty: 2, unit: 'sudu besar', nama: 'kacang kuda goreng (pottukadalai)', nota: 'pilihan' },
          { qty: 1, unit: 'batang', nama: 'cili hijau', nota: 'pilihan' },
          { qty: 0.5, unit: 'inci', nama: 'halia' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'biji sawi' },
          { qty: 1, unit: 'tangkai', nama: 'daun kari' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam', teks: 'Rendam beras dalam satu mangkuk, urad dal dan halba dalam mangkuk lain.', minit: 300 },
      { tajuk: 'Kisar', teks: 'Kisar urad dal sehingga sangat licin dan gebu. Kisar beras sehingga hampir licin (sedikit berpasir). Campurkan kedua-duanya dengan garam — kepekatan seperti adunan kek.' },
      {
        tajuk: 'Tapai',
        teks: 'Tutup dan biarkan di tempat suam 8–12 jam sehingga adunan naik hampir dua kali ganda dan berbau sedikit masam.',
        minit: 600,
        petua: 'Ini tapaian semula jadi dari beras dan dal, sama seperti tapai roti — tidak memabukkan dan halal.'
      },
      { tajuk: 'Chutney', teks: 'Kisar kelapa, kacang, cili, halia, garam dan air sehingga licin. Panaskan minyak, letupkan biji sawi dan daun kari, tuang ke atas chutney.' },
      {
        tajuk: 'Tuang & ratakan',
        teks: 'Panaskan kuali leper tidak melekat, api sederhana. Tuang satu senduk adunan di tengah dan terus ratakan dengan bahagian bawah senduk, buat bulatan dari tengah ke luar sehingga nipis.',
        petua: 'Kalau adunan melekat pada senduk, kuali belum cukup panas.'
      },
      { tajuk: 'Masak', teks: 'Titiskan minyak sapi di sekeliling. Masak sehingga bahagian bawah perang keemasan dan tepi mula terangkat. Tak perlu terbalikkan untuk thosai garing.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Lipat dua atau gulung. Hidang segera dengan chutney kelapa dan kuah dal atau sambar.' }
    ],
    petua: ['Adunan tahan 3 hari dalam peti sejuk — makin masam makin sedap. Keluarkan 30 minit sebelum digunakan.', 'Uttapam: tuang adunan lebih tebal dan tabur bawang, tomato dan daun ketumbar di atas.'],
    versiAnak: 'Thosai kosong tidak pedas langsung — sesuai untuk si 2 tahun. Buat chutney tanpa cili. Ramai budak suka thosai dengan sedikit gula atau ghee.',
  },
  {
    id: 'capati',
    nama: 'Capati',
    ringkasan: 'Roti tepung atta tanpa yis yang lembut dan kembung. Lebih ringan dari roti canai — sedap dengan dal atau kurma.',
    kategori: 'mamak-india',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 10,
    tag: ['roti', 'capati', 'india', 'sihat'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'tepung atta (tepung gandum penuh)' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak atau minyak sapi', semakHalal: true },
          { qty: 0.75, unit: 'cawan', nama: 'air suam', nota: 'lebih kurang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi', semakHalal: true, nota: 'untuk sapu, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Uli', teks: 'Campur tepung, garam dan minyak. Masukkan air sedikit demi sedikit dan uli sehingga doh lembut dan licin — lebih lembut dari doh roti.', minit: 8 },
      { tajuk: 'Rehat', teks: 'Tutup dengan kain lembap dan rehatkan.', minit: 20 },
      { tajuk: 'Gelek', teks: 'Bahagi kepada 10 bebola. Tabur tepung dan gelek setiap satu jadi bulatan nipis (±15 cm), pusingkan doh sedikit setiap kali menggelek supaya bulat.' },
      { tajuk: 'Masak belah pertama', teks: 'Letak di atas kuali leper panas (tanpa minyak). Masak sehingga muncul gelembung kecil.', minit: 1 },
      {
        tajuk: 'Kembungkan',
        teks: 'Terbalikkan. Bila muncul tompok perang di bawah, terbalikkan lagi dan tekan perlahan tepi capati dengan kain lipat — capati akan kembung macam belon.',
        minit: 1,
        petua: 'Kembung = lapisan dalam masak dan lembut. Atau letak terus atas api dapur gas sekejap dengan penyepit.'
      },
      { tajuk: 'Simpan lembut', teks: 'Sapu sedikit minyak sapi dan susun dalam bekas bertutup yang dilapik kain supaya kekal lembut.' }
    ],
    petua: ['Tepung atta ada di kedai India atau pasar raya (bahagian tepung). Boleh campur separuh tepung gandum biasa jika tiada.'],
    versiAnak: 'Capati kosong sesuai untuk si 2 tahun sebagai makanan jari — koyak jadi jalur. Si 5 tahun boleh gulung capati dengan telur hancur atau kurma.',
    amaran: ['Mengandungi gluten.']
  },
  {
    id: 'kari-kepala-ikan',
    nama: 'Kari Kepala Ikan',
    ringkasan: 'Kari ikan masam pedas dengan bendi, terung dan tomato — kuah asam jawa yang buat nasi putih licin sepinggan.',
    kategori: 'mamak-india',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 5,
    tag: ['kari', 'ikan', 'mamak'],
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'kepala ikan merah / jenahak (±1 kg)', nota: 'belah dua; atau 600 g ikan potong' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'rempah tumis (biji sawi, halba, jintan)' },
          { qty: 2, unit: 'tangkai', nama: 'daun kari' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'kisar' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'kisar' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'kisar' },
          { qty: 5, unit: 'sudu besar', nama: 'serbuk kari ikan', semakHalal: true, nota: 'bancuh dengan air' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili' },
          { qty: 1, unit: 'genggam', nama: 'asam jawa', nota: 'ramas dengan 3 cawan air, tapis' },
          { qty: 200, unit: 'ml', nama: 'santan' },
          { qty: 8, unit: 'batang', nama: 'bendi' },
          { qty: 1, unit: 'biji', nama: 'terung', nota: 'potong 6' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 3, unit: 'batang', nama: 'cili hijau', nota: 'belah' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan ikan', teks: 'Cuci kepala ikan, buang insang dan sisik. Lumur dengan kunyit dan garam, ketepikan.', minit: 10 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Masukkan rempah tumis dan daun kari sehingga meletup, kemudian bahan kisar. Tumis sehingga keperangan.', minit: 6 },
      { tajuk: 'Rempah', teks: 'Masukkan pes kari dan serbuk cili. Masak sehingga pecah minyak.', minit: 10 },
      { tajuk: 'Kuah asam', teks: 'Tuang air asam jawa. Masukkan terung dan bendi. Biarkan mendidih.', minit: 8 },
      {
        tajuk: 'Ikan',
        teks: 'Masukkan kepala ikan. Jangan kacau kuat — goyang periuk sahaja supaya ikan tidak hancur. Masak sehingga isi ikan legap.',
        minit: 10
      },
      { tajuk: 'Siap', teks: 'Masukkan santan, tomato, cili hijau, gula dan garam. Rasa — patut masam, masin dan pedas yang seimbang. Biar mendidih sekali lalu tutup api.', minit: 3 }
    ],
    petua: ['Bendi dimasukkan awal supaya lendirnya menjadikan kuah pekat — atau goreng dulu jika tak suka berlendir.'],
    versiAnak: 'Kari ini pedas. Untuk budak, rebus seketul isi ikan dengan sedikit kuah sebelum masuk serbuk cili, tambah santan, atau beri isi ikan dan sayur sahaja dengan nasi.',
    amaran: ['Tulang ikan banyak di kepala ikan — asingkan isi dengan teliti sebelum beri kepada budak-budak.']
  },
  {
    id: 'rojak-mamak',
    nama: 'Rojak Mamak (Pasembur)',
    ringkasan: 'Cucur udang, tauhu, kentang, telur rebus, sengkuang dan timun disiram kuah kacang manis pedas.',
    kategori: 'mamak-india',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['rojak', 'pasembur', 'kuah kacang', 'mamak'],
    bahan: [
      {
        tajuk: 'Kuah kacang',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'ubi keledek', nota: 'rebus, lenyek' },
          { qty: 1, unit: 'cawan', nama: 'kacang tanah goreng', nota: 'tumbuk kasar' },
          { qty: 2, unit: 'sudu besar', nama: 'cili boh' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan sangai', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'cucur udang', nota: 'lihat resepi Cucur Udang' },
          { qty: 2, unit: 'keping', nama: 'tauhu keras', nota: 'goreng, potong' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'rebus, potong' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'rebus, belah' },
          { qty: 1, unit: 'biji', nama: 'sengkuang kecil', nota: 'hiris halus' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'hiris halus' },
          { qty: 1, unit: 'cawan', nama: 'taugeh', nota: 'celur' },
          { qty: 1, unit: 'cawan', nama: 'keropok udang', semakHalal: true, nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Masak kuah',
        teks: 'Rebus air bersama ubi keledek lenyek, cili boh, gula, sos cili, asam jawa dan garam. Kacau selalu dengan api perlahan sehingga pekat dan berkilat.',
        minit: 15
      },
      { tajuk: 'Kacang', teks: 'Masukkan kacang tumbuk dan bijan. Kacau 2 minit lagi. Kuah patut pekat — boleh menyalut belakang sudu.', minit: 2 },
      { tajuk: 'Potong isi', teks: 'Potong cucur udang, tauhu, kentang dan telur kepada saiz sesuap.' },
      { tajuk: 'Susun', teks: 'Susun sengkuang, timun dan taugeh di dasar pinggan. Letak cucur, tauhu, kentang dan telur di atas.' },
      { tajuk: 'Siram', teks: 'Siram kuah kacang panas tepat sebelum dimakan, tabur keropok yang dihancurkan.' }
    ],
    petua: ['Ubi keledek ialah rahsia kuah rojak mamak yang manis pekat dan berwarna oren.'],
    versiAnak: 'Asingkan sebahagian kuah sebelum masuk cili boh dan sos cili (tambah sedikit sos tomato). Si 2 tahun: tauhu, kentang dan telur sahaja.',
    amaran: [
      'Kacang tanah — alahan biasa. Jangan beri kacang tanah bulat kepada budak bawah 5 tahun (tercekik); kuah yang ditumbuk halus lebih selamat.',
      'Cucur udang dan keropok — alahan makanan laut.'
    ]
  },
  {
    id: 'teh-tarik',
    nama: 'Teh Tarik',
    ringkasan: 'Teh susu pekat yang "ditarik" dari tinggi sampai berbuih tebal. Air rasmi Malaysia!',
    kategori: 'mamak-india',
    minuman: 'teh',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['minuman', 'teh', 'mamak'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'serbuk teh hitam', nota: 'jenis BOH / teh debu' },
          { qty: 2, unit: 'cawan', nama: 'air mendidih' },
          { qty: 3, unit: 'sudu besar', nama: 'susu pekat manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'susu cair', semakHalal: true }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Bancuh teh',
        teks: 'Masukkan serbuk teh dalam uncang kain atau penapis. Tuang air mendidih dan biarkan teh keluar pekat.',
        minit: 4,
        petua: 'Teh mesti pekat — susu akan mencairkannya.'
      },
      { tajuk: 'Tapis', teks: 'Tapis ke dalam jag. Masukkan susu pekat dan susu cair, kacau sehingga larut.' },
      {
        tajuk: 'Tarik',
        teks: 'Tuang dari satu jag ke jag lain dari jarak yang semakin tinggi (mula rendah dahulu!) 5–6 kali sehingga berbuih tebal di atas dan suhu sesuai diminum.',
        petua: 'Berlatih dengan air sejuk dalam sinki dulu. Jag besi bertangkai paling mudah.'
      },
      { tajuk: 'Hidang', teks: 'Tuang ke dalam gelas dengan buih di atas. Kurang manis? Tambah susu cair, kurangkan susu pekat.' }
    ],
    petua: ['Teh-O tarik: tanpa susu, guna gula sahaja.', 'Kopi tarik: ganti teh dengan serbuk kopi.'],
    versiAnak: 'Teh mengandungi kafein — tidak sesuai untuk budak kecil. Untuk si 5 tahun, buat "susu tarik" (susu suam + sedikit susu pekat) dan tarik bersama-sama — mereka mesti suka!',
    amaran: ['Kafein: ibu menyusu hadkan 1–2 cawan sehari. Tidak sesuai untuk kanak-kanak bawah 5 tahun.', 'Tarik dengan berhati-hati — air panas boleh melecur.']
  }
];
