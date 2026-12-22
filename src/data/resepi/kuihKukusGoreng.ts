import type { Resepi } from '../types';

// Fasa 23: Kuih-muih — kuih kukus & kuih goreng.
// Hidangan = bilangan potong / biji. Tiada gelatin; yis & serbuk penaik — semak logo halal.

const JUS_PANDAN = 'kisar 15 helai daun pandan dengan air, tapis & perah';
const SIMPAN_KUKUS = { peti: 2, beku: 0, panaskan: 'Kukus semula 3–5 minit sehingga lembut.', nota: 'Kuih berkelapa parut cepat basi — asingkan kelapa dan gaul ketika hendak makan.' };
const SIMPAN_GORENG = { peti: 2, beku: 4, panaskan: 'Panaskan dalam ketuhar atau air fryer 180°C, 5 minit, supaya rangup semula.', nota: 'Simpan dalam bekas bertutup selepas sejuk sepenuhnya.' };

export const KUIH_KUKUS_GORENG: Resepi[] = [
  // ───────────────────────── KUKUS ─────────────────────────
  {
    id: 'kuih-talam-pandan',
    nama: 'Kuih Talam Pandan',
    ringkasan: 'Dua lapis — hijau pandan yang manis kenyal di bawah, santan putih yang lemak masin di atas. Kuih kukus paling popular di meja minum petang.',
    kategori: 'kuih',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'pandan', 'santan', 'mesra-anak'],
    simpan: SIMPAN_KUKUS,
    bahan: [
      {
        tajuk: 'Lapisan hijau',
        bahan: [
          { qty: 150, unit: 'g', nama: 'tepung beras' },
          { qty: 40, unit: 'g', nama: 'tepung ubi', nota: 'tepung tapioka' },
          { qty: 180, unit: 'g', nama: 'gula pasir' },
          { qty: 400, unit: 'ml', nama: 'jus pandan', nota: JUS_PANDAN },
          { qty: 200, unit: 'ml', nama: 'air' },
          { nama: 'pewarna hijau', nota: 'setitik, pilihan' }
        ]
      },
      {
        tajuk: 'Lapisan santan',
        bahan: [
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 60, unit: 'g', nama: 'tepung beras' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia pengukus', teks: 'Panaskan pengukus. Sapu minyak pada loyang 20 cm dan panaskan loyang dalam pengukus 5 minit.', minit: 5 },
      { tajuk: 'Adunan hijau', teks: 'Satukan semua bahan lapisan hijau dan kacau sehingga gula larut. Tapis. Kacau atas api kecil sehingga adunan suam dan mula pekat sedikit.', minit: 5, petua: 'Masak sekejap begini menjadikan lapisan licin dan tidak bermendap.' },
      { tajuk: 'Kukus lapisan hijau', teks: 'Tuang ke dalam loyang panas. Kukus api sederhana sehingga set dan tidak melekat apabila disentuh.', minit: 25 },
      { tajuk: 'Adunan santan', teks: 'Kacau semua bahan lapisan santan sehingga licin. Masak atas api kecil sambil dikacau sehingga suam dan sedikit pekat.', minit: 4 },
      { tajuk: 'Kukus lapisan atas', teks: 'Tuang perlahan-lahan atas lapisan hijau. Balut tudung pengukus dengan kain. Kukus api kecil sehingga lapisan putih set.', minit: 20, petua: 'Api kecil supaya permukaan santan licin, tidak berlubang.' },
      { tajuk: 'Sejukkan & potong', teks: 'Sejukkan sekurang-kurangnya 3 jam. Potong dengan pisau plastik atau pisau yang disapu minyak.', minit: 180 }
    ],
    versiAnak: 'Lembut dan tidak pedas — sesuai untuk si 2 dan 5 tahun. Potong kecil; kuih kenyal mudah tersekat jika disuap besar.',
    petua: ['Air kapur ½ sudu teh dalam lapisan hijau menjadikan kuih lebih kenyal (pilihan).']
  },
  {
    id: 'kuih-lompang',
    nama: 'Kuih Lompang',
    ringkasan: 'Kuih kenyal berwarna-warni berlubang di tengah, dikukus dalam cawan kecil dan dimakan bersama kelapa parut bergaram.',
    kategori: 'kuih',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'kelapa', 'mesra-anak', 'murah'],
    simpan: SIMPAN_KUKUS,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 100, unit: 'g', nama: 'tepung beras' },
          { qty: 50, unit: 'g', nama: 'tepung ubi' },
          { qty: 150, unit: 'g', nama: 'gula pasir' },
          { qty: 450, unit: 'ml', nama: 'air' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { nama: 'pewarna merah & hijau', nota: 'setitik setiap warna' }
        ]
      },
      {
        tajuk: 'Kelapa',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan cawan', teks: 'Susun cawan kecil (cawan teh kecil, acuan muffin kecil silikon atau acuan lompang) dalam pengukus dan panaskan 5 minit.', minit: 5, petua: 'Cawan yang panas membuatkan lubang di tengah terbentuk.' },
      { tajuk: 'Adunan', teks: 'Larutkan gula dalam air. Masukkan tepung beras, tepung ubi dan garam. Kacau licin dan tapis. Bahagi dua dan warnakan.' },
      { tajuk: 'Kukus', teks: 'Isi cawan panas hingga penuh. Kukus api besar.', minit: 12, petua: 'Jangan buka tudung awal — api besar yang membuat kuih "lompang" di tengah.' },
      { tajuk: 'Kelapa', teks: 'Kukus kelapa parut dengan garam 5 minit supaya tahan lebih lama.', minit: 5 },
      { tajuk: 'Keluarkan', teks: 'Sejukkan 15 minit. Cungkil dengan lidi atau pisau kecil. Hidang dengan kelapa di atas.', minit: 15 }
    ],
    versiAnak: 'Si 2 dan 5 tahun suka warnanya. Potong dua untuk si 2 tahun.',
    petua: ['Kacau adunan setiap kali mengisi cawan — tepung cepat mendap ke bawah.']
  },
  {
    id: 'apam-gula-hangus',
    nama: 'Apam Gula Hangus',
    ringkasan: 'Apam kukus perang yang gebu dengan rasa karamel gula hangus — mudah, murah dan tidak perlu yis.',
    kategori: 'kuih',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'apam', 'karamel', 'mesra-anak'],
    simpan: { peti: 3, beku: 4, panaskan: 'Kukus 3 minit.', nota: 'Bekukan dalam bekas bertutup; kukus terus dari beku 8 minit.' },
    bahan: [
      {
        tajuk: 'Gula hangus',
        bahan: [
          { qty: 150, unit: 'g', nama: 'gula pasir' },
          { qty: 250, unit: 'ml', nama: 'air panas' }
        ]
      },
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 50, unit: 'g', nama: 'gula pasir' },
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 100, unit: 'ml', nama: 'susu pekat manis' },
          { qty: 60, unit: 'ml', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gula hangus', teks: 'Cairkan gula dalam periuk tanpa kacau sehingga perang tua. Tutup api dan masukkan air panas sedikit demi sedikit (hati-hati, memercik). Kacau larut dan biar sejuk.', minit: 10, petua: 'Jangan sampai hitam — pahit. Perang seperti kicap manis sudah cukup.' },
      { tajuk: 'Pukul telur', teks: 'Pukul telur dan 50 g gula sehingga kembang dan pucat.', minit: 5 },
      { tajuk: 'Satukan', teks: 'Masukkan tepung, soda dan serbuk penaik (diayak), berselang dengan gula hangus, susu pekat dan minyak. Gaul hingga sebati sahaja.' },
      { tajuk: 'Rehat', teks: 'Biar adunan berehat 20 minit sementara pengukus dipanaskan.', minit: 20 },
      { tajuk: 'Kukus', teks: 'Isi cawan kertas dalam acuan apam atau cawan kecil hingga ¾ penuh. Kukus api besar.', minit: 15 }
    ],
    versiAnak: 'Gebu dan lembut — si 2 tahun boleh pegang sendiri. Manis, jadi satu biji sudah cukup.',
    petua: ['Balut tudung pengukus dengan kain supaya air tidak menitis ke atas apam.']
  },
  {
    id: 'kuih-kosui',
    nama: 'Kuih Kosui Gula Melaka',
    ringkasan: 'Kuih kenyal perang gula melaka yang wangi, dipotong dan dimakan bersama kelapa parut — mudah dan hanya beberapa bahan.',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'gula melaka', 'kelapa'],
    simpan: SIMPAN_KUKUS,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 200, unit: 'g', nama: 'gula melaka', nota: 'dicincang' },
          { qty: 50, unit: 'g', nama: 'gula pasir' },
          { qty: 600, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 120, unit: 'g', nama: 'tepung beras' },
          { qty: 60, unit: 'g', nama: 'tepung ubi' },
          { qty: 1, unit: 'sudu teh', nama: 'air kapur', nota: 'pilihan, untuk kenyal' }
        ]
      },
      {
        tajuk: 'Kelapa',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap gula melaka', teks: 'Rebus gula melaka, gula pasir dan pandan dalam 300 ml air sehingga larut. Tapis dan sejukkan sedikit.', minit: 8 },
      { tajuk: 'Adunan', teks: 'Kacau tepung beras dan tepung ubi dengan baki 300 ml air. Masukkan sirap suam dan air kapur. Kacau licin.' },
      { tajuk: 'Kukus', teks: 'Tuang dalam loyang 20 cm yang sudah dipanaskan dalam pengukus. Kukus api sederhana. Kacau adunan setiap 5 minit pada 10 minit pertama supaya tepung tidak mendap.', minit: 35 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan sepenuhnya, kira-kira 3 jam. Potong dan golek dalam kelapa parut yang dikukus dengan garam.', minit: 180 }
    ],
    versiAnak: 'Potong kecil untuk si 2 tahun — kenyal. Kelapa parut tidak sesuai untuk bayi.',
    petua: ['Air kapur ialah kapur makan dilarutkan dalam air — guna bahagian jernih di atas sahaja.']
  },
  {
    id: 'kuih-sagu',
    nama: 'Kuih Sagu Kelapa',
    ringkasan: 'Butir sagu jernih berwarna merah jambu yang kenyal, dipotong empat segi dan digolek dalam kelapa parut — kuih zaman kanak-kanak.',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'sagu', 'kelapa', 'murah'],
    simpan: SIMPAN_KUKUS,
    bahan: [
      {
        tajuk: 'Kuih',
        bahan: [
          { qty: 250, unit: 'g', nama: 'sagu mutiara', nota: 'butir kecil' },
          { qty: 150, unit: 'g', nama: 'gula pasir' },
          { qty: 300, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { nama: 'pewarna merah', nota: 'setitik' }
        ]
      },
      {
        tajuk: 'Kelapa',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Basuh sagu', teks: 'Basuh sagu sekali dan toskan. Jangan rendam lama.' },
      { tajuk: 'Sirap', teks: 'Rebus air, gula, pandan dan garam sehingga gula larut. Biar suam, buang pandan dan masukkan pewarna.', minit: 5 },
      { tajuk: 'Gaul', teks: 'Tuang sirap suam ke atas sagu. Gaul dan biar 15 minit sehingga sagu menyerap sirap.', minit: 15 },
      { tajuk: 'Kukus', teks: 'Ratakan dalam loyang 20 cm yang disapu minyak. Kukus sehingga semua butir sagu jernih.', minit: 30, petua: 'Masih ada titik putih di tengah butir? Kukus 5 minit lagi.' },
      { tajuk: 'Potong', teks: 'Sejukkan sepenuhnya. Potong dan golek dalam kelapa parut yang dikukus dengan garam.', minit: 120 }
    ],
    versiAnak: 'Butir sagu kenyal — potong kecil untuk si 2 tahun dan pastikan dia duduk ketika makan.',
    petua: ['Pisau yang dicelup air memudahkan memotong kuih sagu yang melekit.']
  },
  {
    id: 'kuih-ubi-kukus',
    nama: 'Kuih Ubi Kayu Kukus',
    ringkasan: 'Ubi kayu parut bergula yang dikukus, dipotong dan digolek dalam kelapa — tiga bahan sahaja, rasa kampung.',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'ubi', 'kelapa', 'murah'],
    simpan: SIMPAN_KUKUS,
    bahan: [
      {
        tajuk: 'Kuih',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ubi kayu', nota: 'kupas & parut halus' },
          { qty: 150, unit: 'g', nama: 'gula pasir' },
          { qty: 100, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { nama: 'pewarna hijau atau merah', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Kelapa',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perah ubi', teks: 'Parut ubi kayu dan perah sedikit dalam kain bersih supaya tidak terlalu berair (jangan sampai kering).' },
      { tajuk: 'Gaul', teks: 'Gaul ubi dengan gula, santan, garam dan pewarna sehingga gula hampir larut.' },
      { tajuk: 'Kukus', teks: 'Ratakan dan padatkan dalam loyang 20 cm yang disapu minyak. Kukus sehingga ubi jernih dan masak.', minit: 40 },
      { tajuk: 'Potong', teks: 'Sejukkan. Potong dan golek dalam kelapa parut yang dikukus dengan garam.', minit: 60 }
    ],
    versiAnak: 'Lembut tetapi padat — potong kecil untuk si 2 tahun.',
    amaran: ['Ubi kayu mentah tidak boleh dimakan — pastikan dikukus sehingga jernih sepenuhnya.']
  },
  {
    id: 'apam-nasi',
    nama: 'Apam Nasi',
    ringkasan: 'Apam putih gebu dibuat daripada nasi sejuk yang dikisar — cara bijak menghabiskan baki nasi semalam.',
    kategori: 'kuih',
    masa: 210,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'kukus',
    tag: ['kuih', 'kukus', 'apam', 'nasi lebihan', 'mesra-anak'],
    simpan: { peti: 3, beku: 4, panaskan: 'Kukus 3 minit.', nota: 'Bekukan dalam bekas bertutup; kukus terus dari beku.' },
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'nasi putih', nota: 'nasi sejuk' },
          { qty: 250, unit: 'g', nama: 'tepung beras' },
          { qty: 200, unit: 'g', nama: 'gula pasir' },
          { qty: 1, unit: 'sudu teh', nama: 'yis segera', semakHalal: true },
          { qty: 400, unit: 'ml', nama: 'air' },
          { qty: 100, unit: 'ml', nama: 'santan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik', nota: 'masuk selepas diperam' },
          { nama: 'pewarna', nota: 'pilihan, merah jambu atau hijau' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar nasi, tepung beras, gula, yis, air, santan dan garam sehingga betul-betul licin.', minit: 3 },
      { tajuk: 'Peram', teks: 'Tutup dan biar di tempat suam sehingga adunan berbuih dan naik.', minit: 180, petua: 'Hari panas mungkin 2 jam sudah cukup; hari sejuk sehingga 4 jam.' },
      { tajuk: 'Serbuk penaik', teks: 'Masukkan serbuk penaik dan pewarna, kacau perlahan.' },
      { tajuk: 'Kukus', teks: 'Isi cawan kecil atau acuan apam yang dipanaskan hingga hampir penuh. Kukus api besar.', minit: 15, petua: 'Api besar supaya apam "pecah" cantik di atas.' }
    ],
    versiAnak: 'Lembut dan ringan — sesuai untuk si 2 tahun. Kurangkan gula kepada 150 g jika mahu kurang manis.',
    petua: ['Makan dengan kelapa parut bergaram atau gula melaka cair.']
  },

  // ───────────────────────── GORENG ─────────────────────────
  {
    id: 'kuih-keria',
    nama: 'Kuih Keria Gula Hangus',
    ringkasan: 'Donut keledek yang lembut di dalam, bersalut gula yang mengeras berkilat di luar — kuih wajib di gerai kuih pagi.',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'goreng',
    tag: ['kuih', 'goreng', 'keledek', 'mesra-anak'],
    simpan: { peti: 2, beku: 0, panaskan: 'Makan suhu bilik.', nota: 'Paling sedap hari yang sama; salutan gula lembut dalam peti sejuk.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'keledek', nota: 'keledek kuning, kupas' },
          { qty: 150, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung ubi' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Salutan gula',
        bahan: [
          { qty: 150, unit: 'g', nama: 'gula pasir' },
          { qty: 4, unit: 'sudu besar', nama: 'air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus keledek', teks: 'Potong dan kukus keledek sehingga lembut. Lenyek semasa panas.', minit: 20 },
      { tajuk: 'Doh', teks: 'Gaul keledek suam dengan tepung gandum, tepung ubi dan garam sehingga menjadi doh lembut yang tidak melekat.', petua: 'Keledek berair? Tambah tepung sesudu demi sesudu.' },
      { tajuk: 'Bentuk', teks: 'Ambil doh sebesar bola pingpong, leperkan dan tebuk lubang di tengah dengan jari.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sehingga perang keemasan. Toskan.', minit: 15 },
      { tajuk: 'Salut', teks: 'Masak gula dan air dalam kuali bersih sehingga berbuih pekat. Masukkan keria dan kacau terus atas api kecil sehingga gula memutih dan melekat. Angkat.', minit: 5, petua: 'Kacau tanpa henti — gula akan berpasir dan menyelaputi keria.' }
    ],
    versiAnak: 'Si 5 tahun boleh tolong tebuk lubang di tengah! Satu biji untuk si 2 tahun, dipotong.',
    petua: ['Keledek ungu juga boleh — warna kuih jadi ungu cantik.']
  },
  {
    id: 'kuih-bom',
    nama: 'Kuih Bom Kacang Hijau',
    ringkasan: 'Bola tepung pulut bersalut bijan yang digoreng sehingga kembang rangup, berinti kacang hijau manis — dipanggil "bom" kerana kembungnya.',
    kategori: 'kuih',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'goreng',
    tag: ['kuih', 'goreng', 'bijan', 'kacang hijau', 'pulut'],
    simpan: SIMPAN_GORENG,
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 150, unit: 'g', nama: 'kacang hijau kupas', nota: 'rendam 2 jam' },
          { qty: 80, unit: 'g', nama: 'gula pasir' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung pulut' },
          { qty: 80, unit: 'g', nama: 'gula pasir' },
          { qty: 1, unit: 'biji', nama: 'kentang', nota: 'kukus & lenyek — supaya lembut' },
          { qty: 200, unit: 'ml', nama: 'air panas' },
          { qty: 0.5, unit: 'cawan', nama: 'bijan putih' },
          { qty: 4, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Kukus kacang hijau sehingga lembut (20 minit). Lenyek, masak dalam kuali dengan gula, minyak dan garam sehingga pekat dan boleh dibulatkan. Sejukkan dan bulat sebesar guli.', minit: 35 },
      { tajuk: 'Doh', teks: 'Larutkan gula dalam air panas. Gaul dengan tepung pulut dan kentang lenyek sehingga doh licin dan tidak melekat.' },
      { tajuk: 'Balut', teks: 'Ambil doh sebesar bola pingpong, leperkan, letak inti dan bulatkan. Golek dalam bijan (celup air sedikit dahulu supaya bijan melekat).' },
      { tajuk: 'Goreng perlahan', teks: 'Masukkan ke dalam minyak suam (bukan panas). Naikkan api perlahan-lahan sambil menekan bebola dengan senduk berlubang — bebola akan kembang.', minit: 15, petua: 'Minyak terlalu panas = kulit pecah dan bijan hangus sebelum kuih kembang.' },
      { tajuk: 'Toskan', teks: 'Angkat apabila perang keemasan dan berongga. Toskan atas kertas.' }
    ],
    versiAnak: 'Pulut melekit dan kulit rangup — potong kecil untuk si 2 tahun dan pastikan dia duduk ketika makan.',
    amaran: ['Bijan — alahan makanan. Tinggalkan bijan jika ada alahan.']
  },
  {
    id: 'donut-gula',
    nama: 'Donut Gebu Salut Gula',
    ringkasan: 'Donut yis lembut gebu yang digolek dalam gula halus — macam di pasar malam, dibuat di rumah dengan tangan atau pengadun.',
    kategori: 'kuih',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'goreng',
    tag: ['kuih', 'goreng', 'donut', 'yis', 'mesra-anak', 'boleh beku'],
    simpan: { peti: 2, beku: 4, panaskan: 'Microwave 10 saat atau ketuhar 150°C 3 minit.', nota: 'Bekukan sebelum disalut gula; salut selepas dipanaskan.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung gandum', nota: 'tepung roti lebih gebu' },
          { qty: 60, unit: 'g', nama: 'gula pasir' },
          { qty: 2, unit: 'sudu teh', nama: 'yis segera', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 250, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 50, unit: 'g', nama: 'mentega', nota: 'lembut' },
          { qty: 4, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Salutan',
        bahan: [{ qty: 100, unit: 'g', nama: 'gula halus' }]
      }
    ],
    langkah: [
      { tajuk: 'Uli', teks: 'Gaul tepung, gula, yis dan garam. Masukkan telur dan susu suam, uli 5 minit. Masukkan mentega dan uli lagi 10 minit sehingga doh licin dan anjal.', minit: 15 },
      { tajuk: 'Naik pertama', teks: 'Tutup dan biar sehingga doh naik dua kali ganda.', minit: 60 },
      { tajuk: 'Bentuk', teks: 'Kempiskan doh, canai setebal 1.5 cm. Terap dengan gelas besar, tebuk tengah dengan penutup botol. Susun atas dulang bertabur tepung.' },
      { tajuk: 'Naik kedua', teks: 'Biar naik lagi sehingga kembang.', minit: 30 },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana (170°C) kira-kira 1 minit setiap belah sehingga perang. Toskan.', minit: 15, petua: 'Minyak terlalu panas = luar perang, dalam mentah.' },
      { tajuk: 'Salut', teks: 'Golek dalam gula halus semasa masih suam.' }
    ],
    versiAnak: 'Si 5 tahun boleh menerap doh dan menggolek dalam gula. Kurangkan gula salutan untuk si 2 tahun.',
    petua: ['Topping lain: coklat cair dengan taburan warna, atau gula kayu manis.'],
    amaran: ['Telur, susu & gandum — alahan makanan.']
  },
  {
    id: 'pisang-goreng-rangup',
    nama: 'Pisang Goreng Rangup',
    ringkasan: 'Pisang raja dalam bancuhan tepung beras yang rangup dan tidak berminyak — rahsianya air ais dan tepung beras.',
    kategori: 'kuih',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    jenisKuih: 'goreng',
    tag: ['kuih', 'goreng', 'pisang', 'cepat', 'mesra-anak'],
    simpan: { peti: 1, beku: 0, panaskan: 'Air fryer 180°C 4 minit.', nota: 'Paling rangup dimakan terus.' },
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'pisang raja', nota: 'atau pisang nangka, masak tetapi masih keras' },
          { qty: 100, unit: 'g', nama: 'tepung beras' },
          { qty: 50, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 200, unit: 'ml', nama: 'air ais' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuhan', teks: 'Gaul semua tepung, kunyit, garam dan gula. Masukkan air ais sedikit demi sedikit sehingga bancuhan pekat seperti krim.', petua: 'Air ais menjadikan salutan rangup lebih lama.' },
      { tajuk: 'Pisang', teks: 'Kupas pisang. Belah dua memanjang jika besar, atau tekan leper sedikit.' },
      { tajuk: 'Goreng', teks: 'Celup pisang dalam bancuhan dan goreng dalam minyak panas sehingga perang keemasan dan rangup. Toskan atas rak.', minit: 12, petua: 'Untuk kerak "berbunga", percikkan sedikit bancuhan dengan jari ke atas pisang semasa menggoreng.' }
    ],
    versiAnak: 'Buang salutan rangup untuk si 2 tahun dan beri isi pisang lembut — tunggu sejuk dahulu, isi pisang sangat panas.',
    petua: ['Hidang dengan sambal kicap atau keju parut seperti di gerai.']
  },
  {
    id: 'cek-mek-molek',
    nama: 'Cek Mek Molek',
    ringkasan: 'Kuih Kelantan berbentuk daun dari ubi keledek, digoreng rangup dan berinti gula yang cair di dalam — namanya "gadis cantik".',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'goreng',
    negeri: 'Kelantan',
    tag: ['kuih', 'goreng', 'keledek', 'Kelantan'],
    simpan: SIMPAN_GORENG,
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'keledek', nota: 'keledek oren, kupas' },
          { qty: 120, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung ubi' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 80, unit: 'g', nama: 'gula pasir' },
          { qty: 20, unit: 'g', nama: 'mentega', nota: 'sejuk, dadu kecil' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Kukus keledek sehingga lembut dan lenyek. Gaul dengan tepung gandum, tepung ubi dan garam sehingga menjadi doh lembut.', minit: 25 },
      { tajuk: 'Isi', teks: 'Ambil doh sebesar bola pingpong, leperkan di tapak tangan. Letak ½ sudu teh gula dan sedadu mentega di tengah.' },
      { tajuk: 'Bentuk', teks: 'Katup dan bentuk bujur seperti daun atau ikan, tirus di hujung. Pastikan tiada rekahan supaya gula tidak terkeluar.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sehingga perang keemasan. Toskan.', minit: 15 }
    ],
    versiAnak: 'Inti gula sangat panas selepas digoreng — tunggu 10 minit sebelum beri kepada anak-anak.',
    amaran: ['Inti gula cair boleh melecur — biar sejuk dahulu.']
  },
  {
    id: 'bebola-keledek-bijan',
    nama: 'Bebola Keledek Bijan',
    ringkasan: 'Bola keledek dan tepung pulut yang kenyal di dalam, rangup bersalut bijan di luar — kuih petang yang digemari anak-anak.',
    kategori: 'kuih',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 24,
    jenisKuih: 'goreng',
    tag: ['kuih', 'goreng', 'keledek', 'bijan', 'mesra-anak'],
    simpan: SIMPAN_GORENG,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 400, unit: 'g', nama: 'keledek', nota: 'keledek oren atau ungu, kupas' },
          { qty: 150, unit: 'g', nama: 'tepung pulut' },
          { qty: 60, unit: 'g', nama: 'gula pasir' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'bijan putih' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus', teks: 'Kukus keledek sehingga lembut. Lenyek semasa panas bersama gula dan garam.', minit: 20 },
      { tajuk: 'Doh', teks: 'Masukkan tepung pulut sedikit demi sedikit dan uli sehingga doh lembut dan tidak melekat di tangan.' },
      { tajuk: 'Bulatkan', teks: 'Bulatkan sebesar guli besar. Celup sekejap dalam air dan golek dalam bijan sambil ditekan.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sambil dikacau sehingga perang keemasan.', minit: 10 }
    ],
    versiAnak: 'Kenyal macam onde-onde — potong dua untuk si 2 tahun dan pastikan dia duduk ketika makan.',
    amaran: ['Bijan — alahan makanan.']
  }
];
