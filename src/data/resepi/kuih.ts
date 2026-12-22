import type { Resepi } from '../types';

// Kuih-muih Melayu. Tiada gelatin — semua guna tepung, santan, telur atau agar-agar.
const JUS_PANDAN = 'Kisar 15 helai daun pandan dengan 250 ml air, kemudian tapis dan perah.';

export const KUIH: Resepi[] = [
  {
    id: 'seri-muka',
    nama: 'Seri Muka',
    ringkasan: 'Lapisan pulut santan yang lemak dengan kastard pandan lembut di atas. Ratu kuih petang.',
    kategori: 'kuih',
    masa: 150,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 16,
    tag: ['kuih', 'pulut', 'pandan', 'kukus'],
    bahan: [
      {
        tajuk: 'Lapisan pulut',
        bahan: [
          { qty: 400, unit: 'g', nama: 'beras pulut', nota: 'rendam 4 jam atau semalaman' },
          { qty: 200, unit: 'ml', nama: 'santan pekat' },
          { qty: 100, unit: 'ml', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' }
        ]
      },
      {
        tajuk: 'Lapisan pandan',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 200, unit: 'g', nama: 'gula pasir' },
          { qty: 350, unit: 'ml', nama: 'santan' },
          { qty: 250, unit: 'ml', nama: 'jus pandan', nota: JUS_PANDAN },
          { qty: 45, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus pulut', teks: 'Toskan pulut. Ratakan dalam loyang 20 cm yang dilapik daun pisang atau disapu minyak. Letak pandan di atas dan kukus.', minit: 20 },
      {
        tajuk: 'Masukkan santan',
        teks: 'Campurkan santan, air dan garam. Tuang ke atas pulut, gaul rata dan kukus lagi sehingga pulut masak dan santan terserap.',
        minit: 15
      },
      {
        tajuk: 'Mampatkan',
        teks: 'Buang pandan. Tekan pulut sekuat-kuatnya dengan sudip atau bekas rata sehingga padat dan rata.',
        petua: 'Pulut yang tidak padat akan membuatkan lapisan atas tertanggal semasa dipotong.'
      },
      {
        tajuk: 'Adunan pandan',
        teks: 'Pukul telur dan gula sehingga larut (jangan sampai berbuih banyak). Masukkan santan, jus pandan, tepung dan garam. Tapis.'
      },
      {
        tajuk: 'Masak sekejap',
        teks: 'Kacau adunan atas api kecil sehingga suam dan mula pekat sedikit seperti kastard cair. Angkat.',
        minit: 5,
        petua: 'Langkah ini rahsia lapisan yang licin dan tidak terpisah dari pulut.'
      },
      {
        tajuk: 'Kukus lapisan atas',
        teks: 'Calar permukaan pulut dengan garpu. Tuang adunan pandan. Kukus dengan api sederhana kecil sehingga set di tengah. Balut tudung pengukus dengan kain supaya air tidak menitis.',
        minit: 35
      },
      { tajuk: 'Sejukkan', teks: 'Biar sejuk sepenuhnya, sekurang-kurangnya 3 jam, sebelum dipotong.', minit: 180 },
      { tajuk: 'Potong', teks: 'Potong dengan pisau plastik atau pisau yang disapu minyak.' }
    ],
    petua: ['Api terlalu kuat menyebabkan permukaan berlubang. Kecilkan api jika nampak buih.', 'Tahan sehari pada suhu bilik yang sejuk, atau 3 hari dalam peti sejuk (kukus semula sekejap).'],
    versiAnak: 'Pulut melekit — potong kecil untuk si 2 tahun dan pastikan dia duduk semasa makan.'
  },
  {
    id: 'kuih-lapis',
    nama: 'Kuih Lapis',
    ringkasan: 'Sembilan lapis merah putih yang kenyal — budak-budak suka kopek satu-satu!',
    kategori: 'kuih',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    tag: ['kuih', 'kukus', 'mesra-anak'],
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung beras' },
          { qty: 150, unit: 'g', nama: 'tepung ubi kayu (tepung tapioka)' },
          { qty: 200, unit: 'g', nama: 'gula pasir' },
          { qty: 400, unit: 'ml', nama: 'air' },
          { qty: 4, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 750, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { nama: 'pewarna merah', nota: 'beberapa titik', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Air gula', teks: 'Masak air, gula dan pandan sehingga gula larut. Biar suam.', minit: 5 },
      { tajuk: 'Adunan', teks: 'Gaul tepung beras, tepung ubi kayu, santan dan garam. Masukkan air gula suam sedikit demi sedikit. Kacau rata dan tapis.' },
      { tajuk: 'Bahagi dua', teks: 'Bahagikan adunan kepada dua. Warnakan satu bahagian dengan pewarna merah.' },
      { tajuk: 'Panaskan loyang', teks: 'Sapu minyak pada loyang 20 cm. Kukus loyang kosong.', minit: 5 },
      {
        tajuk: 'Lapis pertama',
        teks: 'Tuang 1 senduk (±120 ml) adunan putih. Kukus sehingga set.',
        minit: 5,
        petua: 'Kacau adunan setiap kali sebelum menceduk — tepung cepat mendap.'
      },
      {
        tajuk: 'Ulang berselang-seli',
        teks: 'Tuang 1 senduk adunan merah, kukus 5 minit. Ulang merah dan putih berselang-seli sehingga habis. Lapisan terakhir merah.'
      },
      { tajuk: 'Kukus akhir', teks: 'Kukus lapisan terakhir lebih lama supaya seluruh kuih masak.', minit: 20 },
      { tajuk: 'Sejukkan', teks: 'Biar sejuk sepenuhnya sebelum dipotong — sekurang-kurangnya 4 jam.', minit: 240 }
    ],
    petua: ['Guna senduk yang sama untuk setiap lapis supaya ketebalan sekata.', 'Potong dengan pisau plastik yang disapu minyak.'],
    versiAnak: 'Si 2 tahun boleh makan jalur nipis. Kuih ini kenyal — potong kecil dan awasi semasa makan.'
  },
  {
    id: 'onde-onde',
    nama: 'Onde-onde',
    ringkasan: 'Bebola pulut pandan yang meletup dengan gula melaka cair, bersalut kelapa parut.',
    kategori: 'kuih',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 30,
    tag: ['kuih', 'pulut', 'gula melaka', 'pandan'],
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung pulut' },
          { qty: 170, unit: 'ml', nama: 'jus pandan', nota: 'masukkan sedikit demi sedikit — ' + JUS_PANDAN.toLowerCase() },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Inti & salutan',
        bahan: [
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'cincang halus' },
          { qty: 150, unit: 'g', nama: 'kelapa parut putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus kelapa', teks: 'Gaul kelapa dengan garam dan kukus supaya tahan lebih lama dan tidak cepat basi.', minit: 5 },
      {
        tajuk: 'Uli doh',
        teks: 'Campur tepung pulut dan garam. Masukkan jus pandan sedikit demi sedikit sambil uli sehingga doh lembut, tidak melekat di tangan dan tidak retak.'
      },
      {
        tajuk: 'Isi',
        teks: 'Ambil doh sebesar guli besar, leperkan dan letak ½ sudu teh gula melaka. Tutup rapat dan bulatkan.',
        petua: 'Jika ada rekahan, gula melaka akan bocor semasa direbus.'
      },
      { tajuk: 'Rebus', teks: 'Masukkan ke dalam air mendidih. Bila onde-onde timbul, biar 1 minit lagi.', minit: 4 },
      { tajuk: 'Salut', teks: 'Angkat dengan penapis dan terus gulingkan dalam kelapa parut.' }
    ],
    petua: ['Paling sedap dimakan pada hari yang sama.'],
    amaran: [
      'Gula melaka di dalam sangat panas sejurus selepas direbus. Biar sejuk sebelum diberi kepada anak.',
      'Bulat dan melekit — potong empat untuk budak bawah 4 tahun.'
    ]
  },
  {
    id: 'kuih-ketayap',
    nama: 'Kuih Ketayap',
    ringkasan: 'Lempeng pandan nipis digulung dengan inti kelapa gula melaka. Wangi dan lembut.',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 14,
    tag: ['kuih', 'pandan', 'gula melaka', 'mesra-anak'],
    bahan: [
      {
        tajuk: 'Inti kelapa',
        bahan: [
          { qty: 200, unit: 'g', nama: 'kelapa parut putih' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 50, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 200, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 350, unit: 'ml', nama: 'santan cair' },
          { qty: 100, unit: 'ml', nama: 'jus pandan', nota: JUS_PANDAN },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Cairkan gula', teks: 'Masak gula melaka, air dan pandan sehingga gula cair.', minit: 3 },
      {
        tajuk: 'Inti',
        teks: 'Masukkan kelapa dan garam. Kacau atas api kecil sehingga inti melekit dan hampir kering. Sejukkan.',
        minit: 10
      },
      { tajuk: 'Adunan kulit', teks: 'Pukul semua bahan kulit sehingga licin tanpa ketul. Tapis dan rehatkan.', minit: 15 },
      {
        tajuk: 'Dadar',
        teks: 'Panaskan kuali tidak melekat 20 cm dengan api sederhana kecil. Tuang ½ senduk adunan, pusingkan kuali supaya nipis. Masak sehingga tepi terangkat — tidak perlu terbalikkan.',
        minit: 1,
        petua: 'Lempeng pertama biasanya tak cantik. Itu perkara biasa!'
      },
      { tajuk: 'Gulung', teks: 'Letak 1 sudu besar inti di bahagian bawah. Lipat tepi kiri dan kanan, kemudian gulung seperti popia.' }
    ],
    petua: ['Inti yang lebih boleh disimpan dalam peti sejuk 1 minggu — sedap juga dengan roti bakar.']
  },
  {
    id: 'cucur-udang',
    nama: 'Cucur Udang',
    ringkasan: 'Cucur rangup di luar, lembut di dalam, penuh udang dan taugeh. Teman teh petang.',
    kategori: 'kuih',
    masa: 40,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 20,
    tag: ['kuih', 'goreng', 'udang', 'minum petang'],
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung beras', nota: 'supaya rangup' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 300, unit: 'ml', nama: 'air sejuk' },
          { qty: 200, unit: 'g', nama: 'udang', nota: 'kupas, potong dua' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 1, unit: 'genggam', nama: 'taugeh' },
          { qty: 3, unit: 'batang', nama: 'daun kucai atau daun bawang', nota: 'potong 2 cm' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris (pilihan)' },
          { nama: 'minyak untuk menggoreng' },
          { nama: 'sos cili untuk dicicah', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh', teks: 'Gaul tepung, kunyit, serbuk penaik dan garam. Masukkan air sejuk sedikit demi sedikit sehingga adunan pekat (jatuh perlahan dari sudu).' },
      { tajuk: 'Rehat', teks: 'Masukkan udang, bawang, taugeh, kucai dan cili. Gaul dan rehatkan adunan.', minit: 15 },
      {
        tajuk: 'Goreng',
        teks: 'Panaskan minyak dengan api sederhana. Masukkan 1 sudu besar adunan setiap satu. Goreng sehingga perang keemasan dan rangup.',
        minit: 5,
        petua: 'Minyak terlalu panas — luar hangus, dalam mentah. Uji dengan sedikit adunan dahulu.'
      },
      { tajuk: 'Toskan', teks: 'Toskan atas tisu dapur. Hidang panas dengan sos cili.' }
    ],
    versiAnak: 'Buang cili untuk adunan anak. Potong udang lebih kecil.',
    amaran: ['Udang ialah alahan biasa — perhatikan jika anak belum pernah makan.']
  },
  {
    id: 'bingka-ubi-kayu',
    nama: 'Bingka Ubi Kayu',
    ringkasan: 'Kuih bakar padat dan lemak, perang di atas, kenyal di tengah. Sedap suam atau sejuk.',
    kategori: 'kuih',
    masa: 90,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    tag: ['kuih', 'bakar', 'ubi'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ubi kayu', nota: 'kupas, basuh, parut halus' },
          { qty: 200, unit: 'ml', nama: 'santan pekat' },
          { qty: 160, unit: 'g', nama: 'gula pasir' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 50, unit: 'g', nama: 'mentega', nota: 'cairkan', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'kisar dengan sedikit santan, tapis' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 180°C. Sapu mentega pada loyang 20 cm.' },
      { tajuk: 'Perah sedikit', teks: 'Perah ubi parut sedikit supaya tidak terlalu berair (jangan sampai kering).' },
      { tajuk: 'Gaul', teks: 'Pukul telur dan gula. Masukkan santan, mentega, garam dan perahan pandan. Masukkan ubi dan gaul rata.' },
      { tajuk: 'Bakar', teks: 'Tuang ke dalam loyang dan ratakan. Bakar sehingga permukaan perang keemasan dan tepi tercabut dari loyang.', minit: 70 },
      { tajuk: 'Sejukkan', teks: 'Biar sejuk sekurang-kurangnya 1 jam sebelum dipotong supaya kuih set.', minit: 60 }
    ],
    petua: ['Ubi kayu yang sudah diparut boleh dibeli di pasar — jimat masa.'],
    amaran: ['Ubi kayu MESTI dimasak sepenuhnya. Jangan sesekali dimakan mentah.']
  },
  {
    id: 'karipap-kentang',
    nama: 'Karipap Kentang',
    ringkasan: 'Kulit rangup berkelim dengan inti kentang kari ayam. Boleh dibekukan untuk minum petang.',
    kategori: 'kuih',
    masa: 100,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 25,
    tag: ['kuih', 'goreng', 'kari', 'boleh beku'],
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong dadu kecil' },
          { qty: 150, unit: 'g', nama: 'ayam cincang', nota: 'pilihan' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk kari daging/ayam', nota: 'bancuh dengan sedikit air' },
          { qty: 1, unit: 'tangkai', nama: 'daun kari' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung gandum' },
          { qty: 80, unit: 'g', nama: 'marjerin', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 130, unit: 'ml', nama: 'air sejuk', nota: 'lebih kurang' },
          { nama: 'minyak untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Tumis bawang dan daun kari sehingga layu. Masukkan pes kari dan masak sehingga pecah minyak.', minit: 5 },
      { tajuk: 'Masak inti', teks: 'Masukkan ayam, kentang dan sedikit air. Masak sehingga kentang lembut dan kering. Masukkan kacang pis, garam dan gula.', minit: 15 },
      { tajuk: 'Sejukkan inti', teks: 'Sejukkan inti sepenuhnya — inti panas menjadikan kulit lembik.' },
      { tajuk: 'Doh', teks: 'Gosok marjerin ke dalam tepung dan garam sehingga seperti serbuk roti. Masukkan air sedikit demi sedikit dan uli sehingga licin. Rehatkan bertutup.', minit: 20 },
      { tajuk: 'Canai & potong', teks: 'Canai doh nipis (±2 mm). Terap bulatan 9–10 cm dengan mulut gelas.' },
      {
        tajuk: 'Isi & kelim',
        teks: 'Letak 1 sudu inti, lipat separuh dan tekan tepi. Pintal tepi sedikit demi sedikit untuk kelim, atau tekan dengan garpu.',
        petua: 'Pastikan tiada udara terperangkap — karipap akan pecah semasa digoreng.'
      },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sehingga perang keemasan.', minit: 5 }
    ],
    petua: ['Bekukan karipap mentah atas dulang, kemudian masukkan dalam beg. Goreng terus dari beku dengan api lebih perlahan.'],
    versiAnak: 'Asingkan sedikit inti sebelum masukkan serbuk kari penuh — guna ½ sudu besar sahaja untuk inti anak.'
  },
  {
    id: 'apam-balik',
    nama: 'Apam Balik',
    ringkasan: 'Apam balik tebal gebu dengan kacang, gula dan jagung — macam di pasar malam, guna kuali di rumah.',
    kategori: 'kuih',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 3,
    tag: ['kuih', 'pasar malam', 'kacang', 'mesra-anak'],
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 50, unit: 'g', nama: 'gula pasir' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 300, unit: 'ml', nama: 'air atau susu' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 100, unit: 'g', nama: 'kacang tanah', nota: 'goreng tanpa minyak, tumbuk kasar' },
          { qty: 4, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.5, unit: 'tin', nama: 'jagung krim', nota: 'pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Pukul semua bahan adunan sehingga licin. Tutup dan rehatkan.', minit: 60, petua: 'Rehat inilah yang menghasilkan lubang-lubang gebu.' },
      {
        tajuk: 'Masak',
        teks: 'Panaskan kuali tidak melekat 24 cm dengan api sederhana kecil (tanpa minyak). Tuang ⅓ adunan dan pusingkan supaya naik ke tepi. Tutup.',
        minit: 5
      },
      { tajuk: 'Isi', teks: 'Bila permukaan berlubang dan hampir kering, tabur gula, kacang dan jagung. Letak sedikit mentega.' },
      { tajuk: 'Lipat', teks: 'Bila bawah perang, lipat dua. Potong dan hidang panas.' }
    ],
    amaran: ['Mengandungi kacang tanah — alahan biasa. Untuk si 2 tahun, tumbuk kacang sehingga halus (kacang ketul boleh menyebabkan tercekik).']
  }
];
