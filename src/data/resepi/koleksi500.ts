import type { Resepi } from '../types';

// Sebelas resepi terakhir: genap 500. Telur (4), Guilty Pleasure (4) & Fine Dining (3).
// Tiada babi, wain atau alkohol. Telur kuning cair ditanda untuk dewasa sihat sahaja.
const TELUR_CAIR =
  'Kuning atau putih telur yang belum keras TIDAK sesuai untuk bayi, kanak-kanak bawah 5 tahun, ibu mengandung, warga emas atau sesiapa yang lemah imun. Untuk mereka, masak sehingga kuning dan putih keras.';
const TELUR_SEGAR = 'Guna telur segar yang disimpan dalam peti sejuk dan kulitnya tidak retak.';
const KEJU = 'Keju: pilih yang berlogo halal kerana sesetengahnya menggunakan renet haiwan.';
const MINYAK = 'Minyak panas: jauhkan anak dari dapur, jangan isi kuali lebih separuh, dan jangan sekali-kali simbah air jika minyak terbakar — tutup dengan penutup dan padamkan api.';

export const KOLEKSI_500: Resepi[] = [
  // ---------------- Telur ----------------
  {
    id: 'telur-rebus-3-tahap',
    nama: 'Telur Rebus 3 Tahap',
    ringkasan: 'Kuning cair, kuning lembut berjem atau masak penuh — satu cara, tiga masa. Ikut minit dan hasilnya sama setiap kali.',
    kategori: 'telur',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['telur', 'soft boiled egg', 'hard boiled egg', 'telur separuh masak', 'sarapan', 'asas', 'murah', 'tinggi protein', 'cepat'],
    simpan: { peti: 5, beku: 0, panaskan: 'Rendam dalam air panas 5 minit, atau makan sejuk.', nota: 'Tempoh ini untuk telur masak penuh yang belum dikupas. Telur kuning cair atau lembut: makan terus.' },
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'telur', nota: 'gred B, keluarkan dari peti 15 minit awal' },
          { nama: 'air', nota: 'cukup untuk tenggelamkan telur 2 cm' },
          { nama: 'air ais', nota: 'semangkuk besar' }
        ]
      },
      {
        tajuk: 'Untuk dimakan',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Didihkan air', teks: 'Didihkan air dalam periuk. Kecilkan api supaya air mendidih perlahan, bukan menggelegak kuat.' },
      { tajuk: 'Masukkan telur', teks: 'Turunkan telur satu persatu dengan sudu. Mula kira masa sebaik telur terakhir masuk.', petua: 'Masuk ketika air sudah mendidih menjadikan kulit lebih mudah dikupas.' },
      { tajuk: 'Tahap 1: kuning cair', teks: 'Angkat 2 biji pada minit ke-6. Putih sudah pejal, kuning masih mengalir.', minit: 6 },
      { tajuk: 'Tahap 2: kuning lembut berjem', teks: 'Angkat 2 biji lagi pada minit ke-8. Kuning pekat seperti jem.', minit: 2 },
      { tajuk: 'Tahap 3: masak penuh', teks: 'Angkat baki pada minit ke-11. Kuning keras dan cerah, tiada cincin hijau.', minit: 3 },
      { tajuk: 'Rendam ais', teks: 'Setiap kali diangkat, terus rendam dalam air ais 5 minit. Ini menghentikan masakan.', minit: 5 },
      { tajuk: 'Kupas & hidang', teks: 'Ketuk keliling dan kupas dari hujung yang lebar di bawah air mengalir. Belah dua dan titiskan kicap serta lada putih.' }
    ],
    versiAnak: 'Si 2 dan 5 tahun: beri telur tahap 3 sahaja (11 minit). Lenyek kuningnya dengan sedikit susu atau mayonis untuk si 2 tahun, kerana kuning kering mudah melekat di tekak.',
    petua: [
      'Telur gred A yang besar: tambah 30–60 saat untuk setiap tahap.',
      'Tanda kulit dengan pensel supaya tidak tertukar antara tahap.',
      'Telur tahap 2 sedap direndam dalam campuran sama banyak kicap dan air, bertutup dalam peti, 4 jam — makan pada hari yang sama.'
    ],
    amaran: [TELUR_CAIR, TELUR_SEGAR]
  },
  {
    id: 'telur-poach',
    nama: 'Telur Poach atas Roti Avokado',
    ringkasan: 'Telur dimasak tanpa kulit dalam air hampir mendidih: putih lembut membalut kuning yang mengalir atas avokado. Rahsianya tapis telur dahulu.',
    kategori: 'telur',
    masa: 15,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 2,
    tag: ['telur', 'poached egg', 'sarapan', 'roti', 'sihat', 'cepat', 'gaya kafe'],
    simpan: { peti: 0, beku: 0, nota: 'Makan sebaik siap. Avokado menjadi perang dan roti lembik jika disimpan.' },
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'paling segar dan sejuk dari peti' },
          { qty: 1, unit: 'sudu besar', nama: 'cuka', nota: 'pilihan, untuk air rebusan', semakHalal: true },
          { qty: 2, unit: 'keping', nama: 'roti gandum tebal', nota: 'bakar' }
        ]
      },
      {
        tajuk: 'Avokado',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'avokado masak' },
          { qty: 2, unit: 'sudu teh', nama: 'jus lemon' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak zaitun' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lenyek avokado', teks: 'Lenyek avokado dengan jus lemon, garam dan lada. Sapu atas roti bakar.' },
      { tajuk: 'Panaskan air', teks: 'Isi periuk dengan air sedalam 8 cm. Panaskan sehingga buih kecil naik dari dasar tetapi tidak menggelegak. Masukkan cuka.', petua: 'Air yang menggelegak kuat mengoyakkan putih telur.' },
      { tajuk: 'Tapis telur', teks: 'Pecahkan sebiji telur ke dalam penapis halus selama 10 saat supaya putih yang cair menitis keluar. Alihkan ke mangkuk kecil.', petua: 'Putih yang cair inilah yang menjadi "benang" dalam air.' },
      { tajuk: 'Masukkan telur', teks: 'Dekatkan mangkuk dengan permukaan air dan tuang telur perlahan. Buat 2 biji serentak sahaja.' },
      { tajuk: 'Masak', teks: 'Biar 3 minit untuk kuning cair, atau 5–6 minit untuk kuning keras. Jangan dikacau.', minit: 3 },
      { tajuk: 'Toskan & susun', teks: 'Angkat dengan sudu berlubang dan letak atas tuala dapur bersih seketika. Susun atas roti avokado, titiskan minyak zaitun dan tabur lada.' }
    ],
    versiAnak: 'Masak telur anak 6 minit sehingga kuning keras, potong kecil dan gaul dengan avokado. Bakar roti ringan sahaja dan potong jari supaya mudah digigit si 2 tahun.',
    petua: [
      'Ramai tetamu? Poach awal, rendam dalam air ais dan simpan dalam peti sehari. Panaskan dalam air panas 1 minit.',
      'Hidang dengan salad daun dan tomato ceri untuk sarapan gaya kafe.'
    ],
    amaran: [TELUR_CAIR, TELUR_SEGAR]
  },
  {
    id: 'telur-mata-3-gaya',
    nama: 'Telur Mata 3 Gaya',
    ringkasan: 'Kuning cerah tanpa dibalik, dibalik sekejap, atau tepi garing gaya kampung. Tiga hasil daripada kuali yang sama.',
    kategori: 'telur',
    masa: 12,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['telur', 'telur mata kerbau', 'sunny side up', 'over easy', 'fried egg', 'sarapan', 'asas', 'murah', 'cepat', '10 minit'],
    simpan: { peti: 0, beku: 0, nota: 'Goreng ketika hendak makan. Telur mata menjadi liat jika dipanaskan semula.' },
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'telur', nota: '2 biji untuk setiap gaya' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega', nota: 'untuk gaya 1 & 2' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak', nota: 'untuk gaya 3' },
          { nama: 'garam', nota: 'secubit' },
          { nama: 'lada hitam', nota: 'secubit' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Pecahkan dahulu', teks: 'Pecahkan setiap telur ke dalam mangkuk kecil sebelum masuk kuali. Kuning tidak pecah dan serpihan kulit mudah dibuang.' },
      { tajuk: 'Gaya 1: kuning cerah', teks: 'Cairkan separuh mentega dengan api kecil. Masukkan 2 telur, tutup kuali dan masak sehingga putih pejal sepenuhnya.', minit: 3, petua: 'Wap di bawah penutup memasak bahagian atas tanpa perlu dibalik.' },
      { tajuk: 'Gaya 2: dibalik sekejap', teks: 'Masak 2 telur dengan baki mentega sehingga putih pejal di bawah. Balikkan perlahan dan masak 30 saat untuk kuning cair, atau 2 minit untuk kuning keras.', minit: 3 },
      { tajuk: 'Gaya 3: tepi garing kampung', teks: 'Panaskan minyak dengan api sederhana besar. Masukkan 2 telur, kemudian senduk minyak panas ke atas putihnya sehingga tepi keperangan dan berenda.', minit: 2, petua: 'Minyak memercik — keringkan kuali dan berdiri jauh sedikit.' },
      { tajuk: 'Perasa', teks: 'Tabur garam dan lada selepas diangkat. Hidang dengan roti, nasi lemak atau nasi goreng.' }
    ],
    versiAnak: 'Guna gaya 2 dan masak 2 minit selepas dibalik sehingga kuning keras. Potong kecil untuk si 2 tahun. Si 5 tahun boleh membantu memecahkan telur ke dalam mangkuk, kemudian basuh tangan.',
    petua: [
      'Acuan bulat atau gelang bawang besar menjadikan telur kemas untuk burger.',
      'Kuali tidak melekat: api kecil hingga sederhana sahaja. Gaya 3 paling baik dalam kuali besi.'
    ],
    amaran: [TELUR_CAIR, 'Minyak panas mudah memercik ketika membuat gaya 3 — jauhkan anak dari dapur.']
  },
  {
    id: 'telur-hancur-omelet',
    nama: 'Telur Hancur Krim & Omelet Perancis',
    ringkasan: 'Satu mangkuk telur kacau, dua hidangan: telur hancur lembut berkrim, dan omelet Perancis yang licin tanpa kesan perang.',
    kategori: 'telur',
    negara: 'fr',
    masa: 15,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 2,
    tag: ['telur', 'omelette', 'scrambled egg', 'sarapan', 'gaya kafe', 'cepat'],
    simpan: { peti: 1, beku: 0, panaskan: 'Kuali tidak melekat, api kecil, sampai panas berasap.', nota: 'Masak penuh dahulu jika hendak disimpan. Paling sedap dimakan terus.' },
    bahan: [
      {
        tajuk: 'Telur kacau (untuk kedua-dua hidangan)',
        bahan: [
          { qty: 6, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'sudu besar', nama: 'susu segar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'mentega', nota: 'bahagi dua' }
        ]
      },
      {
        tajuk: 'Untuk hidang',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'daun bawang', nota: 'hiris halus' },
          { qty: 2, unit: 'sudu besar', nama: 'keju cheddar parut', nota: 'pilihan, inti omelet', semakHalal: true },
          { qty: 2, unit: 'keping', nama: 'roti', nota: 'bakar' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kacau telur', teks: 'Pukul telur, susu, garam dan lada sehingga tiada jalur putih. Bahagi kepada dua mangkuk.' },
      { tajuk: 'Telur hancur: mula perlahan', teks: 'Cairkan separuh mentega dengan api kecil. Tuang semangkuk telur dan tolak perlahan dari tepi ke tengah dengan spatula.', minit: 3 },
      { tajuk: 'Telur hancur: angkat awal', teks: 'Bila telur bergumpal lembut dan tiada lagi cecair mengalir, tutup api dan angkat segera.', petua: 'Telur terus masak dalam kuali panas. Tunggu sampai kering bermakna sudah terlebih.' },
      { tajuk: 'Omelet: kacau laju', teks: 'Lap kuali. Cairkan baki mentega dengan api sederhana kecil. Tuang mangkuk kedua dan kacau laju sambil menggoyang kuali.', minit: 1 },
      { tajuk: 'Omelet: ratakan', teks: 'Berhenti mengacau bila telur separuh pejal. Ratakan dan tabur keju. Biar sehingga permukaan tidak lagi berair.', minit: 1 },
      { tajuk: 'Omelet: gulung', teks: 'Sendengkan kuali dan gulung omelet dari bahagian pemegang ke hujung. Terbalikkan ke pinggan dengan lipatan di bawah. Tabur daun bawang dan hidang dengan roti.' }
    ],
    versiAnak: 'Masak bahagian anak sehingga pejal sepenuhnya, tiada bahagian berair, dan kurangkan garam. Telur hancur lembut mudah dimakan si 2 tahun; omelet boleh dipotong jalur untuk dipegang.',
    petua: [
      'Kuali tidak melekat 20 cm paling sesuai untuk omelet 3 biji telur.',
      'Inti lain: cendawan tumis, bayam celur yang diperah kering, atau ayam suwir.'
    ],
    amaran: [TELUR_CAIR, 'Mengandungi telur dan susu — alahan biasa.', KEJU]
  },

  // ---------------- Guilty Pleasure ----------------
  {
    id: 'burger-jalanan',
    nama: 'Burger Jalanan Special (Bungkus Telur)',
    ringkasan: 'Burger tepi jalan malam-malam: daging berperisa lada, keju cair, dibalut telur nipis dan banjir sos. Buat sendiri di kuali rata.',
    kategori: 'puas-hati',
    negara: 'my',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 4,
    tag: ['burger', 'ramly', 'daging', 'telur', 'keju', 'makan malam', 'jajan'],
    simpan: { peti: 2, beku: 8, panaskan: 'Cairkan daging dalam peti semalaman, masak sampai habis, kemudian balut dengan telur baru.', nota: 'Tempoh beku untuk daging burger mentah berselang kertas pembakar. Burger yang sudah siap, makan terus.' },
    bahan: [
      {
        tajuk: 'Daging burger',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging kisar', nota: 'ada sedikit lemak' },
          { qty: 0.5, unit: 'cawan', nama: 'serbuk roti' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Balutan & susunan',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur' },
          { qty: 4, unit: 'keping', nama: 'keju hirisan', semakHalal: true },
          { qty: 4, unit: 'biji', nama: 'bun burger', nota: 'belah dua' },
          { qty: 3, unit: 'sudu besar', nama: 'marjerin' },
          { qty: 2, unit: 'cawan', nama: 'kobis', nota: 'hiris halus' },
          { qty: 0.5, unit: 'biji', nama: 'timun', nota: 'hiris nipis' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'mayonis', semakHalal: true },
          { qty: 4, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bentuk daging', teks: 'Gaul semua bahan daging burger sekadar sebati. Bentuk 4 keping setebal 1.5 cm dan lekukkan sedikit di tengah. Sejukkan dalam peti 10 minit.', minit: 10, petua: 'Lekuk di tengah menghalang daging mengembang seperti bola.' },
      { tajuk: 'Bakar bun', teks: 'Sapu marjerin pada bun dan bakar bahagian dalam di atas kuali rata sehingga keperangan. Ketepikan.' },
      { tajuk: 'Masak daging', teks: 'Masak daging dengan sedikit marjerin, api sederhana, 4–5 minit setiap sisi. Belah sedikit di tengah: mesti tiada warna merah jambu.', minit: 10 },
      { tajuk: 'Leper telur', teks: 'Pukul sebiji telur dengan secubit lada. Tuang ke kuali rata yang beralas marjerin dan leperkan nipis selebar pinggan kecil.' },
      { tajuk: 'Balut', teks: 'Bila telur hampir pejal, letak daging dan sekeping keju di tengah. Lipat empat sisi telur seperti sampul dan balikkan sehingga telur masak penuh. Ulang untuk yang lain.', minit: 8 },
      { tajuk: 'Susun', teks: 'Sapu mayonis pada bun. Susun kobis, timun, bawang dan daging berbalut telur. Siram sos cili, kicap manis dan lada hitam. Bungkus dengan kertas 1 minit supaya bun lembut.' }
    ],
    versiAnak: 'Buat dua burger mini tanpa lada hitam dan sos cili — guna sos tomato. Untuk si 2 tahun, asingkan daging, telur dan bun, dan potong kecil supaya tidak perlu menggigit tebal.',
    petua: [
      'Mahu "double special"? Tambah sekeping daging lagi dan sebiji telur lagi.',
      'Bun dan mayonis boleh dibuat sendiri — lihat resepi dalam Bakeri dan Sos & Dressing.'
    ],
    amaran: ['Daging kisar mesti masak penuh di tengah (71°C). Jangan makan separuh masak.', 'Mengandungi telur, susu dan gandum — alahan biasa.', KEJU]
  },
  {
    id: 'ayam-goreng-rangup-pedas',
    nama: 'Ayam Goreng Rangup Pedas',
    ringkasan: 'Ayam goreng gaya restoran segera: salutan tebal berkerak, isi berjus dan pedas sampai ke dalam. Rahsianya perap susu masam dan salut dua kali.',
    kategori: 'puas-hati',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 5,
    tag: ['ayam', 'fried chicken', 'pedas', 'rangup', 'gaya kfc', 'hujung minggu'],
    simpan: { peti: 3, beku: 8, panaskan: 'Ketuhar atau air fryer 180°C 10–12 minit sampai panas di tengah dan rangup semula.', nota: 'Jangan guna microwave — salutan jadi lembik.' },
    bahan: [
      {
        tajuk: 'Perapan',
        bahan: [
          { qty: 1.2, unit: 'kg', nama: 'ayam', nota: 'potong 10' },
          { qty: 1, unit: 'cawan', nama: 'susu segar' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon', nota: 'atau cuka' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk cili' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' }
        ]
      },
      {
        tajuk: 'Salutan',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.5, unit: 'cawan', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk paprika' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 1, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      { bahan: [{ nama: 'minyak untuk menggoreng', nota: 'sedalam 5 cm' }] }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Campur susu dan jus lemon, biar 5 minit sehingga berketul. Masukkan bahan perapan lain dan ayam. Perap dalam peti sekurang-kurangnya 30 minit, paling sedap semalaman.', minit: 30 },
      { tajuk: 'Campur salutan', teks: 'Gaul semua bahan salutan. Renjis 3 sudu besar cecair perapan ke dalam tepung dan ramas sehingga ada ketul-ketul kecil.', petua: 'Ketul kecil inilah yang menjadi kerak berceracak.' },
      { tajuk: 'Salut dua kali', teks: 'Angkat ayam, tekan dalam tepung, celup semula sekejap dalam perapan, kemudian tekan kuat dalam tepung sekali lagi. Rehat 10 minit supaya salutan melekat.', minit: 10 },
      { tajuk: 'Goreng', teks: 'Panaskan minyak ke 165°C (roti kecil keperangan dalam 60 saat). Goreng 4–5 ketul serentak, 12–15 minit, sambil dibalikkan sekali.', minit: 15 },
      { tajuk: 'Pastikan masak', teks: 'Cucuk bahagian paling tebal dekat tulang: jus mesti jernih dan isi tiada merah jambu (75°C). Goreng kumpulan seterusnya.', minit: 15 },
      { tajuk: 'Toskan', teks: 'Toskan atas redai, bukan tisu, supaya bahagian bawah kekal rangup. Buang baki perapan dan tepung yang terkena ayam mentah.' }
    ],
    versiAnak: 'Asingkan 3 ketul sebelum serbuk cili masuk. Perap dan salut dengan tepung tanpa cili, dan goreng dahulu ketika minyak masih bersih. Buang tulang dan carik isi untuk si 2 tahun.',
    petua: [
      'Mahu bersalut madu pedas? Panaskan 3 sudu besar madu dengan 1 sudu teh serbuk cili dan sapu sebelum hidang (bukan untuk bayi bawah 1 tahun).',
      'Hidang dengan kobis salad dan kentang goreng.'
    ],
    amaran: [MINYAK, 'Mengandungi gandum, telur dan susu — alahan biasa.']
  },
  {
    id: 'corn-dog-mozzarella',
    nama: 'Corn Dog Mozzarella Korea',
    ringkasan: 'Separuh sosej ayam, separuh keju yang meleleh panjang. Disalut doh yis, digolek serbuk roti dan digoreng rangup, siap ditabur gula.',
    kategori: 'puas-hati',
    negara: 'kr',
    masa: 80,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['corn dog', 'keju', 'sosej', 'korea', 'jajan', 'budak suka', 'tarik keju'],
    tukarHalal: [{ asal: 'Sosej babi', ganti: 'Sosej ayam berlogo halal' }],
    simpan: { peti: 1, beku: 4, panaskan: 'Air fryer 180°C 6–8 minit; dari beku 10–12 minit, sampai panas di tengah.', nota: 'Sejukkan dahulu dan bekukan tanpa gula dan sos. Bukan untuk disimpan lama dalam peti — salutan lembik.' },
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 4, unit: 'batang', nama: 'sosej ayam', nota: 'potong 2', semakHalal: true },
          { qty: 250, unit: 'g', nama: 'keju mozzarella blok', nota: 'potong 8 batang, sejuk', semakHalal: true },
          { qty: 8, unit: 'batang', nama: 'lidi tebal', nota: 'atau penyepit kayu' }
        ]
      },
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 250, unit: 'g', nama: 'tepung gandum' },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 1, unit: 'sudu teh', nama: 'yis segera' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 160, unit: 'ml', nama: 'susu suam' }
        ]
      },
      {
        tajuk: 'Salutan & hidang',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'serbuk roti kasar (panko)' },
          { nama: 'minyak untuk menggoreng', nota: 'sedalam 8 cm' },
          { qty: 2, unit: 'sudu besar', nama: 'gula pasir', nota: 'untuk tabur, pilihan' },
          { qty: 4, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Kacau semua bahan doh sehingga likat, melekit dan licin. Tutup dan biar kembang di tempat hangat.', minit: 45 },
      { tajuk: 'Cucuk inti', teks: 'Cucuk keju di hujung atas lidi dan sosej di bawahnya. Lap kering dengan tisu dan simpan dalam peti sementara menunggu.', petua: 'Keju mesti sejuk. Keju suam meletup keluar ketika digoreng.' },
      { tajuk: 'Balut doh', teks: 'Pindahkan doh ke gelas tinggi. Celup dan pusing lidi supaya doh melilit tebal. Pastikan hujung keju tertutup sepenuhnya.' },
      { tajuk: 'Golek', teks: 'Golek segera dalam serbuk roti dan tekan perlahan supaya melekat.' },
      { tajuk: 'Goreng', teks: 'Panaskan minyak ke 170°C. Goreng 2–3 batang serentak sambil dipusing, 4–5 minit, sehingga keperangan. Ulang.', minit: 15 },
      { tajuk: 'Hidang', teks: 'Toskan 2 minit. Golek dalam gula jika suka, kemudian picit sos tomato. Makan ketika panas supaya keju masih meleleh.' }
    ],
    versiAnak: 'Sosej bulat bahaya tercekik bagi si 2 tahun: cabut lidi, belah sosej memanjang kepada empat dan potong kecil. Tunggu keju suam, dan potong pendek supaya tidak menarik panjang di tekak. Buat tanpa gula tabur.',
    petua: [
      'Tiada mozzarella blok? Guna keju batang (string cheese) berlogo halal.',
      'Untuk versi kentang, golek doh dalam kentang dadu kecil yang separuh digoreng sebelum serbuk roti.'
    ],
    amaran: ['Bahaya tercekik: jangan beri sosej bulat utuh kepada anak bawah 5 tahun, dan jangan biar anak berjalan dengan lidi di mulut.', MINYAK, KEJU, 'Mengandungi gandum, telur dan susu — alahan biasa.']
  },
  {
    id: 'kentang-banjir-keju',
    nama: 'Kentang Goreng Banjir Keju & Daging',
    ringkasan: 'Kentang goreng rangup dibanjiri daging kisar berempah dan sos keju pekat yang tidak berketul. Untuk malam tengok bola.',
    kategori: 'puas-hati',
    negara: 'us',
    masa: 50,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['kentang', 'keju', 'daging', 'loaded fries', 'snek', 'kongsi ramai'],
    simpan: { peti: 3, beku: 8, panaskan: 'Panaskan daging sampai berasap. Panaskan sos keju dengan api kecil dan sedikit susu.', nota: 'Tempoh ini untuk daging sahaja; sos keju 3 hari dalam peti, jangan dibekukan. Goreng kentang baru.' },
    bahan: [
      {
        tajuk: 'Kentang',
        bahan: [
          { qty: 800, unit: 'g', nama: 'kentang', nota: 'potong batang 1 cm' },
          { nama: 'minyak untuk menggoreng', nota: 'atau 2 sudu besar jika guna air fryer' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 250, unit: 'g', nama: 'daging kisar' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos keju',
        bahan: [
          { qty: 1.5, unit: 'sudu besar', nama: 'mentega' },
          { qty: 1.5, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 1.25, unit: 'cawan', nama: 'susu segar' },
          { qty: 150, unit: 'g', nama: 'keju cheddar', nota: 'parut sendiri', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk paprika' }
        ]
      },
      {
        tajuk: 'Tabur',
        bahan: [
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam kentang', teks: 'Rendam kentang dalam air sejuk 15 minit untuk membuang kanji. Toskan dan keringkan betul-betul dengan tuala.', minit: 15 },
      { tajuk: 'Masak kentang', teks: 'Goreng pada 160°C 5 minit, angkat, kemudian goreng semula pada 180°C 3 minit sehingga rangup. Atau air fryer 200°C 20 minit, goncang dua kali. Tabur garam.', minit: 10 },
      { tajuk: 'Tumis daging', teks: 'Tumis bawang besar dan bawang putih. Masukkan daging, serbuk cili dan jintan. Masak sehingga tiada merah jambu, kemudian gaul sos tomato.', minit: 8 },
      { tajuk: 'Asas sos', teks: 'Cairkan mentega, kacau tepung 1 minit. Tuang susu sedikit demi sedikit sambil dikacau sehingga pekat dan licin.', minit: 4 },
      { tajuk: 'Masukkan keju', teks: 'Tutup api dahulu. Masukkan keju parut segenggam demi segenggam dan paprika, kacau sehingga cair.', petua: 'Keju yang dimasak di atas api besar menjadi berketul dan berminyak.' },
      { tajuk: 'Banjirkan', teks: 'Susun kentang dalam pinggan besar. Siram sos keju, tabur daging, daun bawang dan cili. Hidang segera.' }
    ],
    versiAnak: 'Asingkan sedikit daging yang ditumis sebelum serbuk cili masuk. Kentang goreng anak tanpa garam tambahan, siram satu sudu sos keju dan biar suam. Potong kentang pendek untuk si 2 tahun.',
    petua: [
      'Keju yang sudah siap diparut bersalut kanji dan kurang licin bila cair — parut sendiri dari blok.',
      'Ganti daging dengan ayam suwir barbeku untuk rasa lain.'
    ],
    amaran: [MINYAK, KEJU, 'Mengandungi susu dan gandum — alahan biasa.', 'Tinggi garam dan lemak — hidangan sekali-sekala.']
  },

  // ---------------- Fine Dining ----------------
  {
    id: 'beef-wellington',
    nama: 'Beef Wellington',
    ringkasan: 'Hidangan paling terkenal di Hell\'s Kitchen: batang pinang lembu dibalut cendawan dan hirisan daging salai, kemudian pastri keemasan. Tanpa ham dan tanpa wain.',
    kategori: 'fine-dining',
    negara: 'gb',
    masa: 150,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 5,
    tag: ['daging', 'steak', 'pastri', 'hells kitchen', 'masterchef', 'hari istimewa', 'ulang tahun perkahwinan'],
    tukarHalal: [
      { asal: 'Ham Parma (babi)', ganti: 'Hirisan nipis daging lembu salai atau ayam belanda salai berlogo halal' },
      { asal: 'Wain merah atau brandi dalam sos', ganti: 'Stok daging pekat, thyme dan sedikit jus lemon' }
    ],
    simpan: { peti: 2, beku: 0, panaskan: 'Ketuhar 160°C 12–15 minit sampai daging panas berasap di tengah (74°C).', nota: 'Pastri tidak akan serangup baru. Boleh dibalut sehari awal dan disimpan mentah dalam peti, kemudian terus dibakar.' },
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 800, unit: 'g', nama: 'daging batang pinang', nota: 'bahagian tengah, sekata, sebatang' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1.5, unit: 'sudu besar', nama: 'mustard', semakHalal: true }
        ]
      },
      {
        tajuk: 'Lapisan cendawan (duxelles)',
        bahan: [
          { qty: 500, unit: 'g', nama: 'cendawan butang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'sudu teh', nama: 'thyme kering' }
        ]
      },
      {
        tajuk: 'Balutan',
        bahan: [
          { qty: 150, unit: 'g', nama: 'daging salai hirisan nipis', nota: 'lembu atau ayam belanda', semakHalal: true },
          { qty: 400, unit: 'g', nama: 'puff pastri', nota: 'cairkan dalam peti', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'kuning telur', nota: 'untuk sapu' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'stok daging', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'jus lemon' },
          { qty: 0.25, unit: 'sudu teh', nama: 'thyme kering' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega sejuk' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan daging', teks: 'Lap daging kering, tabur garam dan lada. Perangkan semua sisi dengan minyak dan api besar, lebih kurang 1 minit setiap sisi. Jangan basuh kuali. Sapu mustard ketika panas, kemudian sejukkan dalam peti.', minit: 20, petua: 'Daging mesti sejuk sebelum dibalut. Daging panas mencairkan pastri.' },
      { tajuk: 'Cendawan', teks: 'Kisar cendawan dan bawang putih halus. Masak dengan mentega dan thyme tanpa minyak tambahan sehingga semua air kering dan jadi seperti pes. Sejukkan.', minit: 15, petua: 'Cendawan yang masih basah ialah punca utama pastri lembik.' },
      { tajuk: 'Gulung pertama', teks: 'Hampar plastik pembalut. Susun daging salai bertindih dan ratakan cendawan di atasnya. Letak daging di tengah, gulung ketat dan pulas hujung plastik. Sejukkan dalam peti.', minit: 20 },
      { tajuk: 'Balut pastri', teks: 'Canai pastri setebal 4 mm. Buka plastik, letak gulungan dan balut kemas dengan sambungan di bawah. Potong lebihan. Sapu kuning telur dan sejukkan lagi.', minit: 15 },
      { tajuk: 'Bakar', teks: 'Panaskan ketuhar dan dulang pada 200°C. Sapu kuning telur sekali lagi, kelar corak cetek dan bakar sehingga perang keemasan. Mula semak suhu tengah pada minit ke-30: 63°C untuk merah jambu, atau sambung bakar kepada 71°C untuk masak penuh (lebih kurang 45 minit). Jika pastri terlalu perang, tutup dengan kerajang.', minit: 35 },
      { tajuk: 'Rehatkan', teks: 'Rehatkan 10 minit sebelum dipotong. Suhu naik sedikit lagi dan jus kekal di dalam.', minit: 10 },
      { tajuk: 'Sos & hidang', teks: 'Dalam kuali tadi, didihkan stok, thyme dan jus lemon sehingga tinggal separuh. Tutup api dan kacau mentega sejuk sehingga berkilat. Potong Wellington setebal 3 cm dengan pisau bergerigi.', minit: 8 }
    ],
    versiAnak: 'Potong bahagian hujung untuk anak kerana paling masak, dan pastikan daging mereka tiada merah jambu — sambung bakar kepingan itu 5–8 minit jika perlu. Untuk si 2 tahun, cincang halus dan hidang dengan kentang putar.',
    petua: [
      'Termometer daging (sekitar RM30) ialah pelaburan terbaik untuk resepi ini.',
      'Minta penjual potong batang pinang bahagian tengah dan ikat supaya bulat sekata.',
      'Hidang dengan kentang putar dan asparagus atau buncis.'
    ],
    amaran: [
      'Ibu mengandung, warga emas dan anak kecil: daging mesti masak penuh (71°C), tiada merah jambu.',
      'Puff pastri: semak logo halal — ada yang menggunakan lemak haiwan.',
      'Mengandungi gandum, susu, telur dan mustard — alahan makanan.'
    ]
  },
  {
    id: 'kekapis-puri-kacang',
    nama: 'Kekapis Sear & Puri Kacang Pis',
    ringkasan: 'Pembuka selera klasik Hell\'s Kitchen: kekapis berkerak keemasan, lembut di dalam, atas puri kacang pis hijau dan mentega lemon. Siap 25 minit.',
    kategori: 'fine-dining',
    negara: 'fr',
    masa: 25,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['kekapis', 'scallop', 'makanan laut', 'hells kitchen', 'pembuka selera', 'hari istimewa'],
    tukarHalal: [{ asal: 'Wain putih dalam sos mentega', ganti: 'Jus lemon dan sedikit stok ayam' }],
    simpan: { peti: 1, beku: 0, panaskan: 'Panaskan puri perlahan dengan sedikit air. Kekapis: sekejap sahaja sampai panas.', nota: 'Kekapis jadi liat bila dipanaskan — masak secukupnya. Puri sahaja tahan 2 hari dalam peti atau 1 bulan beku.' },
    bahan: [
      {
        tajuk: 'Kekapis',
        bahan: [
          { qty: 12, unit: 'biji', nama: 'kekapis besar (scallop)', nota: 'cairkan dalam peti, buang otot tepi' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1.5, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Puri kacang pis',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'kacang pis beku' },
          { qty: 2, unit: 'sudu besar', nama: 'krim masakan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 5, unit: 'helai', nama: 'daun pudina', nota: 'pilihan' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Mentega lemon',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'mentega' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 2, unit: 'sudu besar', nama: 'stok ayam', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Keringkan kekapis', teks: 'Tekan kekapis dengan tisu dapur sehingga betul-betul kering. Biar 10 minit atas tisu baru.', minit: 10, petua: 'Kekapis basah akan mengukus dan tidak berkerak.' },
      { tajuk: 'Puri', teks: 'Rebus kacang pis 3 minit. Simpan sedikit air rebusan. Kisar panas-panas dengan krim, mentega, pudina dan garam sehingga licin; cairkan dengan air rebusan. Tapis jika mahu sangat halus.', minit: 5 },
      { tajuk: 'Sear', teks: 'Panaskan kuali berat dan minyak sehingga hampir berasap. Tabur garam pada kekapis dan susun ikut arah jam, berjarak. Jangan diusik 2 minit.', minit: 2, petua: 'Susun ikut arah jam supaya senang ingat yang mana masuk dahulu.' },
      { tajuk: 'Balikkan', teks: 'Balikkan bila bawahnya perang keemasan. Masukkan mentega dan bawang putih, dan senduk mentega berbuih ke atas kekapis. Masak sehingga isinya legap dan pejal hingga ke tengah.', minit: 2 },
      { tajuk: 'Sos', teks: 'Angkat kekapis. Masukkan jus lemon dan stok ke dalam kuali, kacau 30 saat.' },
      { tajuk: 'Hidang', teks: 'Sapu puri panas atas pinggan dengan belakang sudu. Susun 3 biji kekapis setiap orang dan titiskan mentega lemon. Hidang segera.' }
    ],
    versiAnak: 'Puri kacang pis sangat sesuai untuk kedua-dua anak — kurangkan garam. Masak kekapis anak seminit lebih lama sehingga legap sepenuhnya dan potong kecil kerana teksturnya kenyal. Beri sedikit dahulu jika belum pernah makan kerang.',
    petua: [
      'Kekapis beku dari pasar raya sudah memadai. Pilih yang tertulis "dry" atau tanpa tambahan air.',
      'Terlalu mahal? Guna udang besar — masa memasak hampir sama.'
    ],
    amaran: ['Kekapis ialah kerang — alahan makanan laut boleh serius.', 'Ibu mengandung dan anak kecil: kekapis mesti legap dan masak penuh (63°C).', 'Mengandungi susu — alahan biasa.']
  },
  {
    id: 'lava-coklat',
    nama: 'Lava Coklat',
    ringkasan: 'Resepi ke-500 kita! Kek coklat panas yang mengalir bila dibelah. Lava datang daripada coklat beku di tengah, jadi keknya masak penuh — tiada adunan mentah.',
    kategori: 'fine-dining',
    negara: 'fr',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['coklat', 'lava cake', 'kek', 'pencuci mulut', 'masterchef', 'molten', 'hari istimewa', 'hari jadi'],
    simpan: { peti: 2, beku: 4, panaskan: 'Bakar terus dari beku 200°C 18–20 minit. Yang sudah siap: microwave 20–30 saat supaya lava cair semula.', nota: 'Paling baik dibekukan mentah dalam ramekin, bertutup rapat. Bakar ketika tetamu tiba.' },
    bahan: [
      {
        tajuk: 'Lava (inti beku)',
        bahan: [
          { qty: 100, unit: 'g', nama: 'coklat masakan gelap', semakHalal: true },
          { qty: 80, unit: 'ml', nama: 'krim masakan', semakHalal: true }
        ]
      },
      {
        tajuk: 'Kek',
        bahan: [
          { qty: 150, unit: 'g', nama: 'coklat masakan gelap', semakHalal: true },
          { qty: 120, unit: 'g', nama: 'mentega', nota: 'tambah sedikit untuk acuan' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'suhu bilik' },
          { qty: 80, unit: 'g', nama: 'gula halus' },
          { qty: 70, unit: 'g', nama: 'tepung gandum' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk koko', nota: 'untuk acuan' },
          { nama: 'garam', nota: 'secubit' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'strawberi', nota: 'atau buah lain' },
          { qty: 1, unit: 'sudu besar', nama: 'gula aising', nota: 'tabur' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Buat lava', teks: 'Panaskan krim sehingga berwap, tuang atas coklat dan kacau licin. Sudukan 6 longgok ke atas plastik dan bekukan sehingga keras.', minit: 45, petua: 'Boleh dibuat sehari awal.' },
      { tajuk: 'Sediakan acuan', teks: 'Sapu mentega pada 6 ramekin (150 ml) dan tabur serbuk koko. Ketuk lebihannya. Panaskan ketuhar 200°C.' },
      { tajuk: 'Cairkan coklat', teks: 'Cairkan coklat dan mentega dalam mangkuk atas periuk air panas. Biar suam.', minit: 5 },
      { tajuk: 'Adunan', teks: 'Pukul telur dan gula sehingga kembang dan pucat, 3–4 minit. Kaup masuk coklat cair, kemudian tepung dan garam sehingga sebati.', minit: 4 },
      { tajuk: 'Isi', teks: 'Isi ramekin separuh. Tekan seketul lava beku ke tengah dan tutup dengan baki adunan sehingga lava tidak kelihatan.' },
      { tajuk: 'Bakar', teks: 'Bakar 14–16 minit. Bahagian atas dan tepi mesti kering, pejal dan mengembang, bukan bergoyang seperti cecair.', minit: 15, petua: 'Cucuk lidi 1 cm dari tepi: mesti keluar bersih. Bahagian tengah basah kerana lava, bukan adunan mentah.' },
      { tajuk: 'Terbalikkan', teks: 'Rehat 1–2 minit. Larikan pisau di tepi dan terbalikkan ke pinggan. Tabur gula aising dan hidang segera dengan buah.', minit: 2 }
    ],
    versiAnak: 'Lava sangat panas: belah dan tunggu 10 minit sebelum diberi kepada anak. Beri separuh sahaja kerana tinggi gula dan coklat. Potong strawberi kecil untuk si 2 tahun. Si 5 tahun boleh menabur koko dalam acuan.',
    petua: [
      'Tiada ramekin? Cawan muffin logam pun boleh — kurangkan masa kepada 11–12 minit.',
      'Hidang dengan seketul aiskrim vanila buatan sendiri.'
    ],
    amaran: ['Coklat: pilih yang berlogo halal dan tanpa perisa minuman keras.', 'Mengandungi telur, susu dan gandum — alahan biasa. Sesetengah coklat mengandungi kesan kacang.', 'Jangan rasa adunan mentah — ada telur mentah.']
  }
];
