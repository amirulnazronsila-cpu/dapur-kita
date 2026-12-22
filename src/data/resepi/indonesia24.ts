import type { Resepi } from '../types';

// Fasa 24A: tambahan Indonesia — Jawa, Padang, Lombok & Palembang.
const KICAP_MANIS = 'Kicap manis Indonesia (kecap manis) lebih pekat dan manis. Guna kicap manis pekat tempatan + sedikit gula melaka jika tiada.';

export const INDONESIA_24: Resepi[] = [
  {
    id: 'nasi-goreng-jawa',
    nama: 'Nasi Goreng Jawa',
    ringkasan: 'Nasi goreng perang tua yang manis pedas daripada kicap manis, belacan dan rempah tumbuk, dihidang dengan telur mata dan timun.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 25,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['nasi', 'ayam', 'telur', 'cepat', 'satu kuali'],
    simpan: { peti: 1, beku: 4, panaskan: 'Kuali atau microwave sehingga panas berasap.' },
    bahan: [
      {
        tajuk: 'Bahan tumbuk',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'kurangkan untuk anak' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'dibakar' }
        ]
      },
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 5, unit: 'cawan', nama: 'nasi putih', nota: 'nasi semalam yang disimpan dalam peti' },
          { qty: 200, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'cawan', nama: 'kobis', nota: 'hiris halus' },
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 0.5, unit: 'batang', nama: 'timun', nota: 'hiris, untuk hidang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk', teks: 'Tumbuk atau kisar kasar bahan tumbuk.' },
      { tajuk: 'Telur mata', teks: 'Goreng telur mata satu per satu dan ketepikan.', minit: 5 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis bahan tumbuk sehingga wangi dan garing sedikit. Masukkan ayam, masak penuh.', minit: 7 },
      { tajuk: 'Nasi', teks: 'Besarkan api. Masukkan nasi, kobis, kicap manis dan garam. Goreng sehingga nasi berderai dan kicap berkaramel.', minit: 6, petua: 'Api besar dan nasi sejuk — itu rahsia bau "wok".' },
      { tajuk: 'Hidang', teks: 'Masukkan daun bawang. Hidang dengan telur, bawang goreng, timun dan keropok.' }
    ],
    versiAnak: 'Asingkan nasi, ayam dan kicap manis untuk anak sebelum cili dimasukkan. Masak kuning telur sehingga keras.',
    petua: [KICAP_MANIS],
    amaran: ['Belacan (udang), telur & soya — alahan makanan.']
  },
  {
    id: 'mi-goreng-jawa',
    nama: 'Mi Goreng Jawa (Bakmi Jawa)',
    ringkasan: 'Mi kuning digoreng dengan buah keras, kicap manis, ayam, sawi dan kobis — manis, wangi bawang dan tidak pedas.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['mi', 'ayam', 'cepat', 'mesra-anak', 'satu kuali'],
    simpan: { peti: 2, beku: 0, panaskan: 'Kuali dengan sesudu air.' },
    bahan: [
      {
        tajuk: 'Bahan tumbuk',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'biji', nama: 'buah keras', nota: 'disangai' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Mi',
        bahan: [
          { qty: 450, unit: 'g', nama: 'mi kuning', nota: 'celur & toskan' },
          { qty: 200, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 1.5, unit: 'cawan', nama: 'kobis', nota: 'hiris' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'potong' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'belah 6' },
          { qty: 3, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin' },
          { qty: 0.5, unit: 'cawan', nama: 'stok ayam', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Tumbuk bahan tumbuk sehingga lumat. Tumis dalam minyak sehingga kuning dan wangi.', minit: 4 },
      { tajuk: 'Ayam & telur', teks: 'Masukkan ayam, masak penuh. Tolak ke tepi, pecahkan telur dan kacau sehingga hancur.', minit: 6 },
      { tajuk: 'Sayur', teks: 'Masukkan kobis, batang sawi, tomato dan stok. Masak sehingga layu.', minit: 3 },
      { tajuk: 'Mi', teks: 'Masukkan mi, kicap manis dan kicap masin. Goreng api besar sehingga stok hampir kering. Masukkan daun sawi di akhir.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Tabur bawang goreng. Hidang dengan cili padi jeruk atau acar untuk orang dewasa.' }
    ],
    versiAnak: 'Tidak pedas — satu masakan untuk semua. Gunting mi pendek dan kurangkan kicap untuk si 2 tahun.',
    petua: ['Mahu versi berkuah (bakmi godhog)? Tambah 4 cawan stok.', KICAP_MANIS],
    amaran: ['Gandum, telur, soya & buah keras — alahan makanan.', 'Buah keras mesti dimasak; jangan dimakan mentah.']
  },
  {
    id: 'sate-padang',
    nama: 'Sate Padang',
    ringkasan: 'Sate daging lembu Minang yang direbus dalam rempah, dibakar dan disiram kuah kuning pekat berlada — bukan kuah kacang.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 5,
    tag: ['daging', 'sate', 'bakar', 'hujung minggu', 'padang'],
    simpan: { peti: 3, beku: 8, panaskan: 'Bakar semula sate; panaskan kuah dengan sedikit air.', nota: 'Bekukan daging yang sudah direbus; kuah berasingan.' },
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 6, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 3, unit: 'cm', nama: 'halia' },
          { qty: 3, unit: 'cm', nama: 'lengkuas' },
          { qty: 3, unit: 'cm', nama: 'kunyit hidup', nota: 'atau 2 sudu teh serbuk kunyit' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Daging & kuah',
        bahan: [
          { qty: 700, unit: 'g', nama: 'daging lembu', nota: 'bahagian lembut; atau lidah lembu' },
          { qty: 1.5, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 3, unit: 'helai', nama: 'daun limau purut' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 6, unit: 'sudu besar', nama: 'tepung beras', nota: 'bancuh dengan ½ cawan air' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'sudu besar', nama: 'bawang goreng' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [{ qty: 400, unit: 'g', nama: 'nasi himpit', nota: 'atau ketupat, dipotong' }]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Tumis bahan kisar dalam minyak dengan serai, daun limau dan daun kunyit sehingga pecah minyak.', minit: 10 },
      { tajuk: 'Rebus daging', teks: 'Masukkan daging (biar ketul besar), air dan garam. Reneh sehingga empuk tetapi tidak hancur. Angkat dan potong dadu 2 cm.', minit: 60, petua: 'Periuk tekanan: 20 minit.' },
      { tajuk: 'Kuah', teks: 'Tapis kuah dan ukur 3 cawan. Didihkan dengan gula, tuang bancuhan tepung beras sambil kacau sehingga pekat berkilat.', minit: 6 },
      { tajuk: 'Cucuk & bakar', teks: 'Cucuk daging pada lidi yang direndam air. Sapu sedikit minyak dan bakar atas arang, kuali gril atau bawah grill oven sehingga berbau asap.', minit: 8 },
      { tajuk: 'Hidang', teks: 'Susun nasi himpit dan sate, siram kuah panas dan tabur bawang goreng.' }
    ],
    versiAnak: 'Tarik daging dari lidi dan potong kecil. Kuah berlada — beri sedikit sahaja, atau beri daging dengan kicap manis.',
    petua: ['Lidah lembu ialah pilihan asli: rebus 1½ jam dan kupas kulit luarnya.', 'Kuah memekat bila sejuk; cairkan dengan air rebusan.']
  },
  {
    id: 'rawon-daging',
    nama: 'Rawon Daging (Sup Hitam Jawa Timur)',
    ringkasan: 'Sup daging berwarna hitam pekat daripada buah keluak, dengan rasa kacang yang dalam. Dimakan dengan nasi, taugeh pendek dan telur masin.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['daging', 'sup', 'keluak', 'hujung minggu', 'surabaya'],
    simpan: { peti: 3, beku: 12, panaskan: 'Didihkan semula.', nota: 'Lebih sedap keesokan hari.' },
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 5, unit: 'biji', nama: 'buah keluak', nota: 'yang sudah diproses; rendam air panas, ambil isinya' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'biji', nama: 'buah keras' },
          { qty: 2, unit: 'cm', nama: 'kunyit hidup' },
          { qty: 2, unit: 'cm', nama: 'halia' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 700, unit: 'g', nama: 'daging tetel atau batang pinang', nota: 'potong dadu 3 cm' },
          { qty: 2, unit: 'liter', nama: 'air' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 4, unit: 'cm', nama: 'lengkuas', nota: 'ketuk' },
          { qty: 4, unit: 'helai', nama: 'daun limau purut' },
          { qty: 1, unit: 'sudu besar', nama: 'gula melaka' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'cawan', nama: 'taugeh', nota: 'untuk hidang' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 2, unit: 'biji', nama: 'telur masin', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus daging', teks: 'Rebus daging dalam air sehingga hampir empuk. Buang buih.', minit: 60 },
      { tajuk: 'Keluak', teks: 'Pecahkan cangkerang keluak dan korek isi hitamnya. Rasa sedikit dari setiap biji: buang yang pahit.', petua: 'Sebiji keluak pahit boleh merosakkan satu periuk.' },
      { tajuk: 'Tumis', teks: 'Kisar keluak dengan bahan kisar lain. Tumis dalam minyak bersama serai, lengkuas dan daun limau sehingga wangi dan berminyak.', minit: 8 },
      { tajuk: 'Reneh', teks: 'Masukkan tumisan ke dalam periuk daging. Masukkan gula melaka dan garam. Reneh sehingga daging empuk dan sup hitam pekat.', minit: 35 },
      { tajuk: 'Hidang', teks: 'Hidang panas dengan nasi, taugeh, daun bawang, telur masin dan sambal belacan.' }
    ],
    versiAnak: 'Tidak begitu pedas tanpa cili. Cincang daging halus. Warnanya hitam — beritahu anak ia "sup dakwat ajaib"!',
    petua: ['Di Malaysia, buah keluak (kepayang / kluwek) ada di pasar Johor, Melaka, dan kedai barangan Indonesia atau dalam talian. Ada juga pes keluak siap.'],
    amaran: [
      'Buah keluak mentah BERACUN (sianida). Beli hanya yang sudah diproses — direbus dan diperam sehingga isinya hitam — atau pes siap. Jangan guna buah segar dari pokok.',
      'Belacan (udang) & buah keras — alahan makanan.'
    ]
  },
  {
    id: 'ayam-bakar-taliwang',
    nama: 'Ayam Bakar Taliwang',
    ringkasan: 'Ayam Lombok yang dibelah dan disapu berulang kali dengan sambal cili, bawang, belacan dan gula melaka, dibakar sehingga berkilat.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 80,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 4,
    tag: ['ayam', 'bakar', 'pedas', 'lombok', 'oven'],
    simpan: { peti: 3, beku: 8, panaskan: 'Oven atau air fryer 180°C 8 minit.' },
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.2 kg)', nota: 'belah dada & leperkan' },
          { qty: 2, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sambal Taliwang',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'cili merah' },
          { qty: 8, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'cm', nama: 'kencur (cekur)', nota: 'pilihan' },
          { qty: 1, unit: 'biji', nama: 'tomato' },
          { qty: 2, unit: 'sudu teh', nama: 'belacan', nota: 'dibakar' },
          { qty: 2, unit: 'sudu besar', nama: 'gula melaka' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lumur', teks: 'Lumur ayam dengan limau dan garam. Biar 15 minit.', minit: 15 },
      { tajuk: 'Sambal', teks: 'Kisar cili, bawang, kencur, tomato dan belacan. Tumis dalam minyak sehingga pecah minyak. Masukkan gula melaka dan garam.', minit: 12 },
      { tajuk: 'Separuh masak', teks: 'Panggang ayam pada 190°C sehingga hampir masak.', minit: 30, petua: 'Memasak dahulu sebelum disapu sambal menghalang gula hangus sebelum ayam masak.' },
      { tajuk: 'Sapu & bakar', teks: 'Sapu sambal tebal dan bakar 220°C atau atas arang. Sapu lagi 2–3 kali sehingga berkilat dan ayam masak penuh.', minit: 18 },
      { tajuk: 'Hidang', teks: 'Hidang dengan nasi panas, kangkung rebus dan baki sambal.' }
    ],
    versiAnak: 'Sangat pedas untuk budak. Ketepikan seketul peha sebelum disapu sambal, dan sapu dengan kicap manis dan mentega.',
    petua: ['Simpan sambal bersih untuk dicicah sebelum berus menyentuh ayam mentah.', 'Pedas sederhana: buang biji cili dan tambah sebiji tomato lagi.'],
    amaran: ['Belacan (udang) — alahan makanan.']
  },
  {
    id: 'pempek-palembang',
    nama: 'Pempek Palembang & Kuah Cuko',
    ringkasan: 'Kek ikan tenggiri kenyal berinti telur, direbus lalu digoreng rangup, dan disiram cuko — kuah gula melaka yang masam pedas.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['ikan', 'snek', 'goreng', 'palembang', 'boleh beku', 'minum petang'],
    simpan: { peti: 3, beku: 8, panaskan: 'Goreng terus selepas dinyahbeku.', nota: 'Bekukan pempek yang sudah direbus. Cuko tahan 2 minggu dalam peti.' },
    bahan: [
      {
        tajuk: 'Pempek',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi ikan tenggiri', nota: 'kisar halus, sejuk' },
          { qty: 150, unit: 'ml', nama: 'air berais' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula pasir' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 300, unit: 'g', nama: 'tepung ubi (tapioka)' },
          { qty: 4, unit: 'biji', nama: 'telur', nota: '1 untuk doh, 3 dipukul untuk inti' },
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Cuko',
        bahan: [
          { qty: 200, unit: 'g', nama: 'gula melaka' },
          { qty: 2.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'sudu besar', nama: 'asam jawa' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 4, unit: 'biji', nama: 'cili padi', nota: 'tumbuk; kurangkan ikut selera' },
          { qty: 1, unit: 'sudu besar', nama: 'udang kering', nota: 'tumbuk halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'dadu kecil' },
          { qty: 100, unit: 'g', nama: 'mi kuning', nota: 'celur, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Cuko', teks: 'Didihkan gula melaka, air dan asam jawa sehingga larut, tapis. Masukkan bawang putih, cili, udang kering dan garam. Reneh dan sejukkan.', minit: 15, petua: 'Lebih sedap jika dibuat sehari awal.' },
      { tajuk: 'Doh ikan', teks: 'Kacau ikan, air berais, garam, gula dan bawang putih sehingga melekit. Masukkan sebiji telur. Masukkan tepung ubi dan gaul perlahan dengan hujung jari.', petua: 'Jangan diuli — doh yang diuli jadi keras seperti getah.' },
      { tajuk: 'Bentuk', teks: 'Tabur tangan dengan tepung ubi. Bentuk mangkuk kecil, isi sesudu telur pukul dan cubit rapat. Atau gulung panjang (lenjer) tanpa inti.' },
      { tajuk: 'Rebus', teks: 'Rebus dalam air mendidih yang diberi sesudu minyak. Bila terapung, masak 8 minit lagi. Toskan dan sejukkan.', minit: 18 },
      { tajuk: 'Goreng', teks: 'Goreng api sederhana sehingga kulitnya rangup keemasan.', minit: 12 },
      { tajuk: 'Hidang', teks: 'Potong, tabur timun dan siram cuko.' }
    ],
    versiAnak: 'Potong kecil kerana teksturnya kenyal. Buat cuko tanpa cili untuk anak: gula melaka dan asam jawa sahaja.',
    petua: ['Tiada mesin? Minta pakcik ikan kisarkan isi tenggiri.', 'Mudah: buat lenjer sahaja, tanpa inti telur.'],
    amaran: ['Ikan, telur & udang — alahan makanan.', 'Minyak boleh memercik jika telur bocor — cubit rapat dan goreng api sederhana.']
  },
  {
    id: 'martabak-manis',
    nama: 'Martabak Manis (Terang Bulan)',
    ringkasan: 'Lempeng tebal berliang seperti sarang lebah, disapu mentega dan ditabur coklat, kacang, keju serta susu pekat. Lebih tebal dan lembut daripada apam balik.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 8,
    tag: ['manis', 'coklat', 'keju', 'jalanan', 'minum petang', 'budak suka'],
    simpan: { peti: 1, beku: 4, panaskan: 'Kuali kering bertutup, api kecil 3 minit.' },
    bahan: [
      {
        tajuk: 'Bancuhan (kuali 24 cm)',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'yis segera' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 320, unit: 'ml', nama: 'air suam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'soda bikarbonat', nota: 'bancuh dengan 1 sudu besar air, masukkan akhir sekali' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir', nota: 'untuk ditabur atas kuali' }
        ]
      },
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 50, unit: 'g', nama: 'mentega' },
          { qty: 5, unit: 'sudu besar', nama: 'coklat urai' },
          { qty: 4, unit: 'sudu besar', nama: 'kacang tanah', nota: 'sangai & tumbuk' },
          { qty: 60, unit: 'g', nama: 'keju cheddar', nota: 'parut', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'susu pekat manis' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'sangai' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bancuh', teks: 'Kacau tepung, gula, garam dan yis. Masukkan telur dan air sedikit demi sedikit, kacau 5 minit sehingga licin. Tutup dan biar berbuih.', minit: 60 },
      { tajuk: 'Soda', teks: 'Masukkan bancuhan soda bikarbonat, kacau rata dan terus masak.' },
      { tajuk: 'Panaskan kuali', teks: 'Panaskan kuali tebal tidak lekat dengan api sederhana kecil sehingga titisan air mendesis. Tuang semua bancuhan dan ratakan sedikit ke tepi supaya ada bibir rangup.', petua: 'Kuali yang cukup panas inilah yang membentuk liang sarang lebah.' },
      { tajuk: 'Tabur & tutup', teks: 'Bila permukaan penuh liang, tabur gula. Tutup dan masak api paling kecil sehingga atasnya kering.', minit: 12 },
      { tajuk: 'Isi', teks: 'Angkat. Terus sapu mentega banyak-banyak, tabur coklat, kacang, keju dan bijan, kemudian siram susu pekat.' },
      { tajuk: 'Lipat', teks: 'Potong dua, tangkup dan potong 8. Sapu mentega pada tepinya.' }
    ],
    versiAnak: 'Manis dan berat — sepotong kecil cukup. Guna pisang hiris dan keju tanpa kacang untuk si 2 tahun.',
    petua: ['Kuali kecil? Bahagi dua bancuhan.', 'Lain daripada Apam Balik dalam Kuih-muih, yang nipis dan rangup.'],
    amaran: ['Gandum, telur, susu, kacang tanah & bijan — alahan makanan.']
  },
  {
    id: 'perkedel-kentang',
    nama: 'Perkedel Kentang',
    ringkasan: 'Begedil versi Jawa: kentang goreng dilenyek dengan daging kisar, daun sup dan pala, dicelup telur dan digoreng keemasan.',
    kategori: 'indonesia',
    negara: 'id',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    tag: ['kentang', 'daging', 'sampingan', 'bekal', 'mesra-anak', 'goreng'],
    simpan: { peti: 3, beku: 8, panaskan: 'Air fryer 180°C 6 minit.', nota: 'Bekukan yang sudah dibentuk sebelum dicelup telur.' },
    bahan: [
      {
        bahan: [
          { qty: 600, unit: 'g', nama: 'kentang', nota: 'kupas & potong' },
          { qty: 150, unit: 'g', nama: 'daging kisar' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'hiris & goreng garing' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'sudu besar', nama: 'daun sup', nota: 'cincang' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk pala' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'telur', nota: '1 kuning untuk doh, selebihnya untuk celup' },
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kentang', teks: 'Goreng atau panggang kentang sehingga lembut dan keemasan, kemudian lenyekkan semasa panas.', minit: 15, petua: 'Kentang goreng lebih kering daripada kentang rebus, jadi perkedel tidak pecah.' },
      { tajuk: 'Daging', teks: 'Tumis daging dan bawang putih sehingga masak penuh dan kering.', minit: 5 },
      { tajuk: 'Gaul', teks: 'Gaul kentang, daging, bawang goreng, daun sup, pala, lada, garam dan sebiji kuning telur. Sejukkan.' },
      { tajuk: 'Bentuk', teks: 'Bentuk 18 biji bulat pipih.' },
      { tajuk: 'Celup & goreng', teks: 'Celup dalam telur pukul dan goreng minyak panas sederhana sehingga perang. Jangan balikkan terlalu awal.', minit: 12 }
    ],
    versiAnak: 'Lembut dan sesuai untuk si 2 tahun serta bekal si 5 tahun. Kurangkan lada.',
    petua: ['Pasangan wajib untuk Soto Ayam.', 'Tanpa daging pun sedap — tambah sebiji kentang.'],
    amaran: ['Telur — alahan makanan.']
  }
];
