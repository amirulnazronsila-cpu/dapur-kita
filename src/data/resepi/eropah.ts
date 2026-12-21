import type { Resepi } from '../types';

// Fasa 20: Masakan Eropah versi halal — boleh dibuat di dapur rumah biasa.
// Tiada wain, arak, babi (bacon, ham, pancetta, chorizo) atau lemak babi.
// Keju keras (parmesan, cheddar) kadang-kadang guna rennet haiwan — pilih yang berlogo halal.
const KEJU_HALAL = 'Keju import (parmesan, mozzarella, cheddar) — pilih yang ada logo halal JAKIM atau badan pensijilan halal yang diiktiraf. Ada keju guna rennet dari haiwan yang tidak disembelih.';

export const EROPAH: Resepi[] = [
  {
    id: 'lasagna-daging',
    nama: 'Lasagna Daging',
    ringkasan: 'Lapisan pasta, sos daging tomato yang direneh lama, sos putih berkrim dan keju cair keemasan. Masak sekali, makan dua hari.',
    kategori: 'eropah',
    negara: 'it',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['daging', 'pasta', 'oven', 'budak suka', 'tak pedas', 'kenduri'],
    tukarHalal: [
      { asal: 'Wain merah dalam sos daging', ganti: 'Stok daging + 1 sudu besar cuka epal' },
      { asal: 'Pancetta / daging babi kisar', ganti: 'Daging lembu kisar sahaja' }
    ],
    bahan: [
      {
        tajuk: 'Sos daging (ragù)',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'dadu halus' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'parut' },
          { qty: 1, unit: 'batang', nama: 'saderi', nota: 'dadu halus' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 600, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 2, unit: 'tin', nama: 'tomato hancur dalam tin (400 g)' },
          { qty: 1, unit: 'cawan', nama: 'stok daging' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka epal' },
          { qty: 2, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Sos putih (béchamel)',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'mentega' },
          { qty: 4, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 3, unit: 'cawan', nama: 'susu segar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Susun',
        bahan: [
          { qty: 12, unit: 'keping', nama: 'pasta lasagna kering' },
          { qty: 2, unit: 'cawan', nama: 'keju mozzarella parut', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis sayur asas', teks: 'Panaskan minyak zaitun dalam periuk. Tumis bawang besar, lobak dan saderi dengan api sederhana sampai lembut dan wangi. Masukkan bawang putih.', minit: 8 },
      { tajuk: 'Perangkan daging', teks: 'Besarkan api. Masukkan daging kisar dan pecah-pecahkan dengan sudip. Masak sampai tiada lagi warna merah dan air daging kering.', minit: 8, petua: 'Jangan kacau terlalu kerap — biar daging berkerak sedikit, itulah rasa.' },
      { tajuk: 'Reneh ragù', teks: 'Masukkan pes tomato, kacau 1 minit. Masukkan tomato tin, stok, cuka epal, oregano, gula, garam dan lada. Tutup separuh dan reneh api kecil sampai pekat, kacau sesekali.', minit: 40, petua: 'Lagi lama direneh, lagi sedap. Ragù boleh dibuat sehari awal.' },
      { tajuk: 'Sos putih', teks: 'Dalam periuk kecil, cairkan mentega. Masukkan tepung, kacau 1 minit. Tuang susu sedikit demi sedikit sambil dipukul dengan pemukul dawai supaya tak berketul. Masak sampai pekat seperti kastard. Perasakan dengan garam dan pala.', minit: 8 },
      { tajuk: 'Panaskan oven', teks: 'Panaskan oven 180°C. Jika pasta lasagna jenis perlu direbus, rebus ikut arahan paket dan toskan.' },
      { tajuk: 'Susun lapisan', teks: 'Dalam bekas pembakar (lebih kurang 23 x 33 cm): sapu sedikit ragù di dasar. Kemudian berulang 3 kali — pasta, ragù, sos putih, taburan mozzarella. Lapisan atas: sos putih, mozzarella dan parmesan.' },
      { tajuk: 'Bakar', teks: 'Tutup dengan kerajang aluminium dan bakar 25 minit. Buka kerajang dan bakar lagi 15–20 minit sampai atas keemasan dan sos menggelegak di tepi.', minit: 45 },
      { tajuk: 'Rehatkan', teks: 'Biarkan 15 minit sebelum dipotong — supaya lapisan tak runtuh bila dicedok.', minit: 15 }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Potong kecil untuk anak 2 tahun dan pastikan tak terlalu panas; keju cair kekal panas lama.',
    petua: [KEJU_HALAL, 'Lebihan lasagna boleh dipotong ikut hidangan dan dibekukan. Panaskan dalam oven 170°C bertutup kerajang, 25 minit.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Oven 170°C bertutup kerajang 25 minit, atau ketuhar gelombang mikro 3 minit.' }
  },
  {
    id: 'pizza-rumah',
    nama: 'Pizza Doh Sendiri (Margherita & Pepperoni Daging)',
    ringkasan: 'Doh pizza yang diuli sendiri, sos tomato ringkas dan keju mozzarella. Dua pilihan atas: Margherita (tomato & selasih) atau pepperoni daging lembu.',
    kategori: 'eropah',
    negara: 'it',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['pizza', 'oven', 'budak suka', 'hujung minggu', 'masak dengan anak'],
    tukarHalal: [{ asal: 'Pepperoni babi', ganti: 'Pepperoni daging lembu halal (atau sosej daging hiris)' }],
    bahan: [
      {
        tajuk: 'Doh (2 pizza 28 cm)',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'tepung gandum berprotein tinggi', nota: 'atau tepung gandum biasa' },
          { qty: 1, unit: 'sudu teh', nama: 'yis segera' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1.25, unit: 'cawan', nama: 'air suam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' }
        ]
      },
      {
        tajuk: 'Sos pizza',
        bahan: [
          { qty: 1, unit: 'tin', nama: 'tomato hancur dalam tin (400 g)' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' }
        ]
      },
      {
        tajuk: 'Atas',
        bahan: [
          { qty: 250, unit: 'g', nama: 'keju mozzarella', nota: 'hiris atau parut', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'hiris nipis (Margherita)' },
          { qty: 1, unit: 'genggam', nama: 'daun selasih (basil)', nota: 'Margherita' },
          { qty: 80, unit: 'g', nama: 'pepperoni daging lembu', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'tepung semolina atau tepung jagung', nota: 'tabur dulang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Uli doh', teks: 'Gaul tepung, yis, gula dan garam dalam mangkuk. Masukkan air suam dan minyak zaitun, gaul jadi doh. Uli 8–10 minit sampai licin dan anjal.', minit: 10, petua: 'Doh terlalu melekat? Tambah 1 sudu besar tepung. Terlalu keras? Tambah 1 sudu besar air.' },
      { tajuk: 'Naikkan doh', teks: 'Letak dalam mangkuk berminyak, tutup dengan kain lembap. Biar di tempat suam sampai doh naik dua kali ganda.', minit: 60 },
      { tajuk: 'Sos', teks: 'Sementara menunggu, gaul semua bahan sos. Tak perlu dimasak — sos akan masak dalam oven.' },
      { tajuk: 'Panaskan oven', teks: 'Panaskan oven pada suhu paling tinggi (230–250°C) bersama dulang di dalamnya, sekurang-kurangnya 20 minit.', petua: 'Dulang yang sangat panas = dasar pizza garing.' },
      { tajuk: 'Bentuk pizza', teks: 'Tumbuk doh untuk keluarkan angin, bahagi dua. Leperkan dengan jari dari tengah ke tepi sampai 28 cm, tinggalkan bibir tebal sedikit. Letak atas kertas pembakar yang ditabur semolina.' },
      { tajuk: 'Letak atas', teks: 'Sapu sos nipis (3–4 sudu besar setiap pizza). Margherita: keju dan tomato hiris. Pepperoni: keju dan pepperoni.', petua: 'Sos terlalu banyak = pizza lembik. Kurang lebih baik.' },
      { tajuk: 'Bakar', teks: 'Luncurkan pizza (bersama kertas) ke atas dulang panas. Bakar sampai tepi keemasan dan keju menggelegak.', minit: 10 },
      { tajuk: 'Hidang', teks: 'Margherita: tabur daun selasih segar dan titis minyak zaitun selepas keluar oven. Rehat 2 minit, potong 8.' }
    ],
    versiAnak: 'Anak 5 tahun boleh tolong leperkan doh dan susun keju — jadikan aktiviti hujung minggu. Untuk anak 2 tahun, potong jari kecil dan tunggu keju sejuk sedikit.',
    petua: [KEJU_HALAL, 'Doh boleh disimpan dalam peti sejuk sampai 2 hari (rasa lebih sedap), atau dibekukan sebulan.'],
    simpan: { peti: 2, beku: 4, panaskan: 'Kuali bertutup api kecil 4 minit — dasar garing semula.' }
  },
  {
    id: 'risotto-cendawan',
    nama: 'Risotto Cendawan',
    ringkasan: 'Beras Itali dimasak perlahan dengan stok ayam sampai berkrim, digaul cendawan perang, mentega dan keju. Tanpa wain putih.',
    kategori: 'eropah',
    negara: 'it',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['nasi', 'cendawan', 'tak pedas', 'berkrim'],
    tukarHalal: [{ asal: 'Wain putih', ganti: 'Stok ayam + perahan jus lemon di hujung' }],
    bahan: [
      {
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'beras arborio', nota: 'atau beras Jepun bulat' },
          { qty: 5, unit: 'cawan', nama: 'stok ayam panas' },
          { qty: 300, unit: 'g', nama: 'cendawan butang atau shiitake', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 3, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'sudu teh', nama: 'thyme kering' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan stok', teks: 'Panaskan stok dalam periuk kecil dan biar mereneh sepanjang masa memasak — stok sejuk akan hentikan nasi masak.' },
      { tajuk: 'Perangkan cendawan', teks: 'Dalam kuali lebar, panaskan 1 sudu besar minyak dan 1 sudu besar mentega. Goreng cendawan api besar sampai perang. Perasakan sedikit garam, angkat dan ketepikan.', minit: 6, petua: 'Jangan sesak kuali — cendawan akan berair, bukan perang.' },
      { tajuk: 'Tumis', teks: 'Dalam kuali yang sama, tumis bawang besar dengan baki minyak sampai lembut. Masukkan bawang putih dan thyme.', minit: 4 },
      { tajuk: 'Sangai beras', teks: 'Masukkan beras (jangan dibasuh). Kacau 2 minit sampai tepi beras nampak jernih.', minit: 2 },
      { tajuk: 'Masukkan stok sedikit-sedikit', teks: 'Masukkan satu senduk stok. Kacau perlahan sampai hampir diserap, kemudian tambah senduk seterusnya. Ulang sampai beras lembut tetapi masih ada sedikit gigitan di tengah.', minit: 20, petua: 'Kacauan perlahan melepaskan kanji — itu rahsia krim tanpa krim.' },
      { tajuk: 'Gaul akhir', teks: 'Tutup api. Masukkan cendawan, baki mentega, parmesan dan jus lemon. Kacau kuat 30 saat sampai berkilat. Rasa dan tambah garam & lada.' },
      { tajuk: 'Hidang segera', teks: 'Risotto sepatutnya mengalir perlahan bila dicedok ke pinggan. Tabur pasli.' }
    ],
    versiAnak: 'Lembut dan tak pedas — sesuai untuk anak 2 tahun. Cincang cendawan halus untuk anak yang cerewet.',
    petua: [KEJU_HALAL, 'Lebihan risotto: bentuk bebola, isi sekeping keju, salut serbuk roti dan goreng — jadi arancini.']
  },
  {
    id: 'ayam-parmigiana',
    nama: 'Ayam Parmigiana',
    ringkasan: 'Dada ayam bersalut serbuk roti digoreng rangup, ditutup sos tomato dan keju mozzarella lalu dibakar sampai cair. Dihidang dengan spageti atau salad.',
    kategori: 'eropah',
    negara: 'it',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'oven', 'budak suka', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'dada ayam', nota: 'belah dua melintang, leperkan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: 'pukul' },
          { qty: 1.5, unit: 'cawan', nama: 'serbuk roti', nota: 'atau panko' },
          { qty: 2, unit: 'sudu besar', nama: 'keju parmesan parut', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos & keju',
        bahan: [
          { qty: 1, unit: 'tin', nama: 'tomato hancur dalam tin (400 g)' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 150, unit: 'g', nama: 'keju mozzarella parut', semakHalal: true },
          { qty: 1, unit: 'genggam', nama: 'daun selasih', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sos tomato', teks: 'Tumis bawang putih dalam minyak zaitun 30 saat. Masukkan tomato, gula dan garam. Reneh sampai pekat.', minit: 12 },
      { tajuk: 'Leperkan ayam', teks: 'Letak ayam antara dua plastik dan ketuk dengan penggelek sampai tebal sekata kira-kira 1 cm. Perasakan garam dan lada.', petua: 'Tebal sekata = masak serentak, tak kering di tepi.' },
      { tajuk: 'Salut', teks: 'Gaul serbuk roti dengan parmesan dan oregano. Salut ayam dengan tepung, celup telur, kemudian tekan dalam serbuk roti.' },
      { tajuk: 'Goreng cetek', teks: 'Panaskan minyak dalam kuali leper (api sederhana). Goreng ayam sampai keemasan di kedua-dua belah.', minit: 8 },
      { tajuk: 'Tutup sos & keju', teks: 'Panaskan oven 200°C. Susun ayam dalam dulang, sapu sos tomato di atas setiap keping dan tabur mozzarella.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai keju cair dan berbintik perang dan ayam masak penuh di dalam.', minit: 12 },
      { tajuk: 'Hidang', teks: 'Tabur daun selasih. Hidang dengan spageti bersos tomato, kentang goreng atau salad.' }
    ],
    versiAnak: 'Anak-anak biasanya suka — rasa macam nuget ayam berkeju. Potong kecil untuk anak 2 tahun.',
    petua: [KEJU_HALAL, 'Tiada oven? Selepas goreng, letak sos dan keju, tutup kuali dan masak api kecil 5 minit sampai keju cair.']
  },
  {
    id: 'quiche-ayam-bayam',
    nama: 'Quiche Ayam & Bayam',
    ringkasan: 'Pai terbuka berkulit rapuh mentega, berisi kastard telur berkrim, ayam, bayam dan keju. Sedap panas atau sejuk untuk bekal.',
    kategori: 'eropah',
    negara: 'fr',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['ayam', 'telur', 'oven', 'bekal', 'tak pedas'],
    tukarHalal: [{ asal: 'Bacon / lardon babi (quiche Lorraine)', ganti: 'Ayam hancur + daging salai lembu halal (pilihan)' }],
    bahan: [
      {
        tajuk: 'Kulit pai',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 120, unit: 'g', nama: 'mentega sejuk', nota: 'potong dadu' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 3, unit: 'sudu besar', nama: 'air ais' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 200, unit: 'g', nama: 'isi ayam masak', nota: 'carik (ayam rebus atau panggang)' },
          { qty: 50, unit: 'g', nama: 'daging salai lembu (beef bacon)', nota: 'pilihan, dadu', semakHalal: true },
          { qty: 2, unit: 'cawan', nama: 'daun bayam', nota: 'celur, perah kering' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'tumis' },
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'cawan', nama: 'krim masakan', nota: 'atau separuh susu separuh krim' },
          { qty: 0.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'cawan', nama: 'keju cheddar parut', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh kulit', teks: 'Gosok mentega sejuk ke dalam tepung dan garam dengan hujung jari sampai seperti serbuk roti kasar. Masukkan kuning telur dan air ais, gaul sekadar bercantum. Jangan diuli.', petua: 'Mentega mesti sejuk — itu yang buat kulit rapuh berlapis.' },
      { tajuk: 'Rehatkan', teks: 'Leperkan jadi cakera, bungkus plastik dan sejukkan dalam peti.', minit: 30 },
      { tajuk: 'Lapik loyang', teks: 'Gelek doh setebal 3 mm, lapik loyang tart 23 cm. Cucuk dasar dengan garpu. Lapik kertas pembakar dan isi beras/kacang kering sebagai pemberat.' },
      { tajuk: 'Bakar kosong', teks: 'Bakar 190°C selama 15 minit. Buang pemberat dan bakar lagi 5 minit sampai dasar kering.', minit: 20, petua: 'Langkah ini elak dasar lembik.' },
      { tajuk: 'Kastard', teks: 'Pukul telur, krim, susu, garam, lada dan pala sampai sebati.' },
      { tajuk: 'Isi', teks: 'Turunkan oven ke 170°C. Tabur ayam, daging salai, bawang, bayam dan keju dalam kulit. Tuang kastard perlahan-lahan.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai tengah sudah set tetapi masih bergoyang sedikit bila digoncang.', minit: 35 },
      { tajuk: 'Sejukkan', teks: 'Rehat 15 minit sebelum dipotong. Telur akan terus masak dan set.', minit: 15 }
    ],
    versiAnak: 'Lembut dan tak pedas. Pastikan telur masak penuh (tengah tidak cair) untuk anak 2 tahun.',
    petua: [KEJU_HALAL, 'Jalan pintas: guna kulit pastri beku siap (shortcrust) berlogo halal.'],
    simpan: { peti: 3, beku: 4, panaskan: 'Oven 160°C 15 minit; atau makan sejuk.' }
  },
  {
    id: 'crepe',
    nama: 'Crêpe Manis & Masin',
    ringkasan: 'Lempeng Perancis nipis seperti kain sutera. Manis dengan pisang, coklat atau gula & lemon — atau masin dengan telur, keju dan ayam.',
    kategori: 'eropah',
    negara: 'fr',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sarapan', 'manis', 'budak suka', 'tak pedas', 'masak dengan anak'],
    tukarHalal: [{ asal: 'Ham (crêpe complète)', ganti: 'Ayam hiris / daging salai lembu halal' }, { asal: 'Grand Marnier / rum dalam adunan', ganti: 'Esen vanila atau kulit oren parut' }],
    bahan: [
      {
        tajuk: 'Adunan (12 keping)',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 1.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega cair' },
          { qty: 1, unit: 'sudu besar', nama: 'gula', nota: 'tinggalkan untuk versi masin' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila', nota: 'versi manis' }
        ]
      },
      {
        tajuk: 'Inti manis (pilih)',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'pisang', nota: 'hiris' },
          { qty: 4, unit: 'sudu besar', nama: 'sapuan coklat (spread)', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'perah + gula' }
        ]
      },
      {
        tajuk: 'Inti masin (pilih)',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'cawan', nama: 'keju cheddar parut', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'ayam hiris atau daging salai lembu', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Blend atau pukul semua bahan adunan sampai licin tanpa ketul. Adunan sepatutnya cair seperti krim cair.', petua: 'Rehatkan 20 minit — crêpe jadi lebih lembut dan tak koyak.' },
      { tajuk: 'Panaskan kuali', teks: 'Panaskan kuali tak melekat 20–24 cm, api sederhana. Sapu sedikit mentega dengan tisu.' },
      { tajuk: 'Tuang & pusing', teks: 'Tuang 3 sudu besar adunan sambil memusingkan kuali supaya adunan menutup dasar dengan lapisan nipis.' },
      { tajuk: 'Terbalik', teks: 'Masak sampai tepi terangkat dan bawah berbintik perang (kira-kira 1 minit). Terbalikkan dengan sudip, masak 30 saat.', minit: 2 },
      { tajuk: 'Susun', teks: 'Tindih crêpe siap atas pinggan dan tutup dengan kain supaya kekal lembut.' },
      { tajuk: 'Isi manis', teks: 'Sapu coklat, susun pisang, lipat empat. Atau tabur gula dan perah lemon, gulung.' },
      { tajuk: 'Isi masin', teks: 'Letak crêpe semula dalam kuali, pecahkan sebiji telur di tengah, tabur keju dan ayam. Lipat empat sisi ke tengah (seperti sampul surat) bila putih telur set.', minit: 3 }
    ],
    versiAnak: 'Anak 5 tahun boleh pilih dan susun inti sendiri. Untuk anak 2 tahun, gulung dan potong jari; pastikan telur dalam versi masin masak penuh.',
    petua: ['Crêpe lebihan boleh disejuk beku berselang kertas pembakar sampai 1 bulan.']
  },
  {
    id: 'daging-bourguignon',
    nama: 'Daging Gaya Bourguignon',
    ringkasan: 'Rebusan daging lembu ala Perancis yang direneh perlahan sampai lembut cair, dengan cendawan, lobak dan bawang kecil dalam kuah perang pekat. Tanpa wain.',
    kategori: 'eropah',
    negara: 'fr',
    masa: 180,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['daging', 'rebusan', 'tak pedas', 'hujung minggu', 'masak borong'],
    tukarHalal: [
      { asal: '1 botol wain merah Burgundy', ganti: 'Jus anggur merah tanpa gula + stok daging + cuka epal' },
      { asal: 'Lardon / bacon babi', ganti: 'Daging salai lembu halal (pilihan)' }
    ],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu batang pinang atau shin', nota: 'potong 4 cm' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 100, unit: 'g', nama: 'daging salai lembu (beef bacon)', nota: 'pilihan, dadu', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'batang', nama: 'lobak merah', nota: 'potong tebal' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 2, unit: 'cawan', nama: 'jus anggur merah tanpa gula' },
          { qty: 2, unit: 'cawan', nama: 'stok daging' },
          { qty: 2, unit: 'sudu besar', nama: 'cuka epal' },
          { qty: 2, unit: 'helai', nama: 'daun bay' },
          { qty: 1, unit: 'sudu teh', nama: 'thyme kering' },
          { qty: 250, unit: 'g', nama: 'cendawan butang', nota: 'belah dua' },
          { qty: 12, unit: 'biji', nama: 'bawang merah besar (atau bawang kecil)', nota: 'kupas, biar bulat' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Salut daging', teks: 'Lap daging sampai kering. Gaul dengan tepung, garam dan lada.' },
      { tajuk: 'Perangkan', teks: 'Panaskan minyak dalam periuk berat. Perangkan daging sedikit demi sedikit sampai semua sisi berkerak perang. Angkat. Perangkan daging salai (jika guna) dalam periuk yang sama.', minit: 15, petua: 'Jangan sesak periuk — daging akan rebus, bukan perang. Kerak perang inilah rasa kuah.' },
      { tajuk: 'Tumis', teks: 'Tumis bawang besar dan lobak sampai lembut, masukkan bawang putih dan pes tomato. Kacau 2 minit.', minit: 6 },
      { tajuk: 'Kikis dasar', teks: 'Tuang jus anggur dan kikis semua kerak perang di dasar periuk. Masukkan semula daging, stok, cuka epal, daun bay dan thyme.' },
      { tajuk: 'Reneh perlahan', teks: 'Tutup dan reneh api paling kecil (atau dalam oven 160°C) sampai daging lembut bila dicucuk garpu.', minit: 150, petua: 'Cuka epal memberi rasa masam halus yang biasanya datang dari wain.' },
      { tajuk: 'Cendawan & bawang', teks: 'Sebelum hidang, perangkan cendawan dan bawang kecil dalam mentega sampai keemasan. Masukkan ke dalam periuk, reneh 10 minit lagi.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Rasa dan tambah garam. Tabur pasli. Hidang dengan kentang lenyek, nasi atau roti.' }
    ],
    versiAnak: 'Tak pedas. Carik daging halus untuk anak 2 tahun dan gaul dengan kentang lenyek.',
    petua: ['Lebih sedap keesokan hari. Masak hujung minggu, panaskan untuk makan malam hari bekerja.'],
    simpan: { peti: 4, beku: 12, panaskan: 'Reneh api kecil sampai menggelegak, tambah sedikit air jika pekat.' }
  },
  {
    id: 'ratatouille',
    nama: 'Ratatouille',
    ringkasan: 'Hidangan sayur Perancis — terung, zukini, lada benggala dan tomato dihiris nipis, disusun berpusar dan dibakar atas sos tomato. Sayur pun boleh cantik.',
    kategori: 'eropah',
    negara: 'fr',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'oven', 'sihat', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Sos dasar',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'dadu kecil' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'tin', nama: 'tomato hancur dalam tin (400 g)' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Sayur hiris',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'terung panjang', nota: 'hiris bulat 3 mm' },
          { qty: 2, unit: 'biji', nama: 'zukini', nota: 'hiris bulat 3 mm' },
          { qty: 4, unit: 'biji', nama: 'tomato', nota: 'hiris bulat 3 mm' },
          { qty: 1, unit: 'biji', nama: 'lada benggala kuning', nota: 'pilihan, hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu teh', nama: 'thyme kering' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sos dasar', teks: 'Tumis bawang besar dan lada benggala dalam minyak zaitun sampai lembut. Masukkan bawang putih, tomato tin, garam dan gula. Reneh sampai pekat, kemudian ratakan dalam bekas pembakar bulat.', minit: 12 },
      { tajuk: 'Hiris sekata', teks: 'Hiris semua sayur setebal lebih kurang 3 mm dan sama saiz.', petua: 'Pilih terung, zukini dan tomato yang hampir sama lebar — susunan jadi cantik.' },
      { tajuk: 'Susun berpusar', teks: 'Susun hirisan berselang-seli (terung, zukini, tomato, lada) bertindih seperti kipas, berpusar dari tepi ke tengah atas sos.' },
      { tajuk: 'Perasa atas', teks: 'Gaul minyak zaitun, bawang putih parut, thyme, garam dan lada. Sapu atas sayur.' },
      { tajuk: 'Bakar bertutup', teks: 'Tutup dengan kertas pembakar yang dipotong bulat (atau kerajang). Bakar 190°C.', minit: 40 },
      { tajuk: 'Bakar terbuka', teks: 'Buka penutup dan bakar lagi sampai sayur lembut dan tepi sedikit perang.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Hidang dengan nasi, pasta, roti, atau sebagai sampingan ayam panggang.' }
    ],
    versiAnak: 'Lenyek sayur dengan sos untuk anak 2 tahun — rasa manis tomato membantu anak makan sayur. Anak 5 tahun boleh tolong menyusun pusaran.',
    petua: ['Tiada zukini? Guna timun Jepun atau labu air muda.']
  },
  {
    id: 'paella-ayam-makanan-laut',
    nama: 'Paella Ayam & Makanan Laut',
    ringkasan: 'Nasi Sepanyol dalam kuali leper — beras masak dalam stok berempah paprika dan kunyit, dengan ayam, udang, sotong dan kerang. Dasar berkerak garing jadi rebutan.',
    kategori: 'eropah',
    negara: 'es',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['nasi', 'ayam', 'makanan laut', 'satu kuali', 'kenduri'],
    tukarHalal: [
      { asal: 'Chorizo (sosej babi)', ganti: 'Sosej ayam/daging pedas halal + serbuk paprika salai' },
      { asal: 'Wain putih', ganti: 'Stok ayam + jus lemon' }
    ],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'peha ayam tanpa tulang', nota: 'potong kecil' },
          { qty: 2, unit: 'batang', nama: 'sosej ayam atau daging pedas', nota: 'hiris, pilihan', semakHalal: true },
          { qty: 12, unit: 'ekor', nama: 'udang besar', nota: 'buang kepala & urat, biar ekor' },
          { qty: 200, unit: 'g', nama: 'sotong', nota: 'hiris cincin' },
          { qty: 300, unit: 'g', nama: 'kerang atau lala', nota: 'pilihan, cuci' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'parut (buang kulit)' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk paprika salai' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit', nota: 'atau secubit safron' },
          { qty: 2, unit: 'cawan', nama: 'beras bulat (Sepanyol, arborio atau beras Jepun)' },
          { qty: 5, unit: 'cawan', nama: 'stok ayam panas' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis beku' },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'potong baji' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan ayam & sosej', teks: 'Dalam kuali leper paling lebar yang ada, panaskan minyak. Perangkan ayam (dan sosej) dengan secubit garam sampai keemasan.', minit: 8 },
      { tajuk: 'Udang & sotong', teks: 'Goreng udang 1 minit setiap sisi, angkat dan ketepikan (akan dimasukkan semula di hujung). Sotong juga 1 minit, angkat.', minit: 3, petua: 'Makanan laut yang terlebih masak jadi liat — sebab itu dimasukkan semula di hujung.' },
      { tajuk: 'Sofrito', teks: 'Dalam minyak yang sama, tumis bawang besar dan lada benggala. Masukkan bawang putih, tomato parut, paprika dan kunyit. Masak sampai pekat seperti jem.', minit: 8 },
      { tajuk: 'Masukkan beras', teks: 'Masukkan beras, kacau 1 minit supaya bersalut minyak merah. Ratakan.' },
      { tajuk: 'Tuang stok — kemudian JANGAN KACAU', teks: 'Tuang stok panas dan garam. Goncang kuali supaya beras rata. Mulai sekarang jangan kacau. Masak api sederhana-besar 10 minit, kemudian api kecil.', minit: 18, petua: 'Tak dikacau = dasar berkerak (socarrat) — bahagian paling sedap.' },
      { tajuk: 'Makanan laut', teks: 'Bila beras hampir masak, benamkan udang, sotong, kerang dan kacang pis di atas. Tutup dengan kerajang sampai kerang terbuka.', minit: 6 },
      { tajuk: 'Kerak', teks: 'Buka, besarkan api 1–2 minit sampai berbunyi berdesir dan berbau sedikit bakar — itulah kerak.', minit: 2 },
      { tajuk: 'Rehat & hidang', teks: 'Tutup dengan kain 5 minit. Tabur pasli, susun baji lemon dan hidang terus dari kuali.' }
    ],
    versiAnak: 'Paprika salai tidak pedas — anak boleh makan. Untuk anak 2 tahun, buang kulit udang dan potong sotong kecil (risiko tercekik).',
    amaran: ['Alahan makanan laut: perkenalkan udang, sotong dan kerang kepada anak kecil satu demi satu.'],
    petua: ['Buang kerang yang tidak terbuka selepas dimasak.']
  },
  {
    id: 'tortilla-espanola',
    nama: 'Tortilla Española (Telur Dadar Kentang Sepanyol)',
    ringkasan: 'Telur dadar tebal berisi kentang dan bawang yang dimasak perlahan dalam minyak zaitun — lembut di dalam, keemasan di luar. Murah dan mengenyangkan.',
    kategori: 'eropah',
    negara: 'es',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['telur', 'kentang', 'sarapan', 'bekal', 'murah', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'kentang sederhana', nota: 'kupas, hiris nipis 3 mm' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 0.75, unit: 'cawan', nama: 'minyak zaitun atau minyak masak' },
          { qty: 6, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus kentang dalam minyak', teks: 'Panaskan minyak dalam kuali tak melekat 24 cm (api sederhana-kecil). Masukkan kentang, bawang dan separuh garam. Masak perlahan sambil kacau sesekali sampai kentang lembut tetapi TIDAK perang.', minit: 20, petua: 'Ini bukan menggoreng — kentang sepatutnya "berenang" dan lembut, bukan garing.' },
      { tajuk: 'Toskan', teks: 'Tos kentang dan bawang dalam penapis. Simpan minyak untuk masakan lain.' },
      { tajuk: 'Rendam dalam telur', teks: 'Pukul telur dengan baki garam. Masukkan kentang panas, gaul dan biarkan 10 minit supaya kentang menyerap telur.', minit: 10 },
      { tajuk: 'Masak bawah', teks: 'Panaskan 1 sudu besar minyak dalam kuali. Tuang adunan, ratakan. Masak api sederhana-kecil sambil goncang kuali sampai tepi set.', minit: 6 },
      { tajuk: 'Terbalikkan', teks: 'Telangkupkan pinggan besar atas kuali, terbalikkan dengan yakin, kemudian luncurkan semula tortilla ke dalam kuali.', petua: 'Buat di atas sinki dan pakai sarung tangan oven — minyak panas mungkin menitis.' },
      { tajuk: 'Masak atas', teks: 'Masak sisi kedua sampai keemasan. Tengah boleh dibiarkan sedikit lembut (gaya Sepanyol) atau masak penuh.', minit: 4 },
      { tajuk: 'Hidang', teks: 'Rehat 5 minit, potong seperti kek. Sedap panas, suam atau sejuk.' }
    ],
    versiAnak: 'Masak sampai tengah set sepenuhnya untuk anak-anak (telur separuh masak tidak sesuai untuk kanak-kanak bawah 5 tahun). Potong jari untuk anak 2 tahun.',
    simpan: { peti: 2, beku: 0, nota: 'Sedap dimakan sejuk — sesuai untuk bekal.' }
  },
  {
    id: 'goulash-daging',
    nama: 'Goulash Daging Hungary',
    ringkasan: 'Sup-rebusan daging lembu berwarna merah terang dari paprika, dengan bawang, kentang dan lobak. Hangat, pekat dan tidak pedas.',
    kategori: 'eropah',
    negara: 'hu',
    masa: 150,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['daging', 'sup', 'satu periuk', 'tak pedas', 'masak borong'],
    tukarHalal: [{ asal: 'Lemak babi (zsír) untuk menumis', ganti: 'Minyak masak atau minyak sapi' }],
    bahan: [
      {
        bahan: [
          { qty: 800, unit: 'g', nama: 'daging lembu shin atau batang pinang', nota: 'potong 3 cm' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'sudu besar', nama: 'serbuk paprika manis' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih', nota: 'tumbuk kasar' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 6, unit: 'cawan', nama: 'stok daging atau air' },
          { qty: 2, unit: 'helai', nama: 'daun bay' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'dadu' },
          { qty: 2, unit: 'batang', nama: 'lobak merah', nota: 'potong bulat' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong dadu 3 cm' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam atau yogurt asli', nota: 'pilihan, untuk hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan bawang', teks: 'Panaskan minyak dalam periuk besar. Masak bawang besar api sederhana sampai keemasan dan manis.', minit: 12, petua: 'Bawang yang banyak dan perang = kuah pekat semula jadi.' },
      { tajuk: 'Kecut daging', teks: 'Masukkan daging, besarkan api dan kacau sampai semua sisi bertukar warna.', minit: 6 },
      { tajuk: 'Paprika — api tutup dulu!', teks: 'Tutup api seketika. Masukkan paprika, jintan, bawang putih dan pes tomato. Kacau 30 saat.', petua: 'Paprika cepat hangus dan jadi pahit — sebab itu api ditutup.' },
      { tajuk: 'Reneh', teks: 'Hidupkan api semula, tuang stok, masukkan daun bay. Tutup dan reneh api kecil sampai daging hampir lembut.', minit: 90 },
      { tajuk: 'Sayur', teks: 'Masukkan lada benggala, lobak, kentang, garam dan lada hitam. Reneh sampai kentang lembut.', minit: 25 },
      { tajuk: 'Hidang', teks: 'Rasa garam. Hidang dalam mangkuk dengan roti, sesudu krim masam atau yogurt di atas.' }
    ],
    versiAnak: 'Paprika manis tidak pedas — sesuai untuk anak. Lenyek kentang dan carik daging untuk anak 2 tahun.',
    simpan: { peti: 4, beku: 12, panaskan: 'Reneh sampai menggelegak.' }
  },
  {
    id: 'shepherds-pie',
    nama: 'Shepherd\u2019s Pie (Pai Kentang Daging)',
    ringkasan: 'Daging kisar bersos perang dengan lobak dan kacang pis, ditutup kentang lenyek berkrim dan dibakar sampai keemasan. Makanan selesa ala England.',
    kategori: 'eropah',
    negara: 'gb',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['daging', 'kentang', 'oven', 'budak suka', 'tak pedas', 'masak borong'],
    tukarHalal: [{ asal: 'Sos Worcestershire (sesetengah jenama ada alkohol)', ganti: 'Kicap + sedikit cuka + gula perang' }],
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 600, unit: 'g', nama: 'daging lembu atau kambing kisar' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'batang', nama: 'lobak merah', nota: 'dadu kecil' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 1, unit: 'cawan', nama: 'stok daging' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka epal' },
          { qty: 1, unit: 'sudu teh', nama: 'gula perang' },
          { qty: 1, unit: 'sudu teh', nama: 'thyme kering' },
          { qty: 0.75, unit: 'cawan', nama: 'kacang pis beku' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Kentang lenyek',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'kentang', nota: 'kupas, potong' },
          { qty: 3, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'cawan', nama: 'susu panas' },
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 0.5, unit: 'cawan', nama: 'keju cheddar parut', nota: 'pilihan', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus kentang', teks: 'Rebus kentang dalam air bergaram sampai lembut. Toskan dan biar wap keluar 2 minit.', minit: 20 },
      { tajuk: 'Lenyek', teks: 'Lenyek dengan mentega, susu panas, kuning telur dan garam sampai licin.', petua: 'Kuning telur buat atas pai cantik keemasan.' },
      { tajuk: 'Perangkan daging', teks: 'Panaskan minyak, perangkan daging kisar api besar sampai berkerak. Masukkan bawang besar, lobak dan bawang putih, masak sampai lembut.', minit: 10 },
      { tajuk: 'Sos perang', teks: 'Masukkan pes tomato dan tepung, kacau 1 minit. Masukkan stok, kicap, cuka, gula, thyme, garam dan lada. Reneh sampai pekat.', minit: 12 },
      { tajuk: 'Kacang pis', teks: 'Masukkan kacang pis dan tuang inti ke dalam bekas pembakar.' },
      { tajuk: 'Tutup kentang', teks: 'Sapu kentang lenyek di atas, mula dari tepi. Buat corak garisan dengan garpu dan tabur keju.', petua: 'Garisan garpu jadi rangup dan perang bila dibakar.' },
      { tajuk: 'Bakar', teks: 'Bakar 200°C sampai atas keemasan dan inti menggelegak di tepi.', minit: 25 }
    ],
    versiAnak: 'Lembut, tak pedas, dan sayur tersembunyi dalam inti — sesuai untuk anak 2 dan 5 tahun.',
    simpan: { peti: 3, beku: 12, panaskan: 'Oven 180°C bertutup 30 minit.' }
  },
  {
    id: 'bebola-daging-sweden',
    nama: 'Bebola Daging Sweden',
    ringkasan: 'Bebola daging kecil yang lembut dalam kuah krim perang, dihidang dengan kentang lenyek dan jem beri. Rasa manis-masin yang anak-anak suka.',
    kategori: 'eropah',
    negara: 'se',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['daging', 'budak suka', 'tak pedas', 'masak borong'],
    tukarHalal: [{ asal: 'Campuran daging lembu & babi kisar', ganti: 'Daging lembu kisar sahaja (atau separuh ayam kisar)' }],
    bahan: [
      {
        tajuk: 'Bebola (±30 biji)',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 0.5, unit: 'cawan', nama: 'serbuk roti' },
          { qty: 0.33, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'parut' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk lada sulah (allspice)', nota: 'atau secubit kayu manis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega' }
        ]
      },
      {
        tajuk: 'Kuah krim',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'mentega' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 1.5, unit: 'cawan', nama: 'stok daging' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masakan' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu teh', nama: 'mustard Dijon', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'jem beri (lingonberry, kranberi atau strawberi)', semakHalal: true },
          { qty: 1, unit: 'kg', nama: 'kentang', nota: 'untuk kentang lenyek' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam roti', teks: 'Rendam serbuk roti dalam susu 5 minit sampai lembik.', petua: 'Roti bersusu = bebola lembut, tidak keras.' },
      { tajuk: 'Gaul', teks: 'Masukkan daging, telur, bawang parut, rempah, garam dan lada. Gaul dengan tangan sekadar sebati — jangan terlalu lama.' },
      { tajuk: 'Bentuk', teks: 'Basahkan tangan dan bentuk bebola sebesar guli besar (±3 cm).' },
      { tajuk: 'Goreng', teks: 'Cairkan mentega dalam kuali leper. Goreng bebola, goncang kuali supaya perang semua sisi dan masak di dalam. Angkat.', minit: 10 },
      { tajuk: 'Kuah', teks: 'Dalam kuali yang sama, cairkan mentega, masukkan tepung dan kacau 1 minit. Pukul masuk stok, kemudian krim, kicap, mustard dan lada. Reneh sampai pekat.', minit: 5 },
      { tajuk: 'Satukan', teks: 'Masukkan semula bebola, reneh 3 minit supaya bersalut kuah.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Hidang dengan kentang lenyek, kuah lebih dan sesudu jem beri di tepi.' }
    ],
    versiAnak: 'Potong bebola empat untuk anak 2 tahun (bebola bulat penuh boleh menyebabkan tercekik).',
    amaran: ['Bebola bulat bersaiz guli berisiko tercekik untuk anak bawah 4 tahun — potong kecil.'],
    simpan: { peti: 3, beku: 12, panaskan: 'Bebola tanpa kuah boleh dibekukan; masak kuah segar semasa hidang.' }
  }
];
