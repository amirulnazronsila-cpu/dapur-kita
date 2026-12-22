import type { Resepi } from '../types';

// Masakan Arab & Timur Tengah — kebanyakannya memang halal dari asal.
// Rempah campuran (baharat, rempah mandy, rempah shawarma) dan pes tahini: semak logo halal pada paket.
const ARANG = 'Asap arang: buat di dapur yang tingkap terbuka atau di luar. Jangan sekali-kali bakar arang dalam bilik tertutup — asap arang mengandungi karbon monoksida.';

export const ARAB: Resepi[] = [
  {
    id: 'nasi-mandy-ayam',
    nama: 'Nasi Mandy Ayam',
    ringkasan: 'Nasi basmathi kuning harum dimasak dengan air rebusan ayam, ayam dipanggang sampai perang, dan diasap dengan arang — rasa kedai nasi Arab di rumah.',
    kategori: 'arab',
    negara: 'ye',
    masa: 120,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['nasi', 'ayam', 'nasi arab', 'kenduri', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Rempah mandy (gaul)',
        bahan: [
          { qty: 2, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam', nota: 'tumbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk buah pelaga' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk cengkih' }
        ]
      },
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ayam (1.5 kg)', nota: 'belah 4' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi atau mentega' },
          { qty: 1, unit: 'sudu besar', nama: 'garam' },
          { qty: 2, unit: 'biji', nama: 'limau kering (loomi)', nota: 'cucuk, pilihan' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'belah 4' },
          { qty: 8, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Nasi',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras basmathi', nota: 'basuh, rendam 30 minit' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga', nota: 'ketuk' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 3, unit: 'biji', nama: 'cengkih' },
          { qty: 4.5, unit: 'cawan', nama: 'air rebusan ayam' }
        ]
      },
      {
        tajuk: 'Asap & hiasan',
        bahan: [
          { qty: 1, unit: 'ketul', nama: 'arang', nota: 'sebesar ibu jari' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak sapi' },
          { qty: 2, unit: 'sudu besar', nama: 'kismis' },
          { qty: 2, unit: 'sudu besar', nama: 'badam hiris', nota: 'sangai' },
          { qty: 2, unit: 'sudu besar', nama: 'bawang goreng' }
        ]
      },
      {
        tajuk: 'Sos tomato (daqqus)',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'tomato', nota: 'parut' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'tumbuk' },
          { qty: 2, unit: 'biji', nama: 'cili hijau', nota: 'cincang, pilihan' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap ayam', teks: 'Gaul ½ rempah mandy dengan minyak sapi dan garam. Lumur rata pada ayam, termasuk bawah kulit. Biar 30 minit (atau semalaman dalam peti).', minit: 30 },
      { tajuk: 'Rebus ayam', teks: 'Masukkan ayam, bawang besar dan limau kering ke dalam periuk berisi 8 cawan air. Rebus api perlahan sampai ayam hampir masak. Angkat ayam, tapis dan simpan air rebusan.', minit: 30, petua: 'Air rebusan inilah yang buat nasi sedap — jangan buang.' },
      { tajuk: 'Tumis nasi', teks: 'Panaskan minyak sapi, tumis bawang hiris sampai layu keemasan. Masukkan rempah ratus (pelaga, kayu manis, cengkih) dan baki rempah mandy. Masukkan beras yang ditoskan, kacau 2 minit sampai beras bersalut minyak.', minit: 5 },
      { tajuk: 'Masak nasi', teks: 'Tuang 4.5 cawan air rebusan ayam panas, rasa garam (perlu sedikit masin). Bila mendidih, tutup rapat, kecilkan api paling perlahan.', minit: 20 },
      { tajuk: 'Panggang ayam', teks: 'Sementara itu, susun ayam atas dulang. Panggang dalam ketuhar 220°C (grill atas) sampai kulit perang garing.', minit: 20, petua: 'Tiada ketuhar? Goreng ayam dalam kuali sedikit minyak sampai perang, atau guna air fryer 200°C.' },
      { tajuk: 'Asap', teks: 'Bakar arang di atas dapur gas sampai merah. Letak mangkuk kecil (atau bawang yang dikorek) di tengah nasi, masukkan arang, titis 1 sudu teh minyak sapi atasnya. Bila keluar asap, terus tutup periuk rapat.', minit: 10, petua: 'Ayam boleh diletak atas nasi semasa diasap supaya ayam pun berbau asap.' },
      { tajuk: 'Hidang', teks: 'Buang arang. Sendukkan nasi ke dulang besar, susun ayam di atas, tabur kismis, badam dan bawang goreng. Gaul bahan sos tomato dan hidang di sisi bersama yogurt atau acar timun.' }
    ],
    versiAnak: 'Nasi dan ayam ini memang tak pedas. Buang tulang dan kulit untuk anak 2 tahun; jangan beri badam atau kismis kepada anak bawah 4 tahun (bahaya tercekik). Sos tomato tanpa cili hijau.',
    petua: [
      'Nasi Arab di kedai Malaysia biasanya ialah nasi mandy — ayam dimasak dalam lubang tanur (tandoor bawah tanah) dan diasap. Kaedah arang dalam periuk ini meniru bau tersebut.',
      'Limau kering (loomi) dijual di kedai bahan Arab atau dalam talian. Boleh tinggal jika tiada.'
    ],
    amaran: [ARANG],
    simpan: { peti: 3, beku: 8, panaskan: 'Percik sedikit air, tutup dan panaskan dalam microwave atau kukus.' }
  },
  {
    id: 'kabsah-daging',
    nama: 'Kabsah Daging',
    ringkasan: 'Nasi Arab Saudi satu periuk — daging lembu empuk dimasak dengan tomato, rempah baharat dan limau kering, kemudian nasi dimasak dalam kuah yang sama.',
    kategori: 'arab',
    negara: 'sa',
    masa: 150,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['nasi', 'daging', 'nasi arab', 'satu periuk', 'kenduri'],
    bahan: [
      {
        tajuk: 'Rempah baharat (gaul)',
        bahan: [
          { qty: 1, unit: 'sudu besar', nama: 'serbuk paprika' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk buah pelaga' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk pala' },
          { qty: 0.25, unit: 'sudu teh', nama: 'serbuk cengkih' }
        ]
      },
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging lembu bertulang', nota: 'ketul besar' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak atau minyak sapi' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'cili hijau', nota: 'belah, pilihan' },
          { qty: 3, unit: 'biji', nama: 'tomato', nota: 'potong dadu' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomato' },
          { qty: 2, unit: 'biji', nama: 'limau kering (loomi)', nota: 'cucuk' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga' },
          { qty: 2, unit: 'helai', nama: 'daun bay' },
          { qty: 1, unit: 'sudu besar', nama: 'garam' },
          { qty: 7, unit: 'cawan', nama: 'air panas' }
        ]
      },
      {
        tajuk: 'Nasi & hiasan',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'beras basmathi', nota: 'basuh, rendam 30 minit' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'parut' },
          { qty: 3, unit: 'sudu besar', nama: 'kismis' },
          { qty: 3, unit: 'sudu besar', nama: 'badam atau gajus', nota: 'goreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan daging', teks: 'Panaskan minyak dalam periuk besar. Perangkan daging di semua sisi, angkat.', minit: 8 },
      { tajuk: 'Tumis', teks: 'Dalam minyak sama, tumis bawang besar sampai keemasan, kemudian bawang putih dan cili hijau.', minit: 8 },
      { tajuk: 'Tomato & rempah', teks: 'Masukkan tomato, pes tomato dan semua rempah baharat. Masak sampai tomato hancur dan naik minyak.', minit: 5 },
      { tajuk: 'Rebus daging', teks: 'Masukkan semula daging, limau kering, kayu manis, pelaga, daun bay, garam dan air panas. Tutup dan reneh api perlahan sampai daging empuk.', minit: 90, petua: 'Guna periuk tekanan: 30 minit sahaja.' },
      { tajuk: 'Asingkan daging', teks: 'Angkat daging. Sukat kuah — perlu kira-kira 4.5 cawan untuk 3 cawan beras. Tambah air panas jika kurang.' },
      { tajuk: 'Masak nasi', teks: 'Masukkan beras dan lobak merah parut ke dalam kuah mendidih. Rasa garam. Bila air hampir kering, letak daging atas nasi, tutup rapat dan masak api paling perlahan.', minit: 25 },
      { tajuk: 'Hidang', teks: 'Sendukkan nasi ke dulang, susun daging di atas. Tabur kismis dan badam goreng. Hidang dengan salad timun-tomato dan yogurt.' }
    ],
    versiAnak: 'Tak pedas jika cili hijau ditinggalkan. Carik daging halus untuk anak 2 tahun. Asingkan kacang dan kismis untuk anak bawah 4 tahun.',
    petua: [
      'Kabsah (kabsa) ialah hidangan kebangsaan Arab Saudi. Bezanya dengan mandy: kabsah dimasak satu periuk dengan tomato, mandy diasap dan lebih kuning.',
      'Boleh guna kambing atau ayam — ayam hanya perlu 30 minit direbus.'
    ],
    simpan: { peti: 3, beku: 8, panaskan: 'Percik sedikit air, tutup dan panaskan dalam microwave atau kukus.' }
  },
  {
    id: 'shawarma-ayam',
    nama: 'Shawarma Ayam',
    ringkasan: 'Ayam diperap yogurt, lemon dan rempah, dipanggang sampai hangus sedikit di tepi, digulung dalam roti pita dengan sos bawang putih (toum) dan jeruk.',
    kategori: 'arab',
    negara: 'lb',
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['ayam', 'roti', 'bekal', 'budak suka', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Perapan ayam',
        bahan: [
          { qty: 700, unit: 'g', nama: 'peha ayam tanpa tulang' },
          { qty: 0.5, unit: 'cawan', nama: 'yogurt asli' },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kayu manis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' }
        ]
      },
      {
        tajuk: 'Sos bawang putih (toum ringkas)',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'mayonis', semakHalal: true },
          { qty: 0.25, unit: 'cawan', nama: 'yogurt asli' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut halus' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Gulung',
        bahan: [
          { qty: 4, unit: 'keping', nama: 'roti pita atau roti arab', semakHalal: true },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'hiris' },
          { qty: 1, unit: 'biji', nama: 'timun', nota: 'hiris' },
          { qty: 1, unit: 'cawan', nama: 'salad atau kobis', nota: 'hiris' },
          { qty: 0.5, unit: 'cawan', nama: 'jeruk timun', nota: 'pilihan' },
          { qty: 1, unit: 'cawan', nama: 'kentang goreng', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul semua bahan perapan dengan ayam. Tutup dan simpan dalam peti sekurang-kurangnya 1 jam, terbaik semalaman.', minit: 60, petua: 'Yogurt dan lemon melembutkan ayam — jangan lebih 24 jam, nanti ayam jadi lembik.' },
      { tajuk: 'Sos', teks: 'Gaul semua bahan sos bawang putih. Simpan dalam peti.' },
      { tajuk: 'Panggang', teks: 'Susun ayam atas dulang beralas kertas, panggang 220°C sampai masak dan tepinya perang hangus sedikit.', minit: 25, petua: 'Kuali leper (pan grill) juga boleh: 5–6 minit setiap sisi.' },
      { tajuk: 'Rehat & hiris', teks: 'Biar ayam rehat 5 minit, kemudian hiris nipis-nipis seperti shawarma kedai.', minit: 5 },
      { tajuk: 'Gulung', teks: 'Panaskan roti pita sekejap atas kuali. Sapu sos, letak ayam, sayur, jeruk dan kentang goreng. Gulung ketat, balut bahagian bawah dengan kertas.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Untuk anak 2 tahun, hiris ayam kecil dan hidang atas pinggan dengan roti dikoyak, sos yogurt tanpa bawang putih mentah.',
    petua: ['Lebihan ayam boleh jadi nasi shawarma: atas nasi basmathi dengan sos dan salad.'],
    simpan: { peti: 3, beku: 8, panaskan: 'Ayam sahaja: panaskan dalam kuali. Jangan bekukan roti yang sudah bergulung.' }
  },
  {
    id: 'hummus',
    nama: 'Hummus',
    ringkasan: 'Cecah kacang kuda yang sangat licin dan berkrim dengan tahini, lemon dan bawang putih. Dimakan dengan roti pita, falafel atau sayur mentah.',
    kategori: 'arab',
    negara: 'lb',
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 6,
    umur: 'Sesuai untuk anak 1 tahun+',
    tag: ['cecah', 'sayur', 'kacang', 'sampingan', 'tak pedas'],
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'tin', nama: 'kacang kuda (400 g)', nota: 'toskan, simpan airnya' },
          { qty: 0.5, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 0.33, unit: 'cawan', nama: 'tahini (pes bijan)' },
          { qty: 3, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 4, unit: 'sudu besar', nama: 'air ais' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu besar', nama: 'daun pasli', nota: 'cincang, pilihan' },
          { qty: 4, unit: 'keping', nama: 'roti pita', semakHalal: true },
          { qty: 2, unit: 'batang', nama: 'lobak merah & timun', nota: 'potong batang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus sekejap', teks: 'Rebus kacang kuda dengan soda bikarbonat dan air sampai sangat lembut dan kulitnya tertanggal.', minit: 15, petua: 'Inilah rahsia hummus licin seperti kedai. Gosok dalam air sejuk dan buang kulit yang terapung.' },
      { tajuk: 'Kisar tahini', teks: 'Kisar tahini, jus lemon, bawang putih dan garam dahulu sampai pekat dan putih.', minit: 1 },
      { tajuk: 'Kisar kacang', teks: 'Masukkan kacang kuda yang ditoskan dan jintan. Kisar lama sambil masukkan air ais sedikit demi sedikit sampai sangat licin.', minit: 4, petua: 'Terlalu pekat? Tambah air rebusan atau air ais 1 sudu sekali.' },
      { tajuk: 'Hidang', teks: 'Sapu hummus dalam pinggan, buat lekuk dengan belakang sudu. Siram minyak zaitun, tabur paprika dan pasli. Hidang dengan roti pita dan batang sayur.' }
    ],
    versiAnak: 'Sesuai untuk anak 1 tahun ke atas sebagai cecah sayur kukus atau disapu nipis atas roti. Kurangkan garam dan bawang putih.',
    amaran: ['Tahini diperbuat daripada bijan — salah satu makanan alahan utama. Jika anak belum pernah makan bijan, kenalkan dahulu ikut panduan Kenalkan Makanan Alahan.'],
    petua: ['Tiada tahini? Guna 2 sudu besar minyak bijan + 2 sudu besar bijan sangai yang dikisar halus. Rasa berbeza sedikit tetapi masih sedap.'],
    simpan: { peti: 5, beku: 12, panaskan: 'Hidang sejuk. Kacau semula selepas dicairkan.' }
  },
  {
    id: 'falafel',
    nama: 'Falafel',
    ringkasan: 'Bebola kacang kuda dengan herba hijau, rangup di luar dan lembut kehijauan di dalam. Dimakan dalam roti pita dengan sos tahini dan salad.',
    kategori: 'arab',
    negara: 'eg',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['kacang', 'goreng', 'snek', 'tanpa daging', 'tak pedas'],
    bahan: [
      {
        tajuk: 'Falafel',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'kacang kuda kering', nota: 'rendam semalaman — JANGAN guna tin' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kasar' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih' },
          { qty: 1, unit: 'cawan', nama: 'daun pasli', nota: 'dengan batang' },
          { qty: 0.5, unit: 'cawan', nama: 'daun ketumbar' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk penaik' },
          { qty: 2, unit: 'sudu besar', nama: 'tepung gandum', nota: 'jika adunan terlalu basah' },
          { qty: 1, unit: 'sudu besar', nama: 'bijan putih', nota: 'pilihan' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sos tahini',
        bahan: [
          { qty: 0.25, unit: 'cawan', nama: 'tahini (pes bijan)' },
          { qty: 2, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 4, unit: 'sudu besar', nama: 'air sejuk' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Toskan kacang', teks: 'Toskan kacang kuda yang sudah direndam semalaman (ia akan kembang dua kali ganda) dan lap sampai kering.', petua: 'Kacang tin terlalu lembik — falafel akan pecah dalam minyak. Mesti guna kacang kering yang direndam.' },
      { tajuk: 'Kisar kasar', teks: 'Kisar kacang, bawang, bawang putih, pasli, daun ketumbar dan semua rempah secara denyut (pulse). Berhenti bila adunan seperti pasir basah — bukan pes licin.', minit: 3 },
      { tajuk: 'Rehatkan', teks: 'Masukkan garam dan serbuk penaik, gaul. Tutup dan simpan dalam peti supaya adunan mudah dibentuk.', minit: 30 },
      { tajuk: 'Bentuk', teks: 'Kepal adunan sebesar bola ping pong, tekan sedikit. Jika tidak melekat, tambah tepung 1 sudu sekali. Tabur bijan jika suka.' },
      { tajuk: 'Goreng', teks: 'Goreng dalam minyak panas (175°C) sampai perang gelap dan rangup. Goreng sedikit-sedikit supaya minyak tidak sejuk.', minit: 4, petua: 'Air fryer: sembur minyak, 190°C selama 12 minit, terbalikkan separuh masa.' },
      { tajuk: 'Sos & hidang', teks: 'Kacau semua bahan sos tahini sampai licin seperti krim cair. Hidang falafel dalam roti pita dengan salad, tomato, jeruk dan sos tahini, atau dengan hummus.' }
    ],
    versiAnak: 'Untuk anak 2 tahun, buat bentuk leper seperti burger kecil dan potong kepada jejari — bebola bulat boleh menyebabkan tercekik.',
    amaran: ['Tahini dan bijan ialah makanan alahan utama — kenalkan dahulu jika anak belum pernah makan.'],
    simpan: { peti: 3, beku: 12, panaskan: 'Panaskan dalam air fryer atau ketuhar 180°C supaya kembali rangup. Adunan mentah juga boleh dibekukan.' }
  },
  {
    id: 'shorbat-adas',
    nama: 'Shorbat Adas (Sup Lentil Merah)',
    ringkasan: 'Sup lentil merah Arab yang licin, kuning keemasan dan berbau jintan — wajib di meja berbuka di Timur Tengah. Murah, cepat dan mengenyangkan.',
    kategori: 'arab',
    negara: 'lb',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    umur: 'Sesuai untuk bayi 7 bulan+ (tanpa garam)',
    tag: ['sup', 'kacang', 'berbuka', 'jimat', 'tak pedas', 'budak suka'],
    bahan: [
      {
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'lentil merah (dal merah)', nota: 'basuh sampai air jernih' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak zaitun atau minyak sapi' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'lobak merah', nota: 'dadu kecil' },
          { qty: 1, unit: 'biji', nama: 'kentang', nota: 'dadu kecil' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk jintan putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 6, unit: 'cawan', nama: 'stok ayam atau air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada hitam' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'potong baji' },
          { qty: 1, unit: 'cawan', nama: 'roti pita bakar atau crouton', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak, tumis bawang besar sampai lembut keemasan, kemudian bawang putih.', minit: 5 },
      { tajuk: 'Rempah & sayur', teks: 'Masukkan lobak merah, kentang, jintan dan kunyit. Kacau 1 minit sampai wangi.', minit: 2 },
      { tajuk: 'Reneh', teks: 'Masukkan lentil dan stok. Didihkan, buang buih, kemudian reneh separuh bertutup sampai lentil hancur dan sayur sangat lembut.', minit: 25 },
      { tajuk: 'Kisar', teks: 'Kisar dengan pengisar tangan sampai licin. Tambah air panas jika terlalu pekat. Masukkan garam dan lada.', petua: 'Untuk bayi, asingkan sebahagian SEBELUM masuk garam.' },
      { tajuk: 'Hidang', teks: 'Hidang panas dengan perahan lemon (wajib — rasa jadi hidup), roti pita bakar dan tabur paprika.' }
    ],
    versiAnak: 'Sangat sesuai untuk anak — tak pedas dan licin. Untuk bayi 7 bulan ke atas, asingkan sebelum garam dan stok kiub; guna air sahaja.',
    petua: ['Lentil merah (red lentil / masoor dal) ialah kacang dal merah jambu yang dijual di pasar raya — bukan kacang dal kuning (toor dal).'],
    simpan: { peti: 4, beku: 12, panaskan: 'Panaskan atas api perlahan, tambah sedikit air kerana sup akan memekat.' }
  }
];
