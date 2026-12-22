import type { Resepi } from '../types';

// Fasa 23: Kuih-muih — kuih berlauk (masin).
// Kulit popia, sardin tin, sos cili & kicap: semak logo halal JAKIM.

export const KUIH_BERLAUK: Resepi[] = [
  {
    id: 'popia-basah',
    nama: 'Popia Basah',
    ringkasan: 'Kulit popia lembut digulung dengan sengkuang dan lobak tumis, taugeh, telur dadar dan sos manis pedas — tanpa digoreng.',
    kategori: 'kuih',
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 12,
    jenisKuih: 'berlauk',
    tag: ['kuih', 'kuih berlauk', 'popia', 'sayur', 'tidak digoreng'],
    simpan: { peti: 1, beku: 0, panaskan: 'Makan sejuk atau suhu bilik.', nota: 'Simpan inti dan kulit berasingan; gulung ketika hendak makan supaya kulit tidak lembik.' },
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'sengkuang', nota: 'sederhana, hiris halus panjang' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris halus' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 100, unit: 'g', nama: 'udang', nota: 'cincang, pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Gulung',
        bahan: [
          { qty: 12, unit: 'keping', nama: 'kulit popia', semakHalal: true, nota: 'kulit popia basah (lembut)' },
          { qty: 200, unit: 'g', nama: 'taugeh', nota: 'celur' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: 'dadar nipis & hiris' },
          { qty: 12, unit: 'helai', nama: 'daun salad' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris halus, pilihan' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis inti', teks: 'Tumis bawang putih dalam minyak sehingga wangi. Masukkan udang (jika guna), sengkuang dan lobak. Perasakan dengan kicap, garam dan lada. Masak sehingga layu dan hampir kering. Toskan dan sejukkan.', minit: 15, petua: 'Toskan air inti supaya kulit popia tidak koyak.' },
      { tajuk: 'Sos', teks: 'Kacau kicap manis, sos cili dan air.' },
      { tajuk: 'Gulung', teks: 'Bentang kulit popia. Sapu sedikit sos, susun daun salad, inti, taugeh, telur dan timun. Lipat bawah, lipat kiri kanan dan gulung ketat.' },
      { tajuk: 'Hidang', teks: 'Potong tiga dan hidang dengan baki sos.' }
    ],
    versiAnak: 'Untuk si 2 dan 5 tahun: tinggalkan sos cili, sapu kicap manis sahaja, dan potong kecil.',
    amaran: ['Udang — alahan makanan laut. Tinggalkan jika perlu.', 'Telur & gandum — alahan makanan.']
  },
  {
    id: 'cucur-badak',
    nama: 'Cucur Badak',
    ringkasan: 'Bola keledek yang lembut di luar, berinti sambal kelapa udang kering yang pedas manis — kuih berlauk kegemaran di gerai kuih pagi.',
    kategori: 'kuih',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 20,
    jenisKuih: 'berlauk',
    tag: ['kuih', 'kuih berlauk', 'goreng', 'keledek', 'udang kering'],
    simpan: { peti: 2, beku: 4, panaskan: 'Air fryer 180°C 5 minit.', nota: 'Bekukan selepas dibentuk (sebelum digoreng); goreng terus dari beku dengan api sederhana kecil.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'keledek', nota: 'keledek kuning, kupas' },
          { qty: 150, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung ubi' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Inti sambal kelapa',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kelapa parut' },
          { qty: 40, unit: 'g', nama: 'udang kering', nota: 'rendam & tumbuk kasar' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 4, unit: 'tangkai', nama: 'cili kering', nota: 'rendam & buang biji' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Kisar bawang dan cili kering. Tumis dalam 2 sudu besar minyak sehingga garing. Masukkan udang kering, kelapa, kunyit, gula dan garam. Kacau atas api kecil sehingga kering. Sejukkan.', minit: 15 },
      { tajuk: 'Doh', teks: 'Kukus keledek sehingga lembut, lenyek dan gaul dengan tepung gandum, tepung ubi dan garam sehingga menjadi doh lembut.', minit: 25 },
      { tajuk: 'Bentuk', teks: 'Ambil doh sebesar telur puyuh besar, leperkan, isi sesudu teh inti dan bentuk bulat dengan puncak tirus di atas seperti tanduk badak.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sehingga perang keemasan. Toskan.', minit: 15 }
    ],
    versiAnak: 'Buat beberapa biji dengan inti tanpa cili untuk si 2 dan 5 tahun (tumis kelapa dengan bawang dan kunyit sahaja).',
    amaran: ['Udang kering — alahan makanan laut.']
  },
  {
    id: 'kuih-cara-berlauk',
    nama: 'Kuih Cara Berlauk',
    ringkasan: 'Kuih kecil kuning berbentuk bunga dengan inti daging cincang berkari di tengah — juadah berbuka yang popular, dibuat dalam acuan atas dapur.',
    kategori: 'kuih',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 30,
    jenisKuih: 'berlauk',
    tag: ['kuih', 'kuih berlauk', 'daging', 'kari', 'ramadan'],
    simpan: { peti: 2, beku: 0, panaskan: 'Ketuhar 160°C 4 minit.', nota: 'Inti boleh dimasak sehari awal dan disimpan dalam peti sejuk.' },
    bahan: [
      {
        tajuk: 'Inti daging',
        bahan: [
          { qty: 200, unit: 'g', nama: 'daging cincang', nota: 'atau ayam cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1.5, unit: 'sudu besar', nama: 'serbuk kari daging', nota: 'bancuh sedikit air', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 150, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 300, unit: 'ml', nama: 'santan', nota: 'cair' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak', nota: 'sapu acuan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Tumis bawang besar dan bawang putih sehingga layu. Masukkan pes kari, tumis sehingga garing. Masukkan daging cincang, garam dan gula. Masak sehingga kering. Masukkan daun bawang. Sejukkan.', minit: 15 },
      { tajuk: 'Adunan', teks: 'Pukul telur, masukkan santan, tepung, kunyit dan garam. Kacau licin dan tapis.' },
      { tajuk: 'Panaskan acuan', teks: 'Panaskan acuan kuih cara (atau kuali takoyaki) atas api sederhana kecil dan sapu minyak.', minit: 3 },
      { tajuk: 'Masak', teks: 'Tuang adunan hingga ¾ penuh. Apabila tepi mula set, letak sesudu teh inti di tengah. Tutup dan masak sehingga set.', minit: 5 },
      { tajuk: 'Keluarkan', teks: 'Cungkil keluar dengan lidi. Kacau adunan sebelum setiap pusingan.' }
    ],
    versiAnak: 'Kurangkan serbuk kari kepada 2 sudu teh untuk si 2 dan 5 tahun. Saiz kecil mudah dipegang.',
    amaran: ['Telur & gandum — alahan makanan.']
  },
  {
    id: 'jemput-bilis',
    nama: 'Jemput-jemput Ikan Bilis',
    ringkasan: 'Cucur tepung bulat yang lembut berisi ikan bilis, bawang dan cili — 20 minit siap, teman teh panas waktu hujan.',
    kategori: 'kuih',
    masa: 25,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 20,
    jenisKuih: 'berlauk',
    tag: ['kuih', 'kuih berlauk', 'goreng', 'cucur', 'cepat', 'murah'],
    simpan: { peti: 1, beku: 0, panaskan: 'Air fryer 180°C 3 minit.', nota: 'Paling sedap dimakan panas.' },
    bahan: [
      {
        tajuk: 'Bancuhan',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 250, unit: 'ml', nama: 'air' },
          { qty: 0.5, unit: 'cawan', nama: 'ikan bilis', nota: 'basuh & toskan' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris, buang biji' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuhan', teks: 'Gaul tepung, serbuk penaik, kunyit, garam dan gula. Masukkan air sedikit demi sedikit sehingga bancuhan pekat (boleh dicedok, tidak meleleh).' },
      { tajuk: 'Isi', teks: 'Masukkan ikan bilis, bawang, daun bawang dan cili. Gaul rata. Rehat 10 minit.', minit: 10 },
      { tajuk: 'Goreng', teks: 'Cedok sesudu bancuhan dan masukkan ke dalam minyak panas sederhana. Goreng sambil diterbalikkan sehingga perang dan masak di tengah.', minit: 12, petua: 'Celup sudu dalam minyak dahulu supaya bancuhan mudah terlepas.' }
    ],
    versiAnak: 'Tinggalkan cili untuk satu bahagian bancuhan. Ikan bilis masin — satu dua biji sudah cukup untuk si 2 tahun.',
    amaran: ['Ikan bilis — alahan ikan.']
  },
  {
    id: 'keropok-lekor',
    nama: 'Keropok Lekor',
    ringkasan: 'Batang ikan dan tepung sagu yang direbus lalu digoreng — kenyal di dalam, rangup di luar, dicicah sos cili. Ikon Terengganu yang boleh dibuat di rumah.',
    kategori: 'kuih',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    jenisKuih: 'berlauk',
    negeri: 'Terengganu',
    tag: ['kuih', 'kuih berlauk', 'ikan', 'goreng', 'Terengganu', 'boleh beku'],
    simpan: { peti: 3, beku: 8, panaskan: 'Goreng terus dari beku (selepas direbus).', nota: 'Bekukan selepas direbus dan disejukkan — terus goreng bila mahu makan.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi ikan', nota: 'ikan kembung, tamban atau tenggiri — tanpa tulang & kulit' },
          { qty: 350, unit: 'g', nama: 'tepung sagu', nota: 'atau tepung ubi' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 150, unit: 'ml', nama: 'air ais' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Cicah',
        bahan: [{ qty: 6, unit: 'sudu besar', nama: 'sos cili', semakHalal: true }]
      }
    ],
    langkah: [
      { tajuk: 'Kisar ikan', teks: 'Kisar isi ikan dengan garam, gula dan air ais sehingga licin dan melekit.', minit: 3, petua: 'Air ais menjadikan keropok kenyal.' },
      { tajuk: 'Uli', teks: 'Masukkan tepung sagu sedikit demi sedikit dan uli sehingga doh lembut tidak melekat.' },
      { tajuk: 'Bentuk', teks: 'Golek doh menjadi batang setebal 2.5 cm dan sepanjang 20 cm.' },
      { tajuk: 'Rebus', teks: 'Rebus dalam air mendidih sehingga timbul dan terapung 2 minit. Angkat, toskan dan biar sejuk.', minit: 15 },
      { tajuk: 'Goreng', teks: 'Potong serong dan goreng dalam minyak panas sehingga rangup kekuningan. Hidang dengan sos cili.', minit: 8 }
    ],
    versiAnak: 'Sumber protein ikan yang anak-anak suka. Kenyal — potong kecil untuk si 2 tahun dan cicah kicap manis, bukan sos cili.',
    amaran: ['Ikan — alahan. Pastikan semua tulang dibuang sebelum dikisar.']
  },
  {
    id: 'karipap-sardin',
    nama: 'Karipap Sardin',
    ringkasan: 'Karipap kulit rangup berinti sardin tin, kentang dan bawang yang pedas sedikit — cepat dibuat kerana intinya tidak perlu banyak masak.',
    kategori: 'kuih',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 24,
    jenisKuih: 'berlauk',
    tag: ['kuih', 'kuih berlauk', 'karipap', 'sardin', 'goreng', 'boleh beku'],
    simpan: { peti: 2, beku: 8, panaskan: 'Goreng terus dari beku dengan api sederhana kecil.', nota: 'Bekukan karipap mentah atas dulang dahulu, kemudian masukkan ke dalam beg.' },
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 1, unit: 'tin', nama: 'sardin', nota: '425 g, dalam sos tomato', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'rebus & potong dadu kecil' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Kulit',
        bahan: [
          { qty: 400, unit: 'g', nama: 'tepung gandum' },
          { qty: 60, unit: 'g', nama: 'mentega', nota: 'sejuk' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 180, unit: 'ml', nama: 'air sejuk' },
          { qty: 4, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Buang tulang tengah sardin. Tumis bawang dan cili sehingga layu. Masukkan sardin bersama sosnya, serbuk cili, gula dan garam. Lenyekkan dan masak sehingga kering. Masukkan kentang. Sejukkan.', minit: 15 },
      { tajuk: 'Doh', teks: 'Ramas tepung, garam dan mentega sejuk sehingga seperti serbuk roti. Masukkan minyak dan air sedikit demi sedikit, uli sehingga doh lembut. Rehat 20 minit bertutup.', minit: 20 },
      { tajuk: 'Canai & isi', teks: 'Canai doh nipis (2 mm), terap bulat dengan mangkuk kecil. Isi sesudu inti, lipat separuh dan rapatkan tepi.' },
      { tajuk: 'Kelim', teks: 'Pintal tepi (kelim karipap), atau tekan tepi dengan garpu — sama sedap.', petua: 'Tepi yang rapat menghalang minyak masuk dan karipap pecah.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sederhana sehingga perang keemasan. Toskan.', minit: 20 }
    ],
    versiAnak: 'Tinggalkan cili dan serbuk cili untuk sebahagian inti. Sardin kaya kalsium — tulang sardin lembut tetapi buang tulang tengah untuk si 2 tahun.',
    amaran: ['Ikan & gandum — alahan makanan.']
  },
  {
    id: 'roti-jala',
    nama: 'Roti Jala',
    ringkasan: 'Kepingan renda kuning lembut yang dilipat segi tiga, dimakan dengan kari ayam — guna botol sos berlubang jika tiada acuan roti jala.',
    kategori: 'kuih',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 20,
    jenisKuih: 'berlauk',
    tag: ['kuih', 'kuih berlauk', 'roti jala', 'kari', 'raya', 'mesra-anak'],
    simpan: { peti: 2, beku: 4, panaskan: 'Kukus 3 minit atau microwave 20 saat bertutup.', nota: 'Susun berlapis plastik sebelum dibekukan.' },
    bahan: [
      {
        tajuk: 'Bancuhan',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 200, unit: 'ml', nama: 'santan' },
          { qty: 250, unit: 'ml', nama: 'air' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak', nota: 'sapu kuali' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuhan', teks: 'Pukul telur, masukkan santan, air, tepung, kunyit dan garam. Pukul licin dan tapis supaya tiada ketulan (ketulan menyumbat lubang).' },
      { tajuk: 'Rehat', teks: 'Rehatkan bancuhan 15 minit. Isi ke dalam acuan roti jala atau botol sos yang ditebuk 3–4 lubang kecil di penutup.', minit: 15 },
      { tajuk: 'Masak', teks: 'Panaskan kuali leper tidak melekat atas api sederhana kecil dan sapu sedikit minyak. Lakar bancuhan berpusing-pusing menjadi jaring. Masak tanpa diterbalikkan sehingga set.', minit: 1, petua: 'Tidak perlu terbalikkan — roti jala sepatutnya pucat dan lembut, bukan perang.' },
      { tajuk: 'Lipat', teks: 'Angkat, lipat dua kemudian lipat lagi menjadi segi tiga atau gulung. Ulang sehingga habis.', minit: 20 }
    ],
    versiAnak: 'Lembut dan tidak pedas — si 2 tahun boleh makan begitu sahaja atau dicicah kuah kari yang tidak pedas.',
    petua: ['Hidang dengan kari ayam — lihat resepi Kari Ayam Mamak.'],
    amaran: ['Telur & gandum — alahan makanan.']
  }
];
