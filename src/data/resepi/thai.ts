import type { Resepi } from '../types';

// Masakan Thai ala kedai tomyam Malaysia — gaya yang kita jumpa di kedai tomyam Kelantan & Siam.
// Pes tomyam, sos tiram, sos ikan dan kicap: semak logo halal JAKIM ketika membeli.

export const THAI: Resepi[] = [
  {
    id: 'tomyam-campur',
    nama: 'Tomyam Campur',
    ringkasan: 'Kuah masam pedas berbau serai dan daun limau purut, penuh ayam, udang dan sotong. Hidangan wajib kedai tomyam.',
    kategori: 'thai',
    masa: 40,
    tahap: 'Sederhana',
    pedas: 3,
    hidangan: 4,
    tag: ['tomyam', 'sup', 'makanan laut', 'kedai tomyam'],
    bahan: [
      {
        tajuk: 'Kuah',
        bahan: [
          { qty: 1.2, unit: 'liter', nama: 'air atau stok ayam' },
          { qty: 3, unit: 'batang', nama: 'serai', nota: 'ketuk, potong 3' },
          { qty: 1, unit: 'inci', nama: 'lengkuas', nota: 'hiris' },
          { qty: 6, unit: 'helai', nama: 'daun limau purut', nota: 'koyak, buang tulang tengah' },
          { qty: 3, unit: 'sudu besar', nama: 'pes tomyam', semakHalal: true },
          { qty: 5, unit: 'biji', nama: 'cili padi', nota: 'ketuk' },
          { qty: 2, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 4, unit: 'biji', nama: 'limau nipis', nota: 'perah, masuk hujung' }
        ]
      },
      {
        tajuk: 'Isi',
        bahan: [
          { qty: 300, unit: 'g', nama: 'isi ayam', nota: 'potong dadu' },
          { qty: 250, unit: 'g', nama: 'udang', nota: 'buang kulit, tinggal ekor' },
          { qty: 200, unit: 'g', nama: 'sotong', nota: 'potong cincin' },
          { qty: 150, unit: 'g', nama: 'cendawan tiram atau butang' },
          { qty: 2, unit: 'biji', nama: 'tomato', nota: 'potong 4' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong 4' },
          { qty: 2, unit: 'tangkai', nama: 'daun ketumbar', nota: 'hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus perencah', teks: 'Didihkan air bersama serai, lengkuas dan separuh daun limau purut. Biar wangi naik.', minit: 8 },
      { tajuk: 'Masuk pes', teks: 'Masukkan pes tomyam dan cili padi. Kacau sampai larut dan kuah jadi merah jingga.' },
      { tajuk: 'Masak ayam', teks: 'Masukkan ayam dan bawang besar. Masak sampai ayam putih dan masak di dalam.', minit: 6 },
      {
        tajuk: 'Makanan laut',
        teks: 'Masukkan cendawan, tomato, udang dan sotong. Masak sekejap sahaja sampai udang bertukar merah jambu.',
        minit: 3,
        petua: 'Jangan lebih masak — sotong dan udang jadi liat seperti getah.'
      },
      { tajuk: 'Perisa', teks: 'Tutup api. Masukkan sos ikan, gula, baki daun limau purut dan air limau nipis. Rasa: mesti masam, masin, pedas, sedikit manis.', petua: 'Limau nipis dimasukkan selepas tutup api supaya tidak jadi pahit.' },
      { tajuk: 'Hidang', teks: 'Tabur daun ketumbar. Hidang panas dengan nasi putih dan telur dadar.' }
    ],
    versiAnak: 'Sebelum masuk pes tomyam dan cili padi, cedok sedikit kuah jernih berserai dengan ayam dan cendawan untuk anak. Perisa dengan sedikit garam dan limau.',
    petua: [
      'Tomyam putih / berkrim: masukkan 1/3 cawan susu cair selepas tutup api.',
      'Serai, lengkuas dan daun limau untuk bau sahaja — ketepikan ketika makan.'
    ],
    amaran: ['Mengandungi udang dan sotong — elakkan jika ada alahan makanan laut.']
  },
  {
    id: 'nasi-goreng-tomyam',
    nama: 'Nasi Goreng Tomyam',
    ringkasan: 'Nasi goreng merah berempah tomyam dengan ayam dan udang, wangi serai dan daun limau purut.',
    kategori: 'thai',
    masa: 25,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 3,
    tag: ['nasi goreng', 'tomyam', 'kedai tomyam'],
    bahan: [
      {
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'nasi sejuk', nota: 'nasi semalam paling baik' },
          { qty: 2, unit: 'sudu besar', nama: 'pes tomyam', semakHalal: true },
          { qty: 150, unit: 'g', nama: 'isi ayam', nota: 'hiris kecil' },
          { qty: 150, unit: 'g', nama: 'udang', nota: 'buang kulit' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 1, unit: 'batang', nama: 'serai', nota: 'hiris halus bahagian putih' },
          { qty: 4, unit: 'helai', nama: 'daun limau purut', nota: 'hiris halus' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' },
          { qty: 1, unit: 'cawan', nama: 'kobis', nota: 'hiris' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bawang putih, bawang merah dan serai sampai wangi.' },
      { tajuk: 'Pes tomyam', teks: 'Masukkan pes tomyam, kacau 1 minit sampai garing dan wangi.' },
      { tajuk: 'Ayam & udang', teks: 'Masukkan ayam dan masak sampai hampir masak, kemudian udang.', minit: 4 },
      { tajuk: 'Telur', teks: 'Tolak ke tepi kuali. Pecahkan telur di ruang kosong, kacau hancur sampai separuh masak.' },
      {
        tajuk: 'Nasi',
        teks: 'Masukkan nasi dan kobis. Gaul rata atas api besar. Perisakan dengan sos ikan dan gula.',
        minit: 4,
        petua: 'Api besar dan nasi sejuk = nasi goreng berderai, tidak lembik.'
      },
      { tajuk: 'Hidang', teks: 'Tabur daun limau purut hiris. Hidang dengan timun dan telur mata.' }
    ],
    versiAnak: 'Asingkan sedikit nasi dan goreng dengan telur, ayam, kicap manis dan sebiji kecil serai — tanpa pes tomyam.'
  },
  {
    id: 'nasi-goreng-pattaya',
    nama: 'Nasi Goreng Pattaya',
    ringkasan: 'Nasi goreng ayam dibalut telur dadar nipis, dihias sos cili dan sos tomato. Kegemaran budak-budak.',
    kategori: 'thai',
    masa: 30,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 2,
    tag: ['nasi goreng', 'telur', 'budak suka', 'kedai tomyam'],
    bahan: [
      {
        tajuk: 'Nasi goreng',
        bahan: [
          { qty: 3, unit: 'cawan', nama: 'nasi sejuk' },
          { qty: 150, unit: 'g', nama: 'isi ayam', nota: 'potong dadu kecil' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 0.5, unit: 'biji', nama: 'bawang besar', nota: 'dadu' },
          { qty: 1, unit: 'cawan', nama: 'sayur campur beku', nota: 'lobak, kacang pis, jagung' },
          { qty: 2, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Balutan telur',
        bahan: [
          { qty: 4, unit: 'biji', nama: 'telur', nota: '2 biji setiap pinggan' },
          { qty: 1, unit: 'secubit', nama: 'garam' },
          { nama: 'sos cili & sos tomato', nota: 'untuk hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng nasi', teks: 'Tumis bawang putih dan bawang besar. Masukkan ayam sampai masak, kemudian sayur campur.', minit: 5 },
      { tajuk: 'Perisa', teks: 'Masukkan nasi, sos tomato, sos cili, kicap manis dan garam. Gaul sampai nasi merah rata. Ketepikan.', minit: 4 },
      {
        tajuk: 'Telur dadar nipis',
        teks: 'Pukul 2 biji telur dengan secubit garam. Sapu minyak nipis di kuali leper, api sederhana kecil. Tuang dan pusing kuali supaya telur jadi bulat lebar dan nipis.',
        petua: 'Api kecil supaya telur tidak berlubang dan tidak perang.'
      },
      {
        tajuk: 'Balut',
        teks: 'Bila permukaan telur hampir kering, letak separuh nasi goreng di tengah. Lipat empat sisi telur ke tengah seperti sampul surat.'
      },
      { tajuk: 'Terbalikkan', teks: 'Letak pinggan atas kuali, terbalikkan supaya bahagian licin di atas. Ulang untuk pinggan kedua.' },
      { tajuk: 'Hias', teks: 'Picit sos cili dan sos tomato bersilang atas telur. Hidang dengan timun.' }
    ],
    versiAnak: 'Tinggalkan sos cili — guna sos tomato sahaja. Anak 2 dan 5 tahun biasanya suka sangat.'
  },
  {
    id: 'ayam-paprik',
    nama: 'Ayam Paprik',
    ringkasan: 'Ayam goreng kunyit ditumis bersama sayur dalam sos tiram pedas manis bergaya Siam. Lauk paling laku di kedai tomyam.',
    kategori: 'thai',
    masa: 35,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['ayam', 'tumis', 'kedai tomyam'],
    bahan: [
      {
        tajuk: 'Ayam',
        bahan: [
          { qty: 500, unit: 'g', nama: 'isi ayam (peha atau dada)', nota: 'hiris nipis' },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk kunyit' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung' },
          { nama: 'minyak untuk menggoreng' }
        ]
      },
      {
        tajuk: 'Tumisan',
        bahan: [
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'potong kepingan' },
          { qty: 2, unit: 'sudu besar', nama: 'cili boh' },
          { qty: 1, unit: 'batang', nama: 'lobak merah', nota: 'hiris serong' },
          { qty: 1, unit: 'cawan', nama: 'kubis bunga', nota: 'kuntum kecil' },
          { qty: 6, unit: 'batang', nama: 'kacang buncis', nota: 'potong 2' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 6' },
          { qty: 1, unit: 'biji', nama: 'cili merah', nota: 'hiris serong' },
          { qty: 2, unit: 'helai', nama: 'daun limau purut' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos cili', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung', nota: 'bancuh dengan 2 sudu besar air' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul ayam dengan kunyit, garam dan tepung jagung.', minit: 10 },
      { tajuk: 'Goreng ayam', teks: 'Goreng ayam dalam minyak panas sampai kuning keemasan. Angkat, toskan.', minit: 6 },
      { tajuk: 'Tumis', teks: 'Tinggalkan 2 sudu besar minyak. Tumis bawang putih dan cili boh sampai pecah minyak.', minit: 3 },
      { tajuk: 'Sayur', teks: 'Masukkan lobak, kubis bunga dan kacang buncis dengan air. Masak sampai separuh lembut.', minit: 3 },
      {
        tajuk: 'Sos',
        teks: 'Masukkan sos tiram, sos cili, sos tomato, gula dan daun limau purut. Masukkan ayam, bawang besar, tomato dan cili merah. Gaul rata.',
        petua: 'Bawang besar dimasukkan lewat supaya masih rangup.'
      },
      { tajuk: 'Pekatkan', teks: 'Masukkan bancuhan tepung jagung, kacau sampai sos berkilat dan melekat pada ayam. Hidang dengan nasi putih.' }
    ],
    versiAnak: 'Asingkan beberapa ketul ayam goreng kunyit sebelum masuk sos — anak suka begitu sahaja dengan nasi dan kicap.'
  },
  {
    id: 'kailan-ikan-masin',
    nama: 'Kailan Ikan Masin',
    ringkasan: 'Kailan rangup hijau ditumis api besar dengan ikan masin garing dan bawang putih. Sayur wajib order kedai tomyam.',
    kategori: 'thai',
    masa: 15,
    tahap: 'Mudah',
    pedas: 1,
    hidangan: 4,
    tag: ['sayur', 'tumis', 'kedai tomyam'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'kailan', nota: 'kupas kulit batang tua, potong 2 inci' },
          { qty: 40, unit: 'g', nama: 'ikan masin (gelama atau kurau)', nota: 'potong dadu kecil' },
          { qty: 5, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'biji', nama: 'cili padi', nota: 'pilihan, hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Celur', teks: 'Celur kailan dalam air mendidih bergaram dengan setitik minyak selama 30 saat. Toskan.', petua: 'Celur sekejap kekalkan warna hijau terang dan rangup.' },
      { tajuk: 'Garingkan ikan masin', teks: 'Goreng ikan masin dalam minyak sampai garing. Angkat separuh untuk tabur di atas.', minit: 2 },
      { tajuk: 'Tumis', teks: 'Masukkan bawang putih dan cili padi ke dalam minyak yang sama sampai wangi, jangan hangus.' },
      { tajuk: 'Kailan', teks: 'Api besar. Masukkan kailan, sos tiram, gula dan air. Gaul cepat.', minit: 2 },
      { tajuk: 'Hidang', teks: 'Tabur baki ikan masin garing. Hidang segera.' }
    ],
    petua: ['Ikan masin sudah masin — rasa dulu sebelum tambah garam.']
  },
  {
    id: 'nasi-daging-merah',
    nama: 'Nasi Daging Merah',
    ringkasan: 'Hirisan daging lembut dalam kuah merah manis-masin sos tiram dan tomato, dihidang atas nasi wangi. Tak pedas, gaya kedai Thai.',
    kategori: 'thai',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['daging', 'nasi', 'tak pedas', 'kedai tomyam'],
    bahan: [
      {
        tajuk: 'Daging',
        bahan: [
          { qty: 500, unit: 'g', nama: 'daging batang pinang', nota: 'hiris nipis melintang urat' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap cair', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung' },
          { qty: 0.25, unit: 'sudu teh', nama: 'soda bikarbonat', nota: 'pilihan, untuk lembutkan' }
        ]
      },
      {
        tajuk: 'Kuah merah',
        bahan: [
          { qty: 4, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris' },
          { qty: 4, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 1.5, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu besar', nama: 'tepung jagung', nota: 'bancuh dengan sedikit air' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 4, unit: 'cawan', nama: 'nasi putih wangi' },
          { qty: 1, unit: 'batang', nama: 'timun', nota: 'hiris' },
          { qty: 4, unit: 'biji', nama: 'telur', nota: 'goreng mata' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Perap', teks: 'Gaul daging dengan sos tiram, kicap cair, tepung jagung dan soda bikarbonat.', minit: 20, petua: 'Hiris melintang urat (bukan selari) supaya daging lembut bila dikunyah.' },
      { tajuk: 'Bakar daging', teks: 'Panaskan kuali sampai berasap. Bakar daging dalam 2 kumpulan, 1 minit setiap sisi. Angkat.', minit: 4 },
      { tajuk: 'Tumis', teks: 'Tumis bawang putih, halia dan bawang besar sampai layu.', minit: 3 },
      { tajuk: 'Kuah', teks: 'Masukkan air, sos tomato, sos tiram, kicap manis dan gula. Biar mendidih.', minit: 5 },
      { tajuk: 'Pekat & satukan', teks: 'Masukkan tepung jagung, kacau sampai berkilat. Masukkan semula daging dan gaul rata sekejap sahaja.' },
      { tajuk: 'Hidang', teks: 'Cedok nasi ke pinggan, siram daging dan kuah merah. Hidang dengan timun dan telur mata.' }
    ],
    versiAnak: 'Sesuai terus untuk anak 2 dan 5 tahun — tak pedas. Hiris daging lebih kecil untuk si kecil.',
    petua: ['Kedai biasanya guna pewarna merah — tak perlu, sos tomato sudah beri warna cantik.']
  },
  {
    id: 'telur-bistik',
    nama: 'Telur Bistik',
    ringkasan: 'Telur mata digoreng garing tepi, disiram kuah bistik kicap-tomato dengan bawang dan tomato. Murah, cepat, sedap dengan nasi panas.',
    kategori: 'thai',
    masa: 20,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['telur', 'jimat', 'tak pedas', 'kedai tomyam'],
    bahan: [
      {
        bahan: [
          { qty: 6, unit: 'biji', nama: 'telur' },
          { qty: 1, unit: 'biji', nama: 'bawang besar', nota: 'hiris cincin' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'tomato', nota: 'potong 6' },
          { qty: 0.5, unit: 'cawan', nama: 'kacang pis', nota: 'pilihan' },
          { qty: 3, unit: 'sudu besar', nama: 'sos tomato', semakHalal: true },
          { qty: 2, unit: 'sudu besar', nama: 'kicap manis', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos Worcestershire', semakHalal: true, nota: 'pilihan' },
          { qty: 0.5, unit: 'sudu teh', nama: 'lada hitam' },
          { qty: 1, unit: 'cawan', nama: 'air' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung jagung', nota: 'bancuh dengan sedikit air' },
          { nama: 'minyak untuk menggoreng' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Goreng telur', teks: 'Goreng telur mata dalam minyak panas sampai tepi garing berenda. Kuning boleh separuh masak atau masak penuh. Susun dalam pinggan.', petua: 'Untuk anak kecil dan ibu berpantang, masak kuning telur sampai keras.' },
      { tajuk: 'Tumis', teks: 'Tinggalkan 2 sudu besar minyak. Tumis bawang putih dan separuh bawang besar sampai wangi.' },
      { tajuk: 'Kuah bistik', teks: 'Masukkan air, sos tomato, kicap manis, sos tiram, sos Worcestershire dan lada hitam. Biar mendidih.', minit: 3 },
      { tajuk: 'Sayur', teks: 'Masukkan baki bawang besar, tomato dan kacang pis. Masak sekejap.', minit: 2 },
      { tajuk: 'Pekat', teks: 'Masukkan tepung jagung, kacau sampai kuah pekat berkilat. Siram atas telur. Hidang segera.' }
    ],
    versiAnak: 'Terus sesuai — tak pedas. Potong telur kecil-kecil dan gaul dengan nasi dan kuah.'
  },
  {
    id: 'ayam-kra-pao',
    nama: 'Ayam Kra Pao (Goreng Selasih)',
    ringkasan: 'Ayam cincang digoreng api besar dengan cili, bawang putih dan daun selasih — makan atas nasi dengan telur mata garing.',
    kategori: 'thai',
    masa: 20,
    tahap: 'Mudah',
    pedas: 3,
    hidangan: 3,
    tag: ['ayam', 'cepat', 'thai'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'ayam cincang', nota: 'atau cincang kasar isi peha' },
          { qty: 6, unit: 'ulas', nama: 'bawang putih' },
          { qty: 6, unit: 'biji', nama: 'cili padi', nota: 'kurangkan jika mahu' },
          { qty: 1, unit: 'genggam besar', nama: 'daun selasih (kemangi atau holy basil)' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'kicap pekat', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'gula' },
          { qty: 3, unit: 'sudu besar', nama: 'air' },
          { qty: 6, unit: 'cawan', nama: 'nasi putih', nota: 'untuk hidang' },
          { qty: 3, unit: 'biji', nama: 'telur', nota: 'goreng mata garing' },
          { qty: 2, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Tumbuk', teks: 'Tumbuk kasar bawang putih dan cili padi.' },
      { tajuk: 'Tumis', teks: 'Panaskan minyak api besar. Tumis tumbukan sampai wangi — 30 saat.' },
      { tajuk: 'Ayam', teks: 'Masukkan ayam. Tekan dan pecahkan dengan sudip, masak sampai tiada warna merah jambu.', minit: 4 },
      { tajuk: 'Sos', teks: 'Masukkan sos tiram, sos ikan, kicap pekat, gula dan air. Masak sampai hampir kering dan berkilat.', minit: 2 },
      { tajuk: 'Selasih', teks: 'Tutup api. Masukkan daun selasih, gaul sampai layu.', petua: 'Selasih masuk paling akhir — bau wangi hilang jika dimasak lama.' },
      { tajuk: 'Hidang', teks: 'Hidang atas nasi dengan telur mata garing. Pecahkan kuning telur dan gaul.' }
    ],
    versiAnak: 'Tumis sebahagian ayam dahulu dengan bawang putih dan sos tiram sahaja, sebelum masuk cili.'
  },
  {
    id: 'somtam',
    nama: 'Somtam (Kerabu Betik Muda)',
    ringkasan: 'Betik muda hiris halus ditumbuk dengan cili, limau, gula melaka, kacang tanah dan udang kering. Masam, manis, pedas, rangup.',
    kategori: 'thai',
    masa: 20,
    tahap: 'Mudah',
    pedas: 2,
    hidangan: 4,
    tag: ['kerabu', 'sayur', 'sejuk', 'thai'],
    bahan: [
      {
        bahan: [
          { qty: 400, unit: 'g', nama: 'betik muda', nota: 'kupas, parut panjang atau hiris halus' },
          { qty: 2, unit: 'ulas', nama: 'bawang putih' },
          { qty: 3, unit: 'biji', nama: 'cili padi' },
          { qty: 2, unit: 'sudu besar', nama: 'udang kering', nota: 'rendam, toskan' },
          { qty: 2, unit: 'sudu besar', nama: 'gula melaka', nota: 'atau gula perang' },
          { qty: 2, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 3, unit: 'sudu besar', nama: 'air limau nipis' },
          { qty: 8, unit: 'biji', nama: 'tomato ceri', nota: 'belah 2' },
          { qty: 6, unit: 'batang', nama: 'kacang panjang', nota: 'potong 2 inci' },
          { qty: 3, unit: 'sudu besar', nama: 'kacang tanah goreng', nota: 'tumbuk kasar' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam betik', teks: 'Rendam betik hiris dalam air ais supaya rangup. Toskan kering.', minit: 10 },
      { tajuk: 'Tumbuk perencah', teks: 'Dalam lesung, tumbuk bawang putih dan cili padi kasar. Masukkan udang kering, tumbuk sedikit.' },
      { tajuk: 'Kuah', teks: 'Masukkan gula melaka, sos ikan dan air limau. Tumbuk perlahan sampai gula larut.' },
      { tajuk: 'Lenyek perlahan', teks: 'Masukkan kacang panjang dan tomato, ketuk perlahan. Masukkan betik, ketuk sambil gaul dengan sudu supaya kuah meresap.', petua: 'Ketuk dan gaul — bukan hancurkan. Betik mesti kekal rangup.' },
      { tajuk: 'Hidang', teks: 'Rasa — mesti masam, manis dan masin seimbang. Tabur kacang tanah. Hidang segera dengan ayam bakar atau nasi.' }
    ],
    petua: ['Tiada lesung besar? Gaul semua dalam mangkuk dan ramas perlahan dengan tangan bersarung.'],
    amaran: ['Mengandungi kacang tanah dan udang kering — elakkan jika ada alahan.']
  },
  {
    id: 'siakap-stim-limau',
    nama: 'Siakap Stim Limau',
    ringkasan: 'Ikan siakap dikukus lalu disiram kuah limau nipis, bawang putih dan cili padi yang masam pedas segar.',
    kategori: 'thai',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 2,
    hidangan: 4,
    tag: ['ikan', 'kukus', 'kedai tomyam'],
    bahan: [
      {
        tajuk: 'Ikan',
        bahan: [
          { qty: 1, unit: 'ekor', nama: 'ikan siakap (±700 g)', nota: 'siang, toreh 3 di setiap sisi' },
          { qty: 2, unit: 'batang', nama: 'serai', nota: 'ketuk, alas bawah ikan' },
          { qty: 1, unit: 'inci', nama: 'halia', nota: 'hiris' }
        ]
      },
      {
        tajuk: 'Kuah limau',
        bahan: [
          { qty: 8, unit: 'ulas', nama: 'bawang putih', nota: 'cincang halus' },
          { qty: 8, unit: 'biji', nama: 'cili padi', nota: 'cincang' },
          { qty: 6, unit: 'sudu besar', nama: 'air limau nipis' },
          { qty: 3, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 1.5, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.5, unit: 'cawan', nama: 'stok ayam atau air panas' },
          { qty: 3, unit: 'tangkai', nama: 'daun ketumbar', nota: 'cincang' },
          { qty: 1, unit: 'biji', nama: 'limau nipis', nota: 'hiris bulat, hiasan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Susun', teks: 'Alas pinggan tahan panas dengan serai dan halia. Letak ikan di atas.' },
      { tajuk: 'Kukus', teks: 'Kukus atas air mendidih kuat sampai isi di bahagian paling tebal putih dan mudah tercabut.', minit: 15, petua: 'Ikan 700 g ± 15 minit. Tambah 3 minit setiap 200 g lebih.' },
      { tajuk: 'Kuah', teks: 'Sementara itu, gaul bawang putih, cili padi, air limau, sos ikan, gula dan stok panas sampai gula larut. Rasa: masam dulu, kemudian masin dan manis.' },
      { tajuk: 'Siram', teks: 'Buang air kukusan dari pinggan. Siram kuah limau atas ikan panas. Tabur daun ketumbar dan susun hirisan limau.' },
      { tajuk: 'Hidang', teks: 'Hidang segera. Bagus dimasak dalam bekas ikan berapi lilin seperti di kedai.' }
    ],
    versiAnak: 'Ambil isi ikan dari bahagian belakang sebelum siram kuah. Buang semua tulang dengan teliti.',
    amaran: ['Ikan bertulang — periksa tulang halus sebelum beri kepada anak.']
  },
  {
    id: 'pad-thai-ayam',
    nama: 'Pad Thai Ayam',
    ringkasan: 'Kuey teow beras goreng manis-masam asam jawa dengan ayam, tauhu, telur, taugeh dan kacang tanah.',
    kategori: 'thai',
    masa: 35,
    tahap: 'Sederhana',
    pedas: 1,
    hidangan: 3,
    tag: ['mi', 'ayam', 'thai'],
    bahan: [
      {
        tajuk: 'Sos pad thai',
        bahan: [
          { qty: 3, unit: 'sudu besar', nama: 'air asam jawa pekat' },
          { qty: 2, unit: 'sudu besar', nama: 'sos ikan', semakHalal: true },
          { qty: 2.5, unit: 'sudu besar', nama: 'gula melaka atau gula perang' },
          { qty: 1, unit: 'sudu besar', nama: 'sos tiram', semakHalal: true },
          { qty: 1, unit: 'sudu teh', nama: 'serbuk cili', nota: 'pilihan' }
        ]
      },
      {
        tajuk: 'Goreng',
        bahan: [
          { qty: 200, unit: 'g', nama: 'mi beras leper (pad thai / kuey teow kering)', nota: 'rendam air suam 30 minit' },
          { qty: 250, unit: 'g', nama: 'isi ayam', nota: 'hiris nipis' },
          { qty: 1, unit: 'keping', nama: 'tauhu keras', nota: 'potong dadu, goreng' },
          { qty: 3, unit: 'ulas', nama: 'bawang putih', nota: 'cincang' },
          { qty: 2, unit: 'ulas', nama: 'bawang merah', nota: 'hiris' },
          { qty: 2, unit: 'biji', nama: 'telur' },
          { qty: 2, unit: 'cawan', nama: 'taugeh' },
          { qty: 4, unit: 'batang', nama: 'kucai atau daun bawang', nota: 'potong 2 inci' },
          { qty: 3, unit: 'sudu besar', nama: 'kacang tanah goreng', nota: 'tumbuk kasar' },
          { qty: 2, unit: 'biji', nama: 'limau nipis', nota: 'potong baji' },
          { qty: 3, unit: 'sudu besar', nama: 'minyak masak' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rendam mi', teks: 'Rendam mi dalam air suam sampai lembut tetapi masih liat sedikit. Toskan.', minit: 30, petua: 'Jangan rendam air panas — mi akan lembik dan hancur ketika digoreng.' },
      { tajuk: 'Sos', teks: 'Masak semua bahan sos dalam periuk kecil sampai gula larut.', minit: 2 },
      { tajuk: 'Tumis', teks: 'Panaskan minyak. Tumis bawang putih dan bawang merah. Masukkan ayam sampai masak, kemudian tauhu.', minit: 4 },
      { tajuk: 'Mi & sos', teks: 'Masukkan mi dan sos. Gaul guna penyepit sampai sos meresap dan mi lembut. Percik sedikit air jika terlalu kering.', minit: 3 },
      { tajuk: 'Telur', teks: 'Tolak mi ke tepi, pecahkan telur, kacau sampai hampir masak kemudian gaul dengan mi.' },
      { tajuk: 'Hidang', teks: 'Masukkan taugeh dan kucai, gaul 30 saat. Hidang dengan kacang tanah, limau nipis dan serbuk cili di tepi.' }
    ],
    versiAnak: 'Tak pedas jika tanpa serbuk cili. Asingkan kacang tanah untuk anak kecil — boleh tercekik.',
    amaran: ['Kacang tanah keras boleh menyebabkan tercekik bagi anak bawah 5 tahun — tumbuk halus atau tinggalkan.']
  },
  {
    id: 'pulut-mangga',
    nama: 'Pulut Mangga',
    ringkasan: 'Pulut lembut berlemak santan manis-masin, dihidang dengan mangga masak ranum dan kuah santan pekat.',
    kategori: 'thai',
    masa: 60,
    tahap: 'Sederhana',
    pedas: 0,
    hidangan: 4,
    tag: ['manis', 'pencuci mulut', 'santan', 'thai'],
    bahan: [
      {
        tajuk: 'Pulut',
        bahan: [
          { qty: 2, unit: 'cawan', nama: 'beras pulut', nota: 'rendam sekurang-kurangnya 4 jam' },
          { qty: 2, unit: 'helai', nama: 'daun pandan', nota: 'simpul' },
          { qty: 1, unit: 'cawan', nama: 'santan pekat' },
          { qty: 0.5, unit: 'cawan', nama: 'gula' },
          { qty: 0.5, unit: 'sudu teh', nama: 'garam' }
        ]
      },
      {
        tajuk: 'Kuah santan',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'santan pekat' },
          { qty: 1, unit: 'sudu besar', nama: 'gula' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 1, unit: 'sudu teh', nama: 'tepung beras atau tepung jagung', nota: 'bancuh dengan sedikit air' }
        ]
      },
      {
        tajuk: 'Hidang',
        bahan: [
          { qty: 2, unit: 'biji', nama: 'mangga masak (harum manis atau susu)', nota: 'kupas, hiris' },
          { qty: 1, unit: 'sudu besar', nama: 'kacang hijau kupas goreng atau bijan', nota: 'pilihan, taburan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kukus pulut', teks: 'Toskan pulut, ratakan dalam pengukus beralas kain atau daun pisang, letak daun pandan. Kukus sampai lembut.', minit: 25 },
      { tajuk: 'Santan manis', teks: 'Panaskan santan, gula dan garam sampai gula larut — jangan sampai mendidih.' },
      { tajuk: 'Rendam pulut', teks: 'Masukkan pulut panas ke dalam santan, gaul, tutup dan biarkan pulut menyerap santan.', minit: 20, petua: 'Pulut mesti masih panas supaya santan meresap dan pulut berkilat.' },
      { tajuk: 'Kuah', teks: 'Masak kuah santan dengan gula, garam dan bancuhan tepung sampai pekat sedikit.', minit: 3 },
      { tajuk: 'Hidang', teks: 'Cedok pulut, susun mangga di sebelah, siram kuah santan dan tabur kacang hijau atau bijan.' }
    ],
    versiAnak: 'Sesuai untuk anak 2 dan 5 tahun — beri sedikit-sedikit kerana pulut melekat. Mangga boleh dilenyek untuk si kecil.',
    amaran: ['Pulut melekat — suap sedikit-sedikit untuk anak kecil.']
  }
];
