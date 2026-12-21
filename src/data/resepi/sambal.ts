import type { Resepi } from '../types';

// Fasa 21A: Sambal. Semua dikira ikut sudu besar (sukatan) — satu hidangan = sesudu besar.
// Belacan, tempoyak, kicap dan udang kering: pilih jenama berlogo halal JAKIM.

const BALANG = 'Simpan dalam balang kaca bersih & kering. Ambil dengan sudu kering sahaja supaya tidak cepat berkulat.';
const PEDAS_ANAK = 'Terlalu pedas untuk si 2 & 5 tahun. Asingkan lauk anak sebelum dicampur sambal.';

export const SAMBAL: Resepi[] = [
  {
    id: 'sambal-belacan',
    nama: 'Sambal Belacan',
    ringkasan: 'Sambal tumbuk paling asas di setiap rumah Melayu: cili merah, cili padi dan belacan bakar, diperah limau kasturi. Wajib dengan ulam dan ikan goreng.',
    kategori: 'sambal',
    masa: 15,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 10,
    sukatan: 'sudu besar',
    tag: ['sambal', 'belacan', 'ulam', 'tumbuk', 'tanpa masak'],
    simpan: { peti: 5, beku: 4, nota: BALANG + ' Perah limau hanya bila hendak dihidang supaya tahan lebih lama.' },
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'cili merah', nota: 'buang tangkai, potong kasar' },
          { qty: 10, unit: 'biji', nama: 'cili padi', nota: 'kurangkan jika tak tahan pedas' },
          { qty: 1, unit: 'sudu besar', nama: 'belacan', nota: 'kira-kira 15 g', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'biji', nama: 'limau kasturi', nota: 'perah semasa hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bakar belacan', teks: 'Kepit belacan dengan penyepit dan bakar terus atas api dapur (atau sangai dalam kuali kering) sampai wangi dan rapuh, kira-kira 1 minit setiap sisi.', minit: 3, petua: 'Buka tingkap — baunya kuat! Belacan yang dibakar lebih wangi dan selamat dimakan mentah.' },
      { tajuk: 'Tumbuk', teks: 'Tumbuk cili merah dan cili padi dalam lesung sampai hancur kasar. Masukkan belacan, gula dan garam, tumbuk lagi sampai sebati.', petua: 'Tiada lesung? Kisar sekejap (pulse) dengan pengisar kecil tanpa air — jangan sampai jadi pes licin.' },
      { tajuk: 'Hidang', teks: 'Pindahkan ke piring kecil, perah limau kasturi dan gaul. Rasa — tambah gula atau garam ikut suka.' }
    ],
    versiAnak: PEDAS_ANAK,
    petua: ['Jadi sambal mangga muda, sambal timun atau sambal terung dengan mencampurkan bahan itu ke dalam sambal ini.', 'Buat banyak tanpa limau, bahagi dalam bekas ais batu dan bekukan.']
  },
  {
    id: 'sambal-tempoyak',
    nama: 'Sambal Tempoyak Cili Padi',
    negeri: 'Pahang',
    ringkasan: 'Tempoyak (durian peram) ditumbuk dengan cili padi dan sedikit bawang — sambal masam-pedas-lemak cicahan ulam dan ikan bakar ala Pahang.',
    kategori: 'sambal',
    masa: 10,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 8,
    sukatan: 'sudu besar',
    tag: ['sambal', 'tempoyak', 'durian', 'pahang', 'tanpa masak'],
    simpan: { peti: 3, beku: 0, nota: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'tempoyak', nota: 'yang sudah masam', semakHalal: true },
          { qty: 12, unit: 'biji', nama: 'cili padi' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'ikan bilis', nota: 'goreng garing, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk cili', teks: 'Tumbuk cili padi dan bawang merah sampai lumat.' },
      { tajuk: 'Gaul tempoyak', teks: 'Masukkan tempoyak, gula dan garam. Tumbuk perlahan atau kacau sampai sebati. Rasa — tempoyak sangat masam perlukan sedikit lagi gula.' },
      { tajuk: 'Hidang', teks: 'Tabur ikan bilis goreng di atas jika suka. Hidang dengan ulam, ikan bakar atau nasi panas.' }
    ],
    versiAnak: PEDAS_ANAK,
    petua: ['Versi masak: tumis sambal ini dengan 1 sudu besar minyak 3 minit — rasa lebih lembut dan tahan 5 hari.', 'Tempoyak tidak tahan beku — teksturnya berpisah.']
  },
  {
    id: 'sambal-mangga-muda',
    nama: 'Sambal Mangga Muda',
    ringkasan: 'Mangga muda yang masam dicincang dan digaul dengan sambal belacan, gula dan bawang merah — sambal segar pembuka selera musim panas.',
    kategori: 'sambal',
    masa: 15,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 12,
    sukatan: 'sudu besar',
    tag: ['sambal', 'mangga', 'belacan', 'ulam', 'tanpa masak'],
    simpan: { peti: 2, beku: 0, nota: 'Paling sedap dimakan hari yang sama — mangga akan berair.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'mangga muda', nota: 'kira-kira 250 g, kupas & hiris halus seperti mancis' },
          { qty: 3, unit: 'sudu besar', nama: 'sambal belacan', nota: 'tanpa limau' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 1.5, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan mangga', teks: 'Kupas mangga muda, hiris nipis kemudian potong halus seperti mancis. Rendam dalam air garam 5 minit untuk kurangkan getah, kemudian toskan.', minit: 5 },
      { tajuk: 'Gaul', teks: 'Gaul mangga, bawang merah, sambal belacan, gula dan garam sampai rata. Rasa — mesti masam, manis dan pedas seimbang.' },
      { tajuk: 'Rehat', teks: 'Biar 5 minit supaya mangga menyerap rasa, kemudian hidang dengan ikan goreng atau nasi berlauk.', minit: 5 }
    ],
    versiAnak: 'Asingkan sedikit mangga muda + gula untuk si 5 tahun cuba (tanpa cili). Hiris sangat halus.',
    petua: ['Tiada mangga muda? Guna buah kedondong, belimbing buluh atau timun.']
  },
  {
    id: 'sambal-hijau',
    nama: 'Sambal Hijau (Sambal Ijo)',
    negara: 'id',
    ringkasan: 'Cili hijau, cili padi hijau dan tomato hijau dikisar kasar lalu ditumis sampai garing — sambal hijau ala Padang untuk ayam goreng, ikan dan telur.',
    kategori: 'sambal',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 16,
    sukatan: 'sudu besar',
    tag: ['sambal', 'cili hijau', 'padang', 'tumis', 'balang'],
    simpan: { peti: 10, beku: 8, panaskan: 'Ambil secukupnya dan panaskan dalam kuali kecil 1 minit.', nota: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 10, unit: 'biji', nama: 'cili hijau', nota: 'buang biji jika mahu kurang pedas' },
          { qty: 10, unit: 'biji', nama: 'cili padi hijau' },
          { qty: 2, unit: 'biji', nama: 'tomato hijau', nota: 'atau tomato biasa yang belum masak' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'helai', nama: 'daun limau purut', nota: 'koyak, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur', teks: 'Rebus cili hijau, cili padi, tomato, bawang merah dan bawang putih 3 minit supaya kekal hijau dan mudah dikisar. Toskan.', minit: 3 },
      { tajuk: 'Kisar kasar', teks: 'Kisar sekejap-sekejap (pulse) tanpa air sampai kasar seperti ditumbuk.', petua: 'Jangan kisar licin — sambal ijo yang sedap ada tekstur.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, masukkan kisaran dan daun limau. Tumis api sederhana sambil dikacau sampai air kering dan minyak naik.', minit: 12 },
      { tajuk: 'Perasakan', teks: 'Masukkan garam dan gula, kacau 1 minit. Tutup api dan sejukkan sebelum masuk balang.' }
    ],
    versiAnak: PEDAS_ANAK,
    petua: ['Tuang atas ayam goreng atau telur dadar — jadi "ayam pop sambal ijo".']
  },
  {
    id: 'sambal-kicap',
    nama: 'Sambal Kicap Cili Padi',
    ringkasan: 'Kicap manis dan kicap masin dengan cili padi, bawang putih dan perahan limau — cicahan 5 minit untuk ikan bakar, ayam goreng dan sup.',
    kategori: 'sambal',
    masa: 5,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 8,
    sukatan: 'sudu besar',
    tag: ['sambal', 'kicap', 'cicah', 'tanpa masak', '5 minit'],
    simpan: { peti: 3, beku: 0, nota: 'Tambah limau semasa hidang.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap masin', semakHalal: true },
          { qty: 8, unit: 'biji', nama: 'cili padi', nota: 'hiris' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'cincang halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 3, unit: 'biji', nama: 'limau kasturi', nota: 'perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Campur', teks: 'Campur kicap manis dan kicap masin dalam mangkuk kecil.' },
      { tajuk: 'Gaul', teks: 'Masukkan cili padi, bawang putih dan bawang merah. Perah limau kasturi dan kacau. Rasa — tambah kicap masin jika terlalu manis.' }
    ],
    versiAnak: 'Asingkan kicap manis + perahan limau tanpa cili untuk anak cicah ayam atau ikan.',
    petua: ['Untuk ikan bakar, tambah 1 sudu besar air asam jawa pekat.']
  },
  {
    id: 'sambal-matah',
    nama: 'Sambal Matah',
    negara: 'id',
    ringkasan: 'Sambal mentah Bali: bawang merah, serai, cili padi dan daun limau dihiris halus, disiram minyak panas dan limau — segar, wangi dan tiada kisar-kisar.',
    kategori: 'sambal',
    masa: 15,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 10,
    sukatan: 'sudu besar',
    tag: ['sambal', 'bali', 'serai', 'tanpa kisar', 'ayam bakar'],
    simpan: { peti: 2, beku: 0, nota: 'Paling sedap dimakan hari yang sama.' },
    bahan: [
      {
        bahan: [
          { qty: 10, unit: 'ulas', nama: 'bawang merah', nota: 'hiris sangat nipis' },
          { qty: 3, unit: 'batang', nama: 'serai', nota: 'bahagian putih sahaja, hiris halus' },
          { qty: 8, unit: 'biji', nama: 'cili padi', nota: 'hiris' },
          { qty: 4, unit: 'helai', nama: 'daun limau purut', nota: 'buang urat, hiris halus seperti rambut' },
          { qty: 0.5, unit: 'sudu teh', nama: 'belacan', nota: 'bakar, hancurkan — pilihan', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak kelapa', nota: 'atau minyak masak' },
          { qty: 3, unit: 'biji', nama: 'limau kasturi', nota: 'perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Hiris', teks: 'Masukkan bawang merah, serai, cili padi dan daun limau ke dalam mangkuk tahan panas.' },
      { tajuk: 'Ramas', teks: 'Tabur garam, gula dan belacan. Ramas perlahan dengan tangan (pakai sarung tangan) supaya bawang dan serai keluar aroma.' },
      { tajuk: 'Siram minyak panas', teks: 'Panaskan minyak sampai hampir berasap, kemudian siram terus ke atas bahan — akan berdesir. Kacau.', petua: 'Hati-hati, minyak sangat panas. Jauhkan anak dari dapur.' },
      { tajuk: 'Limau', teks: 'Perah limau kasturi, gaul dan hidang dengan ayam bakar, ikan goreng atau telur mata.' }
    ],
    versiAnak: PEDAS_ANAK,
    petua: ['Tabur atas ayam goreng — jadi "ayam geprek matah".']
  },
  {
    id: 'sambal-garing',
    nama: 'Sambal Garing Udang Kering',
    ringkasan: 'Udang kering dan cili kering ditumis perlahan sampai garing dan rangup — sambal kering tahan lama untuk nasi lemak, roti dan bekal.',
    kategori: 'sambal',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 20,
    sukatan: 'sudu besar',
    tag: ['sambal', 'udang kering', 'garing', 'balang', 'tahan lama'],
    simpan: { peti: 30, beku: 12, nota: BALANG + ' Pada suhu bilik tahan 1 minggu jika benar-benar garing.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'udang kering', nota: 'kira-kira 100 g, rendam 10 minit & toskan', semakHalal: true },
          { qty: 20, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas, buang biji' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'pilihan' },
          { qty: 0.75, unit: 'cawan', nama: 'minyak masak' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'air asam jawa pekat' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar udang', teks: 'Kisar udang kering sekejap sampai hancur seperti serbuk kasar (macam serunding). Ketepikan.' },
      { tajuk: 'Kisar cili', teks: 'Kisar cili kering, bawang merah, bawang putih dan serai dengan air sesedikit mungkin.' },
      { tajuk: 'Tumis cili', teks: 'Panaskan minyak, tumis kisaran cili api sederhana sampai garau dan minyak naik.', minit: 15 },
      { tajuk: 'Masukkan udang', teks: 'Masukkan udang kering, air asam, gula dan garam. Kacau berterusan dengan api perlahan sampai kering, gelap sedikit dan garing.', minit: 20, petua: 'Jangan tinggal — bahagian bawah cepat hangus. Sambal akan jadi lebih rangup bila sejuk.' },
      { tajuk: 'Sejukkan', teks: 'Ratakan atas dulang sampai benar-benar sejuk sebelum masuk balang.' }
    ],
    versiAnak: 'Tumis sebahagian udang kering dengan bawang dan gula sahaja (tanpa cili) — jadi serunding udang untuk nasi anak. Perhatikan alahan udang.',
    amaran: ['Mengandungi udang — alahan makanan laut biasa.'],
    petua: ['Sapu atas roti bermentega atau isi dalam roti jala gulung.']
  },
  {
    id: 'sambal-bilis-garing',
    nama: 'Sambal Bilis Garing Berapi',
    ringkasan: 'Ikan bilis digoreng rangup kemudian digaul dengan sambal cili kering yang garing — sambal "berapi" yang viral, sesudu cukup untuk sepinggan nasi.',
    kategori: 'sambal',
    masa: 45,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 24,
    sukatan: 'sudu besar',
    tag: ['sambal', 'ikan bilis', 'garing', 'balang', 'viral'],
    simpan: { peti: 30, beku: 12, nota: BALANG + ' Bilis akan lembik jika terkena wap — pastikan sambal sejuk sepenuhnya.' },
    bahan: [
      {
        tajuk: 'Bilis',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'ikan bilis', nota: 'kira-kira 200 g, buang kepala, basuh & keringkan betul-betul' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal',
        bahan: [
          { qty: 25, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 15, unit: 'biji', nama: 'cili padi', nota: 'tambah untuk lebih "berapi"' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'air asam jawa pekat' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng bilis', teks: 'Goreng ikan bilis dalam minyak sederhana panas sampai keemasan dan rangup. Angkat dan toskan atas tisu. Simpan minyaknya.', minit: 8, petua: 'Angkat sebaik keemasan — bilis terus menjadi gelap selepas diangkat.' },
      { tajuk: 'Kisar', teks: 'Kisar cili kering, cili padi, bawang merah dan bawang putih dengan sedikit air.' },
      { tajuk: 'Tumis', teks: 'Guna ½ cawan minyak bekas goreng bilis. Tumis kisaran api sederhana sampai garau, gelap merah dan minyak naik.', minit: 20 },
      { tajuk: 'Perasakan', teks: 'Masukkan air asam, gula dan garam. Masak lagi sampai sambal pekat dan hampir kering.', minit: 5 },
      { tajuk: 'Gaul bilis', teks: 'Tutup api. Masukkan bilis goreng dan gaul rata. Sejukkan atas dulang sebelum masuk balang.' }
    ],
    versiAnak: 'Asingkan segenggam bilis goreng (sebelum masuk sambal) — snek rangup untuk anak 5 tahun. Untuk si 2 tahun, hancurkan dahulu.',
    petua: ['Masukkan kacang tanah goreng untuk versi sambal bilis kacang.']
  },
  {
    id: 'sambal-tomato',
    nama: 'Sambal Tomato Goreng',
    ringkasan: 'Tomato, cili dan bawang ditumis sampai pekat masam-manis — sambal lembut yang kurang pedas, sesuai dengan telur dadar, ikan goreng dan nasi.',
    kategori: 'sambal',
    masa: 30,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 16,
    sukatan: 'sudu besar',
    tag: ['sambal', 'tomato', 'tumis', 'kurang pedas'],
    simpan: { peti: 5, beku: 8, panaskan: 'Panaskan dalam kuali kecil atau microwave 30 saat.', nota: BALANG },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'tomato', nota: 'potong dadu' },
          { qty: 6, unit: 'biji', nama: 'cili merah', nota: 'buang biji' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'pilihan' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'belacan', nota: 'pilihan', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar kasar', teks: 'Kisar cili merah, cili padi, bawang merah, bawang putih dan belacan sampai kasar.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis kisaran sampai wangi dan minyak naik.', minit: 8 },
      { tajuk: 'Masukkan tomato', teks: 'Masukkan tomato, gula dan garam. Masak api sederhana sambil dikacau sampai tomato hancur dan sambal pekat.', minit: 12 },
      { tajuk: 'Rasa', teks: 'Rasa — tambah gula jika tomato terlalu masam. Sejukkan sebelum disimpan.' }
    ],
    versiAnak: 'Buat versi tanpa cili padi dan buang semua biji cili merah — hampir tidak pedas, sesuai untuk si 5 tahun dengan telur dadar.'
  },
  {
    id: 'sambal-bawang',
    nama: 'Sambal Bawang',
    negara: 'id',
    ringkasan: 'Sambal Indonesia yang sangat wangi: bawang merah, bawang putih dan cili padi digoreng, ditumbuk kasar dan disiram minyak panas. Untuk ayam penyet dan mi.',
    kategori: 'sambal',
    masa: 20,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 12,
    sukatan: 'sudu besar',
    tag: ['sambal', 'bawang', 'ayam penyet', 'tumbuk', 'balang'],
    simpan: { peti: 14, beku: 8, nota: BALANG + ' Pastikan sambal diliputi minyak.' },
    bahan: [
      {
        bahan: [
          { qty: 12, unit: 'ulas', nama: 'bawang merah' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih' },
          { qty: 20, unit: 'biji', nama: 'cili padi', nota: 'campur merah & hijau' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk perasa ayam', nota: 'pilihan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng', teks: 'Goreng bawang merah, bawang putih dan cili padi dalam minyak api sederhana sampai bawang layu dan sedikit keperangan. Angkat; simpan minyak.', minit: 6 },
      { tajuk: 'Tumbuk kasar', teks: 'Tumbuk kasar dalam lesung bersama garam, gula dan serbuk perasa.', petua: 'Kasar itu kunci — mesti nampak cebisan bawang dan cili.' },
      { tajuk: 'Siram minyak', teks: 'Panaskan semula minyak sampai panas, siram ke atas sambal dalam lesung atau mangkuk tahan panas. Kacau.' }
    ],
    versiAnak: PEDAS_ANAK,
    petua: ['Ayam penyet: letak ayam goreng atas sambal dalam lesung dan "penyet" (tekan) dengan alu.']
  }
];
