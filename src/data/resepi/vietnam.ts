import type { Resepi } from '../types';

// Fasa 24B: Vietnam. Masakan asal banyak guna babi (thịt heo), lemak babi & kadang-kadang wain beras.
// Di sini semua guna ayam, lembu, ikan atau udang, dan tiada wain langsung.
const SOS_IKAN = 'Sos ikan: pilih yang ada logo halal JAKIM — ramai pengeluar tempatan & Thailand ada.';
const NUOC_CHAM = 'Nước chấm (kuah cicah) tahan 1 minggu dalam peti. Buat sebalang terus — sedap juga dengan ayam goreng dan salad.';
const IKAN_UDANG = 'Sos ikan (ikan) — alahan makanan.';

export const VIETNAM: Resepi[] = [
  {
    id: 'pho-bo',
    nama: 'Phở Bò (Mi Sup Daging Vietnam)',
    ringkasan: 'Sup tulang lembu yang jernih dan wangi bunga lawang, kayu manis serta halia bakar, dituang panas atas kuey teow dan hirisan daging nipis.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 240,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['sup', 'daging', 'mi', 'hujung minggu', 'mesra-anak'],
    simpan: { peti: 3, beku: 12, panaskan: 'Didihkan sup semula sebelum dituang atas mi.', nota: 'Simpan sup sahaja; mi, daging dan ulam disediakan segar.' },
    bahan: [
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'tulang lembu', nota: 'tulang sumsum atau tulang lutut' },
          { qty: 400, unit: 'g', nama: 'daging tetel (brisket)', nota: 'biar seketul' },
          { qty: 3, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah dua' },
          { qty: 5, unit: 'cm', nama: 'halia', nota: 'belah memanjang' },
          { qty: 4, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 4, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 1, unit: 'sudu besar', nama: 'biji ketumbar' },
          { qty: 3, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Mangkuk',
        bahan: [
          { qty: 600, unit: 'g', nama: 'kuey teow segar', nota: 'atau 350 g bánh phở kering, direndam' },
          { qty: 250, unit: 'g', nama: 'daging batang pinang', nota: 'hiris senipis kertas' },
          { qty: 2, unit: 'cawan', nama: 'taugeh' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'daun selasih' },
          { qty: 1, unit: 'genggam', nama: 'daun ketumbar' },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'potong baji' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur tulang', teks: 'Rebus tulang dalam air mendidih 10 minit. Buang airnya, bilas tulang dan basuh periuk.', minit: 10, petua: 'Langkah ini yang membuat sup jernih — jangan langkau.' },
      { tajuk: 'Bakar bawang & halia', teks: 'Bakar bawang dan halia terus atas api dapur, atau dalam kuali kering, sehingga bahagian luarnya hangus sedikit. Kikis yang terlalu hitam.', minit: 8 },
      { tajuk: 'Sangai rempah', teks: 'Sangai bunga lawang, kayu manis, cengkih dan biji ketumbar sehingga wangi. Ikat dalam kain nipis atau penapis teh.', minit: 3 },
      { tajuk: 'Reneh', teks: 'Masukkan tulang, daging tetel, bawang, halia dan rempah ke dalam 3 liter air. Reneh api paling kecil tanpa tutup rapat. Buang buih. Keluarkan daging tetel selepas 1½ jam (bila empuk), kemudian teruskan reneh tulang.', minit: 180, petua: 'Periuk tekanan: 60 minit sahaja.' },
      { tajuk: 'Perasakan', teks: 'Tapis sup. Masukkan sos ikan, gula dan garam. Sup patut terasa sedikit masin kerana mi tiada garam.' },
      { tajuk: 'Susun mangkuk', teks: 'Celur kuey teow 20 saat dan bahagikan ke mangkuk. Susun hirisan tetel dan daging batang pinang mentah yang nipis.' },
      { tajuk: 'Masakkan daging', teks: 'Celur hirisan daging mentah dalam sup yang menggelegak sehingga tiada lagi warna merah, kemudian letak atas mi. Tuang sup mendidih dan tabur daun bawang.', minit: 1 },
      { tajuk: 'Hidang', teks: 'Hidang dengan taugeh, daun selasih, daun ketumbar, limau dan cili. Setiap orang tambah sendiri.' }
    ],
    versiAnak: 'Potong mi pendek dan cincang daging tetel yang empuk. Masakkan daging sehingga masak penuh untuk anak. Asingkan sup anak sebelum ditambah sos ikan supaya kurang masin.',
    petua: [
      'Bekukan daging 30 minit sebelum dihiris — senang dapat hirisan nipis.',
      'Di kedai Vietnam daging kadang-kadang dihidang separuh mentah. Di rumah, masakkan penuh: lebih selamat untuk ibu yang baru bersalin dan anak-anak.',
      SOS_IKAN
    ],
    amaran: [IKAN_UDANG]
  },
  {
    id: 'pho-ga',
    nama: 'Phở Gà (Mi Sup Ayam Vietnam)',
    ringkasan: 'Versi ayam yang lebih ringan dan jauh lebih cepat daripada phở daging — sup ayam halia yang jernih dengan kuey teow dan ayam carik.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['sup', 'ayam', 'mi', 'mesra-anak', 'selesema'],
    simpan: { peti: 3, beku: 12, panaskan: 'Didihkan sup semula.', nota: 'Simpan sup dan ayam carik berasingan daripada mi.' },
    bahan: [
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.3 kg)', nota: 'belah 4' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah dua, bakar' },
          { qty: 5, unit: 'cm', nama: 'halia', nota: 'bakar & ketuk' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 1, unit: 'sudu besar', nama: 'biji ketumbar', nota: 'sangai' },
          { qty: 2, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 2, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Mangkuk',
        bahan: [
          { qty: 500, unit: 'g', nama: 'kuey teow segar' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'hiris senipis mungkin, rendam air' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'daun ketumbar' },
          { qty: 1, unit: 'cawan', nama: 'taugeh' },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'potong baji' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ayam', teks: 'Masukkan ayam, bawang bakar, halia bakar, bunga lawang dan ketumbar ke dalam air. Didihkan, buang buih, kemudian reneh api kecil sehingga ayam masak penuh.', minit: 35 },
      { tajuk: 'Carik ayam', teks: 'Angkat ayam, sejukkan sedikit dan carik isinya. Masukkan semula tulangnya ke dalam sup.' },
      { tajuk: 'Reneh tulang', teks: 'Reneh lagi supaya sup lebih manis, kemudian tapis.', minit: 25 },
      { tajuk: 'Perasakan', teks: 'Masukkan sos ikan, gula dan garam. Rasa dan laraskan.' },
      { tajuk: 'Hidang', teks: 'Celur kuey teow 20 saat, masukkan ke mangkuk bersama ayam carik. Tuang sup menggelegak. Tabur daun bawang, ketumbar dan bawang hiris. Hidang dengan taugeh dan limau.' }
    ],
    versiAnak: 'Sangat sesuai untuk budak 2 & 5 tahun: gunting mi pendek, carik ayam halus dan periksa tiada tulang kecil. Celur taugeh sehingga lembut.',
    petua: ['Tekan sup dengan sudu — kalau berminyak, sejukkan dan cedok lemak di atasnya.', SOS_IKAN],
    amaran: [IKAN_UDANG]
  },
  {
    id: 'banh-mi-ayam',
    nama: 'Bánh Mì Ayam Serai',
    ringkasan: 'Roti baguette rangup disumbat ayam panggang serai, jeruk lobak segera, timun, ketumbar dan mayonis — sandwic jalanan Vietnam.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 50,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['roti', 'ayam', 'serai', 'bekal', 'piknik'],
    tukarHalal: [{ asal: 'Daging babi panggang, ham & pate hati babi', ganti: 'Peha ayam panggang serai & mayonis' }],
    simpan: { peti: 3, beku: 8, panaskan: 'Panaskan ayam dalam kuali.', nota: 'Simpan ayam dan jeruk berasingan. Isi roti hanya bila hendak makan.' },
    bahan: [
      {
        tajuk: 'Ayam serai',
        bahan: [
          { qty: 500, unit: 'g', nama: 'peha ayam tanpa tulang' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'cincang sangat halus' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1.5, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'ditumbuk' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Jeruk segera (đồ chua)',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris batang mancis' },
          { qty: 200, unit: 'g', nama: 'lobak putih', nota: 'hiris batang mancis' },
          { qty: 0.5, unit: 'cawan', nama: 'cuka', nota: 'cuka makan atau cuka beras berlogo halal', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 4, unit: 'batang (90 g)', nama: 'roti baguette kecil', nota: 'atau roti French loaf kedai, dipotong 4' },
          { qty: 4, unit: 'sudu besar', nama: 'mayonis', resepi: 'mayonis-rumah', semakHalal: true },
          { qty: 0.5, unit: 'batang', nama: 'timun', nota: 'hiris memanjang' },
          { qty: 1, unit: 'genggam', nama: 'daun ketumbar' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap ayam', teks: 'Gaul ayam dengan serai, bawang putih, sos ikan, gula perang, lada hitam dan minyak. Perap 20 minit atau semalaman dalam peti.', minit: 20 },
      { tajuk: 'Jeruk', teks: 'Ramas lobak dengan garam 2 minit, perah airnya. Kacau cuka dan gula sehingga larut, rendam lobak sekurang-kurangnya 20 minit.', minit: 20 },
      { tajuk: 'Panggang', teks: 'Masak ayam dalam kuali panas atau air fryer 200°C sehingga perang dan masak penuh, kira-kira 6 minit setiap sisi. Hiris.', minit: 12 },
      { tajuk: 'Garingkan roti', teks: 'Bakar roti dalam oven atau air fryer 180°C sehingga kulitnya rangup. Belah tepi, jangan sampai putus.', minit: 4 },
      { tajuk: 'Sumbat', teks: 'Sapu mayonis, susun timun, ayam, jeruk yang ditoskan, ketumbar dan cili. Makan segera sementara roti rangup.' }
    ],
    versiAnak: 'Guna roti lembut dan potong kecil, tanpa cili. Kulit baguette keras untuk si 2 tahun — beri ayam, timun dan roti lembut berasingan.',
    petua: ['Buang sedikit isi roti di tengah supaya lebih banyak inti muat.', 'Jeruk lobak tahan 2 minggu dalam balang kaca di peti.', SOS_IKAN],
    amaran: ['Gandum, telur (mayonis) & ikan (sos ikan) — alahan makanan.']
  },
  {
    id: 'goi-cuon',
    nama: 'Gỏi Cuốn (Popia Segar Udang)',
    ringkasan: 'Popia lutsinar tanpa goreng: udang rebus, bihun, salad dan pudina digulung dalam kulit beras, dicicah sos kacang.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['udang', 'segar', 'tanpa goreng', 'sihat', 'masak dengan anak'],
    tukarHalal: [{ asal: 'Hirisan perut babi rebus', ganti: 'Udang rebus (atau tambah ayam rebus carik)' }],
    simpan: { peti: 1, beku: 0, nota: 'Terbaik dimakan pada hari yang sama. Balut setiap gulung dengan plastik supaya kulit tidak kering.' },
    bahan: [
      {
        tajuk: 'Popia (8 gulung)',
        bahan: [
          { qty: 8, unit: 'keping', nama: 'kulit popia beras (rice paper)', nota: '22 cm — bahagian makanan Asia di pasar raya' },
          { qty: 16, unit: 'ekor', nama: 'udang sederhana', nota: 'rebus, kupas & belah dua' },
          { qty: 100, unit: 'g', nama: 'bihun', nota: 'celur & toskan' },
          { qty: 8, unit: 'helai', nama: 'daun salad' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris batang mancis' },
          { qty: 0.5, unit: 'batang', nama: 'timun', nota: 'hiris batang mancis' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina' }
        ]
      },
      {
        tajuk: 'Sos kacang',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'mentega kacang' },
          { qty: 2, unit: 'sudu besar', nama: 'sos hoisin', nota: 'berlogo halal — atau sos tiram + sedikit gula', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 5, unit: 'sudu besar', nama: 'air suam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus udang', teks: 'Rebus udang sehingga merah dan masak penuh. Rendam air sejuk, kupas dan belah dua memanjang.', minit: 3 },
      { tajuk: 'Sos', teks: 'Panaskan semua bahan sos atas api kecil sambil kacau sehingga licin. Tambah air jika pekat.', minit: 3 },
      { tajuk: 'Lembutkan kulit', teks: 'Celup sekeping kulit beras dalam air suam 5 saat sahaja, kemudian letak atas papan yang lembap. Ia akan terus melembut.', petua: 'Jangan rendam lama — kulit jadi lembik dan koyak.' },
      { tajuk: 'Susun', teks: 'Susun salad, bihun, lobak, timun dan pudina di bahagian bawah kulit. Susun 4 belah udang di tengah, bahagian merah ke bawah.' },
      { tajuk: 'Gulung', teks: 'Lipat bahagian bawah menutup inti, lipat kiri dan kanan, kemudian gulung ketat ke atas. Ulang.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Hidang dengan sos kacang. Jangan sentuhkan antara satu sama lain kerana ia melekat.' }
    ],
    versiAnak: 'Anak 5 tahun seronok menggulung sendiri. Untuk si 2 tahun, potong kecil dan cincang udang — kulit beras yang kenyal boleh melekat di tekak.',
    petua: ['Tiada kulit beras? Bungkus dalam daun salad — tetap sedap.', 'Alah kacang? Guna kuah nước chấm dalam resepi Bún Chả Ayam.'],
    amaran: ['Udang (krustasea) & kacang tanah — alahan makanan yang biasa. Jangan beri sos kacang kepada anak yang belum pernah mencuba kacang tanpa pemerhatian.']
  },
  {
    id: 'bun-cha-ayam',
    nama: 'Bún Chả Ayam (Bihun Bebola Bakar)',
    ringkasan: 'Bebola ayam pipih berserai yang dibakar, direndam dalam kuah manis masam ringan dan dimakan dengan bihun sejuk serta ulam.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'bihun', 'bakar', 'air fryer', 'mesra-anak'],
    tukarHalal: [{ asal: 'Bebola & hirisan perut babi bakar', ganti: 'Bebola ayam kisar (atau daging lembu kisar)' }],
    simpan: { peti: 3, beku: 8, panaskan: 'Kuali atau air fryer 180°C 5 minit.', nota: 'Bekukan bebola mentah yang sudah dibentuk.' },
    bahan: [
      {
        tajuk: 'Bebola',
        bahan: [
          { qty: 500, unit: 'g', nama: 'ayam kisar', nota: 'peha lebih lembap' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'cincang sangat halus' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'cincang halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Kuah nước chấm',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'air suam' },
          { qty: 3, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 3, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 0.5, unit: 'batang', nama: 'lobak merah', nota: 'hiris nipis' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'cincang, pilihan' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 250, unit: 'g', nama: 'bihun', nota: 'rendam, celur & bilas air sejuk' },
          { qty: 12, unit: 'helai', nama: 'daun salad' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina' },
          { qty: 0.5, unit: 'batang', nama: 'timun', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul ayam', teks: 'Gaul semua bahan bebola sehingga melekit. Sejukkan dalam peti 15 minit supaya mudah dibentuk.', minit: 15 },
      { tajuk: 'Kuah', teks: 'Larutkan gula dalam air suam. Masukkan sos ikan, limau, bawang putih dan lobak. Rasa: patut seimbang masam, manis dan masin.' },
      { tajuk: 'Bentuk & bakar', teks: 'Bentuk 16 bebola pipih. Bakar atas kuali gril berminyak, atau air fryer 190°C, sehingga perang dan masak penuh.', minit: 12 },
      { tajuk: 'Hidang', teks: 'Letak bebola panas ke dalam mangkuk kuah. Makan bersama bihun, salad, pudina dan timun — celup bihun ke dalam kuah.' }
    ],
    versiAnak: 'Bebola ini jadi kegemaran budak. Kuah agak masin: cairkan dengan air atau beri sedikit sahaja, dan gunting bihun pendek.',
    petua: ['Lidi atau acuan burger memudahkan bentuk sekata.', NUOC_CHAM, SOS_IKAN],
    amaran: [IKAN_UDANG]
  },
  {
    id: 'banh-xeo',
    nama: 'Bánh Xèo (Lempeng Kunyit Rangup)',
    ringkasan: 'Lempeng tepung beras kunyit yang nipis dan rangup, dilipat dengan udang, ayam dan taugeh, dibungkus salad dan dicicah kuah limau.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['udang', 'ayam', 'taugeh', 'lempeng', 'rangup'],
    tukarHalal: [{ asal: 'Hirisan perut babi', ganti: 'Isi ayam hiris nipis' }],
    simpan: { peti: 2, beku: 0, panaskan: 'Kuali kering supaya rangup semula.', nota: 'Bancuhan mentah tahan 1 hari dalam peti; kacau semula sebelum guna.' },
    bahan: [
      {
        tajuk: 'Bancuhan',
        bahan: [
          { qty: 200, unit: 'g', nama: 'tepung beras' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 100, unit: 'ml', nama: 'santan' },
          { qty: 400, unit: 'ml', nama: 'air sejuk' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 200, unit: 'g', nama: 'udang', nota: 'kupas & belah dua' },
          { qty: 200, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 3, unit: 'cawan', nama: 'taugeh' },
          { qty: 6, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 12, unit: 'helai', nama: 'daun salad' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina' },
          { qty: 2, unit: 'sudu besar', nama: 'sos ikan', nota: 'untuk kuah cicah', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir', nota: 'untuk kuah cicah' },
          { qty: 2, unit: 'sudu besar', nama: 'jus limau nipis', nota: 'untuk kuah cicah' },
          { qty: 0.5, unit: 'cawan', nama: 'air suam', nota: 'untuk kuah cicah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh', teks: 'Kacau semua bahan bancuhan sehingga licin. Rehat 20 minit. Bancuhan patut cair seperti susu.', minit: 20 },
      { tajuk: 'Kuah cicah', teks: 'Larutkan gula dalam air suam, campur sos ikan dan limau.' },
      { tajuk: 'Tumis inti', teks: 'Panaskan 1 sudu besar minyak dalam kuali tidak lekat 24 cm. Tumis bawang, ayam dan udang sehingga masak penuh. Angkat.', minit: 5 },
      { tajuk: 'Tuang nipis', teks: 'Panaskan kuali semula dengan sesudu besar minyak pada api sederhana tinggi. Kacau bancuhan, tuang satu senduk dan terus pusingkan kuali supaya nipis. Patut berbunyi "xèo"!' },
      { tajuk: 'Isi & garingkan', teks: 'Letak sedikit inti dan segenggam taugeh di sebelah. Tutup 1 minit, kemudian buka dan masak sehingga tepinya rangup dan terangkat.', minit: 5 },
      { tajuk: 'Lipat & hidang', teks: 'Lipat dua, pindahkan ke pinggan. Ulang untuk 6 keping. Potong, bungkus dalam salad dengan pudina dan cicah.', minit: 25 }
    ],
    versiAnak: 'Potong jalur dan beri tanpa kuah cicah. Pastikan udang masak penuh dan dicincang untuk si 2 tahun.',
    petua: ['Rahsia rangup: kuali benar-benar panas, bancuhan nipis dan sabar sampai tepinya terangkat sendiri.', SOS_IKAN],
    amaran: ['Udang (krustasea) & ikan (sos ikan) — alahan makanan.']
  },
  {
    id: 'cha-gio',
    nama: 'Chả Giò (Popia Goreng Vietnam)',
    ringkasan: 'Popia goreng kecil yang padat dengan ayam, udang, suhun, cendawan dan lobak — dibungkus salad dan pudina sebelum dicicah.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['ayam', 'udang', 'goreng', 'snek', 'boleh beku', 'berbuka'],
    tukarHalal: [{ asal: 'Daging babi kisar', ganti: 'Ayam kisar' }],
    simpan: { peti: 2, beku: 8, panaskan: 'Air fryer 180°C 6 minit.', nota: 'Bekukan yang mentah atas dulang, kemudian masukkan ke beg. Goreng terus dari beku.' },
    bahan: [
      {
        tajuk: 'Inti (24 batang)',
        bahan: [
          { qty: 300, unit: 'g', nama: 'ayam kisar' },
          { qty: 150, unit: 'g', nama: 'udang', nota: 'kupas & cincang' },
          { qty: 40, unit: 'g', nama: 'suhun', nota: 'rendam & gunting pendek' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'parut' },
          { qty: 0.5, unit: 'cawan', nama: 'cendawan', nota: 'cendawan telinga atau shiitake, cincang' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Bungkus & goreng',
        bahan: [
          { qty: 24, unit: 'keping', nama: 'kulit popia kecil', nota: '15 cm' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 12, unit: 'helai', nama: 'daun salad' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina' },
          { qty: 0.5, unit: 'cawan', nama: 'sos cili', nota: 'atau kuah nước chấm', resepi: 'sos-cili-rumah', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Toskan suhun betul-betul. Gaul semua bahan inti sehingga melekit.', petua: 'Inti yang basah membuat popia pecah dan minyak memercik.' },
      { tajuk: 'Gulung', teks: 'Letak sesudu besar inti atas kulit, lipat sisi dan gulung ketat. Rekatkan hujung dengan sedikit air atau bancuhan tepung.', minit: 25 },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana (160–170°C), sedikit demi sedikit, sehingga perang dan inti masak penuh.', minit: 20 },
      { tajuk: 'Hidang', teks: 'Toskan. Bungkus dengan salad dan pudina, cicah sos.' }
    ],
    versiAnak: 'Potong dua dan sejukkan — inti di dalam kekal panas lama. Sesuai untuk bekal anak 5 tahun.',
    petua: ['Air fryer: sapu minyak, 190°C 12–14 minit, balikkan sekali.', 'Resepi asal guna kulit beras; kulit popia gandum lebih mudah digoreng di rumah.', SOS_IKAN],
    amaran: ['Udang, telur, gandum & ikan — alahan makanan.', 'Minyak panas: jauhkan anak dari dapur ketika menggoreng.']
  },
  {
    id: 'ca-kho-to',
    nama: 'Cá Kho Tộ (Ikan Karamel Periuk)',
    ringkasan: 'Ikan direneh perlahan dalam karamel gula, sos ikan dan lada hitam sehingga kuahnya pekat berkilat — sangat sedap dengan nasi putih.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['ikan', 'nasi', 'karamel', 'satu periuk'],
    simpan: { peti: 3, beku: 4, panaskan: 'Api kecil dengan sesudu air.', nota: 'Lebih sedap keesokan hari.' },
    bahan: [
      {
        bahan: [
          { qty: 600, unit: 'g', nama: 'ikan patin', nota: 'potong 3 cm; atau tenggiri / siakap' },
          { qty: 3, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2.5, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'cawan', nama: 'air panas', nota: 'atau air kelapa muda' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'ditumbuk kasar' },
          { qty: 2, unit: 'biji', nama: 'cili padi', nota: 'biar sebiji, pilihan' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'potong 3 cm' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan ikan', teks: 'Lumur ikan dengan garam dan limau, bilas dan lap kering.' },
      { tajuk: 'Karamel', teks: 'Panaskan gula dan minyak dalam periuk tebal atau belanga, api kecil, sehingga cair dan berwarna perang teh.', minit: 5, petua: 'Karamel cepat hangus. Bila warna teh, terus masukkan bawang.' },
      { tajuk: 'Tumis', teks: 'Masukkan bawang merah, bawang putih dan halia, kacau 1 minit. Hati-hati, karamel sangat panas.', minit: 1 },
      { tajuk: 'Reneh', teks: 'Masukkan sos ikan, air panas dan ikan. Reneh api kecil, sudukan kuah atas ikan sekali-sekala. Jangan kacau selalu supaya ikan tidak hancur.', minit: 25 },
      { tajuk: 'Pekatkan', teks: 'Bila kuah pekat berkilat, masukkan lada hitam, cili padi dan daun bawang. Hidang dengan nasi panas dan timun.', minit: 3 }
    ],
    versiAnak: 'Buang semua tulang dan beri isi ikan dengan sedikit kuah sahaja kerana ia masin. Masukkan lada hitam dan cili selepas bahagian anak diasingkan.',
    petua: ['Belanga tanah liat (claypot) paling sedap, tetapi periuk biasa pun jadi.', SOS_IKAN],
    amaran: ['Ikan — alahan makanan.', 'Karamel panas boleh melecur teruk — jauhkan anak dari dapur.']
  },
  {
    id: 'canh-chua',
    nama: 'Canh Chua (Sup Ikan Masam Nanas)',
    ringkasan: 'Sup masam manis Delta Mekong dengan ikan, nanas, tomato, bendi dan taugeh — segar macam singgang bertemu tomyam, tanpa pedas.',
    kategori: 'vietnam',
    negara: 'vn',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ikan', 'sup', 'masam', 'sayur', 'cepat'],
    simpan: { peti: 2, beku: 0, panaskan: 'Didihkan sekejap; masukkan taugeh segar.', nota: 'Tidak sesuai dibekukan kerana sayurnya lembik.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'ikan siakap atau patin', nota: 'potong ketul' },
          { qty: 1.5, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'asam jawa', nota: 'bancuh dengan air, tapis' },
          { qty: 200, unit: 'g', nama: 'nanas', nota: 'potong nipis' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'belah 6' },
          { qty: 8, unit: 'batang', nama: 'bendi', nota: 'hiris serong' },
          { qty: 2, unit: 'cawan', nama: 'taugeh' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2.5, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1.5, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 1, unit: 'genggam', nama: 'daun selasih', nota: 'atau daun ketumbar' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bawang garing', teks: 'Goreng bawang putih dalam minyak sehingga kuning keemasan. Angkat separuh untuk taburan.', minit: 3 },
      { tajuk: 'Tumis', teks: 'Dalam minyak yang sama, tumis nanas dan separuh tomato sehingga keluar jus.', minit: 3 },
      { tajuk: 'Didihkan', teks: 'Masukkan air dan air asam jawa. Bila mendidih, masukkan ikan. Reneh sehingga ikan masak penuh.', minit: 10 },
      { tajuk: 'Sayur', teks: 'Masukkan bendi dan baki tomato, 3 minit. Perasakan dengan sos ikan dan gula.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Tutup api, masukkan taugeh. Tabur bawang garing, selasih dan cili.' }
    ],
    versiAnak: 'Tidak pedas langsung. Buang tulang ikan, potong nanas kecil dan masak taugeh sehingga lembut untuk si 2 tahun.',
    petua: ['Rasa sup patut masam dahulu, kemudian manis, akhir sekali masin.', 'Boleh ganti ikan dengan udang atau ayam.', SOS_IKAN],
    amaran: ['Ikan — alahan makanan.']
  },
  {
    id: 'kopi-susu-vietnam',
    nama: 'Cà Phê Sữa Đá (Kopi Susu Ais Vietnam)',
    ringkasan: 'Kopi pekat yang menitis perlahan atas susu pekat manis, dikacau dan dituang atas ais — manis, pahit dan sejuk.',
    kategori: 'minuman',
    negara: 'vn',
    minuman: 'kopi',
    kafein: true,
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 1,
    tag: ['kopi', 'sejuk', 'vietnam'],
    bahan: [
      {
        bahan: [
          { qty: 2.5, unit: 'sudu besar', nama: 'serbuk kopi', nota: 'sangai gelap, kisar sederhana kasar; robusta paling hampir dengan rasa asal' },
          { qty: 120, unit: 'ml', nama: 'air panas', nota: '95°C, baru lepas mendidih' },
          { qty: 2, unit: 'sudu besar', nama: 'susu pekat manis' },
          { qty: 1, unit: 'cawan', nama: 'ais batu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Susu', teks: 'Masukkan susu pekat ke dalam gelas.' },
      { tajuk: 'Kembangkan kopi', teks: 'Letak penapis phin atas gelas, masukkan kopi dan ratakan. Tuang 2 sudu besar air panas, tunggu 30 saat.' },
      { tajuk: 'Titis', teks: 'Penuhkan dengan baki air panas, tutup dan biar menitis perlahan.', minit: 5, petua: 'Tiada phin? Guna penapis kertas, french press atau kain penapis kopi biasa.' },
      { tajuk: 'Kacau & ais', teks: 'Kacau kopi dengan susu sehingga sebati, kemudian tuang ke dalam gelas penuh ais.' }
    ],
    petua: ['Kurang manis: 1 sudu besar susu pekat + 2 sudu besar susu segar.'],
    versiAnak: 'Tidak sesuai untuk anak-anak. Untuk mereka: susu sejuk sahaja, tanpa susu pekat.',
    amaran: ['Kafein: ibu menyusu hadkan lebih kurang 2 cawan kopi sehari (≈200 mg kafein), dan kopi robusta lebih kuat daripada biasa — kira gelas ini sebagai 2 cawan. Tidak sesuai untuk kanak-kanak.', 'Susu — alahan makanan.']
  }
];
