import type { Resepi } from '../types';

// Fasa 20: Mexico. Asalnya banyak guna babi (carnitas, al pastor, chorizo) dan lemak babi (manteca).
// Di sini semua guna ayam atau daging lembu, dan minyak/mentega. Tortilla boleh dibuat sendiri.
const TORTILLA = 'Tortilla gandum boleh dibuat sendiri: 2 cawan tepung gandum + 1 sudu teh serbuk penaik + 0.5 sudu teh garam + 3 sudu besar minyak + 0.75 cawan air suam. Uli, bahagi 8, rehat 20 minit, gelek nipis dan masak dalam kuali kering 30 saat setiap sisi. Tortilla kedai: pilih yang tiada lemak babi (lard).';

export const MEXICO: Resepi[] = [
  {
    id: 'taco-ayam',
    nama: 'Taco Ayam',
    ringkasan: 'Tortilla lembut berisi ayam panggang berempah jintan dan paprika, salsa tomato segar, kobis, avokado dan perahan limau. Seronok dibuat sendiri di meja makan.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['ayam', 'budak suka', 'masak dengan anak', 'hujung minggu'],
    tukarHalal: [{ asal: 'Taco al pastor / carnitas (babi)', ganti: 'Peha ayam berempah' }],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 600, unit: 'g', nama: 'peha ayam tanpa tulang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili', nota: 'kurangkan untuk anak' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 2, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Salsa segar (pico de gallo)',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'tomato', nota: 'dadu kecil' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'dadu halus' },
          { qty: 1, unit: 'biji', nama: 'cili hijau', nota: 'buang biji, cincang (pilihan)' },
          { qty: 3, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 8, unit: 'keping', nama: 'tortilla gandum atau jagung kecil' },
          { qty: 1, unit: 'cawan', nama: 'kobis ungu atau putih', nota: 'hiris halus' },
          { qty: 1, unit: 'biji', nama: 'avokado', nota: 'hiris' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam atau yogurt asli' },
          { qty: 0.5, unit: 'cawan', nama: 'keju cheddar parut', nota: 'pilihan', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'potong baji' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan semua bahan perapan. Biar 20 minit (atau semalaman dalam peti).', minit: 20 },
      { tajuk: 'Salsa', teks: 'Gaul semua bahan salsa. Biar 10 minit supaya airnya keluar dan rasa bercampur.' },
      { tajuk: 'Panggang ayam', teks: 'Panaskan kuali atau kuali gril, api sederhana-tinggi. Panggang ayam sampai berkerak dan masak penuh.', minit: 12 },
      { tajuk: 'Rehat & hiris', teks: 'Rehat 5 minit, kemudian hiris atau potong dadu kecil.', minit: 5 },
      { tajuk: 'Panaskan tortilla', teks: 'Panaskan tortilla dalam kuali kering 20–30 saat setiap sisi. Balut dalam kain supaya lembut.' },
      { tajuk: 'Bar taco', teks: 'Susun semua di tengah meja: ayam, salsa, kobis, avokado, krim masam, keju dan limau. Setiap orang isi taco sendiri.' }
    ],
    versiAnak: 'Asingkan ayam anak sebelum masukkan serbuk cili. Anak 5 tahun suka "bar taco" — biar mereka pilih inti sendiri.',
    petua: [TORTILLA]
  },
  {
    id: 'burrito-daging',
    nama: 'Burrito Daging',
    ringkasan: 'Tortilla besar digulung padat dengan daging kisar berempah, nasi limau ketumbar, kacang merah, keju dan salsa, kemudian dipanggang supaya garing di luar.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 6,
    tag: ['daging', 'nasi', 'bekal', 'masak borong'],
    tukarHalal: [{ asal: 'Kacang refried dimasak dengan lemak babi', ganti: 'Kacang merah dimasak dengan minyak' }],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Nasi limau ketumbar',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'nasi putih masak' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'perah + parut kulit' },
          { qty: 3, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Gulung',
        bahan: [
          { qty: 6, unit: 'keping', nama: 'tortilla gandum besar (25–30 cm)' },
          { qty: 1, unit: 'tin', nama: 'kacang merah dalam tin', nota: 'toskan' },
          { qty: 1.5, unit: 'cawan', nama: 'keju cheddar parut', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'salsa tomato segar' },
          { qty: 1, unit: 'cawan', nama: 'daun salad', nota: 'hiris' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam atau yogurt asli' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak daging', teks: 'Perangkan daging kisar. Masukkan bawang besar dan bawang putih sampai lembut. Masukkan rempah dan pes tomato, kacau 1 minit, kemudian air dan garam. Masak sampai pekat dan hampir kering.', minit: 15 },
      { tajuk: 'Kacang merah', teks: 'Panaskan kacang merah dengan sedikit minyak dan garam, lenyek separuh dengan garpu.', minit: 4 },
      { tajuk: 'Nasi', teks: 'Gaul nasi dengan jus dan kulit limau, ketumbar dan garam.' },
      { tajuk: 'Lembutkan tortilla', teks: 'Panaskan tortilla 15 saat dalam kuali supaya lentur dan tidak koyak bila digulung.' },
      { tajuk: 'Isi', teks: 'Susun di bahagian bawah tengah tortilla: nasi, kacang, daging, keju, salsa, salad dan krim masam. Jangan terlalu penuh.' },
      { tajuk: 'Gulung', teks: 'Lipat bahagian bawah ke atas inti, lipat kedua-dua sisi ke dalam, kemudian gulung ketat ke atas.', petua: 'Seperti membungkus hadiah — sisi dahulu, kemudian gulung.' },
      { tajuk: 'Garingkan', teks: 'Panggang burrito dalam kuali kering bahagian sambungan ke bawah dahulu, sampai keemasan semua sisi.', minit: 4 }
    ],
    versiAnak: 'Asingkan daging anak sebelum masukkan serbuk cili. Potong burrito dua untuk tangan kecil.',
    petua: [TORTILLA, 'Burrito boleh dibungkus kerajang dan dibekukan — bekal tengah hari yang cepat.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Dari beku: buka kerajang, ketuhar gelombang mikro 2 minit, kemudian garingkan dalam kuali.' }
  },
  {
    id: 'quesadilla-ayam',
    nama: 'Quesadilla Ayam Keju',
    ringkasan: 'Tortilla dilipat dengan keju cair, ayam dan lada benggala, dipanggang dalam kuali sampai rangup. Siap 20 minit — guna lebihan ayam semalam.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'keju', '20 minit', 'budak suka', 'bekal', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'keping', nama: 'tortilla gandum besar' },
          { qty: 2, unit: 'cawan', nama: 'isi ayam masak', nota: 'carik' },
          { qty: 2, unit: 'cawan', nama: 'keju cheddar atau mozzarella parut', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'dadu kecil' },
          { qty: 0.5, unit: 'cawan', nama: 'jagung manis tin', nota: 'toskan' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 0.5, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'cawan', nama: 'salsa atau krim masam', nota: 'untuk cicah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perasakan ayam', teks: 'Gaul ayam dengan jintan dan paprika.' },
      { tajuk: 'Isi', teks: 'Tabur keju pada separuh tortilla, kemudian ayam, lada benggala, jagung dan daun bawang, dan sedikit keju lagi di atas. Lipat dua.', petua: 'Keju di bawah dan di atas = "gam" yang pegang inti.' },
      { tajuk: 'Panggang', teks: 'Cairkan sedikit mentega dalam kuali, api sederhana-kecil. Panggang quesadilla, tekan dengan sudip, sampai keemasan dan keju cair.', minit: 3 },
      { tajuk: 'Terbalikkan', teks: 'Terbalikkan dan panggang sisi lain.', minit: 3 },
      { tajuk: 'Potong', teks: 'Rehat 1 minit, potong 3 segi tiga. Hidang dengan salsa dan krim masam.' }
    ],
    versiAnak: 'Terus sesuai. Potong jari kecil untuk anak 2 tahun dan tunggu keju sejuk sedikit.',
    petua: [TORTILLA]
  },
  {
    id: 'enchilada-ayam',
    nama: 'Enchilada Ayam',
    ringkasan: 'Tortilla digulung dengan ayam dan keju, disusun dalam bekas, disiram sos enchilada merah buatan sendiri dan dibakar sampai keju menggelegak.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['ayam', 'keju', 'oven', 'masak borong'],
    bahan: [
      {
        tajuk: 'Sos enchilada',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili', nota: 'ikut selera' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 0.5, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 2, unit: 'cawan', nama: 'stok ayam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Inti & atas',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'isi ayam masak', nota: 'carik' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'cawan', nama: 'keju cheddar parut', semakHalal: true },
          { qty: 10, unit: 'keping', nama: 'tortilla gandum atau jagung kecil' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam', nota: 'untuk hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sos', teks: 'Panaskan minyak, masukkan tepung dan kacau 1 minit. Masukkan semua serbuk rempah dan pes tomato, kacau 30 saat. Pukul masuk stok sedikit-sedikit, garam dan gula. Reneh sampai pekat seperti kuah kari.', minit: 8 },
      { tajuk: 'Inti', teks: 'Gaul ayam, bawang, separuh keju dan 0.5 cawan sos.' },
      { tajuk: 'Gulung', teks: 'Panaskan oven 190°C. Sapu sedikit sos di dasar bekas pembakar. Isi setiap tortilla dengan inti, gulung dan susun rapat, sambungan ke bawah.' },
      { tajuk: 'Siram & tabur', teks: 'Siram baki sos atas semua gulungan dan tabur baki keju.' },
      { tajuk: 'Bakar', teks: 'Bakar sampai keju cair dan sos menggelegak di tepi.', minit: 20 },
      { tajuk: 'Hidang', teks: 'Tabur daun ketumbar. Hidang dengan krim masam dan nasi.' }
    ],
    versiAnak: 'Buat sos tanpa serbuk cili, dan tambah cili pada pinggan orang dewasa sahaja.',
    petua: [TORTILLA],
    simpan: { peti: 3, beku: 8, panaskan: 'Oven 180°C bertutup 20 minit.' }
  },
  {
    id: 'chili-con-carne',
    nama: 'Chili con Carne',
    ringkasan: 'Rebusan daging kisar, kacang merah dan tomato yang pekat berempah jintan dan paprika. Satu periuk, sedap dengan nasi, nachos atau kentang bakar.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 75,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 6,
    tag: ['daging', 'satu periuk', 'masak borong'],
    tukarHalal: [{ asal: 'Bir dalam sesetengah resepi chili', ganti: 'Stok daging + sedikit serbuk koko' }],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 600, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'dadu' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili', nota: 'ikut selera' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 1, unit: 'tin', nama: 'tomato hancur dalam tin (400 g)' },
          { qty: 1, unit: 'cawan', nama: 'stok daging' },
          { qty: 2, unit: 'tin', nama: 'kacang merah dalam tin', nota: 'toskan & bilas' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk koko', nota: 'rahsia rasa dalam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula perang' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam atau yogurt asli', nota: 'untuk hidang' },
          { qty: 0.5, unit: 'cawan', nama: 'keju cheddar parut', nota: 'untuk hidang', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan daging', teks: 'Panaskan minyak, perangkan daging kisar api besar sampai berkerak. Angkat sebentar.', minit: 8 },
      { tajuk: 'Tumis', teks: 'Dalam periuk sama, tumis bawang besar dan lada benggala sampai lembut. Masukkan bawang putih dan semua serbuk rempah, kacau 1 minit sampai wangi.', minit: 6 },
      { tajuk: 'Reneh', teks: 'Masukkan semula daging, pes tomato, tomato tin, stok, koko, gula dan garam. Tutup separuh dan reneh api kecil.', minit: 35, petua: 'Koko tidak buat chili rasa coklat — ia memberi warna gelap dan rasa dalam.' },
      { tajuk: 'Kacang merah', teks: 'Masukkan kacang merah dan reneh lagi sampai pekat.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Rasa garam dan pedas. Hidang dengan nasi, krim masam, keju parut, daun bawang atau nachos.' }
    ],
    versiAnak: 'Asingkan bahagian anak sebelum masukkan serbuk cili — jintan dan paprika saja sudah sedap.',
    simpan: { peti: 4, beku: 12, panaskan: 'Reneh sampai menggelegak; tambah sedikit air.' }
  },
  {
    id: 'fajita-daging',
    nama: 'Fajita Daging',
    ringkasan: 'Hirisan daging lembu yang diperap limau dan rempah, digoreng api besar dengan lada benggala dan bawang sampai berdesir, dibalut dalam tortilla panas.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 40,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['daging', 'satu kuali', 'hujung minggu'],
    bahan: [
      {
        tajuk: 'Daging perap',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu (sirloin atau batang pinang)', nota: 'hiris nipis melawan urat' },
          { qty: 2, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sayur & hidang',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'lada benggala (merah, kuning, hijau)', nota: 'hiris jalur' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris tebal' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 8, unit: 'keping', nama: 'tortilla gandum' },
          { qty: 1, unit: 'biji', nama: 'avokado', nota: 'lenyek atau hiris' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam atau yogurt asli' },
          { qty: 1, unit: 'cawan', nama: 'salsa tomato segar' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul daging dengan semua bahan perapan. Biar 30 minit.', minit: 30, petua: 'Jus limau melembutkan daging — tetapi jangan perap lebih dari 4 jam, nanti tekstur jadi lembik.' },
      { tajuk: 'Kuali sangat panas', teks: 'Panaskan kuali besi atau kuali biasa sampai berasap sedikit.' },
      { tajuk: 'Daging', teks: 'Goreng daging dalam 2 kumpulan, jangan dikacau 1 minit supaya berkerak, kemudian goreng lagi 1–2 minit. Angkat.', minit: 4, petua: 'Kuali penuh = daging rebus kelabu. Masak sedikit-sedikit.' },
      { tajuk: 'Sayur', teks: 'Masukkan minyak, goreng lada benggala dan bawang api besar sampai layu tetapi masih rangup dan sedikit hangus di tepi.', minit: 4 },
      { tajuk: 'Satukan', teks: 'Masukkan semula daging dan jus dari pinggan. Gaul 30 saat.' },
      { tajuk: 'Hidang', teks: 'Hidang terus dari kuali yang masih berdesir dengan tortilla panas, avokado, krim masam dan salsa.' }
    ],
    versiAnak: 'Asingkan daging anak sebelum masukkan serbuk cili. Hiris kecil-kecil supaya senang dikunyah.',
    petua: [TORTILLA, 'Boleh tukar daging kepada dada ayam atau udang — masa masak lebih singkat.']
  },
  {
    id: 'nachos-guacamole',
    nama: 'Nachos Rumah dengan Guacamole & Salsa',
    ringkasan: 'Kerepek tortilla dibakar sendiri, ditimbun dengan keju cair, daging atau kacang, dan dihidang dengan guacamole avokado dan salsa tomato segar.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['snek', 'keju', 'avokado', 'tontonan keluarga'],
    bahan: [
      {
        tajuk: 'Kerepek tortilla bakar',
        bahan: [
          { qty: 6, unit: 'keping', nama: 'tortilla gandum atau jagung' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Guacamole',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'avokado masak' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 0.25, unit: 'biji', nama: 'bawang besar', nota: 'cincang sangat halus' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'buang biji, dadu' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Atas',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'keju cheddar parut', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'chili con carne atau daging kisar berempah', nota: 'pilihan' },
          { qty: 1, unit: 'cawan', nama: 'salsa tomato segar' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masam' },
          { qty: 1, unit: 'biji', nama: 'cili hijau', nota: 'hiris, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Potong & bakar kerepek', teks: 'Panaskan oven 190°C. Sapu tortilla dengan minyak, potong 8 segi tiga, susun selapis atas dulang dan tabur garam. Bakar sampai keemasan dan rangup, terbalikkan separuh jalan.', minit: 10, petua: 'Kerepek jadi lebih rangup bila sejuk.' },
      { tajuk: 'Guacamole', teks: 'Lenyek avokado dengan jus limau dan garam (biar sedikit berketul). Gaul bawang, tomato dan ketumbar.', petua: 'Tekan plastik terus atas permukaan guacamole supaya tidak jadi hitam.' },
      { tajuk: 'Timbun', teks: 'Susun kerepek dalam dulang, tabur keju dan daging (jika guna), kemudian kerepek dan keju lagi.' },
      { tajuk: 'Cairkan', teks: 'Bakar sampai keju cair.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Titik salsa, krim masam dan guacamole di atas, atau hidang di tepi untuk dicicah.' }
    ],
    versiAnak: 'Guacamole tanpa bawang dan cili sesuai untuk anak 2 tahun — juga untuk adik bayi 6 bulan+ (avokado lenyek sahaja, tanpa garam). Kerepek keras tidak sesuai untuk anak bawah 2 tahun.',
    amaran: ['Kerepek rangup keras boleh menyebabkan tercekik pada anak kecil — beri tortilla lembut sebagai ganti.'],
    petua: [TORTILLA]
  },
  {
    id: 'churros',
    nama: 'Churros dengan Sos Coklat',
    ringkasan: 'Doh berbentuk bintang yang digoreng rangup, disalut gula kayu manis dan dicicah sos coklat pekat. Rangup di luar, lembut di dalam.',
    kategori: 'mexico',
    negara: 'mx',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['manis', 'goreng', 'minum petang', 'budak suka'],
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Salutan & sos',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'kayu manis serbuk' },
          { qty: 100, unit: 'g', nama: 'coklat masakan gelap', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'krim masakan atau susu penuh' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh choux', teks: 'Didihkan air, mentega, gula dan garam. Tutup api, masukkan semua tepung sekali gus dan kacau kuat sampai jadi bebola doh licin.', petua: 'Doh akan nampak berketul dahulu — teruskan kacau, ia akan licin.' },
      { tajuk: 'Telur', teks: 'Biar doh sejuk 5 minit. Masukkan telur dan vanila, kacau kuat sampai sebati dan berkilat.', minit: 5 },
      { tajuk: 'Isi beg paip', teks: 'Masukkan doh ke dalam beg paip dengan muncung bintang besar.', petua: 'Muncung bintang wajib — churros bulat licin boleh meletup dalam minyak panas.' },
      { tajuk: 'Goreng', teks: 'Panaskan minyak 180°C. Picit doh 10 cm terus ke dalam minyak, potong dengan gunting. Goreng sampai keemasan dalam.', minit: 4 },
      { tajuk: 'Salut', teks: 'Toskan seketika, kemudian golek dalam gula kayu manis semasa masih panas.' },
      { tajuk: 'Sos coklat', teks: 'Panaskan krim sampai hampir mendidih, tuang atas coklat yang dicincang. Biar 2 minit, kacau sampai licin.' },
      { tajuk: 'Hidang', teks: 'Hidang churros panas dengan sos coklat untuk dicicah.' }
    ],
    versiAnak: 'Biarkan sejuk sedikit — gula dan bahagian dalam kekal panas. Anak 5 tahun boleh tolong golek dalam gula.',
    amaran: ['Minyak panas — anak-anak jauh dari dapur semasa menggoreng.']
  }
];
