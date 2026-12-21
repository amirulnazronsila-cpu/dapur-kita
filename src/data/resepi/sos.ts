import type { Resepi } from '../types';

// Fasa 20B: Sos & Dressing buatan sendiri. Semua guna alat dapur biasa (pemukul / pengisar)
// dan bahan pasar raya Malaysia. Tiada telur mentah: mayonis guna kuning telur yang dimasak.
const BALANG = 'Simpan dalam balang kaca bersih yang dicelur air panas dan dikeringkan. Sentiasa guna sudu kering.';
const MUSTARD = 'Mustard Dijon biasanya dibuat dengan wain putih — guna mustard kuning biasa atau serbuk mustard yang berlogo halal.';

export const SOS: Resepi[] = [
  {
    id: 'mayonis-rumah',
    nama: 'Mayonis Buatan Sendiri (Telur Dimasak)',
    ringkasan: 'Mayonis pekat berkrim tanpa telur mentah — kuning telur dimasak perlahan dengan perahan lemon dahulu, kemudian dipukul bersama minyak. Asas untuk Thousand Island, Caesar & sos bijan.',
    kategori: 'sos',
    sos: 'sos',
    masa: 20,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 24,
    sukatan: 'sudu besar',
    tag: ['telur', 'asas', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Kuning telur dimasak',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'kuning telur', nota: 'telur gred A, suhu bilik' },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 2, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Mayonis',
        bahan: [
          { qty: 1.25, unit: 'cawan', nama: 'minyak sayur', nota: 'minyak canola/bunga matahari — rasa neutral' },
          { qty: 1, unit: 'sudu teh', nama: 'mustard kuning', nota: 'pilihan, bantu pekat', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka epal', nota: 'atau cuka putih' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sediakan periuk air', teks: 'Didihkan 3 cm air dalam periuk kecil, kemudian kecilkan api sampai air hanya bergetar (bukan menggelegak). Letak mangkuk kaca/besi kalis panas di atasnya — dasar mangkuk tidak menyentuh air.' },
      { tajuk: 'Masak kuning telur', teks: 'Dalam mangkuk itu, pukul kuning telur, jus lemon, air dan gula tanpa henti. Campuran akan berbuih, kemudian mula pekat dan melekat pada pemukul.', minit: 4, petua: 'Siap bila pukulan meninggalkan garisan dan campuran pekat seperti kastard nipis. Kalau ada termometer: 71°C. Jangan berhenti pukul — nanti jadi telur hancur.' },
      { tajuk: 'Sejukkan', teks: 'Angkat mangkuk dan terus pukul 1 minit lagi. Biar sejuk sampai suam-suam kuku (letak mangkuk atas air sejuk untuk cepat).', minit: 10 },
      { tajuk: 'Masukkan minyak titis demi titis', teks: 'Masukkan mustard dan garam. Sambil memukul laju, titiskan minyak setitis demi setitis untuk ¼ cawan pertama. Bila mula pekat, boleh tuang dalam aliran halus.', petua: 'Kalau guna pengisar tangan (hand blender): masukkan semua minyak sekaligus dalam bekas tinggi, letak pengisar di dasar, hidupkan dan angkat perlahan-lahan. Siap 30 saat.' },
      { tajuk: 'Perasakan', teks: 'Masukkan cuka, rasa, dan tambah garam atau lemon ikut selera. Kalau terlalu pekat, pukul masuk 1 sudu teh air.' }
    ],
    versiAnak: 'Selamat untuk anak 2 & 5 tahun kerana kuning telur sudah dimasak. Bayi bawah 1 tahun: elakkan (lemak tinggi, dan telur perlu dikenalkan dahulu).',
    petua: [
      'Mayonis "pecah" (jadi berminyak dan cair)? Masukkan 1 sudu besar air suam ke dalam mangkuk bersih, kemudian pukul masuk mayonis yang pecah itu sedikit demi sedikit — ia akan pekat semula.',
      'Minyak zaitun extra virgin terlalu pahit untuk mayonis — guna minyak berasa neutral.',
      BALANG
    ],
    amaran: ['Jangan langkau langkah memasak kuning telur — telur mentah berisiko Salmonella, terutama untuk anak kecil dan ibu menyusu.'],
    simpan: { peti: 5, beku: 0, nota: 'Tidak boleh dibekukan — akan pecah.' }
  },
  {
    id: 'sos-tomato-rumah',
    nama: 'Sos Tomato (Ketchup) Buatan Sendiri',
    ringkasan: 'Ketchup pekat dari tomato segar, kurang gula dari botol kedai dan tanpa pewarna — sedap dengan kentang goreng, nuget dan telur dadar.',
    kategori: 'sos',
    sos: 'sos',
    masa: 75,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 32,
    sukatan: 'sudu besar',
    tag: ['tomato', 'budak suka', 'asas', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'tomato masak', nota: 'potong kasar' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kasar' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato', nota: 'untuk warna merah pekat' },
          { qty: 0.33, unit: 'cawan', nama: 'gula perang' },
          { qty: 0.33, unit: 'cawan', nama: 'cuka epal' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk bunga cengkih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'paprika' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Reneh tomato', teks: 'Masukkan tomato, bawang besar dan bawang putih ke dalam periuk. Tutup dan reneh api sederhana sampai tomato hancur.', minit: 20 },
      { tajuk: 'Kisar & tapis', teks: 'Kisar halus (biar sejuk sedikit dahulu, atau guna pengisar tangan). Tapis dengan penapis untuk buang kulit dan biji, tekan dengan senduk.', petua: 'Tak tapis pun boleh — sos lebih "rustic" dan tinggi serat.' },
      { tajuk: 'Perasakan & pekatkan', teks: 'Masukkan semula ke periuk bersama pes tomato, gula, cuka, garam dan rempah. Reneh tanpa tutup, kacau selalu terutama di hujung, sampai pekat seperti ketchup botol.', minit: 40, petua: 'Uji: titis atas pinggan sejuk — kalau tiada air yang keluar di tepi, sudah cukup pekat.' },
      { tajuk: 'Isi balang', teks: 'Tuang ke dalam balang/botol yang dicelur semasa masih panas. Tutup, biar sejuk, simpan dalam peti sejuk.' }
    ],
    versiAnak: 'Sesuai untuk anak. Untuk bayi 1 tahun ke atas, buat satu batch kecil dengan separuh gula dan tanpa garam.',
    petua: ['Musim tomato murah? Buat 2 kali ganda dan bekukan dalam bekas kecil.', 'Gula & cuka adalah pengawet — jangan kurangkan terlalu banyak kalau mahu simpan lama.', BALANG],
    simpan: { peti: 21, beku: 12, nota: 'Bekukan dalam acuan ais, keluarkan seketul bila perlu.' }
  },
  {
    id: 'sos-cili-rumah',
    nama: 'Sos Cili Buatan Sendiri',
    ringkasan: 'Sos cili manis-masam ala botol kedai Malaysia — dari cili merah segar, bawang putih dan cuka. Wajib untuk nasi ayam, mi goreng dan cucur.',
    kategori: 'sos',
    sos: 'sos',
    masa: 30,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 32,
    sukatan: 'sudu besar',
    tag: ['cili', 'asas'],
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'cili merah', nota: 'buang tangkai; buang separuh biji untuk kurang pedas' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'pilihan' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih' },
          { qty: 0.5, unit: 'cawan', nama: 'cuka putih' },
          { qty: 0.5, unit: 'cawan', nama: 'gula' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato', nota: 'untuk warna dan rasa' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan 3 sudu besar air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar cili merah, cili padi dan bawang putih bersama cuka sampai halus.' },
      { tajuk: 'Reneh', teks: 'Masukkan ke dalam periuk bersama air, gula, garam dan pes tomato. Didihkan, kemudian reneh api kecil, kacau sekali-sekala.', minit: 15 },
      { tajuk: 'Pekatkan', teks: 'Masukkan bancuhan tepung jagung sambil dikacau. Masak 2 minit lagi sampai berkilat dan pekat.', minit: 2, petua: 'Sos akan jadi lebih pekat bila sejuk.' },
      { tajuk: 'Botolkan', teks: 'Tuang panas-panas ke dalam botol/balang yang dicelur. Tutup dan sejukkan.' }
    ],
    versiAnak: 'Pedas — bukan untuk anak kecil. Untuk si 5 tahun, buat versi "sos cili budak": guna cili merah besar sahaja tanpa biji, dan tambah 2 sudu besar pes tomato lagi.',
    petua: ['Pakai sarung tangan bila buang biji cili — dan jangan sentuh mata.', BALANG],
    simpan: { peti: 30, beku: 0 }
  },
  {
    id: 'sos-barbeku',
    nama: 'Sos Barbeku (BBQ) Halal',
    ringkasan: 'Sos BBQ manis berasap untuk ayam panggang, burger, kepak ayam air fryer & ribs — tanpa bourbon, tanpa bacon.',
    kategori: 'sos',
    sos: 'sos',
    masa: 30,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 24,
    sukatan: 'sudu besar',
    tag: ['ayam', 'daging', 'panggang', 'tak pedas'],
    tukarHalal: [
      { asal: 'Bourbon / wiski dalam sos BBQ Amerika', ganti: 'Jus epal + sedikit cuka epal' },
      { asal: 'Lemak bacon untuk rasa berasap', ganti: 'Paprika asap (smoked paprika)' }
    ],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'parut halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'parut halus' },
          { qty: 1, unit: 'cawan', nama: 'sos tomato', nota: 'buatan sendiri atau botol', resepi: 'sos-tomato-rumah' },
          { qty: 0.33, unit: 'cawan', nama: 'gula perang' },
          { qty: 0.25, unit: 'cawan', nama: 'jus epal' },
          { qty: 2, unit: 'sudu besar', nama: 'cuka epal' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 2, unit: 'sudu teh', nama: 'paprika asap', nota: 'atau paprika biasa' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk lada hitam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Cairkan mentega, tumis bawang besar dan bawang putih parut sampai layu dan wangi (jangan sampai hangus).', minit: 3 },
      { tajuk: 'Reneh', teks: 'Masukkan semua bahan lain. Kacau dan reneh api kecil tanpa tutup, kacau selalu kerana sos mudah melekat.', minit: 20 },
      { tajuk: 'Rasa', teks: 'Rasa: lebih manis (gula), lebih masam (cuka) atau lebih berasap (paprika). Sejukkan dan simpan dalam balang.' }
    ],
    versiAnak: 'Tak pedas dan manis — anak-anak suka. Madu dimasak, tapi elakkan untuk bayi bawah 1 tahun.',
    petua: ['Sapu sos BBQ pada 10 minit terakhir memanggang — gula cepat hangus kalau disapu dari awal.', BALANG],
    amaran: ['Madu: tidak untuk bayi bawah 1 tahun.'],
    simpan: { peti: 14, beku: 12 }
  },
  {
    id: 'sos-teriyaki',
    nama: 'Sos Teriyaki Tanpa Mirin',
    ringkasan: 'Sos teriyaki berkilat untuk ayam, salmon dan donburi — mirin & sake diganti jus epal, gula dan sedikit cuka beras.',
    kategori: 'sos',
    sos: 'sos',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    sukatan: 'sudu besar',
    tag: ['ayam', 'jepun', '20 minit', 'tak pedas'],
    tukarHalal: [
      { asal: 'Mirin (wain beras manis)', ganti: 'Jus epal + gula' },
      { asal: 'Sake', ganti: 'Air + sedikit cuka beras' }
    ],
    bahan: [
      {
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'kicap Jepun (shoyu)', nota: 'atau kicap cair', semakHalal: true },
          { qty: 0.25, unit: 'cawan', nama: 'jus epal' },
          { qty: 0.25, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'sudu besar', nama: 'gula perang' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka beras' },
          { qty: 2, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan 2 sudu besar air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Didihkan', teks: 'Masukkan semua bahan kecuali bancuhan tepung jagung ke dalam periuk kecil. Didihkan, kemudian reneh 3 minit.', minit: 3 },
      { tajuk: 'Pekatkan', teks: 'Masukkan bancuhan tepung jagung sambil dikacau sampai sos berkilat dan menyalut belakang sudu.', minit: 1 },
      { tajuk: 'Guna', teks: 'Tuang atas ayam/salmon yang sudah digoreng atau dipanggang, dan kacau sampai bersalut.' }
    ],
    versiAnak: 'Tak pedas. Kicap tinggi garam — untuk si 2 tahun, beri sedikit sahaja di atas nasi.',
    petua: ['Kicap Jepun berbeza-beza tahap masin. Mula dengan separuh, rasa, dan tambah.', 'Mirin "aji-mirin" di pasar raya pun mengandungi alkohol — semak label.'],
    amaran: ['Madu: tidak untuk bayi bawah 1 tahun.'],
    simpan: { peti: 14, beku: 0 }
  },
  {
    id: 'pesto-selasih',
    nama: 'Pesto Selasih & Gajus',
    ringkasan: 'Pesto hijau segar dari daun selasih (basil), bawang putih dan minyak zaitun — kacang pain yang mahal diganti gajus panggang. Kacau dengan pasta, sapu atas ayam atau roti.',
    kategori: 'sos',
    sos: 'sos',
    masa: 15,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    sukatan: 'sudu besar',
    tag: ['sayur', 'pasta', '20 minit', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'daun selasih Itali (basil)', nota: 'ditekan padat, basuh & keringkan' },
          { qty: 0.33, unit: 'cawan', nama: 'kacang gajus', nota: 'panggang tanpa minyak; atau badam' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 0.5, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true },
          { qty: 0.5, unit: 'cawan', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Panggang kacang', teks: 'Panggang gajus dalam kuali kering api perlahan sampai keemasan. Sejukkan.', minit: 4 },
      { tajuk: 'Kisar', teks: 'Kisar daun selasih, gajus, bawang putih dan keju sampai hancur kasar. Sambil pengisar berjalan, tuang minyak zaitun perlahan-lahan sampai jadi pes.', petua: 'Guna mode "pulse" — kisar terlalu lama akan panaskan daun dan jadi hitam.' },
      { tajuk: 'Perasakan', teks: 'Kacau masuk jus lemon dan garam. Rasa dan tambah ikut selera.' },
      { tajuk: 'Simpan', teks: 'Masukkan ke balang, ratakan, dan tutup dengan selapis nipis minyak zaitun supaya tak bertukar hitam.' }
    ],
    versiAnak: 'Sesuai untuk anak. Kacang dikisar halus — tetapi semak alahan kacang dahulu untuk si 2 tahun.',
    petua: ['Daun selasih Itali (sweet basil) ada di pasar raya besar. Selasih Thai (kemangi) pun boleh — rasa lebih "anis".', 'Bekukan dalam acuan ais: 1 ketul = cukup untuk sepinggan pasta.', 'Keju parmesan import kadang-kadang dibuat dengan renet haiwan — pilih yang berlogo halal, atau ganti dengan keju cheddar matang berlogo halal.'],
    amaran: ['Mengandungi kacang — alahan.'],
    simpan: { peti: 5, beku: 12, nota: 'Beku dalam acuan ais — warna kekal hijau.' }
  },
  {
    id: 'tzatziki',
    nama: 'Tzatziki (Sos Yogurt Timun)',
    ringkasan: 'Sos yogurt pekat dengan timun parut, bawang putih dan pudina — sejuk dan segar untuk souvlaki, gyros, kebab dan sebagai cicah sayur.',
    kategori: 'sos',
    sos: 'sos',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    sukatan: 'sudu besar',
    tag: ['yogurt', 'sayur', 'tak pedas', 'sihat'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'parut kasar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1.5, unit: 'cawan', nama: 'yogurt Greek', nota: 'atau yogurt asli yang ditoskan' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut sangat halus' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu besar', nama: 'daun pudina', nota: 'atau dill, hiris halus' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perah timun', teks: 'Gaul timun parut dengan garam, biar 10 minit. Bungkus dalam kain bersih / tuala dapur dan perah sekuat-kuatnya sampai kering.', minit: 10, petua: 'Langkah paling penting — kalau tak diperah, tzatziki jadi cair.' },
      { tajuk: 'Gaul', teks: 'Gaul timun dengan yogurt, bawang putih, jus lemon, minyak zaitun dan pudina.' },
      { tajuk: 'Rehatkan', teks: 'Sejukkan 30 minit dalam peti sejuk supaya rasa bawang putih meresap.', minit: 30 }
    ],
    versiAnak: 'Sesuai untuk anak — kurangkan bawang putih. Bayi 6 bulan+ boleh rasa yogurt asli dan timun parut (tanpa garam).',
    petua: ['Yogurt Greek mahal? Tos 2 cawan yogurt asli dalam penapis beralas kain/tuala dapur selama 2 jam dalam peti sejuk.'],
    simpan: { peti: 3, beku: 0 }
  },
  {
    id: 'sos-lada-hitam',
    nama: 'Sos Lada Hitam Kedai Western',
    ringkasan: 'Sos coklat pekat berlada untuk chicken chop, stik dan kentang lenyek — macam kedai Western tepi jalan, tanpa wain.',
    kategori: 'sos',
    sos: 'sos',
    masa: 20,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 16,
    sukatan: 'sudu besar',
    tag: ['daging', 'ayam', 'western', '20 minit'],
    tukarHalal: [{ asal: 'Wain merah / brandi dalam sos lada steakhouse', ganti: 'Stok daging + sedikit kicap pekat' }],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'mentega' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'sudu besar', nama: 'lada hitam', nota: 'tumbuk kasar' },
          { qty: 1.5, unit: 'cawan', nama: 'stok daging', nota: 'atau stok ayam / kiub pati' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap pekat' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato', resepi: 'sos-tomato-rumah' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan 3 sudu besar air' },
          { qty: 2, unit: 'sudu besar', nama: 'krim masakan', nota: 'pilihan, untuk lebih lemak', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Cairkan mentega, tumis bawang besar dan bawang putih sampai lembut.', minit: 3 },
      { tajuk: 'Bangkitkan bau lada', teks: 'Masukkan lada hitam tumbuk, kacau 30 saat sampai wangi.' },
      { tajuk: 'Reneh', teks: 'Masukkan stok, sos tiram, kicap pekat, sos tomato dan gula. Reneh 5 minit.', minit: 5 },
      { tajuk: 'Pekatkan', teks: 'Masukkan bancuhan tepung jagung, kacau sampai pekat dan berkilat. Tutup api dan kacau masuk krim (jika guna).' }
    ],
    versiAnak: 'Untuk anak, asingkan sos sebelum masuk lada hitam (sos perang manis) — atau kurangkan lada kepada ¼ sudu teh.',
    petua: ['Tumbuk lada hitam sendiri — rasanya jauh lebih wangi dari serbuk lada.', 'Lada hitam Sarawak antara yang terbaik dunia!'],
    simpan: { peti: 4, beku: 8 }
  },
  {
    id: 'sos-thousand-island',
    nama: 'Dressing Thousand Island',
    ringkasan: 'Dressing merah jambu klasik dari mayonis, sos tomato dan jeruk timun cincang — untuk salad, burger dan sandwic ayam.',
    kategori: 'sos',
    sos: 'dressing',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 16,
    sukatan: 'sudu besar',
    tag: ['salad', 'burger', 'budak suka', '20 minit', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 0.75, unit: 'cawan', nama: 'mayonis', resepi: 'mayonis-rumah' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato', resepi: 'sos-tomato-rumah' },
          { qty: 2, unit: 'sudu besar', nama: 'jeruk timun', nota: 'cincang halus (pickle)', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'bawang merah', nota: 'cincang sangat halus' },
          { qty: 1, unit: 'sudu teh', nama: 'cuka epal', nota: 'atau air jeruk timun' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'paprika' },
          { qty: 1, unit: 'secubit', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Gaul', teks: 'Kacau semua bahan dalam mangkuk sampai sebati dan merah jambu.' },
      { tajuk: 'Rehatkan', teks: 'Sejukkan 15 minit supaya rasa bercampur. Kalau terlalu pekat untuk salad, kacau masuk 1–2 sudu besar susu.', minit: 15 }
    ],
    versiAnak: 'Anak-anak suka — rasa manis lembut. Selamat kerana mayonis buatan sendiri guna telur dimasak.',
    petua: ['Tiada jeruk timun? Ganti dengan timun cincang halus + ½ sudu teh cuka tambahan.', 'Jeruk timun import kadang-kadang mengandungi wain/arak dalam cuka — pilih yang berlogo halal.'],
    simpan: { peti: 5, beku: 0 }
  },
  {
    id: 'dressing-caesar',
    nama: 'Dressing Caesar (Tanpa Telur Mentah)',
    ringkasan: 'Dressing Caesar berkrim dengan bawang putih, lemon dan parmesan — guna mayonis telur dimasak sebagai asas, bukan kuning telur mentah.',
    kategori: 'sos',
    sos: 'dressing',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    sukatan: 'sudu besar',
    tag: ['salad', '20 minit', 'tak pedas'],
    tukarHalal: [{ asal: 'Sos Worcestershire import (sesetengah jenama guna cuka malt)', ganti: 'Kicap + sedikit cuka epal, atau Worcestershire berlogo halal' }],
    bahan: [
      {
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'mayonis', resepi: 'mayonis-rumah' },
          { qty: 0.33, unit: 'cawan', nama: 'keju parmesan parut', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut sangat halus' },
          { qty: 2, unit: 'biji', nama: 'ikan bilis dalam tin (anchovy)', nota: 'pilihan, lenyek — beri rasa "umami" sebenar', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'mustard kuning', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap cair', nota: 'ganti Worcestershire' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 1, unit: 'sudu besar', nama: 'air', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lenyek', teks: 'Lenyek bawang putih dan ikan bilis tin dengan belakang sudu sampai jadi pes.' },
      { tajuk: 'Pukul', teks: 'Pukul masuk mayonis, parmesan, jus lemon, mustard, kicap dan lada hitam.' },
      { tajuk: 'Cairkan', teks: 'Pukul masuk minyak zaitun dan air sampai dressing boleh dituang tapi masih menyalut sudu.' }
    ],
    versiAnak: 'Selamat untuk anak (tiada telur mentah). Kurangkan bawang putih dan lada untuk si 2 tahun.',
    petua: [MUSTARD],
    simpan: { peti: 5, beku: 0 }
  },
  {
    id: 'vinaigrette-madu-mustard',
    nama: 'Vinaigrette Madu Mustard',
    ringkasan: 'Dressing goncang-dalam-balang: minyak zaitun, cuka epal, madu dan mustard. Ringan, manis-masam, siap 3 minit.',
    kategori: 'sos',
    sos: 'dressing',
    masa: 5,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 10,
    sukatan: 'sudu besar',
    tag: ['salad', 'sihat', '20 minit', 'tak pedas'],
    tukarHalal: [{ asal: 'Mustard Dijon (dibuat dengan wain putih)', ganti: 'Mustard kuning atau mustard biji berlogo halal' }],
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 3, unit: 'sudu besar', nama: 'cuka epal' },
          { qty: 1, unit: 'sudu besar', nama: 'madu' },
          { qty: 1, unit: 'sudu besar', nama: 'mustard kuning', semakHalal: true },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut, pilihan' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goncang', teks: 'Masukkan semua bahan ke dalam balang bertutup. Tutup ketat dan goncang kuat 20 saat sampai keruh dan sebati.', petua: 'Mustard bantu minyak dan cuka bercantum (emulsi). Tanpa mustard, ia akan berpisah cepat.' },
      { tajuk: 'Guna', teks: 'Tuang atas salad sejurus sebelum makan — kalau terlalu awal, daun salad jadi layu.' }
    ],
    versiAnak: 'Untuk anak 1 tahun ke atas sahaja (madu).',
    petua: ['Nisbah asas vinaigrette: 3 minyak : 1 cuka. Hafal ini, dan anda boleh cipta dressing sendiri.', 'Ganti cuka epal dengan jus lemon atau limau nipis untuk rasa lebih segar.'],
    amaran: ['Madu: tidak untuk bayi bawah 1 tahun.'],
    simpan: { peti: 14, beku: 0, nota: 'Minyak zaitun akan beku sedikit dalam peti sejuk — biar 10 minit di suhu bilik dan goncang semula.' }
  },
  {
    id: 'dressing-bijan',
    nama: 'Dressing Bijan Jepun (Goma)',
    ringkasan: 'Dressing bijan bakar yang pekat, manis-masin — sama macam botol "roasted sesame dressing" di pasar raya Jepun, tanpa mirin.',
    kategori: 'sos',
    sos: 'dressing',
    masa: 10,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 12,
    sukatan: 'sudu besar',
    tag: ['salad', 'jepun', '20 minit', 'tak pedas'],
    tukarHalal: [{ asal: 'Mirin', ganti: 'Gula + sedikit cuka beras' }],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'sudu besar', nama: 'bijan putih', nota: 'bakar sampai keemasan' },
          { qty: 4, unit: 'sudu besar', nama: 'mayonis', resepi: 'mayonis-rumah' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap Jepun (shoyu)', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'cuka beras' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak bijan' },
          { qty: 1, unit: 'sudu besar', nama: 'air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bakar bijan', teks: 'Bakar bijan dalam kuali kering api perlahan, goyang selalu, sampai keemasan dan wangi.', minit: 3, petua: 'Bijan cepat hangus — jangan tinggalkan kuali.' },
      { tajuk: 'Tumbuk', teks: 'Tumbuk bijan panas dalam lesung (atau kisar dalam pengisar kering) sampai jadi serbuk lembap.' },
      { tajuk: 'Kacau', teks: 'Kacau masuk semua bahan lain sampai sebati dan pekat.' }
    ],
    versiAnak: 'Sesuai untuk anak — tapi bijan ialah alergen; kenalkan sedikit dahulu untuk si 2 tahun.',
    petua: ['Sedap dengan salad kobis hiris halus — macam salad kedai tonkatsu Jepun.', 'Juga sedap sebagai cicah shabu-shabu dan sayur rebus.'],
    amaran: ['Mengandungi bijan — alahan.'],
    simpan: { peti: 7, beku: 0 }
  }
];
