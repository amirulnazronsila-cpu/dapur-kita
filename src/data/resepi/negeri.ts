import type { Resepi } from '../types';

// Warisan negeri: hidangan istimewa dari setiap negeri di Malaysia.
// Pes laksa, petis udang (heh ko), budu, taucu dan kicap: semak logo halal JAKIM.

export const NEGERI: Resepi[] = [
  {
    id: 'laksa-perlis',
    nama: 'Laksa Perlis',
    negeri: 'Perlis',
    ringkasan: 'Laksa utara berkuah ikan yang ringan, masam dan wangi daun kesum, tanpa santan. Dimakan dengan ulam segar dan telur rebus.',
    kategori: 'negeri',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['laksa', 'ikan', 'utara', 'kuah'],
    bahan: [
      {
        tajuk: 'Kuah ikan',
        bahan: [
          { qty: 800, unit: 'g', nama: 'ikan kembung atau selayang', nota: 'siang' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 4, unit: 'keping', nama: 'asam keping' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam, buang biji' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'bakar' },
          { qty: 5, unit: 'tangkai', nama: 'daun kesum' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan', nota: 'belah 2' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'laksa beras basah' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'racik halus' },
          { qty: 0.5, unit: 'biji', nama: 'nanas', nota: 'racik halus' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 1, unit: 'ikat', nama: 'daun selasih atau salad' },
          { qty: 6, unit: 'biji', nama: 'telur rebus', nota: 'belah 2' },
          { qty: 6, unit: 'biji', nama: 'cili padi', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ikan', teks: 'Rebus ikan dalam air bersama asam keping sampai masak. Angkat ikan, simpan air rebusan.', minit: 15 },
      { tajuk: 'Asingkan isi', teks: 'Bila sejuk, ambil isi ikan dan buang semua tulang. Lenyek atau kisar kasar isi ikan.', petua: 'Teliti di sini — tulang ikan kembung halus dan banyak.' },
      { tajuk: 'Kisar rempah', teks: 'Kisar bawang merah, serai, lengkuas, cili kering dan belacan dengan sedikit air.' },
      { tajuk: 'Masak kuah', teks: 'Masukkan bahan kisar dan isi ikan ke dalam air rebusan. Masukkan daun kesum dan bunga kantan. Reneh perlahan sambil kacau sesekali.', minit: 40 },
      { tajuk: 'Perisa', teks: 'Masukkan garam dan gula. Rasa — masam lembut, sedikit pedas dan wangi kesum. Kuah lebih cair dan cerah berbanding laksa Penang.' },
      { tajuk: 'Hidang', teks: 'Celur laksa sebentar. Letak dalam mangkuk, tabur timun, nanas, bawang dan daun selasih, siram kuah panas dan letak telur rebus.' }
    ],
    versiAnak: 'Ambil kuah sebelum cili kering dimasukkan (masak sedikit isi ikan dengan air rebusan dan asam keping). Hidang laksa dengan timun dan telur.',
    amaran: ['Kuah ikan — pastikan tiada tulang sebelum diberi kepada anak.']
  },
  {
    id: 'nasi-daging-kedah',
    nama: 'Nasi Daging & Air Asam',
    negeri: 'Kedah',
    ringkasan: 'Nasi berempah dimasak dalam air rebusan daging sampai wangi, dihidang dengan daging lembut dan air asam pedas masam berkerisik.',
    kategori: 'negeri',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['nasi', 'daging', 'kenduri', 'raya'],
    bahan: [
      {
        tajuk: 'Daging rebus',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging batang pinang', nota: 'potong ketulan besar' },
          { qty: 2, unit: 'liter', nama: 'air' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'beras basmati', nota: 'basuh, rendam 20 minit' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak sapi', semakHalal: true },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'tumbuk' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 3, unit: 'kuntum', nama: 'bunga cengkih' },
          { qty: 2, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 2, unit: 'sudu besar', nama: 'rempah kari daging', nota: 'bancuh dengan sedikit air' },
          { qty: 2, unit: 'sudu besar', nama: 'susu cair' },
          { qty: 5, unit: 'cawan', nama: 'air rebusan daging' },
          { qty: 2, unit: 'helai', nama: 'daun pandan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Air asam',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'dadu kecil' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'dadu kecil' },
          { qty: 6, unit: 'biji', nama: 'cili padi', nota: 'tumbuk' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'belacan', nota: 'bakar' },
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 2, unit: 'sudu besar', nama: 'kerisik' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'air masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus daging', teks: 'Rebus daging dengan halia dan garam sampai lembut. Angkat daging, tapis dan simpan air rebusan.', minit: 75, petua: 'Periuk tekanan: 25 minit sahaja.' },
      { tajuk: 'Tumis rempah', teks: 'Panaskan minyak sapi. Tumis bawang besar, bawang putih, halia, kayu manis, pelaga, cengkih dan bunga lawang sampai bawang keperangan.', minit: 4 },
      { tajuk: 'Rempah kari', teks: 'Masukkan bancuhan rempah kari, kacau sampai pecah minyak.', minit: 3 },
      { tajuk: 'Masak nasi', teks: 'Masukkan beras, gaul sampai bersalut minyak. Pindah ke periuk nasi bersama air rebusan daging, susu cair, daun pandan dan garam. Masak seperti biasa.', minit: 25 },
      { tajuk: 'Panggang daging', teks: 'Sementara itu, goreng atau panggang ketulan daging rebus sebentar supaya permukaannya wangi, kemudian hiris tebal.', minit: 6 },
      { tajuk: 'Air asam', teks: 'Tumbuk cili dan belacan. Gaul dengan air asam jawa, air, gula, garam, tomato, bawang dan kerisik. Rasa: masam, pedas, sedikit manis.' },
      { tajuk: 'Hidang', teks: 'Hidang nasi dengan hirisan daging, air asam dan timun. Ada yang suka dengan kuah kari daging juga.' }
    ],
    versiAnak: 'Nasi dan daging tidak pedas — sesuai untuk anak. Hiris daging kecil-kecil, beri air asam kepada orang dewasa sahaja.'
  },
  {
    id: 'asam-laksa-penang',
    nama: 'Asam Laksa Pulau Pinang',
    negeri: 'Pulau Pinang',
    ringkasan: 'Kuah ikan pekat, masam asam jawa dan wangi bunga kantan, dihidang dengan ulam nanas, timun, daun pudina dan petis udang hitam.',
    kategori: 'negeri',
    masa: 80,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['laksa', 'ikan', 'penang', 'kuah'],
    bahan: [
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ikan kembung', nota: 'siang' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 0.5, unit: 'cawan', nama: 'air asam jawa pekat' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan', nota: 'belah 2' },
          { qty: 1, unit: 'ikat', nama: 'daun kesum' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Rempah kisar',
        bahan: [
          { qty: 15, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 3, unit: 'biji', nama: 'cili merah' },
          { qty: 15, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 1, unit: 'sudu besar', nama: 'belacan', nota: 'bakar' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'laksa beras tebal' },
          { qty: 0.5, unit: 'biji', nama: 'nanas', nota: 'racik halus' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'racik halus' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 1, unit: 'ikat', nama: 'daun pudina' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan', nota: 'hiris halus' },
          { qty: 1, unit: 'helai', nama: 'daun salad', nota: 'racik' },
          { qty: 4, unit: 'sudu besar', nama: 'petis udang (heh ko)', semakHalal: true, nota: 'cair dengan sedikit air panas' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ikan', teks: 'Rebus ikan dalam air sampai masak. Angkat, simpan air. Ambil isi, buang tulang dan lenyekkan.', minit: 15 },
      { tajuk: 'Kisar', teks: 'Kisar semua bahan rempah sampai halus.' },
      { tajuk: 'Masak kuah', teks: 'Masukkan rempah kisar, isi ikan, air asam jawa, asam keping, bunga kantan dan daun kesum ke dalam air rebusan. Reneh perlahan sampai kuah pekat dan berwarna jingga gelap.', minit: 45, petua: 'Semakin lama direneh, semakin dalam rasa kuah.' },
      { tajuk: 'Perisa', teks: 'Masukkan gula dan garam. Kuah mesti masam dahulu, kemudian pedas dan sedikit manis.' },
      { tajuk: 'Hidang', teks: 'Celur laksa. Letak dalam mangkuk, tabur semua ulam, siram kuah panas dan titiskan petis udang di atas.' }
    ],
    versiAnak: 'Untuk anak, hidang laksa dengan kuah ikan rebus bersama sedikit asam keping (sebelum rempah dimasukkan) dan timun.',
    amaran: ['Kuah ikan — pastikan tiada tulang.', 'Petis udang mengandungi udang — elakkan jika alahan.']
  },
  {
    id: 'rendang-tok',
    nama: 'Rendang Tok',
    negeri: 'Perak',
    ringkasan: 'Rendang diraja Perak: daging dimasak berjam-jam dengan rempah ratus, santan dan kerisik sampai kering, gelap dan berminyak.',
    kategori: 'negeri',
    masa: 210,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 8,
    tag: ['daging', 'rendang', 'raya', 'kenduri'],
    bahan: [
      {
        tajuk: 'Bahan utama',
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'daging batang pinang', nota: 'potong ketulan sederhana' },
          { qty: 4, unit: 'cawan', nama: 'santan pekat', nota: 'dari 2 biji kelapa' },
          { qty: 1, unit: 'cawan', nama: 'kerisik' },
          { qty: 3, unit: 'sudu besar', nama: 'gula melaka', nota: 'atau gula merah' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 2, unit: 'helai', nama: 'daun kunyit', nota: 'simpul' },
          { qty: 4, unit: 'helai', nama: 'daun limau purut' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Rempah kisar',
        bahan: [
          { qty: 15, unit: 'ulas', nama: 'bawang merah' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'inci', nama: 'lengkuas' },
          { qty: 4, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 20, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' }
        ]
      },
      {
        tajuk: 'Rempah ratus (sangai & kisar)',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'biji ketumbar' },
          { qty: 1, unit: 'sudu besar', nama: 'jintan manis' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 3, unit: 'kuntum', nama: 'bunga lawang' },
          { qty: 5, unit: 'biji', nama: 'buah pelaga' },
          { qty: 5, unit: 'kuntum', nama: 'bunga cengkih' },
          { qty: 0.5, unit: 'biji', nama: 'buah pala', nota: 'parut' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sangai rempah ratus', teks: 'Sangai rempah ratus dalam kuali kering api kecil sampai wangi, kemudian kisar halus.', minit: 5 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis rempah kisar sampai garing dan pecah minyak. Masukkan rempah ratus, kacau lagi.', minit: 15, petua: 'Rempah mentah = rendang berbau langu. Tumis sampai minyak terpisah dan warna gelap.' },
      { tajuk: 'Masak daging', teks: 'Masukkan daging, gaul rata dengan rempah. Masukkan santan, asam keping, daun kunyit dan daun limau purut. Biar mendidih kemudian kecilkan api.', minit: 90 },
      { tajuk: 'Kerisik & gula', teks: 'Bila kuah mula pekat dan daging lembut, masukkan kerisik, gula melaka dan garam.' },
      { tajuk: 'Keringkan', teks: 'Teruskan memasak api kecil sambil kacau kerap sampai kuah hampir kering, berminyak dan warna coklat gelap.', minit: 60, petua: 'Bahagian ini perlukan sabar — kacau supaya tidak hangus di dasar kuali.' },
      { tajuk: 'Rehat', teks: 'Tutup api dan biarkan rendang sejuk. Rendang Tok lebih sedap esok hari.' }
    ],
    versiAnak: 'Ambil beberapa ketul daging bersama sedikit santan sebelum kerisik masuk — kurang pedas. Hiris kecil.',
    petua: ['Rendang tahan 4–5 hari dalam peti sejuk dan boleh dibekukan sebulan.']
  },
  {
    id: 'satay-ayam',
    nama: 'Satay Ayam & Kuah Kacang',
    negeri: 'Selangor',
    ringkasan: 'Satay ayam ala Kajang: diperap serai dan kunyit, dibakar atas bara, dicicah kuah kacang pekat dengan nasi impit dan timun.',
    kategori: 'negeri',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['ayam', 'bakar', 'budak suka', 'raya'],
    bahan: [
      {
        tajuk: 'Satay',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'isi peha ayam', nota: 'potong kiub kecil, kekalkan sedikit kulit' },
          { qty: 3, unit: 'batang', nama: 'serai' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk jintan manis' },
          { qty: 4, unit: 'sudu besar', nama: 'gula' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak', nota: 'campur santan untuk sapuan' },
          { qty: 40, unit: 'batang', nama: 'lidi satay', nota: 'rendam dalam air' }
        ]
      },
      {
        tajuk: 'Kuah kacang',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'kacang tanah', nota: 'goreng, kisar kasar' },
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 8, unit: 'ulas', nama: 'bawang merah' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'batang', nama: 'serai' },
          { qty: 0.5, unit: 'cawan', nama: 'air asam jawa' },
          { qty: 4, unit: 'sudu besar', nama: 'gula melaka' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { nama: 'nasi impit', nota: 'potong kiub' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'potong kiub' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kiub' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Kisar serai, bawang merah, bawang putih dan lengkuas. Gaul dengan ayam, kunyit, ketumbar, jintan manis, gula dan garam. Perap semalaman dalam peti sejuk.', minit: 240, petua: 'Sekurang-kurangnya 4 jam; semalaman paling sedap.' },
      { tajuk: 'Cucuk', teks: 'Cucuk 4–5 ketul ayam pada setiap lidi, rapat-rapat.' },
      { tajuk: 'Kuah kacang', teks: 'Kisar cili kering, bawang merah, bawang putih dan serai. Tumis dalam minyak sampai pecah minyak. Masukkan air, air asam, kacang tanah, gula melaka dan garam. Reneh sambil kacau sampai pekat.', minit: 25 },
      { tajuk: 'Bakar', teks: 'Bakar atas bara arang (atau pan pemanggang) sambil disapu minyak dengan batang serai yang diketuk. Pusing kerap sampai masak dan sedikit hangus di tepi.', minit: 10 },
      { tajuk: 'Hidang', teks: 'Hidang panas dengan kuah kacang, nasi impit, timun dan bawang.' }
    ],
    versiAnak: 'Satay memang kegemaran budak — ambil ayam dari lidi untuk anak 2 tahun. Kuah kacang boleh dicampur sedikit air supaya kurang pedas.',
    amaran: ['Mengandungi kacang tanah.', 'Tanggalkan ayam dari lidi untuk anak kecil — hujung lidi tajam.'],
    petua: ['Tiada bara? Bakar dalam ketuhar 230°C, 8 minit setiap sisi, kemudian bakar di bawah grill 2 minit.']
  },
  {
    id: 'masak-lemak-cili-api',
    nama: 'Ayam Masak Lemak Cili Api',
    negeri: 'Negeri Sembilan',
    ringkasan: 'Lauk kebanggaan Negeri Sembilan: ayam dan kentang dalam santan kuning pedas cili padi, wangi daun kunyit.',
    kategori: 'negeri',
    masa: 50,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 5,
    tag: ['ayam', 'santan', 'pedas'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (±1.2 kg)', nota: 'potong 12' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 20, unit: 'biji', nama: 'cili padi', nota: 'kurangkan ikut selera' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 2, unit: 'cawan', nama: 'santan pekat' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'hiris atau simpul' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk', teks: 'Tumbuk atau kisar cili padi, kunyit hidup, bawang merah dan bawang putih.', petua: 'Cara asal tumbuk dalam lesung — teksturnya lebih sedap daripada kisar.' },
      { tajuk: 'Rebus', teks: 'Masukkan bahan tumbuk, air, serai dan kentang dalam periuk. Biar mendidih.', minit: 5 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam dan asam keping. Masak sampai ayam hampir empuk dan kentang lembut.', minit: 20 },
      { tajuk: 'Santan', teks: 'Masukkan santan dan daun kunyit. Kacau perlahan dan jangan tutup periuk supaya santan tidak pecah.', minit: 10, petua: 'Kacau dari bawah ke atas sesekali — santan pecah jika dibiarkan mendidih kuat.' },
      { tajuk: 'Perisa', teks: 'Masukkan garam. Rasa — pedas, lemak dan sedikit masam. Hidang dengan nasi putih panas.' }
    ],
    versiAnak: 'Sebelum cili padi masuk, rebus beberapa ketul ayam dan kentang dengan kunyit, bawang dan santan dalam periuk kecil.',
    petua: ['Versi asal yang terkenal: daging salai masak lemak cili api — ganti ayam dengan 600 g daging salai.']
  },
  {
    id: 'ayam-pongteh',
    nama: 'Ayam Pongteh',
    negeri: 'Melaka',
    ringkasan: 'Masakan Nyonya Melaka: ayam dan kentang direneh dalam kuah taucu, gula melaka dan bawang yang manis-masin, tak pedas.',
    kategori: 'negeri',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['ayam', 'nyonya', 'tak pedas', 'budak suka'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ayam', nota: 'potong 12' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong 4' },
          { qty: 6, unit: 'biji', nama: 'cendawan shiitake kering', nota: 'rendam, belah 2' },
          { qty: 15, unit: 'ulas', nama: 'bawang merah', nota: 'tumbuk kasar' },
          { qty: 8, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk kasar' },
          { qty: 2, unit: 'sudu besar', nama: 'taucu', semakHalal: true, nota: 'lenyek' },
          { qty: 2, unit: 'sudu besar', nama: 'gula melaka', nota: 'cincang' },
          { qty: 2, unit: 'sudu besar', nama: 'kicap pekat', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap cair', semakHalal: true },
          { qty: 2.5, unit: 'cawan', nama: 'air', nota: 'termasuk air rendaman cendawan' },
          { qty: 4, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bawang merah dan bawang putih tumbuk sampai keemasan dan wangi.', minit: 5, petua: 'Bawang yang banyak inilah rahsia pongteh — jangan dikurangkan.' },
      { tajuk: 'Taucu', teks: 'Masukkan taucu, kacau sampai wangi. Masukkan gula melaka, biar cair dan sedikit berkaramel.', minit: 2 },
      { tajuk: 'Ayam', teks: 'Masukkan ayam dan gaul sampai bersalut rempah.', minit: 5 },
      { tajuk: 'Reneh', teks: 'Masukkan air, kicap pekat, kicap cair, kentang dan cendawan. Tutup dan reneh api perlahan sampai ayam empuk dan kentang lembut.', minit: 35 },
      { tajuk: 'Pekatkan', teks: 'Buka tutup dan masak sehingga kuah sedikit pekat. Rasa — manis, masin dan wangi taucu. Hidang dengan nasi putih dan sambal belacan untuk dewasa.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Lenyek kentang dengan kuah untuk si kecil.'
  },
  {
    id: 'laksa-johor',
    nama: 'Laksa Johor',
    negeri: 'Johor',
    ringkasan: 'Laksa unik Johor guna spageti, berkuah ikan pekat santan dan kerisik, dimakan dengan ulam segar, sambal belacan dan limau.',
    kategori: 'negeri',
    masa: 90,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 8,
    tag: ['laksa', 'ikan', 'raya', 'spageti'],
    bahan: [
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ikan kembung atau parang', nota: 'rebus, ambil isi' },
          { qty: 15, unit: 'ulas', nama: 'bawang merah' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih' },
          { qty: 2, unit: 'inci', nama: 'halia' },
          { qty: 2, unit: 'inci', nama: 'lengkuas' },
          { qty: 3, unit: 'batang', nama: 'serai' },
          { qty: 6, unit: 'sudu besar', nama: 'rempah kari ikan', nota: 'bancuh pes' },
          { qty: 4, unit: 'cawan', nama: 'santan', nota: 'dari 2 biji kelapa' },
          { qty: 3, unit: 'cawan', nama: 'air rebusan ikan' },
          { qty: 0.5, unit: 'cawan', nama: 'kerisik' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 2, unit: 'helai', nama: 'daun kesum' },
          { qty: 2, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'spageti', nota: 'rebus' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'racik' },
          { qty: 2, unit: 'cawan', nama: 'taugeh', nota: 'celur' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan', nota: 'hiris halus' },
          { qty: 1, unit: 'ikat', nama: 'daun kesum dan selom', nota: 'hiris' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 8, unit: 'biji', nama: 'limau kasturi' },
          { nama: 'sambal belacan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus ikan', teks: 'Rebus ikan sampai masak, ambil isi dan buang tulang. Kisar isi ikan dengan sedikit air rebusan.', minit: 15 },
      { tajuk: 'Tumis', teks: 'Kisar bawang merah, bawang putih, halia, lengkuas dan serai. Tumis dalam minyak sampai wangi, masukkan pes rempah kari ikan dan masak sampai pecah minyak.', minit: 12 },
      { tajuk: 'Kuah', teks: 'Masukkan isi ikan kisar, air rebusan dan asam keping. Biar mendidih, kemudian masukkan santan, kerisik dan daun kesum.', minit: 20 },
      { tajuk: 'Perisa', teks: 'Masukkan garam dan gula. Kuah mesti pekat dan berlemak. Reneh perlahan sambil kacau.', minit: 10 },
      { tajuk: 'Hidang', teks: 'Letak spageti dalam pinggan, tabur ulam dan bawang, siram kuah. Hidang dengan sambal belacan dan limau kasturi.' }
    ],
    versiAnak: 'Kuah laksa Johor tidak terlalu pedas — campur sedikit santan atau air untuk anak dan beri spageti dengan timun.',
    petua: ['Kisah popular: Sultan Abu Bakar membawa pulang spageti dari Itali, dan sejak itu laksa Johor guna spageti.']
  },
  {
    id: 'mee-rebus',
    nama: 'Mee Rebus Johor',
    negeri: 'Johor',
    ringkasan: 'Mee kuning dengan kuah pekat manis berempah dari ubi keledek, udang kering dan daging, dihias telur, tauhu goreng dan limau.',
    kategori: 'negeri',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['mi', 'kuah', 'sarapan'],
    bahan: [
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 300, unit: 'g', nama: 'daging atau tulang lembu', nota: 'rebus, ambil stok' },
          { qty: 2, unit: 'liter', nama: 'air' },
          { qty: 500, unit: 'g', nama: 'ubi keledek', nota: 'rebus dan lenyek' },
          { qty: 0.5, unit: 'cawan', nama: 'udang kering', nota: 'rendam, kisar' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 2, unit: 'batang', nama: 'serai' },
          { qty: 2, unit: 'sudu besar', nama: 'cili boh' },
          { qty: 3, unit: 'sudu besar', nama: 'rempah kari daging' },
          { qty: 2, unit: 'sudu besar', nama: 'taucu', semakHalal: true, nota: 'lenyek' },
          { qty: 3, unit: 'sudu besar', nama: 'gula' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'mee kuning', nota: 'celur', semakHalal: true },
          { qty: 6, unit: 'biji', nama: 'telur rebus', nota: 'belah 2' },
          { qty: 3, unit: 'keping', nama: 'tauhu keras', nota: 'goreng, potong dadu' },
          { qty: 2, unit: 'cawan', nama: 'taugeh', nota: 'celur' },
          { qty: 4, unit: 'batang', nama: 'daun sup dan daun bawang', nota: 'hiris' },
          { qty: 6, unit: 'biji', nama: 'cili hijau', nota: 'hiris' },
          { qty: 4, unit: 'sudu besar', nama: 'bawang goreng' },
          { qty: 8, unit: 'biji', nama: 'limau kasturi' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Stok daging', teks: 'Rebus daging dalam air sampai lembut. Angkat, hiris nipis. Simpan stok.', minit: 40 },
      { tajuk: 'Tumis rempah', teks: 'Kisar bawang merah, bawang putih, halia, lengkuas dan serai. Tumis bersama cili boh, rempah kari dan udang kering kisar sampai pecah minyak.', minit: 12 },
      { tajuk: 'Kuah', teks: 'Masukkan tumisan ke dalam stok. Masukkan ubi keledek lenyek dan taucu. Kacau sampai kuah pekat licin.', minit: 15, petua: 'Ubi keledek yang memberi kuah mee rebus rasa manis dan tekstur pekat.' },
      { tajuk: 'Perisa', teks: 'Masukkan gula, garam dan hirisan daging. Kuah sepatutnya manis-masin, pekat dan sedikit pedas.' },
      { tajuk: 'Hidang', teks: 'Letak mee dan taugeh dalam mangkuk, siram kuah panas. Hias dengan telur, tauhu, daun sup, cili hijau, bawang goreng dan limau kasturi.' }
    ],
    versiAnak: 'Kuah agak manis dan tidak terlalu pedas — kurangkan cili boh atau asingkan cili hijau. Potong mee pendek untuk si kecil.'
  },
  {
    id: 'gulai-tempoyak-patin',
    nama: 'Gulai Tempoyak Ikan Patin',
    negeri: 'Pahang',
    ringkasan: 'Ikan patin lembut berlemak dalam gulai kuning tempoyak durian yang masam-masam, pedas cili padi dan wangi daun kunyit.',
    kategori: 'negeri',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 5,
    tag: ['ikan', 'gulai', 'tempoyak'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'ikan patin', nota: 'potong 6–8, bersihkan dengan garam' },
          { qty: 3, unit: 'sudu besar', nama: 'tempoyak' },
          { qty: 20, unit: 'biji', nama: 'cili padi' },
          { qty: 1.5, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 5, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1.5, unit: 'cawan', nama: 'santan pekat' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 2, unit: 'keping', nama: 'asam keping' },
          { qty: 1, unit: 'helai', nama: 'daun kunyit', nota: 'hiris' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Bersihkan ikan', teks: 'Gosok ikan patin dengan garam dan sedikit tepung atau limau untuk hilangkan lendir dan bau. Bilas.', petua: 'Patin sungai (patin buah) paling sedap; patin ternak pun boleh.' },
      { tajuk: 'Kisar', teks: 'Kisar cili padi, kunyit hidup dan bawang merah dengan sedikit air.' },
      { tajuk: 'Kuah', teks: 'Masukkan bahan kisar, tempoyak, air, serai dan asam keping dalam periuk. Kacau sampai tempoyak larut. Biar mendidih.', minit: 8 },
      { tajuk: 'Ikan', teks: 'Masukkan ikan dengan perlahan. Masak tanpa dikacau kuat supaya ikan tidak hancur.', minit: 10 },
      { tajuk: 'Santan', teks: 'Masukkan santan, daun kunyit dan garam. Reneh perlahan sambil goncang periuk.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Rasa — masam tempoyak, pedas dan lemak. Hidang dengan nasi putih panas dan ulam.' }
    ],
    versiAnak: 'Ambil seketul ikan bersama kuah sebelum cili dimasukkan — rebus dengan kunyit, sedikit tempoyak dan santan. Buang tulang.',
    amaran: ['Ikan patin bertulang — buang tulang sebelum beri anak.', 'Tempoyak sesetengah orang tidak tahan — ibu berpantang elakkan dahulu.']
  },
  {
    id: 'nasi-dagang',
    nama: 'Nasi Dagang & Gulai Ikan Tongkol',
    negeri: 'Terengganu',
    ringkasan: 'Sarapan Pantai Timur: nasi beras campur pulut bersantan dan halba, dengan gulai ikan tongkol berempah dan acar timun.',
    kategori: 'negeri',
    masa: 150,
    tahap: 'Mencabar',
    pedas: 2,
    hidangan: 6,
    tag: ['nasi', 'sarapan', 'ikan', 'pantai timur'],
    bahan: [
      {
        tajuk: 'Nasi dagang',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras nasi dagang (beras wangi)', nota: 'rendam 4 jam' },
          { qty: 1, unit: 'cawan', nama: 'beras pulut', nota: 'rendam 4 jam' },
          { qty: 2, unit: 'cawan', nama: 'santan', nota: 'dari 1 biji kelapa' },
          { qty: 1, unit: 'sudu besar', nama: 'halba' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah', nota: 'hiris halus' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris halus' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Gulai ikan tongkol',
        bahan: [
          { qty: 800, unit: 'g', nama: 'ikan tongkol', nota: 'potong 6' },
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 1, unit: 'inci', nama: 'kunyit hidup' },
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam' },
          { qty: 3, unit: 'sudu besar', nama: 'rempah kari ikan' },
          { qty: 1, unit: 'sudu teh', nama: 'rempah empat beradik' },
          { qty: 2, unit: 'cawan', nama: 'santan' },
          { qty: 2, unit: 'cawan', nama: 'air' },
          { qty: 3, unit: 'keping', nama: 'asam keping' },
          { qty: 2, unit: 'sudu besar', nama: 'gula melaka' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'cawan', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Acar timun',
        bahan: [
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'hiris memanjang' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris memanjang' },
          { qty: 2, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 3, unit: 'sudu besar', nama: 'cuka' },
          { qty: 2, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus kali pertama', teks: 'Toskan beras dan pulut, gaul dengan halba. Kukus dalam pengukus beralas kain.', minit: 25 },
      { tajuk: 'Santan', teks: 'Panaskan santan dengan garam dan gula (jangan mendidih). Pindahkan nasi ke dalam besen, siram santan, gaul dan tabur bawang merah serta halia.', petua: 'Ini rahsia nasi dagang — nasi separuh masak menyerap santan.' },
      { tajuk: 'Kukus kali kedua', teks: 'Kukus semula sampai nasi masak, lembut dan sedikit melekat.', minit: 25 },
      { tajuk: 'Tumis gulai', teks: 'Kisar bawang merah, bawang putih, halia, lengkuas, kunyit dan cili kering. Tumis dengan rempah empat beradik, kemudian rempah kari ikan sampai pecah minyak.', minit: 12 },
      { tajuk: 'Masak gulai', teks: 'Masukkan air, asam keping dan ikan tongkol. Reneh sampai ikan masak, kemudian masukkan santan, gula melaka dan garam. Reneh perlahan sampai kuah pekat.', minit: 25 },
      { tajuk: 'Acar', teks: 'Gaul timun, lobak dan cili dengan cuka, gula dan garam. Biar 15 minit.' },
      { tajuk: 'Hidang', teks: 'Cedok nasi dagang, letak seketul ikan dan kuah gulai, dengan acar timun di tepi. Tambah telur rebus jika suka.' }
    ],
    versiAnak: 'Nasi dagang sendiri tidak pedas. Beri anak dengan isi ikan (buang tulang) dan sedikit kuah dicampur santan.',
    amaran: ['Ikan tongkol bertulang — periksa sebelum beri anak.']
  },
  {
    id: 'nasi-kerabu',
    nama: 'Nasi Kerabu',
    negeri: 'Kelantan',
    ringkasan: 'Nasi biru bunga telang dengan ulam hiris halus, kerisik ikan, solok lada dan budu. Segar, wangi dan penuh warna.',
    kategori: 'negeri',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['nasi', 'ulam', 'sarapan', 'pantai timur'],
    bahan: [
      {
        tajuk: 'Nasi biru',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 30, unit: 'kuntum', nama: 'bunga telang', nota: 'rendam dalam 1 cawan air panas' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kerisik ikan',
        bahan: [
          { qty: 2, unit: 'ekor', nama: 'ikan kembung', nota: 'bakar atau rebus, ambil isi' },
          { qty: 1, unit: 'cawan', nama: 'kelapa parut putih' },
          { qty: 3, unit: 'ulas', nama: 'bawang merah' },
          { qty: 1, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Ulam (hiris sangat halus)',
        bahan: [
          { qty: 1, unit: 'genggam', nama: 'daun kesum' },
          { qty: 1, unit: 'genggam', nama: 'daun kaduk atau daun kudu' },
          { qty: 2, unit: 'batang', nama: 'serai' },
          { qty: 1, unit: 'kuntum', nama: 'bunga kantan' },
          { qty: 1, unit: 'cawan', nama: 'taugeh', nota: 'buang ekor' },
          { qty: 5, unit: 'biji', nama: 'kacang botol', nota: 'pilihan' },
          { qty: 1, unit: 'batang', nama: 'timun' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 5, unit: 'sudu besar', nama: 'budu', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'limau nipis' },
          { qty: 3, unit: 'biji', nama: 'cili padi' },
          { qty: 5, unit: 'biji', nama: 'telur masin', nota: 'pilihan' },
          { nama: 'keropok keping', nota: 'goreng' },
          { nama: 'ayam percik atau ikan goreng', nota: 'lauk sampingan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Nasi biru', teks: 'Tapis air bunga telang. Masak beras dengan air bunga telang ditambah air biasa secukupnya, serai dan garam.', minit: 25, petua: 'Untuk nasi biru-putih cantik, masak separuh beras dengan air bunga telang dan separuh lagi biasa, kemudian gaul perlahan.' },
      { tajuk: 'Kerisik ikan', teks: 'Tumbuk bawang merah dan serai. Sangai kelapa parut bersama tumbukan dalam kuali kering api kecil sampai keemasan. Masukkan isi ikan yang dihancurkan, gula dan garam. Kacau sampai kering dan berderai.', minit: 15 },
      { tajuk: 'Hiris ulam', teks: 'Hiris semua daun dan serai sangat halus — makin halus makin wangi. Hiris timun kecil.' },
      { tajuk: 'Sos budu', teks: 'Campur budu dengan perahan limau nipis, cili padi hiris dan sedikit bawang merah.' },
      { tajuk: 'Hidang', teks: 'Cedok nasi biru, susun ulam, kerisik ikan dan telur masin di sekeliling. Siram sedikit budu dan gaul semua sebelum makan.' }
    ],
    versiAnak: 'Anak suka warna nasi biru! Beri nasi dengan kerisik ikan dan telur — tinggalkan budu dan cili.',
    amaran: ['Kerisik ikan — pastikan tiada tulang.']
  },
  {
    id: 'ayam-percik',
    nama: 'Ayam Percik',
    negeri: 'Kelantan',
    ringkasan: 'Ayam bakar disapu kuah percik santan pekat berempah berulang kali sampai berkaramel dan sedikit hangus. Wangi bara.',
    kategori: 'negeri',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 6,
    tag: ['ayam', 'bakar', 'santan', 'budak suka'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 1.5, unit: 'kg', nama: 'ayam', nota: 'potong 4 atau peha' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kuah percik',
        bahan: [
          { qty: 10, unit: 'ulas', nama: 'bawang merah' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'inci', nama: 'halia' },
          { qty: 1, unit: 'inci', nama: 'lengkuas' },
          { qty: 3, unit: 'batang', nama: 'serai' },
          { qty: 10, unit: 'tangkai', nama: 'cili kering', nota: 'rendam, buang biji' },
          { qty: 3, unit: 'cawan', nama: 'santan pekat' },
          { qty: 2, unit: 'sudu besar', nama: 'air asam jawa' },
          { qty: 2, unit: 'sudu besar', nama: 'gula melaka' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan kunyit dan garam.', minit: 20 },
      { tajuk: 'Rempah', teks: 'Kisar bawang merah, bawang putih, halia, lengkuas, serai dan cili kering. Tumis dalam minyak sampai wangi.', minit: 8 },
      { tajuk: 'Kuah percik', teks: 'Masukkan santan, air asam jawa, gula melaka, gula dan garam. Reneh sambil kacau sampai kuah pekat seperti kuah kacang.', minit: 25, petua: 'Kuah mesti pekat supaya melekat pada ayam ketika dibakar.' },
      { tajuk: 'Rebus ayam (pilihan)', teks: 'Masukkan ayam ke dalam separuh kuah dan reneh supaya ayam masak dan meresap rasa.', minit: 20 },
      { tajuk: 'Bakar', teks: 'Bakar ayam atas bara atau di bawah grill ketuhar. Sapu kuah percik berulang kali setiap kali dipusing sampai berlapis, berkilat dan sedikit hangus.', minit: 20 },
      { tajuk: 'Hidang', teks: 'Hidang dengan nasi kerabu, nasi putih atau ulam, siram baki kuah percik.' }
    ],
    versiAnak: 'Kurang pedas jika cili kering dibuang biji. Ambil isi ayam dari tulang untuk si kecil.'
  },
  {
    id: 'hinava',
    nama: 'Hinava',
    negeri: 'Sabah',
    ringkasan: 'Hidangan tradisional Kadazandusun: ikan tenggiri segar "dimasak" dengan air limau, halia, bawang dan cili. Segar dan masam.',
    kategori: 'negeri',
    masa: 40,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['ikan', 'kerabu', 'sabah', 'tanpa api'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'isi ikan tenggiri sangat segar', nota: 'buang kulit & tulang, hiris nipis' },
          { qty: 10, unit: 'biji', nama: 'limau nipis', nota: 'perah' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris halus seperti mancis' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'hiris nipis' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'hiris' },
          { qty: 3, unit: 'biji', nama: 'cili padi', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'biji bambangan', nota: 'parut, pilihan (perisa asli Sabah)' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'gula', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam limau', teks: 'Rendam hirisan ikan dalam air limau nipis. Gaul sesekali sampai ikan bertukar putih legap.', minit: 20, petua: 'Asid limau "memasak" ikan. Buang air limau pertama yang keruh jika mahu rasa lebih bersih.' },
      { tajuk: 'Perah', teks: 'Perah lebihan air limau dari ikan sedikit supaya tidak terlalu masam.' },
      { tajuk: 'Gaul', teks: 'Gaul ikan dengan halia, bawang merah, cili, parutan bambangan, garam dan gula.' },
      { tajuk: 'Sejukkan', teks: 'Simpan dalam peti sejuk 10 minit dan hidang sejuk sebagai pembuka selera dengan nasi.', minit: 10 }
    ],
    amaran: [
      'Ikan tidak dimasak dengan api — guna ikan yang SANGAT segar dari sumber dipercayai.',
      'Tidak sesuai untuk kanak-kanak, ibu mengandung, ibu berpantang atau sesiapa yang lemah imun.'
    ],
    petua: ['Mahu lebih selamat? Celur hirisan ikan dalam air mendidih 30 saat sebelum direndam limau.']
  },
  {
    id: 'laksa-sarawak',
    nama: 'Laksa Sarawak',
    negeri: 'Sarawak',
    ringkasan: 'Bihun dalam kuah rempah laksa Sarawak bersantan, dengan udang, ayam carik, telur dadar hiris, taugeh, sambal belacan dan limau.',
    kategori: 'negeri',
    masa: 75,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['laksa', 'mi', 'sarapan', 'borneo'],
    bahan: [
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1, unit: 'paket (±200 g)', nama: 'pes laksa Sarawak', semakHalal: true },
          { qty: 500, unit: 'g', nama: 'dada ayam bertulang' },
          { qty: 300, unit: 'g', nama: 'udang', nota: 'kulit & kepala disimpan untuk stok' },
          { qty: 2.5, unit: 'liter', nama: 'air' },
          { qty: 1.5, unit: 'cawan', nama: 'santan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'gula' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 500, unit: 'g', nama: 'bihun', nota: 'rendam dan celur' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'dadar nipis, hiris halus' },
          { qty: 2, unit: 'cawan', nama: 'taugeh', nota: 'celur' },
          { qty: 3, unit: 'tangkai', nama: 'daun ketumbar' },
          { qty: 8, unit: 'biji', nama: 'limau kasturi' },
          { nama: 'sambal belacan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Stok', teks: 'Rebus dada ayam dengan kulit dan kepala udang dalam air. Angkat ayam bila masak dan carik isinya. Tapis stok.', minit: 30, petua: 'Kepala udang memberi rasa laut yang dalam — jangan dibuang.' },
      { tajuk: 'Udang', teks: 'Celur udang dalam stok sampai merah. Angkat.', minit: 2 },
      { tajuk: 'Pes laksa', teks: 'Masukkan pes laksa Sarawak ke dalam stok. Reneh perlahan supaya rempah keluar.', minit: 20, petua: 'Kalau pes ada ampas, tapis kuah sekali lagi supaya licin.' },
      { tajuk: 'Santan', teks: 'Masukkan santan, garam dan gula. Biar hampir mendidih sambil kacau.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Letak bihun dan taugeh dalam mangkuk. Susun ayam carik, udang dan telur dadar hiris. Siram kuah panas, tabur ketumbar. Hidang dengan sambal belacan dan limau.' }
    ],
    versiAnak: 'Beri anak bihun dengan stok ayam-udang jernih (sebelum pes laksa), ayam carik dan telur.',
    amaran: ['Mengandungi udang.']
  },
  {
    id: 'ayam-pansuh',
    nama: 'Ayam Pansuh',
    negeri: 'Sarawak',
    ringkasan: 'Masakan Iban: ayam dimasak dalam buluh atas bara bersama serai, halia, lengkuas dan daun ubi — kuahnya jernih, manis asli dan wangi.',
    kategori: 'negeri',
    masa: 90,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['ayam', 'sup', 'borneo', 'berpantang'],
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam kampung (±1.2 kg)', nota: 'potong kecil' },
          { qty: 4, unit: 'batang', nama: 'serai', nota: 'ketuk, potong 2' },
          { qty: 2, unit: 'inci', nama: 'halia', nota: 'hiris' },
          { qty: 2, unit: 'inci', nama: 'lengkuas', nota: 'hiris' },
          { qty: 6, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'hiris' },
          { qty: 3, unit: 'biji', nama: 'cili merah', nota: 'hiris, pilihan' },
          { qty: 2, unit: 'genggam', nama: 'daun ubi kayu', nota: 'pucuk muda, ramas' },
          { qty: 4, unit: 'helai', nama: 'daun bungkal atau daun limau purut' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Peralatan',
        bahan: [{ qty: 2, unit: 'batang', nama: 'buluh muda (±60 cm)', nota: 'atau periuk tanah / periuk biasa' }]
      }
    ],
    langkah: [
      { tajuk: 'Gaul', teks: 'Gaul ayam dengan semua bahan kecuali daun ubi. Perap sebentar.', minit: 15 },
      { tajuk: 'Isi buluh', teks: 'Masukkan ayam dan daun ubi berselang-seli ke dalam buluh sampai 3/4 penuh. Masukkan air. Sumbat mulut buluh dengan daun ubi atau daun pisang.' },
      { tajuk: 'Bakar', teks: 'Sandarkan buluh senget atas bara. Pusing sesekali supaya buluh terbakar sekata dan tidak pecah.', minit: 60, petua: 'Buluh muda mengeluarkan wap dan bau manis yang memberi rasa asli pansuh.' },
      { tajuk: 'Cara tanpa buluh', teks: 'Masukkan semua dalam periuk, tutup rapat dan reneh api paling perlahan sampai ayam empuk dan berkuah sendiri.', minit: 45 },
      { tajuk: 'Hidang', teks: 'Tuang keluar dari buluh ke dalam mangkuk besar. Hidang panas dengan nasi.' }
    ],
    versiAnak: 'Tinggalkan cili — kuah jernih berhalia ini sesuai untuk anak dan juga ibu berpantang.'
  }
];
