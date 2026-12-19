import type { Resepi } from '../types';

// Masakan Jepun versi halal.
// TIADA mirin dan sake (kedua-duanya beralkohol). Mirin diganti madu/gula + sedikit cuka beras.
// Kicap Jepun (shoyu), miso, serbuk dashi, mi ramen/yakisoba dan mayonis Jepun:
// sesetengah jenama mengandungi alkohol atau ekstrak babi — semak logo halal JAKIM.
const TANPA_MIRIN = 'Resepi asal guna mirin/sake (beralkohol). Di sini diganti madu atau gula dengan sedikit cuka beras — rasa manis berkilat tetap sama.';

export const JEPUN: Resepi[] = [
  {
    id: 'ayam-teriyaki',
    nama: 'Ayam Teriyaki',
    ringkasan: 'Peha ayam berkulit dipanggang garing lalu disalut sos teriyaki manis-masin berkilat. Dihidang atas nasi dengan sayur.',
    kategori: 'jepun',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['ayam', 'nasi', 'budak suka', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 3, unit: 'keping', nama: 'peha ayam tanpa tulang (berkulit)' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos teriyaki (tanpa mirin)',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'kicap Jepun (shoyu)', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka beras' },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'halia parut' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'nasi Jepun (beras bulat) atau nasi putih' },
          { qty: 1, unit: 'sudu teh', nama: 'bijan putih', nota: 'sangai' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'cawan', nama: 'brokoli', nota: 'celur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan ayam', teks: 'Cucuk kulit ayam dengan garpu. Tabur garam dan salut nipis dengan tepung jagung.', petua: 'Tepung jagung membantu sos melekat dan berkilat.' },
      { tajuk: 'Sos', teks: 'Gaul semua bahan sos teriyaki.' },
      { tajuk: 'Panggang', teks: 'Letak ayam bahagian kulit ke bawah dalam kuali berminyak, api sederhana. Tekan dan masak sampai kulit garing keemasan.', minit: 7 },
      { tajuk: 'Terbalikkan', teks: 'Terbalikkan dan masak sampai masak penuh. Lap lebihan minyak dari kuali dengan tisu.', minit: 5 },
      { tajuk: 'Salut sos', teks: 'Tuang sos. Masak sambil siram sos atas ayam sampai sos pekat dan berkilat seperti sirap.', minit: 3, petua: 'Sos madu cepat hangus — kecilkan api di sini.' },
      { tajuk: 'Hidang', teks: 'Hiris ayam, letak atas nasi, siram baki sos. Tabur bijan dan daun bawang, hidang dengan brokoli.' }
    ],
    versiAnak: 'Terus sesuai — manis dan tak pedas. Kurangkan kicap sedikit untuk anak kecil.',
    petua: [TANPA_MIRIN]
  },
  {
    id: 'ayam-katsu-kari',
    nama: 'Ayam Katsu Kari Jepun',
    ringkasan: 'Ayam bersalut serbuk roti panko digoreng rangup, dengan kuah kari Jepun pekat manis buatan sendiri, kentang dan lobak.',
    kategori: 'jepun',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['ayam', 'kari', 'nasi', 'budak suka'],
    bahan: [
      {
        tajuk: 'Katsu',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'dada ayam', nota: 'belah 2 melintang, leperkan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: 'pukul' },
          { qty: 2, unit: 'cawan', nama: 'serbuk roti panko' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Kari Jepun (tanpa kiub kari)',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong serong' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong dadu besar' },
          { qty: 3, unit: 'cawan', nama: 'stok ayam' },
          { qty: 0.5, unit: 'biji', nama: 'epal', nota: 'parut' },
          { qty: 3, unit: 'sudu besar', nama: 'mentega' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'serbuk kari (kari ayam)' },
          { qty: 1, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis sayur', teks: 'Dalam periuk, tumis bawang besar dengan sedikit minyak sampai keperangan. Masukkan lobak, kentang dan stok. Reneh sampai lembut.', minit: 20, petua: 'Bawang yang diperangkan lama memberi rasa manis kari Jepun.' },
      { tajuk: 'Roux kari', teks: 'Dalam kuali kecil, cairkan mentega, masukkan tepung dan masak api kecil sampai coklat muda. Masukkan serbuk kari dan garam masala, kacau 30 saat.', minit: 5 },
      { tajuk: 'Pekatkan kari', teks: 'Masukkan roux ke dalam periuk sayur sedikit demi sedikit sambil kacau. Masukkan epal parut, kicap, sos tomato, madu dan garam. Reneh sampai pekat.', minit: 10 },
      { tajuk: 'Salut ayam', teks: 'Perisakan ayam dengan garam dan lada. Salut tepung, celup telur, kemudian tekan ke dalam panko.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak 170°C sampai keemasan dan masak di dalam. Toskan atas rak dawai, rehat 2 minit, kemudian hiris.', minit: 6 },
      { tajuk: 'Hidang', teks: 'Cedok nasi di satu sisi pinggan, kari di sisi lain, letak katsu hiris di atas kari.' }
    ],
    versiAnak: 'Kari Jepun manis dan tak pedas — sesuai untuk anak 2 tahun. Ayam katsu boleh dipotong seperti nuget.',
    petua: ['Kiub kari Jepun segera banyak yang mengandungi ekstrak babi atau lemak haiwan tidak halal — sebab itu resepi ini buat roux sendiri. Ada jenama berlogo halal jika mahu guna kiub.']
  },
  {
    id: 'oyakodon',
    nama: 'Oyakodon',
    ringkasan: 'Ayam dan bawang direneh dalam kuah dashi manis, disimpul telur lembut dan dihidang atas nasi panas. Ringkas dan menenangkan.',
    kategori: 'jepun',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['ayam', 'telur', 'nasi', 'donburi', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'peha ayam tanpa tulang', nota: 'potong kecil' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'pukul ringan' },
          { qty: 0.75, unit: 'cawan', nama: 'stok dashi', nota: 'atau 1 sudu teh serbuk dashi + air', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1.5, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'cawan', nama: 'nasi Jepun panas' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'helai', nama: 'nori', nota: 'gunting halus, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kuah', teks: 'Dalam kuali kecil, didihkan dashi, kicap dan gula. Masukkan bawang besar dan masak sampai layu.', minit: 3 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam dalam satu lapisan. Tutup dan reneh sampai ayam masak.', minit: 6 },
      { tajuk: 'Telur', teks: 'Tuang 2/3 telur secara bulatan atas ayam. Tutup 1 minit. Tuang baki telur, tutup dan tutup api.', petua: 'Tuang dua kali beri tekstur berlapis — sebahagian masak, sebahagian lembut.' },
      { tajuk: 'Hidang', teks: 'Luncurkan ayam dan telur bersama kuah atas mangkuk nasi. Tabur daun bawang dan nori.' }
    ],
    versiAnak: 'Untuk anak dan ibu berpantang, biar telur masak penuh (tutup 2–3 minit lagi). Terus sesuai — tak pedas.',
    petua: [TANPA_MIRIN, 'Dashi sendiri: rendam kombu 10 cm dalam 2 cawan air 30 minit, didihkan, masukkan segenggam katsuobushi (serpihan ikan bonito), tapis.']
  },
  {
    id: 'gyudon',
    nama: 'Gyudon (Nasi Daging Jepun)',
    ringkasan: 'Daging lembu dihiris nipis direneh bersama bawang dalam kuah manis kicap-dashi, dihidang atas nasi dengan halia jeruk.',
    kategori: 'jepun',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['daging', 'nasi', 'donburi', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'daging lembu hiris nipis (shabu-shabu)', nota: 'atau hiris sendiri daging separuh beku' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris tebal' },
          { qty: 1, unit: 'cawan', nama: 'stok dashi', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu teh', nama: 'halia parut' },
          { qty: 3, unit: 'cawan', nama: 'nasi Jepun panas' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'pilihan, telur separuh masak atau mata' },
          { qty: 2, unit: 'sudu besar', nama: 'halia jeruk merah (beni shoga)', nota: 'pilihan' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kuah', teks: 'Didihkan dashi, kicap, gula, madu dan halia dalam kuali.' },
      { tajuk: 'Bawang', teks: 'Masukkan bawang besar. Reneh sampai lembut dan lutsinar.', minit: 5 },
      { tajuk: 'Daging', teks: 'Masukkan daging, leraikan dengan penyepit. Buang buih yang naik. Reneh sekejap sahaja sampai daging berubah warna.', minit: 3, petua: 'Daging nipis cepat masak — lebih masak jadi liat.' },
      { tajuk: 'Hidang', teks: 'Cedok daging, bawang dan sedikit kuah atas nasi. Letak telur, halia jeruk dan daun bawang.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Potong daging kecil untuk si kecil dan pastikan telur masak penuh.',
    petua: [TANPA_MIRIN, 'Daging separuh beku (30 minit dalam peti beku) lebih mudah dihiris nipis.']
  },
  {
    id: 'ramen-ayam',
    nama: 'Ramen Ayam Shoyu',
    ringkasan: 'Mi ramen dalam sup ayam jernih berperisa kicap, dengan ayam rebus hiris, telur perap separuh masak, jagung dan daun bawang.',
    kategori: 'jepun',
    masa: 150,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'sup', 'ayam', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Sup ayam',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'tulang ayam & kepak' },
          { qty: 3, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah 2' },
          { qty: 4, unit: 'batang', nama: 'daun bawang (bahagian hijau)' },
          { qty: 10, unit: 'cm', nama: 'kombu', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Tare kicap (perisa)',
        bahan: [
          { qty: 6, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Ayam & telur',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'peha ayam tanpa tulang' },
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 4, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true, nota: 'untuk perapan telur' },
          { qty: 2, unit: 'sudu besar', nama: 'gula', nota: 'untuk perapan telur' },
          { qty: 0.5, unit: 'cawan', nama: 'air', nota: 'untuk perapan telur' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'mi ramen segar atau kering', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'jagung manis' },
          { qty: 4, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 4, unit: 'helai', nama: 'nori' },
          { qty: 2, unit: 'cawan', nama: 'sawi atau pak choy', nota: 'celur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Telur perap (sehari sebelum)', teks: 'Rebus telur dalam air mendidih tepat 6.5 minit, terus rendam air ais dan kupas. Rendam dalam campuran kicap, gula dan air dalam peti sejuk.', minit: 7, petua: '6.5 minit = kuning seperti jem. Untuk anak & ibu berpantang, rebus 10 minit.' },
      { tajuk: 'Sup', teks: 'Celur tulang ayam 5 minit, buang air dan bilas. Masukkan semula dengan air baru, halia, bawang putih, bawang besar dan daun bawang. Reneh perlahan, buang buih.', minit: 120, petua: 'Celur tulang dahulu supaya sup jernih tidak keruh.' },
      { tajuk: 'Ayam', teks: 'Masukkan peha ayam ke dalam sup pada 25 minit terakhir. Angkat bila masak, biar sejuk dan hiris.', minit: 25 },
      { tajuk: 'Tapis', teks: 'Tapis sup. Masukkan kombu 10 minit (jangan didihkan), kemudian buang.' },
      { tajuk: 'Tare', teks: 'Bahagikan tare kicap ke dalam 4 mangkuk (±2 sudu besar setiap mangkuk).' },
      { tajuk: 'Mi', teks: 'Rebus mi ramen ikut arahan paket. Toskan betul-betul.', minit: 3 },
      { tajuk: 'Susun', teks: 'Tuang sup mendidih ke dalam mangkuk bertare, kacau. Masukkan mi, susun ayam hiris, telur belah 2, jagung, sayur, daun bawang dan nori.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Potong mi pendek dan kurangkan tare di mangkuk anak.',
    petua: ['Banyak mi segera ramen tidak halal (sup tonkotsu babi). Mi kering biasa berlogo halal + sup sendiri lebih selamat.']
  },
  {
    id: 'tamagoyaki',
    nama: 'Tamagoyaki',
    ringkasan: 'Telur dadar Jepun manis yang digulung berlapis-lapis — lembut, cantik dihiris dan sesuai untuk bekal anak.',
    kategori: 'jepun',
    masa: 15,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 2,
    tag: ['telur', 'bekal', 'budak suka', 'sarapan'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'stok dashi atau air', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak masak', nota: 'untuk sapu kuali' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Pukul telur dengan dashi, gula, kicap dan garam sampai sebati tanpa banyak buih. Tapis untuk lebih licin.' },
      { tajuk: 'Lapisan pertama', teks: 'Panaskan kuali segi empat (atau kuali bulat kecil) api sederhana kecil. Sapu minyak nipis dengan tisu. Tuang 1/4 adunan, ratakan.' },
      { tajuk: 'Gulung', teks: 'Bila hampir masak tetapi permukaan masih basah, gulung dari hujung jauh ke arah badan.', petua: 'Permukaan yang masih basah bertindak sebagai "gam" untuk lapisan seterusnya.' },
      { tajuk: 'Ulang', teks: 'Tolak gulungan ke hujung jauh. Sapu minyak, tuang adunan lagi dan angkat gulungan supaya adunan mengalir ke bawahnya. Gulung semula. Ulang sampai habis.' },
      { tajuk: 'Bentuk', teks: 'Balut dengan tikar buluh atau plastik semasa panas untuk bentuk kemas. Biar 5 minit, kemudian hiris tebal.', minit: 5 }
    ],
    versiAnak: 'Sangat sesuai untuk anak 1 tahun ke atas dan bekal sekolah. Pastikan telur masak sepenuhnya.',
    amaran: ['Mengandungi telur.']
  },
  {
    id: 'onigiri-tuna',
    nama: 'Onigiri Tuna Mayo',
    ringkasan: 'Kepal nasi Jepun segi tiga berinti tuna mayonis, dibalut nori rangup. Bekal ringkas yang mengenyangkan.',
    kategori: 'jepun',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['nasi', 'bekal', 'budak suka', 'snek'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras Jepun (beras bulat)', nota: 'masak seperti biasa' },
          { qty: 1, unit: 'tin (150 g)', nama: 'tuna dalam air garam', nota: 'toskan' },
          { qty: 3, unit: 'sudu besar', nama: 'mayonis', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap Jepun', semakHalal: true },
          { qty: 4, unit: 'helai', nama: 'nori', nota: 'potong 2' },
          { qty: 1, unit: 'sudu teh', nama: 'garam', nota: 'untuk tangan' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Nasi', teks: 'Masak beras Jepun. Biar sejuk sedikit sampai boleh dipegang.', minit: 30, petua: 'Beras Jepun melekit — beras biasa tidak akan melekat jadi kepal.' },
      { tajuk: 'Inti', teks: 'Gaul tuna, mayonis dan kicap.' },
      { tajuk: 'Kepal', teks: 'Basahkan tangan, sapu sedikit garam. Ambil segenggam nasi, buat lekuk di tengah, isi 1 sudu inti, tutup dengan sedikit nasi.' },
      { tajuk: 'Bentuk segi tiga', teks: 'Kepal dengan tapak tangan berbentuk V, pusing dan tekan perlahan 3 kali sampai jadi segi tiga padat.' },
      { tajuk: 'Balut', teks: 'Balut nori sejurus sebelum makan supaya kekal rangup. Tabur bijan jika suka.' }
    ],
    versiAnak: 'Buat bebola kecil untuk anak 2 tahun. Nori boleh dipotong jalur kecil.',
    amaran: ['Tuna dalam tin: hadkan 1–2 kali seminggu untuk anak kecil (merkuri).']
  },
  {
    id: 'sup-miso',
    nama: 'Sup Miso',
    ringkasan: 'Sup dashi ringan dengan miso, tauhu lembut, rumpai laut wakame dan daun bawang. Pembuka selera yang menyegarkan.',
    kategori: 'jepun',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sup', 'tauhu', 'cepat'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'stok dashi', semakHalal: true, nota: 'atau 1.5 sudu teh serbuk dashi + air' },
          { qty: 3, unit: 'sudu besar', nama: 'pes miso', semakHalal: true },
          { qty: 1, unit: 'kotak', nama: 'tauhu sutera (silken)', nota: 'potong dadu' },
          { qty: 1, unit: 'sudu besar', nama: 'wakame kering', nota: 'rendam 5 minit' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan dashi', teks: 'Panaskan dashi sampai hampir mendidih.' },
      { tajuk: 'Tauhu & wakame', teks: 'Masukkan tauhu dan wakame yang ditoskan. Panaskan 1 minit.' },
      { tajuk: 'Larutkan miso', teks: 'Tutup api. Larutkan miso dalam senduk dengan sedikit dashi panas, kemudian kacau ke dalam periuk.', petua: 'Jangan didihkan miso — rasa dan khasiatnya hilang.' },
      { tajuk: 'Hidang', teks: 'Tabur daun bawang dan hidang segera.' }
    ],
    versiAnak: 'Sesuai untuk anak 1 tahun+ dengan miso dikurangkan (miso masin).',
    petua: ['Sesetengah miso mengandungi alkohol sebagai pengawet (tertulis "alcohol" atau "酒精") — pilih yang berlogo halal.']
  },
  {
    id: 'ebi-tempura',
    nama: 'Ebi Tempura',
    ringkasan: 'Udang besar disalut adunan sejuk yang sangat ringan dan rangup, dicicah kuah tentsuyu dengan lobak putih parut.',
    kategori: 'jepun',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 3,
    tag: ['udang', 'goreng', 'budak suka'],
    bahan: [
      {
        tajuk: 'Udang',
        bahan: [
          { qty: 12, unit: 'ekor', nama: 'udang besar', nota: 'buang kulit, tinggal ekor, buang urat' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum', nota: 'salut awal' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Adunan tempura',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'kuning telur' },
          { qty: 1, unit: 'cawan', nama: 'air ais' },
          { qty: 1, unit: 'cawan', nama: 'tepung gandum (atau tepung kek)', nota: 'sejukkan dalam peti' }
        ]
      },
      {
        tajuk: 'Kuah tentsuyu',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'stok dashi', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'lobak putih parut' },
          { qty: 1, unit: 'sudu teh', nama: 'halia parut' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Luruskan udang', teks: 'Buat 3–4 torehan cetek di bahagian perut udang, tekan perlahan sampai berbunyi "krek" supaya udang lurus ketika digoreng. Keringkan.', petua: 'Udang lurus = tempura cantik seperti di restoran.' },
      { tajuk: 'Kuah', teks: 'Masak dashi, kicap dan gula sampai gula larut. Hidang dengan lobak putih dan halia parut.' },
      { tajuk: 'Panaskan minyak', teks: 'Panaskan minyak ke 175°C.' },
      { tajuk: 'Adunan', teks: 'Pukul kuning telur dengan air ais. Masukkan tepung sekaligus dan gaul 4–5 kali dengan penyepit sahaja — biar berketul.', petua: 'Jangan gaul sampai licin — gluten terbentuk dan tempura jadi tebal keras.' },
      { tajuk: 'Goreng', teks: 'Salut udang dengan tepung kering, celup adunan dan goreng beberapa ekor sahaja setiap kali. Titiskan sedikit adunan di sekeliling udang untuk "bunga" rangup.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Toskan atas rak dawai. Hidang segera dengan kuah tentsuyu atau atas nasi (tendon).' }
    ],
    versiAnak: 'Potong udang kecil selepas digoreng. Cicah sos tomato jika anak tidak suka kuah.',
    amaran: ['Mengandungi udang dan telur.']
  },
  {
    id: 'yakisoba-ayam',
    nama: 'Yakisoba Ayam',
    ringkasan: 'Mi goreng Jepun dengan ayam dan kobis dalam sos yakisoba manis-masam, ditabur serbuk nori dan halia jeruk.',
    kategori: 'jepun',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['mi', 'ayam', 'cepat'],
    bahan: [
      {
        tajuk: 'Sos yakisoba',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'sos Worcestershire', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 2, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Goreng',
        bahan: [
          { qty: 450, unit: 'g', nama: 'mi yakisoba atau mee kuning', semakHalal: true },
          { qty: 250, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 3, unit: 'cawan', nama: 'kobis', nota: 'potong kepingan' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris halus' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk nori (aonori)', nota: 'pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'halia jeruk merah', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sos', teks: 'Gaul semua bahan sos.' },
      { tajuk: 'Leraikan mi', teks: 'Celur atau bilas mi dengan air panas, leraikan dan toskan.' },
      { tajuk: 'Ayam', teks: 'Panaskan minyak, tumis bawang putih dan ayam sampai masak.', minit: 4 },
      { tajuk: 'Sayur', teks: 'Masukkan bawang besar, lobak dan kobis. Goreng api besar sampai kobis layu tetapi masih rangup.', minit: 3 },
      { tajuk: 'Mi & sos', teks: 'Masukkan mi dan sos. Gaul guna penyepit sampai mi bersalut rata dan sedikit garing di tepi.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Tabur serbuk nori dan letak halia jeruk di tepi.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Potong mi pendek dengan gunting dapur untuk anak 2 tahun.'
  },
  {
    id: 'chawanmushi',
    nama: 'Chawanmushi',
    ringkasan: 'Kastard telur kukus Jepun yang sangat licin dan lembut, berisi ayam, udang dan cendawan dalam cawan kecil.',
    kategori: 'jepun',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['telur', 'kukus', 'budak suka', 'berpantang'],
    umur: '1 tahun+',
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 1.5, unit: 'cawan', nama: 'stok dashi atau stok ayam', semakHalal: true, nota: 'suam' },
          { qty: 1, unit: 'sudu teh', nama: 'kicap Jepun', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 100, unit: 'g', nama: 'isi ayam', nota: 'dadu kecil' },
          { qty: 4, unit: 'ekor', nama: 'udang', nota: 'pilihan' },
          { qty: 4, unit: 'biji', nama: 'cendawan shiitake', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Pukul telur perlahan tanpa buih. Masukkan stok suam, kicap dan garam. Tapis dua kali.', petua: 'Nisbah 1 telur : 1/2 cawan stok. Tapis = kastard licin seperti sutera.' },
      { tajuk: 'Isi cawan', teks: 'Bahagikan ayam, udang dan cendawan ke dalam 4 cawan. Tuang adunan perlahan. Pecahkan buih di permukaan dengan tisu.' },
      { tajuk: 'Tutup', teks: 'Tutup setiap cawan dengan kerajang aluminium supaya air wap tidak menitis.' },
      { tajuk: 'Kukus perlahan', teks: 'Kukus api besar 2 minit, kemudian api paling kecil dengan tudung pengukus dibuka sedikit (selit penyepit).', minit: 15, petua: 'Api kecil elak kastard berlubang-lubang seperti span.' },
      { tajuk: 'Uji', teks: 'Cucuk dengan lidi — jika keluar cecair jernih, sudah masak. Tabur daun bawang dan hidang panas.' }
    ],
    versiAnak: 'Sangat sesuai untuk anak 1 tahun+ dan ibu berpantang. Untuk bayi 12 bulan, tinggalkan udang dan kicap, guna stok ayam tanpa garam.',
    amaran: ['Mengandungi telur dan udang — tinggalkan udang jika ada alahan.']
  }
];
