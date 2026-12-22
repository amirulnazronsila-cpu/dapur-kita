import type { Resepi } from '../types';

// Fasa 24B: India Utara (Punjab, Delhi, Kashmir) — berasingan daripada Mamak & India yang ikut gaya Malaysia.
const TENUSU = 'Susu / tenusu — alahan makanan.';
const KASURI = 'Kasuri methi (daun halba kering) ada di kedai rempah India. Ramas dahulu dengan tapak tangan supaya wangi. Tiada? Langkau sahaja.';
const PANEER_KEDAI = 'Paneer kedai: pilih yang ada logo halal, kerana sesetengah keju guna rennet haiwan. Paneer rumah guna limau sahaja.';

export const INDIA_UTARA: Resepi[] = [
  {
    id: 'butter-chicken',
    nama: 'Butter Chicken (Murgh Makhani)',
    ringkasan: 'Ayam perap yogurt yang dipanggang, kemudian direneh dalam kuah tomato, mentega dan krim yang licin — lemak, manis sedikit dan tidak pedas.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 70,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 5,
    tag: ['ayam', 'krim', 'kari', 'mesra-anak', 'naan'],
    simpan: { peti: 3, beku: 8, panaskan: 'Api kecil dengan sedikit susu; jangan mendidih kuat.', nota: 'Bekukan sebelum dimasukkan krim, jika boleh.' },
    bahan: [
      {
        tajuk: 'Perapan ayam',
        bahan: [
          { qty: 700, unit: 'g', nama: 'peha ayam tanpa tulang', nota: 'potong ketul' },
          { qty: 0.5, unit: 'cawan', nama: 'yogurt asli' },
          { qty: 1, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk paprika', nota: 'atau cili Kashmir — merah tetapi tidak pedas' },
          { qty: 1, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kuah makhani',
        bahan: [
          { qty: 60, unit: 'g', nama: 'mentega' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kasar' },
          { qty: 6, unit: 'biji', nama: 'tomato', nota: 'atau 1 tin (400 g) tomato hancur' },
          { qty: 12, unit: 'biji', nama: 'gajus', nota: 'rendam air panas' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 0.5, unit: 'cawan', nama: 'krim masakan' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'daun halba kering (kasuri methi)', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan semua bahan perapan. Perap sekurang-kurangnya 30 minit, atau semalaman dalam peti.', minit: 30 },
      { tajuk: 'Panggang ayam', teks: 'Panggang ayam di atas rak dalam oven 220°C atau air fryer 200°C sehingga masak dan hangus sedikit di tepinya. Boleh juga dalam kuali panas.', minit: 15 },
      { tajuk: 'Rebus asas kuah', teks: 'Cairkan separuh mentega, tumis bawang dan pelaga. Masukkan tomato, gajus, ketumbar, serbuk cili, garam dan air. Reneh sehingga tomato hancur.', minit: 15 },
      { tajuk: 'Kisar & tapis', teks: 'Buang pelaga. Sejukkan sedikit, kisar sehingga sangat licin dan tapis semula ke dalam periuk.', petua: 'Biar wap keluar ketika mengisar kuah panas — buka sedikit penutup dan tutup dengan kain.' },
      { tajuk: 'Satukan', teks: 'Masukkan ayam bersama jusnya. Reneh api kecil. Masukkan krim, gula, baki mentega dan kasuri methi. Kacau, rasa dan tutup api.', minit: 8 }
    ],
    versiAnak: 'Salah satu kari paling mesra budak. Tinggalkan serbuk cili, potong ayam kecil dan beri dengan nasi.',
    petua: ['Tomato masak ranum memberi kuah merah manis tanpa pewarna.', KASURI, 'Hidang dengan Naan Kuali atau Nasi Jeera.'],
    amaran: [TENUSU, 'Gajus — alahan kacang pokok. Boleh ditinggalkan; tambah 2 sudu besar krim.']
  },
  {
    id: 'chicken-tikka',
    nama: 'Chicken Tikka (Ayam Tikka Oven)',
    ringkasan: 'Ketulan ayam perap yogurt dan rempah dua lapis, dicucuk dengan bawang dan lada benggala lalu dipanggang sehingga hangus tepinya.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 90,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['ayam', 'panggang', 'oven', 'air fryer', 'tinggi protein'],
    simpan: { peti: 3, beku: 8, panaskan: 'Air fryer 180°C 5 minit.', nota: 'Bekukan ayam mentah bersama perapan; nyahbeku semalaman dalam peti.' },
    bahan: [
      {
        tajuk: 'Lapis pertama',
        bahan: [
          { qty: 700, unit: 'g', nama: 'peha ayam tanpa tulang', nota: 'potong 4 cm' },
          { qty: 1, unit: 'sudu besar', nama: 'jus limau nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Perapan yogurt',
        bahan: [
          { qty: 0.75, unit: 'cawan', nama: 'yogurt asli', nota: 'pekat; toskan jika berair' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Cucuk & hidang',
        bahan: [
          { qty: 1, unit: 'biji', nama: 'lada benggala', nota: 'potong petak' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong petak' },
          { qty: 1, unit: 'sudu besar', nama: 'mentega', nota: 'cair, untuk sapu' },
          { qty: 1, unit: 'biji', nama: 'lemon', nota: 'potong baji' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Lapis pertama', teks: 'Gaul ayam dengan limau dan garam. Biar 15 minit.', minit: 15 },
      { tajuk: 'Lapis kedua', teks: 'Campur semua perapan yogurt, gaul dengan ayam. Perap 45 minit, atau sehingga semalaman dalam peti.', minit: 45 },
      { tajuk: 'Cucuk', teks: 'Selang-seli ayam, bawang dan lada benggala pada lidi besi, atau lidi kayu yang direndam air 30 minit.' },
      { tajuk: 'Panggang', teks: 'Susun atas rak dalam oven 230°C (paras paling atas). Balikkan sekali dan sapu mentega. Panggang sehingga masak penuh dan hangus di tepi.', minit: 18, petua: 'Air fryer: 200°C, 12–14 minit.' },
      { tajuk: 'Rehat & hidang', teks: 'Rehat 3 minit. Perah lemon dan hidang dengan raita serta naan.', minit: 3 }
    ],
    versiAnak: 'Tarik ayam dari lidi sebelum diberi kepada anak dan potong kecil. Tinggalkan serbuk cili.',
    petua: ['Lebihan tikka? Masukkan ke dalam kuah Butter Chicken.', 'Yogurt melembutkan ayam — jangan perap lebih 24 jam.'],
    amaran: [TENUSU]
  },
  {
    id: 'rogan-josh',
    nama: 'Rogan Josh Kambing',
    ringkasan: 'Kari kambing Kashmir berwarna merah pekat, wangi adas dan halia kering, direneh dengan yogurt sehingga daging luruh dari tulang.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 130,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 6,
    tag: ['kambing', 'kari', 'kashmir', 'hujung minggu', 'aidiladha'],
    simpan: { peti: 3, beku: 12, panaskan: 'Api kecil dengan sedikit air.', nota: 'Lebih sedap keesokan hari.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'kg', nama: 'daging kambing bertulang', nota: 'potong ketul' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak sapi' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga' },
          { qty: 1, unit: 'batang', nama: 'kayu manis' },
          { qty: 4, unit: 'biji', nama: 'bunga cengkih' },
          { qty: 2, unit: 'biji', nama: 'bawang besar', nota: 'hiris nipis' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 4, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 1.5, unit: 'sudu besar', nama: 'serbuk paprika', nota: 'atau cili Kashmir' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili' },
          { qty: 1, unit: 'sudu besar', nama: 'serbuk ketumbar' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk jintan manis (adas)' },
          { qty: 1, unit: 'cawan', nama: 'yogurt asli', nota: 'pukul rata, suhu bilik' },
          { qty: 2, unit: 'cawan', nama: 'air panas' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan daging', teks: 'Panaskan minyak sapi. Perangkan kambing sedikit demi sedikit, kemudian ketepikan.', minit: 10 },
      { tajuk: 'Rempah & bawang', teks: 'Dalam periuk yang sama, tumis pelaga, kayu manis dan cengkih. Masukkan bawang dan masak sehingga perang keemasan.', minit: 12 },
      { tajuk: 'Pes', teks: 'Masukkan bawang putih, halia, paprika, serbuk cili, ketumbar dan jintan manis bersama sesudu air. Tumis sehingga naik minyak.', minit: 3 },
      { tajuk: 'Yogurt', teks: 'Kecilkan api. Masukkan yogurt sesudu demi sesudu sambil kacau berterusan.', minit: 5, petua: 'Kalau dimasukkan sekali gus pada api besar, yogurt akan pecah.' },
      { tajuk: 'Reneh', teks: 'Masukkan kambing, air panas dan garam. Tutup dan reneh api kecil sehingga empuk.', minit: 90, petua: 'Periuk tekanan: 30 minit.' },
      { tajuk: 'Habiskan', teks: 'Buka tutup dan pekatkan kuah. Masukkan garam masala, tabur daun ketumbar.', minit: 10 }
    ],
    versiAnak: 'Masak tanpa serbuk cili (paprika sahaja) jika anak makan bersama, atau campur sesudu yogurt dalam bahagian mereka. Buang tulang.',
    petua: ['Boleh guna daging lembu batang pinang atau tetel — masa sama.', 'Bau kambing: lumur dengan yogurt dan halia 30 minit, kemudian lap kering.'],
    amaran: [TENUSU]
  },
  {
    id: 'dal-makhani',
    nama: 'Dal Makhani',
    ringkasan: 'Kacang dal hitam dan kacang merah yang direneh lama dengan tomato, mentega dan krim sehingga pekat dan berkrim — lauk tanpa daging paling mewah.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 120,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 6,
    tag: ['kacang', 'tanpa daging', 'krim', 'jimat', 'naan'],
    simpan: { peti: 4, beku: 12, panaskan: 'Api kecil dengan sedikit air — ia memekat bila sejuk.' },
    bahan: [
      {
        tajuk: 'Kacang',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'kacang dal hitam (urad)', nota: 'biji penuh, rendam semalaman' },
          { qty: 1, unit: 'tin', nama: 'kacang merah', nota: '400 g, dibilas' },
          { qty: 5, unit: 'cawan', nama: 'air' }
        ]
      },
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 50, unit: 'g', nama: 'mentega' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'tin', nama: 'tomato hancur', nota: '400 g, atau 4 biji tomato dikisar' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan' },
          { qty: 1, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 1.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.33, unit: 'cawan', nama: 'krim masakan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus dal', teks: 'Toskan dal yang direndam. Rebus dengan air baharu sehingga mudah dilenyek.', minit: 60, petua: 'Periuk tekanan: 25 minit.' },
      { tajuk: 'Tumis', teks: 'Cairkan mentega, tumis bawang sehingga perang. Masukkan bawang putih, halia, jintan, paprika dan serbuk cili.', minit: 8 },
      { tajuk: 'Tomato', teks: 'Masukkan tomato dan garam. Masak sehingga pekat dan naik minyak.', minit: 10 },
      { tajuk: 'Reneh bersama', teks: 'Masukkan dal bersama airnya dan kacang merah. Lenyek sedikit di tepi periuk. Reneh api kecil, kacau selalu supaya tidak melekat.', minit: 35 },
      { tajuk: 'Krim', teks: 'Masukkan krim dan garam masala, reneh sekejap. Hidang dengan naan atau nasi jeera.', minit: 3 }
    ],
    versiAnak: 'Kaya zat besi, serat dan protein — bagus juga untuk ibu menyusu. Tinggalkan serbuk cili dan lenyekkan lebih halus untuk si 2 tahun.',
    petua: [
      'Guna kacang merah kering? Rendam semalaman, buang air rendaman dan didihkan kuat 10 minit penuh sebelum direneh sehingga lembut. Kacang merah separuh masak boleh menyebabkan sakit perut teruk — jangan masak terus dalam slow cooker.',
      'Tiada urad? Guna lentil perang (tidak perlu rendam, rebus 30 minit).'
    ],
    amaran: [TENUSU]
  },
  {
    id: 'chana-masala',
    nama: 'Chana Masala (Kari Kacang Kuda)',
    ringkasan: 'Kacang kuda dalam kuah tomato berempah yang masam sedikit — murah, cepat dan mengenyangkan tanpa daging.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 35,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['kacang', 'tanpa daging', 'cepat', 'jimat', 'satu periuk'],
    simpan: { peti: 4, beku: 12, panaskan: 'Api kecil dengan sedikit air.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'tin', nama: 'kacang kuda', nota: '400 g setiap satu, dibilas' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'biji jintan putih' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'parut' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'biji', nama: 'cili hijau', nota: 'belah, pilihan' },
          { qty: 3, unit: 'biji', nama: 'tomato', nota: 'dikisar' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk paprika' },
          { qty: 1, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'jus lemon' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak, masukkan biji jintan sehingga meletup. Masukkan bawang dan masak sehingga perang. Masukkan bawang putih, halia dan cili hijau.', minit: 9 },
      { tajuk: 'Masala', teks: 'Masukkan tomato, ketumbar, kunyit, paprika dan garam. Masak sehingga pekat dan minyak terpisah.', minit: 8 },
      { tajuk: 'Reneh', teks: 'Masukkan kacang kuda dan air. Lenyek segenggam kacang supaya kuah pekat sendiri. Reneh.', minit: 12 },
      { tajuk: 'Habiskan', teks: 'Masukkan garam masala dan jus lemon. Tabur daun ketumbar.' }
    ],
    versiAnak: 'Lenyekkan kacang kuda untuk si 2 tahun — biji bulat yang utuh boleh tercekik. Tinggalkan cili hijau.',
    petua: ['Kacang kering: 1½ cawan, rendam semalaman, rebus 1 jam (periuk tekanan 25 minit).', 'Sedap dengan aloo paratha, capati atau nasi.']
  },
  {
    id: 'palak-paneer',
    nama: 'Palak Paneer (Bayam & Paneer)',
    ringkasan: 'Kiub paneer lembut dalam kuah bayam hijau pekat berbawang putih — cara paling senang buat anak makan bayam.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'bayam', 'tanpa daging', 'mesra-anak', 'zat besi'],
    simpan: { peti: 2, beku: 4, panaskan: 'Api kecil sehingga panas sahaja supaya kekal hijau.' },
    bahan: [
      {
        bahan: [
          { qty: 500, unit: 'g', nama: 'bayam', nota: 'daun & batang muda' },
          { qty: 250, unit: 'g', nama: 'paneer', nota: 'potong kiub 2 cm', resepi: 'paneer-rumah', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi' },
          { qty: 1, unit: 'sudu teh', nama: 'biji jintan putih' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'cincang halus' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'parut' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' },
          { qty: 3, unit: 'sudu besar', nama: 'krim masakan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur bayam', teks: 'Celur bayam dalam air mendidih 1 minit, terus rendam dalam air berais dan perah. Kisar sehingga licin.', minit: 3, petua: 'Air berais mengekalkan warna hijau terang.' },
      { tajuk: 'Paneer', teks: 'Panaskan sesudu minyak sapi, perangkan paneer sekejap di setiap sisi. Rendam dalam air suam supaya kekal lembut.', minit: 4 },
      { tajuk: 'Tumis', teks: 'Tumis biji jintan, bawang besar, bawang putih dan halia sehingga keemasan. Masukkan tomato, ketumbar dan garam, masak sehingga hancur.', minit: 10 },
      { tajuk: 'Satukan', teks: 'Masukkan bayam kisar dan sedikit air. Reneh 5 minit, masukkan paneer, garam masala dan krim. Kacau perlahan.', minit: 6 }
    ],
    versiAnak: 'Tiada cili langsung. Potong paneer kecil. Sedap digaul dengan nasi untuk si 2 tahun.',
    petua: [PANEER_KEDAI, 'Tiada paneer? Guna tauhu keras yang digoreng sedikit.'],
    amaran: [TENUSU]
  },
  {
    id: 'paneer-rumah',
    nama: 'Paneer Buatan Rumah',
    ringkasan: 'Keju segar India daripada dua bahan sahaja — susu dan limau. Tidak cair bila dimasak, dan pasti halal kerana tiada rennet.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 60,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['paneer', 'keju', 'asas', 'dua bahan', 'masak dengan anak'],
    simpan: { peti: 3, beku: 8, nota: 'Rendam dalam air bersih dan tukar air setiap hari. Jika dibekukan, potong kiub dahulu.' },
    bahan: [
      {
        bahan: [
          { qty: 2, unit: 'liter', nama: 'susu segar penuh krim', nota: 'dipasteur; bukan UHT atau rendah lemak' },
          { qty: 4, unit: 'sudu besar', nama: 'jus lemon', nota: 'atau cuka putih' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam', nota: 'pilihan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Didihkan susu', teks: 'Panaskan susu dalam periuk tebal sambil dikacau sehingga baru mendidih. Tutup api.', minit: 15 },
      { tajuk: 'Pisahkan', teks: 'Masukkan jus lemon sesudu demi sesudu sambil kacau perlahan. Susu akan berpecah menjadi dadih putih dan air whey kekuningan.', minit: 3, petua: 'Masih putih susu? Tambah sesudu lagi jus lemon.' },
      { tajuk: 'Tapis', teks: 'Tuang ke dalam penapis beralas kain nipis bersih. Bilas dengan air sejuk supaya tidak masam, kemudian perah.' },
      { tajuk: 'Tekan', teks: 'Bungkus menjadi petak, tindih dengan periuk berisi air. Biar sehingga padat.', minit: 35 },
      { tajuk: 'Potong', teks: 'Buka kain dan potong kiub. Menghasilkan kira-kira 250–300 g.' }
    ],
    versiAnak: 'Paneer lembut tanpa garam sesuai sebagai makanan jari untuk si 2 tahun. Anak 5 tahun suka melihat susu "berpecah".',
    petua: ['Jangan buang air whey — guna untuk doh naan, paratha atau sup.', 'Mahu paneer hancur (bhurji)? Langkau langkah menekan.'],
    amaran: [TENUSU]
  },
  {
    id: 'aloo-gobi',
    nama: 'Aloo Gobi (Kentang & Kobis Bunga)',
    ringkasan: 'Kentang dan kobis bunga ditumis kering dengan kunyit, jintan dan halia sehingga lembut dan perang di tepi.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 35,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['sayur', 'kentang', 'tanpa daging', 'jimat', 'mesra-anak'],
    simpan: { peti: 3, beku: 0, panaskan: 'Kuali tanpa tutup supaya tidak lembik.' },
    bahan: [
      {
        bahan: [
          { qty: 1, unit: 'biji', nama: 'kobis bunga', nota: 'kecil (500 g), leraikan kuntum' },
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'potong dadu 2 cm' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'sudu teh', nama: 'biji jintan putih' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 3, unit: 'cm', nama: 'halia', nota: 'hiris halus' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 2, unit: 'sudu teh', nama: 'serbuk ketumbar' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perangkan', teks: 'Panaskan 2 sudu besar minyak, goreng kentang dan kobis bunga sehingga perang di tepi. Ketepikan.', minit: 8 },
      { tajuk: 'Tumis', teks: 'Dengan baki minyak, tumis biji jintan, bawang besar, halia dan bawang putih sehingga layu.', minit: 5 },
      { tajuk: 'Rempah', teks: 'Masukkan tomato, kunyit, ketumbar dan garam. Masak sehingga tomato hancur.', minit: 5 },
      { tajuk: 'Kukus dalam kuali', teks: 'Masukkan semula kentang dan kobis bunga dengan 3 sudu besar air. Tutup, api kecil, sehingga lembut.', minit: 12, petua: 'Sedikit air sahaja — lauk ini patut kering.' },
      { tajuk: 'Habiskan', teks: 'Buka tutup, masukkan garam masala dan keringkan sekejap. Tabur daun ketumbar.' }
    ],
    versiAnak: 'Tidak pedas. Masak lebih lembut dan tekan dengan garpu untuk si 2 tahun.',
    petua: ['Bakar kobis bunga dan kentang dalam oven 220°C 25 minit untuk versi kurang minyak.']
  },
  {
    id: 'naan-kuali',
    nama: 'Naan Kuali (Tanpa Tandoor)',
    ringkasan: 'Naan gebu yang menggelembung dalam kuali besi atau kuali biasa, disapu mentega bawang putih — tidak perlu oven atau tandoor.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 100,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['roti', 'naan', 'bawang putih', 'tanpa oven', 'masak dengan anak'],
    simpan: { peti: 2, beku: 8, panaskan: 'Percik sedikit air, panaskan dalam kuali 1 minit setiap sisi.', nota: 'Bekukan yang sudah masak, berlapis kertas.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 350, unit: 'g', nama: 'tepung gandum', nota: 'serba guna atau tepung roti berprotein tinggi' },
          { qty: 1, unit: 'sudu teh', nama: 'yis segera' },
          { qty: 1, unit: 'sudu besar', nama: 'gula pasir' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.5, unit: 'cawan', nama: 'yogurt asli', nota: 'suhu bilik' },
          { qty: 130, unit: 'ml', nama: 'air suam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Sapuan',
        bahan: [
          { qty: 40, unit: 'g', nama: 'mentega', nota: 'cair' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang halus' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Uli', teks: 'Campur semua bahan doh dan uli sehingga licin dan lembut. Doh patut melekit sedikit.', minit: 8 },
      { tajuk: 'Kembangkan', teks: 'Tutup dan biar di tempat hangat sehingga naik dua kali ganda.', minit: 60 },
      { tajuk: 'Canai', teks: 'Bahagi 6. Canai setiap satu menjadi bujur setebal 5 mm.' },
      { tajuk: 'Masak', teks: 'Panaskan kuali berat sehingga sangat panas. Sapu sedikit air pada satu sisi naan dan lekatkan sisi basah ke kuali. Tutup 1 minit sehingga menggelembung, balikkan dan masak sehingga berbintik perang.', minit: 15, petua: 'Untuk tepi hangus seperti tandoor, layur sisi atasnya sekejap atas api dapur dengan penyepit.' },
      { tajuk: 'Sapu', teks: 'Campur mentega, bawang putih dan ketumbar. Sapu semasa naan panas dan simpan dalam kain bersih supaya lembut.' }
    ],
    versiAnak: 'Beri anak 5 tahun seketul doh untuk dicanai sendiri. Sapu mentega sahaja jika tidak suka bawang putih.',
    petua: ['Naan keju: isi 2 sudu besar mozzarella halal sebelum dicanai.', 'Tiada yis? Guna 1½ sudu teh serbuk penaik dan rehat 30 minit — kurang gebu tetapi cepat.'],
    amaran: ['Gandum & susu — alahan makanan.']
  },
  {
    id: 'aloo-paratha',
    nama: 'Aloo Paratha (Roti Inti Kentang)',
    ringkasan: 'Roti pipih atta berinti kentang lenyek berempah, digarang dengan minyak sapi sehingga rangup — sarapan Punjab yang mengenyangkan.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 6,
    tag: ['roti', 'kentang', 'sarapan', 'bekal', 'tanpa daging'],
    simpan: { peti: 2, beku: 8, panaskan: 'Terus dari beku ke kuali kering, api sederhana.', nota: 'Bekukan yang separuh masak, berlapis kertas.' },
    bahan: [
      {
        tajuk: 'Doh',
        bahan: [
          { qty: 300, unit: 'g', nama: 'tepung atta' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 190, unit: 'ml', nama: 'air suam' }
        ]
      },
      {
        tajuk: 'Inti',
        bahan: [
          { qty: 3, unit: 'biji', nama: 'kentang', nota: 'rebus & lenyek halus' },
          { qty: 2, unit: 'sudu besar', nama: 'daun ketumbar', nota: 'cincang' },
          { qty: 1, unit: 'sudu teh', nama: 'jintan putih serbuk' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam masala' },
          { qty: 0.75, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'jus lemon' },
          { qty: 1, unit: 'biji', nama: 'cili hijau', nota: 'cincang halus, pilihan' }
        ]
      },
      {
        tajuk: 'Masak',
        bahan: [{ qty: 3, unit: 'sudu besar', nama: 'minyak sapi' }]
      }
    ],
    langkah: [
      { tajuk: 'Doh', teks: 'Uli tepung atta, garam, minyak dan air sehingga lembut. Tutup dan rehat.', minit: 20 },
      { tajuk: 'Inti', teks: 'Lenyekkan kentang tanpa ketul. Gaul dengan semua bahan inti dan sejukkan.', petua: 'Ketul kentang akan mengoyakkan doh ketika dicanai.' },
      { tajuk: 'Isi', teks: 'Bahagi doh dan inti kepada 6. Canai doh sebesar tapak tangan, letak inti, kumpulkan tepinya dan cubit rapat.' },
      { tajuk: 'Canai', teks: 'Tabur tepung, tekan perlahan dan canai menjadi bulatan 18 cm. Jangan tekan kuat.' },
      { tajuk: 'Garang', teks: 'Masak dalam kuali panas 1 minit setiap sisi, kemudian sapu minyak sapi dan garang sehingga berbintik perang.', minit: 20 }
    ],
    versiAnak: 'Potong jalur, sejukkan dan beri dengan yogurt. Sesuai untuk bekal tadika.',
    petua: ['Hidang dengan yogurt, acar atau sebiji telur goreng.', 'Sukar mengisi? Letak inti antara dua keping doh nipis dan tutup tepinya.'],
    amaran: ['Gandum — alahan makanan.']
  },
  {
    id: 'nasi-jeera-raita',
    nama: 'Nasi Jeera & Raita Timun',
    ringkasan: 'Nasi basmati berderai dengan biji jintan yang meletup dalam minyak sapi, dihidang bersama yogurt timun pudina yang sejuk.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 40,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['nasi', 'basmati', 'yogurt', 'timun', 'pendamping kari'],
    simpan: { peti: 1, beku: 4, panaskan: 'Percik air dan kukus sehingga panas berasap.', nota: 'Masukkan nasi ke dalam peti dalam masa 1 jam. Raita dimakan pada hari yang sama.' },
    bahan: [
      {
        tajuk: 'Nasi jeera',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras basmati' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi' },
          { qty: 2, unit: 'sudu teh', nama: 'biji jintan putih' },
          { qty: 1, unit: 'helai', nama: 'daun bay' },
          { qty: 3, unit: 'biji', nama: 'buah pelaga' },
          { qty: 3, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Raita',
        bahan: [
          { qty: 1.5, unit: 'cawan', nama: 'yogurt asli', nota: 'sejuk' },
          { qty: 0.5, unit: 'batang', nama: 'timun', nota: 'parut & perah' },
          { qty: 2, unit: 'sudu besar', nama: 'daun pudina', nota: 'cincang' },
          { qty: 0.5, unit: 'sudu teh', nama: 'jintan putih serbuk', nota: 'sangai' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam beras', teks: 'Basuh beras sehingga air jernih, rendam dan toskan.', minit: 20 },
      { tajuk: 'Letupkan jintan', teks: 'Panaskan minyak sapi, masukkan biji jintan, pelaga dan daun bay. Bila jintan meletup dan wangi, masukkan beras dan kacau perlahan.', minit: 3 },
      { tajuk: 'Tanak', teks: 'Masukkan air dan garam. Didihkan, tutup rapat dan masak api paling kecil. Tutup api dan biar 5 minit tanpa dibuka.', minit: 12, petua: 'Boleh pindahkan ke periuk nasi selepas ditumis.' },
      { tajuk: 'Raita', teks: 'Gaul yogurt, timun yang diperah, pudina, jintan dan garam. Sejukkan.' },
      { tajuk: 'Leraikan', teks: 'Leraikan nasi dengan garpu. Buang daun bay dan pelaga, hidang dengan raita dan kari.' }
    ],
    versiAnak: 'Raita menyejukkan lauk pedas untuk anak-anak. Nasi basmati berderai — gaul dengan raita atau kuah untuk si 2 tahun.',
    petua: ['Raita juga sedap dengan Nasi Briyani Ayam dan Chicken Tikka.'],
    amaran: [TENUSU]
  },
  {
    id: 'gulab-jamun',
    nama: 'Gulab Jamun',
    ringkasan: 'Bebola susu lembut yang digoreng perlahan sehingga perang tua, kemudian direndam dalam sirap pelaga suam.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 16,
    tag: ['manisan', 'susu', 'raya', 'goreng', 'minum petang'],
    simpan: { peti: 5, beku: 0, panaskan: 'Microwave 15 saat atau panaskan perlahan bersama sirap.', nota: 'Simpan terendam dalam sirap.' },
    bahan: [
      {
        tajuk: 'Bebola (16 biji)',
        bahan: [
          { qty: 1, unit: 'cawan', nama: 'susu tepung penuh krim' },
          { qty: 0.25, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 0.25, unit: 'sudu teh', nama: 'soda bikarbonat' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak sapi', nota: 'cair' },
          { qty: 5, unit: 'sudu besar', nama: 'susu segar', nota: 'masukkan sedikit demi sedikit' },
          { qty: 2, unit: 'cawan', nama: 'minyak masak', nota: 'untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Sirap',
        bahan: [
          { qty: 1.25, unit: 'cawan', nama: 'gula pasir' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'jus lemon', nota: 'supaya sirap tidak menghablur' },
          { qty: 1, unit: 'sudu teh', nama: 'air mawar', nota: 'pilihan; berlogo halal, tanpa alkohol' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Sirap', teks: 'Didihkan gula, air dan pelaga sehingga melekit sedikit. Masukkan jus lemon dan air mawar. Biar suam.', minit: 8 },
      { tajuk: 'Doh', teks: 'Gaul susu tepung, tepung gandum dan soda bikarbonat. Masukkan minyak sapi, kemudian susu sedikit demi sedikit sehingga jadi doh lembut melekit. Rehat 5 minit. Jangan diuli.', minit: 5 },
      { tajuk: 'Bentuk', teks: 'Sapu tangan dengan minyak sapi dan bulatkan 16 biji yang licin tanpa rekahan.', petua: 'Rekahan kecil akan pecah dalam minyak. Jika kering, tambah sesudu teh susu.' },
      { tajuk: 'Goreng perlahan', teks: 'Goreng dalam minyak api kecil (±140°C) sambil dikacau berpusing sehingga perang tua sekata.', minit: 10, petua: 'Minyak terlalu panas: luar hangus, dalam mentah.' },
      { tajuk: 'Rendam', teks: 'Terus masukkan ke dalam sirap suam. Rendam sehingga membesar dan lembut.', minit: 30 }
    ],
    versiAnak: 'Sangat manis — separuh biji cukup untuk anak. Potong kecil; jangan beri bebola bulat kepada si 2 tahun kerana risiko tercekik.',
    petua: ['Tabur badam kisar atau kelapa sebelum dihidang.', 'Sejukkan jus sirap yang lebih dan guna untuk teh.'],
    amaran: ['Susu & gandum — alahan makanan.']
  },
  {
    id: 'kheer',
    nama: 'Kheer (Bubur Beras Susu)',
    ringkasan: 'Beras basmati yang direneh lama dalam susu dengan pelaga dan kismis sehingga berkrim — sedap panas atau sejuk.',
    kategori: 'india-utara',
    negara: 'in',
    masa: 55,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 5,
    tag: ['manisan', 'susu', 'beras', 'mesra-anak', 'bubur'],
    simpan: { peti: 3, beku: 0, panaskan: 'Api kecil dengan sedikit susu — ia memekat bila sejuk.', nota: 'Masukkan ke dalam peti dalam masa 1 jam.' },
    bahan: [
      {
        bahan: [
          { qty: 0.33, unit: 'cawan', nama: 'beras basmati', nota: 'rendam 20 minit' },
          { qty: 1, unit: 'liter', nama: 'susu segar' },
          { qty: 0.33, unit: 'cawan', nama: 'gula pasir' },
          { qty: 4, unit: 'biji', nama: 'buah pelaga', nota: 'ambil bijinya & tumbuk' },
          { qty: 2, unit: 'sudu besar', nama: 'kismis' },
          { qty: 2, unit: 'sudu besar', nama: 'badam', nota: 'hiris nipis atau kisar' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak sapi' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis beras', teks: 'Panaskan minyak sapi dalam periuk tebal, kacau beras yang ditoskan sehingga wangi.', minit: 2 },
      { tajuk: 'Reneh', teks: 'Masukkan susu, didihkan, kemudian kecilkan api. Reneh dan kacau setiap beberapa minit sehingga beras hancur dan susu pekat.', minit: 40, petua: 'Kikis susu di tepi periuk dan masukkan semula — di situ rasanya.' },
      { tajuk: 'Manis & wangi', teks: 'Masukkan gula, pelaga dan kismis. Reneh lagi.', minit: 5 },
      { tajuk: 'Hidang', teks: 'Tabur badam. Hidang panas, atau sejukkan dalam peti.' }
    ],
    versiAnak: 'Lembut dan mesra anak — kurangkan gula kepada separuh. Guna badam kisar (bukan biji penuh) dan cincang kismis untuk si 2 tahun.',
    petua: ['Cepat: guna 1 cawan nasi lebihan yang masih baik dan reneh 20 minit sahaja.'],
    amaran: ['Susu & badam — alahan makanan.']
  }
];
