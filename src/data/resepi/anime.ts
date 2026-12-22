import type { Resepi } from '../types';

// Fasa 20: Hidangan yang terkenal dalam anime — dibuat semula versi halal di dapur rumah.
// Tiada babi, mirin, sake atau gelatin. Mirin diganti gula/madu + sedikit cuka beras.
// Kicap Jepun, serbuk dashi & mi ramen: pilih yang berlogo halal.
const TANPA_MIRIN = 'Resepi asal guna mirin/sake (beralkohol). Di sini diganti gula atau madu dengan sedikit cuka beras — rasa manis berkilat tetap sama.';
const MIRIN = { asal: 'Mirin & sake', ganti: 'Gula/madu + sedikit cuka beras, dan stok' };

export const ANIME: Resepi[] = [
  {
    id: 'ramen-ichiraku',
    nama: 'Ramen Kicap Gaya Ichiraku',
    ringkasan: 'Mangkuk ramen kegemaran Naruto: kuah ayam kicap yang jernih dan dalam, chashu daging lembu yang digulung dan direneh, telur perap jem, rebung, nori dan daun bawang.',
    kategori: 'anime',
    anime: 'Naruto',
    masa: 180,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'daging', 'ayam', 'telur', 'hujung minggu', 'tak pedas'],
    tukarHalal: [
      { asal: 'Chashu perut babi', ganti: 'Chashu daging lembu (brisket) digulung' },
      { asal: 'Kuah tulang babi (tonkotsu)', ganti: 'Kuah tulang & rangka ayam' },
      MIRIN
    ],
    bahan: [
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'tulang & rangka ayam' },
          { qty: 10, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah dua' },
          { qty: 5, unit: 'cm', nama: 'halia', nota: 'hiris' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 4, unit: 'batang', nama: 'daun bawang', nota: 'bahagian putih' },
          { qty: 1, unit: 'keping', nama: 'kombu (rumpai laut kering) 10 cm', nota: 'pilihan' },
          { qty: 4, unit: 'biji', nama: 'cendawan shiitake kering' }
        ]
      },
      {
        tajuk: 'Chashu daging & perapan (tare)',
        bahan: [
          { qty: 600, unit: 'g', nama: 'daging lembu brisket', nota: 'sekeping panjang' },
          { qty: 0.5, unit: 'cawan', nama: 'kicap Jepun (shoyu)', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka beras' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { nama: 'tali dapur (untuk ikat)' }
        ]
      },
      {
        tajuk: 'Mangkuk',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'untuk telur perap (ajitama)' },
          { qty: 400, unit: 'g', nama: 'mi ramen kering', nota: 'atau 500 g mi segar', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'rebung masak (menma)', nota: 'hiris' },
          { qty: 4, unit: 'helai', nama: 'nori' },
          { qty: 8, unit: 'keping', nama: 'kek ikan naruto-maki', nota: 'pilihan', semakHalal: true },
          { qty: 4, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kuah', teks: 'Celur tulang ayam 5 minit, buang air dan bilas. Masukkan tulang semula dengan 10 cawan air, bawang, halia, bawang putih dan daun bawang. Reneh perlahan (jangan didih kuat) tanpa tutup. Masukkan kombu dan shiitake 30 minit terakhir.', minit: 150, petua: 'Didih perlahan = kuah jernih. Didih kuat = kuah keruh berminyak.' },
      { tajuk: 'Gulung & ikat daging', teks: 'Gulung brisket ketat dan ikat dengan tali dapur setiap 3 cm.' },
      { tajuk: 'Perangkan & reneh chashu', teks: 'Perangkan gulungan daging dalam periuk kecil. Masukkan kicap, gula, cuka, air, halia dan bawang putih. Tutup dan reneh api kecil sampai lembut, pusing setiap 20 minit.', minit: 120 },
      { tajuk: 'Telur perap', teks: 'Rebus telur 7 minit (kuning jem) atau 10 minit (masak penuh untuk anak). Rendam air ais, kupas, kemudian rendam dalam 0.5 cawan cecair rebusan chashu (sudah sejuk) sekurang-kurangnya 4 jam.', minit: 10, petua: 'Buat sehari awal — telur perap paling sedap selepas semalaman.' },
      { tajuk: 'Tapis & perasakan kuah', teks: 'Tapis kuah. Untuk setiap mangkuk: 2 sudu besar cecair chashu (tare) di dasar mangkuk, kemudian 1.5 cawan kuah panas.', petua: 'Tare di dasar mangkuk — itu cara kedai ramen. Rasa dan tambah ikut selera.' },
      { tajuk: 'Hiris chashu', teks: 'Buka tali, hiris chashu nipis. Bakar sekejap dengan obor dapur atau dalam kuali panas untuk tepi berkaramel.' },
      { tajuk: 'Rebus mi', teks: 'Rebus mi ikut arahan paket, toskan betul-betul dan masukkan ke dalam mangkuk.', minit: 3 },
      { tajuk: 'Susun ala Ichiraku', teks: 'Susun chashu, telur belah dua, rebung, naruto-maki, nori di tepi dan daun bawang. Titis minyak bijan.' }
    ],
    versiAnak: 'Untuk anak-anak, rebus telur 10 minit sampai masak penuh. Potong mi pendek dengan gunting untuk anak 2 tahun.',
    petua: [TANPA_MIRIN, 'Jalan pintas hari bekerja: guna stok ayam siap + tare, dan daging lembu hiris nipis yang digoreng dengan kicap & gula.'],
    simpan: { peti: 4, beku: 12, nota: 'Kuah dan chashu boleh dibekukan berasingan. Mi sentiasa direbus segar.' }
  },
  {
    id: 'katsudon-ayam',
    nama: 'Katsudon Ayam',
    ringkasan: 'Hidangan kemenangan Yuri — katsu rangup direneh sekejap dalam kuah dashi manis dengan bawang, disimpul telur lembut dan diletak atas nasi panas.',
    kategori: 'anime',
    anime: 'Yuri!!! on Ice',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 2,
    tag: ['ayam', 'telur', 'nasi', 'donburi', 'budak suka', 'tak pedas'],
    tukarHalal: [{ asal: 'Tonkatsu (daging babi)', ganti: 'Dada atau peha ayam bersalut panko' }, MIRIN],
    bahan: [
      {
        tajuk: 'Katsu',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'peha ayam tanpa tulang atau dada ayam', nota: 'leperkan 1.5 cm' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul, untuk salut' },
          { qty: 1, unit: 'cawan', nama: 'serbuk roti panko' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Kuah & telur',
        bahan: [
          { qty: 0.75, unit: 'cawan', nama: 'stok dashi', nota: 'atau 1 sudu teh serbuk dashi + air', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1.5, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'cuka beras' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'pukul ringan — jangan sampai sebati' },
          { qty: 2, unit: 'cawan', nama: 'nasi Jepun panas' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Salut ayam', teks: 'Perasakan ayam dengan garam dan lada. Salut tepung, celup telur, tekan dalam panko.' },
      { tajuk: 'Goreng katsu', teks: 'Goreng dalam minyak 170°C sampai keemasan dan masak di dalam. Toskan atas rak dawai, hiris 2 cm.', minit: 7 },
      { tajuk: 'Kuah', teks: 'Dalam kuali kecil (satu hidangan sekali), masukkan separuh dashi, kicap, gula, cuka dan bawang. Reneh sampai bawang lembut.', minit: 4 },
      { tajuk: 'Katsu masuk', teks: 'Letak satu katsu yang dihiris atas bawang dalam kuah.' },
      { tajuk: 'Simpul telur', teks: 'Tuang separuh telur pukul mengelilingi katsu (bukan di atasnya). Tutup dan masak 1 minit sampai telur hampir set.', minit: 1, petua: 'Telur pukul ringan — nampak jalur putih dan kuning — itulah gaya katsudon.' },
      { tajuk: 'Luncur ke nasi', teks: 'Luncurkan semua dari kuali ke atas semangkuk nasi panas. Tabur daun bawang. Ulang untuk hidangan kedua.' }
    ],
    versiAnak: 'Untuk anak-anak, tutup lebih lama sampai telur masak penuh. Potong katsu kecil untuk anak 2 tahun.',
    petua: [TANPA_MIRIN]
  },
  {
    id: 'omurice',
    nama: 'Omurice (Nasi Bungkus Telur)',
    ringkasan: 'Nasi goreng ayam bersos tomato dibalut telur dadar lembut berkilat, kemudian dihias sos tomato — boleh tulis nama atau lukis muka seperti kafe dalam anime.',
    kategori: 'anime',
    anime: 'banyak siri (kafe & masakan rumah)',
    masa: 30,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 2,
    tag: ['telur', 'ayam', 'nasi', 'budak suka', 'tak pedas', 'masak dengan anak'],
    bahan: [
      {
        tajuk: 'Nasi ayam tomato',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'dadu kecil' },
          { qty: 150, unit: 'g', nama: 'peha ayam', nota: 'dadu kecil' },
          { qty: 0.33, unit: 'cawan', nama: 'sayur campur beku (kacang pis, lobak, jagung)' },
          { qty: 2, unit: 'cawan', nama: 'nasi sejuk semalam' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato (ketchup)', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap cair' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Telur (setiap omurice)',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: '2 biji untuk setiap hidangan' },
          { qty: 2, unit: 'sudu besar', nama: 'susu segar' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato', nota: 'untuk hiasan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng nasi', teks: 'Cairkan mentega, tumis bawang dan ayam sampai ayam masak. Masukkan sayur, kemudian nasi. Masukkan sos tomato, kicap, garam dan lada. Goreng sampai nasi merah rata.', minit: 8 },
      { tajuk: 'Bentuk nasi', teks: 'Tekan setiap hidangan nasi ke dalam mangkuk kecil dan telangkupkan atas pinggan — jadi bukit bujur.' },
      { tajuk: 'Telur', teks: 'Pukul 2 biji telur dengan 1 sudu besar susu dan secubit garam. Cairkan sedikit mentega dalam kuali tak melekat 20 cm, api sederhana.' },
      { tajuk: 'Kacau & lipat', teks: 'Tuang telur, kacau laju dengan penyepit 15 saat sampai separuh set tetapi permukaan masih basah. Ratakan, biar 20 saat.', minit: 1, petua: 'Telur yang basah sedikit di atas = selimut lembut berkilat.' },
      { tajuk: 'Selimutkan', teks: 'Luncurkan telur dari kuali terus menutupi bukit nasi. Kemas tepi dengan tuala dapur.' },
      { tajuk: 'Hias', teks: 'Picit sos tomato di atas — tulis nama anak, lukis hati, atau muka kucing.' }
    ],
    versiAnak: 'Untuk anak-anak, masak telur sampai set sepenuhnya (tiada bahagian cair). Biar anak 5 tahun lukis sos tomato sendiri.'
  },
  {
    id: 'karaage-ayam',
    nama: 'Karaage Ayam',
    ringkasan: 'Ayam goreng Jepun — peha ayam diperap kicap, halia dan bawang putih, disalut tepung jagung dan digoreng dua kali sampai sangat rangup dan berjus.',
    kategori: 'anime',
    anime: 'Food Wars!',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'goreng', 'budak suka', 'bekal', 'tak pedas'],
    tukarHalal: [{ asal: 'Sake dalam perapan', ganti: 'Air + sedikit jus limau' }],
    bahan: [
      {
        bahan: [
          { qty: 600, unit: 'g', nama: 'peha ayam tanpa tulang (berkulit)', nota: 'potong 4 cm' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'jus limau nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'halia parut' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung jagung' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum' },
          { nama: 'minyak untuk menggoreng' },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'potong baji' },
          { qty: 2, unit: 'sudu besar', nama: 'mayonis Jepun', nota: 'untuk cicah', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan kicap, air, jus limau, gula, halia, bawang putih dan lada. Perap sekurang-kurangnya 30 minit.', minit: 30 },
      { tajuk: 'Salut', teks: 'Toskan lebihan perapan. Gaul tepung jagung dan tepung gandum, golek ayam sampai bersalut dan biar 5 minit sampai tepung lembap.', petua: 'Bila tepung nampak lembap, salutan akan jadi rangup bergerutu.' },
      { tajuk: 'Goreng pertama', teks: 'Goreng dalam minyak 160°C sampai berwarna kuning pucat. Angkat dan rehat atas rak.', minit: 4 },
      { tajuk: 'Rehat', teks: 'Rehat 4 minit — haba dalam terus memasak ayam.', minit: 4 },
      { tajuk: 'Goreng kedua', teks: 'Panaskan minyak ke 180°C. Goreng semula sampai perang keemasan dan sangat rangup.', minit: 1, petua: 'Goreng dua kali = rangup lama walaupun dibawa sebagai bekal.' },
      { tajuk: 'Hidang', teks: 'Hidang dengan baji lemon dan mayonis, bersama nasi dan kobis hiris.' }
    ],
    versiAnak: 'Terus sesuai — anak-anak biasanya suka. Potong kecil untuk anak 2 tahun.',
    amaran: ['Minyak panas — anak-anak jauh dari dapur semasa menggoreng.'],
    simpan: { peti: 3, beku: 4, panaskan: 'Air fryer 180°C 5 minit — rangup semula.' }
  },
  {
    id: 'hamburg-steak',
    nama: 'Hamburg Steak Jepun',
    ringkasan: 'Stik daging kisar yang lembut berjus — seperti patty burger yang lebih tebal — disiram sos demi-glace perang manis. Hidangan makan malam keluarga Jepun.',
    kategori: 'anime',
    anime: 'banyak siri harian',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['daging', 'budak suka', 'tak pedas', 'masak borong'],
    tukarHalal: [{ asal: 'Campuran daging lembu & babi kisar', ganti: 'Daging lembu kisar (atau separuh ayam kisar)' }, { asal: 'Wain merah dalam sos', ganti: 'Stok + sedikit cuka' }],
    bahan: [
      {
        tajuk: 'Stik',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu kisar' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus, tumis sampai perang, sejukkan' },
          { qty: 0.5, unit: 'cawan', nama: 'serbuk roti panko' },
          { qty: 3, unit: 'sudu besar', nama: 'susu segar' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato (ketchup)', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka epal' },
          { qty: 0.5, unit: 'cawan', nama: 'air atau stok' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam roti', teks: 'Rendam panko dalam susu sampai lembik.' },
      { tajuk: 'Uli', teks: 'Gaul daging, bawang tumis yang sudah sejuk, panko bersusu, telur, pala, garam dan lada. Uli sampai melekit.', petua: 'Tangan sejuk dan bawang sejuk = lemak tak cair, stik lebih berjus.' },
      { tajuk: 'Bentuk & tepuk', teks: 'Bahagi 4, bentuk bujur setebal 2.5 cm. Tepuk bebola dari tangan ke tangan beberapa kali untuk buang angin, kemudian tekan lekuk kecil di tengah.', petua: 'Lekuk di tengah elak stik membengkak jadi bebola.' },
      { tajuk: 'Perangkan', teks: 'Panaskan minyak, perangkan stik api sederhana-tinggi.', minit: 3 },
      { tajuk: 'Kukus dalam kuali', teks: 'Terbalikkan, masukkan 3 sudu besar air, tutup dan masak api kecil sampai jus yang keluar jernih bila dicucuk.', minit: 8 },
      { tajuk: 'Sos', teks: 'Angkat stik. Dalam kuali yang sama masukkan semua bahan sos, reneh sampai pekat dan berkilat.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Siram sos atas stik. Hidang dengan nasi, sayur rebus dan telur mata (pilihan).' }
    ],
    versiAnak: 'Terus sesuai. Potong kecil untuk anak 2 tahun dan pastikan masak penuh (tiada warna merah di tengah).',
    simpan: { peti: 3, beku: 12, panaskan: 'Bekukan stik mentah berselang plastik; masak terus dari beku dengan api kecil bertutup.' }
  },
  {
    id: 'bacon-telur-howl',
    nama: 'Bacon & Telur Howl (Versi Daging Salai)',
    ringkasan: 'Sarapan pertama di istana bergerak: hirisan daging salai lembu yang tebal digoreng garing, kemudian telur dipecahkan terus dalam kuali sama. Dimakan dengan roti.',
    kategori: 'anime',
    anime: 'Howl\u2019s Moving Castle',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['telur', 'daging', 'sarapan', '20 minit', 'budak suka', 'tak pedas'],
    tukarHalal: [{ asal: 'Bacon babi tebal', ganti: 'Daging salai lembu (beef bacon) atau ayam belanda salai halal' }],
    bahan: [
      {
        bahan: [
          { qty: 8, unit: 'keping', nama: 'daging salai lembu (beef bacon)', nota: 'hirisan tebal', semakHalal: true },
          { qty: 6, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega', nota: 'jika daging kurang lemak' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 4, unit: 'keping', nama: 'roti tebal atau roti Perancis', nota: 'bakar' },
          { qty: 1, unit: 'cawan', nama: 'tomato ceri atau salad', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kuali besar', teks: 'Guna kuali leper paling besar (kuali besi jika ada). Panaskan api sederhana.' },
      { tajuk: 'Garingkan daging', teks: 'Susun daging salai dalam kuali, goreng sampai tepi garing, terbalikkan sekali.', minit: 4, petua: 'Daging salai lembu kurang lemak dari bacon babi — tambah sedikit mentega jika kuali kering.' },
      { tajuk: 'Telur dalam kuali sama', teks: 'Susun daging di tepi kuali. Pecahkan telur di ruang tengah, terus atas sisa lemak dan mentega.' },
      { tajuk: 'Masak telur', teks: 'Tutup kuali dan masak api kecil sampai putih set. Untuk anak, masak sampai kuning juga set.', minit: 4 },
      { tajuk: 'Hidang dari kuali', teks: 'Tabur garam dan lada. Hidang terus dari kuali ke tengah meja dengan roti bakar — seperti Calcifer masak untuk semua.' }
    ],
    versiAnak: 'Kuning telur mesti masak penuh untuk anak 2 dan 5 tahun. Potong daging salai kecil — ia liat untuk anak kecil.',
    petua: ['Daging salai lembu & ayam belanda salai halal dijual di bahagian sejuk pasar raya besar — semak logo halal.']
  },
  {
    id: 'ramen-ponyo',
    nama: 'Ramen Ponyo',
    ringkasan: 'Mi segera yang Sosuke buat untuk Ponyo — dengan telur, daun bawang dan hirisan "ham". Versi kita guna ham ayam halal dan sayur. Siap 10 minit, anak-anak terus jatuh cinta.',
    kategori: 'anime',
    anime: 'Ponyo',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['mi', 'telur', '20 minit', 'budak suka', 'tak pedas'],
    tukarHalal: [{ asal: 'Ham babi', ganti: 'Ham ayam / ayam belanda salai halal, atau daging salai lembu' }],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'paket', nama: 'mi segera perisa ayam', semakHalal: true },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 4, unit: 'keping', nama: 'ham ayam halal', semakHalal: true },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'sawi atau pak choy', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Didih', teks: 'Didihkan air dalam periuk. Masukkan separuh serbuk perisa sahaja.', petua: 'Separuh perisa — kurang garam, terutama untuk anak-anak.' },
      { tajuk: 'Mi & telur', teks: 'Masukkan mi dan sawi. Pecahkan telur ke dalam ruang di tepi mi. Tutup.', minit: 3 },
      { tajuk: 'Tutup & tunggu', teks: 'Seperti dalam filem: tutup dan tunggu 3 minit — "jangan intai!"', minit: 3 },
      { tajuk: 'Hias', teks: 'Bahagi ke dalam mangkuk, susun ham dan tabur daun bawang di atas.' }
    ],
    versiAnak: 'Gunakan separuh perisa atau kurang. Masak telur sampai kuning set. Potong mi pendek untuk anak 2 tahun.',
    amaran: ['Mi segera tinggi garam — sekali-sekala sahaja, dan jangan untuk bayi bawah 1 tahun.']
  },
  {
    id: 'okonomiyaki',
    nama: 'Okonomiyaki',
    ringkasan: 'Lempeng kobis Jepun yang tebal dan lembut, dengan udang atau daging, disapu sos okonomiyaki buatan sendiri dan mayonis, ditabur nori dan serpihan bonito.',
    kategori: 'anime',
    anime: 'Ranma \u00bd',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['sayur', 'udang', 'satu kuali', 'tak pedas'],
    tukarHalal: [{ asal: 'Hirisan perut babi di atas', ganti: 'Daging lembu hiris nipis atau udang' }, { asal: 'Sos okonomiyaki kedai (ada yang beralkohol)', ganti: 'Sos buatan sendiri: sos tomato + kicap + madu' }],
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.75, unit: 'cawan', nama: 'stok dashi atau air', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'cawan', nama: 'kobis', nota: 'hiris halus' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 150, unit: 'g', nama: 'udang kupas atau daging lembu hiris nipis' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos & atas',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato (ketchup)', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka' },
          { qty: 3, unit: 'sudu besar', nama: 'mayonis Jepun', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk nori (aonori) atau nori digunting halus' },
          { qty: 2, unit: 'sudu besar', nama: 'serpihan ikan bonito (katsuobushi)', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Pukul tepung, dashi, telur, serbuk penaik dan garam sampai licin. Masukkan kobis dan daun bawang, gaul sampai semua kobis bersalut.', petua: 'Lebih banyak kobis dari adunan — itu yang buat okonomiyaki lembut dan ringan.' },
      { tajuk: 'Tuang', teks: 'Panaskan minyak dalam kuali tak melekat, api sederhana. Tuang separuh adunan, bentuk bulatan tebal 2 cm. Susun udang atau daging di atas.' },
      { tajuk: 'Masak bawah', teks: 'Tutup dan masak sampai bawah keemasan.', minit: 5 },
      { tajuk: 'Terbalikkan', teks: 'Terbalikkan dengan dua sudip (atau luncur ke pinggan dan telangkup semula). Tekan sedikit. Masak tanpa tutup.', minit: 5, petua: 'Jangan tekan terlalu kuat — okonomiyaki patut lembut di dalam.' },
      { tajuk: 'Sos', teks: 'Gaul sos tomato, kicap, madu dan cuka.' },
      { tajuk: 'Hias', teks: 'Sapu sos, picit mayonis berjalur, tabur nori dan bonito (bonito akan "menari" atas lempeng panas).' }
    ],
    versiAnak: 'Asingkan udang untuk anak yang belum dikenalkan makanan laut — guna ayam cincang. Potong kecil.',
    amaran: ['Udang — alahan makanan laut.'],
    petua: ['Serpihan bonito adalah ikan tongkol kering — halal. Pilihan, tetapi itulah yang "menari".']
  },
  {
    id: 'gyoza-ayam',
    nama: 'Gyoza Ayam',
    ringkasan: 'Ladu Jepun berisi ayam kisar, kobis dan kucai — bawahnya digoreng garing, atasnya dikukus lembut. Dicicah kicap cuka minyak cili.',
    kategori: 'anime',
    anime: 'Dorohedoro',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'masak borong', 'masak dengan anak', 'tak pedas'],
    tukarHalal: [{ asal: 'Daging babi kisar', ganti: 'Ayam kisar (peha)' }, MIRIN],
    bahan: [
      {
        tajuk: 'Inti (±30 ladu)',
        bahan: [
          { qty: 300, unit: 'g', nama: 'ayam kisar', nota: 'peha lebih berjus' },
          { qty: 2, unit: 'cawan', nama: 'kobis', nota: 'cincang halus, garam & perah' },
          { qty: 0.5, unit: 'cawan', nama: 'kucai atau daun bawang', nota: 'cincang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu teh', nama: 'halia parut' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Balut & masak',
        bahan: [
          { qty: 30, unit: 'keping', nama: 'kulit gyoza atau kulit wantan bulat' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 0.5, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Cicah',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'cuka beras' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak cili', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kobis', teks: 'Gaul kobis cincang dengan secubit garam, biar 10 minit, kemudian perah sampai kering.', minit: 10, petua: 'Kobis berair = inti lembik dan kulit koyak.' },
      { tajuk: 'Inti', teks: 'Gaul semua bahan inti dan kacau satu arah sampai melekit.' },
      { tajuk: 'Balut', teks: 'Letak 1 sudu teh inti di tengah kulit. Basahkan separuh tepi dengan air. Lipat dua dan buat 4–5 lipatan kecil di sebelah depan, tekan rapat.', petua: 'Lipatan tak cantik? Picit rapat saja — rasa tetap sama.' },
      { tajuk: 'Goreng bawah', teks: 'Panaskan minyak dalam kuali tak melekat bertutup. Susun gyoza rapat, bahagian rata ke bawah. Goreng sampai bawah keemasan.', minit: 2 },
      { tajuk: 'Kukus', teks: 'Tuang air (berhati-hati, memercik), tutup segera dan kukus sampai air hampir habis.', minit: 5 },
      { tajuk: 'Garingkan semula', teks: 'Buka tutup dan masak sampai air kering dan bawah garing semula.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Telangkupkan pinggan atas kuali dan terbalikkan — bahagian garing di atas. Hidang dengan kicap cuka.' }
    ],
    versiAnak: 'Anak 5 tahun boleh tolong melipat — jadikan pertandingan siapa paling cantik. Potong dua untuk anak 2 tahun.',
    petua: [TANPA_MIRIN, 'Bekukan gyoza mentah atas dulang (tak bersentuh), kemudian masuk beg. Masak terus dari beku, tambah 2 minit kukus.'],
    simpan: { peti: 1, beku: 12, panaskan: 'Masak terus dari beku.' }
  },
  {
    id: 'nikujaga',
    nama: 'Nikujaga (Daging & Kentang Jepun)',
    ringkasan: 'Rebusan masakan rumah Jepun — daging lembu nipis, kentang, lobak dan bawang direneh dalam kuah kicap manis. Rasa "masakan mak" dalam banyak anime.',
    kategori: 'anime',
    anime: 'banyak siri (masakan rumah)',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['daging', 'kentang', 'satu periuk', 'tak pedas'],
    tukarHalal: [MIRIN],
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'daging lembu hiris nipis (shabu-shabu)' },
          { qty: 4, unit: 'biji', nama: 'kentang', nota: 'potong besar' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong serong' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong baji' },
          { qty: 1, unit: 'genggam', nama: 'kacang buncis atau snow peas', nota: 'celur' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1.5, unit: 'cawan', nama: 'stok dashi atau air', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka beras' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak dalam periuk. Tumis bawang 1 minit, masukkan daging dan kacau sampai bertukar warna.', minit: 3 },
      { tajuk: 'Sayur akar', teks: 'Masukkan kentang dan lobak, gaul supaya bersalut minyak.' },
      { tajuk: 'Kuah', teks: 'Tuang dashi, gula dan cuka. Didihkan, buang buih.' },
      { tajuk: 'Penutup jatuh', teks: 'Masukkan kicap. Tutup dengan kertas pembakar yang dipotong bulat terus atas permukaan (otoshibuta), dan reneh api sederhana-kecil sampai kentang lembut dan kuah berkurang separuh.', minit: 20, petua: 'Penutup terus atas makanan = kuah sentiasa membasahi sayur walaupun kuah sedikit.' },
      { tajuk: 'Rehat', teks: 'Tutup api dan biar 10 minit — kentang menyerap rasa ketika menyejuk. Masukkan kacang buncis.', minit: 10 },
      { tajuk: 'Hidang', teks: 'Hidang dengan nasi putih dan sup miso.' }
    ],
    versiAnak: 'Lenyek kentang dengan kuah dan carik daging untuk anak 2 tahun — rasa manis kicap anak-anak suka.',
    petua: [TANPA_MIRIN, 'Lagi sedap keesokan hari.'],
    simpan: { peti: 3, beku: 0, nota: 'Kentang jadi berpasir bila dibekukan.' }
  },
  {
    id: 'dorayaki',
    nama: 'Dorayaki',
    ringkasan: 'Kegemaran Doraemon — dua lempeng madu yang lembut gebu diapit pes kacang merah manis. Boleh juga isi coklat atau kastard.',
    kategori: 'anime',
    anime: 'Doraemon',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['manis', 'minum petang', 'budak suka', 'bekal', 'masak dengan anak'],
    tukarHalal: [{ asal: 'Mirin dalam adunan', ganti: 'Madu (lebih sedikit)' }],
    bahan: [
      {
        tajuk: 'Pes kacang merah (anko)',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kacang merah kecil (azuki)', nota: 'rendam semalaman' },
          { qty: 0.75, unit: 'cawan', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Lempeng (16 keping)',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'cawan', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'madu' },
          { qty: 1.25, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 3, unit: 'sudu besar', nama: 'air', nota: 'tambah jika pekat' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus kacang', teks: 'Rebus kacang merah dengan air baru sampai mendidih, buang air (kurangkan rasa pahit). Rebus semula dengan air menutupi kacang sampai sangat lembut dan boleh dipicit.', minit: 60, petua: 'Periuk tekanan: 20 minit.' },
      { tajuk: 'Masak anko', teks: 'Toskan sebahagian air. Masukkan gula dan garam, masak api sederhana sambil lenyek dan kacau sampai pekat seperti pes yang boleh berdiri.', minit: 15 },
      { tajuk: 'Adunan lempeng', teks: 'Pukul telur, gula dan madu sampai kembang dan pucat. Ayak masuk tepung dan serbuk penaik, kaup balik. Masukkan air sedikit demi sedikit sampai adunan menitis perlahan seperti madu.', petua: 'Rehat 15 minit — lempeng lebih licin dan rata warnanya.' },
      { tajuk: 'Panaskan kuali', teks: 'Panaskan kuali tak melekat api KECIL. Sapu minyak dengan tisu, lap sampai hampir kering.', petua: 'Kuali hampir kering = warna perang sekata tanpa bintik, seperti dalam Doraemon.' },
      { tajuk: 'Masak lempeng', teks: 'Tuang 2 sudu besar adunan dari tinggi sedikit supaya bulat sempurna. Bila banyak gelembung di permukaan, terbalikkan dan masak 30 saat.', minit: 2 },
      { tajuk: 'Rehat bertutup', teks: 'Susun lempeng di bawah kain lembap supaya kekal lembut.' },
      { tajuk: 'Apit', teks: 'Sapu anko tebal di tengah satu lempeng (lebih tebal di tengah), tutup dengan satu lagi dan tekan tepi.' }
    ],
    versiAnak: 'Terus sesuai. Ganti anko dengan sapuan coklat atau kastard untuk anak yang tak biasa kacang merah.',
    petua: ['Jalan pintas: pes kacang merah dalam tin/paket (semak halal).'],
    simpan: { peti: 3, beku: 4, panaskan: 'Balut setiap satu dengan plastik. Biar pada suhu bilik 30 minit dari beku.' }
  },
  {
    id: 'hanami-dango',
    nama: 'Hanami Dango (Dango 3 Warna)',
    ringkasan: 'Bebola tepung pulut kenyal dalam tiga warna — merah jambu, putih dan hijau — dicucuk pada lidi. Versi kita: hijau dari pandan, merah jambu dari jus strawberi.',
    kategori: 'anime',
    anime: 'Clannad',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['manis', 'minum petang', 'masak dengan anak', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'tepung pulut' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung beras' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.66, unit: 'cawan', nama: 'air suam', nota: 'lebih kurang' },
          { qty: 1, unit: 'sudu besar', nama: 'jus daun pandan pekat', nota: 'untuk hijau' },
          { qty: 1, unit: 'sudu besar', nama: 'jus strawberi atau buah naga', nota: 'untuk merah jambu' },
          { nama: 'lidi sate pendek' }
        ]
      },
      {
        tajuk: 'Sos mitarashi (pilihan)',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Gaul tepung pulut, tepung beras dan gula. Masukkan air suam sedikit-sedikit dan uli sampai doh lembut seperti cuping telinga.', petua: 'Seperti buat onde-onde — tak melekat di tangan, tak retak.' },
      { tajuk: 'Bahagi & warna', teks: 'Bahagi doh tiga. Satu: uli dengan jus pandan. Satu: uli dengan jus strawberi. Satu: biar putih. Tambah sedikit tepung jika melekat.' },
      { tajuk: 'Bentuk bebola', teks: 'Bentuk bebola sebesar 2.5 cm — 6 dari setiap warna.' },
      { tajuk: 'Rebus', teks: 'Rebus dalam air mendidih. Bila bebola timbul, rebus 2 minit lagi.', minit: 4 },
      { tajuk: 'Air ais', teks: 'Pindahkan ke dalam air ais 1 minit supaya kenyal. Toskan.' },
      { tajuk: 'Cucuk', teks: 'Cucuk mengikut susunan: merah jambu, putih, hijau — dari atas ke bawah.' },
      { tajuk: 'Sos (pilihan)', teks: 'Untuk mitarashi: reneh semua bahan sos sampai pekat berkilat dan siram atas dango putih.', minit: 3 }
    ],
    versiAnak: 'Untuk anak 2 tahun: TIDAK sesuai — pulut kenyal berisiko tinggi tercekik. Anak 5 tahun: potong setiap bebola dua dan makan sambil duduk diawasi.',
    amaran: ['Makanan pulut kenyal (dango, mochi) adalah punca biasa tercekik — tidak untuk anak bawah 4 tahun; potong kecil untuk kanak-kanak lebih besar.', 'Lidi tajam — keluarkan dango dari lidi untuk anak-anak.']
  },
  {
    id: 'melon-pan',
    nama: 'Melon Pan',
    ringkasan: 'Roti manis lembut bertutup kulit biskut rangup bercorak petak seperti tembikai susu. Roti kegemaran Shana — buat sendiri di rumah.',
    kategori: 'anime',
    anime: 'Shakugan no Shana',
    masa: 150,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 8,
    tag: ['roti', 'manis', 'oven', 'minum petang', 'masak dengan anak'],
    bahan: [
      {
        tajuk: 'Roti',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'tepung gandum berprotein tinggi' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'yis segera' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'cawan', nama: 'susu suam' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega lembut' }
        ]
      },
      {
        tajuk: 'Kulit biskut',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'mentega lembut' },
          { qty: 0.33, unit: 'cawan', nama: 'gula' },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul, guna separuh' },
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.5, unit: 'sudu teh', nama: 'esen vanila atau esen tembikai susu' },
          { qty: 3, unit: 'sudu besar', nama: 'gula kasar', nota: 'untuk salut' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Uli roti', teks: 'Gaul tepung, gula, yis dan garam. Masukkan telur dan susu suam, uli 5 minit. Masukkan mentega dan uli lagi sampai licin dan anjal.', minit: 12 },
      { tajuk: 'Naik pertama', teks: 'Tutup dan biar naik dua kali ganda.', minit: 60 },
      { tajuk: 'Kulit biskut', teks: 'Putar mentega dan gula, masukkan separuh telur dan esen. Masukkan tepung dan serbuk penaik, gaul jadi doh. Bahagi 8, sejukkan dalam peti.', petua: 'Doh biskut sejuk lebih senang diratakan.' },
      { tajuk: 'Bentuk roti', teks: 'Tumbuk doh roti, bahagi 8, bulatkan.' },
      { tajuk: 'Tutup biskut', teks: 'Leperkan setiap doh biskut antara dua plastik jadi bulatan 10 cm. Tutup bahagian atas bebola roti (bawah dibiarkan terbuka). Celup atas dalam gula kasar.' },
      { tajuk: 'Corak petak', teks: 'Dengan belakang pisau, toreh garisan bersilang membentuk petak — jangan tembus ke roti.' },
      { tajuk: 'Naik kedua', teks: 'Biar naik 40 minit.', minit: 40 },
      { tajuk: 'Bakar', teks: 'Bakar 180°C sampai kulit keemasan pucat.', minit: 15, petua: 'Jangan terlalu perang — melon pan sepatutnya kuning keemasan.' }
    ],
    versiAnak: 'Anak 5 tahun boleh tolong menoreh corak petak dan celup gula. Sesuai untuk minum petang.',
    simpan: { bilik: '1 hari', peti: 0, beku: 4, nota: 'Paling sedap hari yang sama. Bakar semula 160°C 5 minit supaya kulit rangup semula.' }
  },
  {
    id: 'daging-manga',
    nama: '"Daging Manga" Luffy (Tulang Rusuk Lembu Panggang)',
    ringkasan: 'Daging besar bertulang seperti yang Luffy gigit dalam One Piece — tulang rusuk lembu direneh sampai lembut, kemudian disapu sos madu kicap dan dipanggang berkilat.',
    kategori: 'anime',
    anime: 'One Piece',
    masa: 210,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['daging', 'oven', 'budak suka', 'hujung minggu', 'aidiladha', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Reneh',
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'tulang rusuk lembu (short ribs)', nota: 'potongan panjang bertulang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah empat' },
          { qty: 5, unit: 'cm', nama: 'halia', nota: 'hiris' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'helai', nama: 'daun bay' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam biji' },
          { qty: 1, unit: 'sudu besar', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sos panggang',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'sos tomato (ketchup)', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'madu' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika salai' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka epal' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Reneh sampai lembut', teks: 'Masukkan tulang rusuk dalam periuk besar, tutup dengan air. Masukkan bawang, halia, bawang putih, daun bay, lada dan garam. Reneh perlahan sampai daging lembut tetapi masih melekat pada tulang.', minit: 150, petua: 'Periuk tekanan: 45 minit. Air rebusan jadi sup tulang yang sedap.' },
      { tajuk: 'Sos', teks: 'Gaul semua bahan sos dalam periuk kecil, reneh 3 minit sampai berkilat.', minit: 3 },
      { tajuk: 'Panggang', teks: 'Panaskan oven 220°C (atau gril). Susun tulang rusuk atas dulang berlapik kerajang, sapu sos tebal.' },
      { tajuk: 'Sapu & panggang berulang', teks: 'Panggang 10 minit, sapu sos lagi, panggang 10 minit lagi sampai berkaramel dan sedikit hangus di tepi.', minit: 20, petua: 'Sapuan berlapis = kilat merah perang seperti dalam anime.' },
      { tajuk: 'Gaya One Piece', teks: 'Balut hujung tulang dengan kertas pembakar supaya boleh dipegang. Hidang di tengah meja dan biar semua gigit macam Luffy!' }
    ],
    versiAnak: 'Untuk anak 2 tahun, carik daging dari tulang. Anak 5 tahun boleh pegang tulang sendiri (pastikan tiada serpihan tulang tajam).',
    petua: ['Sesuai untuk daging korban Aidiladha — minta tukang potong asingkan tulang rusuk panjang.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Oven 180°C bertutup 15 minit, buka dan sapu sos lagi.' }
  }
];
