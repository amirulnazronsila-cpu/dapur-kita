import type { Resepi } from '../types';

// Fasa 20B: Sihat & Diet — salad, mangkuk & lauk ringan yang tinggi protein.
// Semua boleh dibuat di dapur rumah biasa; bahan dari pasar raya Malaysia.
const DAUN = 'Basuh daun salad, kemudian keringkan betul-betul (putar dalam penapis atau tepuk dengan tuala dapur). Daun basah = dressing tak melekat dan salad cepat layu.';
const KEJU_HALAL = 'Keju import (feta, parmesan) — pilih yang berlogo halal; sesetengahnya dibuat dengan renet haiwan.';

export const SIHAT: Resepi[] = [
  {
    id: 'salad-caesar-ayam',
    nama: 'Salad Caesar Ayam Panggang',
    ringkasan: 'Daun salad romaine yang rangup, dada ayam panggang, crouton roti bakar sendiri dan dressing Caesar berkrim tanpa telur mentah — sepinggan makan malam yang mengenyangkan.',
    kategori: 'sihat',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'salad', 'tinggi protein', 'tak pedas'],
    tukarHalal: [{ asal: 'Bacon dalam Caesar ala restoran', ganti: 'Tiada — atau "beef bacon" halal yang dipanggang rangup' }],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'dada ayam', nota: 'kira-kira 500 g' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Crouton',
        bahan: [
          { qty: 3, unit: 'keping', nama: 'roti', nota: 'roti semalam lebih baik, potong dadu' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' }
        ]
      },
      {
        tajuk: 'Salad',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'salad romaine', nota: 'atau daun salad ais' },
          { qty: 0.5, unit: 'cawan', nama: 'dressing Caesar', resepi: 'dressing-caesar' },
          { qty: 0.25, unit: 'cawan', nama: 'keju parmesan', nota: 'hiris nipis', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'potong ulas' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap ayam', teks: 'Leperkan dada ayam sampai sama tebal (ketuk dengan penggelek atau belah dua melintang). Gaul dengan minyak, serbuk bawang putih, paprika, garam dan lada.', minit: 5, petua: 'Ayam sama tebal = masak sekata, tak kering di hujung.' },
      { tajuk: 'Panggang ayam', teks: 'Panggang dalam kuali leper (grill pan) atau kuali biasa api sederhana tinggi, 5–6 minit sebelah, sampai tiada cecair merah jambu bila dicucuk.', minit: 12 },
      { tajuk: 'Rehat & hiris', teks: 'Rehatkan ayam 5 minit, kemudian hiris nipis.', minit: 5 },
      { tajuk: 'Crouton', teks: 'Gaul roti dadu dengan minyak zaitun, goreng dalam kuali kering api perlahan (atau air fryer 180°C 5 minit) sampai rangup keemasan.', minit: 6 },
      { tajuk: 'Gaul', teks: 'Koyak salad kepada saiz sesuap. Gaul dengan dressing Caesar sejurus sebelum makan. Susun ayam, crouton dan parmesan di atas; hidang dengan ulas lemon.' }
    ],
    versiAnak: 'Si 5 tahun boleh makan ayam, crouton dan daun salad yang dipotong kecil. Si 2 tahun: ayam carik halus dan crouton lembut — daun salad mentah sukar dikunyah.',
    petua: [DAUN, KEJU_HALAL],
    simpan: { peti: 2, beku: 0, nota: 'Simpan ayam, crouton dan dressing berasingan. Gaul semasa hendak makan.' }
  },
  {
    id: 'salad-greek',
    nama: 'Salad Greek (Horiatiki)',
    ringkasan: 'Tomato, timun, lada benggala, bawang merah dan buah zaitun dengan sekeping keju feta — tiada daun salad, hanya sayur segar, minyak zaitun dan oregano.',
    kategori: 'sihat',
    negara: 'gr',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'salad', '20 minit', 'tak pedas', 'tanpa daging'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'tomato', nota: 'potong ulas besar' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'potong separuh bulan tebal' },
          { qty: 1, unit: 'biji', nama: 'lada benggala hijau', nota: 'hiris bulat' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar merah', nota: 'hiris nipis' },
          { qty: 0.5, unit: 'cawan', nama: 'buah zaitun hitam', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'keju feta', nota: 'sekeping', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka epal', nota: 'atau jus lemon' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam bawang', teks: 'Rendam hirisan bawang merah dalam air sejuk 5 minit untuk kurangkan rasa pedih. Toskan.', minit: 5 },
      { tajuk: 'Susun', teks: 'Susun tomato, timun, lada benggala, bawang dan zaitun dalam pinggan besar. Tabur garam.' },
      { tajuk: 'Feta & minyak', teks: 'Letak sekeping feta di atas (jangan dihancurkan — itu cara Greece). Siram minyak zaitun dan cuka, tabur oregano. Hidang segera.' }
    ],
    versiAnak: 'Potong tomato dan timun kecil untuk anak. Buah zaitun: buang biji dan potong empat — risiko tercekik untuk si 2 tahun. Feta agak masin, beri sedikit.',
    petua: ['Jangan simpan tomato dalam peti sejuk — rasanya hilang. Simpan di suhu bilik.', KEJU_HALAL],
    amaran: ['Buah zaitun & tomato ceri bulat: potong empat untuk kanak-kanak bawah 5 tahun.'],
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'poke-bowl-salmon',
    nama: 'Poke Bowl Salmon (Masak)',
    ringkasan: 'Mangkuk nasi ala Hawaii: salmon dadu yang dibakar sekejap dalam sos kicap-bijan, avokado, timun, edamame, lobak merah dan bijan — selamat untuk seisi keluarga kerana ikan dimasak.',
    kategori: 'sihat',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 2,
    tag: ['ikan', 'salmon', 'nasi', 'tinggi protein', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Salmon',
        bahan: [
          { qty: 250, unit: 'g', nama: 'isi salmon tanpa kulit', nota: 'potong dadu 2 cm' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun (shoyu)', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' },
          { qty: 1, unit: 'sudu teh', nama: 'madu' },
          { qty: 1, unit: 'cm', nama: 'halia', nota: 'parut' }
        ]
      },
      {
        tajuk: 'Mangkuk',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'nasi', nota: 'nasi Jepun atau nasi perang, suam' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka beras', nota: 'gaul dengan nasi' },
          { qty: 1, unit: 'biji', nama: 'avokado', nota: 'hiris' },
          { qty: 0.5, unit: 'biji', nama: 'timun', nota: 'dadu' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'parut' },
          { qty: 0.5, unit: 'cawan', nama: 'edamame beku', nota: 'celur, atau jagung' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan', nota: 'bakar' },
          { qty: 2, unit: 'keping', nama: 'nori', nota: 'gunting jalur' },
          { qty: 2, unit: 'sudu besar', nama: 'dressing bijan', nota: 'pilihan', resepi: 'dressing-bijan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap salmon', teks: 'Gaul salmon dadu dengan kicap, minyak bijan, madu dan halia. Perap 10 minit.', minit: 10 },
      { tajuk: 'Bakar sekejap', teks: 'Panaskan kuali tidak melekat api tinggi. Masukkan salmon sebaris, bakar 1 minit setiap sisi sampai luar keperangan dan dalam baru masak (legap).', minit: 4, petua: 'Jangan terlebih masak — salmon dadu cepat kering.' },
      { tajuk: 'Nasi', teks: 'Gaul nasi suam dengan cuka beras. Bahagi ke dalam dua mangkuk.' },
      { tajuk: 'Susun', teks: 'Susun salmon, avokado, timun, lobak merah dan edamame secara berkelompok di atas nasi. Tabur bijan dan nori; siram dressing bijan jika suka.' }
    ],
    versiAnak: 'Salmon masak sangat baik untuk anak (omega-3). Si 2 tahun: lenyek salmon dan avokado atas nasi, tanpa kicap berlebihan. Edamame: belah dua.',
    petua: ['Poke asli guna ikan mentah. Jika mahu mentah, hanya guna ikan gred sashimi yang dibekukan dahulu — dan bukan untuk anak kecil atau ibu mengandung.', 'Ganti salmon dengan tuna dalam tin, ayam teriyaki atau tauhu untuk versi lebih murah.'],
    amaran: ['Edamame & kacang bulat: belah untuk kanak-kanak bawah 5 tahun.', 'Madu: tidak untuk bayi bawah 1 tahun.'],
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'salad-quinoa',
    nama: 'Salad Quinoa Kacang Kuda & Sayur',
    ringkasan: 'Quinoa gebu dengan kacang kuda, timun, tomato, lada benggala, pasli dan dressing lemon — tinggi serat dan protein tumbuhan, sedap dibawa sebagai bekal kerja.',
    kategori: 'sihat',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'salad', 'bekal', 'tinggi serat', 'tak pedas', 'tanpa daging'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'quinoa', nota: 'basuh dalam penapis halus' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'tin', nama: 'kacang kuda dalam tin', nota: 'toskan & bilas' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'dadu' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'dadu' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah', nota: 'dadu' },
          { qty: 0.5, unit: 'cawan', nama: 'daun pasli', nota: 'cincang; atau daun ketumbar' },
          { qty: 0.25, unit: 'cawan', nama: 'minyak zaitun' },
          { qty: 3, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak quinoa', teks: 'Masukkan quinoa dan air ke periuk, didihkan, kemudian tutup dan reneh api paling kecil 15 minit. Tutup api dan biar bertutup 5 minit lagi. Gemburkan dengan garpu.', minit: 20, petua: 'Basuh quinoa dahulu — lapisan luarnya (saponin) pahit.' },
      { tajuk: 'Sejukkan', teks: 'Ratakan quinoa atas dulang supaya cepat sejuk.', minit: 10 },
      { tajuk: 'Dressing', teks: 'Dalam balang, goncang minyak zaitun, jus lemon, bawang putih, jintan dan garam.' },
      { tajuk: 'Gaul', teks: 'Gaul quinoa, kacang kuda, sayur dan pasli dengan dressing. Rasa dan tambah garam atau lemon.' }
    ],
    versiAnak: 'Sesuai untuk anak — quinoa lembut. Untuk si 2 tahun, lenyek sedikit kacang kuda (tercekik).',
    petua: ['Tahan 3 hari dalam peti sejuk — bertambah sedap hari kedua. Masak hari Ahad untuk bekal seminggu.', 'Quinoa mahal? Ganti dengan nasi perang atau couscous.'],
    simpan: { peti: 3, beku: 0 }
  },
  {
    id: 'salad-daging-thai',
    nama: 'Yam Nua (Salad Daging Thai)',
    ringkasan: 'Hirisan stik daging panggang dalam dressing limau-cili-sos ikan, dengan timun, tomato, bawang merah dan daun pudina — pedas, masam, segar, tinggi protein.',
    kategori: 'sihat',
    negara: 'th',
    masa: 30,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    tag: ['daging', 'salad', 'thai', 'tinggi protein'],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu sirloin', nota: 'atau stik rump, sekeping 2–3 cm tebal' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Dressing',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 2, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang', nota: 'atau gula melaka' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'hiris' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' }
        ]
      },
      {
        tajuk: 'Salad',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris nipis' },
          { qty: 10, unit: 'biji', nama: 'tomato ceri', nota: 'belah dua' },
          { qty: 4, unit: 'biji', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'bahagian putih, hiris sangat nipis' },
          { qty: 0.5, unit: 'cawan', nama: 'daun pudina' },
          { qty: 0.5, unit: 'cawan', nama: 'daun ketumbar' },
          { qty: 2, unit: 'biji', nama: 'salad', nota: 'daun, untuk alas' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perasakan daging', teks: 'Lap daging sampai kering. Sapu kicap dan lada hitam.' },
      { tajuk: 'Panggang', teks: 'Panggang dalam kuali leper/grill pan yang sangat panas, 4–5 minit sebelah untuk masak sederhana (medium), lebih lama jika mahu masak penuh.', minit: 10, petua: 'Untuk keluarga dengan anak kecil, masak sampai tiada merah jambu di tengah.' },
      { tajuk: 'Rehat', teks: 'Rehatkan daging 10 minit atas papan, kemudian hiris nipis melintang urat.', minit: 10, petua: 'Hiris melintang urat = daging lembut, tak liat.' },
      { tajuk: 'Dressing', teks: 'Kacau jus limau, sos ikan, gula, cili padi dan bawang putih sampai gula larut.' },
      { tajuk: 'Gaul', teks: 'Gaul daging yang masih suam dengan timun, tomato, bawang merah, serai dan dressing. Masukkan daun pudina dan ketumbar akhir sekali. Hidang atas daun salad.' }
    ],
    versiAnak: 'Asingkan hirisan daging (masak penuh) dan timun untuk anak sebelum digaul dengan dressing pedas.',
    petua: ['Sos ikan: pilih jenama berlogo halal — kebanyakan sos ikan Thai halal, tapi semak.', 'Hidang dengan nasi pulut atau nasi perang untuk hidangan penuh.'],
    simpan: { peti: 1, beku: 0 }
  },
  {
    id: 'dada-ayam-herba',
    nama: 'Dada Ayam Herba Jus (Tak Kering)',
    ringkasan: 'Dada ayam perap garam & herba yang digoreng tutup kuali — lembut, berjus, 35 g protein sehidang. Lauk "meal prep" untuk seminggu.',
    kategori: 'sihat',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'tinggi protein', 'bekal', 'tak pedas'],
    cara: ['borong'],
    bahan: [
      {
        tajuk: 'Rendam garam (brine)',
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'air', nota: 'suhu bilik' },
          { qty: 2, unit: 'sudu besar', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'dada ayam', nota: 'kira-kira 800 g' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering' },
          { qty: 1, unit: 'sudu teh', nama: 'thyme kering', nota: 'atau rosemary' },
          { qty: 1, unit: 'sudu teh', nama: 'paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'untuk perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam garam', teks: 'Larutkan garam dan gula dalam air. Rendam dada ayam 20–30 minit (tidak lebih dari 2 jam).', minit: 30, petua: 'Rahsia ayam tak kering: garam membantu daging menyimpan air semasa dimasak.' },
      { tajuk: 'Keringkan & ratakan', teks: 'Angkat ayam, lap sampai kering. Leperkan bahagian tebal dengan penggelek supaya sama tebal (2 cm).' },
      { tajuk: 'Perasakan', teks: 'Gaul ayam dengan minyak, serbuk bawang putih, herba, paprika dan lada. (Tak perlu garam lagi.)' },
      { tajuk: 'Goreng tutup', teks: 'Panaskan kuali api sederhana. Masak ayam 5 minit tanpa diusik sampai perang. Terbalikkan, kecilkan api, TUTUP kuali dan masak 6–7 minit lagi.', minit: 12, petua: 'Masak sampai bahagian paling tebal tiada lagi merah jambu (74°C jika ada termometer).' },
      { tajuk: 'Rehat', teks: 'Rehatkan 5 minit sebelum dihiris, perah lemon di atas.', minit: 5 }
    ],
    versiAnak: 'Sesuai untuk anak — tak pedas. Hiris nipis melintang urat atau carik untuk si 2 tahun.',
    petua: ['Hidang dengan nasi kembang kol, salad quinoa atau sayur kukus untuk pinggan sihat.', 'Bekal: hiris, bahagi ke 4 bekas, simpan 3 hari dalam peti sejuk.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Ketuhar gelombang mikro dengan sedikit air, bertutup, 1–2 minit.' }
  },
  {
    id: 'nasi-kembang-kol',
    nama: 'Nasi Goreng Kembang Kol',
    ringkasan: 'Kembang kol diparut jadi "butir nasi" dan digoreng ala nasi goreng kampung dengan telur, sayur dan ayam — sepinggan penuh dengan sebahagian kecil kalori nasi.',
    kategori: 'sihat',
    masa: 25,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 3,
    tag: ['sayur', 'ayam', 'telur', 'rendah karbo', '20 minit'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'kembang kol', nota: 'kira-kira 600 g' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'biji', nama: 'bawang merah', nota: 'hiris' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'cili padi', nota: 'tumbuk, pilihan' },
          { qty: 200, unit: 'g', nama: 'isi ayam', nota: 'dadu kecil' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'cawan', nama: 'sayur campur beku', nota: 'lobak, jagung, kacang pea' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Buat "nasi"', teks: 'Potong kembang kol kepada kuntum, buang batang keras. Parut dengan parut keju (lubang besar) atau kisar ikut "pulse" sampai sebesar butir nasi. Jangan sampai lumat.', petua: 'Ada kembang kol "rice" beku di pasar raya — jalan pintas yang bagus.' },
      { tajuk: 'Keringkan', teks: 'Bungkus dengan tuala dapur dan tekan untuk buang air.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis bawang merah, bawang putih dan cili padi sampai wangi. Masukkan ayam, masak sampai putih.', minit: 5 },
      { tajuk: 'Telur', teks: 'Tolak ke tepi, pecahkan telur dan kacau hancur sampai masak.', minit: 2 },
      { tajuk: 'Goreng "nasi"', teks: 'Masukkan kembang kol dan sayur campur. Goreng api besar 4–5 minit sambil dikacau — jangan tutup kuali (nanti lembik). Perasakan dengan kicap dan garam, tabur daun bawang.', minit: 5 }
    ],
    versiAnak: 'Asingkan bahagian anak sebelum masuk cili padi.',
    petua: ['Nak lebih kenyang? Campur separuh nasi biasa + separuh kembang kol.', 'Sehidang kira-kira separuh kalori nasi goreng biasa.'],
    simpan: { peti: 2, beku: 0 }
  },
  {
    id: 'balut-salad-ayam',
    nama: 'Balut Salad Ayam Kisar (Lettuce Wrap)',
    ringkasan: 'Ayam kisar digoreng dengan bawang putih, halia, sengkuang dan sos tiram, dibalut dalam daun salad ais yang rangup — makan guna tangan, tanpa nasi.',
    kategori: 'sihat',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'rendah karbo', 'tinggi protein', '20 minit', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'ayam kisar', nota: 'atau isi peha ayam cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'cincang' },
          { qty: 1, unit: 'cawan', nama: 'sengkuang', nota: 'dadu kecil — untuk rangup' },
          { qty: 4, unit: 'biji', nama: 'cendawan shiitake', nota: 'dadu; atau cendawan butang' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'salad ais (iceberg)', nota: 'leraikan daun, rendam air ais' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'parut, untuk hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan daun', teks: 'Leraikan daun salad ais menjadi "mangkuk" kecil. Rendam dalam air ais 10 minit supaya rangup, kemudian toskan.', minit: 10 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak api besar. Tumis bawang putih dan halia 30 saat. Masukkan ayam kisar, hancurkan dengan senduk dan goreng sampai perang sedikit.', minit: 6 },
      { tajuk: 'Sayur & sos', teks: 'Masukkan cendawan dan sengkuang, goreng 2 minit. Masukkan sos tiram, kicap dan minyak bijan. Goreng sampai kering berkilat. Masukkan daun bawang.', minit: 3 },
      { tajuk: 'Balut', teks: 'Sudukan ayam ke dalam daun salad, tabur lobak merah parut, balut dan makan.' }
    ],
    versiAnak: 'Anak suka "balut sendiri". Untuk si 2 tahun, hidang ayam atas sedikit nasi.',
    petua: ['Sengkuang ialah ganti murah untuk "water chestnut" — memberi rangup yang sama.', 'Tambah sos cili untuk orang dewasa.'],
    simpan: { peti: 2, beku: 8, nota: 'Bekukan inti ayam sahaja.' }
  },
  {
    id: 'salmon-bakar-lemon',
    nama: 'Salmon Bakar Lemon & Asparagus Satu Dulang',
    ringkasan: 'Salmon, asparagus dan tomato ceri dibakar bersama dalam satu dulang dengan mentega bawang putih dan lemon — 20 minit dalam ketuhar, kaya omega-3.',
    kategori: 'sihat',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ikan', 'salmon', 'oven', 'tinggi protein', 'tak pedas'],
    cara: ['satu-periuk'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'keping', nama: 'isi salmon', nota: '150 g sekeping' },
          { qty: 1, unit: 'ikat', nama: 'asparagus', nota: 'buang hujung keras; atau kacang buncis' },
          { qty: 15, unit: 'biji', nama: 'tomato ceri' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega', nota: 'cair' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'separuh perah, separuh hiris' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang, atau daun dill' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panaskan ketuhar', teks: 'Panaskan ketuhar 200°C. Alas dulang dengan kertas pembakar.' },
      { tajuk: 'Susun', teks: 'Gaul asparagus dan tomato ceri dengan minyak zaitun dan separuh garam, susun di tepi dulang. Letak salmon di tengah, kulit ke bawah.' },
      { tajuk: 'Mentega lemon', teks: 'Campur mentega cair, bawang putih, jus lemon, baki garam dan lada. Sapu atas salmon. Letak hirisan lemon di atas.' },
      { tajuk: 'Bakar', teks: 'Bakar 12–15 minit sampai salmon mudah dileraikan dengan garpu dan legap di tengah.', minit: 15, petua: 'Salmon tebal 3 cm ≈ 15 minit. Salmon nipis ≈ 10 minit.' },
      { tajuk: 'Hidang', teks: 'Tabur pasli, siram jus dari dulang ke atas ikan. Hidang dengan nasi atau kentang rebus.' }
    ],
    versiAnak: 'Sangat sesuai untuk anak dan bayi 6 bulan+ (salmon lenyek tanpa garam — asingkan sebelum disapu mentega masin). Buang semua tulang halus dengan teliti.',
    petua: ['Air fryer: 180°C, 10–12 minit, tanpa asparagus.', 'Ganti salmon dengan ikan siakap atau tenggiri untuk lebih murah.'],
    amaran: ['Tomato ceri: potong empat untuk kanak-kanak bawah 5 tahun.', 'Periksa tulang ikan dengan jari sebelum beri kepada anak.'],
    simpan: { peti: 2, beku: 0 }
  },
  {
    id: 'kerabu-ulam',
    nama: 'Kerabu Ulam-ulaman',
    ringkasan: 'Ulam raja, kacang botol, timun, bunga kantan dan daun kesum dihiris halus, digaul kerisik, udang kering, bawang merah dan perahan limau — salad Melayu yang tinggi serat.',
    kategori: 'sihat',
    masa: 25,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['sayur', 'melayu', 'kerabu', 'tinggi serat'],
    bahan: [
      {
        tajuk: 'Ulam',
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'ulam raja', nota: 'petik pucuk, hiris halus' },
          { qty: 6, unit: 'batang', nama: 'kacang botol', nota: 'hiris nipis serong' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'buang biji, mayang halus' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan', nota: 'hiris sangat halus' },
          { qty: 0.25, unit: 'cawan', nama: 'daun kesum', nota: 'hiris halus' },
          { qty: 2, unit: 'helai', nama: 'daun limau purut', nota: 'buang tulang, hiris rambut' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'hiris nipis' },
          { qty: 5, unit: 'biji', nama: 'bawang merah', nota: 'hiris nipis' }
        ]
      },
      {
        tajuk: 'Perencah',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam & tumbuk halus' },
          { qty: 3, unit: 'sudu besar', nama: 'kerisik' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'tumbuk' },
          { qty: 1, unit: 'cm', nama: 'belacan', nota: 'bakar' },
          { qty: 3, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk perencah', teks: 'Tumbuk cili padi, belacan bakar dan udang kering sampai lumat.' },
      { tajuk: 'Bancuh', teks: 'Dalam mangkuk besar, gaul perencah tumbuk dengan jus limau nipis, gula, garam dan kerisik.' },
      { tajuk: 'Gaul ulam', teks: 'Masukkan semua ulam yang dihiris. Gaul rata dengan tangan (pakai sarung tangan) sejurus sebelum dihidang.', petua: 'Gaul terlalu awal = ulam layu berair. Sediakan perencah dahulu, gaul ketika nasi sudah terhidang.' }
    ],
    versiAnak: 'Asingkan timun dan kacang botol hiris untuk anak sebelum digaul perencah pedas.',
    petua: ['Ulam raja tiada? Guna pegaga, daun selom atau taugeh celur.', 'Kerisik buat sendiri: sangrai kelapa parut sampai perang tua, tumbuk sampai berminyak.'],
    simpan: { peti: 1, beku: 0 }
  }
];
