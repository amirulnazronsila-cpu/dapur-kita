import type { Resepi } from '../types';

// Fasa 24A: tambahan Arab & Timur Tengah — Palestin, Lubnan & Mesir.
const TAHINI = 'Bijan (tahini) — alahan makanan.';

export const ARAB_24: Resepi[] = [
  {
    id: 'maqluba-ayam',
    nama: 'Maqluba Ayam (Nasi Terbalik)',
    ringkasan: 'Nasi berempah Palestin dimasak berlapis dengan ayam, terung, kentang dan kobis bunga, kemudian diterbalikkan di meja seperti kek.',
    kategori: 'arab',
    negara: 'ps',
    masa: 110,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['nasi', 'ayam', 'terung', 'tetamu', 'hujung minggu', 'mesra-anak'],
    simpan: { peti: 2, beku: 6, panaskan: 'Percik air dan kukus sehingga panas berasap.', nota: 'Masukkan nasi ke dalam peti dalam masa 1 jam.' },
    bahan: [
      {
        tajuk: 'Ayam & stok',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ayam', nota: 'potong 8' },
          { qty: 6, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah 4' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga' },
          { qty: 2, unit: 'helai', nama: 'daun bay' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Lapisan',
        bahan: [
          { qty: 2.5, unit: 'cawan', nama: 'beras basmati', nota: 'rendam 30 minit & toskan' },
          { qty: 1, unit: 'biji', nama: 'terung', nota: 'hiris bulat 1.5 cm' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'hiris bulat' },
          { qty: 200, unit: 'g', nama: 'kobis bunga', nota: 'leraikan kuntum' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'hiris bulat' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'allspice', nota: 'atau ½ sudu teh serbuk kayu manis + secubit pala' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'badam', nota: 'hiris & sangai, pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' },
          { qty: 1, unit: 'cawan', nama: 'yogurt asli' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ayam', teks: 'Rebus ayam dengan bawang, kayu manis, pelaga, daun bay dan garam. Buang buih, reneh sehingga masak. Angkat ayam dan tapis stok.', minit: 30 },
      { tajuk: 'Perangkan sayur', teks: 'Sapu terung, kentang dan kobis bunga dengan minyak. Panggang dalam oven 220°C (atau goreng cetek) sehingga perang.', minit: 25 },
      { tajuk: 'Rempah beras', teks: 'Gaul beras yang ditoskan dengan kunyit, jintan, allspice dan lada hitam.' },
      { tajuk: 'Susun', teks: 'Sapu minyak pada periuk tidak lekat. Susun tomato di dasar, kemudian ayam, sayur dan akhir sekali beras. Tekan perlahan supaya padat.', petua: 'Tomato di dasar menghalang nasi melekat dan hangus.' },
      { tajuk: 'Masak', teks: 'Tuang 4 cawan stok panas perlahan-lahan. Didihkan 5 minit, tutup rapat dan masak api paling kecil.', minit: 30 },
      { tajuk: 'Rehat & terbalikkan', teks: 'Tutup api dan rehat 15 minit. Letak dulang besar di atas periuk, terbalikkan dengan yakin, tunggu 2 minit dan angkat periuk. Tabur badam dan pasli, hidang dengan yogurt.', minit: 15, petua: 'Guna sarung tangan oven dan minta seorang lagi membantu — periuk berat dan panas.' }
    ],
    versiAnak: 'Tiada pedas. Anak-anak suka saat ia diterbalikkan — biar mereka tengok dari jauh. Buang tulang ayam dan lenyekkan sayur untuk si 2 tahun.',
    petua: ['Tidak yakin hendak terbalikkan? Senduk sahaja — rasanya sama.', 'Boleh guna daging kambing; rebus sehingga empuk dahulu.'],
    amaran: ['Susu (yogurt) & badam — alahan makanan.']
  },
  {
    id: 'kofta-kambing',
    nama: 'Kofta Kambing & Sos Tahini',
    ringkasan: 'Daging kambing kisar berpasli dan rempah dibentuk pada lidi, dibakar, dan dihidang dengan sos tahini lemon.',
    kategori: 'arab',
    negara: 'eg',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['kambing', 'bakar', 'air fryer', 'tinggi protein', 'cepat'],
    simpan: { peti: 3, beku: 8, panaskan: 'Air fryer 180°C 5 minit.', nota: 'Bekukan yang mentah atas dulang, kemudian masukkan ke beg.' },
    bahan: [
      {
        tajuk: 'Kofta',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging kambing kisar', nota: 'atau separuh lembu' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'parut & perah airnya' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 0.5, unit: 'cawan', nama: 'daun pasli', nota: 'cincang halus' },
          { qty: 1.5, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Sos tahini',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'tahini' },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 5, unit: 'sudu besar', nama: 'air sejuk' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'keping (60 g)', nama: 'roti pita' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'hiris' },
          { qty: 0.5, unit: 'batang', nama: 'timun', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul', teks: 'Gaul semua bahan kofta dan uli 3 minit sehingga melekit. Sejukkan dalam peti.', minit: 15, petua: 'Bawang mesti diperah kering, kalau tidak kofta terlerai dari lidi.' },
      { tajuk: 'Bentuk', teks: 'Bahagi 8 dan bentuk memanjang pada lidi, atau bentuk jari sahaja tanpa lidi.' },
      { tajuk: 'Bakar', teks: 'Bakar atas kuali gril panas, atau air fryer 200°C, sehingga perang dan masak penuh di tengah.', minit: 12 },
      { tajuk: 'Sos', teks: 'Kacau tahini dengan lemon dan bawang putih — ia akan memekat. Masukkan air sejuk sedikit demi sedikit sehingga licin dan pucat.' },
      { tajuk: 'Hidang', teks: 'Hidang kofta dalam pita dengan tomato, timun dan sos tahini.' }
    ],
    versiAnak: 'Bentuk bebola pipih tanpa lidi. Tidak pedas; potong kecil dan pastikan masak penuh, tiada merah di tengah.',
    petua: ['Berbeza dengan Köfte Kebab Turki: kofta Mesir lebih banyak pasli dan ada kayu manis.'],
    amaran: [TAHINI, 'Gandum (roti) — alahan makanan.']
  },
  {
    id: 'fattoush',
    nama: 'Fattoush (Salad Roti Rangup)',
    ringkasan: 'Salad Lubnan segar dengan timun, tomato, pudina dan kepingan pita rangup, digaul sos lemon sumac yang masam.',
    kategori: 'arab',
    negara: 'lb',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['salad', 'sayur', 'cepat', 'sihat', 'tanpa daging'],
    simpan: { peti: 1, beku: 0, nota: 'Simpan roti, salad dan sos berasingan; gaul hanya ketika hendak makan.' },
    bahan: [
      {
        tajuk: 'Salad',
        bahan: [
          { qty: 2, unit: 'keping (60 g)', nama: 'roti pita', nota: 'koyak kecil' },
          { qty: 1, unit: 'biji', nama: 'salad romaine', nota: 'potong' },
          { qty: 3, unit: 'biji', nama: 'tomato', nota: 'potong dadu' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'potong separuh bulan' },
          { qty: 0.5, unit: 'biji', nama: 'lada benggala', nota: 'dadu' },
          { qty: 0.25, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina' },
          { qty: 0.5, unit: 'cawan', nama: 'daun pasli', nota: 'cincang kasar' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 3, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 2, unit: 'sudu teh', nama: 'sumac', nota: 'atau kulit lemon parut + secubit paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Garingkan roti', teks: 'Gaul pita dengan 1 sudu besar minyak zaitun. Bakar dalam oven atau air fryer 180°C sehingga rangup.', minit: 6 },
      { tajuk: 'Sos', teks: 'Goncang semua bahan sos dalam balang.' },
      { tajuk: 'Gaul', teks: 'Gaul sayur dan herba dengan sos. Masukkan roti rangup paling akhir dan hidang segera.' }
    ],
    versiAnak: 'Potong timun dan tomato kecil. Beri roti rangup dan sayur berasingan — budak suka mengutip sendiri.',
    petua: ['Cara bijak menghabiskan roti pita atau roti canai lama.', 'Basuh sayur mentah betul-betul, terutama untuk anak dan ibu menyusu.'],
    amaran: ['Gandum — alahan makanan.']
  },
  {
    id: 'tabbouleh',
    nama: 'Tabbouleh (Salad Pasli)',
    ringkasan: 'Pasli dan pudina cincang halus dengan sedikit bulgur, tomato dan lemon. Lebih banyak herba daripada bijirin, seperti di Lubnan.',
    kategori: 'arab',
    negara: 'lb',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['salad', 'herba', 'sihat', 'tanpa daging', 'pendamping'],
    simpan: { peti: 2, beku: 0, nota: 'Sedap sejuk. Toskan airnya sebelum dihidang semula.' },
    bahan: [
      {
        bahan: [
          { qty: 0.33, unit: 'cawan', nama: 'bulgur halus', nota: 'atau couscous / quinoa masak' },
          { qty: 200, unit: 'g', nama: 'daun pasli', nota: '3 ikat, daun sahaja' },
          { qty: 1, unit: 'genggam', nama: 'daun pudina' },
          { qty: 3, unit: 'biji', nama: 'tomato', nota: 'dadu halus, toskan' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' },
          { qty: 4, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam bulgur', teks: 'Tuang air panas sehingga menutupi bulgur. Tutup sehingga lembut, kemudian toskan dan perah.', minit: 15 },
      { tajuk: 'Keringkan herba', teks: 'Basuh pasli dan pudina, keringkan betul-betul dengan tuala.', petua: 'Herba basah menjadikan salad lembik dan berair.' },
      { tajuk: 'Cincang', teks: 'Cincang halus dengan pisau tajam. Jangan guna pengisar — ia jadi pes.' },
      { tajuk: 'Gaul', teks: 'Gaul semua dengan lemon, minyak zaitun dan garam. Rehat 10 minit supaya rasanya sebati.', minit: 10 }
    ],
    versiAnak: 'Rasa pasli agak kuat untuk budak. Mulakan dengan lebih bulgur dan tomato, sedikit pasli.',
    petua: ['Pasli mahal? Campur separuh daun sup — rasa lain sedikit tetapi masih segar.', 'Sedap bersama Kofta Kambing atau Hummus.'],
    amaran: ['Gandum (bulgur) — alahan makanan. Guna quinoa jika alah.']
  },
  {
    id: 'baba-ghanoush',
    nama: 'Baba Ghanoush (Cicahan Terung Bakar)',
    ringkasan: 'Terung dibakar atas api sehingga hangus dan berasap, isinya dilenyek dengan tahini, lemon dan bawang putih.',
    kategori: 'arab',
    negara: 'lb',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['terung', 'cicahan', 'tanpa daging', 'sihat', 'pendamping'],
    simpan: { peti: 4, beku: 0, nota: 'Sedap sejuk. Titiskan minyak zaitun segar sebelum dihidang.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'biji', nama: 'terung', nota: 'besar' },
          { qty: 3, unit: 'sudu besar', nama: 'tahini' },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' },
          { qty: 2, unit: 'keping (60 g)', nama: 'roti pita', nota: 'untuk dicicah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bakar terung', teks: 'Cucuk terung dengan garpu. Bakar terus atas api dapur sambil dipusing sehingga kulit hangus dan isinya lembik.', minit: 15, petua: 'Dapur elektrik: panggang bawah grill oven 230°C 30 minit, atau air fryer 200°C 25 minit. Buka tingkap!' },
      { tajuk: 'Sejukkan', teks: 'Masukkan ke mangkuk bertutup 10 minit, kemudian kupas kulitnya. Toskan isinya dalam penapis.', minit: 10 },
      { tajuk: 'Lenyek', teks: 'Lenyek dengan garpu bersama tahini, lemon, bawang putih, jintan dan garam. Biar sedikit kasar.' },
      { tajuk: 'Hidang', teks: 'Ratakan dalam pinggan, titiskan minyak zaitun dan tabur pasli. Cicah dengan pita atau timun.' }
    ],
    versiAnak: 'Lembut dan sesuai untuk si 2 tahun sebagai sapuan roti. Buang semua serpihan kulit hangus.',
    petua: ['Toskan terung sekurang-kurangnya 10 minit supaya cicahan tidak berair atau pahit.'],
    amaran: [TAHINI, 'Gandum (roti) — alahan makanan.']
  },
  {
    id: 'ful-medames',
    nama: 'Ful Medames (Kacang Ful Mesir)',
    ringkasan: 'Sarapan harian orang Mesir: kacang ful direneh dengan jintan dan bawang putih, dilenyek dan disiram minyak zaitun serta lemon.',
    kategori: 'arab',
    negara: 'eg',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['kacang', 'sarapan', 'tanpa daging', 'jimat', 'sahur', 'cepat'],
    simpan: { peti: 3, beku: 8, panaskan: 'Api kecil dengan sedikit air.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'tin', nama: 'kacang ful (fava)', nota: '400 g setiap satu; kedai Timur Tengah atau dalam talian' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'dadu' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang' },
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'rebus keras' },
          { qty: 4, unit: 'keping (60 g)', nama: 'roti pita' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Reneh', teks: 'Bilas kacang. Reneh dengan air, jintan dan garam sehingga lembut.', minit: 10 },
      { tajuk: 'Lenyek', teks: 'Lenyek separuh kacang dengan belakang sudu supaya pekat. Masukkan bawang putih dan lemon.' },
      { tajuk: 'Hidang', teks: 'Siram minyak zaitun, tabur tomato dan pasli. Hidang dengan telur rebus dan pita hangat.' }
    ],
    versiAnak: 'Lenyek sehingga licin untuk si 2 tahun. Baca amaran G6PD di bawah dahulu sebelum memberi kacang ini kepada anak.',
    petua: ['Ganti selamat jika ada G6PD atau tidak jumpa kacang ful: guna 2 tin kacang kuda — jadi hidangan "balila", sama sedap.'],
    amaran: [
      'PENTING — G6PD: kacang ful (fava / kacang parang besar) boleh memecahkan sel darah merah orang yang kekurangan enzim G6PD. Bayi di Malaysia diuji G6PD semasa lahir: semak buku rekod kesihatan. Jika anak kekurangan G6PD, jangan beri langsung, dan ibu yang menyusukannya juga perlu mengelak. Guna kacang kuda.',
      'Telur & gandum — alahan makanan.'
    ]
  },
  {
    id: 'umm-ali',
    nama: 'Umm Ali (Puding Pastri Mesir)',
    ringkasan: 'Pastri rangup dihancurkan, direndam susu panas dengan kismis, kelapa dan badam, kemudian dibakar sehingga atasnya keemasan.',
    kategori: 'arab',
    negara: 'eg',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['manisan', 'susu', 'bakar', 'berbuka', 'raya', 'mesra-anak'],
    simpan: { peti: 2, beku: 0, panaskan: 'Oven 160°C 10 minit dengan sedikit susu.' },
    bahan: [
      {
        bahan: [
          { qty: 300, unit: 'g', nama: 'puff pastri', nota: 'atau 5 biji croissant semalam', semakHalal: true },
          { qty: 1, unit: 'liter', nama: 'susu segar' },
          { qty: 0.33, unit: 'cawan', nama: 'gula pasir' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masakan' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', nota: 'tanpa alkohol, berlogo halal', semakHalal: true },
          { qty: 0.33, unit: 'cawan', nama: 'kismis' },
          { qty: 0.33, unit: 'cawan', nama: 'kelapa parut kering' },
          { qty: 0.33, unit: 'cawan', nama: 'badam', nota: 'hiris nipis' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bakar pastri', teks: 'Bakar puff pastri pada 200°C sehingga mengembang dan perang. Sejukkan dan koyakkan. (Langkau jika guna croissant.)', minit: 18 },
      { tajuk: 'Susu', teks: 'Panaskan susu, gula dan vanila sehingga hampir mendidih.', minit: 5 },
      { tajuk: 'Susun', teks: 'Masukkan pastri ke dalam loyang, tabur kismis, kelapa dan separuh badam. Tuang susu panas dan biar 5 minit supaya diserap.', minit: 5 },
      { tajuk: 'Krim & bakar', teks: 'Tuang krim di atas, tabur baki badam. Bakar 200°C sehingga menggelegak dan keemasan.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Sejukkan 5 minit dan hidang hangat.', minit: 5 }
    ],
    versiAnak: 'Lembut dan mudah dimakan. Kurangkan gula, guna badam kisar dan cincang kismis untuk si 2 tahun. Sejukkan dahulu — bahagian tengah kekal panas lama.',
    petua: ['Cara terbaik menghabiskan croissant atau roti lama.'],
    amaran: ['Susu, gandum & badam — alahan makanan.']
  },
  {
    id: 'basbousa',
    nama: 'Basbousa (Kek Suji Sirap)',
    ringkasan: 'Kek suji lembap yang direndam sirap lemon, dengan sebiji badam di setiap potong. Satu mangkuk, tanpa pengadun.',
    kategori: 'arab',
    negara: 'eg',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    tag: ['kek', 'suji', 'raya', 'berbuka', 'minum petang', 'satu mangkuk'],
    simpan: { peti: 5, beku: 8, panaskan: 'Biar pada suhu bilik, atau microwave 15 saat.', nota: 'Lebih lembap keesokan hari.' },
    bahan: [
      {
        tajuk: 'Kek',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'tepung suji (semolina)', nota: 'jenis kasar atau sederhana' },
          { qty: 0.5, unit: 'cawan', nama: 'gula pasir' },
          { qty: 0.5, unit: 'cawan', nama: 'kelapa parut kering' },
          { qty: 1.5, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 1, unit: 'cawan', nama: 'yogurt asli' },
          { qty: 110, unit: 'g', nama: 'mentega', nota: 'cair' },
          { qty: 16, unit: 'biji', nama: 'badam', nota: 'untuk hiasan' }
        ]
      },
      {
        tajuk: 'Sirap',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'gula pasir' },
          { qty: 0.75, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'sudu teh', nama: 'air mawar', nota: 'pilihan; berlogo halal, tanpa alkohol' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap', teks: 'Didihkan gula dan air sehingga sedikit pekat. Masukkan lemon dan sejukkan.', minit: 8 },
      { tajuk: 'Adun', teks: 'Gaul suji, gula, kelapa dan serbuk penaik. Masukkan yogurt dan mentega cair, kacau sekadar sebati.', petua: 'Jangan kacau lama — suji menyerap air dan kek jadi keras.' },
      { tajuk: 'Rehat', teks: 'Ratakan dalam loyang 20 cm yang disapu mentega. Rehat 15 minit, potong garis 16 petak dan letak badam di setiap petak.', minit: 15 },
      { tajuk: 'Bakar', teks: 'Bakar 180°C sehingga perang keemasan.', minit: 30 },
      { tajuk: 'Siram', teks: 'Terus tuang sirap sejuk atas kek panas. Potong ikut garis dan biar sirap diserap sekurang-kurangnya 1 jam.', petua: 'Kek panas + sirap sejuk = diserap sekata, tidak lembik.' }
    ],
    versiAnak: 'Manis — beri potongan kecil. Buang badam utuh untuk anak bawah 5 tahun (risiko tercekik).',
    petua: ['Kurang manis: guna separuh sirap sahaja.', 'Suji ada di mana-mana kedai runcit, sama seperti untuk biskut suji.'],
    amaran: ['Gandum (suji), susu & badam — alahan makanan.']
  }
];
