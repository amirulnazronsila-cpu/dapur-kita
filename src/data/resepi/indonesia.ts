import type { Resepi } from '../types';

// Masakan Indonesia — Padang, Jawa dan warung kaki lima.
// Nama bahan ditulis dalam istilah Malaysia: bawang merah, buah keras (kemiri), belacan (terasi), kicap manis (kecap manis).
const NASI_PADANG = 'Sepinggan nasi Padang biasanya: nasi putih + rendang + telur balado + gulai sayur (nangka atau daun ubi) + sambal hijau, disiram sedikit kuah gulai.';

export const INDONESIA: Resepi[] = [
  {
    id: 'rendang-padang',
    nama: 'Rendang Daging Padang',
    ringkasan: 'Rendang asli Minangkabau — daging dimasak dalam santan dan rempah selama berjam-jam sampai kering, gelap dan berminyak. Tiada kerisik, tiada gula.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 270,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 8,
    tag: ['daging', 'rendang', 'nasi padang', 'raya', 'kenduri'],
    bahan: [
      {
        tajuk: 'Bumbu halus (kisar)',
        bahan: [
          { qty: 20, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas, buang biji jika mahu kurang pedas' },
          { qty: 8, unit: 'biji', nama: 'cili merah' },
          { qty: 15, unit: 'biji', nama: 'bawang merah' },
          { qty: 8, unit: 'ulas', nama: 'bawang putih' },
          { qty: 4, unit: 'cm', nama: 'halia' },
          { qty: 5, unit: 'cm', nama: 'lengkuas' },
          { qty: 3, unit: 'cm', nama: 'kunyit hidup' }
        ]
      },
      {
        tajuk: 'Rendang',
        bahan: [
          { qty: 1.2, unit: 'kg', nama: 'daging lembu (bahagian paha / topside)', nota: 'potong ketul 5 cm, ikut urat' },
          { qty: 2, unit: 'liter', nama: 'santan', nota: 'dari 3 biji kelapa, atau 1.2 L santan kotak + 800 ml air' },
          { qty: 3, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 6, unit: 'helai', nama: 'daun limau purut', nota: 'koyak' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar bumbu', teks: 'Kisar semua bahan bumbu halus dengan sedikit santan sampai sangat halus.', minit: 5 },
      { tajuk: 'Satukan', teks: 'Dalam kuali besar (bukan periuk kecil), masukkan santan, bumbu, serai, daun kunyit, daun limau purut dan asam keping. TIDAK perlu tumis — begini cara Padang.' },
      { tajuk: 'Didihkan santan', teks: 'Masak api sederhana sambil kacau tidak henti sampai mendidih, supaya santan tidak pecah.', minit: 15, petua: 'Kacau ke satu arah dan jangan tutup kuali.' },
      { tajuk: 'Masukkan daging', teks: 'Masukkan daging dan garam. Masak api sederhana, kacau sekali-sekala. Kuah akan perlahan-lahan pekat dan naik minyak (peringkat "kalio").', minit: 120, petua: 'Pada peringkat kalio ini anda boleh berhenti — rendang basah ini pun sedap dengan nasi.' },
      { tajuk: 'Perlahankan api', teks: 'Bila kuah sudah pekat dan berminyak, kecilkan api. Mula kacau lebih kerap supaya tidak hangus di dasar.', minit: 60 },
      { tajuk: 'Sampai kering', teks: 'Teruskan mengacau atas api perlahan sampai rempah kering, berwarna coklat gelap kehitaman dan melekat pada daging. Minyak akan terpisah jelas.', minit: 60, petua: 'Warna gelap datang daripada santan dan bawang yang berkaramel — bukan hangus. Kalau bau hangus, angkat segera dan tukar kuali.' },
      { tajuk: 'Rehat', teks: 'Angkat daun dan serai. Biar rendang sejuk — rasa makin sedap esok hari.' }
    ],
    versiAnak: 'Pedas untuk anak kecil. Asingkan beberapa ketul daging dan sedikit kuah sebelum peringkat kalio, reneh dalam periuk lain dengan santan tanpa cili — "rendang putih" untuk anak.',
    petua: [
      'Beza dengan rendang Malaysia: rendang Padang tiada kerisik dan gula, dimasak jauh lebih lama sampai kering dan gelap. Rendang Malaysia lebih basah, lebih cepat dan pekat kerana kerisik.',
      NASI_PADANG
    ],
    simpan: { peti: 7, beku: 12, panaskan: 'Panaskan atas api perlahan dalam kuali tanpa air.', nota: 'Rendang Padang yang betul-betul kering tahan lama — sebab itu ia dibawa merantau.' }
  },
  {
    id: 'ayam-penyet',
    nama: 'Ayam Penyet',
    ringkasan: 'Ayam goreng berempah yang dipenyet (ditekan) atas lesung bersama sambal penyet pedas berbelacan. Hidang dengan nasi, tempe, tauhu, timun dan kobis.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 4,
    tag: ['ayam', 'goreng', 'sambal', 'pedas', 'warung'],
    bahan: [
      {
        tajuk: 'Bumbu kuning (kisar)',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'cm', nama: 'kunyit hidup' },
          { qty: 2, unit: 'cm', nama: 'halia' },
          { qty: 3, unit: 'biji', nama: 'buah keras' },
          { qty: 1, unit: 'sudu besar', nama: 'biji ketumbar' }
        ]
      },
      {
        tajuk: 'Ayam ungkep',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.2 kg)', nota: 'potong 8' },
          { qty: 3, unit: 'cm', nama: 'lengkuas', nota: 'ketuk' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 3, unit: 'helai', nama: 'daun limau purut' },
          { qty: 2, unit: 'helai', nama: 'daun salam', nota: 'pilihan' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal penyet',
        bahan: [
          { qty: 10, unit: 'biji', nama: 'cili merah' },
          { qty: 10, unit: 'biji', nama: 'cili padi', nota: 'kurangkan jika tak tahan pedas' },
          { qty: 5, unit: 'biji', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'biji', nama: 'tomato' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'bakar' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'limau kasturi', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'tempe', nota: 'potong segi tiga' },
          { qty: 2, unit: 'keping', nama: 'tauhu keras', nota: 'potong 4' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris' },
          { qty: 0.25, unit: 'biji', nama: 'kobis', nota: 'potong' },
          { qty: 4, unit: 'cawan', nama: 'nasi putih' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Ungkep ayam', teks: 'Masukkan ayam, bumbu kuning kisar, lengkuas, serai, daun limau purut, daun salam, garam dan air ke dalam periuk. Masak bertutup sampai ayam masak dan air hampir kering — bumbu akan meresap ke dalam ayam.', minit: 35, petua: 'Ayam ungkep boleh disimpan dalam peti beku. Bila mahu makan, terus goreng.' },
      { tajuk: 'Goreng ayam', teks: 'Goreng ayam dalam minyak panas sampai kulit garing keemasan. Goreng juga tempe dan tauhu.', minit: 10 },
      { tajuk: 'Goreng bahan sambal', teks: 'Dalam sedikit minyak, goreng cili, cili padi, bawang merah, bawang putih dan tomato sampai layu.', minit: 5 },
      { tajuk: 'Lenyek sambal', teks: 'Tumbuk kasar dalam lesung batu bersama belacan bakar, gula dan garam. Siram 2 sudu besar minyak panas bekas menggoreng ayam.' },
      { tajuk: 'Penyet', teks: 'Letak seketul ayam atas sambal dalam lesung, tekan dengan anak lesung sampai ayam leper dan bersalut sambal.', petua: 'Tiada lesung? Letak ayam atas pinggan dan tekan dengan belakang sudu besar, kemudian siram sambal.' },
      { tajuk: 'Hidang', teks: 'Hidang dalam lesung atau pinggan dengan nasi panas, tempe, tauhu, timun, kobis dan sambal tambahan.' }
    ],
    versiAnak: 'Asingkan ayam goreng SEBELUM dipenyet — ayam ungkep goreng ini sendiri sudah sedap, tak pedas dan budak suka. Hidang dengan kicap manis.',
    petua: ['Daun salam (daun Indonesia, bukan daun bay) dijual di pasar raya kawasan Johor dan kedai barang Indonesia. Boleh tinggal jika tiada.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Ayam ungkep mentah-goreng: cair dalam peti, terus goreng. Sambal tahan 5 hari dalam peti.' }
  },
  {
    id: 'soto-ayam',
    nama: 'Soto Ayam',
    ringkasan: 'Sup ayam kuning Jawa yang harum serai, kunyit dan daun limau — dihidang dengan bihun, taugeh, telur rebus, bawang goreng dan serbuk koya.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['sup', 'ayam', 'mi', 'tak pedas', 'budak suka'],
    bahan: [
      {
        tajuk: 'Bumbu halus (kisar)',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 4, unit: 'cm', nama: 'kunyit hidup' },
          { qty: 3, unit: 'cm', nama: 'halia' },
          { qty: 4, unit: 'biji', nama: 'buah keras' },
          { qty: 1, unit: 'sudu teh', nama: 'biji ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.2 kg)', nota: 'belah 4' },
          { qty: 3, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 3, unit: 'cm', nama: 'lengkuas', nota: 'ketuk' },
          { qty: 5, unit: 'helai', nama: 'daun limau purut' },
          { qty: 2, unit: 'helai', nama: 'daun salam', nota: 'pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Serbuk koya',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'keropok udang', nota: 'goreng' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang putih goreng' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 250, unit: 'g', nama: 'bihun atau sohun', nota: 'celur' },
          { qty: 2, unit: 'cawan', nama: 'taugeh', nota: 'celur' },
          { qty: 0.25, unit: 'biji', nama: 'kobis', nota: 'hiris halus' },
          { qty: 6, unit: 'biji', nama: 'telur rebus', nota: 'belah 2' },
          { qty: 3, unit: 'batang', nama: 'daun sup & daun bawang', nota: 'hiris' },
          { qty: 4, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 4, unit: 'biji', nama: 'limau nipis atau kasturi' },
          { qty: 1, unit: 'cawan', nama: 'sambal kicap atau cili padi kisar', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ayam', teks: 'Rebus ayam dalam 3 liter air. Buang buih yang naik.', minit: 30 },
      { tajuk: 'Tumis bumbu', teks: 'Panaskan minyak, tumis bumbu halus bersama serai, lengkuas, daun limau purut dan daun salam sampai garing wangi dan naik minyak.', minit: 8 },
      { tajuk: 'Satukan kuah', teks: 'Masukkan tumisan ke dalam periuk ayam. Masukkan garam dan gula. Reneh supaya rasa meresap.', minit: 20 },
      { tajuk: 'Carik ayam', teks: 'Angkat ayam, buang tulang dan carik isinya. Tulang boleh dimasukkan semula ke dalam kuah.', petua: 'Untuk rasa lebih sedap, goreng sekejap ayam rebus sebelum dicarik.' },
      { tajuk: 'Buat koya', teks: 'Tumbuk atau kisar keropok udang goreng dengan bawang putih goreng sampai jadi serbuk.' },
      { tajuk: 'Hidang', teks: 'Dalam mangkuk, susun bihun, taugeh, kobis, ayam carik dan telur. Tuang kuah panas. Tabur daun sup, bawang goreng dan koya. Perah limau dan tambah sambal ikut selera.' }
    ],
    versiAnak: 'Kuah memang tak pedas — terus sesuai. Untuk anak 2 tahun, potong bihun pendek dan tinggalkan koya (keropok udang — alahan udang).',
    petua: ['Soto ayam Malaysia (Johor) biasanya dihidang dengan nasi impit dan begedil; soto Jawa Timur dengan koya. Kedua-duanya boleh guna kuah ini.'],
    simpan: { peti: 3, beku: 12, panaskan: 'Simpan kuah dan isi berasingan. Bekukan kuah sahaja.' }
  },
  {
    id: 'bakso-daging',
    nama: 'Bakso Daging',
    ringkasan: 'Bebola daging lembu kenyal-licin buatan sendiri dalam kuah tulang yang jernih, dengan mi, sohun, sawi, bawang goreng, sambal dan kicap manis.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 120,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 6,
    tag: ['daging', 'sup', 'mi', 'budak suka', 'tak pedas', 'warung'],
    bahan: [
      {
        tajuk: 'Bebola bakso',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging lembu kisar', nota: 'kurang lemak, sejuk dari peti beku' },
          { qty: 100, unit: 'g', nama: 'tepung ubi kayu (tapioka)' },
          { qty: 1, unit: 'biji', nama: 'putih telur' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'goreng dan kisar' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng', nota: 'kisar' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 100, unit: 'g', nama: 'ais kiub', nota: 'hancurkan' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'tulang lembu' },
          { qty: 3.5, unit: 'liter', nama: 'air' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih', nota: 'cincang, goreng garing' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah 2' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 300, unit: 'g', nama: 'mi kuning', nota: 'celur', semakHalal: true },
          { qty: 100, unit: 'g', nama: 'sohun', nota: 'rendam, celur' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'celur' },
          { qty: 2, unit: 'batang', nama: 'daun sup & daun bawang', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 0.5, unit: 'cawan', nama: 'sambal cili padi', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kuah tulang', teks: 'Rebus tulang lembu 5 minit, buang air pertama dan bilas tulang. Rebus semula dengan 3.5 liter air dan bawang besar, api perlahan, buang buih.', minit: 90, petua: 'Buang air rebusan pertama supaya kuah jernih, tidak keruh.' },
      { tajuk: 'Adunan daging', teks: 'Kisar daging yang sangat sejuk bersama ais, bawang putih kisar, bawang goreng, garam, lada, gula dan soda dalam pemproses makanan sampai jadi pes licin melekit.', minit: 4, petua: 'Daging MESTI sejuk sepanjang masa — kalau panas, bakso jadi rapuh dan berpasir.' },
      { tajuk: 'Tepung', teks: 'Masukkan putih telur dan tepung ubi kayu sedikit demi sedikit, kisar lagi sampai adunan kenyal dan boleh ditarik.', minit: 2 },
      { tajuk: 'Bentuk', teks: 'Sediakan periuk air panas (bukan mendidih, kira-kira 80°C). Genggam adunan, picit keluar antara ibu jari dan telunjuk jadi bola, cedok dengan sudu basah dan masukkan ke dalam air.' },
      { tajuk: 'Rebus bakso', teks: 'Bila semua sudah masuk, naikkan api sederhana. Bakso masak bila semuanya terapung. Angkat dan masukkan ke dalam kuah tulang.', minit: 10 },
      { tajuk: 'Perisa kuah', teks: 'Masukkan bawang putih goreng berserta minyaknya, garam, lada putih dan gula ke dalam kuah.' },
      { tajuk: 'Hidang', teks: 'Dalam mangkuk, letak mi, sohun dan sawi. Masukkan 5–6 biji bakso, tuang kuah panas. Tabur daun sup, daun bawang dan bawang goreng. Hidang dengan kicap manis dan sambal.' }
    ],
    versiAnak: 'Budak suka bakso — tak pedas. Untuk anak 2 tahun, potong bakso kepada 4 (bebola bulat yang kenyal boleh tersangkut di kerongkong) dan potong mi pendek.',
    amaran: ['Bebola kenyal seperti bakso boleh menyebabkan tercekik — potong kecil untuk anak bawah 5 tahun dan pastikan mereka duduk ketika makan.'],
    simpan: { peti: 3, beku: 12, panaskan: 'Bakso masak boleh dibekukan berasingan. Masukkan terus dari beku ke dalam kuah mendidih.' }
  },
  {
    id: 'gado-gado',
    nama: 'Gado-gado',
    ringkasan: 'Salad Indonesia — sayur celur, kentang, telur, tauhu, tempe dan nasi impit disiram kuah kacang manis-masam yang pekat, dengan keropok.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 50,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['sayur', 'kacang', 'tanpa daging', 'tauhu', 'tempe'],
    bahan: [
      {
        tajuk: 'Kuah kacang',
        bahan: [
          { qty: 200, unit: 'g', nama: 'kacang tanah', nota: 'goreng atau sangai, buang kulit' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'kurangkan jika tak mahu pedas' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'goreng' },
          { qty: 50, unit: 'g', nama: 'gula melaka', nota: 'sisir' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'bakar' },
          { qty: 2, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'cawan', nama: 'air panas' }
        ]
      },
      {
        tajuk: 'Sayur & isi',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'rebus, potong' },
          { qty: 4, unit: 'biji', nama: 'telur rebus', nota: 'belah 2' },
          { qty: 2, unit: 'keping', nama: 'tauhu keras', nota: 'goreng, potong' },
          { qty: 1, unit: 'keping', nama: 'tempe', nota: 'goreng, potong' },
          { qty: 0.25, unit: 'biji', nama: 'kobis', nota: 'potong, celur' },
          { qty: 1, unit: 'ikat', nama: 'kacang panjang', nota: 'potong 4 cm, celur' },
          { qty: 2, unit: 'cawan', nama: 'taugeh', nota: 'celur' },
          { qty: 1, unit: 'ikat', nama: 'kangkung atau bayam', nota: 'celur' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris' },
          { qty: 2, unit: 'cawan', nama: 'nasi impit atau lontong', nota: 'potong dadu, pilihan' },
          { qty: 1, unit: 'cawan', nama: 'keropok udang atau emping', nota: 'goreng' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur sayur', teks: 'Celur setiap sayur berasingan dalam air mendidih bergaram, kemudian rendam dalam air sejuk supaya kekal hijau. Toskan.', minit: 10 },
      { tajuk: 'Kisar kacang', teks: 'Kisar kacang tanah, cili, bawang putih goreng dan belacan dengan 1 cawan air sampai agak halus (ada sedikit tekstur).', minit: 2 },
      { tajuk: 'Masak kuah', teks: 'Masak adunan kacang dengan baki air, gula melaka, air asam jawa, kicap manis dan garam. Kacau sampai pekat dan berminyak sedikit.', minit: 10, petua: 'Kuah akan memekat bila sejuk — tambah air panas jika perlu.' },
      { tajuk: 'Susun', teks: 'Susun nasi impit, kentang, sayur celur, timun, tauhu, tempe dan telur atas pinggan.' },
      { tajuk: 'Hidang', teks: 'Siram kuah kacang banyak-banyak. Tabur bawang goreng dan hidang dengan keropok.' }
    ],
    versiAnak: 'Buat kuah kacang tanpa cili untuk anak. Sesuai untuk anak yang sudah dikenalkan kepada kacang tanah — kuah licin ini lebih selamat daripada kacang berbiji.',
    amaran: ['Kacang tanah ialah makanan alahan utama. Jangan beri kacang tanah berbiji kepada anak bawah 5 tahun (bahaya tercekik) — kuah yang dikisar halus sahaja.'],
    petua: ['Kuah kacang boleh dibuat banyak dan dibekukan — juga sedap untuk satay dan pecal.'],
    simpan: { peti: 2, beku: 12, panaskan: 'Bekukan kuah kacang sahaja; sayur celur tidak sesuai dibekukan.' }
  },
  {
    id: 'telur-balado',
    nama: 'Telur Balado',
    ringkasan: 'Telur rebus digoreng sampai berkulit, kemudian disalut sambal balado merah menyala — wajib di rak kedai nasi Padang.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 35,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['telur', 'sambal', 'nasi padang', 'jimat'],
    bahan: [
      {
        tajuk: 'Telur',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'telur', nota: 'rebus 10 minit, kupas' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal balado',
        bahan: [
          { qty: 15, unit: 'biji', nama: 'cili merah', nota: 'buang biji separuh' },
          { qty: 10, unit: 'biji', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong' },
          { qty: 3, unit: 'helai', nama: 'daun limau purut' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng telur', teks: 'Lap telur rebus sampai kering. Goreng dalam minyak panas sampai kulit luar keemasan dan berkedut.', minit: 5, petua: 'Tutup kuali separuh — telur kadang-kadang meletup sedikit. Toreh sedikit permukaan telur jika mahu sambal lebih meresap.' },
      { tajuk: 'Tumbuk kasar', teks: 'Tumbuk atau kisar kasar cili, bawang merah, bawang putih dan tomato. Balado sepatutnya berbutir, bukan licin.', minit: 3 },
      { tajuk: 'Tumis balado', teks: 'Panaskan minyak, tumis bahan balado dan daun limau purut atas api sederhana sampai naik minyak dan tidak berbau mentah.', minit: 10 },
      { tajuk: 'Perisa', teks: 'Masukkan gula, garam dan jus limau nipis. Rasa — perlu pedas, sedikit manis dan masam.' },
      { tajuk: 'Salut telur', teks: 'Masukkan telur, gaul perlahan sampai bersalut sambal. Hidang dengan nasi panas.' }
    ],
    versiAnak: 'Asingkan 2 biji telur goreng sebelum masuk sambal — hidang dengan kicap manis untuk anak.',
    petua: [
      'Sambal balado yang sama boleh digunakan untuk terung, kentang, udang atau ikan bilis balado.',
      NASI_PADANG
    ],
    simpan: { peti: 3, beku: 0, panaskan: 'Panaskan dalam kuali. Telur rebus tidak sesuai dibekukan.' }
  }
];
