import type { Resepi } from '../types';

// Fasa 21A: Sabah & Sarawak (dalam kategori Warisan Negeri).
// Mi kolok, mi Tuaran & ngiu chap asalnya dari kedai Cina — di sini versi halal dengan ayam/daging.
// Kicap, sos tiram, belacan & serbuk perasa: semak logo halal JAKIM.

export const BORNEO: Resepi[] = [
  {
    id: 'mi-kolok-ayam',
    nama: 'Mi Kolok Ayam',
    negeri: 'Sarawak',
    ringkasan: 'Mi halus kenyal yang digaul kering dengan minyak bawang, kicap dan lada putih, ditabur ayam "char siu" merah dan ayam cincang — sarapan wajib orang Kuching.',
    kategori: 'negeri',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'sarawak', 'kuching', 'sarapan', 'ayam', 'tak pedas'],
    tukarHalal: [
      { asal: 'Char siu babi', ganti: 'Peha ayam "char siu" (madu, kicap & serbuk lima rempah)' },
      { asal: 'Minyak babi (lard)', ganti: 'Minyak bawang merah goreng' },
      { asal: 'Daging babi cincang', ganti: 'Ayam cincang' }
    ],
    simpan: { peti: 3, beku: 8, nota: 'Simpan ayam char siu dan ayam cincang berasingan; rebus mi baru setiap kali makan.' },
    bahan: [
      {
        tajuk: 'Ayam char siu',
        bahan: [
          { qty: 300, unit: 'g', nama: 'peha ayam tanpa tulang' },
          { qty: 2, unit: 'sudu besar', nama: 'madu' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk lima rempah' },
          { qty: 2, unit: 'titis', nama: 'pewarna merah', nota: 'pilihan, untuk warna tradisi', semakHalal: true }
        ]
      },
      {
        tajuk: 'Ayam cincang',
        bahan: [
          { qty: 150, unit: 'g', nama: 'ayam cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' }
        ]
      },
      {
        tajuk: 'Mi & perasa',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'mi kolok kering', nota: 'atau mi telur halus kering, kira-kira 280 g' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis — untuk minyak bawang' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak', nota: 'untuk minyak bawang' },
          { qty: 4, unit: 'sudu teh', nama: 'kicap cair', semakHalal: true },
          { qty: 2, unit: 'sudu teh', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 4, unit: 'sudu besar', nama: 'air rebusan mi' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'sawi', nota: 'celur, untuk hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap ayam', teks: 'Gaul peha ayam dengan madu, kicap manis, sos tiram, serbuk lima rempah dan pewarna. Perap sekurang-kurangnya 30 minit.', minit: 30 },
      { tajuk: 'Bakar char siu', teks: 'Bakar dalam ketuhar 200°C (atau air fryer 190°C) 20–25 minit, sapu sisa perapan separuh masa, sampai berkilat dan hujungnya sedikit hangus. Rehat 5 minit, hiris nipis.', minit: 25 },
      { tajuk: 'Minyak bawang', teks: 'Goreng bawang merah dalam minyak api sederhana (guna kuali kecil supaya minyak cukup menenggelamkan bawang) sampai keemasan. Angkat bawang goreng; simpan minyaknya — inilah rahsia aroma mi kolok.', minit: 8 },
      { tajuk: 'Ayam cincang', teks: 'Tumis bawang putih dalam 1 sudu besar minyak bawang, masukkan ayam cincang dan kicap cair. Masak sampai kering dan berderai.', minit: 5 },
      { tajuk: 'Sediakan mangkuk', teks: 'Dalam setiap mangkuk letak 1 sudu besar minyak bawang, 1 sudu teh kicap cair, ½ sudu teh sos tiram dan secubit lada putih.' },
      { tajuk: 'Rebus mi', teks: 'Rebus mi 1–2 minit sahaja, bilas sekejap dalam air sejuk, kemudian celup semula dalam air panas 10 saat. Toskan betul-betul.', minit: 2, petua: 'Celup sejuk-panas inilah yang menjadikan mi kolok kenyal ("QQ").' },
      { tajuk: 'Gaul & hidang', teks: 'Masukkan mi ke mangkuk dengan 1 sudu besar air rebusan, gaul cepat sampai bersalut. Susun ayam char siu, ayam cincang, sawi, daun bawang dan bawang goreng.' }
    ],
    versiAnak: 'Memang tak pedas — sesuai untuk si 2 & 5 tahun. Potong mi pendek dengan gunting untuk si 2 tahun.',
    petua: ['Versi merah: tambah 1 sudu teh minyak char siu (sisa bakar) ke dalam mangkuk.', 'Hidang dengan semangkuk sup ayam jernih dan cili jeruk.']
  },
  {
    id: 'bubur-pedas-sarawak',
    nama: 'Bubur Pedas Sarawak',
    negeri: 'Sarawak',
    ringkasan: 'Bubur nasi berempah yang dimasak dengan pes kelapa sangrai, daging dan sayur-sayuran — juadah berbuka yang dicari-cari di bazar Ramadan Kuching.',
    kategori: 'negeri',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['bubur', 'sarawak', 'ramadan', 'berbuka', 'daging', 'periuk besar'],
    simpan: { peti: 3, beku: 8, panaskan: 'Tambah air panas dan kacau — bubur akan memekat bila sejuk.', nota: 'Pes rempah bubur pedas boleh dibekukan 3 bulan.' },
    bahan: [
      {
        tajuk: 'Pes rempah',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'kelapa parut', nota: 'sangai sampai perang keemasan' },
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'sudu besar', nama: 'ketumbar', nota: 'sangai' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih', nota: 'sangai' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Bubur',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 300, unit: 'g', nama: 'daging', nota: 'hiris kecil, atau ayam' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'dadu kecil' },
          { qty: 1, unit: 'biji', nama: 'ubi keledek', nota: 'dadu kecil' },
          { qty: 1, unit: 'cawan', nama: 'kacang panjang', nota: 'potong 1 cm' },
          { qty: 1, unit: 'genggam', nama: 'pucuk paku', nota: 'atau kobis, pilihan' },
          { qty: 1, unit: 'genggam', nama: 'taugeh' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Hiasan',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'daun sup', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sangai kelapa', teks: 'Sangai kelapa parut dalam kuali kering api perlahan, kacau berterusan sampai perang keemasan dan wangi.', minit: 12, petua: 'Kelapa sangrai yang perang (bukan hangus) memberi bubur pedas warna dan rasa "lemak bakar" yang unik.' },
      { tajuk: 'Kisar pes', teks: 'Kisar kelapa sangrai bersama semua bahan pes (kecuali minyak) dengan sedikit air sampai halus.' },
      { tajuk: 'Tumis pes', teks: 'Tumis pes dalam minyak sampai garau dan wangi.', minit: 8 },
      { tajuk: 'Rebus daging', teks: 'Masukkan daging dan air ke periuk besar bersama pes. Didihkan dan reneh sampai daging lembut.', minit: 30 },
      { tajuk: 'Masak bubur', teks: 'Masukkan beras, lobak merah dan ubi keledek. Masak api perlahan sambil dikacau selalu sampai beras kembang dan pecah.', minit: 30, petua: 'Kacau dari dasar periuk — bubur cepat melekat dan hangus.' },
      { tajuk: 'Sayur', teks: 'Masukkan kacang panjang, pucuk paku, taugeh, garam dan gula. Masak 5 minit. Hidang bertabur bawang goreng, daun bawang dan daun sup.', minit: 5 }
    ],
    versiAnak: 'Pedasnya ringan. Untuk si 2 tahun, kurangkan cili kering kepada 4 tangkai atau asingkan bubur nasi + daging sebelum pes dimasukkan.',
    petua: ['Hidang dengan ikan masin goreng atau telur masin.']
  },
  {
    id: 'kek-lapis-sarawak',
    nama: 'Kek Lapis Sarawak Jalur Tiga Warna',
    negeri: 'Sarawak',
    ringkasan: 'Kek lapis mentega yang dibakar selapis demi selapis di bawah gril, kemudian dipotong dan disusun jadi jalur tiga warna — kebanggaan Sarawak setiap hari raya.',
    kategori: 'negeri',
    masa: 180,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 20,
    tag: ['kek', 'sarawak', 'raya', 'ketuhar', 'buat awal', 'tak pedas'],
    simpan: { peti: 14, beku: 12, nota: 'Balut dengan plastik pembalut. Suhu bilik 5 hari. Rasa lebih sedap selepas sehari.' },
    bahan: [
      {
        tajuk: 'Adunan asas',
        bahan: [
          { qty: 250, unit: 'g', nama: 'mentega', nota: 'suhu bilik', semakHalal: true },
          { qty: 0.5, unit: 'tin', nama: 'susu pekat manis', nota: 'kira-kira 200 g' },
          { qty: 8, unit: 'biji', nama: 'telur gred A', nota: 'suhu bilik' },
          { qty: 100, unit: 'g', nama: 'gula halus' },
          { qty: 150, unit: 'g', nama: 'tepung gandum', nota: 'ayak' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      },
      {
        tajuk: 'Warna',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'serbuk koko', nota: 'bancuh dengan 1 sudu besar air panas — coklat' },
          { qty: 0.5, unit: 'sudu teh', nama: 'pes pandan', nota: 'hijau', semakHalal: true },
          { qty: 2, unit: 'titis', nama: 'pewarna merah', nota: 'merah jambu', semakHalal: true }
        ]
      },
      {
        tajuk: 'Pelekat',
        bahan: [{ qty: 3, unit: 'sudu besar', nama: 'jem strawberi', nota: 'atau susu pekat, untuk lekatkan jalur', semakHalal: true }]
      }
    ],
    langkah: [
      { tajuk: 'Sedia loyang', teks: 'Lapik loyang segi empat 20×20 cm dengan kertas minyak dan sapu mentega. Panaskan ketuhar dengan fungsi gril atas (api atas sahaja) 180°C.', petua: 'Kek lapis dibakar dengan api atas — setiap lapis masak dari atas.' },
      { tajuk: 'Pukul mentega', teks: 'Pukul mentega dan susu pekat sampai putih dan gebu.', minit: 8 },
      { tajuk: 'Pukul telur', teks: 'Dalam mangkuk lain, pukul telur dan gula sampai kembang, pucat dan pekat (berbentuk reben).', minit: 10 },
      { tajuk: 'Satukan', teks: 'Kaup adunan telur ke dalam adunan mentega, kemudian kaup tepung sedikit demi sedikit dan esen vanila sampai sebati.' },
      { tajuk: 'Bahagi & warnakan', teks: 'Bahagi adunan kepada 3 mangkuk sama banyak. Warnakan satu coklat (koko), satu hijau (pandan), satu merah jambu.' },
      { tajuk: 'Bakar berlapis', teks: 'Tuang 4 sudu besar adunan coklat ke loyang, ratakan, gril 5–6 minit sampai permukaan keperangan. Tekan setiap lapis dengan penekan (atau bawah gelas) supaya padat. Ulang sampai adunan coklat habis.', minit: 40, petua: 'Pecahkan gelembung udara dengan cucuk lidi sebelum lapis seterusnya.' },
      { tajuk: 'Ulang warna lain', teks: 'Keluarkan kek coklat ke rak, lapik semula loyang, dan ulang untuk adunan hijau dan merah jambu.', minit: 80 },
      { tajuk: 'Potong & susun', teks: 'Sejukkan semua kek. Potong setiap kek kepada jalur 2 cm. Susun jalur berselang-seli warna, lekatkan dengan jem nipis, dan tekan menjadi blok. Balut dan biar semalaman sebelum dihiris.', petua: 'Pisau panas (celup air panas, lap) memberi hirisan yang kemas.' }
    ],
    versiAnak: 'Sesuai untuk si 2 & 5 tahun dalam hirisan nipis — tinggi gula, sekeping kecil sudah cukup.',
    amaran: ['Mengandungi telur, susu & gluten.'],
    petua: ['Tiada fungsi gril? Bakar 170°C api atas-bawah dengan loyang di rak paling atas — lebih lama setiap lapis.', 'Mahu lebih mudah? Bakar satu warna sahaja (kek lapis biasa) tanpa susun jalur.']
  },
  {
    id: 'paku-goreng-belacan',
    nama: 'Midin / Pucuk Paku Goreng Belacan',
    negeri: 'Sarawak',
    ringkasan: 'Pucuk midin (paku hutan Sarawak) atau pucuk paku ditumis api besar dengan belacan, bawang putih dan cili — rangup, wangi dan habis sekelip mata.',
    kategori: 'negeri',
    masa: 20,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['sayur', 'midin', 'paku', 'sarawak', 'belacan', '20 minit'],
    simpan: { peti: 1, beku: 0, nota: 'Sayur tumis paling sedap dimakan terus.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ikat', nama: 'pucuk paku atau midin', nota: 'kira-kira 300 g, petik bahagian lembut' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 4, unit: 'biji', nama: 'cili padi' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam, pilihan', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Siang paku', teks: 'Petik pucuk dan batang yang lembut (patah bila dibengkokkan). Basuh dan toskan.' },
      { tajuk: 'Tumbuk', teks: 'Tumbuk kasar bawang merah, bawang putih, cili padi, belacan dan udang kering.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis bahan tumbuk sampai wangi.', minit: 2 },
      { tajuk: 'Goreng api besar', teks: 'Masukkan paku, gula, garam dan air. Gaul cepat dengan api besar 1–2 minit sahaja sampai layu sedikit tetapi masih hijau dan rangup.', minit: 2 }
    ],
    versiAnak: 'Asingkan sedikit paku dan tumis dengan bawang putih + sos tiram sahaja untuk anak.',
    petua: ['Di Semenanjung, midin kadang-kadang dijual di pasar raya besar; pucuk paku ada di pasar tani.', 'Ganti dengan kangkung atau baby kailan jika tiada.']
  },
  {
    id: 'ayam-masak-terung-asam',
    nama: 'Ayam Masak Terung Asam',
    negeri: 'Sarawak',
    ringkasan: 'Ayam dalam kuah masam-pedas berkunyit dengan terung asam Sarawak (terung Dayak) yang kuning dan wangi — segar, ringan dan tanpa santan.',
    kategori: 'negeri',
    masa: 50,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 6,
    tag: ['ayam', 'sarawak', 'masam', 'tanpa santan', 'terung asam'],
    simpan: { peti: 3, beku: 8, panaskan: 'Panaskan atas dapur sampai mendidih.' },
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 6, unit: 'biji', nama: 'cili padi' },
          { qty: 0.5, unit: 'sudu teh', nama: 'belacan', semakHalal: true }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam', nota: 'kira-kira 1.2 kg, potong 8' },
          { qty: 3, unit: 'biji', nama: 'terung asam', nota: 'potong 4; atau 3 biji tomato + 2 keping asam keping' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'pilihan' },
          { qty: 1, unit: 'liter', nama: 'air' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Kisar bahan kisar. Tumis dalam minyak bersama serai sampai wangi.', minit: 5 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam dan gaul sampai bersalut rempah dan sedikit berubah warna.', minit: 5 },
      { tajuk: 'Rebus', teks: 'Masukkan air dan daun kunyit. Didihkan, kemudian reneh sampai ayam hampir empuk.', minit: 20 },
      { tajuk: 'Terung asam', teks: 'Masukkan terung asam, garam dan gula. Masak lagi sampai terung lembut dan kuah masam.', minit: 10 }
    ],
    versiAnak: 'Asingkan ayam dan kuah sebelum cili padi dimasukkan (kisar cili berasingan). Rasa masam ringan disukai kanak-kanak.',
    petua: ['Terung asam boleh dibekukan — beli banyak bila jumpa di pasar.']
  },
  {
    id: 'mi-tuaran-ayam',
    nama: 'Mi Tuaran Goreng Ayam',
    negeri: 'Sabah',
    ringkasan: 'Mi telur halus ala Tuaran yang digoreng kering dan wangi dengan sayur sawi, gulungan telur dan hirisan ayam merah — sarapan kebanggaan Sabah.',
    kategori: 'negeri',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'sabah', 'goreng', 'ayam', 'tak pedas'],
    tukarHalal: [
      { asal: 'Char siu babi & minyak babi', ganti: 'Ayam char siu (lihat Mi Kolok Ayam) & minyak masak' },
      { asal: 'Arak masakan Cina', ganti: 'Tiada — guna air rebusan ayam' }
    ],
    simpan: { peti: 2, beku: 0, panaskan: 'Goreng semula sekejap dalam kuali panas.' },
    bahan: [
      {
        tajuk: 'Telur gulung',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Mi',
        bahan: [
          { qty: 400, unit: 'g', nama: 'mi telur halus segar', nota: 'atau 250 g mi telur kering, celur' },
          { qty: 200, unit: 'g', nama: 'ayam char siu', nota: 'hiris — lihat resepi Mi Kolok Ayam', resepi: 'mi-kolok-ayam' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'potong 5 cm' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap pekat', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.5, unit: 'cawan', nama: 'stok ayam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Telur gulung', teks: 'Pukul telur dengan garam. Goreng nipis dalam kuali leper seperti dadar, gulung, kemudian hiris bulat.', minit: 5 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis bawang putih sampai wangi. Masukkan batang sawi.', minit: 2 },
      { tajuk: 'Goreng mi', teks: 'Masukkan mi, kicap cair, sos tiram, kicap pekat dan lada putih. Gaul api besar, tambah stok sedikit demi sedikit supaya mi masak tetapi tidak lembik.', minit: 5, petua: 'Mi Tuaran yang betul agak kering dan "berasap" (wok hei) — api mesti besar dan jangan banyak kuah.' },
      { tajuk: 'Siap', teks: 'Masukkan daun sawi dan daun bawang, gaul 1 minit. Hidang dengan hirisan ayam char siu dan telur gulung di atas.', minit: 1 }
    ],
    versiAnak: 'Tak pedas — sesuai untuk anak. Potong mi pendek untuk si 2 tahun.',
    petua: ['Hidang dengan cili potong dalam kicap untuk orang dewasa.']
  },
  {
    id: 'ngiu-chap-daging',
    nama: 'Ngiu Chap (Mi Sup Daging Sabah)',
    negeri: 'Sabah',
    ringkasan: 'Mi dalam sup daging berempah bunga lawang dan kayu manis, dengan hirisan daging, bebola daging dan perut lembu — kegemaran ramai di Kota Kinabalu.',
    kategori: 'negeri',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['mi', 'sup', 'daging', 'sabah', 'kota kinabalu'],
    tukarHalal: [{ asal: 'Arak masakan Cina (Shaoxing) dalam sup', ganti: 'Tiada — tambah halia & sedikit kicap' }],
    simpan: { peti: 3, beku: 12, panaskan: 'Didihkan sup; celur mi baru.', nota: 'Sup dan daging boleh dibekukan dalam bekas berasingan.' },
    bahan: [
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tulang lembu', nota: 'celur dahulu' },
          { qty: 500, unit: 'g', nama: 'daging batang pinang', nota: 'atau daging pejal' },
          { qty: 300, unit: 'g', nama: 'perut lembu', nota: 'bersih, pilihan', semakHalal: true },
          { qty: 3, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 3, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula batu', nota: 'atau gula' },
          { qty: 1, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Hidangan',
        bahan: [
          { qty: 12, unit: 'biji', nama: 'bebola daging', semakHalal: true },
          { qty: 600, unit: 'g', nama: 'mi kuning', nota: 'atau kuey teow / bihun' },
          { qty: 2, unit: 'genggam', nama: 'taugeh' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'daun sup', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'bawang putih goreng' }
        ]
      },
      {
        tajuk: 'Sos cili halia',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'cili merah' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'sudu besar', nama: 'cuka' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur', teks: 'Celur tulang, daging dan perut dalam air mendidih 5 minit untuk buang darah dan buih. Buang air, bilas.', minit: 5, petua: 'Celur dahulu = sup jernih dan tidak hanyir.' },
      { tajuk: 'Reneh sup', teks: 'Masukkan semua bahan sup ke periuk besar. Didihkan, kemudian reneh perlahan bertutup sampai daging dan perut empuk.', minit: 120, petua: 'Periuk tekanan: 40 minit.' },
      { tajuk: 'Hiris', teks: 'Angkat daging dan perut, hiris nipis. Masukkan bebola daging ke dalam sup dan masak 5 minit.', minit: 5 },
      { tajuk: 'Sos cili', teks: 'Kisar semua bahan sos cili halia sampai halus.' },
      { tajuk: 'Hidang', teks: 'Celur mi dan taugeh, masukkan ke mangkuk. Susun daging, perut dan bebola. Senduk sup panas, tabur daun bawang, daun sup dan bawang putih goreng. Hidang dengan sos cili halia.' }
    ],
    versiAnak: 'Sup tak pedas — sesuai untuk anak. Potong daging sangat kecil atau carik halus untuk si 2 tahun; elak perut (kenyal).',
    amaran: ['Bebola daging dan perut kenyal — potong kecil untuk kanak-kanak bawah 4 tahun (risiko tercekik).']
  },
  {
    id: 'nasi-kuning-sabah',
    nama: 'Nasi Kuning Sabah dengan Ikan Masak Merah',
    negeri: 'Sabah',
    ringkasan: 'Nasi kuning berlemak dan berkunyit dibungkus daun pisang, dihidang dengan ikan goreng dalam sambal tomato merah yang manis-masam — sarapan klasik Tawau & Sandakan.',
    kategori: 'negeri',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['nasi', 'sabah', 'tawau', 'sarapan', 'ikan', 'daun pisang'],
    simpan: { peti: 2, beku: 4, panaskan: 'Kukus nasi bungkus 10 minit; panaskan ikan dalam kuali.' },
    bahan: [
      {
        tajuk: 'Nasi kuning',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras', nota: 'basuh & rendam 30 minit' },
          { qty: 200, unit: 'ml', nama: 'santan' },
          { qty: 2.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 6, unit: 'keping', nama: 'daun pisang', nota: 'layur, untuk bungkus — pilihan' }
        ]
      },
      {
        tajuk: 'Ikan masak merah',
        bahan: [
          { qty: 6, unit: 'potong', nama: 'ikan tenggiri atau kembung', nota: 'kira-kira 600 g' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' },
          { qty: 8, unit: 'biji', nama: 'cili merah' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'kisar' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis bawang', teks: 'Tumis bawang merah dalam minyak sampai layu dalam periuk nasi (atau kuali, kemudian pindah ke periuk nasi).', minit: 3 },
      { tajuk: 'Masak nasi', teks: 'Masukkan beras, santan, air, kunyit, serai, pandan dan garam. Kacau dan masak dalam periuk nasi seperti biasa.', minit: 30, petua: 'Kacau sekali selepas 10 minit masak supaya warna kuning rata.' },
      { tajuk: 'Goreng ikan', teks: 'Lumur ikan dengan kunyit dan garam. Goreng sampai garing. Ketepikan.', minit: 10 },
      { tajuk: 'Sambal merah', teks: 'Kisar cili, bawang merah dan bawang putih. Tumis dalam 3 sudu besar minyak sampai garau. Masukkan tomato kisar, sos tomato, gula, air asam dan air. Masak sampai pekat.', minit: 15 },
      { tajuk: 'Satukan', teks: 'Masukkan bawang besar dan ikan goreng. Gaul perlahan supaya ikan bersalut sambal.', minit: 2 },
      { tajuk: 'Bungkus', teks: 'Letak senduk nasi atas daun pisang, letak seketul ikan dan sambal di sisi, lipat bungkus piramid. Kukus 5 minit supaya wangi daun pisang meresap.', minit: 5 }
    ],
    versiAnak: 'Nasi kuning sesuai untuk anak. Beri ikan goreng tanpa sambal dan buang tulang dengan teliti.',
    amaran: ['Tulang ikan — periksa dengan teliti untuk kanak-kanak.']
  },
  {
    id: 'pinasakan-ikan',
    nama: 'Pinasakan Ikan',
    negeri: 'Sabah',
    ringkasan: 'Ikan direneh perlahan dengan kunyit, halia, lengkuas dan asam sampai kuah hampir kering dan pekat — masakan tradisional Kadazandusun yang masam dan wangi.',
    kategori: 'negeri',
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['ikan', 'sabah', 'kadazandusun', 'tanpa santan', 'masam'],
    simpan: { peti: 3, beku: 4, panaskan: 'Panaskan perlahan dengan sedikit air.', nota: 'Rasa lebih sedap pada hari kedua.' },
    bahan: [
      {
        bahan: [
          { qty: 600, unit: 'g', nama: 'ikan selayang atau kembung', nota: 'bersihkan, biar seekor-seekor' },
          { qty: 2, unit: 'inci', nama: 'kunyit hidup', nota: 'hiris nipis' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris nipis' },
          { qty: 1, unit: 'inci', nama: 'lengkuas', nota: 'hiris nipis' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'ketuk' },
          { qty: 3, unit: 'keping', nama: 'asam keping', nota: 'ganti buah takob akob asli Sabah' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Susun', teks: 'Susun separuh hirisan kunyit, halia, lengkuas, serai dan bawang di dasar periuk (sebaik-baiknya periuk tanah atau periuk tebal).' },
      { tajuk: 'Ikan', teks: 'Susun ikan di atas, tutup dengan baki rempah hiris, cili padi dan asam keping. Tabur garam dan gula, tuang air.' },
      { tajuk: 'Reneh', teks: 'Didihkan, kemudian reneh bertutup api perlahan sampai kuah tinggal sedikit dan pekat kekuningan. Jangan kacau — goncang periuk sahaja supaya ikan tidak hancur.', minit: 30 }
    ],
    versiAnak: 'Kurang pedas — buang cili padi untuk anak. Asingkan isi ikan dan buang tulang dengan teliti.',
    amaran: ['Tulang ikan — periksa dengan teliti untuk kanak-kanak.'],
    petua: ['Buah takob akob (asam Sabah) ada di tamu Sabah — memberi rasa masam yang lebih wangi.']
  },
  {
    id: 'kuih-cincin',
    nama: 'Kuih Cincin',
    negeri: 'Sabah',
    ringkasan: 'Kuih rangup berbentuk gelang dari tepung beras dan gula merah yang digoreng — dibawa ke setiap majlis dan hari raya di Sabah.',
    kategori: 'negeri',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 30,
    tag: ['kuih', 'sabah', 'raya', 'goreng', 'balang', 'tak pedas'],
    simpan: { peti: 0, beku: 0, nota: 'Simpan dalam balang kedap udara pada suhu bilik — rangup sehingga 3 minggu.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'tepung beras' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'atau gula perang' },
          { qty: 0.75, unit: 'cawan', nama: 'air' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan', nota: 'pilihan' },
          { qty: 3, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap gula', teks: 'Masak gula melaka dengan air dan garam sampai larut. Tapis dan biar suam.', minit: 5 },
      { tajuk: 'Doh', teks: 'Campur tepung beras dan tepung gandum. Tuang sirap suam sedikit demi sedikit sambil diuli sampai jadi doh lembut yang tidak melekat. Masukkan bijan.', minit: 10, petua: 'Doh terlalu keras? Tambah 1 sudu besar air. Terlalu lembik? Tambah tepung beras.' },
      { tajuk: 'Rehat', teks: 'Tutup doh dan rehatkan.', minit: 30 },
      { tajuk: 'Bentuk cincin', teks: 'Masukkan doh ke beg paip (atau beg plastik tebal, gunting hujung 5 mm). Picit doh membentuk gelang berlingkar 2 pusingan atas kertas minyak yang dipotong kecil.', petua: 'Tiada beg paip? Gulung doh panjang seperti tali dan lilit jadi cincin.' },
      { tajuk: 'Goreng', teks: 'Masukkan cincin bersama kertas minyak ke dalam minyak sederhana panas; kertas akan tertanggal sendiri — buang. Goreng sampai perang gelap dan keras.', minit: 4, petua: 'Api terlalu besar = luar hangus, dalam lembik. Api sederhana menjadikan kuih rangup sampai ke dalam.' },
      { tajuk: 'Sejukkan', teks: 'Toskan atas rak dawai sampai sejuk sepenuhnya sebelum dimasukkan ke balang.' }
    ],
    versiAnak: 'Sesuai untuk si 5 tahun. Untuk si 2 tahun, terlalu keras — patahkan kecil atau elakkan.',
    amaran: ['Kuih keras dan rangup — risiko tercekik untuk kanak-kanak bawah 4 tahun.']
  }
];
