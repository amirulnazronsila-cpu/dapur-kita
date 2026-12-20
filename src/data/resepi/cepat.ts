import type { Resepi } from '../types';

// Cepat & Mudah (bahagian 1): siap 20 minit, satu periuk dan periuk nasi.
// Untuk hari-hari penat — bayi baru lahir, dua budak kecil, tenaga tinggal sikit.
// Belacan, sardin tin, sos tiram, stok kiub & keju: semak logo halal JAKIM ketika membeli.

export const CEPAT: Resepi[] = [
  // ------------------------------------------------------------ SIAP 20 MINIT
  {
    id: 'kangkung-goreng-belacan',
    nama: 'Kangkung Goreng Belacan',
    ringkasan: 'Sayur paling laju di dapur Malaysia — api besar, 3 minit dalam kuali, terus ke pinggan.',
    kategori: 'cepat',
    cara: ['20-minit'],
    masa: 10,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['sayur', 'kangkung', 'belacan', 'cepat', 'goreng'],
    simpan: { peti: 1, beku: 0, panaskan: 'Paling sedap dimakan terus. Baki: panaskan sekejap dalam kuali.', nota: 'Sayur hijau cepat layu dan berair — masak secukup makan.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'ikat', nama: 'kangkung', nota: 'potong 2 jari, asingkan batang & daun' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 5, unit: 'biji', nama: 'cili padi', nota: 'kurangkan ikut selera' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'bakar sekejap', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam 5 minit, pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { nama: 'garam', nota: 'secubit' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk rempah', teks: 'Tumbuk atau kisar kasar bawang merah, bawang putih, cili padi, belacan dan udang kering.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak dengan api besar. Tumis bahan tumbuk sampai naik bau, kira-kira 1 minit.', minit: 1 },
      { tajuk: 'Masuk batang dahulu', teks: 'Masukkan batang kangkung, kacau 1 minit. Kemudian daun, gula dan garam. Kacau cepat sampai daun baru layu.', minit: 2, petua: 'Jangan tutup kuali — kangkung jadi hitam dan berair.' },
      { tajuk: 'Hidang', teks: 'Angkat terus. Makan dengan nasi panas dan telur goreng.' }
    ],
    petua: ['Cuci dan potong kangkung malam sebelumnya, simpan dalam bekas berlapik tisu dalam peti — esok tinggal goreng.'],
    versiAnak: 'Asingkan sedikit kangkung sebelum masuk cili padi: tumis dengan bawang putih dan sedikit kicap. Potong pendek untuk si 2 tahun.'
  },
  {
    id: 'sardin-tumis-bawang',
    nama: 'Sardin Tumis Bawang',
    ringkasan: 'Lauk "tin dalam almari" — bila peti sejuk kosong dan semua orang lapar. 15 minit siap.',
    kategori: 'cepat',
    cara: ['20-minit'],
    masa: 15,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['sardin', 'ikan', 'tin', 'lauk cepat', 'roti'],
    simpan: { peti: 2, beku: 0, panaskan: 'Panaskan dalam kuali dengan sedikit air.', nota: 'Pindahkan baki ke bekas kaca — jangan simpan dalam tin yang sudah dibuka.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'tin', nama: 'sardin dalam sos tomato (425 g)', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong dadu' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan sardin', teks: 'Keluarkan sardin dari tin. Buang tulang tengah jika mahu (untuk anak), belah dua. Simpan sosnya.' },
      { tajuk: 'Tumis', teks: 'Tumis bawang putih dan separuh bawang besar sampai layu.', minit: 3 },
      { tajuk: 'Masak', teks: 'Masukkan sos tin, tomato, cili dan gula. Biar mendidih, kemudian masukkan sardin. Kacau perlahan supaya tidak hancur.', minit: 5 },
      { tajuk: 'Siapkan', teks: 'Masukkan baki bawang besar dan perahan limau. Kacau sekali, tutup api. Bawang masih rangup sedikit.', minit: 1 }
    ],
    petua: ['Sedap juga sebagai inti roti atau sandwic untuk sarapan esok.', 'Simpan 2–3 tin sardin di almari sebagai "lauk kecemasan".'],
    versiAnak: 'Buang tulang tengah dan asingkan sebelum masuk cili. Sardin kaya kalsium dan omega-3 — bagus untuk ibu menyusu juga.'
  },
  {
    id: 'tauhu-goreng-kicap',
    nama: 'Tauhu Goreng Kuah Kicap',
    ringkasan: 'Tauhu rangup luar, lembut dalam, disiram kuah kicap bawang. Murah, cepat, protein.',
    kategori: 'cepat',
    cara: ['20-minit'],
    masa: 20,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['tauhu', 'kicap', 'vegetarian', 'lauk cepat'],
    simpan: { peti: 2, beku: 0, panaskan: 'Panaskan dalam air fryer 180°C, 4 minit supaya rangup semula. Kuah panaskan berasingan.' },
    bahan: [
      {
        tajuk: 'Tauhu',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'tauhu keras', nota: 'potong 8, tos airnya' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { nama: 'garam', nota: 'secubit' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk goreng' }
        ]
      },
      {
        tajuk: 'Kuah kicap',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Salut tauhu', teks: 'Lap tauhu dengan tisu sampai kering. Gaul dengan tepung jagung dan garam.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas sampai keperangan semua sisi. Angkat, toskan.', minit: 8, petua: 'Tauhu kering = kurang percikan minyak. Tutup kuali separuh jika ada anak di dapur.' },
      { tajuk: 'Buat kuah', teks: 'Buang minyak, tinggal 1 sudu. Tumis bawang putih dan bawang besar. Masuk kicap, sos tiram dan air. Biar mendidih dan pekat sedikit.', minit: 4 },
      { tajuk: 'Hidang', teks: 'Susun tauhu, siram kuah, tabur daun bawang dan cili.' }
    ],
    petua: ['Malas goreng? Masak tauhu bersalut tepung dalam air fryer 200°C, 12 minit, sapu sedikit minyak.'],
    versiAnak: 'Tauhu lembut sesuai untuk si 2 tahun — potong kiub kecil, kuah tanpa cili.'
  },
  {
    id: 'mi-kuah-telur',
    nama: 'Mi Kuah Telur & Sayur',
    ringkasan: 'Semangkuk mi panas berkuah, telur separa masak dan sawi — makan malam 15 minit bila semua orang penat.',
    kategori: 'cepat',
    cara: ['20-minit', 'satu-periuk'],
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'telur', 'sup', 'sawi', 'satu periuk'],
    simpan: { peti: 2, beku: 0, panaskan: 'Simpan kuah sahaja; mi direbus baru waktu makan.', nota: 'Mi yang direndam dalam kuah semalaman jadi kembang dan lembik.' },
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'mi kuning', nota: 'atau 4 keping mi kering' },
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 6, unit: 'cawan', nama: 'stok ayam', nota: 'atau air + 1 kiub stok', semakHalal: true },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'hiris' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'potong' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'hiris nipis' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin' },
          { nama: 'lada putih', nota: 'secubit' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng', nota: 'taburan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Dalam periuk, tumis bawang putih dan halia dengan minyak sampai wangi.', minit: 1 },
      { tajuk: 'Didihkan kuah', teks: 'Masukkan stok ayam, kicap dan lada putih. Biar mendidih. Masukkan lobak merah.', minit: 5 },
      { tajuk: 'Masak mi & telur', teks: 'Masukkan mi. Pecahkan telur satu-satu ke dalam kuah yang mendidih perlahan — jangan kacau. Tutup 3 minit.', minit: 3, petua: 'Telur untuk anak: biar 5 minit sampai kuning masak penuh.' },
      { tajuk: 'Sayur', teks: 'Masukkan sawi, masak 1 minit. Cedok ke mangkuk, tabur bawang goreng.', minit: 1 }
    ],
    petua: ['Ada baki ayam rebus atau bebola daging dalam peti beku? Masukkan bersama kuah.', 'Guna stok ayam buatan sendiri dari peti beku — rasa jauh lebih sedap.'],
    versiAnak: 'Potong mi pendek dengan gunting untuk si 2 tahun. Telur mesti masak penuh untuk kanak-kanak.'
  },
  {
    id: 'ayam-kicap-cepat',
    nama: 'Ayam Masak Kicap Cepat',
    ringkasan: 'Isi peha ayam dipotong kecil supaya masak dalam 15 minit. Lauk kegemaran budak-budak.',
    kategori: 'cepat',
    cara: ['20-minit', 'bekal'],
    masa: 20,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['ayam', 'kicap', 'lauk cepat', 'bekal'],
    simpan: { peti: 3, beku: 8, panaskan: 'Panaskan dalam kuali atau microwave sampai berasap panas di tengah.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi peha ayam', nota: 'potong sebesar ibu jari' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { nama: 'garam', nota: 'secubit' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'cincang' },
          { qty: 4, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 8' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan kunyit dan garam.', petua: 'Pagi tadi sempat? Perap dan simpan dalam peti — petang terus masak.' },
      { tajuk: 'Goreng separuh', teks: 'Goreng ayam dalam minyak panas sampai berubah warna keperangan, kira-kira 6 minit. Ketepikan ke tepi kuali.', minit: 6 },
      { tajuk: 'Tumis', teks: 'Di ruang kosong kuali, tumis bawang putih, halia dan bawang besar sampai layu.', minit: 2 },
      { tajuk: 'Masak kuah', teks: 'Masukkan kicap, sos tiram dan air. Gaul dengan ayam, masak api sederhana sampai kuah pekat dan berkilat.', minit: 6 },
      { tajuk: 'Siap', teks: 'Masukkan tomato dan cili, kacau 1 minit. Pastikan ayam tidak merah di tengah.', minit: 1 }
    ],
    petua: ['Masak 2 kali ganda: separuh makan malam ini, separuh bekukan untuk minggu depan.'],
    versiAnak: 'Asingkan sebelum masuk cili. Potong lagi kecil untuk si 2 tahun. Sesuai untuk bekal tadika dengan nasi.'
  },

  // ------------------------------------------------------------ SATU PERIUK
  {
    id: 'makaroni-sup-ayam',
    nama: 'Makaroni Sup Ayam',
    ringkasan: 'Makaroni, ayam dan sayur dalam sup jernih yang suam — makanan selesa untuk satu keluarga, satu periuk.',
    kategori: 'cepat',
    cara: ['satu-periuk'],
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['makaroni', 'sup', 'ayam', 'satu periuk', 'anak'],
    simpan: { peti: 3, beku: 8, panaskan: 'Tambah sedikit air — makaroni menyerap kuah dalam peti.', nota: 'Untuk dibekukan, simpan sup tanpa makaroni; rebus makaroni baru bila nak makan.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'ayam', nota: 'potong kecil, atau isi dada' },
          { qty: 2, unit: 'cawan', nama: 'makaroni siku' },
          { qty: 8, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong dadu' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'ketuk' },
          { qty: 1, unit: 'sudu besar', nama: 'rempah sup', nota: 'bunga lawang, kayu manis, buah pelaga' },
          { qty: 2, unit: 'biji', nama: 'kentang', nota: 'potong dadu' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'potong dadu' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 8' },
          { qty: 1, unit: 'batang', nama: 'daun sup & daun bawang', nota: 'hiris' },
          { nama: 'garam & lada putih', nota: 'secukup rasa' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis rempah', teks: 'Dalam periuk besar, tumis rempah sup, bawang putih, halia dan bawang besar sampai wangi.', minit: 2 },
      { tajuk: 'Rebus ayam', teks: 'Masukkan ayam dan air. Biar mendidih, buang buih di permukaan. Masak api sederhana.', minit: 15 },
      { tajuk: 'Sayur & makaroni', teks: 'Masukkan kentang, lobak merah dan makaroni. Kacau sekali-sekala supaya makaroni tidak melekat di dasar.', minit: 10 },
      { tajuk: 'Perasakan', teks: 'Masukkan tomato, garam dan lada putih. Masak 2 minit. Tutup api, tabur daun sup dan daun bawang.', minit: 2 }
    ],
    petua: ['Buang rempah sup (bunga lawang, kayu manis) sebelum hidang kepada anak kecil.'],
    versiAnak: 'Sesuai untuk si 2 tahun: lenyek kentang dan lobak sedikit dengan sudu, carik ayam halus. Rasa garam sedikit sahaja dahulu, dewasa tambah sendiri.'
  },
  {
    id: 'spageti-satu-periuk',
    nama: 'Spageti Ayam Satu Periuk',
    ringkasan: 'Spageti dimasak terus dalam sos tomato — tak perlu rebus berasingan, tak perlu toskan, satu periuk dibasuh.',
    kategori: 'cepat',
    cara: ['satu-periuk', 'bekal'],
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['spageti', 'pasta', 'ayam', 'tomato', 'satu periuk', 'bekal'],
    simpan: { peti: 3, beku: 8, panaskan: 'Tambah 2–3 sudu air, panaskan dalam kuali atau microwave.' },
    bahan: [
      {
        bahan: [
          { qty: 250, unit: 'g', nama: 'spageti', nota: 'patah dua jika periuk kecil' },
          { qty: 300, unit: 'g', nama: 'ayam cincang', nota: 'atau isi ayam potong dadu' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'tin', nama: 'tomato hancur (400 g)' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 3, unit: 'cawan', nama: 'air panas' },
          { qty: 1, unit: 'sudu teh', nama: 'oregano kering', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { nama: 'garam & lada hitam', nota: 'secukup rasa' },
          { qty: 1, unit: 'cawan', nama: 'bayam atau brokoli', nota: 'potong kecil' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun atau minyak masak' },
          { qty: 0.5, unit: 'cawan', nama: 'keju cheddar parut', nota: 'pilihan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Dalam periuk lebar, tumis bawang besar dan bawang putih sampai layu. Masukkan ayam, masak sampai berubah warna.', minit: 6 },
      { tajuk: 'Sos', teks: 'Masukkan tomato hancur, sos tomato, oregano, gula, garam dan air panas. Biar mendidih.', minit: 3 },
      { tajuk: 'Masak spageti dalam sos', teks: 'Masukkan spageti, tekan supaya tenggelam. Masak api sederhana dengan tutup separuh. Kacau setiap 2–3 minit supaya tidak melekat.', minit: 12, petua: 'Sos terlalu pekat sebelum spageti lembut? Tambah ½ cawan air panas.' },
      { tajuk: 'Sayur & keju', teks: 'Masukkan bayam, kacau sampai layu. Tabur keju dan tutup api.', minit: 2 }
    ],
    petua: ['Ayam cincang boleh diganti dengan bebola daging dari peti beku.'],
    versiAnak: 'Potong spageti pendek untuk si 2 tahun. Untuk bekal, isi dalam bekas termos supaya suam sampai waktu rehat.'
  },
  {
    id: 'ayam-kentang-kicap',
    nama: 'Ayam & Kentang Masak Kicap Satu Periuk',
    ringkasan: 'Lauk lengkap — ayam, kentang, lobak — dalam satu periuk. Masak lebih, bekukan separuh.',
    kategori: 'cepat',
    cara: ['satu-periuk', 'borong'],
    masa: 45,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 6,
    tag: ['ayam', 'kentang', 'kicap', 'satu periuk', 'masak borong'],
    simpan: { peti: 3, beku: 8, panaskan: 'Cairkan dalam peti sejuk semalaman, panaskan dalam periuk sampai mendidih.', nota: 'Kentang jadi sedikit lembik selepas beku — rasa tetap sedap.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.2 kg)', nota: 'potong 12' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'potong serong' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 6, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { nama: 'lada hitam', nota: 'secubit' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Dalam periuk, tumis kayu manis, bunga lawang, bawang putih, halia dan bawang besar sampai layu.', minit: 3 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam, gaul sampai berubah warna.', minit: 5 },
      { tajuk: 'Kuah', teks: 'Masukkan kicap manis, kicap masin dan air. Biar mendidih, kemudian masukkan kentang dan lobak merah.', minit: 2 },
      { tajuk: 'Reneh', teks: 'Tutup, masak api perlahan sampai kentang empuk dan kuah pekat. Kacau sekali-sekala.', minit: 25, petua: 'Masa reneh ini — boleh pergi susukan baby. Set pemasa.' },
      { tajuk: 'Rasa', teks: 'Rasa, tambah lada hitam. Buang kayu manis dan bunga lawang sebelum hidang kepada anak.' }
    ],
    petua: ['Bahagikan ke bekas 1 kali makan sebelum letak di meja — mudah dibekukan terus.'],
    versiAnak: 'Lenyek kentang dalam kuah untuk si 2 tahun, carik ayam dan buang tulang.'
  },

  // ------------------------------------------------------------ PERIUK NASI
  {
    id: 'nasi-ayam-periuk-nasi',
    nama: 'Nasi Ayam Periuk Nasi',
    ringkasan: 'Beras, ayam berperap dan rempah masuk periuk nasi, tekan butang. 40 minit kemudian nasi ayam wangi siap.',
    kategori: 'cepat',
    cara: ['periuk-nasi', 'bekal'],
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['nasi ayam', 'periuk nasi', 'rice cooker', 'bekal'],
    simpan: { peti: 1, beku: 4, panaskan: 'Percik sedikit air, tutup, panaskan sampai berasap panas.', nota: 'Sejukkan nasi dalam 1 jam dan terus masuk peti — nasi yang dibiar lama di suhu bilik boleh menyebabkan keracunan makanan.' },
    bahan: [
      {
        tajuk: 'Ayam perap',
        bahan: [
          { qty: 4, unit: 'ketul', nama: 'peha ayam', nota: 'bertulang atau isi, kelar' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' },
          { nama: 'lada putih', nota: 'secubit' }
        ]
      },
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras', nota: 'cawan periuk nasi, basuh' },
          { qty: 2.25, unit: 'cawan', nama: 'stok ayam', nota: 'atau air + 1 kiub stok', semakHalal: true },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'cincang' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'sudu besar', nama: 'marjerin atau minyak masak' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hidangan',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris' },
          { nama: 'sos cili nasi ayam', nota: 'untuk dewasa' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap ayam', teks: 'Gaul ayam dengan bahan perap. Biar 15 minit, atau semalaman dalam peti.' },
      { tajuk: 'Tumis bawang', teks: 'Tumis bawang putih dan halia dengan marjerin sampai wangi (boleh terus dalam periuk nasi jika ada fungsi "cook" panas, atau kuali kecil).', minit: 2 },
      { tajuk: 'Masuk periuk nasi', teks: 'Masukkan beras, tumisan bawang, stok ayam, garam dan pandan dalam periuk nasi. Kacau. Susun ayam di atas beras — kulit menghadap atas.' },
      { tajuk: 'Tekan butang', teks: 'Masak seperti biasa. Bila butang naik ke "warm", biar 10 minit lagi tanpa buka penutup.', minit: 40 },
      { tajuk: 'Pastikan masak', teks: 'Cucuk bahagian paling tebal ayam — air yang keluar mesti jernih, bukan merah jambu. Jika belum, tekan "cook" sekali lagi 10 minit.', petua: 'Ayam yang terlalu tebal: guna isi peha atau belah dua supaya masak sekata.' },
      { tajuk: 'Hidang', teks: 'Angkat ayam, hiris. Gemburkan nasi. Hidang dengan timun dan sos cili.' }
    ],
    petua: ['Tambah 1 cawan stok untuk setiap cawan beras tambahan, dan ¼ cawan lebih untuk air dari ayam.'],
    versiAnak: 'Nasi ayam ini tidak pedas — terus sesuai untuk anak. Carik ayam kecil-kecil, buang tulang dan kulit untuk si 2 tahun.'
  },
  {
    id: 'nasi-tomato-periuk-nasi',
    nama: 'Nasi Tomato Periuk Nasi',
    ringkasan: 'Nasi merah jambu yang wangi rempah — tak perlu periuk besar. Padan dengan ayam masak merah dari peti beku.',
    kategori: 'cepat',
    cara: ['periuk-nasi'],
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['nasi tomato', 'periuk nasi', 'rice cooker', 'kenduri'],
    simpan: { peti: 1, beku: 4, panaskan: 'Percik sedikit air, tutup, panaskan sampai berasap panas.', nota: 'Sejukkan nasi dalam 1 jam dan terus masuk peti.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras basmathi', nota: 'basuh, rendam 15 minit' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'cawan', nama: 'susu cair', nota: 'atau santan' },
          { qty: 4, unit: 'sudu besar', nama: 'sos tomato' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong dadu' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'rempah empat sekawan', nota: 'kayu manis, bunga lawang, cengkih, buah pelaga' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi atau marjerin', semakHalal: true },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'kismis & daun ketumbar', nota: 'taburan, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Dalam kuali kecil, tumis rempah empat sekawan, bawang besar, bawang putih dan halia dengan minyak sapi sampai keemasan.', minit: 4 },
      { tajuk: 'Masukkan tomato', teks: 'Masukkan sos tomato dan tomato dadu, kacau 1 minit.', minit: 1 },
      { tajuk: 'Periuk nasi', teks: 'Masukkan beras, tumisan, air, susu cair, garam dan pandan dalam periuk nasi. Kacau rata. Tekan butang masak.', minit: 30 },
      { tajuk: 'Rehat & gemburkan', teks: 'Bila siap, biar 10 minit tanpa buka. Gemburkan dengan senduk. Tabur kismis dan daun ketumbar.' }
    ],
    petua: ['Masak ayam masak merah 2 kali ganda pada hujung minggu, bekukan — malam penat cuma masak nasi tomato ini.'],
    versiAnak: 'Buang rempah keras (bunga lawang, cengkih) sebelum cedok untuk anak — bahaya tercekik.'
  },
  {
    id: 'bubur-ayam-periuk-nasi',
    nama: 'Bubur Ayam Periuk Nasi',
    ringkasan: 'Masukkan sebelum tidur dengan pemasa, atau pagi sebelum mandikan anak — bubur lembut untuk seisi rumah.',
    kategori: 'cepat',
    cara: ['periuk-nasi'],
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['bubur', 'ayam', 'periuk nasi', 'rice cooker', 'demam', 'berpantang'],
    simpan: { peti: 2, beku: 4, panaskan: 'Bubur memekat dalam peti — tambah air atau stok, kacau sambil panaskan sampai mendidih.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'beras', nota: 'cawan periuk nasi, basuh' },
          { qty: 7, unit: 'cawan', nama: 'air' },
          { qty: 300, unit: 'g', nama: 'isi dada atau peha ayam', nota: 'seketul besar' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'hiris halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'kiub', nama: 'stok ayam', nota: 'atau garam secukup rasa', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'parut halus, pilihan' }
        ]
      },
      {
        tajuk: 'Taburan',
        bahan: [
          { nama: 'daun bawang & daun sup', nota: 'hiris' },
          { nama: 'bawang goreng' },
          { nama: 'lada putih & kicap masin', nota: 'untuk dewasa' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masuk semua', teks: 'Masukkan beras, air, ayam (seketul), halia, bawang putih, kiub stok dan lobak merah ke dalam periuk nasi.' },
      { tajuk: 'Mod bubur', teks: 'Pilih fungsi "porridge/congee". Tiada fungsi itu? Tekan "cook" — bila naik ke "warm", kacau dan tekan "cook" sekali lagi.', minit: 60, petua: 'Jangan isi lebih daripada separuh periuk — bubur mudah melimpah.' },
      { tajuk: 'Carik ayam', teks: 'Keluarkan ayam, carik dengan dua garfu. Masukkan semula, kacau.' },
      { tajuk: 'Hidang', teks: 'Cedok ke mangkuk. Tabur daun bawang, bawang goreng, dan lada putih untuk dewasa.' }
    ],
    petua: ['Banyak periuk nasi ada pemasa: isi pada malam, set siap pukul 7 pagi.', 'Sesuai untuk ibu berpantang dan anak yang kurang sihat.'],
    versiAnak: 'Untuk si 2 tahun: sejukkan, jangan tabur lada. Ini juga sesuai untuk bayi 9 bulan+ jika tanpa kiub stok dan garam — asingkan sebelum perasakan.'
  },
  {
    id: 'kek-pisang-periuk-nasi',
    nama: 'Kek Pisang Periuk Nasi',
    ringkasan: 'Pisang terlebih masak jadi kek lembap — tanpa ketuhar, cuma periuk nasi. Snek petang dan bekal.',
    kategori: 'cepat',
    cara: ['periuk-nasi', 'bekal'],
    masa: 70,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['kek', 'pisang', 'periuk nasi', 'rice cooker', 'snek', 'bekal', 'manis'],
    simpan: { peti: 5, beku: 8, panaskan: 'Makan suhu bilik. Dari peti beku: biar cair 1 jam, atau microwave 20 saat sekeping.', nota: 'Tahan 2 hari di suhu bilik dalam bekas bertutup.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'pisang emas atau berangan', nota: 'masak ranum, lenyek' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 0.5, unit: 'cawan', nama: 'gula perang' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak jagung', nota: 'atau mentega cair' },
          { qty: 1.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { nama: 'garam', nota: 'secubit' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan periuk', teks: 'Sapu minyak pada dalam periuk nasi, alas dasarnya dengan kertas minyak yang dipotong bulat.' },
      { tajuk: 'Adunan basah', teks: 'Pukul telur dan gula dengan senduk sampai larut. Masukkan pisang lenyek, minyak dan vanila.' },
      { tajuk: 'Adunan kering', teks: 'Ayak tepung, soda, serbuk penaik dan garam ke dalam adunan. Gaul perlahan sampai sebati sahaja — jangan kacau lama.' },
      { tajuk: 'Masak', teks: 'Tuang ke periuk nasi. Tekan "cook". Bila naik ke "warm", tunggu 10 minit, tekan "cook" semula. Ulang 3–4 kali.', minit: 50, petua: 'Periuk nasi berfungsi "cake": guna terus, kira-kira 50 minit.' },
      { tajuk: 'Uji', teks: 'Cucuk lidi di tengah — keluar bersih bermakna siap. Terbalikkan ke rak, sejukkan sebelum potong.' }
    ],
    petua: ['Pisang berbintik hitam paling manis — kurangkan gula jika pisang sangat masak.', 'Potong dan bekukan sekeping-sekeping dalam plastik — terus masuk bekal pagi esok, cair sendiri sebelum rehat.'],
    versiAnak: 'Tiada kacang — selamat untuk kebanyakan tadika. Tidak sesuai untuk bayi bawah 1 tahun kerana gula.'
  }
];
