import type { Resepi } from '../types';

// Masakan Cina versi halal.
// TIADA lemak babi, daging babi, sosej cina (lap cheong) atau arak masak (Shaoxing / hua tiao / mirin).
// Sos tiram, kicap, minyak bijan, kulit wantan / siu mai dan bebola ikan: semak logo halal JAKIM.
const TANPA_ARAK = 'Resepi asal guna arak masak Cina — di sini diganti dengan stok ayam dan sedikit cuka. Rasa tetap sedap dan 100% halal.';

export const CINA: Resepi[] = [
  {
    id: 'nasi-ayam-hainan',
    nama: 'Nasi Ayam Hainan',
    ringkasan: 'Ayam rebus licin berkilat, nasi berminyak wangi halia-pandan, sos cili halia dan sup jernih. Kegemaran semua umur.',
    kategori: 'cina-halal',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['nasi', 'ayam', 'hainan', 'budak suka'],
    bahan: [
      {
        tajuk: 'Ayam rebus',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (±1.5 kg)', nota: 'bersihkan, simpan lemak kulit di bahagian ekor' },
          { qty: 1, unit: 'sudu besar', nama: 'garam kasar', nota: 'untuk gosok kulit' },
          { qty: 3, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 4, unit: 'batang', nama: 'daun bawang', nota: 'ikat' },
          { qty: 3, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true }
        ]
      },
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras', nota: 'basuh, toskan kering' },
          { qty: 3, unit: 'sudu besar', nama: 'lemak ayam atau minyak masak', nota: 'lemak dari ayam tadi' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'cincang' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 3.5, unit: 'cawan', nama: 'air rebusan ayam' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sos cili & sup',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'cili merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 3, unit: 'biji', nama: 'limau kasturi', nota: 'perah' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'air rebusan ayam' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'hiris, untuk hidang' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap pekat', semakHalal: true, nota: 'untuk hidang' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Bersihkan ayam',
        teks: 'Gosok seluruh kulit ayam dengan garam kasar untuk buang kotoran dan buat kulit licin. Bilas. Potong lemak di bahagian ekor dan simpan untuk nasi.'
      },
      {
        tajuk: 'Rebus perlahan',
        teks: 'Didihkan air bersama halia dan daun bawang. Masukkan ayam (dada ke bawah), biar mendidih semula, kemudian kecilkan api paling perlahan — air hanya bergetar, tidak menggelegak.',
        minit: 35,
        petua: 'Rebus perlahan = isi lembut berjus. Air yang menggelegak buat isi liat dan kulit pecah.'
      },
      { tajuk: 'Rehat dalam air', teks: 'Tutup api, tutup periuk dan biarkan ayam dalam air panas.', minit: 15 },
      {
        tajuk: 'Rendam air ais',
        teks: 'Angkat ayam dan terus rendam dalam air ais. Ini membuatkan kulit kenyal dan berkilat. Lumur dengan minyak bijan dan kicap cair. Simpan air rebusan.',
        minit: 10
      },
      {
        tajuk: 'Masak nasi',
        teks: 'Cairkan lemak ayam dalam kuali. Tumis bawang putih dan halia sehingga wangi. Masukkan beras, goreng 2 minit sehingga bersalut minyak. Pindahkan ke periuk nasi bersama pandan, air rebusan ayam dan garam. Masak seperti biasa.',
        minit: 25
      },
      {
        tajuk: 'Sos cili',
        teks: 'Kisar cili, bawang putih, halia, gula, garam dan air rebusan. Masukkan perahan limau kasturi.'
      },
      { tajuk: 'Sup', teks: 'Perasakan baki air rebusan dengan garam dan lada putih. Tabur daun bawang.' },
      {
        tajuk: 'Potong & hidang',
        teks: 'Potong ayam ikut sendi kepada ketulan kecil. Susun di atas timun, siram sedikit kicap cair dan minyak bijan. Hidang dengan nasi, sos cili, kicap pekat dan sup.'
      }
    ],
    petua: ['Ayam panggang: selepas langkah 4, lumur dengan madu + kicap dan bakar dalam ketuhar 200°C selama 20 minit.'],
    versiAnak: 'Nasi ayam memang mesra budak — nasi minyak, isi ayam tanpa tulang, sup dan kicap pekat. Jauhkan sos cili.',
    amaran: ['Pastikan ayam masak sepenuhnya — tiada cecair merah jambu bila bahagian peha dicucuk. Ini penting untuk ibu menyusu dan budak-budak.']
  },
  {
    id: 'char-kuey-teow',
    nama: 'Char Kuey Teow',
    ringkasan: 'Kuey teow goreng api besar dengan udang, kerang, telur, taugeh dan kucai — versi halal tanpa lemak babi dan sosej cina.',
    kategori: 'cina-halal',
    masa: 25,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 2,
    tag: ['kuey teow', 'goreng', 'udang', 'penang'],
    bahan: [
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap pekat', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'air' }
        ]
      },
      {
        tajuk: 'Kuey teow',
        bahan: [
          { qty: 400, unit: 'g', nama: 'kuey teow basah', semakHalal: true, nota: 'leraikan dengan tangan' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'cili boh', nota: 'ikut tahap pedas' },
          { qty: 10, unit: 'ekor', nama: 'udang sederhana', nota: 'kupas' },
          { qty: 1, unit: 'cawan', nama: 'kerang', nota: 'celur, kopek — pilihan' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 1.5, unit: 'cawan', nama: 'taugeh' },
          { qty: 1, unit: 'genggam', nama: 'kucai', nota: 'potong 2 inci' },
          { qty: 1, unit: 'cubit', nama: 'lada putih' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sedia semua', teks: 'Bancuh sos. Susun semua bahan dekat dapur — char kuey teow siap dalam 5 minit dan tak boleh berhenti.' },
      {
        tajuk: 'Panaskan kuali',
        teks: 'Panaskan kuali besi sehingga berasap. Masukkan minyak, kemudian bawang putih dan cili boh. Kacau 10 saat.',
        minit: 1
      },
      { tajuk: 'Udang', teks: 'Masukkan udang, goreng sehingga merah.', minit: 1 },
      {
        tajuk: 'Kuey teow',
        teks: 'Masukkan kuey teow dan sos. Gaul dengan sudip — angkat dan balikkan, jangan kacau seperti kacau bubur supaya kuey teow tak hancur. Biar sedikit hangus di bawah untuk bau "wok hei".',
        minit: 2
      },
      {
        tajuk: 'Telur',
        teks: 'Tolak kuey teow ke tepi. Pecahkan telur di ruang kosong, biar separuh masak, kemudian tutup dengan kuey teow dan gaul.',
        minit: 1
      },
      { tajuk: 'Sayur & kerang', teks: 'Masukkan taugeh, kucai dan kerang. Gaul 30 saat sahaja — taugeh mesti masih rangup. Tabur lada putih dan angkat.', minit: 1 }
    ],
    petua: [
      'Masak 1–2 hidangan sekali sahaja. Kuali yang penuh = kuey teow berair, bukan garing.',
      'Versi asal guna lemak babi dan sosej cina (lap cheong). Versi halal ini guna minyak biasa — tambah sedikit minyak sapi untuk lebih wangi.'
    ],
    versiAnak: 'Goreng sebahagian dahulu tanpa cili boh. Potong kuey teow pendek untuk si 2 tahun dan tinggalkan kerang.',
    amaran: ['Kerang mesti dimasak hingga masak — kerang separuh masak berisiko keracunan makanan, terutama untuk ibu menyusu dan budak.', 'Udang dan kerang — alahan makanan laut.']
  },
  {
    id: 'kuey-teow-sup-ayam',
    nama: 'Kuey Teow Sup Ayam',
    ringkasan: 'Kuey teow licin dalam sup ayam & udang yang jernih manis, dengan ayam carik, kucai dan minyak bawang goreng — gaya Ipoh.',
    kategori: 'cina-halal',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['kuey teow', 'sup', 'ayam', 'ipoh', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 2, unit: 'keping', nama: 'dada ayam bertulang', nota: 'atau 1 ekor ayam kampung kecil' },
          { qty: 300, unit: 'g', nama: 'tulang ayam' },
          { qty: 10, unit: 'ekor', nama: 'udang', nota: 'kupas — simpan kepala & kulit' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 10, unit: 'cawan', nama: 'air' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula batu atau gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Minyak bawang',
        bahan: [
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 500, unit: 'g', nama: 'kuey teow basah', semakHalal: true },
          { qty: 1, unit: 'cawan', nama: 'taugeh' },
          { qty: 1, unit: 'genggam', nama: 'kucai', nota: 'potong 2 inci' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan', semakHalal: true, nota: 'pilihan' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'hiris, dalam kicap — untuk dewasa' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Goreng kulit udang',
        teks: 'Goreng kepala dan kulit udang dengan 1 sudu minyak sehingga merah dan wangi. Inilah rahsia sup Ipoh yang manis.',
        minit: 3
      },
      {
        tajuk: 'Rebus sup',
        teks: 'Masukkan air, tulang ayam, dada ayam, halia dan bawang putih ke dalam periuk bersama kulit udang. Didihkan, buang buih, kemudian reneh dengan api perlahan.',
        minit: 20
      },
      { tajuk: 'Angkat ayam', teks: 'Angkat dada ayam selepas 20 minit (sudah masak). Rendam dalam air sejuk, kemudian carik halus. Teruskan reneh sup.', minit: 30 },
      { tajuk: 'Udang', teks: 'Rebus isi udang dalam sup sehingga merah dan bengkok, kira-kira 2 minit. Angkat.', minit: 2 },
      {
        tajuk: 'Minyak bawang',
        teks: 'Goreng bawang merah hiris dalam minyak api sederhana sehingga perang keemasan. Toskan — simpan bawang goreng dan minyaknya.',
        minit: 8
      },
      { tajuk: 'Tapis & perasa', teks: 'Tapis sup. Perasakan dengan garam, gula dan lada putih. Sup sepatutnya jernih, manis dan sedikit berlemak.' },
      {
        tajuk: 'Celur',
        teks: 'Celur kuey teow, taugeh dan kucai dalam air mendidih 20 saat. Toskan ke dalam mangkuk.',
        minit: 1
      },
      {
        tajuk: 'Hidang',
        teks: 'Susun ayam carik dan udang di atas. Siram 1 sudu kecil minyak bawang dan sedikit kicap, tuang sup panas, tabur bawang goreng dan daun bawang. Hidang dengan cili padi berkicap untuk orang dewasa.'
      }
    ],
    petua: ['Buat sup dua kali ganda dan bekukan — boleh jadi asas mi sup, bubur atau sup sayur untuk budak.', 'Lebih cepat: guna stok ayam siap dan dada ayam tanpa tulang.'],
    versiAnak: 'Tak pedas, lembut dan berkhasiat — sesuai untuk si 2 dan 5 tahun. Potong kuey teow pendek dan biar sup suam. Sup tanpa garam juga sesuai sebagai stok makanan bayi 9 bulan+.',
    amaran: ['Udang — alahan makanan laut. Tinggalkan kulit udang jika ada ahli keluarga yang alah.']
  },
  {
    id: 'siu-mai-ayam',
    nama: 'Siu Mai Ayam & Udang',
    ringkasan: 'Dim sum kukus berinti ayam cincang dan udang yang berjus, dibalut kulit wantan kuning. Lebih sedap dari kedai!',
    kategori: 'cina-halal',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 24,
    tag: ['dim sum', 'kukus', 'ayam', 'udang', 'budak suka'],
    bahan: [
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 400, unit: 'g', nama: 'ayam cincang', nota: 'peha lebih berjus' },
          { qty: 200, unit: 'g', nama: 'udang', nota: 'kupas, cincang kasar' },
          { qty: 4, unit: 'biji', nama: 'cendawan shiitake kering', nota: 'rendam, potong dadu kecil' },
          { qty: 1, unit: 'batang', nama: 'lobak merah kecil', nota: 'parut halus' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' },
          { qty: 1, unit: 'sudu teh', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'biji', nama: 'putih telur' }
        ]
      },
      {
        tajuk: 'Balut',
        bahan: [
          { qty: 24, unit: 'keping', nama: 'kulit wantan kuning (bulat atau segi empat)', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'lobak merah parut atau telur ikan', nota: 'hiasan atas' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Gaul inti',
        teks: 'Masukkan semua bahan inti dalam mangkuk. Gaul dan hempas-hempas dengan tangan ke satu arah selama 3–4 minit sehingga melekit dan kenyal.',
        minit: 4,
        petua: 'Hempas inti ini rahsia siu mai yang "bouncy" dan tak berderai.'
      },
      { tajuk: 'Sejukkan', teks: 'Masukkan inti dalam peti sejuk supaya mudah dibentuk.', minit: 20 },
      {
        tajuk: 'Balut',
        teks: 'Buat bulatan dengan ibu jari dan jari telunjuk. Letak kulit di atasnya, masukkan 1 sudu besar inti, tekan perlahan ke bawah sambil picit pinggang siu mai. Ratakan permukaan atas dengan sudu basah dan ketuk bawahnya di atas meja supaya rata.'
      },
      { tajuk: 'Hias', teks: 'Letak sedikit lobak merah parut di tengah setiap satu.' },
      {
        tajuk: 'Kukus',
        teks: 'Susun di atas pengukus yang dilapik kertas minyak berlubang atau daun kubis. Kukus api besar.',
        minit: 10
      }
    ],
    petua: ['Simpan siu mai mentah dalam peti beku di atas dulang, kemudian masukkan dalam beg. Kukus terus dari beku 15 minit — bekal sarapan hujung minggu!'],
    versiAnak: 'Siu mai lembut sesuai untuk si 2 tahun — potong empat. Si 5 tahun boleh tolong balut!',
    amaran: ['Udang — alahan makanan laut. Ganti dengan ayam semua jika perlu.', 'Kulit wantan biasa mengandungi telur dan gluten.']
  },
  {
    id: 'pau-ayam',
    nama: 'Pau Ayam',
    ringkasan: 'Pau kukus putih gebu berinti ayam masak kicap manis berkuah pekat — sarapan, bekal sekolah, minum petang.',
    kategori: 'cina-halal',
    masa: 150,
    tahap: 'Mencabar',
    pedas: 0,
    hidangan: 12,
    tag: ['pau', 'kukus', 'ayam', 'bekal'],
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 500, unit: 'g', nama: 'tepung pau (tepung gandum rendah protein)', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'yis segera', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 80, unit: 'g', nama: 'gula halus' },
          { qty: 260, unit: 'ml', nama: 'air suam atau susu suam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak atau mentega putih (shortening)', semakHalal: true }
        ]
      },
      {
        tajuk: 'Inti ayam',
        bahan: [
          { qty: 400, unit: 'g', nama: 'isi peha ayam', nota: 'potong dadu kecil' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'dadu' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos hoisin', semakHalal: true, nota: 'pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan 2 sudu besar air' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Inti',
        teks: 'Tumis bawang besar dan bawang putih. Masukkan ayam, masak sehingga berubah warna. Masukkan sos, gula, lada dan air. Reneh sehingga ayam masak, kemudian pekatkan dengan bancuhan tepung jagung. Tambah minyak bijan. Sejukkan sepenuhnya.',
        minit: 15,
        petua: 'Inti mesti sejuk dan pekat — inti panas atau cair akan bocor semasa dibalut.'
      },
      {
        tajuk: 'Uli doh',
        teks: 'Campur tepung, yis, serbuk penaik dan gula. Masukkan air suam sedikit demi sedikit, kemudian minyak. Uli 10 minit sehingga sangat licin seperti kulit bayi.',
        minit: 10
      },
      { tajuk: 'Naik pertama', teks: 'Tutup dan biarkan doh naik dua kali ganda di tempat suam.', minit: 45 },
      {
        tajuk: 'Bahagi & balut',
        teks: 'Tumbuk doh untuk keluarkan angin, bahagi kepada 12 (±65 g). Leperkan setiap bebola — tepi lebih nipis, tengah tebal. Letak 1 sudu besar inti, kumpul tepi dan pintal di atas sehingga rapat. Letak atas kertas minyak segi empat.'
      },
      { tajuk: 'Naik kedua', teks: 'Biarkan pau naik sedikit lagi.', minit: 20 },
      {
        tajuk: 'Kukus',
        teks: 'Didihkan air pengukus dahulu. Kukus api sederhana besar. Balut tudung dengan kain supaya air tak menitis.',
        minit: 12
      },
      {
        tajuk: 'Rehat sekejap',
        teks: 'Tutup api tetapi jangan buka tudung terus — tunggu 3 minit supaya pau tidak mengecut dan berkedut.',
        minit: 3
      }
    ],
    petua: ['Bekukan pau yang telah dikukus. Panaskan dengan mengukus 8–10 minit terus dari beku.', 'Inti lain: kaya, kacang merah atau kari ayam kentang.'],
    versiAnak: 'Tak pedas — sesuai untuk semua budak. Untuk si 2 tahun, carik pau dan pastikan inti sudah suam (inti panas kekal panas lama).',
    amaran: ['Inti dalam pau boleh jauh lebih panas dari kulitnya — belah dan biar sejuk dulu untuk budak.']
  },
  {
    id: 'ayam-kung-pao',
    nama: 'Ayam Kung Pao',
    ringkasan: 'Ayam goreng tumis kering dengan cili kering, kacang gajus dan sos masam manis berkilat. Laju habis dengan nasi putih.',
    kategori: 'cina-halal',
    masa: 35,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['ayam', 'tumis', 'kacang', 'szechuan'],
    bahan: [
      {
        tajuk: 'Perap',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi peha ayam', nota: 'potong dadu 2 cm' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap pekat', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'cuka hitam atau cuka biasa', semakHalal: true },
          { qty: 1.5, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung' },
          { qty: 4, unit: 'sudu besar', nama: 'stok ayam atau air' }
        ]
      },
      {
        tajuk: 'Tumis',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 10, unit: 'batang', nama: 'cili kering', nota: 'gunting 2, buang biji' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada Szechuan', nota: 'pilihan' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 4, unit: 'batang', nama: 'daun bawang', nota: 'potong 1 inci' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang gajus atau kacang tanah goreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan bahan perap.', minit: 15 },
      { tajuk: 'Bancuh sos', teks: 'Campur semua bahan sos dalam mangkuk kecil.' },
      { tajuk: 'Goreng ayam', teks: 'Panaskan minyak api besar. Ratakan ayam dan biar perang sebelah sebelum dikacau. Masak sehingga hampir masak. Angkat.', minit: 5 },
      {
        tajuk: 'Cili kering',
        teks: 'Kecilkan api. Masukkan cili kering dan lada Szechuan, kacau sehingga cili gelap sedikit dan wangi (jangan hangus hitam).',
        minit: 1
      },
      { tajuk: 'Tumis', teks: 'Masukkan bawang putih, halia dan bahagian putih daun bawang. Kemudian kembalikan ayam.', minit: 1 },
      { tajuk: 'Sos', teks: 'Kacau sos dan tuang. Gaul sehingga sos pekat dan menyalut ayam.', minit: 2 },
      { tajuk: 'Kacang', teks: 'Tutup api, masukkan kacang dan daun bawang hijau. Hidang segera supaya kacang rangup.' }
    ],
    petua: [TANPA_ARAK],
    versiAnak: 'Goreng satu bahagian ayam dengan sos sahaja, tanpa cili kering dan lada Szechuan. Tinggalkan kacang untuk bawah 5 tahun.',
    amaran: ['Kacang gajus / kacang tanah — alahan, dan kacang bulat berisiko tercekik untuk budak bawah 5 tahun.']
  },
  {
    id: 'sup-wantan',
    nama: 'Sup Wantan Ayam',
    ringkasan: 'Wantan berinti ayam dan udang dalam sup jernih berlada putih dengan sawi. Ringan, panas, menenangkan.',
    kategori: 'cina-halal',
    masa: 50,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sup', 'wantan', 'ayam', 'budak suka'],
    bahan: [
      {
        tajuk: 'Wantan',
        bahan: [
          { qty: 250, unit: 'g', nama: 'ayam cincang' },
          { qty: 100, unit: 'g', nama: 'udang', nota: 'cincang, pilihan' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris halus' },
          { qty: 1, unit: 'sudu teh', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 25, unit: 'keping', nama: 'kulit wantan', semakHalal: true }
        ]
      },
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 6, unit: 'cawan', nama: 'stok ayam' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'goreng garing' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'ikat', nama: 'sawi atau pak choy' },
          { qty: 1, unit: 'batang', nama: 'daun bawang', nota: 'hiris, hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Inti', teks: 'Gaul semua bahan inti (kecuali kulit) dan hempas-hempas sehingga melekit.', minit: 3 },
      {
        tajuk: 'Balut',
        teks: 'Letak 1 sudu teh inti di tengah kulit. Sapu air di tepi, lipat jadi segi tiga dan tekan keluar angin. Temukan dua bucu bawah dan lekatkan dengan air.',
        petua: 'Jangan terlalu banyak inti — wantan yang sedap ada "ekor" kulit yang licin berlipat.'
      },
      { tajuk: 'Sup', teks: 'Didihkan stok bersama halia. Perasakan dengan kicap, garam dan lada putih.', minit: 10 },
      {
        tajuk: 'Rebus wantan',
        teks: 'Rebus wantan dalam periuk air lain (supaya sup kekal jernih) sehingga terapung dan kulit lut sinar.',
        minit: 4
      },
      { tajuk: 'Sayur', teks: 'Celur sawi dalam air wantan seketika.', minit: 1 },
      { tajuk: 'Hidang', teks: 'Masukkan wantan dan sawi dalam mangkuk, tuang sup panas, tabur bawang putih goreng dan daun bawang.' }
    ],
    petua: ['Bekukan wantan mentah — rebus terus dari beku, tambah 2 minit.', 'Wantan goreng: goreng dalam minyak panas sehingga perang, cicah sos cili.'],
    versiAnak: 'Si 2 tahun: potong wantan kecil dan sejukkan sup. Ini sup terbaik bila budak demam atau selsema.',
    amaran: ['Udang — alahan makanan laut. Kulit wantan mengandungi gluten dan telur.']
  },
  {
    id: 'nasi-goreng-cina',
    nama: 'Nasi Goreng Cina',
    ringkasan: 'Nasi goreng putih berbutir dengan telur, udang, kacang pis dan daun bawang — gaya Yangzhou yang ringan dan wangi.',
    kategori: 'cina-halal',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['nasi goreng', 'telur', 'cepat', 'budak suka'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'nasi sejuk semalam', nota: 'leraikan' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'pukul dengan secubit garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 100, unit: 'g', nama: 'udang kecil', nota: 'kupas, pilihan' },
          { qty: 100, unit: 'g', nama: 'isi ayam atau daging salai ayam', nota: 'dadu kecil' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis & lobak merah beku' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true },
          { qty: 3, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Telur dahulu',
        teks: 'Panaskan 1 sudu minyak api besar. Tuang telur, kacau laju sehingga separuh masak dan berketul lembut. Angkat.',
        minit: 1
      },
      { tajuk: 'Tumis', teks: 'Tambah minyak. Tumis bawang putih, kemudian ayam dan udang sehingga masak.', minit: 3 },
      { tajuk: 'Sayur', teks: 'Masukkan kacang pis dan lobak.', minit: 1 },
      {
        tajuk: 'Nasi',
        teks: 'Masukkan nasi. Tekan dan gaul supaya setiap butir panas dan bersalut minyak. Tabur garam, kicap dan lada putih di sekeliling kuali.',
        minit: 4,
        petua: 'Nasi semalam yang sejuk lebih kering — tak melekat dan tak lembik.'
      },
      { tajuk: 'Satukan', teks: 'Kembalikan telur, masukkan daun bawang dan minyak bijan. Gaul sekejap dan hidang.' }
    ],
    petua: ['Tambah nanas dadu dan sedikit serbuk kari untuk nasi goreng nanas.'],
    versiAnak: 'Tak pedas — satu kuali untuk semua orang. Si 2 tahun boleh makan sendiri dengan sudu kecil.',
    amaran: ['Udang — alahan makanan laut, boleh tinggalkan.', 'Simpan nasi lebihan dalam peti sejuk dalam masa 1 jam selepas dimasak — nasi suhu bilik terlalu lama boleh menyebabkan keracunan.']
  },
  {
    id: 'ayam-masam-manis',
    nama: 'Ayam Masam Manis',
    ringkasan: 'Ayam goreng tepung rangup bersalut sos tomato masam manis dengan nanas, lada benggala dan bawang. Budak-budak rebut!',
    kategori: 'cina-halal',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'goreng', 'masam manis', 'budak suka'],
    bahan: [
      {
        tajuk: 'Ayam goreng',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi dada atau peha ayam', nota: 'potong ketul' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 4, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 4, unit: 'sudu besar', nama: 'tepung gandum' },
          { qty: 3, unit: 'cawan', nama: 'minyak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos cili', semakHalal: true, nota: 'tinggalkan untuk versi budak' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'cuka', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'air atau jus nanas' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung', nota: 'bancuh' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Sayur',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kepingan' },
          { qty: 1, unit: 'biji', nama: 'lada benggala merah/hijau', nota: 'potong kepingan' },
          { qty: 1, unit: 'cawan', nama: 'nanas', nota: 'potong dadu' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'potong, pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Salut ayam', teks: 'Gaul ayam dengan garam, lada dan telur. Kemudian golek dalam campuran tepung jagung dan tepung gandum.', minit: 5 },
      {
        tajuk: 'Goreng dua kali',
        teks: 'Goreng ayam dalam minyak panas sederhana sehingga masak dan kuning pucat. Angkat. Besarkan api dan goreng sekali lagi 1 minit sehingga perang garing.',
        minit: 12,
        petua: 'Goreng dua kali = ayam kekal rangup walaupun disalut sos.'
      },
      { tajuk: 'Tumis sayur', teks: 'Dalam kuali lain, tumis bawang putih dan bawang besar. Masukkan lada benggala dan nanas, kacau 1 minit (mesti masih rangup).', minit: 2 },
      { tajuk: 'Sos', teks: 'Masukkan sos tomato, sos cili, gula, cuka, air dan garam. Didihkan, kemudian pekatkan dengan bancuhan tepung jagung sehingga berkilat.', minit: 2 },
      { tajuk: 'Salut', teks: 'Tutup api. Masukkan ayam dan timun, gaul cepat-cepat sehingga bersalut. Hidang segera.' }
    ],
    petua: ['Boleh ganti ayam dengan ikan dori atau udang.', 'Bakar ayam dalam air fryer 200°C selama 12 minit untuk versi kurang minyak.'],
    versiAnak: 'Tinggalkan sos cili dan tambah 1 sudu besar sos tomato — inilah versi seluruh keluarga. Potong ayam kecil untuk si 2 tahun.',
    amaran: ['Minyak panas — jauhkan budak dari dapur semasa menggoreng.']
  },
  {
    id: 'yong-tau-foo',
    nama: 'Yong Tau Foo Sup',
    ringkasan: 'Tauhu, cili, terung dan bendi disumbat isi ikan, direbus dalam sup ikan bilis jernih. Cicah sos manis dan cili.',
    kategori: 'cina-halal',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['yong tau foo', 'tauhu', 'ikan', 'sup'],
    bahan: [
      {
        tajuk: 'Inti ikan',
        bahan: [
          { qty: 400, unit: 'g', nama: 'isi ikan tenggiri / isi ikan siap kisar', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 3, unit: 'sudu besar', nama: 'air ais' }
        ]
      },
      {
        tajuk: 'Untuk disumbat',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'tauhu keras', nota: 'potong segi tiga' },
          { qty: 4, unit: 'keping', nama: 'tauhu pok', nota: 'belah sedikit' },
          { qty: 4, unit: 'biji', nama: 'cili merah besar', nota: 'belah, buang biji' },
          { qty: 1, unit: 'biji', nama: 'terung', nota: 'potong serong 2 cm, belah tengah' },
          { qty: 6, unit: 'batang', nama: 'bendi', nota: 'belah' },
          { qty: 1, unit: 'ikat', nama: 'sawi', nota: 'untuk sup' }
        ]
      },
      {
        tajuk: 'Sup',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'ikan bilis', nota: 'basuh' },
          { qty: 8, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada putih' },
          { qty: 3, unit: 'sudu besar', nama: 'sos manis (hoisin)', semakHalal: true, nota: 'untuk cicah' },
          { qty: 3, unit: 'sudu besar', nama: 'sos cili', semakHalal: true, nota: 'untuk cicah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sup bilis', teks: 'Rebus ikan bilis dan bawang putih dalam air dengan api perlahan.', minit: 30 },
      {
        tajuk: 'Inti',
        teks: 'Gaul isi ikan dengan garam, gula, lada, tepung jagung dan air ais. Hempas-hempas ke dalam mangkuk sehingga melekit dan kenyal.',
        minit: 5
      },
      {
        tajuk: 'Sumbat',
        teks: 'Celup sudu dalam air. Sumbat inti ke dalam belahan tauhu, cili, terung dan bendi. Licinkan permukaan dengan sudu basah.',
        petua: 'Tabur sedikit tepung jagung dalam belahan dahulu supaya inti melekat.'
      },
      {
        tajuk: 'Goreng (pilihan)',
        teks: 'Goreng sebahagian (tauhu keras, terung) sehingga perang untuk rasa lain. Selebihnya terus direbus.',
        minit: 8
      },
      {
        tajuk: 'Rebus',
        teks: 'Tapis sup, perasakan dengan garam dan lada. Masukkan semua yong tau foo dan reneh sehingga inti ikan masak dan putih.',
        minit: 8
      },
      { tajuk: 'Hidang', teks: 'Masukkan sawi seketika. Hidang dalam mangkuk dengan sup, cicah sos manis dan sos cili.' }
    ],
    petua: ['Lebihan inti ikan boleh dibentuk bebola ikan dan direbus dalam sup yang sama.'],
    versiAnak: 'Sumbat tauhu dan terung tanpa cili untuk budak. Tauhu lembut dan sup jernih sesuai untuk si 2 tahun — potong kecil.',
    amaran: ['Tulang ikan halus — rasa inti dengan jari sebelum menyumbat jika kisar sendiri.', 'Ikan bilis — makanan laut.']
  },
  {
    id: 'sayur-campur-sos-tiram',
    nama: 'Sayur Campur Sos Tiram',
    ringkasan: 'Brokoli, kobis bunga, lobak, jagung muda dan cendawan ditumis rangup dalam sos tiram berkilat. Sayur yang budak pun habiskan.',
    kategori: 'cina-halal',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'tumis', 'cepat', 'sihat'],
    bahan: [
      {
        tajuk: 'Sayur',
        bahan: [
          { qty: 1, unit: 'kuntum', nama: 'brokoli', nota: 'potong kuntum kecil' },
          { qty: 0.5, unit: 'kuntum', nama: 'kobis bunga', nota: 'potong kuntum kecil' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris serong' },
          { qty: 8, unit: 'batang', nama: 'jagung muda', nota: 'belah dua' },
          { qty: 100, unit: 'g', nama: 'cendawan butang atau shiitake', nota: 'hiris' },
          { qty: 1, unit: 'genggam', nama: 'kacang pis manis (snow peas)', nota: 'pilihan' },
          { qty: 1, unit: 'keping', nama: 'tauhu keras', nota: 'goreng, potong — pilihan' },
          { qty: 8, unit: 'ekor', nama: 'udang', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Tumis & sos',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 0.5, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap cair', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'air atau stok ayam' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung', nota: 'bancuh dengan 2 sudu besar air' },
          { qty: 0.5, unit: 'sudu teh', nama: 'minyak bijan', semakHalal: true }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Celur sayur keras',
        teks: 'Celur brokoli, kobis bunga, lobak dan jagung muda dalam air mendidih bergaram selama 1 minit. Toskan dan bilas air sejuk supaya warna kekal terang.',
        minit: 1,
        petua: 'Celur dulu = sayur masak sekata dan kekal hijau, tak perlu tumis lama.'
      },
      { tajuk: 'Tumis', teks: 'Panaskan minyak api besar. Tumis bawang putih dan halia sehingga wangi. Masukkan udang (jika guna) dan cendawan.', minit: 2 },
      { tajuk: 'Sayur', teks: 'Masukkan semua sayur, kacang pis dan tauhu. Gaul laju.', minit: 1 },
      { tajuk: 'Sos', teks: 'Masukkan sos tiram, kicap, gula dan air. Biar mendidih.', minit: 1 },
      { tajuk: 'Pekatkan', teks: 'Tuang bancuhan tepung jagung sambil kacau sehingga sos pekat berkilat menyalut sayur. Tutup api dan titiskan minyak bijan.' }
    ],
    petua: ['Guna apa sahaja sayur dalam peti ais — sawi, kailan, kubis, lada benggala atau kacang buncis.'],
    versiAnak: 'Tak pedas. Untuk si 2 tahun, celur sayur sedikit lebih lama supaya lembut, dan potong kecil sebagai makanan jari. Brokoli "pokok kecil" biasanya kegemaran budak.',
    amaran: ['Jagung muda bulat — potong memanjang untuk budak bawah 5 tahun (risiko tercekik).']
  },
  {
    id: 'telur-tomato',
    nama: 'Telur Masak Tomato',
    ringkasan: 'Telur hancur lembut dalam sos tomato masam manis berjus. 15 minit siap — lauk rumah Cina paling popular.',
    kategori: 'cina-halal',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['telur', 'tomato', 'cepat', 'budak suka', 'murah'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'pukul dengan secubit garam' },
          { qty: 3, unit: 'biji', nama: 'tomato masak', nota: 'potong ulas' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 2, unit: 'batang', nama: 'daun bawang', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      {
        tajuk: 'Telur',
        teks: 'Panaskan 2 sudu minyak api sederhana besar. Tuang telur, biar sekejap kemudian tolak perlahan dari tepi ke tengah sehingga jadi ketulan besar yang masih lembut. Angkat.',
        minit: 1,
        petua: 'Angkat semasa telur masih sedikit basah — ia akan masak lagi dalam sos.'
      },
      { tajuk: 'Tomato', teks: 'Tambah minyak. Tumis bawang putih, kemudian tomato. Masak sehingga tomato lembut dan berair.', minit: 4 },
      { tajuk: 'Perasa', teks: 'Masukkan sos tomato, gula, garam dan air. Kacau sehingga jadi sos berjus.', minit: 1 },
      { tajuk: 'Satukan', teks: 'Kembalikan telur, gaul perlahan supaya bersalut sos. Tabur daun bawang dan hidang dengan nasi panas.' }
    ],
    petua: ['Siram atas nasi — kuahnya yang paling sedap.'],
    versiAnak: 'Lauk ideal untuk si 2 dan 5 tahun — lembut, masam manis dan tak pedas. Gaul terus dengan nasi.',
    amaran: ['Telur — alahan biasa. Pastikan telur masak, tidak cair, untuk budak kecil.']
  }
];
