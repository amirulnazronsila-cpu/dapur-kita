import type { Resepi } from '../types';

// Fasa 22A: Lauk Harian Melayu — ayam, daging & kambing, ikan.
// Kicap, sos tiram, belacan & serbuk rempah: semak logo halal JAKIM ketika membeli.

const SIMPAN_LAUK = { peti: 3, beku: 8, panaskan: 'Panaskan dalam kuali atau periuk sampai mendidih dan panas sekata.' };
const SIMPAN_GORENG = { peti: 3, beku: 4, panaskan: 'Panaskan dalam ketuhar / air fryer 180°C 5–8 minit supaya garing semula (microwave menjadikannya lembik).' };
const SIMPAN_IKAN = { peti: 2, beku: 0, panaskan: 'Panaskan sekali sahaja sampai benar-benar panas.', nota: 'Ikan yang sudah dimasak cepat berbau bila disimpan lama — masak secukupnya untuk sehari.' };
const TULANG_IKAN = 'Tulang ikan — buang semua tulang halus sebelum diberi kepada anak, terutama si 2 tahun. Ramas isi dengan jari untuk rasa tulang yang tertinggal.';

export const LAUK_DARAT_IKAN: Resepi[] = [
  // ───────────────────────── AYAM ─────────────────────────
  {
    id: 'ayam-goreng-kunyit',
    nama: 'Ayam Goreng Kunyit Kampung',
    ringkasan: 'Ayam diperap kunyit, garam, halia, bawang putih dan serai, digoreng garing di luar dan lembap di dalam — lauk paling asas yang semua anak suka.',
    kategori: 'melayu',
    masa: 55,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    jenisLauk: 'ayam',
    tag: ['ayam', 'goreng', 'kunyit', 'lauk anak'],
    simpan: SIMPAN_GORENG,
    bahan: [
      {
        tajuk: 'Ayam & perapan',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam', nota: 'kira-kira 1.2 kg, potong 12' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'bahagian putih' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Untuk menggoreng',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' },
          { qty: 1, unit: 'tangkai', nama: 'daun kari', nota: 'pilihan, untuk wangi' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Basuh & toskan', teks: 'Basuh ayam, buang lemak berlebihan dan toskan sehingga betul-betul kering. Kelar sedikit bahagian yang tebal (paha & dada) supaya perapan meresap.' },
      { tajuk: 'Tumbuk perapan', teks: 'Tumbuk atau kisar bawang putih, halia dan serai sehingga lumat (tanpa air). Gaul dengan serbuk kunyit, ketumbar, garam dan gula.' },
      { tajuk: 'Perap', teks: 'Gaul perapan dengan ayam sehingga rata. Biarkan sekurang-kurangnya 30 minit di dalam peti sejuk.', minit: 30, petua: 'Perap malam sebelumnya dalam bekas bertutup — esok petang tinggal goreng sahaja.' },
      { tajuk: 'Goreng', teks: 'Panaskan minyak dengan api sederhana. Goreng ayam beberapa ketul sekali (jangan sesak) selama 12–15 minit, terbalikkan sekali-sekala, sehingga keemasan dan masak ke tulang. Masukkan daun kari pada 2 minit terakhir.', minit: 15, petua: 'Api terlalu besar menyebabkan luar hangus tetapi dalam masih merah. Ayam masak bila jus yang keluar jernih apabila dicucuk.' },
      { tajuk: 'Toskan', teks: 'Angkat dan letak di atas penapis atau tisu dapur. Hidang panas dengan nasi, sup atau sambal kicap.' }
    ],
    versiAnak: 'Resepi ini memang tidak pedas — sesuai untuk semua. Untuk si 2 tahun, buang kulit garing dan tulang, siat isi kecil-kecil. Si 5 tahun suka pegang kepak atau drumstik sendiri.',
    petua: ['Boleh juga dimasak dalam air fryer: 180°C selama 20–25 minit, terbalikkan separuh masa, sapu sedikit minyak.', 'Minyak bekas goreng ayam boleh ditapis dan digunakan sekali lagi untuk menumis lauk lain.']
  },
  {
    id: 'ayam-masak-sambal',
    nama: 'Ayam Masak Sambal',
    ringkasan: 'Ayam goreng kunyit digaul dalam sambal tumis cili kering yang pecah minyak, manis dan masam asam jawa — lauk wajib nasi putih dan nasi lemak.',
    kategori: 'melayu',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 5,
    jenisLauk: 'ayam',
    tag: ['ayam', 'sambal', 'cili kering', 'lauk nasi lemak'],
    simpan: SIMPAN_LAUK,
    bahan: [
      {
        tajuk: 'Ayam goreng',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam', nota: 'kira-kira 1.2 kg, potong 12' },
          { qty: 1.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1.5, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal',
        bahan: [
          { qty: 20, unit: 'tangkai', nama: 'cili kering', nota: 'buang biji, rendam air panas 15 minit' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true, nota: 'bakar sekejap' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan ½ cawan air, tapis' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak', nota: 'ambil dari minyak goreng ayam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap & goreng ayam', teks: 'Gaul ayam dengan kunyit dan garam, perap 15 minit. Goreng dengan api sederhana sehingga kekuningan dan hampir masak, 10–12 minit. Toskan.', minit: 12, petua: 'Tak perlu goreng terlalu garing — ayam akan dimasak lagi dalam sambal.' },
      { tajuk: 'Kisar rempah', teks: 'Kisar cili kering yang ditoskan bersama bawang merah, bawang putih dan belacan dengan sedikit air sehingga halus.' },
      { tajuk: 'Tumis pecah minyak', teks: 'Ambil ½ cawan minyak goreng ayam ke dalam kuali. Tumis bahan kisar dengan api sederhana kecil, kacau selalu, sehingga warna merah gelap dan minyak terpisah di tepi.', minit: 15, petua: 'Sambal yang belum pecah minyak rasa mentah dan pedasnya "menggigit". Sabar — inilah rahsianya.' },
      { tajuk: 'Perasakan', teks: 'Masukkan air asam jawa, gula dan garam. Reneh 3 minit sehingga pekat. Rasa: sambal yang baik seimbang manis, masam dan masin.' },
      { tajuk: 'Gaul ayam', teks: 'Masukkan ayam goreng dan bawang besar. Gaul perlahan sehingga semua ketulan bersalut sambal. Masak 5 minit dengan api kecil supaya sambal meresap.', minit: 5 }
    ],
    versiAnak: 'Asingkan 3–4 ketul ayam goreng untuk anak SEBELUM digaul dengan sambal. Hidang bersama nasi dan sedikit kuah kicap. Si 5 tahun boleh cuba ayam bersalut sambal yang dilap sedikit.',
    petua: ['Buat sambal dua kali ganda — separuh disimpan dalam balang untuk nasi lemak atau telur sambal minggu itu (tahan 1 minggu dalam peti sejuk).', 'Untuk sambal lebih merah tanpa lebih pedas, gunakan sebahagian cili kering besar jenis kurang pedas.']
  },
  {
    id: 'ayam-masak-lada-hitam',
    nama: 'Ayam Masak Lada Hitam',
    ringkasan: 'Ayam lembut dalam sos pekat lada hitam, sos tiram dan kicap dengan bawang besar dan lada benggala — rasa kedai makan, siap dalam 35 minit.',
    kategori: 'melayu',
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'ayam',
    tag: ['ayam', 'lada hitam', 'sos tiram', 'cepat'],
    simpan: SIMPAN_LAUK,
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 800, unit: 'g', nama: 'isi ayam', nota: 'paha tanpa tulang, potong dadu 3 cm' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sos lada hitam',
        bahan: [
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kiub' },
          { qty: 1, unit: 'biji', nama: 'lada benggala hijau', nota: 'potong kiub' },
          { qty: 1.5, unit: 'sudu besar', nama: 'lada hitam', nota: 'tumbuk kasar' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung', nota: 'bancuh dengan 2 sudu besar air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan kicap masin dan tepung jagung. Biarkan 10 minit.', minit: 10, petua: 'Tepung jagung menyalut ayam supaya kekal lembut dan sos melekat.' },
      { tajuk: 'Goreng ayam', teks: 'Panaskan 3 sudu besar minyak dengan api besar. Goreng ayam sehingga keperangan di semua sisi dan hampir masak, kira-kira 6 minit. Angkat.', minit: 6 },
      { tajuk: 'Tumis', teks: 'Dengan baki minyak, tumis bawang putih, halia dan lada hitam sehingga wangi, 1 minit. Jangan sampai hangus.' },
      { tajuk: 'Sos', teks: 'Masukkan air, sos tiram, kicap manis dan gula. Didihkan. Masukkan semula ayam dan masak 5 minit sehingga ayam masak sepenuhnya.', minit: 5 },
      { tajuk: 'Pekatkan', teks: 'Masukkan bawang besar dan lada benggala, kacau 1 minit (biar masih rangup). Tuang bancuhan tepung jagung, kacau sehingga sos pekat berkilat. Tutup api.' }
    ],
    versiAnak: 'Asingkan beberapa ketul ayam selepas langkah 2, sebelum lada hitam masuk. Masak sendiri dengan sedikit kicap manis, sos tiram dan air 5–8 minit sehingga ayam masak penuh, tiada merah jambu. Si 2 tahun: potong ayam kecil, buang lada benggala jika dia tak suka.',
    petua: ['Lada hitam yang ditumbuk sendiri jauh lebih wangi daripada serbuk.', 'Sedap juga dengan daging hiris nipis — masa langkah 2 cukup 2–3 minit sahaja.']
  },

  // ───────────────────────── DAGING & KAMBING ─────────────────────────
  {
    id: 'daging-masak-hitam',
    nama: 'Daging Masak Hitam',
    ringkasan: 'Daging empuk dalam kuah hitam pekat kicap manis, rempah ratus dan cili kering — manis, sedikit pedas dan berempah. Lebih sedap keesokan hari.',
    kategori: 'melayu',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 5,
    jenisLauk: 'daging',
    tag: ['daging', 'kicap', 'rempah ratus', 'kenduri'],
    simpan: SIMPAN_LAUK,
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 800, unit: 'g', nama: 'daging batang pinang', nota: 'hiris nipis melintang urat' },
          { qty: 3, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 12, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' }
        ]
      },
      {
        tajuk: 'Rempah & perasa',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'kayu manis', nota: '2 inci' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 4, unit: 'biji', nama: 'cengkih' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk ketumbar' },
          { qty: 6, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan ¼ cawan air, tapis' },
          { qty: 2, unit: 'sudu besar', nama: 'gula melaka', nota: 'sisir' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus daging', teks: 'Rebus daging dengan 3 cawan air dan sedikit garam sehingga empuk, 45–60 minit (atau 20 minit dalam periuk tekanan). Simpan air rebusan.', minit: 50, petua: 'Hiris daging melintang urat (lihat arah serat) — inilah yang membuat daging lembut dikunyah.' },
      { tajuk: 'Kisar', teks: 'Kisar cili kering, bawang merah, bawang putih, halia dan lengkuas sehingga halus.' },
      { tajuk: 'Tumis rempah ratus', teks: 'Panaskan minyak. Tumis kayu manis, bunga lawang, buah pelaga dan cengkih sehingga naik bau, 1 minit.' },
      { tajuk: 'Tumis bahan kisar', teks: 'Masukkan bahan kisar dan serbuk ketumbar. Tumis dengan api sederhana kecil sehingga garing dan pecah minyak.', minit: 12 },
      { tajuk: 'Masak daging', teks: 'Masukkan daging bersama 1½ cawan air rebusan, kicap manis, air asam jawa, gula melaka dan garam. Reneh tanpa tutup, kacau sekali-sekala, sehingga kuah pekat hitam berkilat dan melekat pada daging.', minit: 20 },
      { tajuk: 'Bawang', teks: 'Masukkan bawang besar, kacau 2 minit sehingga layu sedikit. Rasa dan sesuaikan manis-masin. Tutup api.' }
    ],
    versiAnak: 'Asingkan sedikit daging rebus (langkah 1) dan masak dengan 1 sudu besar kicap manis serta sedikit bawang — "daging kicap" anak tanpa cili. Hiris kecil untuk si 2 tahun; daging mesti betul-betul empuk.',
    petua: ['Simpan semalaman dalam peti sejuk — rempah meresap dan rasa jadi lebih dalam.', 'Air rebusan daging yang berbaki boleh dijadikan sup sayur esok.']
  },
  {
    id: 'daging-masak-cili-api',
    nama: 'Daging Masak Cili Api Kering',
    ringkasan: 'Daging hiris nipis ditumis api besar dengan cili padi, bawang putih, kicap dan sos tiram — pedas berapi, kering berkilat, siap 30 minit.',
    kategori: 'melayu',
    masa: 30,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 4,
    jenisLauk: 'daging',
    tag: ['daging', 'cili padi', 'tumis', 'cepat', 'pedas'],
    simpan: SIMPAN_LAUK,
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging batang pinang', nota: 'hiris sangat nipis melintang urat' },
          { qty: 1, unit: 'sudu besar', nama: 'kicap masin', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { qty: 0.25, unit: 'sudu teh', nama: 'soda bikarbonat', nota: 'pilihan, melembutkan daging' }
        ]
      },
      {
        tajuk: 'Tumis',
        bahan: [
          { qty: 15, unit: 'biji', nama: 'cili padi', nota: 'tumbuk kasar (kurangkan ikut selera)' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris serong' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 1, unit: 'genggam', nama: 'daun selasih', nota: 'atau daun kesum, pilihan' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul daging dengan kicap masin, tepung jagung dan soda bikarbonat. Perap 15 minit.', minit: 15, petua: 'Masukkan daging ke peti beku 20 minit sebelum dihiris — lebih mudah dihiris nipis.' },
      { tajuk: 'Goreng daging', teks: 'Panaskan kuali sehingga berasap dengan 2 sudu besar minyak. Goreng daging cepat-cepat dalam 2 kumpulan, 2 minit setiap satu, sehingga berubah warna. Angkat.', minit: 4, petua: 'Jangan masukkan semua sekali — kuali sejuk menyebabkan daging berair dan liat.' },
      { tajuk: 'Tumis', teks: 'Dengan baki minyak, tumis bawang putih dan cili padi sehingga wangi (buka tingkap — bau cili kuat!).' },
      { tajuk: 'Satukan', teks: 'Masukkan semula daging, sos tiram, kicap manis, gula dan air. Kacau api besar 1–2 minit sehingga sos kering dan berkilat.' },
      { tajuk: 'Akhir', teks: 'Masukkan bawang besar, cili merah dan daun selasih. Kacau 30 saat, tutup api. Hidang segera.' }
    ],
    versiAnak: 'Asingkan separuh daging selepas langkah 2. Tumis berasingan dengan bawang putih, sos tiram dan kicap manis tanpa cili — jadi "daging kicap" untuk anak. Si 2 tahun: potong kecil, pastikan lembut.',
    amaran: ['Cili padi yang ditumis menghasilkan wap pedas — jauhkan bayi baru lahir dari dapur dan pasang kipas penyedut.']
  },
  {
    id: 'daging-masak-merah',
    nama: 'Daging Masak Merah',
    ringkasan: 'Daging empuk dalam kuah merah tomato dan cili kering yang manis-masam dengan rempah ratus — versi daging bagi lauk kenduri kegemaran semua.',
    kategori: 'melayu',
    masa: 110,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    jenisLauk: 'daging',
    tag: ['daging', 'masak merah', 'tomato', 'kenduri'],
    simpan: SIMPAN_LAUK,
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu', nota: 'potong kiub 3 cm' },
          { qty: 4, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'cengkih' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 0.5, unit: 'cawan', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis', nota: 'pilihan' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 5, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus daging', teks: 'Rebus daging dengan air dan kunyit sehingga empuk, 60 minit (25 minit dalam periuk tekanan). Simpan 1½ cawan air rebusan.', minit: 60 },
      { tajuk: 'Kisar', teks: 'Kisar cili kering, bawang merah, bawang putih dan halia sehingga halus.' },
      { tajuk: 'Tumis', teks: 'Tumis rempah ratus dalam minyak panas sehingga wangi. Masukkan bahan kisar, tumis dengan api sederhana kecil sehingga pecah minyak.', minit: 12 },
      { tajuk: 'Kuah merah', teks: 'Masukkan sos tomato dan sos cili, kacau 2 minit. Masukkan daging, air rebusan, tomato, gula dan garam. Reneh tanpa tutup sehingga kuah pekat.', minit: 15 },
      { tajuk: 'Akhir', teks: 'Masukkan kacang pis dan bawang besar. Masak 3 minit. Rasa — masak merah yang baik manis dulu, kemudian masam sedikit.' }
    ],
    versiAnak: 'Masak merah memang kurang pedas — kurangkan cili kering kepada 5 tangkai untuk seluruh keluarga, atau gantikan separuh dengan cili kering besar yang tidak pedas. Si 2 tahun: hiris daging nipis-nipis dan gaul dengan nasi.',
    petua: ['Boleh gunakan rempah yang sama untuk ayam — rebus tak perlu, goreng ayam separuh masak dahulu.']
  },
  {
    id: 'paru-goreng-berempah',
    nama: 'Paru Goreng Berempah',
    ringkasan: 'Paru lembu direbus dengan halia dan serai, dihiris nipis, diperap rempah dan digoreng rangup — teman nasi lemak dan nasi kerabu yang dicari-cari.',
    kategori: 'melayu',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    jenisLauk: 'daging',
    tag: ['paru', 'goreng', 'rangup', 'nasi lemak'],
    simpan: SIMPAN_GORENG,
    bahan: [
      {
        tajuk: 'Rebus paru',
        bahan: [
          { qty: 500, unit: 'g', nama: 'paru lembu', nota: 'basuh bersih' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 6, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Perapan',
        bahan: [
          { qty: 2, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung beras', nota: 'untuk rangup' },
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan paru', teks: 'Basuh paru di bawah air paip, tekan-tekan supaya darah dan buih keluar dari salurannya. Potong kepada 3–4 bahagian besar.' },
      { tajuk: 'Rebus', teks: 'Rebus paru bersama halia, serai, kunyit dan garam sehingga empuk, 45 minit. Buang buih yang naik.', minit: 45, petua: 'Paru akan kembang dan kemudian mengecut — itu normal. Ia masak bila dicucuk lidi terasa lembut.' },
      { tajuk: 'Hiris', teks: 'Toskan dan biarkan sejuk 10 minit. Hiris nipis kira-kira 3 mm — makin nipis makin rangup.', minit: 10 },
      { tajuk: 'Perap', teks: 'Gaul hirisan paru dengan semua bahan perapan kecuali minyak. Biarkan 15 minit.', minit: 15 },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas api sederhana, sedikit-sedikit, sehingga garing dan perang gelap, 5–6 minit setiap kumpulan. Toskan atas tisu.', minit: 12, petua: 'Paru boleh memercik — gunakan penutup kuali berlubang atau berdiri sedikit jauh.' }
    ],
    versiAnak: 'Tiada cili dalam bahagian anak: perap separuh paru dengan kunyit, ketumbar dan garam sahaja. Si 5 tahun boleh makan hirisan nipis yang rangup. Tidak sesuai untuk si 2 tahun — keras dan liat dikunyah.',
    petua: ['Paru yang sudah direbus dan dihiris boleh dibekukan hingga 2 bulan — goreng terus dari beku tanpa perap semula, cuma tabur rempah.'],
    amaran: ['Organ dalaman (paru, hati, perut) tinggi kolesterol — sesekali sahaja, bukan lauk harian.']
  },
  {
    id: 'kambing-masak-kurma',
    nama: 'Kambing Masak Kurma',
    ringkasan: 'Daging kambing empuk dalam kuah kurma putih berempah dengan santan, kentang, tomato dan cili hijau — wangi, lemak dan tidak pedas.',
    kategori: 'melayu',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 5,
    jenisLauk: 'daging',
    tag: ['kambing', 'kurma', 'santan', 'kenduri', 'raya'],
    simpan: SIMPAN_LAUK,
    bahan: [
      {
        tajuk: 'Kambing',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging kambing', nota: 'bertulang, potong sederhana' },
          { qty: 4, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'inci', nama: 'halia' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'serbuk rempah kurma', semakHalal: true, nota: 'bancuh dengan sedikit air jadi pes' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga' },
          { qty: 4, unit: 'biji', nama: 'cengkih' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 400, unit: 'ml', nama: 'santan', nota: 'atau 1 tin susu cair' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 3, unit: 'biji', nama: 'cili hijau', nota: 'belah, buang biji untuk tidak pedas' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris bulat' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 2, unit: 'tangkai', nama: 'daun sup', nota: 'hiris' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi', nota: 'atau minyak masak' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus kambing', teks: 'Rebus kambing dengan 4 cawan air sehingga empuk, 60 minit (25–30 minit dalam periuk tekanan). Buang buih. Simpan air rebusan.', minit: 60, petua: 'Masukkan sepotong halia ketuk semasa merebus untuk menghilangkan bau hamis kambing.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak sapi dan minyak masak. Tumis kayu manis, bunga lawang, buah pelaga, cengkih dan serai. Masukkan bahan kisar, tumis sehingga wangi dan kekuningan.', minit: 6 },
      { tajuk: 'Rempah kurma', teks: 'Masukkan pes rempah kurma. Tumis dengan api kecil sehingga pecah minyak, kacau selalu supaya tidak melekat.', minit: 8 },
      { tajuk: 'Masak kuah', teks: 'Masukkan kambing dan 2 cawan air rebusan serta kentang. Reneh sehingga kentang lembut.', minit: 15 },
      { tajuk: 'Santan', teks: 'Masukkan santan, garam dan gula. Kacau perlahan sehingga mendidih kecil. Masukkan tomato, cili hijau, bawang besar dan daun sup. Masak 3 minit, tutup api.', minit: 5, petua: 'Jangan tutup periuk selepas masuk santan — kuah boleh pecah berminyak.' }
    ],
    versiAnak: 'Kurma memang tidak pedas — sesuai untuk semua jika biji cili hijau dibuang. Kentang yang lembut bagus untuk si 2 tahun; hiris daging kambing kecil-kecil dan pastikan tiada tulang serpih.',
    petua: ['Ganti kambing dengan ayam: tak perlu rebus, masak terus dalam kuah selama 25 minit.'],
    amaran: ['Tulang kambing boleh serpih — asingkan isi untuk anak.']
  },

  // ───────────────────────── IKAN ─────────────────────────
  {
    id: 'ikan-singgang',
    nama: 'Singgang Ikan Tongkol',
    ringkasan: 'Ikan tongkol direbus dalam kuah jernih masam asam keping, kunyit, halia dan lengkuas — lauk Pantai Timur yang ringan, segar dan sangat mudah.',
    kategori: 'melayu',
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    jenisLauk: 'ikan',
    negeri: 'Terengganu',
    tag: ['ikan', 'kuah jernih', 'Terengganu', 'ringan', 'tanpa santan'],
    simpan: SIMPAN_IKAN,
    bahan: [
      {
        tajuk: 'Bahan',
        bahan: [
          { qty: 600, unit: 'g', nama: 'ikan tongkol', nota: 'atau ikan kembung, potong 3–4' },
          { qty: 5, unit: 'cawan', nama: 'air' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'hiris nipis' },
          { qty: 1.5, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'inci', nama: 'lengkuas', nota: 'hiris' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup', nota: 'hiris, atau 1 sudu teh serbuk kunyit' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 5, unit: 'biji', nama: 'cili padi', nota: 'ketuk, pilihan' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'belah dua' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'tangkai', nama: 'daun kesum', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Siang ikan', teks: 'Siang dan basuh ikan, buang insang dan perut. Gosok dengan sedikit garam dan air asam keping, bilas dan toskan — ini menghilangkan hanyir.' },
      { tajuk: 'Rebus kuah', teks: 'Masukkan air, bawang merah, bawang putih, halia, lengkuas, kunyit dan asam keping ke dalam periuk. Didihkan dan reneh 8 minit sehingga wangi.', minit: 8 },
      { tajuk: 'Masukkan ikan', teks: 'Masukkan ikan, cili merah dan garam. Reneh dengan api sederhana tanpa dikacau kuat, 10–12 minit, sehingga ikan masak.', minit: 12, petua: 'Goyang periuk perlahan-lahan sahaja — kacau dengan senduk akan memecahkan ikan.' },
      { tajuk: 'Cili & daun', teks: 'Masukkan cili padi dan daun kesum 2 minit sebelum tutup api. Rasa — kuah mesti masam, masin dan wangi halia.' }
    ],
    versiAnak: 'Senduk kuah dan seketul ikan untuk anak SEBELUM masuk cili padi. Kuah jernih ini bagus dituang ke nasi si 2 tahun. Buang semua tulang ikan.',
    petua: ['Makan dengan nasi panas, ulam dan budu atau sambal belacan untuk orang dewasa.', 'Tanpa santan dan tanpa minyak — antara lauk paling ringan dalam aplikasi ini.'],
    amaran: [TULANG_IKAN]
  },
  {
    id: 'ikan-cencaru-sumbat',
    nama: 'Ikan Cencaru Sumbat Sambal',
    ringkasan: 'Ikan cencaru dibelah tepi, disumbat sambal cili kering bawang dan digoreng sehingga kulit garing — rangup, pedas, manis. Lauk kampung kegemaran ramai.',
    kategori: 'melayu',
    masa: 50,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 5,
    jenisLauk: 'ikan',
    tag: ['ikan', 'sambal', 'goreng', 'lauk kampung'],
    simpan: SIMPAN_IKAN,
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 5, unit: 'ekor', nama: 'ikan cencaru', nota: 'saiz sederhana, atau ikan kembung' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sambal sumbat',
        bahan: [
          { qty: 12, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan 3 sudu besar air' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Siang & belah', teks: 'Siang ikan, buang insang dan perut, bilas. Belah kedua-dua sisi badan ikan sepanjang tulang belakang (seperti poket), jangan sampai putus.' },
      { tajuk: 'Perap', teks: 'Lumur ikan dengan kunyit dan garam, termasuk ke dalam poket. Biarkan 10 minit.', minit: 10 },
      { tajuk: 'Masak sambal', teks: 'Kisar cili kering, bawang merah, bawang putih dan belacan. Tumis dalam 4 sudu besar minyak sehingga pecah minyak dan pekat. Masukkan air asam, gula dan garam, masak sehingga sambal kering dan likat. Sejukkan.', minit: 15, petua: 'Sambal mesti kering — sambal berair akan memercik semasa goreng.' },
      { tajuk: 'Sumbat', teks: 'Sumbat sambal ke dalam poket ikan dengan sudu teh sehingga penuh. Simpan sedikit sambal untuk hiasan.' },
      { tajuk: 'Goreng', teks: 'Goreng ikan dalam minyak panas api sederhana, 5–6 minit setiap sisi, sehingga kulit garing keemasan. Terbalikkan sekali sahaja dengan hati-hati.', minit: 12 }
    ],
    versiAnak: 'Goreng 1–2 ekor dengan kunyit dan garam sahaja tanpa sumbat sambal. Isi cencaru tebal dan mudah dibuang tulang — siat isi untuk si 2 tahun.',
    petua: ['Kalau takut memercik, bakar dalam ketuhar 200°C 20 minit atas dulang berlapik kertas minyak.'],
    amaran: [TULANG_IKAN]
  },
  {
    id: 'ikan-masak-lemak-cili-api',
    nama: 'Ikan Masak Lemak Cili Api',
    ringkasan: 'Ikan dalam kuah santan kuning berkunyit, pedas cili padi dan masam asam keping — lauk Negeri Sembilan yang sangat sedap dengan nasi panas.',
    kategori: 'melayu',
    masa: 35,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 4,
    jenisLauk: 'ikan',
    tag: ['ikan', 'masak lemak', 'santan', 'cili padi', 'Negeri Sembilan'],
    simpan: SIMPAN_IKAN,
    bahan: [
      {
        tajuk: 'Bahan kisar',
        bahan: [
          { qty: 15, unit: 'biji', nama: 'cili padi', nota: 'kisar berasingan — lihat versi anak' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup', nota: 'atau 1 sudu teh serbuk kunyit' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'batang', nama: 'serai' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 600, unit: 'g', nama: 'ikan tenggiri', nota: 'atau ikan keli / patin / kembung, potong' },
          { qty: 400, unit: 'ml', nama: 'santan' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 4, pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar', teks: 'Kisar bawang merah, kunyit, halia dan serai dengan sedikit air. Kisar cili padi berasingan.' },
      { tajuk: 'Rebus rempah', teks: 'Masukkan bahan kisar (tanpa cili padi), air dan asam keping ke dalam periuk. Didihkan dan reneh 5 minit sehingga hilang bau mentah.', minit: 5 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan daun kunyit. Kacau perlahan dari bawah sehingga mendidih kecil.', minit: 4, petua: 'Masak lemak tidak ditumis — semua direbus. Jangan tutup periuk dan kacau selalu supaya santan tidak pecah.' },
      { tajuk: 'Ikan', teks: 'Masukkan ikan, tomato, garam dan gula. Reneh 8–10 minit sehingga ikan masak. Goyang periuk, jangan kacau kuat.', minit: 10 },
      { tajuk: 'Cili padi', teks: 'Asingkan bahagian anak. Kemudian masukkan cili padi kisar ke dalam periuk, kacau perlahan dan reneh 2 minit lagi.', minit: 2 }
    ],
    versiAnak: 'Inilah sebabnya cili padi dikisar berasingan: selepas langkah 4, senduk kuah dan ikan untuk anak ke mangkuk lain. Kuah kuning lemak tanpa cili sangat sedap dengan nasi untuk si 2 dan 5 tahun.',
    petua: ['Ikan salai (ikan asap) masak lemak cili api ialah versi asli Negeri Sembilan — guna resepi yang sama.'],
    amaran: [TULANG_IKAN]
  },
  {
    id: 'ikan-goreng-berlada',
    nama: 'Ikan Bawal Goreng Berlada',
    ringkasan: 'Ikan bawal goreng garing disiram sambal lada merah segar, bawang dan tomato — merah menyala, pedas sederhana dan sedikit manis.',
    kategori: 'melayu',
    masa: 40,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'ikan',
    tag: ['ikan', 'goreng', 'berlada', 'cili merah'],
    simpan: SIMPAN_IKAN,
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 2, unit: 'ekor', nama: 'ikan bawal hitam', nota: 'saiz sederhana (±400 g seekor), kelar' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Lada',
        bahan: [
          { qty: 8, unit: 'biji', nama: 'cili merah', nota: 'buang separuh biji' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong kiub' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'air limau nipis' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Kelar kedua-dua sisi ikan 3 kali. Lumur dengan kunyit dan garam, biarkan 10 minit.', minit: 10 },
      { tajuk: 'Goreng ikan', teks: 'Goreng dalam minyak panas api sederhana sehingga garing, 6–7 minit setiap sisi. Toskan dan letak di pinggan hidang.', minit: 14, petua: 'Pastikan ikan kering (lap dengan tisu) sebelum digoreng supaya tidak memercik dan kulit tidak melekat.' },
      { tajuk: 'Kisar kasar', teks: 'Kisar kasar cili merah, bawang merah dan bawang putih (tidak perlu terlalu halus, biar bertekstur).' },
      { tajuk: 'Masak lada', teks: 'Panaskan 3 sudu besar minyak. Tumis bahan kisar sehingga wangi dan minyak naik, 6–8 minit. Masukkan tomato, bawang besar, gula dan garam, masak 2 minit. Tutup api dan perah limau nipis.', minit: 10 },
      { tajuk: 'Siram', teks: 'Siram lada ke atas ikan goreng. Hidang segera supaya ikan masih garing.' }
    ],
    versiAnak: 'Asingkan sepotong ikan goreng sebelum disiram lada. Isi bawal putih dan tulangnya besar — mudah dibuang untuk si 2 tahun.',
    amaran: [TULANG_IKAN]
  },
  {
    id: 'ikan-pari-bakar',
    nama: 'Ikan Pari Bakar Sambal',
    ringkasan: 'Ikan pari disapu sambal, dibalut daun pisang dan dibakar dalam ketuhar atau kuali leper — dicicah air asam cili padi. Rasa gerai ikan bakar di rumah.',
    kategori: 'melayu',
    masa: 55,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    jenisLauk: 'ikan',
    tag: ['ikan', 'bakar', 'sambal', 'daun pisang', 'air asam'],
    simpan: SIMPAN_IKAN,
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 700, unit: 'g', nama: 'ikan pari', nota: 'potong 4, buang kulit kasar jika ada' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'keping', nama: 'daun pisang', nota: 'layur atas api supaya lembut' }
        ]
      },
      {
        tajuk: 'Sambal sapu',
        bahan: [
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam air panas' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'asam jawa', nota: 'ramas dengan 3 sudu besar air' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Air asam cicah',
        bahan: [
          { qty: 4, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 5, unit: 'biji', nama: 'cili padi', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong dadu kecil' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 2, unit: 'biji', nama: 'limau kasturi', nota: 'perah' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Lumur ikan dengan kunyit dan garam. Biarkan 10 minit.', minit: 10 },
      { tajuk: 'Masak sambal', teks: 'Kisar semua bahan sambal kecuali asam, gula, garam dan minyak. Tumis dalam minyak sehingga pecah minyak, masukkan air asam, gula dan garam. Masak sehingga pekat. Sejukkan sedikit.', minit: 15 },
      { tajuk: 'Balut', teks: 'Letak sepotong ikan di atas daun pisang. Sapu sambal tebal di atas dan bawah ikan. Lipat daun seperti sampul (atau biar terbuka di atas).' },
      { tajuk: 'Bakar', teks: 'KETUHAR: 200°C, 20–25 minit di rak tengah. KUALI LEPER / GRILL PAN: api sederhana kecil, tutup, 8–10 minit setiap sisi. Ikan masak bila isi putih dan mudah diselak.', minit: 25, petua: 'Daun pisang mesti dilayur dahulu — kalau tidak ia retak dan sambal melekat pada kuali.' },
      { tajuk: 'Air asam', teks: 'Campur semua bahan air asam. Rasa — mesti masam, manis dan pedas. Hidang bersama ikan bakar.' }
    ],
    versiAnak: 'Bakar sepotong ikan dengan kunyit, garam dan sedikit kicap manis di atas daun pisang tanpa sambal. Ikan pari tiada tulang halus — hanya rawan lembut di tengah — sangat sesuai untuk anak.',
    petua: ['Tiada daun pisang? Guna aluminium foil — kurang wangi tetapi tetap sedap.', 'Sambal sapu yang sama sesuai untuk ayam, sotong atau udang bakar.']
  }
];
