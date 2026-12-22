import type { Resepi } from '../types';

// Fasa 23: Kuih-muih — bakar & bingka, pulut & lepat.
// Hidangan = bilangan potong / bungkus.

const JUS_PANDAN = 'kisar 15 helai daun pandan dengan air, tapis & perah';
const SIMPAN_BAKAR = { peti: 4, beku: 8, panaskan: 'Ketuhar 160°C 5 minit, atau makan sejuk dari peti.', nota: 'Bungkus potongan dengan plastik makanan sebelum dibekukan.' };
const SIMPAN_PULUT = { peti: 2, beku: 4, panaskan: 'Kukus 10 minit sehingga lembut semula.', nota: 'Pulut keras dalam peti sejuk — wajib dikukus semula. Bekukan dalam bungkusan daun.' };

export const KUIH_BAKAR_PULUT: Resepi[] = [
  // ───────────────────────── BAKAR & BINGKA ─────────────────────────
  {
    id: 'kuih-bakar-pandan',
    nama: 'Kuih Bakar Pandan',
    ringkasan: 'Kuih bakar hijau yang lembut seperti kastard, berkerak perang dan bertabur bijan di atas — wangi pandan dan santan.',
    kategori: 'kuih',
    masa: 90,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'bakar',
    tag: ['kuih', 'bakar', 'pandan', 'santan', 'ketuhar'],
    simpan: SIMPAN_BAKAR,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 200, unit: 'g', nama: 'gula pasir' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 200, unit: 'ml', nama: 'jus pandan', nota: JUS_PANDAN },
          { qty: 200, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 40, unit: 'g', nama: 'mentega', nota: 'dicairkan' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'tabur atas' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 180°C. Sapu mentega pada loyang 20 cm dan masukkan loyang ke dalam ketuhar supaya panas.', minit: 10 },
      { tajuk: 'Adunan', teks: 'Pukul telur dan gula sehingga gula larut (tidak perlu kembang). Masukkan santan, jus pandan, tepung dan garam. Kacau licin dan tapis.' },
      { tajuk: 'Masak sekejap', teks: 'Kacau adunan atas api kecil sehingga suam dan mula pekat seperti kastard cair. Masukkan mentega cair.', minit: 5, petua: 'Langkah ini menjadikan kuih lembut sekata dan tidak berair di bawah.' },
      { tajuk: 'Bakar', teks: 'Tuang ke dalam loyang panas dan tabur bijan. Bakar sehingga atas perang dan lidi bersih apabila dicucuk.', minit: 60 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan sepenuhnya sebelum dipotong — kuih set apabila sejuk.', minit: 120 }
    ],
    versiAnak: 'Lembut — si 2 tahun boleh makan. Tinggalkan bijan di sebahagian kuih jika ada alahan.',
    amaran: ['Telur, gandum & bijan — alahan makanan.']
  },
  {
    id: 'bingka-labu',
    nama: 'Bingka Labu',
    ringkasan: 'Bingka oren keemasan dari labu kukus, santan dan telur — manis semula jadi, lembut dan sedikit melekit.',
    kategori: 'kuih',
    masa: 90,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'bakar',
    tag: ['kuih', 'bakar', 'labu', 'santan', 'ketuhar', 'mesra-anak'],
    simpan: SIMPAN_BAKAR,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 500, unit: 'g', nama: 'labu', nota: 'labu manis, kupas & potong' },
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 150, unit: 'g', nama: 'gula pasir' },
          { qty: 300, unit: 'ml', nama: 'santan' },
          { qty: 120, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 40, unit: 'g', nama: 'mentega', nota: 'dicairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus labu', teks: 'Kukus labu sehingga lembut. Lenyek atau kisar sehingga licin dan sejukkan sedikit.', minit: 20 },
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 180°C. Sapu mentega pada loyang 20 cm.' },
      { tajuk: 'Adunan', teks: 'Pukul telur dan gula sehingga larut. Masukkan labu, santan, tepung, garam dan mentega cair. Kacau sehingga licin.' },
      { tajuk: 'Bakar', teks: 'Tuang ke dalam loyang dan bakar sehingga perang di atas dan set di tengah.', minit: 55 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan sepenuhnya sebelum dipotong.', minit: 120 }
    ],
    versiAnak: 'Labu bagus untuk anak-anak. Untuk si 2 tahun, kurangkan gula kepada 100 g — labu sudah manis.'
  },
  {
    id: 'bingka-pisang',
    nama: 'Bingka Pisang',
    ringkasan: 'Bingka pisang masak ranum dengan santan — wangi, lembut dan cara terbaik menghabiskan pisang yang sudah berbintik hitam.',
    kategori: 'kuih',
    masa: 80,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'bakar',
    tag: ['kuih', 'bakar', 'pisang', 'santan', 'ketuhar', 'mesra-anak'],
    simpan: SIMPAN_BAKAR,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'pisang', nota: 'pisang emas atau berangan yang masak ranum' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 100, unit: 'g', nama: 'gula pasir' },
          { qty: 250, unit: 'ml', nama: 'santan' },
          { qty: 150, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 40, unit: 'g', nama: 'mentega', nota: 'dicairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 180°C. Sapu mentega pada loyang 20 cm.' },
      { tajuk: 'Lenyek pisang', teks: 'Lenyek pisang dengan garpu sehingga hancur (sedikit ketulan tidak mengapa).' },
      { tajuk: 'Adunan', teks: 'Pukul telur dan gula. Masukkan pisang, santan, tepung, garam dan mentega cair. Gaul rata.' },
      { tajuk: 'Bakar', teks: 'Tuang ke dalam loyang dan bakar sehingga perang dan lidi bersih.', minit: 50 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan sebelum dipotong.', minit: 60 }
    ],
    versiAnak: 'Lembut dan manis pisang — sesuai untuk si 2 dan 5 tahun. Untuk si 2 tahun kurangkan gula kepada 60 g.'
  },
  {
    id: 'kuih-bakar-jagung',
    nama: 'Kuih Bakar Jagung',
    ringkasan: 'Kuih bakar kuning lemak manis dengan butir jagung di dalam — tekstur seperti kastard, guna jagung krim tin.',
    kategori: 'kuih',
    masa: 80,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'bakar',
    tag: ['kuih', 'bakar', 'jagung', 'santan', 'ketuhar', 'mesra-anak'],
    simpan: SIMPAN_BAKAR,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 1, unit: 'tin', nama: 'jagung krim', nota: '425 g' },
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 120, unit: 'g', nama: 'gula pasir' },
          { qty: 300, unit: 'ml', nama: 'santan' },
          { qty: 120, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 40, unit: 'g', nama: 'mentega', nota: 'dicairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 180°C. Sapu mentega pada loyang 20 cm.' },
      { tajuk: 'Adunan', teks: 'Pukul telur dan gula sehingga larut. Masukkan jagung krim, santan, tepung, garam dan mentega cair. Kacau rata.' },
      { tajuk: 'Bakar', teks: 'Tuang ke dalam loyang dan bakar sehingga perang di atas dan set di tengah.', minit: 55 },
      { tajuk: 'Sejukkan', teks: 'Sejukkan sepenuhnya sebelum dipotong.', minit: 120 }
    ],
    versiAnak: 'Butir jagung dalam jagung krim lembut — sesuai untuk si 2 tahun.'
  },
  {
    id: 'kuih-cara-manis',
    nama: 'Kuih Cara Manis',
    ringkasan: 'Kuih kecil hijau berbentuk bunga yang lembut di tengah dan rangup di tepi, berinti gula melaka cair — dimasak atas dapur dalam acuan.',
    kategori: 'kuih',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 30,
    jenisKuih: 'bakar',
    tag: ['kuih', 'pandan', 'gula melaka', 'ramadan', 'mesra-anak'],
    simpan: { peti: 2, beku: 0, panaskan: 'Ketuhar 160°C 3 minit.', nota: 'Paling sedap hari yang sama.' },
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 150, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 50, unit: 'g', nama: 'gula pasir' },
          { qty: 250, unit: 'ml', nama: 'santan' },
          { qty: 100, unit: 'ml', nama: 'jus pandan', nota: JUS_PANDAN },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak', nota: 'sapu acuan' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [{ qty: 80, unit: 'g', nama: 'gula melaka', nota: 'dicincang halus' }]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Pukul telur dan gula. Masukkan santan, jus pandan, tepung dan garam. Kacau licin dan tapis. Rehatkan 15 minit.', minit: 15 },
      { tajuk: 'Panaskan acuan', teks: 'Panaskan acuan kuih cara (atau kuali takoyaki / acuan muffin mini besi) atas api sederhana kecil. Sapu minyak.', minit: 3, petua: 'Tiada acuan? Kuali takoyaki yang ada di banyak rumah berfungsi sama.' },
      { tajuk: 'Masak', teks: 'Tuang adunan hingga penuh. Apabila tepi mula set, letak secubit gula melaka di tengah. Tutup dan masak sehingga atas set.', minit: 5 },
      { tajuk: 'Keluarkan', teks: 'Cungkil keluar dengan lidi atau garpu. Ulang sehingga habis — kacau adunan setiap kali.' }
    ],
    versiAnak: 'Gula melaka di tengah panas — biar sejuk. Saiz kecil sesuai untuk tangan si 2 tahun.',
    amaran: ['Telur & gandum — alahan makanan.']
  },

  // ───────────────────────── PULUT & LEPAT ─────────────────────────
  {
    id: 'lepat-pisang',
    nama: 'Lepat Pisang',
    ringkasan: 'Pisang lenyek, tepung dan kelapa dibungkus daun pisang lalu dikukus — wangi daun, manis lembut dan sangat mudah.',
    kategori: 'kuih',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    jenisKuih: 'pulut',
    tag: ['kuih', 'kukus', 'pisang', 'daun pisang', 'mesra-anak'],
    simpan: SIMPAN_PULUT,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'pisang', nota: 'pisang awak atau pisang emas yang masak ranum' },
          { qty: 150, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung beras' },
          { qty: 80, unit: 'g', nama: 'gula pasir' },
          { qty: 0.5, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Bungkus',
        bahan: [{ qty: 12, unit: 'keping', nama: 'daun pisang', nota: '20 × 15 cm, layur atas api supaya lembut' }]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Lenyek pisang sehingga hancur. Gaul dengan tepung, gula, kelapa parut dan garam sehingga menjadi adunan pekat.' },
      { tajuk: 'Bungkus', teks: 'Letak 2 sudu besar adunan di atas daun. Lipat dua sisi panjang ke tengah, kemudian lipat kedua-dua hujung ke bawah.', petua: 'Lap daun dengan kain lembap dahulu — bersih dan tidak pecah.' },
      { tajuk: 'Kukus', teks: 'Susun lipatan di bawah dalam pengukus. Kukus api sederhana.', minit: 30 }
    ],
    versiAnak: 'Lembut dan manis pisang — sesuai untuk si 2 tahun. Buka daun dan potong kecil.'
  },
  {
    id: 'pulut-inti',
    nama: 'Pulut Inti',
    ringkasan: 'Pulut santan (separuh biru bunga telang) di bawah, inti kelapa gula melaka yang lemak di atas, dibungkus piramid daun pisang.',
    kategori: 'kuih',
    masa: 240,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'pulut',
    tag: ['kuih', 'pulut', 'gula melaka', 'kelapa', 'daun pisang'],
    simpan: SIMPAN_PULUT,
    bahan: [
      {
        tajuk: 'Pulut',
        bahan: [
          { qty: 500, unit: 'g', nama: 'beras pulut', nota: 'rendam 3 jam' },
          { qty: 250, unit: 'ml', nama: 'santan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 15, unit: 'kuntum', nama: 'bunga telang', nota: 'rendam dalam 3 sudu besar air panas, pilihan' }
        ]
      },
      {
        tajuk: 'Inti kelapa',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 200, unit: 'g', nama: 'gula melaka', nota: 'dicincang' },
          { qty: 50, unit: 'ml', nama: 'air' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung', nota: 'bancuh sedikit air' }
        ]
      },
      {
        tajuk: 'Bungkus',
        bahan: [{ qty: 16, unit: 'keping', nama: 'daun pisang', nota: '20 × 20 cm, layur' }]
      }
    ],
    langkah: [
      { tajuk: 'Warna', teks: 'Toskan pulut. Asingkan satu pertiga dan gaul dengan air bunga telang supaya biru.' },
      { tajuk: 'Kukus pulut', teks: 'Kukus kedua-dua pulut dengan pandan.', minit: 20 },
      { tajuk: 'Santan', teks: 'Gaul santan dan garam ke dalam pulut panas, kukus lagi sehingga santan terserap dan pulut masak.', minit: 15 },
      { tajuk: 'Inti', teks: 'Masak gula melaka, air, pandan dan garam sehingga larut. Masukkan kelapa dan kacau atas api kecil sehingga kering sedikit. Pekatkan dengan bancuhan tepung jagung. Sejukkan.', minit: 15 },
      { tajuk: 'Bungkus', teks: 'Bentuk daun menjadi kon, isi pulut (campur sedikit biru), padatkan dan letak inti di atas. Lipat menjadi piramid dan semat dengan lidi.', petua: 'Bungkus ketat supaya pulut padat dan tidak berderai.' }
    ],
    versiAnak: 'Pulut melekit — potong kecil untuk si 2 tahun dan pastikan dia duduk ketika makan. Kelapa tidak sesuai untuk bayi.',
    amaran: ['Lidi semat — keluarkan sebelum beri kepada anak-anak.']
  },
  {
    id: 'pulut-panggang',
    nama: 'Pulut Panggang Sambal Udang',
    ringkasan: 'Pulut santan berinti sambal kelapa udang kering yang pedas manis, dibalut daun pisang dan dipanggang sehingga daun garing berbau harum.',
    kategori: 'kuih',
    masa: 240,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 16,
    jenisKuih: 'pulut',
    tag: ['kuih', 'pulut', 'kuih berlauk', 'udang kering', 'daun pisang'],
    simpan: SIMPAN_PULUT,
    bahan: [
      {
        tajuk: 'Pulut',
        bahan: [
          { qty: 500, unit: 'g', nama: 'beras pulut', nota: 'rendam 3 jam' },
          { qty: 250, unit: 'ml', nama: 'santan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' }
        ]
      },
      {
        tajuk: 'Inti sambal',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'kelapa parut' },
          { qty: 50, unit: 'g', nama: 'udang kering', nota: 'rendam 10 minit & tumbuk' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'hiris' },
          { qty: 5, unit: 'tangkai', nama: 'cili kering', nota: 'rendam & buang biji' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Bungkus',
        bahan: [{ qty: 16, unit: 'keping', nama: 'daun pisang', nota: '20 × 15 cm, layur' }]
      }
    ],
    langkah: [
      { tajuk: 'Pulut', teks: 'Kukus pulut dengan pandan 20 minit. Gaul santan dan garam, kukus lagi 15 minit sehingga masak.', minit: 35 },
      { tajuk: 'Inti', teks: 'Kisar bawang, serai dan cili kering. Tumis dalam minyak sehingga garing wangi. Masukkan udang kering, kelapa, ketumbar, gula dan garam. Kacau atas api kecil sehingga kering dan perang.', minit: 20 },
      { tajuk: 'Gulung', teks: 'Ratakan 2 sudu besar pulut atas daun, letak sesudu inti di tengah, tutup dengan sedikit pulut. Gulung kemas dan semat kedua-dua hujung dengan lidi.' },
      { tajuk: 'Panggang', teks: 'Panggang atas kuali leper atau pan pemanggang tanpa minyak, terbalikkan sehingga daun garing berbintik perang.', minit: 15, petua: 'Atau bakar dalam ketuhar 200°C 15 minit.' }
    ],
    versiAnak: 'Untuk si 2 dan 5 tahun, buat beberapa batang dengan inti tanpa cili. Keluarkan lidi dan potong kecil.',
    amaran: ['Udang kering — alahan makanan laut.', 'Lidi semat — keluarkan sebelum beri kepada anak-anak.']
  },
  {
    id: 'wajik',
    nama: 'Wajik Pulut Gula Melaka',
    ringkasan: 'Pulut yang dimasak dengan gula melaka dan santan sehingga berkilat pekat — manis legit, kuih kenduri dan raya.',
    kategori: 'kuih',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'pulut',
    tag: ['kuih', 'pulut', 'gula melaka', 'raya', 'kenduri'],
    simpan: { peti: 5, beku: 4, panaskan: 'Kukus 10 minit atau makan suhu bilik.', nota: 'Wajik tahan 2 hari pada suhu bilik kerana banyak gula.' },
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 500, unit: 'g', nama: 'beras pulut', nota: 'rendam 3 jam' },
          { qty: 300, unit: 'g', nama: 'gula melaka', nota: 'dicincang' },
          { qty: 50, unit: 'g', nama: 'gula pasir' },
          { qty: 400, unit: 'ml', nama: 'santan pekat' },
          { qty: 100, unit: 'ml', nama: 'air' },
          { qty: 3, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus pulut', teks: 'Toskan pulut dan kukus sehingga masak.', minit: 30 },
      { tajuk: 'Sirap', teks: 'Dalam kuali besar, masak gula melaka, gula pasir, air dan pandan sehingga larut. Tapis dan masukkan semula ke kuali bersama santan dan garam.', minit: 10 },
      { tajuk: 'Kacau', teks: 'Masukkan pulut masak. Kacau atas api sederhana kecil sehingga cecair terserap, pulut berkilat dan tidak melekat di kuali.', minit: 40, petua: 'Kacau tanpa henti apabila mula pekat — mudah hangus di bawah.' },
      { tajuk: 'Padatkan', teks: 'Masukkan ke dalam loyang beralas daun pisang atau plastik, tekan padat dan rata. Sejukkan sebelum dipotong.', minit: 120 }
    ],
    versiAnak: 'Sangat manis dan melekit — sedikit sahaja, potong kecil untuk si 5 tahun. Tidak sesuai untuk si 2 tahun.'
  },
  {
    id: 'pulut-tai-tai',
    nama: 'Pulut Tai Tai & Kaya',
    ringkasan: 'Pulut santan bertompok biru bunga telang, dipotong dan dimakan bersama kaya — kuih Nyonya yang cantik dan lemak.',
    kategori: 'kuih',
    masa: 240,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'pulut',
    tag: ['kuih', 'pulut', 'nyonya', 'bunga telang', 'kaya'],
    simpan: SIMPAN_PULUT,
    bahan: [
      {
        tajuk: 'Pulut',
        bahan: [
          { qty: 500, unit: 'g', nama: 'beras pulut', nota: 'rendam 4 jam' },
          { qty: 20, unit: 'kuntum', nama: 'bunga telang', nota: 'rendam dalam 4 sudu besar air panas' },
          { qty: 300, unit: 'ml', nama: 'santan pekat' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' }
        ]
      },
      {
        tajuk: 'Kaya cepat',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 120, unit: 'g', nama: 'gula pasir' },
          { qty: 200, unit: 'ml', nama: 'santan pekat' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Warna', teks: 'Toskan pulut. Bahagi dua dan gaul separuh dengan air bunga telang.' },
      { tajuk: 'Kukus', teks: 'Susun pulut putih dan biru bertompok-tompok dalam loyang beralas daun pisang. Letak pandan. Kukus.', minit: 25 },
      { tajuk: 'Santan', teks: 'Gaul santan dan garam, tuang ke atas pulut dan kukus lagi sehingga santan terserap.', minit: 15 },
      { tajuk: 'Tekan', teks: 'Tutup dengan plastik makanan dan tekan sekuat-kuatnya dengan bekas rata. Biar sejuk 2 jam sebelum dipotong.', minit: 120 },
      { tajuk: 'Kaya cepat', teks: 'Pukul telur dan gula, masukkan santan dan pandan. Masak dalam mangkuk tahan panas di atas periuk air mendidih (double boil) sambil dikacau sehingga pekat seperti kastard.', minit: 25, petua: 'Kacau tanpa henti supaya kaya tidak bergentel. Atau guna seri kaya balang (semak logo halal).' }
    ],
    versiAnak: 'Pulut melekit — potong kecil untuk si 2 tahun. Kaya mengandungi telur yang dimasak.',
    amaran: ['Telur — alahan makanan.']
  },
  {
    id: 'tepung-bungkus',
    nama: 'Tepung Bungkus',
    ringkasan: 'Kuih Johor dari doh tepung pulut berinti kelapa gula melaka, diselimuti santan pekat dan dibungkus daun pisang — lembut dan lemak.',
    kategori: 'kuih',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    jenisKuih: 'pulut',
    negeri: 'Johor',
    tag: ['kuih', 'pulut', 'kelapa', 'gula melaka', 'Johor', 'daun pisang'],
    simpan: SIMPAN_PULUT,
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung pulut' },
          { qty: 200, unit: 'ml', nama: 'jus pandan', nota: JUS_PANDAN },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'kelapa parut', nota: 'putih' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'dicincang' },
          { qty: 3, unit: 'sudu besar', nama: 'air' }
        ]
      },
      {
        tajuk: 'Santan pekat',
        bahan: [
          { qty: 300, unit: 'ml', nama: 'santan' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung beras' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Bungkus',
        bahan: [{ qty: 16, unit: 'keping', nama: 'daun pisang', nota: '20 × 20 cm, layur' }]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Masak gula melaka dengan air sehingga larut. Masukkan kelapa, kacau atas api kecil sehingga kering sedikit. Sejukkan dan bulat sebesar guli.', minit: 12 },
      { tajuk: 'Santan pekat', teks: 'Kacau santan, tepung beras dan garam atas api kecil sehingga pekat seperti bubur. Sejukkan.', minit: 6 },
      { tajuk: 'Doh & balut', teks: 'Uli tepung pulut, garam dan jus pandan sehingga licin. Ambil doh sebesar bola pingpong, leperkan, isi inti dan bulatkan.' },
      { tajuk: 'Bungkus', teks: 'Letak sesudu santan pekat atas daun, letak bebola dan tutup dengan sesudu santan lagi. Bungkus segi empat.' },
      { tajuk: 'Kukus', teks: 'Kukus api sederhana.', minit: 20 }
    ],
    versiAnak: 'Lembut tetapi melekit — potong kecil untuk si 2 tahun.'
  },
  {
    id: 'lepat-ubi',
    nama: 'Lepat Ubi Kayu',
    ringkasan: 'Ubi kayu parut, gula melaka dan kelapa dibungkus daun pisang lalu dikukus — kenyal, wangi dan sangat murah.',
    kategori: 'kuih',
    masa: 70,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 14,
    jenisKuih: 'pulut',
    tag: ['kuih', 'ubi', 'gula melaka', 'daun pisang', 'murah'],
    simpan: SIMPAN_PULUT,
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 800, unit: 'g', nama: 'ubi kayu', nota: 'kupas & parut, perah sedikit' },
          { qty: 1, unit: 'cawan', nama: 'kelapa parut' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'dicincang halus' },
          { qty: 50, unit: 'g', nama: 'gula pasir' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Bungkus',
        bahan: [{ qty: 14, unit: 'keping', nama: 'daun pisang', nota: '20 × 15 cm, layur' }]
      }
    ],
    langkah: [
      { tajuk: 'Adunan', teks: 'Gaul ubi parut, kelapa, gula melaka, gula pasir dan garam sehingga rata.' },
      { tajuk: 'Bungkus', teks: 'Letak 2 sudu besar adunan atas daun, bentuk memanjang dan lipat seperti lepat pisang.' },
      { tajuk: 'Kukus', teks: 'Kukus sehingga ubi jernih dan masak sepenuhnya.', minit: 45 }
    ],
    versiAnak: 'Padat dan kenyal — potong kecil untuk si 2 tahun.',
    amaran: ['Ubi kayu mentah tidak boleh dimakan — pastikan dikukus sehingga jernih.']
  }
];
