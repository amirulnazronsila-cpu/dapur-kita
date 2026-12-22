import type { Resepi } from '../types';

// Fasa 20B: Aiskrim & Sorbet — semua TANPA mesin aiskrim, tanpa gelatin, tanpa telur mentah.
// Asas aiskrim tanpa mesin: krim putar dipukul kembang + susu pekat manis, kemudian dibekukan.
const KRIM = 'Krim putar (whipping cream, 35% lemak) — pilih yang berlogo halal. Sejukkan krim, mangkuk dan pemukul dalam peti sejuk dahulu supaya cepat kembang.';
const LEMBUT = 'Keluarkan dari peti beku 5–10 minit sebelum disenduk supaya lembut.';
const ANAK_AIS = 'Aiskrim tinggi gula & lemak — hidangan sekali-sekala. Untuk si 2 tahun, beri 2–3 sudu kecil sahaja.';

export const AISKRIM: Resepi[] = [
  {
    id: 'aiskrim-vanila',
    nama: 'Aiskrim Vanila Tanpa Mesin',
    ringkasan: 'Hanya 3 bahan: krim putar, susu pekat manis dan esen vanila. Pukul, bekukan, siap — lembut dan berkrim tanpa perlu dikacau setiap jam.',
    kategori: 'aiskrim',
    masa: 375,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['aiskrim', 'budak suka', 'tak pedas', 'buat awal'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'krim putar', nota: 'sejuk dari peti', semakHalal: true },
          { qty: 1, unit: 'tin', nama: 'susu pekat manis (395 g)', nota: 'sejuk' },
          { qty: 2, unit: 'sudu teh', nama: 'esen vanila' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul krim', teks: 'Pukul krim putar sejuk dengan pemukul elektrik kelajuan tinggi sampai kembang dan berpuncak tegak (stiff peaks).', minit: 4, petua: 'Tiada pemukul elektrik? Pemukul tangan pun boleh — 8–10 minit, bergilir dengan pasangan!' },
      { tajuk: 'Campur susu pekat', teks: 'Dalam mangkuk lain, kacau susu pekat, vanila dan garam.' },
      { tajuk: 'Kaup balik', teks: 'Masukkan 1/3 krim ke dalam susu pekat dan kacau rata. Kemudian kaup balik (fold) baki krim perlahan-lahan dengan spatula sampai tiada jalur putih.', petua: 'Jangan kacau laju — udara dalam krim yang membuat aiskrim lembut.' },
      { tajuk: 'Bekukan', teks: 'Tuang ke dalam bekas logam atau loyang roti, ratakan, tutup dengan plastik lekap yang menyentuh permukaan. Bekukan sekurang-kurangnya 6 jam atau semalaman.', minit: 360 }
    ],
    versiAnak: ANAK_AIS,
    petua: [KRIM, LEMBUT, 'Asas ini boleh jadi apa-apa perisa: Milo, durian, cendol, coklat cip, Oreo hancur, mangga — lihat resepi lain dalam kategori ini.'],
    simpan: { peti: 0, beku: 8, nota: 'Tutup rapat supaya tak berbau peti beku.' }
  },
  {
    id: 'aiskrim-milo',
    nama: 'Aiskrim Milo Dinosaur',
    ringkasan: 'Aiskrim tanpa mesin berperisa Milo pekat, dengan serbuk Milo ditabur atas dan dalam — rasa Milo Dinosaur yang boleh disenduk.',
    kategori: 'aiskrim',
    masa: 375,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['aiskrim', 'milo', 'budak suka', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'krim putar', nota: 'sejuk', semakHalal: true },
          { qty: 1, unit: 'tin', nama: 'susu pekat manis (395 g)' },
          { qty: 0.75, unit: 'cawan', nama: 'serbuk Milo', nota: '½ cawan untuk adunan, ¼ cawan untuk tabur' },
          { qty: 3, unit: 'sudu besar', nama: 'air panas' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Larutkan Milo', teks: 'Bancuh ½ cawan Milo dengan air panas jadi pes pekat. Sejukkan, kemudian kacau dengan susu pekat dan vanila.' },
      { tajuk: 'Pukul krim', teks: 'Pukul krim sejuk sampai berpuncak tegak.', minit: 4 },
      { tajuk: 'Kaup', teks: 'Kaup balik krim ke dalam campuran Milo sampai sebati.' },
      { tajuk: 'Lapis & bekukan', teks: 'Tuang separuh ke dalam bekas, tabur 2 sudu besar Milo kering, tuang baki, dan tabur baki Milo di atas. Tutup dan bekukan 6 jam.', minit: 360, petua: 'Milo kering yang ditabur jadi "ketulan rangup" — macam Milo Dinosaur sebenar.' }
    ],
    versiAnak: ANAK_AIS + ' Milo ada sedikit kafein (dari koko) — beri pada waktu siang.',
    petua: [KRIM, LEMBUT],
    simpan: { peti: 0, beku: 8 }
  },
  {
    id: 'aiskrim-durian',
    nama: 'Aiskrim Durian',
    ringkasan: 'Isi durian kampung atau Musang King dipukul bersama krim dan susu pekat — aiskrim durian lemak manis yang tak kalah dengan kedai.',
    kategori: 'aiskrim',
    masa: 380,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 8,
    tag: ['aiskrim', 'durian', 'buah', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'isi durian', nota: 'kira-kira 250 g, buang biji' },
          { qty: 0.75, unit: 'tin', nama: 'susu pekat manis', nota: 'kurangkan jika durian sangat manis' },
          { qty: 2, unit: 'cawan', nama: 'krim putar', nota: 'sejuk', semakHalal: true },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lenyek durian', teks: 'Kisar atau lenyek isi durian dengan susu pekat dan garam sampai licin.', petua: 'Biarkan sedikit ketulan durian kalau suka rasa "isi".' },
      { tajuk: 'Pukul krim', teks: 'Pukul krim sejuk sampai berpuncak tegak.', minit: 4 },
      { tajuk: 'Kaup', teks: 'Kaup balik krim ke dalam campuran durian sampai sebati.' },
      { tajuk: 'Bekukan', teks: 'Tuang ke dalam bekas bertutup rapat. Bekukan 6 jam.', minit: 360 }
    ],
    versiAnak: ANAK_AIS,
    petua: [KRIM, LEMBUT, 'Durian beku (musim habis)? Isi durian beku boleh terus dikisar.', 'Guna bekas bertutup rapat — bau durian akan "pindah" ke ais batu dan makanan lain dalam peti beku!'],
    simpan: { peti: 0, beku: 8 }
  },
  {
    id: 'aiskrim-potong',
    nama: 'Aiskrim Potong Jagung & Kacang Merah',
    ringkasan: 'Aiskrim batang santan klasik Malaysia: santan, jagung manis dan kacang merah, dimasak dengan tepung jagung lalu dibekukan dalam bekas — dipotong segi empat dan dicucuk batang.',
    kategori: 'aiskrim',
    masa: 400,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 10,
    tag: ['aiskrim', 'santan', 'jagung', 'nostalgia', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'santan pekat' },
          { qty: 1, unit: 'cawan', nama: 'susu segar' },
          { qty: 0.5, unit: 'cawan', nama: 'gula' },
          { qty: 0.25, unit: 'cawan', nama: 'susu pekat manis' },
          { qty: 3, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan ¼ cawan air' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'tin', nama: 'jagung krim (cream style)', nota: 'atau 1 cawan isi jagung rebus' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang merah kecil (azuki)', nota: 'rebus lembut & bergula, atau tin' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 10, unit: 'batang', nama: 'batang aiskrim', nota: 'kayu' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Masak adunan', teks: 'Dalam periuk, panaskan santan, susu, gula, susu pekat, garam dan daun pandan api kecil sambil dikacau — jangan sampai mendidih kuat (santan pecah minyak).', minit: 5 },
      { tajuk: 'Pekatkan', teks: 'Masukkan bancuhan tepung jagung, kacau sampai pekat seperti kastard.', minit: 3, petua: 'Tepung jagung yang membuat aiskrim potong lembut digigit, bukan keras macam ais.' },
      { tajuk: 'Isi', teks: 'Buang daun pandan. Masukkan jagung dan kacang merah. Sejukkan sepenuhnya.', minit: 30 },
      { tajuk: 'Bekukan separuh', teks: 'Tuang ke dalam bekas segi empat berlapik plastik lekap (atau bekas air batu). Bekukan 1 jam sampai separuh beku, kemudian cucuk batang aiskrim dalam barisan.', minit: 60 },
      { tajuk: 'Beku penuh & potong', teks: 'Bekukan 5 jam lagi. Angkat keseluruhan blok menggunakan plastik, potong ikut batang dengan pisau yang dicelup air panas.', minit: 300 }
    ],
    versiAnak: 'Si 5 tahun boleh pegang sendiri. Si 2 tahun: kacang merah dan jagung boleh tercekik — guna versi jagung krim sahaja.',
    petua: ['Tiada acuan? Guna cawan kertas/plastik kecil — tuang, beku 1 jam, cucuk batang.', 'Perisa lain: durian, kacang hijau, keladi, milo.'],
    simpan: { peti: 0, beku: 8, nota: 'Bungkus setiap batang dengan plastik selepas dipotong.' }
  },
  {
    id: 'aiskrim-cendol',
    nama: 'Aiskrim Cendol Gula Melaka',
    ringkasan: 'Aiskrim santan-pandan tanpa mesin dengan pusaran gula Melaka pekat dan cendol hijau di dalamnya — cendol yang boleh disenduk.',
    kategori: 'aiskrim',
    masa: 400,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['aiskrim', 'cendol', 'santan', 'gula melaka', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Sirap gula Melaka',
        bahan: [
          { qty: 150, unit: 'g', nama: 'gula melaka', nota: 'cincang' },
          { qty: 0.25, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'helai', nama: 'daun pandan' }
        ]
      },
      {
        tajuk: 'Aiskrim',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'krim putar', nota: 'sejuk', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'santan pekat', nota: 'sejuk' },
          { qty: 0.75, unit: 'tin', nama: 'susu pekat manis' },
          { qty: 1, unit: 'sudu teh', nama: 'esen pandan', nota: 'atau 2 sudu besar jus pandan pekat' },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'cendol', nota: 'beli siap atau buat sendiri, toskan betul-betul' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap gula Melaka', teks: 'Masak gula Melaka, air dan pandan sampai larut dan pekat sedikit. Tapis dan sejukkan sepenuhnya.', minit: 10, petua: 'Sirap mesti sejuk & pekat — kalau panas, aiskrim akan cair.' },
      { tajuk: 'Asas santan', teks: 'Kacau susu pekat, santan, esen pandan dan garam.' },
      { tajuk: 'Pukul & kaup', teks: 'Pukul krim sampai berpuncak tegak, kemudian kaup balik ke dalam asas santan.', minit: 4 },
      { tajuk: 'Lapis', teks: 'Tuang 1/3 adunan ke bekas, tabur 1/3 cendol dan titis sirap gula Melaka. Ulang 3 lapis. Lukis pusaran dengan lidi.' },
      { tajuk: 'Bekukan', teks: 'Tutup dan bekukan 6 jam.', minit: 360 }
    ],
    versiAnak: ANAK_AIS + ' Cendol licin boleh tercekik — potong pendek untuk si 2 tahun.',
    petua: [KRIM, LEMBUT, 'Hidang dengan sedikit kacang merah dan siraman gula Melaka tambahan.'],
    simpan: { peti: 0, beku: 6 }
  },
  {
    id: 'sorbet-mangga',
    nama: 'Sorbet Mangga Harumanis',
    ringkasan: 'Sorbet buah sebenar: mangga masak, sirap gula dan limau nipis — tiada susu, tiada krim, sangat segar. Kaedah garpu atau kisar buah beku.',
    kategori: 'aiskrim',
    masa: 260,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['sorbet', 'mangga', 'buah', 'tanpa tenusu', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 3, unit: 'biji', nama: 'mangga masak', nota: 'Harumanis atau Chokanan, kira-kira 600 g isi' },
          { qty: 0.5, unit: 'cawan', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap', teks: 'Masak gula dan air sampai gula larut. Sejukkan.', minit: 5 },
      { tajuk: 'Kisar', teks: 'Kisar isi mangga, sirap, jus limau dan garam sampai sangat licin.' },
      { tajuk: 'Bekukan & garu', teks: 'Tuang ke dalam bekas logam cetek. Bekukan. Setiap 45 minit, garu dan kacau dengan garpu untuk pecahkan hablur ais — 4 kali.', minit: 240, petua: 'Lebih banyak dikacau = lebih licin.' },
      { tajuk: 'Kaedah cepat (pilihan)', teks: 'Atau: bekukan isi mangga dadu semalaman, kemudian kisar beku-beku bersama sirap dan limau dalam pengisar kuat sampai jadi sorbet lembut. Makan segera atau bekukan 1 jam.' }
    ],
    versiAnak: 'Sangat sesuai untuk anak — buah sebenar. Untuk si 2 tahun, kurangkan gula separuh. Bayi 6 bulan+: mangga lenyek beku dalam picit makanan (feeder) baik untuk gusi tumbuh gigi.',
    petua: ['Gula bukan hanya manis — ia yang buat sorbet lembut. Kurang gula = lebih keras seperti ais.', LEMBUT],
    simpan: { peti: 0, beku: 4 }
  },
  {
    id: 'sorbet-tembikai-laici',
    nama: 'Sorbet Tembikai Laici',
    ringkasan: 'Tembikai merah dan laici dikisar dengan perahan limau dan daun pudina, dibekukan jadi sorbet merah jambu yang ringan — kira-kira 120 kcal sehidang.',
    kategori: 'aiskrim',
    masa: 250,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['sorbet', 'tembikai', 'laici', 'buah', 'tanpa tenusu', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'tembikai', nota: 'dadu, buang biji' },
          { qty: 1, unit: 'tin', nama: 'laici dalam tin', nota: 'toskan; simpan ¼ cawan sirapnya' },
          { qty: 0.25, unit: 'cawan', nama: 'gula', nota: 'atau ikut kemanisan tembikai' },
          { qty: 2, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 6, unit: 'helai', nama: 'daun pudina' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar tembikai, laici, ¼ cawan sirap laici, gula, jus limau dan pudina sampai licin. Tapis jika mahu sangat halus.' },
      { tajuk: 'Bekukan & garu', teks: 'Tuang ke bekas logam cetek. Bekukan, garu dengan garpu setiap 45 minit — 4 kali.', minit: 240 },
      { tajuk: 'Hidang', teks: 'Senduk ke dalam gelas sejuk, hias dengan sebiji laici dan daun pudina.' }
    ],
    versiAnak: 'Sesuai untuk anak. Laici utuh boleh tercekik — dikisar dalam sorbet, selamat.',
    petua: ['Tembikai banyak air — sorbet ini lebih "berais" seperti granita. Sedap juga!', 'Tuang ke acuan aiskrim batang untuk "ais krim" buah anak-anak.'],
    amaran: ['Laici & tembikai berbiji utuh: potong/buang biji untuk kanak-kanak bawah 5 tahun.'],
    simpan: { peti: 0, beku: 4 }
  },
  {
    id: 'ais-kacang',
    nama: 'Ais Kacang (ABC) di Rumah',
    ringkasan: 'Ais kisar bertimbun atas kacang merah, jagung, cendol, jeli dan cincau, disiram sirap ros, gula Melaka dan susu cair — air batu campur macam gerai, guna pengisar biasa.',
    kategori: 'aiskrim',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ais', 'pencuci mulut', 'gerai', 'budak suka', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'kacang merah', nota: 'rebus bergula, atau tin' },
          { qty: 0.5, unit: 'cawan', nama: 'jagung manis', nota: 'isi, tin atau rebus' },
          { qty: 0.5, unit: 'cawan', nama: 'cendol' },
          { qty: 0.5, unit: 'cawan', nama: 'cincau', nota: 'dadu' },
          { qty: 0.5, unit: 'cawan', nama: 'agar-agar', nota: 'warna-warni, dadu — buat sendiri', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'kacang tanah', nota: 'panggang, tumbuk kasar' }
        ]
      },
      {
        tajuk: 'Ais & siraman',
        bahan: [
          { qty: 6, unit: 'cawan', nama: 'ais batu' },
          { qty: 4, unit: 'sudu besar', nama: 'sirap ros' },
          { qty: 4, unit: 'sudu besar', nama: 'sirap gula melaka', nota: 'lihat resepi aiskrim cendol' },
          { qty: 0.5, unit: 'cawan', nama: 'susu cair' },
          { qty: 4, unit: 'sudu besar', nama: 'susu pekat manis' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Isi mangkuk', teks: 'Bahagi kacang merah, jagung, cendol, cincau dan agar-agar ke dasar 4 mangkuk.' },
      { tajuk: 'Kisar ais', teks: 'Masukkan 1–2 cawan ais batu dalam pengisar dengan 2 sudu besar air sejuk. Kisar ikut "pulse" sampai jadi ais salji halus. Ulang untuk baki ais.', petua: 'Pengisar biasa pun boleh: sikit-sikit dan "pulse". Atau bekukan air dalam bekas cetek dan garu dengan garpu.' },
      { tajuk: 'Bentuk bukit', teks: 'Timbun ais kisar tinggi atas isi, tekan sedikit dengan tangan bersarung untuk bentuk kubah.' },
      { tajuk: 'Siram', teks: 'Siram sirap ros dan gula Melaka berselang-seli, kemudian susu cair dan susu pekat. Tabur kacang tanah. Makan segera!' }
    ],
    versiAnak: 'Si 5 tahun suka! Si 2 tahun: elakkan kacang tanah tumbuk kasar dan jagung utuh (tercekik); jeli dipotong kecil.',
    petua: ['Jeli/agar-agar halal: guna serbuk agar-agar, bukan jeli gelatin.', 'Tambah aiskrim vanila di puncak untuk "ais kacang special".'],
    amaran: ['Kacang tanah — alahan & risiko tercekik bawah 5 tahun.', 'Jeli kenyal: potong kecil untuk kanak-kanak.'],
    simpan: { peti: 0, beku: 0, nota: 'Siapkan dan makan segera. Isi boleh disediakan awal dan disimpan 3 hari dalam peti sejuk.' }
  },
  {
    id: 'panna-cotta-agar',
    nama: 'Panna Cotta Agar-agar & Sos Strawberi',
    ringkasan: 'Puding krim Itali yang lembut bergoyang — gelatin babi/lembu diganti serbuk agar-agar, dihidang dengan sos strawberi segar.',
    kategori: 'aiskrim',
    negara: 'it',
    masa: 150,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['puding', 'pencuci mulut', 'strawberi', 'tak pedas'],
    tukarHalal: [{ asal: 'Gelatin (biasanya dari babi)', ganti: 'Serbuk agar-agar' }],
    bahan: [
      {
        tajuk: 'Panna cotta',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'krim masakan', nota: 'atau krim putar', semakHalal: true },
          { qty: 1.5, unit: 'cawan', nama: 'susu segar' },
          { qty: 0.33, unit: 'cawan', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk agar-agar', nota: 'kira-kira 3 g — bukan agar-agar jalur' },
          { qty: 1.5, unit: 'sudu teh', nama: 'esen vanila' }
        ]
      },
      {
        tajuk: 'Sos strawberi',
        bahan: [
          { qty: 250, unit: 'g', nama: 'strawberi', nota: 'potong kecil' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Larutkan agar-agar', teks: 'Dalam periuk, tabur serbuk agar-agar ke dalam susu sejuk dan kacau sampai tiada ketul. Biar 5 minit.', minit: 5 },
      { tajuk: 'Didihkan', teks: 'Masukkan krim dan gula. Didihkan sambil dikacau, kemudian reneh 2 minit (agar-agar mesti mendidih untuk menjadi).', minit: 3, petua: 'Agar-agar set pada suhu bilik dan lebih "pejal" dari gelatin — jangan lebih dari 1 sudu teh untuk tekstur lembut.' },
      { tajuk: 'Tuang', teks: 'Tutup api, kacau masuk vanila. Tuang ke dalam 6 gelas atau ramekin. Biar sejuk, kemudian peti sejuk 2 jam.', minit: 120 },
      { tajuk: 'Sos strawberi', teks: 'Masak strawberi, gula dan jus lemon api sederhana sampai lembut dan bersirap. Sejukkan.', minit: 8 },
      { tajuk: 'Hidang', teks: 'Sudukan sos strawberi atas panna cotta sejuk.' }
    ],
    versiAnak: 'Lembut dan mudah ditelan — sesuai untuk si 2 dan 5 tahun. Kurangkan gula untuk bahagian anak.',
    petua: ['Ganti sos strawberi dengan mangga lenyek atau sirap gula Melaka untuk versi tempatan.'],
    simpan: { peti: 3, beku: 0 }
  },
  {
    id: 'tiramisu-tanpa-alkohol',
    nama: 'Tiramisu Tanpa Alkohol & Tanpa Telur Mentah',
    ringkasan: 'Lapisan biskut sponge ladyfinger dicelup kopi, krim keju mascarpone (atau krim keju biasa) yang dipukul dengan krim putar, dan serbuk koko — tanpa marsala, rum atau telur mentah.',
    kategori: 'aiskrim',
    negara: 'it',
    masa: 270,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['kopi', 'pencuci mulut', 'kek', 'buat awal', 'tak pedas'],
    tukarHalal: [
      { asal: 'Wain Marsala / rum / likur kopi', ganti: 'Kopi pekat + sedikit esen vanila' },
      { asal: 'Kuning telur mentah dalam krim', ganti: 'Krim putar + susu pekat' }
    ],
    bahan: [
      {
        tajuk: 'Krim',
        bahan: [
          { qty: 250, unit: 'g', nama: 'keju mascarpone', nota: 'atau krim keju biasa (cream cheese), suhu bilik', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'susu pekat manis' },
          { qty: 1, unit: 'sudu teh', nama: 'esen vanila' },
          { qty: 1.5, unit: 'cawan', nama: 'krim putar', nota: 'sejuk', semakHalal: true }
        ]
      },
      {
        tajuk: 'Lapisan',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'kopi segera', nota: 'atau 1½ cawan kopi O pekat' },
          { qty: 1.5, unit: 'cawan', nama: 'air panas', nota: 'larutkan kopi, kemudian sejukkan' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 24, unit: 'keping', nama: 'biskut ladyfinger (savoiardi)', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'serbuk koko', nota: 'untuk tabur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Krim keju', teks: 'Pukul mascarpone/krim keju dengan susu pekat dan vanila sampai licin tanpa ketul.', minit: 2 },
      { tajuk: 'Krim putar', teks: 'Dalam mangkuk lain, pukul krim putar sampai berpuncak lembut-tegak. Kaup balik ke dalam krim keju.', minit: 4 },
      { tajuk: 'Celup biskut', teks: 'Kacau gula dalam kopi. Celup setiap biskut ladyfinger 1–2 saat sahaja (setiap sisi) dan susun dalam bekas 20×20 cm.', petua: 'Celup sekejap! Biskut akan terus menyerap — kalau lama, tiramisu jadi lembik berair.' },
      { tajuk: 'Lapis', teks: 'Ratakan separuh krim atas biskut. Ulang lapisan biskut dicelup dan baki krim.' },
      { tajuk: 'Rehatkan', teks: 'Tutup dan simpan dalam peti sejuk sekurang-kurangnya 4 jam atau semalaman. Tabur serbuk koko melalui penapis sejurus sebelum dihidang.', minit: 240 }
    ],
    versiAnak: 'Mengandungi kafein dari kopi — bukan untuk si 2 tahun. Untuk si 5 tahun, buat bekas kecil berasingan dengan biskut dicelup susu coklat (Milo) dan bukan kopi.',
    petua: ['Ladyfinger tiada? Guna kek span (sponge) yang dihiris nipis.', 'Mascarpone mahal — krim keju biasa + krim putar memberi hasil hampir sama.'],
    amaran: ['Mengandungi kafein (kopi) — tidak sesuai untuk kanak-kanak kecil.'],
    simpan: { peti: 3, beku: 4 }
  }
];
