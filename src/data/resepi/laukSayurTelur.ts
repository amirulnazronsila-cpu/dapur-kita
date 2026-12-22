import type { Resepi } from '../types';

// Fasa 22A: Lauk Harian Melayu — sayur, telur, tauhu & tempe.
// Belacan, ikan masin, kicap, sos tiram & tempe: semak logo halal JAKIM.

const SIMPAN_SAYUR = { peti: 1, beku: 0, panaskan: 'Panaskan sekejap dalam kuali.', nota: 'Sayur goreng paling sedap dimakan hari yang sama — masak secukupnya.' };
const SIMPAN_SANTAN = { peti: 2, beku: 0, panaskan: 'Panaskan perlahan sambil dikacau sampai mendidih kecil.', nota: 'Kuah santan cepat basi — simpan dalam peti sejuk dalam masa 2 jam selepas masak.' };

export const LAUK_SAYUR_TELUR: Resepi[] = [
  // ───────────────────────── SAYUR ─────────────────────────
  {
    id: 'sayur-lodeh',
    nama: 'Sayur Lodeh',
    ringkasan: 'Kubis, kacang panjang, lobak, terung, tauhu dan tempe dalam kuah santan kuning yang lemak manis — sayur berkuah Johor yang dimakan dengan lontong atau nasi.',
    kategori: 'melayu',
    masa: 40,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 5,
    jenisLauk: 'sayur',
    negeri: 'Johor',
    tag: ['sayur', 'santan', 'lodeh', 'Johor', 'raya'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'buang biji' },
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam 10 minit' }
        ]
      },
      {
        tajuk: 'Sayur & kuah',
        bahan: [
          { qty: 0.25, unit: 'biji', nama: 'kubis', nota: 'potong besar' },
          { qty: 10, unit: 'batang', nama: 'kacang panjang', nota: 'potong 4 cm' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'potong batang' },
          { qty: 1, unit: 'biji', nama: 'terung', nota: 'potong batang' },
          { qty: 1, unit: 'biji', nama: 'sengkuang', nota: 'kecil, potong batang, pilihan' },
          { qty: 2, unit: 'keping', nama: 'tauhu', nota: 'tauhu keras, potong & goreng sekejap' },
          { qty: 1, unit: 'keping', nama: 'tempe', semakHalal: true, nota: 'potong & goreng sekejap' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'helai', nama: 'daun salam', nota: 'atau daun limau purut' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng tauhu & tempe', teks: 'Goreng tauhu dan tempe dalam sedikit minyak sehingga kekuningan di luar. Ketepikan.', minit: 6, petua: 'Tauhu yang digoreng dahulu tidak hancur dalam kuah.' },
      { tajuk: 'Tumis', teks: 'Kisar bahan kisar. Tumis dalam 3 sudu besar minyak bersama serai dan daun salam sehingga wangi.', minit: 5 },
      { tajuk: 'Sayur keras', teks: 'Masukkan air, lobak dan sengkuang. Reneh 5 minit. Masukkan kacang panjang dan terung, reneh 3 minit.', minit: 8 },
      { tajuk: 'Santan', teks: 'Masukkan santan, kubis, tauhu dan tempe. Kacau perlahan tanpa tutup sehingga mendidih kecil dan kubis layu.', minit: 5 },
      { tajuk: 'Perasa', teks: 'Perasakan dengan garam dan gula. Rasa — lodeh mesti lemak dan sedikit manis.' }
    ],
    versiAnak: 'Lodeh ini tidak pedas jika biji cili dibuang. Sayur lembut dan kuah lemak bagus untuk si 2 tahun — potong kacang panjang pendek-pendek dan tauhu kecil.',
    petua: ['Hidang dengan nasi impit atau lontong, sambal tumis dan serunding untuk pagi raya.'],
    amaran: ['Udang kering — alahan makanan laut. Gantikan dengan ikan bilis jika perlu.']
  },
  {
    id: 'kobis-goreng',
    nama: 'Kobis Goreng Kunyit',
    ringkasan: 'Kobis dihiris dan digoreng bersama bawang, kunyit dan telur sehingga layu manis — sayur paling murah dan paling cepat untuk teman lauk.',
    kategori: 'melayu',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    jenisLauk: 'sayur',
    tag: ['sayur', 'kobis', 'cepat', 'murah', 'tidak pedas'],
    simpan: SIMPAN_SAYUR,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 0.5, unit: 'biji', nama: 'kobis', nota: 'kira-kira 500 g, hiris halus' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris halus, pilihan' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bawang putih dan bawang merah sehingga wangi, masukkan serbuk kunyit dan kacau sekejap.', minit: 2 },
      { tajuk: 'Telur', teks: 'Pecahkan telur ke dalam kuali dan kacau sehingga jadi hancur kecil-kecil.', minit: 1 },
      { tajuk: 'Kobis', teks: 'Masukkan kobis dan lobak. Kacau api besar 4–5 minit sehingga layu tetapi masih sedikit rangup.', minit: 5, petua: 'Jangan tambah air — kobis akan keluarkan airnya sendiri.' },
      { tajuk: 'Perasa', teks: 'Perasakan dengan garam dan lada putih. Kacau rata dan tutup api.' }
    ],
    versiAnak: 'Memang sesuai untuk anak — tiada cili. Untuk si 2 tahun, masak kobis sedikit lebih lama sehingga lembut dan hiris halus.',
    petua: ['Tambah ikan bilis goreng atau udang kering untuk rasa lebih "kampung".']
  },
  {
    id: 'kacang-panjang-goreng-telur',
    nama: 'Kacang Panjang Goreng Telur',
    ringkasan: 'Kacang panjang dipotong kecil dan ditumis dengan bawang, udang kering dan telur hancur — rangup, manis dan cepat. Lauk sayur yang anak mudah makan.',
    kategori: 'melayu',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    jenisLauk: 'sayur',
    tag: ['sayur', 'kacang panjang', 'telur', 'cepat'],
    simpan: SIMPAN_SAYUR,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'kacang panjang', nota: 'kira-kira 300 g, potong 1 cm' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam & cincang, pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Tumis bawang putih, bawang merah dan udang kering dalam minyak sehingga wangi.', minit: 2 },
      { tajuk: 'Kacang panjang', teks: 'Masukkan kacang panjang dan air. Kacau 3–4 minit sehingga hijau terang dan hampir lembut.', minit: 4 },
      { tajuk: 'Telur', teks: 'Tolak kacang ke tepi, pecahkan telur di tengah kuali. Biar 20 saat, kemudian kacau hancur dan gaul dengan kacang.', minit: 2 },
      { tajuk: 'Perasa', teks: 'Masukkan sos tiram dan garam. Kacau rata, tutup api.' }
    ],
    versiAnak: 'Tanpa cili — sesuai untuk semua. Potongan 1 cm memudahkan si 2 tahun menyuap sendiri. Masak sedikit lebih lama untuk tekstur lebih lembut.',
    amaran: ['Udang kering — alahan makanan laut. Tinggalkan jika anak alah.']
  },
  {
    id: 'pucuk-ubi-masak-lemak',
    nama: 'Pucuk Ubi Masak Lemak',
    ringkasan: 'Pucuk ubi kayu yang direbus lembut dimasak dalam kuah santan kuning dengan ikan bilis — sayur kampung yang lemak, sedikit pahit-manis dan sangat menyelerakan.',
    kategori: 'melayu',
    masa: 40,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'sayur',
    tag: ['sayur', 'pucuk ubi', 'masak lemak', 'santan', 'kampung'],
    simpan: SIMPAN_SANTAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 5, unit: 'biji', nama: 'cili padi', nota: 'kisar berasingan, pilihan' },
          { qty: 0.25, unit: 'cawan', nama: 'ikan bilis', nota: 'basuh' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'pucuk ubi', nota: 'kira-kira 300 g, ambil daun & pucuk muda' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus pucuk ubi', teks: 'Ramas pucuk ubi dengan sedikit garam, kemudian rebus dalam air mendidih 10 minit sehingga lembut. Toskan, perah dan potong kasar.', minit: 10, petua: 'WAJIB direbus — daun ubi kayu mentah mengandungi bahan yang boleh menjadi racun sianida. Merebus membuangnya.' },
      { tajuk: 'Rebus rempah', teks: 'Kisar bawang merah, kunyit dan ikan bilis. Masukkan ke periuk bersama air dan asam keping, reneh 5 minit.', minit: 5 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan pucuk ubi. Kacau perlahan tanpa tutup sehingga mendidih kecil.', minit: 5 },
      { tajuk: 'Perasa', teks: 'Masukkan garam dan gula. Asingkan bahagian anak, kemudian masukkan cili padi kisar dan reneh 2 minit.', minit: 2 }
    ],
    versiAnak: 'Tanpa cili padi, kuah lemak ini sedap dengan nasi. Potong daun pucuk ubi halus-halus untuk si 2 tahun — seratnya agak liat.',
    amaran: ['Pucuk ubi kayu mesti direbus sehingga lembut sebelum dimakan — jangan sesekali dimasak mentah.']
  },
  {
    id: 'terung-sambal',
    nama: 'Terung Goreng Sambal',
    ringkasan: 'Terung panjang digoreng lembut kemudian disiram sambal tumis bawang yang manis pedas — kulit ungu berkilat, isi lembut seperti mentega.',
    kategori: 'melayu',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'sayur',
    tag: ['sayur', 'terung', 'sambal', 'goreng'],
    simpan: SIMPAN_SAYUR,
    bahan: [
      {
        tajuk: 'Terung',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'terung panjang', nota: 'belah empat memanjang, potong 8 cm' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal',
        bahan: [
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan ¼ cawan air' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng terung', teks: 'Gaul terung dengan kunyit dan garam. Goreng dalam minyak panas, bahagian isi menghadap ke bawah dahulu, 3–4 minit sehingga lembut dan kulit berkilat. Toskan di atas tisu.', minit: 8, petua: 'Goreng terus selepas dipotong — terung yang dibiar lama akan menjadi hitam.' },
      { tajuk: 'Kisar & tumis', teks: 'Kisar cili kering, bawang merah, bawang putih dan belacan. Tumis dalam 4 sudu besar minyak sehingga pecah minyak.', minit: 12 },
      { tajuk: 'Perasa', teks: 'Masukkan air asam, gula, garam dan bawang besar. Masak 3 minit sehingga pekat.', minit: 3 },
      { tajuk: 'Siram', teks: 'Susun terung di pinggan dan siram sambal di atasnya. Hidang segera.' }
    ],
    versiAnak: 'Asingkan beberapa batang terung goreng sebelum disiram sambal. Kupas kulit dan lenyek isi terung yang lembut untuk si 2 tahun.',
    petua: ['Sambal yang sama sesuai untuk bendi, petai atau telur rebus.']
  },
  {
    id: 'taugeh-goreng-ikan-masin',
    nama: 'Taugeh Goreng Ikan Masin',
    ringkasan: 'Taugeh rangup digoreng api besar dengan ikan masin goreng, bawang putih dan kucai — masin, wangi dan siap dalam 10 minit.',
    kategori: 'melayu',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    jenisLauk: 'sayur',
    tag: ['sayur', 'taugeh', 'ikan masin', 'cepat'],
    simpan: SIMPAN_SAYUR,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 400, unit: 'g', nama: 'taugeh', nota: 'buang ekor jika rajin, basuh & toskan' },
          { qty: 50, unit: 'g', nama: 'ikan masin', semakHalal: true, nota: 'ikan masin kurau / gelama, potong kecil' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'genggam', nama: 'kucai', nota: 'potong 3 cm, atau daun bawang' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'kicap masin', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng ikan masin', teks: 'Rendam ikan masin dalam air 5 minit untuk kurangkan masin, toskan dan lap kering. Goreng dalam minyak sehingga garing. Angkat.', minit: 4 },
      { tajuk: 'Tumis', teks: 'Dalam minyak yang sama, tumis bawang putih sehingga keemasan.', minit: 1 },
      { tajuk: 'Taugeh', teks: 'Masukkan taugeh, kucai dan cili merah. Kacau api paling besar 1–2 minit sahaja.', minit: 2, petua: 'Taugeh terlebih masak jadi lembik dan berair — angkat sebaik ia mula layu.' },
      { tajuk: 'Akhir', teks: 'Masukkan kicap masin dan ikan masin goreng. Gaul cepat dan hidang segera. Tidak perlu garam — ikan masin sudah masin.' }
    ],
    versiAnak: 'Asingkan taugeh untuk anak sebelum ikan masin dimasukkan (terlalu masin untuk anak kecil). Potong taugeh pendek untuk si 2 tahun.',
    amaran: ['Ikan masin sangat tinggi garam — sesekali sahaja, dan sedikit untuk anak.']
  },

  // ───────────────────────── TELUR, TAUHU & TEMPE ─────────────────────────
  {
    id: 'telur-sambal',
    nama: 'Telur Goreng Masak Sambal',
    ringkasan: 'Telur rebus digoreng sehingga kulitnya berkedut garing, kemudian digaul dalam sambal tumis bawang — lauk murah yang tidak pernah gagal.',
    kategori: 'melayu',
    masa: 35,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'telur',
    tag: ['telur', 'sambal', 'murah', 'nasi lemak'],
    simpan: { peti: 3, beku: 0, panaskan: 'Panaskan dalam kuali dengan sedikit air.' },
    bahan: [
      {
        tajuk: 'Telur',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal',
        bahan: [
          { qty: 12, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan ¼ cawan air' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus telur', teks: 'Rebus telur 10 minit dari air mendidih. Rendam air sejuk 5 minit, kupas.', minit: 15 },
      { tajuk: 'Goreng telur', teks: 'Lap telur sehingga kering. Goreng dalam minyak panas, golek-golek, sehingga kulit luar keemasan dan berkedut, 3–4 minit.', minit: 4, petua: 'Telur basah akan memercik kuat — lap betul-betul kering dan guna penutup kuali.' },
      { tajuk: 'Sambal', teks: 'Kisar cili kering, bawang merah, bawang putih dan belacan. Tumis dalam 4 sudu besar minyak sehingga pecah minyak.', minit: 12 },
      { tajuk: 'Perasa', teks: 'Masukkan air asam, gula, garam dan bawang besar, masak 3 minit. Masukkan telur dan gaul sehingga bersalut.', minit: 4 }
    ],
    versiAnak: 'Asingkan 2 biji telur rebus sebelum digoreng atau disalut sambal. Potong kecil untuk si 2 tahun — telur rebus bulat berisiko tercekik jika diberi sebiji.',
    petua: ['Belah telur dua sebelum dihidang supaya kuning telur menyerap sambal.']
  },
  {
    id: 'tauhu-sumbat',
    nama: 'Tauhu Sumbat',
    ringkasan: 'Tauhu goreng garing dibelah dan disumbat timun, taugeh dan lobak, disiram kuah kacang pedas manis — lauk, snek dan juadah berbuka sekaligus.',
    kategori: 'melayu',
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 6,
    jenisLauk: 'telur',
    tag: ['tauhu', 'kuah kacang', 'berbuka', 'sayur'],
    simpan: { peti: 1, beku: 0, panaskan: 'Hidang sejuk — goreng tauhu baru jika mahu rangup.', nota: 'Simpan kuah kacang berasingan (tahan 4 hari dalam peti sejuk).' },
    bahan: [
      {
        tajuk: 'Tauhu & inti',
        bahan: [
          { qty: 6, unit: 'keping', nama: 'tauhu', nota: 'tauhu keras segi empat' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris halus memanjang' },
          { qty: 1, unit: 'genggam', nama: 'taugeh', nota: 'celur 30 saat' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'parut halus' },
          { qty: 1.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Kuah kacang cepat',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kacang tanah goreng', nota: 'kisar kasar' },
          { qty: 5, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan 1 cawan air' },
          { qty: 3, unit: 'sudu besar', nama: 'gula melaka', nota: 'sisir' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng tauhu', teks: 'Lap tauhu kering. Goreng dalam minyak panas sehingga kulit keperangan dan garing, 6–8 minit. Toskan dan biar sejuk sedikit.', minit: 8 },
      { tajuk: 'Kuah kacang', teks: 'Kisar cili kering, bawang merah dan bawang putih. Tumis dalam 3 sudu besar minyak sehingga pecah minyak. Masukkan air asam, kacang, gula melaka, kicap dan garam. Reneh sehingga pekat.', minit: 15 },
      { tajuk: 'Belah', teks: 'Potong tauhu menyerong jadi dua segi tiga. Kelar poket di bahagian potongan tanpa memutuskan kulit.' },
      { tajuk: 'Sumbat', teks: 'Sumbat timun, taugeh dan lobak ke dalam poket tauhu. Susun di pinggan dan siram kuah kacang ketika hendak dimakan.' }
    ],
    versiAnak: 'Anak boleh makan tauhu sumbat dengan kuah kacang tanpa cili (asingkan kacang kisar + gula melaka + air asam sebelum masuk cili). Potong tauhu kecil untuk si 2 tahun.',
    amaran: ['Kacang tanah — alahan biasa. Kacang dalam kuah sudah dikisar; jangan beri kacang bulat kepada budak bawah 5 tahun.']
  },
  {
    id: 'tempe-goreng-berlada',
    nama: 'Tempe Goreng Berlada',
    ringkasan: 'Tempe dihiris nipis dan digoreng rangup, kemudian digaul dengan sambal lada merah, bawang dan sedikit gula — rangup manis pedas, kaya protein dan murah.',
    kategori: 'melayu',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'telur',
    tag: ['tempe', 'berlada', 'protein', 'murah', 'Johor'],
    simpan: { peti: 3, beku: 0, panaskan: 'Hidang suhu bilik — tempe akan lembut sedikit tetapi tetap sedap.' },
    bahan: [
      {
        tajuk: 'Tempe',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'tempe', semakHalal: true, nota: 'kira-kira 400 g, hiris batang nipis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Lada',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'cili merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 2, unit: 'helai', nama: 'daun limau purut', nota: 'hiris halus' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng tempe', teks: 'Gaul tempe dengan garam dan kunyit. Goreng dalam minyak panas sehingga keemasan dan rangup, 5–6 minit. Toskan.', minit: 6 },
      { tajuk: 'Kisar kasar', teks: 'Kisar kasar cili merah, bawang merah dan bawang putih.' },
      { tajuk: 'Masak lada', teks: 'Tumis bahan kisar dalam 3 sudu besar minyak sehingga wangi dan minyak naik. Masukkan bawang besar, daun limau purut, gula, garam dan air asam. Masak sehingga likat berkaramel.', minit: 8, petua: 'Gula yang cukup memberi salutan berkilat yang melekat pada tempe.' },
      { tajuk: 'Gaul', teks: 'Tutup api. Masukkan tempe goreng dan gaul cepat sehingga semua bersalut.' }
    ],
    versiAnak: 'Asingkan tempe goreng kunyit sebelum digaul dengan lada — anak suka rangupnya. Untuk si 2 tahun, tempe goreng yang lembut sedikit lebih mudah dikunyah.',
    petua: ['Tambah ikan bilis goreng atau kacang tanah goreng untuk versi "sambal goreng" yang lebih meriah.']
  }
];
