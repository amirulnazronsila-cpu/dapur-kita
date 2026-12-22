import type { Resepi } from '../types';

// Fasa 24A: tambahan Korea. Tiada soju, mirin atau cheongju; gochujang & kimchi mesti berlogo halal.
const GOCHUJANG = 'Gochujang biasa selalu mengandungi alkohol (tertulis 주정 atau "ethanol/spirit") sebagai pengawet. Beli yang berlogo halal JAKIM atau MUI.';
const KIMCHI = 'Kimchi mengandungi sos ikan atau udang masin, dan sesetengahnya alkohol — pilih yang berlogo halal. Alahan: ikan & krustasea.';

export const KOREA_24: Resepi[] = [
  {
    id: 'kimbap',
    nama: 'Kimbap Daging',
    ringkasan: 'Nasi berminyak bijan digulung dalam rumpai laut dengan daging kicap, telur, lobak, bayam dan jeruk lobak kuning buatan sendiri. Bekal paling popular di Korea.',
    kategori: 'korea',
    negara: 'kr',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['nasi', 'daging', 'bekal', 'piknik', 'budak suka', 'masak dengan anak'],
    simpan: { peti: 1, beku: 0, panaskan: 'Celup hirisan dalam telur dan goreng sekejap supaya nasi lembut semula.', nota: 'Nasi mengeras dalam peti — terbaik dimakan pada hari yang sama. Jangan biar lebih 2 jam pada suhu bilik.' },
    bahan: [
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras sushi atau beras bulir pendek', nota: 'dimasak, sedikit keras' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 250, unit: 'g', nama: 'daging kisar', nota: 'atau hirisan nipis' },
          { qty: 1.5, unit: 'sudu besar', nama: 'kicap' },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'dadar tebal, potong jalur' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris batang mancis & tumis' },
          { qty: 150, unit: 'g', nama: 'bayam', nota: 'celur & perah kering' },
          { qty: 6, unit: 'helai', nama: 'nori besar' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'sangai' }
        ]
      },
      {
        tajuk: 'Jeruk lobak kuning (danmuji) segera',
        bahan: [
          { qty: 200, unit: 'g', nama: 'lobak putih', nota: 'potong jalur panjang' },
          { qty: 0.25, unit: 'cawan', nama: 'cuka', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Jeruk lobak', teks: 'Panaskan cuka, gula, garam dan kunyit dengan 3 sudu besar air sehingga gula larut. Tuang atas lobak dan biar sekurang-kurangnya 30 minit.', minit: 30 },
      { tajuk: 'Nasi', teks: 'Gaul nasi panas dengan minyak bijan dan garam. Biar suam.' },
      { tajuk: 'Daging', teks: 'Tumis daging dengan bawang putih, kicap dan gula sehingga masak penuh dan kering.', minit: 8, petua: 'Inti mesti kering. Inti berair mengoyakkan nori.' },
      { tajuk: 'Susun', teks: 'Letak nori atas tikar buluh (atau kain bersih beralas plastik). Ratakan nasi nipis, tinggalkan 3 cm di hujung. Susun semua inti sebaris di bahagian bawah.' },
      { tajuk: 'Gulung', teks: 'Gulung ketat sambil menekan inti ke dalam. Lembapkan hujung nori dengan air supaya melekat.', minit: 15 },
      { tajuk: 'Potong', teks: 'Sapu sedikit minyak bijan, tabur bijan. Potong setebal 1.5 cm dengan pisau berminyak.' }
    ],
    versiAnak: 'Buat "kimbap budak" dengan nori dipotong 4 supaya muat sesuap. Untuk si 2 tahun, gunting kecil — nori yang basah boleh melekat di lelangit.',
    petua: ['Ganti daging dengan tuna mayonis untuk versi cepat.', 'Tiada tikar buluh? Tuala dapur bersih yang dibalut plastik pun boleh.'],
    amaran: ['Telur, soya & bijan — alahan makanan.']
  },
  {
    id: 'nasi-goreng-kimchi',
    nama: 'Nasi Goreng Kimchi (Kimchi Bokkeumbap)',
    ringkasan: 'Nasi semalam digoreng dengan kimchi masam, ayam dan sedikit gochujang, kemudian ditutup telur mata. Siap dalam 20 minit.',
    kategori: 'korea',
    negara: 'kr',
    masa: 20,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 3,
    tag: ['nasi', 'kimchi', 'cepat', 'telur', 'satu kuali'],
    tukarHalal: [{ asal: 'Bacon babi atau Spam', ganti: 'Isi ayam dadu (atau sosej ayam halal)' }],
    simpan: { peti: 1, beku: 4, panaskan: 'Kuali atau microwave sehingga panas berasap.', nota: 'Goreng telur segar ketika hendak makan.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'nasi putih', nota: 'nasi semalam yang disimpan dalam peti' },
          { qty: 1, unit: 'cawan', nama: 'kimchi', nota: 'potong kecil', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'jus kimchi', nota: 'pilihan' },
          { qty: 200, unit: 'g', nama: 'isi ayam', nota: 'dadu kecil' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'gochujang', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'sudu teh', nama: 'minyak bijan' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'goreng mata' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'helai', nama: 'nori', nota: 'gunting halus' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Ayam', teks: 'Panaskan minyak. Tumis bawang dan ayam sehingga ayam masak penuh.', minit: 5 },
      { tajuk: 'Kimchi', teks: 'Masukkan kimchi dan gula. Tumis sehingga kimchi layu dan wangi.', minit: 3, petua: 'Kimchi lama yang masam paling sedap digoreng; gula mengimbangi masamnya.' },
      { tajuk: 'Nasi', teks: 'Masukkan nasi, gochujang, kicap dan jus kimchi. Goreng api besar sambil meleraikan nasi.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Tutup api, gaul minyak bijan. Hidang dengan telur mata, daun bawang dan nori.' }
    ],
    versiAnak: 'Goreng bahagian anak dahulu tanpa kimchi dan gochujang: nasi, ayam, telur, kicap dan minyak bijan. Masak telur sehingga kuningnya keras.',
    petua: ['Tekan nasi pada kuali 1 minit tanpa dikacau untuk dapat kerak rangup.'],
    amaran: [GOCHUJANG, KIMCHI, 'Telur, soya & bijan — alahan makanan.']
  },
  {
    id: 'sundubu-jjigae',
    nama: 'Sundubu Jjigae (Sup Tauhu Sutera Pedas)',
    ringkasan: 'Sup merah menggelegak berisi tauhu sutera selembut puding, udang dan lala, dihabiskan dengan sebiji telur.',
    kategori: 'korea',
    negara: 'kr',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 3,
    tag: ['tauhu', 'udang', 'sup', 'pedas', 'cepat'],
    tukarHalal: [{ asal: 'Hirisan daging babi', ganti: 'Udang & lala' }],
    simpan: { peti: 2, beku: 0, panaskan: 'Didihkan perlahan supaya tauhu tidak hancur.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'tauhu sutera', nota: 'tiub atau kotak' },
          { qty: 150, unit: 'g', nama: 'udang', nota: 'kupas' },
          { qty: 200, unit: 'g', nama: 'lala', nota: 'rendam air garam & bilas' },
          { qty: 0.5, unit: 'cawan', nama: 'cendawan enoki' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1.5, unit: 'sudu besar', nama: 'serbuk cili Korea (gochugaru)', nota: 'atau 1 sudu besar paprika + ½ sudu besar serbuk cili' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap' },
          { qty: 1, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 2, unit: 'cawan', nama: 'stok ikan bilis', nota: 'rebus segenggam ikan bilis 10 minit & tapis' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Minyak cili', teks: 'Panaskan minyak masak dan minyak bijan dengan api kecil. Tumis bawang besar dan bawang putih, kemudian masukkan gochugaru dan kacau 30 saat.', minit: 4, petua: 'Api kecil sahaja — serbuk cili cepat hangus dan jadi pahit.' },
      { tajuk: 'Sup', teks: 'Masukkan stok, kicap dan sos ikan. Didihkan.', minit: 4 },
      { tajuk: 'Tauhu', teks: 'Masukkan tauhu sutera dalam ketulan besar. Reneh.', minit: 5 },
      { tajuk: 'Makanan laut', teks: 'Masukkan udang, lala dan cendawan. Masak sehingga udang merah dan lala terbuka. Buang lala yang tidak terbuka.', minit: 4 },
      { tajuk: 'Telur', teks: 'Pecahkan telur ke dalam sup menggelegak, tutup sehingga telur masak. Tabur daun bawang dan hidang dengan nasi.', minit: 3 }
    ],
    versiAnak: 'Buat periuk kecil tanpa gochugaru: stok, tauhu sutera, udang cincang dan telur — lembut dan sesuai untuk si 2 tahun. Masak telur sehingga keras.',
    petua: ['Mahu lebih ringkas? Tinggalkan lala dan gandakan udang.'],
    amaran: ['Udang, kerang-kerangan, ikan, soya & telur — alahan makanan.']
  },
  {
    id: 'samgyetang',
    nama: 'Samgyetang (Sup Ayam Pulut)',
    ringkasan: 'Ayam kecil disumbat pulut, bawang putih dan kurma merah, direneh sehingga sup keruh dan dagingnya luruh. Sup penguat badan orang Korea.',
    kategori: 'korea',
    negara: 'kr',
    masa: 100,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'sup', 'pulut', 'selesema', 'mesra-anak'],
    simpan: { peti: 3, beku: 8, panaskan: 'Didihkan semula dengan sedikit air — pulut memekatkan sup.', nota: 'Keluarkan pulut dari perut ayam sebelum disimpan supaya cepat sejuk.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.2 kg)', nota: 'atau 2 ekor ayam kecil, dibersihkan' },
          { qty: 0.75, unit: 'cawan', nama: 'beras pulut', nota: 'rendam 1 jam & toskan' },
          { qty: 10, unit: 'ulas', nama: 'bawang putih' },
          { qty: 6, unit: 'biji', nama: 'kurma merah kering (jujube)', nota: 'kedai herba Cina' },
          { qty: 4, unit: 'cm', nama: 'halia', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'ginseng segar atau kering', nota: 'pilihan' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan', teks: 'Buang lemak berlebihan di punggung dan leher ayam. Lap bahagian dalam.' },
      { tajuk: 'Sumbat', teks: 'Isi perut ayam dengan pulut (dua pertiga sahaja kerana ia mengembang), 4 ulas bawang putih dan 2 biji kurma merah. Silangkan kaki dan ikat dengan tali dapur.' },
      { tajuk: 'Reneh', teks: 'Masukkan ayam ke dalam periuk dengan air, halia, baki bawang putih, kurma merah dan ginseng. Didihkan, buang buih, kemudian reneh api kecil bertutup.', minit: 75, petua: 'Periuk tekanan: 35 minit. Pastikan pulut di tengah lembut dan panas berasap.' },
      { tajuk: 'Hidang', teks: 'Buka ikatan. Perasakan sup dengan garam dan lada. Tabur daun bawang dan hidang panas dalam mangkuk besar.' }
    ],
    versiAnak: 'Tiada pedas. Tinggalkan ginseng, cincang ayam dan gaul dengan pulut serta sup menjadi bubur. Buang biji kurma merah.',
    petua: ['Bahagi garam di meja, bukan dalam periuk — cara Korea, dan senang untuk bahagian anak.'],
    amaran: ['Ginseng tidak digalakkan untuk kanak-kanak, ibu mengandung atau ibu menyusu tanpa nasihat doktor. Sup ini tetap sedap tanpanya.']
  },
  {
    id: 'dakgalbi',
    nama: 'Dakgalbi (Ayam Kobis Pedas)',
    ringkasan: 'Ayam perap gochujang digoreng di tengah meja bersama kobis, keledek dan daun bawang. Tambah keju di tengah kalau suka.',
    kategori: 'korea',
    negara: 'kr',
    masa: 45,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['ayam', 'pedas', 'kobis', 'satu kuali', 'keju'],
    simpan: { peti: 3, beku: 8, panaskan: 'Kuali dengan sesudu air.', nota: 'Bekukan ayam mentah bersama perapan; sayur ditambah segar.' },
    bahan: [
      {
        tajuk: 'Ayam & perapan',
        bahan: [
          { qty: 600, unit: 'g', nama: 'peha ayam tanpa tulang', nota: 'potong sesuap' },
          { qty: 2.5, unit: 'sudu besar', nama: 'gochujang', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili Korea (gochugaru)' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap' },
          { qty: 0.25, unit: 'biji', nama: 'epal', nota: 'parut — ganti mirin' },
          { qty: 1, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' }
        ]
      },
      {
        tajuk: 'Sayur',
        bahan: [
          { qty: 0.25, unit: 'biji', nama: 'kobis', nota: 'potong petak besar' },
          { qty: 1, unit: 'biji', nama: 'keledek', nota: 'hiris nipis' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'potong 5 cm' },
          { qty: 1.5, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 100, unit: 'g', nama: 'keju mozzarella', nota: 'pilihan', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'kek beras Korea (tteok)', nota: 'pilihan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan semua bahan perapan. Perap 20 minit.', minit: 20 },
      { tajuk: 'Susun', teks: 'Panaskan minyak dalam kuali besar. Masukkan keledek, kobis dan bawang, kemudian ayam di atasnya.' },
      { tajuk: 'Goreng', teks: 'Masak api sederhana sambil kacau sehingga ayam masak penuh dan keledek lembut. Tambah 3 sudu besar air jika mula melekat.', minit: 15 },
      { tajuk: 'Habiskan', teks: 'Masukkan daun bawang. Buat ruang di tengah, letak keju dan tutup sehingga cair. Cicah ayam ke dalam keju.', minit: 3 }
    ],
    versiAnak: 'Perap bahagian anak dengan kicap, epal parut dan minyak bijan sahaja, dan masak dahulu sebelum yang pedas.',
    petua: ['Jangan habiskan semua! Masukkan nasi dan nori ke dalam baki sos di kuali untuk nasi goreng penutup.', 'Bungkus dalam daun salad supaya kurang pedas.'],
    amaran: [GOCHUJANG, 'Soya, bijan & susu (keju) — alahan makanan.']
  },
  {
    id: 'haemul-pajeon',
    nama: 'Haemul Pajeon (Lempeng Makanan Laut)',
    ringkasan: 'Lempeng rangup penuh daun bawang, udang dan sotong, dicicah kicap cuka. Snek hari hujan orang Korea.',
    kategori: 'korea',
    negara: 'kr',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['udang', 'sotong', 'lempeng', 'snek', 'daun bawang'],
    simpan: { peti: 2, beku: 4, panaskan: 'Kuali kering atau air fryer 180°C 5 minit.' },
    bahan: [
      {
        tajuk: 'Lempeng (2 keping besar)',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung beras', nota: 'supaya rangup' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'air berais' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 10, unit: 'batang', nama: 'daun bawang', nota: 'potong 8 cm' },
          { qty: 150, unit: 'g', nama: 'udang', nota: 'kupas & cincang kasar' },
          { qty: 150, unit: 'g', nama: 'sotong', nota: 'hiris nipis' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Kuah cicah',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'kicap' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' },
          { qty: 1, unit: 'sudu teh', nama: 'bijan putih' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh', teks: 'Kacau tepung gandum, tepung beras, garam dan air berais sekejap sahaja. Sedikit berketul tidak mengapa.', petua: 'Air berais dan kacau sedikit = lempeng rangup, bukan liat.' },
      { tajuk: 'Kering', teks: 'Lap udang dan sotong dengan kertas dapur sehingga kering.' },
      { tajuk: 'Susun', teks: 'Panaskan 2 sudu besar minyak dalam kuali. Susun separuh daun bawang selari, tuang separuh bancuhan di atasnya, dan tabur separuh makanan laut.' },
      { tajuk: 'Goreng', teks: 'Titiskan separuh telur yang dipukul. Goreng api sederhana sehingga bawahnya perang, balikkan dan tekan. Masak sehingga makanan laut masak penuh. Ulang.', minit: 16 },
      { tajuk: 'Hidang', teks: 'Potong petak dan hidang panas dengan kuah cicah.' }
    ],
    versiAnak: 'Cincang makanan laut lebih halus dan potong lempeng menjadi jalur. Beri tanpa kuah cicah kerana ia masin.',
    petua: ['Tiada sotong? Guna udang sahaja, atau lobak merah dan zukini untuk versi sayur.'],
    amaran: ['Udang, sotong, telur, gandum, soya & bijan — alahan makanan.']
  },
  {
    id: 'gyeran-jjim',
    nama: 'Gyeran Jjim (Telur Kukus Gebu)',
    ringkasan: 'Telur kukus Korea yang mengembang seperti sufle dan lembut di mulut — lauk sampingan yang selalu ada di kedai BBQ.',
    kategori: 'korea',
    negara: 'kr',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['telur', 'cepat', 'mesra-anak', 'jimat', 'sampingan'],
    simpan: { peti: 1, beku: 0, panaskan: 'Kukus semula sehingga panas; ia tidak lagi gebu.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 0.75, unit: 'cawan', nama: 'stok ayam', nota: 'atau air rebusan ikan bilis', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' },
          { qty: 2, unit: 'sudu besar', nama: 'lobak merah', nota: 'cincang halus' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pukul', teks: 'Pukul telur dengan garam sehingga berbuih. Tapis supaya licin.' },
      { tajuk: 'Didihkan stok', teks: 'Didihkan stok dalam periuk kecil tebal atau mangkuk batu.', minit: 3 },
      { tajuk: 'Kacau', teks: 'Kecilkan api. Tuang telur sambil kacau perlahan dan kikis dasar sehingga separuh pekat seperti bubur. Masukkan lobak dan daun bawang.', minit: 3 },
      { tajuk: 'Tutup', teks: 'Tutup dengan mangkuk terbalik supaya ada ruang mengembang. Api paling kecil sehingga gebu dan masak di tengah.', minit: 4 },
      { tajuk: 'Hidang', teks: 'Titiskan minyak bijan dan hidang segera sebelum ia turun.' }
    ],
    versiAnak: 'Kegemaran budak kecil: lembut, tidak pedas dan berprotein. Pastikan telur masak penuh di tengah, dan kurangkan garam.',
    petua: ['Tiada periuk tebal? Kukus dalam mangkuk 12 minit — kurang gebu tetapi lebih licin.'],
    amaran: ['Telur & bijan — alahan makanan.']
  },
  {
    id: 'hotteok',
    nama: 'Hotteok (Lempeng Gula Perang)',
    ringkasan: 'Lempeng yis yang rangup di luar dan kenyal di dalam, berinti gula perang, kayu manis dan kacang yang cair menjadi sirap.',
    kategori: 'korea',
    negara: 'kr',
    masa: 80,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['manis', 'snek', 'jalanan', 'minum petang', 'kayu manis'],
    simpan: { peti: 2, beku: 6, panaskan: 'Kuali kering atau air fryer 170°C 4 minit.' },
    bahan: [
      {
        tajuk: 'Doh (8 keping)',
        bahan: [
          { qty: 1.75, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung pulut', nota: 'supaya kenyal' },
          { qty: 1, unit: 'sudu teh', nama: 'yis segera' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 200, unit: 'ml', nama: 'susu segar', nota: 'suam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Inti & menggoreng',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'gula perang' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 3, unit: 'sudu besar', nama: 'kacang tanah', nota: 'sangai & tumbuk halus' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak', nota: 'untuk kuali' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Campur semua bahan doh dengan sudu kayu sehingga sebati. Doh memang lembut dan melekit. Tutup sehingga naik dua kali ganda.', minit: 50 },
      { tajuk: 'Inti', teks: 'Gaul gula perang, kayu manis, kacang dan bijan.' },
      { tajuk: 'Isi', teks: 'Sapu tangan dengan minyak. Ambil seketul doh, leperkan, isi sesudu inti dan cubit rapat.', petua: 'Pastikan tertutup rapat — gula cair yang keluar akan hangus.' },
      { tajuk: 'Goreng', teks: 'Panaskan minyak, letak bahagian cubitan ke bawah. Selepas 30 saat, balikkan dan tekan leper dengan spatula berminyak. Goreng kedua-dua sisi sehingga perang.', minit: 16 },
      { tajuk: 'Sejukkan', teks: 'Biar 5 minit sebelum digigit — sirap di dalam sangat panas.', minit: 5 }
    ],
    versiAnak: 'Potong dan sejukkan sepenuhnya sebelum diberi: gula cair boleh melecurkan mulut. Tinggalkan kacang atau kisar halus untuk anak bawah 5 tahun.',
    petua: ['Tambah keju mozzarella halal dalam inti untuk versi manis masin.'],
    amaran: ['Kacang tanah, bijan, gandum & susu — alahan makanan.']
  }
];
