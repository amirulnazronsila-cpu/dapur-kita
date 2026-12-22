// Fasa 19: Teknik Asas — panduan kemahiran memasak di dapur Malaysia.
// Setiap teknik: kenapa penting, alat, langkah, tanda betul, kesilapan biasa & resepi untuk berlatih.

export type KumpulanTeknik = 'persediaan' | 'rempah' | 'nasi-telur' | 'ikan-ayam' | 'masak' | 'kuih' | 'selamat';

export const KUMPULAN_TEKNIK: { id: KumpulanTeknik; nama: string; keterangan: string }[] = [
  { id: 'persediaan', nama: 'Pisau & persediaan', keterangan: 'Cara potong yang laju, sama saiz & selamat' },
  { id: 'rempah', nama: 'Rempah, tumis & santan', keterangan: 'Asas hampir semua lauk Melayu' },
  { id: 'nasi-telur', nama: 'Nasi, telur & stok', keterangan: 'Perkara harian yang patut jadi sempurna setiap kali' },
  { id: 'ikan-ayam', nama: 'Ikan & ayam', keterangan: 'Siang, potong & perap dengan betul' },
  { id: 'masak', nama: 'Goreng & kukus', keterangan: 'Kawal api dan minyak' },
  { id: 'kuih', nama: 'Doh & sukatan', keterangan: 'Untuk kuih, roti & biskut raya' },
  { id: 'selamat', nama: 'Kebersihan & simpanan', keterangan: 'Penting untuk anak kecil & ibu berpantang' }
];

export interface Teknik {
  id: string;
  nama: string;
  ringkas: string;
  kumpulan: KumpulanTeknik;
  tahap: 'Asas' | 'Sederhana';
  /** Anggaran masa untuk berlatih kali pertama. */
  masa: string;
  kenapa: string;
  alat: string[];
  langkah: { teks: string; tip?: string; minit?: number }[];
  /** Macam mana nak tahu kita dah buat betul. */
  tanda: string[];
  kesilapan: { salah: string; betul: string }[];
  /** Nota keselamatan / anak kecil / ibu berpantang. */
  awas?: string;
  /** Resepi dalam app untuk berlatih teknik ini. */
  resepi: string[];
  /** Kesan teknik ini dalam langkah resepi (untuk pautan automatik). */
  padan?: RegExp;
}

export const TEKNIK: Teknik[] = [
  // ---------------- Pisau & persediaan ----------------
  {
    id: 'teknik-pisau',
    nama: 'Pegang pisau & potongan asas',
    ringkas: 'Dadu, hiris, racik & mayang — sama saiz supaya masak sekata.',
    kumpulan: 'persediaan',
    tahap: 'Asas',
    masa: '15 min',
    kenapa:
      'Bahan yang dipotong sama saiz akan masak pada masa yang sama — tiada lobak yang masih keras sedangkan kentang dah hancur. Pegangan yang betul juga jadikan kerja laju dan jari selamat.',
    alat: ['Pisau tajam (pisau tumpul lebih bahaya — mudah tergelincir)', 'Papan pemotong', 'Kain basah atau tisu basah di bawah papan'],
    langkah: [
      { teks: 'Letak kain basah di bawah papan pemotong supaya papan tidak bergerak.' },
      { teks: 'Pegang pisau: ibu jari dan jari telunjuk mencubit pangkal mata pisau, tiga jari lain menggenggam pemegang.', tip: 'Pegangan "cubit" ini lebih stabil daripada memegang hujung pemegang sahaja.' },
      { teks: 'Tangan kiri jadi "cakar": bengkokkan hujung jari ke dalam, buku jari menghadap pisau. Mata pisau bergesel pada buku jari, bukan hujung jari.' },
      { teks: 'Potong satu sisi bahan supaya rata, kemudian letak sisi rata itu di bawah — bahan bulat tidak lagi bergolek.' },
      { teks: 'Gerakkan pisau ke depan dan ke bawah (macam menggergaji perlahan), bukan menekan terus ke bawah.' },
      { teks: 'Potongan asas: HIRIS (kepingan nipis), RACIK (jalur halus, cth. daun limau purut), DADU (kiub sama besar, cth. kentang kari 3 cm), MAYANG (hiris serong panjang, cth. cili & daun bawang).' }
    ],
    tanda: ['Kepingan hampir sama tebal dan saiz', 'Papan tidak bergerak semasa memotong', 'Jari tidak pernah berada di depan mata pisau'],
    kesilapan: [
      { salah: 'Guna pisau tumpul kerana "takut tajam"', betul: 'Asah pisau. Pisau tajam memotong dengan sedikit tekanan dan kurang tergelincir.' },
      { salah: 'Potong bahan bulat yang bergolek-golek', betul: 'Potong satu sisi dulu jadi rata, letak sisi itu di bawah.' },
      { salah: 'Kikis bahan dari papan dengan mata pisau', betul: 'Terbalikkan pisau dan guna bahagian belakang (tumpul) — mata kekal tajam.' }
    ],
    awas: 'Simpan pisau jauh dari tepi meja dan di luar capaian anak 2 & 5 tahun. Jangan letak pisau dalam sinki berisi air — tangan orang lain boleh terluka.',
    resepi: ['sup-sayur-campur', 'kari-ayam-mamak', 'sayur-campur-sos-tiram', 'nasi-goreng-kampung'],
    padan: /\b(potong dadu|dadu|racik|potong serong|hiris serong|mayang|potong kiub|potong kecil|hiris nipis)\b/i
  },
  {
    id: 'teknik-bawang',
    nama: 'Hiris bawang tanpa menangis',
    ringkas: 'Bawang merah, bawang besar & bawang putih — hiris, cincang & ketuk.',
    kumpulan: 'persediaan',
    tahap: 'Asas',
    masa: '10 min',
    kenapa:
      'Hampir setiap resepi bermula dengan bawang. Cara potong mengubah rasa: hirisan nipis cepat garing dan manis, cincang halus hilang dalam kuah, bawang putih diketuk lebih wangi.',
    alat: ['Pisau tajam', 'Papan pemotong', 'Mangkuk berisi air sejuk (pilihan)'],
    langkah: [
      { teks: 'Sejukkan bawang dalam peti sejuk 15–30 minit sebelum dipotong — kurang gas pedih mata yang terbebas.', tip: 'Pisau tajam juga kurangkan air mata kerana sel bawang kurang hancur.' },
      { teks: 'Potong hujung atas, kupas kulit. Untuk bawang besar, KEKALKAN pangkal akar supaya lapisan tidak berterabur.' },
      { teks: 'HIRIS: belah dua dari atas ke akar, letak sisi rata di bawah, hiris nipis ikut garisan urat.' },
      { teks: 'CINCANG: buat beberapa hirisan mendatar dan menegak (jangan putus di pangkal akar), kemudian potong melintang — jadi dadu halus.' },
      { teks: 'Bawang putih: ketuk dengan bahagian rata pisau, kulit tertanggal sendiri. Cincang atau tumbuk.' },
      { teks: 'Bawang goreng: hiris bawang merah senipis dan sesama tebal mungkin, goreng dalam minyak sederhana panas sambil dikacau sehingga keemasan muda, angkat segera — ia terus perang selepas diangkat.', minit: 8 }
    ],
    tanda: ['Hirisan sama tebal (bawang goreng garing serentak)', 'Mata tidak pedih sangat', 'Bawang goreng keemasan, bukan perang gelap'],
    kesilapan: [
      { salah: 'Goreng bawang sampai perang gelap dalam kuali', betul: 'Angkat semasa keemasan muda — ia terus masak dengan haba sendiri dan pahit jika terlebih.' },
      { salah: 'Tumis bawang putih bersama bawang besar dari awal', betul: 'Bawang putih cepat hangus. Masukkan selepas bawang besar layu.' },
      { salah: 'Buang pangkal akar bawang besar dulu', betul: 'Kekalkan akar sebagai "pemegang" semasa mencincang.' }
    ],
    resepi: ['nasi-goreng-kampung', 'sardin-tumis-bawang', 'telur-masak-kicap', 'bubur-lambuk'],
    padan: /bawang (goreng|dihiris|dicincang|hiris|cincang)|hiris(kan)? bawang|cincang bawang|bawang putih (diketuk|ketuk)/i
  },

  // ---------------- Rempah, tumis & santan ----------------
  {
    id: 'teknik-kisar-rempah',
    nama: 'Kisar rempah & cili boh',
    ringkas: 'Bahan kisar yang licin — asas rendang, sambal & masak merah.',
    kumpulan: 'rempah',
    tahap: 'Asas',
    masa: '20 min',
    kenapa:
      'Rempah yang dikisar halus lebih mudah "pecah minyak" dan tidak berpasir dalam kuah. Cili boh buatan sendiri lebih wangi dan tiada pewarna.',
    alat: ['Pengisar', 'Periuk kecil untuk rendam/rebus cili kering', 'Gunting'],
    langkah: [
      { teks: 'Cili kering: gunting 3–4 cm, buang biji jika mahu kurang pedas. Rendam dalam air panas 15 minit (atau rebus 5 minit) sehingga lembut.', minit: 15 },
      { teks: 'Potong kecil bahan keras (lengkuas, serai, kunyit hidup) dahulu — pengisar mudah melumatkannya.' },
      { teks: 'Masukkan bahan lembut (bawang, cili) di bawah, bahan keras di atas. Tambah air SEDIKIT sahaja — secukup pengisar berpusing.', tip: 'Guna minyak sebagai ganti sebahagian air: rempah lebih cepat pecah minyak.' },
      { teks: 'Kisar berhenti-henti, kikis tepi dengan sudip, sehingga licin sepenuhnya.' },
      { teks: 'Buat banyak sekali: bahagikan dalam bekas kecil atau acuan ais, beku sehingga 3 bulan.' }
    ],
    tanda: ['Tiada cebisan kasar bila digosok antara jari', 'Pes pekat, bukan cair seperti jus'],
    kesilapan: [
      { salah: 'Tambah air banyak supaya senang kisar', betul: 'Air lebih = masa menumis lebih lama dan rempah memercik. Tambah sedikit demi sedikit.' },
      { salah: 'Pegang cili kering kemudian gosok mata', betul: 'Pakai sarung tangan atau basuh tangan dengan sabun dan minyak masak.' }
    ],
    awas: 'Asingkan sebahagian masakan sebelum cili dimasukkan untuk anak 2 tahun — atau guna cili kering tanpa biji yang kurang pedas.',
    resepi: ['sambal-tumis-balang', 'rempah-asas-beku', 'ayam-masak-merah', 'rendang-daging'],
    padan: /\bkisar\b|cili boh|cili kering/i
  },
  {
    id: 'teknik-pecah-minyak',
    nama: 'Tumis sampai "pecah minyak"',
    ringkas: 'Teknik paling penting dalam masakan Melayu — rempah masak, tidak mentah.',
    kumpulan: 'rempah',
    tahap: 'Sederhana',
    masa: '25 min',
    kenapa:
      'Rempah mentah rasa kelat, berbau "hijau" dan menyebabkan perut tak selesa. Bila air dalam rempah kering dan minyak terpisah naik ke atas, gula dalam bawang dan cili sudah karamel — itulah rasa sambal dan rendang yang dalam.',
    alat: ['Kuali atau periuk berdasar tebal', 'Sudip kayu', 'Penutup separuh (elak percikan)'],
    langkah: [
      { teks: 'Panaskan minyak secukupnya — rempah perlu "berenang" sedikit. Untuk 1 cawan rempah kisar, kira-kira ⅓ cawan minyak.' },
      { teks: 'Tumis rempah kering (kayu manis, bunga lawang, buah pelaga) 30 saat hingga wangi.' },
      { teks: 'Masukkan bahan kisar. Api SEDERHANA ke perlahan. Kacau setiap 1–2 minit, kikis dasar.', tip: 'Api besar = rempah hangus di bawah tetapi mentah di atas.' },
      { teks: 'Fasa 1 (5–10 minit): rempah berbuih, berair, warna terang.' },
      { teks: 'Fasa 2: rempah memekat, warna jadi gelap merah bata, bau berubah dari tajam ke wangi manis.' },
      { teks: 'Fasa 3 — PECAH MINYAK: minyak merah terpisah dan bertakung di tepi kuali, rempah seperti pes berkilat. Baru masukkan bahan lain.', minit: 20 }
    ],
    tanda: [
      'Minyak berwarna merah naik dan berkumpul di tepi',
      'Rempah tidak lagi melekat seperti bubur — ia bergumpal dan berkilat',
      'Bau wangi manis, tiada lagi bau "mentah"'
    ],
    kesilapan: [
      { salah: 'Masukkan ayam/santan sebaik rempah nampak garing di tepi', betul: 'Sabar sampai minyak terpisah. 15–25 minit untuk sambal adalah normal.' },
      { salah: 'Minyak terlalu sedikit', betul: 'Rempah perlukan minyak untuk masak. Lebihan minyak boleh dibuang dengan sudu selepas siap.' },
      { salah: 'Tambah air bila rempah melekat', betul: 'Kecilkan api dan kacau lebih kerap. Air hanya melambatkan proses.' }
    ],
    awas: 'Rempah panas memercik — pastikan anak tidak berdiri dekat dapur. Guna penutup separuh.',
    resepi: ['sambal-tumis-balang', 'ayam-masak-merah', 'rendang-daging', 'nasi-lemak', 'kari-ayam-mamak'],
    padan: /pecah minyak|naik minyak|terbit minyak/i
  },
  {
    id: 'teknik-santan',
    nama: 'Masak santan tak pecah',
    ringkas: 'Kuah lemak berkrim, licin dan tidak berminyak berketul.',
    kumpulan: 'rempah',
    tahap: 'Asas',
    masa: '15 min',
    kenapa:
      'Santan "pecah" bila lemak terpisah jadi bintik-bintik berminyak dan kuah nampak berpasir. Rasanya masih boleh dimakan, tetapi kuah lemak sepatutnya licin dan berkrim.',
    alat: ['Periuk', 'Senduk untuk kacau'],
    langkah: [
      { teks: 'Masukkan santan cair dahulu (atau santan yang dicairkan dengan air) dan biarkan bahan lain masak di dalamnya.' },
      { teks: 'Api sederhana. Kacau perlahan dan berterusan, terutamanya sebaik santan mula panas.', tip: 'Kacau "dari bawah ke atas" — ini cara tradisional supaya santan tak pecah.' },
      { teks: 'JANGAN tutup periuk selepas santan masuk — wap yang menitis balik menyebabkan santan berketul.' },
      { teks: 'Masukkan santan pekat di akhir, api perlahan, biar sekadar mendidih perlahan 2–3 minit.' },
      { teks: 'Garam dan asam (asam keping, limau) masuk paling akhir — asid dan garam awal mudah memecahkan santan.' }
    ],
    tanda: ['Kuah berkilat dan licin', 'Tiada bintik minyak berketul-ketul di permukaan'],
    kesilapan: [
      { salah: 'Didihkan santan dengan api besar sambil tinggal', betul: 'Api sederhana-perlahan dan sentiasa kacau.' },
      { salah: 'Tutup periuk', betul: 'Biar terbuka selepas santan masuk.' },
      { salah: 'Masukkan asam keping bersama santan', betul: 'Masukkan asam di akhir, atau masak ikan dalam kuah asam dahulu sebelum santan.' }
    ],
    awas: 'Untuk ibu berpantang dan bayi, kurangkan santan pekat — guna santan cair atau separuh susu.',
    resepi: ['sayur-lemak-labu', 'masak-lemak-cili-api', 'rendang-daging', 'kuih-lapis', 'bubur-kacang-hijau'],
    padan: /\bsantan\b/i
  },

  // ---------------- Nasi, telur & stok ----------------
  {
    id: 'teknik-nasi',
    nama: 'Masak nasi sempurna',
    ringkas: 'Basuh, sukat air & rehatkan — nasi gebu, tidak lembik atau keras.',
    kumpulan: 'nasi-telur',
    tahap: 'Asas',
    masa: '30 min',
    kenapa: 'Nasi ialah separuh daripada pinggan setiap hari. Sukatan air yang betul ikut jenis beras membezakan nasi gebu dengan nasi lembik.',
    alat: ['Cawan sukat (cawan periuk nasi)', 'Periuk nasi elektrik atau periuk berdasar tebal'],
    langkah: [
      { teks: 'Sukat beras dengan cawan yang sama setiap kali (1 cawan beras ≈ 2 orang dewasa).' },
      { teks: 'Basuh 2–3 kali: gaul perlahan dengan tangan, buang air keruh. Jangan gosok kuat — beras patah.', tip: 'Basuh membuang kanji di permukaan supaya nasi tidak melekit.' },
      { teks: 'Air: beras putih tempatan ≈ 1 cawan beras : 1¼ cawan air. Beras basmathi ≈ 1 : 1½. Beras perang ≈ 1 : 2. Cara tradisional: paras air satu ruas jari di atas beras.' },
      { teks: 'Masak. Periuk biasa: didih tanpa tutup, kemudian tutup rapat, api paling perlahan 12–15 minit.', minit: 15 },
      { teks: 'Bila siap, JANGAN buka terus. Rehatkan 10 minit bertutup — wap meratakan kelembapan.', minit: 10 },
      { teks: 'Gemburkan dengan senduk dari tepi ke tengah sebelum dihidang.' }
    ],
    tanda: ['Butir terpisah, gebu, tidak berair di bawah', 'Tiada butir keras di tengah'],
    kesilapan: [
      { salah: 'Buka periuk tengah masak untuk "tengok"', betul: 'Wap terlepas dan nasi masak tidak sekata. Biarkan tertutup.' },
      { salah: 'Guna sukatan air yang sama untuk semua jenis beras', betul: 'Beras baru tuai perlukan kurang air; beras lama dan perang perlukan lebih.' }
    ],
    awas: 'Nasi yang dibiarkan pada suhu bilik lebih 2 jam boleh membiakkan bakteria (Bacillus cereus). Sejukkan baki nasi dalam masa 1 jam dan panaskan sampai berwap betul-betul.',
    resepi: ['nasi-lemak', 'nasi-ayam-periuk-nasi', 'nasi-tomato-periuk-nasi', 'nasi-minyak', 'bubur-nasi-pertama'],
    padan: /basuh beras|cuci beras|masak nasi|nasi sejuk/i
  },
  {
    id: 'teknik-rebus-telur',
    nama: 'Rebus telur ikut tahap',
    ringkas: 'Separuh masak, kuning lembut atau masak penuh — ikut minit.',
    kumpulan: 'nasi-telur',
    tahap: 'Asas',
    masa: '15 min',
    kenapa: 'Telur rebus ialah lauk paling cepat untuk anak dan nasi lemak. Kawal minit, dapat hasil yang sama setiap kali — dan tiada cincin hijau di sekeliling kuning.',
    alat: ['Periuk kecil', 'Mangkuk air berais', 'Sudu berlubang'],
    langkah: [
      { teks: 'Guna telur pada suhu bilik (keluarkan dari peti 15 minit awal) — kurang retak.' },
      { teks: 'Didihkan air dahulu, kemudian turunkan telur perlahan-lahan dengan sudu. Kecilkan api ke didih perlahan.' },
      { teks: 'Masa: 6 minit = kuning cair; 8 minit = kuning lembut berjem; 11 minit = masak penuh.', minit: 11 },
      { teks: 'Pindahkan terus ke air berais 5 minit — hentikan masak dan senang dikupas.', minit: 5 },
      { teks: 'Ketuk keliling, kupas di bawah air mengalir bermula dari hujung yang lebar (ada ruang udara).' }
    ],
    tanda: ['Kuning cerah, tiada cincin kelabu-hijau', 'Kulit mudah tertanggal'],
    kesilapan: [
      { salah: 'Rebus terlalu lama (15–20 minit)', betul: 'Kuning jadi kering berbau sulfur. 10–11 minit cukup untuk masak penuh.' },
      { salah: 'Biarkan telur sejuk sendiri dalam air panas', betul: 'Rendam air ais supaya berhenti masak.' }
    ],
    awas: 'Bayi, kanak-kanak bawah 5 tahun, ibu mengandung dan warga emas: hanya telur MASAK PENUH (kuning keras).',
    resepi: ['telur-rebus-3-tahap', 'nasi-lemak', 'telur-masak-kicap', 'sandwich-telur', 'telur-balado'],
    padan: /telur rebus|rebus telur/i
  },
  {
    id: 'teknik-stok',
    nama: 'Stok ayam jernih',
    ringkas: 'Asas sup, bubur bayi & mi sup — lebih sedap & kurang garam dari kiub.',
    kumpulan: 'nasi-telur',
    tahap: 'Asas',
    masa: '1½ jam',
    kenapa: 'Stok sendiri tiada MSG dan rendah garam — selamat untuk bubur bayi. Rahsia sup jernih ialah buang buih awal dan jangan didih kuat.',
    alat: ['Periuk besar', 'Sudu berlubang', 'Penapis', 'Bekas atau acuan ais untuk beku'],
    langkah: [
      { teks: 'Celur tulang/bangkai ayam dalam air mendidih 3 minit, buang air, bilas tulang. Ini buang darah dan kekotoran.', minit: 3 },
      { teks: 'Masukkan semula ke periuk dengan air SEJUK hingga tenggelam, bawang, halia, lobak, batang saderi.' },
      { teks: 'Panaskan perlahan. Buang buih kelabu yang naik dengan sudu.' },
      { teks: 'Bila mula mendidih, kecilkan api — permukaan hanya berkocak sedikit. Biarkan 1–1½ jam tanpa dikacau.', minit: 60 },
      { teks: 'Tapis. Sejukkan cepat (rendam periuk dalam sinki air sejuk), simpan di peti sejuk 3 hari atau beku 3 bulan.' },
      { teks: 'Lemak yang membeku di atas boleh dibuang untuk sup yang lebih ringan.' }
    ],
    tanda: ['Stok jernih keemasan, bukan keruh', 'Bila sejuk, stok jadi sedikit berjeli — tanda kolagen keluar'],
    kesilapan: [
      { salah: 'Didih kuat sepanjang masa', betul: 'Didihan kuat memecahkan lemak ke dalam air — sup keruh. Biar berkocak perlahan.' },
      { salah: 'Masukkan garam awal', betul: 'Tiada garam dalam stok. Garam ditambah dalam masakan akhir — dan langsung tiada untuk bayi bawah 1 tahun.' }
    ],
    awas: 'Stok untuk bubur bayi: tanpa garam, tanpa kiub perisa, tanpa kicap.',
    resepi: ['stok-ayam-asas', 'sup-ayam', 'mi-sup-ayam', 'bubur-nasi-ayam-labu', 'sup-tulang'],
    padan: /\bstok\b|air rebusan ayam/i
  },

  // ---------------- Ikan & ayam ----------------
  {
    id: 'teknik-siang-ikan',
    nama: 'Siang ikan & buang hanyir',
    ringkas: 'Sisik, isi perut, insang — dan cara hilangkan bau hanyir.',
    kumpulan: 'ikan-ayam',
    tahap: 'Sederhana',
    masa: '20 min',
    kenapa: 'Darah dan isi perut yang tertinggal menyebabkan bau hanyir dan rasa pahit. Ikan yang disiang bersih juga tahan lebih lama dalam peti beku.',
    alat: ['Pisau tajam atau gunting dapur', 'Pengikis sisik (atau belakang pisau)', 'Garam kasar & asam jawa / limau'],
    langkah: [
      { teks: 'Pilih ikan segar: mata jernih menonjol, insang merah, isi pejal kembali bila ditekan, bau laut — bukan busuk.' },
      { teks: 'Kikis sisik dari ekor ke kepala dalam besen berisi air (sisik tidak terbang).' },
      { teks: 'Gunting dari lubang dubur ke bawah kepala. Tarik keluar isi perut dan insang.' },
      { teks: 'Kikis selaput hitam dan garis darah di tulang belakang dengan ibu jari — ini punca utama hanyir.', tip: 'Jangan pecahkan pundi hempedu (hijau) — rasa pahit merebak.' },
      { teks: 'Gosok ikan dengan garam kasar dan sedikit asam jawa atau limau, biar 5 minit, bilas bersih.', minit: 5 },
      { teks: 'Toreh 2–3 kali di badan jika mahu digoreng atau dibakar — perapan meresap dan masak sekata.' }
    ],
    tanda: ['Rongga perut bersih, tiada darah gelap', 'Bau segar, tidak hanyir kuat'],
    kesilapan: [
      { salah: 'Basuh lama dalam air tanpa garam', betul: 'Gosok garam + asam, kemudian bilas sekali dua sahaja.' },
      { salah: 'Tinggal garis darah di tulang belakang', betul: 'Kikis dengan ibu jari atau berus gigi khas dapur.' }
    ],
    awas: 'Untuk bayi & anak 2 tahun: buang SEMUA tulang. Pilih isi ikan yang tebal (salmon, tenggiri, siakap, haruan) dan raba dengan jari sebelum dilenyek.',
    resepi: ['ikan-goreng-kunyit', 'asam-pedas-ikan', 'ikan-kukus-halia', 'ikan-bakar-kunyit', 'sup-ikan-haruan'],
    padan: /siang ikan|disiang|bersihkan ikan|ikan (di)?bersihkan|buang (sisik|perut|insang)/i
  },
  {
    id: 'teknik-potong-ayam',
    nama: 'Potong ayam seekor',
    ringkas: 'Jadi 8, 12 atau 16 ketul — lebih jimat dari beli potong.',
    kumpulan: 'ikan-ayam',
    tahap: 'Sederhana',
    masa: '20 min',
    kenapa: 'Ayam seekor lebih murah sekilo. Saiz ketul yang sama bermaksud semuanya masak serentak — tiada ketul dada kering, ketul peha masih merah.',
    alat: ['Pisau besar tajam atau gunting ayam', 'Papan khas daging mentah', 'Mangkuk besar'],
    langkah: [
      { teks: 'Letak ayam terlentang. Tarik peha keluar, potong kulit di celah, patahkan sendi ke belakang, potong melalui sendi — bukan tulang.' },
      { teks: 'Pisahkan peha atas dan bawah di sendi lutut (cari garisan lemak).' },
      { teks: 'Kepak: tarik keluar, potong di sendi bahu. Boleh dipisah jadi kepak tengah dan hujung.' },
      { teks: 'Gunting tulang belakang di kedua-dua sisi — simpan untuk stok.' },
      { teks: 'Belah dada dua di tengah, kemudian potong setiap dada jadi 2–3 ketul.' },
      { teks: 'Buang lemak berlebihan dan bulu halus. Basuh dalam MANGKUK (bukan di bawah paip deras) dan toskan.', tip: 'Percikan air dari ayam mentah menyebarkan bakteria ke seluruh sinki.' }
    ],
    tanda: ['Ketul hampir sama saiz', 'Potongan bersih di sendi, tiada serpihan tulang tajam'],
    kesilapan: [
      { salah: 'Kapak melalui tulang', betul: 'Cari sendi — pisau masuk dengan mudah. Serpihan tulang berbahaya untuk anak.' },
      { salah: 'Guna papan yang sama untuk sayur mentah', betul: 'Papan berasingan untuk daging mentah, atau basuh dengan sabun dan air panas.' }
    ],
    awas: 'Basuh tangan dengan sabun selepas pegang ayam mentah, sebelum sentuh telefon atau anak.',
    resepi: ['ayam-masak-merah', 'ayam-goreng-berempah-af', 'kari-ayam-mamak', 'sup-ayam', 'stok-ayam-asas'],
    padan: /potong (ayam|\d+ ketul)|ayam seekor/i
  },
  {
    id: 'teknik-perap',
    nama: 'Perap ayam & daging',
    ringkas: 'Garam, kunyit & masa — supaya rasa meresap ke dalam.',
    kumpulan: 'ikan-ayam',
    tahap: 'Asas',
    masa: '10 min + perap',
    kenapa: 'Garam dalam perapan meresap ke dalam isi dan buatkan ayam lebih jus, bukan hanya rasa di kulit. Asid (limau, yogurt) melembutkan — tetapi terlalu lama jadi lembik.',
    alat: ['Mangkuk atau beg zip', 'Sarung tangan (untuk kunyit)'],
    langkah: [
      { teks: 'Toskan dan lap ayam supaya kering — perapan melekat lebih baik.' },
      { teks: 'Asas perapan goreng Melayu: 1 sk garam + 1 sb kunyit serbuk untuk setiap 1 kg ayam. Tambah serbuk cili/rempah kari jika mahu.' },
      { teks: 'Gaul dan urut perapan ke semua bahagian, termasuk celah toreh.' },
      { teks: 'Masa: ikan 15–30 minit; ayam 30 minit – semalaman; daging 2 jam – semalaman. Perapan berasid (limau/yogurt) maksimum 4 jam.', minit: 30 },
      { teks: 'SENTIASA perap dalam peti sejuk jika lebih 30 minit. Bawa keluar 15 minit sebelum masak.' }
    ],
    tanda: ['Warna perapan rata di semua ketul', 'Isi rasa masin sedikit di dalam bila digigit, bukan di kulit sahaja'],
    kesilapan: [
      { salah: 'Perap di atas meja semalaman', betul: 'Peti sejuk sahaja. Ayam mentah di suhu bilik melebihi 2 jam berisiko.' },
      { salah: 'Guna semula perapan sebagai sos', betul: 'Perapan yang menyentuh daging mentah mesti dididihkan dahulu, atau buang.' }
    ],
    resepi: ['ayam-goreng-berempah-af', 'ayam-perap-beku', 'ikan-goreng-kunyit', 'satay-ayam', 'ayam-percik'],
    padan: /\bperap/i
  },

  // ---------------- Goreng & kukus ----------------
  {
    id: 'teknik-goreng',
    nama: 'Goreng rangup & suhu minyak',
    ringkas: 'Uji minyak dengan chopstick — rangup di luar, masak di dalam, tidak berminyak.',
    kumpulan: 'masak',
    tahap: 'Sederhana',
    masa: '20 min',
    kenapa: 'Minyak kurang panas = makanan menyerap minyak dan lembik. Terlalu panas = luar hangus, dalam mentah. Kebanyakan gorengan perlukan sekitar 170–180°C.',
    alat: ['Kuali dalam atau periuk', 'Chopstick kayu atau sudip kayu', 'Penyepit panjang', 'Rak dawai atau tisu dapur'],
    langkah: [
      { teks: 'Isi minyak sekurang-kurangnya 3 cm dalam — makanan perlu terapung sedikit.' },
      { teks: 'Panaskan api sederhana-besar. UJI: celup hujung chopstick kayu. Gelembung kecil laju di sekeliling = sedia (≈170–180°C). Tiada gelembung = belum. Berasap = terlalu panas.' },
      { teks: 'Goreng sedikit-sedikit. Terlalu banyak sekali gus menurunkan suhu minyak — semuanya jadi berminyak.' },
      { teks: 'Ayam berketul: goreng api sederhana 12–15 minit, terbalikkan sekali dua. Untuk lebih rangup: angkat, rehat 3 minit, goreng semula 1–2 minit api besar.', minit: 15 },
      { teks: 'Toskan di atas rak dawai (bawah tidak berwap dan lembik) atau tisu.' }
    ],
    tanda: ['Gelembung aktif sekeliling makanan tetapi tiada asap', 'Ayam: jus jernih bila dicucuk di bahagian tebal, tiada merah jambu di tulang'],
    kesilapan: [
      { salah: 'Masukkan ayam sejuk dari peti terus', betul: 'Biar 15 minit di luar, lap kering — kurang percikan, masak sekata.' },
      { salah: 'Tutup kuali semasa menggoreng', betul: 'Wap menitis balik menyebabkan minyak meletup dan kulit lembik.' }
    ],
    awas: 'Air + minyak panas = letupan. Lap bahan kering. JANGAN padam api minyak dengan air — tutup dengan penutup periuk atau kain basah dan matikan dapur. Anak mesti jauh dari dapur semasa menggoreng.',
    resepi: ['ayam-goreng-berempah-af', 'ikan-goreng-kunyit', 'cucur-udang', 'karipap-kentang', 'kentang-goreng'],
    padan: /goreng (hingga|sehingga|sampai) (rangup|garing|keemasan|perang)|minyak panas|goreng rangup|goreng garing/i
  },
  {
    id: 'teknik-kukus',
    nama: 'Mengukus ikan & kuih',
    ringkas: 'Wap panas yang lembut — ikan lembap, kuih licin tanpa titisan air.',
    kumpulan: 'masak',
    tahap: 'Asas',
    masa: '20 min',
    kenapa: 'Mengukus kekalkan nutrien dan kelembapan, tanpa minyak — sesuai untuk ibu berpantang dan bayi. Kawalan air dan penutup menentukan kuih licin atau berlubang.',
    alat: ['Pengukus atau kuali besar dengan rak', 'Kain bersih (lapik penutup)', 'Pinggan tahan panas'],
    langkah: [
      { teks: 'Didihkan air pengukus DAHULU sehingga wap banyak, baru masukkan makanan.' },
      { teks: 'Balut penutup dengan kain bersih — titisan wap tidak jatuh ke atas kuih atau ikan.', tip: 'Ini rahsia seri muka dan kuih lapis yang permukaannya licin.' },
      { teks: 'Ikan 500 g: 10–12 minit api besar. Ikan siap bila isi di bahagian paling tebal mudah tertanggal dari tulang.', minit: 12 },
      { teks: 'Kuih berlapis: kukus setiap lapisan 5–8 minit sehingga set sebelum tuang lapisan seterusnya.' },
      { teks: 'Tambah air MENDIDIH (bukan sejuk) jika air pengukus berkurang — wap tidak terhenti.' }
    ],
    tanda: ['Ikan: isi legap putih, mudah diserpih', 'Kuih: permukaan licin, tidak melekit bila disentuh'],
    kesilapan: [
      { salah: 'Masukkan makanan semasa air belum mendidih', betul: 'Masa kukus mula dikira bila wap penuh.' },
      { salah: 'Buka penutup kerap', betul: 'Setiap kali dibuka, suhu jatuh. Kuih jadi berair.' }
    ],
    awas: 'Wap lebih panas daripada air mendidih — buka penutup menjauhi muka.',
    resepi: ['ikan-kukus-halia', 'siakap-stim-limau', 'seri-muka', 'kuih-lapis', 'jejari-sayur-kukus'],
    padan: /\bkukus\b/i
  },

  // ---------------- Doh & sukatan ----------------
  {
    id: 'teknik-uli-doh',
    nama: 'Uli doh lembut',
    ringkas: 'Doh karipap, capati & roti — licin, tidak melekat, tidak keras.',
    kumpulan: 'kuih',
    tahap: 'Sederhana',
    masa: '25 min',
    kenapa: 'Menguli membina gluten — doh jadi kenyal dan boleh digelek nipis tanpa koyak. Merehatkan doh pula melembutkannya semula supaya mudah dibentuk.',
    alat: ['Mangkuk besar', 'Permukaan bersih', 'Kain lembap atau plastik untuk tutup'],
    langkah: [
      { teks: 'Gaul tepung, garam dan lemak (minyak/marjerin) dengan hujung jari sehingga seperti serbuk roti.' },
      { teks: 'Tuang air SEDIKIT demi sedikit sambil gaul — tepung berbeza menyerap air berbeza.' },
      { teks: 'Uli: tolak doh ke depan dengan tapak tangan, lipat balik, pusing suku. Ulang 5–8 minit.', minit: 8 },
      { teks: 'Ujian: tekan doh dengan jari — ia kembali perlahan. Permukaan licin seperti "cuping telinga".' },
      { teks: 'Tutup dan rehatkan 20–30 minit sebelum digelek.', minit: 30 }
    ],
    tanda: ['Doh licin, tidak melekat di tangan', 'Boleh digelek nipis tanpa mengecut balik'],
    kesilapan: [
      { salah: 'Tuang semua air sekali gus', betul: 'Simpan ¼ air, tambah ikut keperluan.' },
      { salah: 'Tabur banyak tepung bila doh melekat', betul: 'Sapu sedikit minyak di tangan — tepung berlebihan jadikan doh keras.' },
      { salah: 'Terus gelek tanpa rehat', betul: 'Doh "melawan" dan mengecut. Rehat 20 minit.' }
    ],
    resepi: ['karipap-kentang', 'capati', 'roti-canai', 'pau-ayam', 'murtabak-ayam'],
    padan: /\buli\b|\bdoh\b/i
  },
  {
    id: 'teknik-sukat',
    nama: 'Sukatan & tukaran',
    ringkas: 'Cawan, sudu besar, sudu kecil & gram — dan cara sukat tepung yang betul.',
    kumpulan: 'kuih',
    tahap: 'Asas',
    masa: '10 min',
    kenapa: 'Lauk boleh "agak-agak", tetapi kuih dan kek perlukan sukatan tepat. Tepung yang ditekan dalam cawan boleh lebih 25% berat dari sepatutnya — kek jadi keras.',
    alat: ['Set cawan sukat', 'Set sudu sukat', 'Penimbang dapur digital (paling tepat)'],
    langkah: [
      { teks: '1 cawan = 250 ml. 1 sudu besar (sb) = 15 ml. 1 sudu kecil (sk) = 5 ml. 3 sk = 1 sb.' },
      { teks: 'Tepung: sudukan tepung ke dalam cawan sehingga melimpah, ratakan dengan belakang pisau. JANGAN cedok terus atau ketuk cawan.', tip: '1 cawan tepung gandum ≈ 125–130 g bila disukat cara ini.' },
      { teks: 'Gula pasir ≈ 200 g secawan. Gula perang ditekan padat. Mentega ≈ 225 g secawan.' },
      { teks: 'Cecair: letak cawan di atas meja, baca pada paras mata.' },
      { teks: 'Paling tepat: guna penimbang. Tekan "tare" (0) selepas letak mangkuk, tambah bahan satu demi satu.' }
    ],
    tanda: ['Sukatan rata, bukan bertimbun', 'Resepi kuih menjadi sama setiap kali'],
    kesilapan: [
      { salah: 'Guna cawan minum atau sudu makan sebagai sudu sukat', betul: 'Sudu makan biasa hanya ≈ 8–10 ml. Guna set sudu sukat.' },
      { salah: 'Cedok tepung terus dengan cawan', betul: 'Sudukan masuk dan ratakan.' }
    ],
    resepi: ['kek-batik', 'muffin-pisang', 'biskut-semperit', 'kek-pisang-periuk-nasi', 'pancake-pisang'],
    padan: /\bcawan tepung\b|disukat|\bsukat\b/i
  },

  // ---------------- Kebersihan & simpanan ----------------
  {
    id: 'teknik-simpan',
    nama: 'Simpan, sejuk & nyahbeku dengan selamat',
    ringkas: 'Peraturan 2 jam, zon bahaya & cara nyahbeku — penting untuk anak kecil.',
    kumpulan: 'selamat',
    tahap: 'Asas',
    masa: '10 min',
    kenapa: 'Bakteria membiak paling cepat antara 5°C hingga 60°C. Kanak-kanak, bayi dan ibu berpantang lebih mudah sakit akibat keracunan makanan.',
    alat: ['Bekas bertutup kedap', 'Pelekat & pen untuk tarikh', 'Termometer peti sejuk (pilihan)'],
    langkah: [
      { teks: 'Peraturan 2 jam: makanan masak tidak boleh berada di suhu bilik lebih 2 jam (1 jam jika cuaca sangat panas). Masukkan ke peti sejuk.' },
      { teks: 'Sejukkan cepat: bahagikan ke bekas cetek, jangan simpan satu periuk besar yang masih panas di dalam peti.' },
      { teks: 'Peti sejuk 0–4°C: lauk masak 3 hari, nasi 1 hari, susu ibu 4 hari. Peti beku −18°C: lauk masak 2–3 bulan.' },
      { teks: 'Labelkan nama dan tarikh pada setiap bekas — guna Peti Beku dalam app ini.' },
      { teks: 'Nyahbeku dalam peti sejuk semalaman, atau dalam beg kedap direndam air sejuk. JANGAN nyahbeku di atas meja.' },
      { teks: 'Panaskan semula sampai berwap panas di tengah. Panaskan sekali sahaja — jangan beku semula makanan yang telah dinyahbeku dan dipanaskan.' }
    ],
    tanda: ['Setiap bekas berlabel tarikh', 'Tiada lauk ditinggal di atas meja semalaman'],
    kesilapan: [
      { salah: 'Tinggal lauk di atas dapur dari tengah hari ke malam', betul: 'Peti sejuk dalam 2 jam, panaskan semula bila nak makan.' },
      { salah: 'Hidu untuk tentukan masih elok', betul: 'Bakteria berbahaya selalunya tiada bau. Ikut tarikh.' },
      { salah: 'Simpan makanan bayi lebihan dari mangkuk yang disuap', betul: 'Air liur masuk ke makanan. Ambil sebahagian ke mangkuk kecil, simpan bakinya terus.' }
    ],
    awas: 'Makanan bayi buatan sendiri: peti sejuk 48 jam, peti beku 1 bulan dalam acuan ais bertutup.',
    resepi: ['rempah-asas-beku', 'bebola-daging-beku', 'ayam-perap-beku', 'puri-labu', 'stok-ayam-asas'],
    padan: /nyahbeku|peti beku|simpan dalam peti|bekukan/i
  }
];

export const teknikById = (id: string) => TEKNIK.find((t) => t.id === id);

/** Teknik yang muncul dalam teks satu langkah resepi (maksimum 2, supaya tidak semak). */
export function teknikDalam(teks: string): Teknik[] {
  return TEKNIK.filter((t) => t.padan?.test(teks)).slice(0, 2);
}

/** Teknik yang patut dikuasai untuk memasak satu resepi. */
export function teknikUntukResepi(r: { id: string; langkah: { teks: string; tajuk: string }[] }): Teknik[] {
  return TEKNIK.filter((t) => t.resepi.includes(r.id) || r.langkah.some((l) => t.padan?.test(l.tajuk + ' ' + l.teks)));
}
