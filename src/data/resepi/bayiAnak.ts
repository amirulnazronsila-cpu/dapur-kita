import type { Resepi } from '../types';

export const BAYI_ANAK: Resepi[] = [
  {
    id: 'puri-labu',
    nama: 'Puri Labu Pertama',
    ringkasan: 'Makanan pejal pertama yang lembut dan manis semula jadi. Untuk si kecil bila sudah 6 bulan.',
    kategori: 'bayi-anak',
    umur: '6 bulan+',
    umurMin: 6,
    masa: 25,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['bayi', 'puri'],
    bahan: [
      {
        bahan: [
          { qty: 200, unit: 'g', nama: 'labu kuning', nota: 'kupas, buang biji, potong dadu' },
          { nama: 'susu ibu, susu formula atau air masak', nota: 'untuk cairkan' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Basuh & potong', teks: 'Basuh tangan dan semua alat. Potong labu kecil-kecil supaya cepat empuk.' },
      { tajuk: 'Kukus', teks: 'Kukus labu sehingga sangat lembut dan hancur bila ditekan dengan sudu.', minit: 15 },
      {
        tajuk: 'Kisar',
        teks: 'Kisar atau tapis labu sehingga sangat licin. Masukkan susu atau air sedikit demi sedikit sampai cair macam yogurt.'
      },
      { tajuk: 'Sejukkan', teks: 'Biar suam. Uji suhu di pergelangan tangan sebelum menyuap. Mulakan dengan 1–2 sudu teh.' }
    ],
    petua: [
      'Bekukan dalam acuan ais (1 kiub ≈ 1 sudu besar). Tahan 1 bulan dalam peti beku.',
      'Perkenalkan satu makanan baru setiap 3 hari supaya senang kesan alahan.'
    ],
    amaran: [
      'TIADA garam, gula atau madu untuk bayi bawah 12 bulan.',
      'Mulakan makanan pejal hanya bila doktor/klinik kata sudah sedia (biasanya 6 bulan).'
    ]
  },
  {
    id: 'bubur-nasi-ayam-labu',
    nama: 'Bubur Nasi Ayam & Labu',
    ringkasan: 'Bubur lembut berkhasiat — ayam cincang, labu dan sedikit sayur. Boleh dikisar untuk bayi atau dibiar bertekstur untuk budak.',
    kategori: 'bayi-anak',
    umur: '9 bulan – 3 tahun',
    umurMin: 9,
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 3,
    tag: ['bubur', 'bayi', 'budak'],
    bahan: [
      {
        bahan: [
          { qty: 0.25, unit: 'cawan', nama: 'beras', nota: 'basuh' },
          { qty: 2.5, unit: 'cawan', nama: 'air', nota: 'atau stok ayam tanpa garam' },
          { qty: 60, unit: 'g', nama: 'isi dada ayam', nota: 'cincang halus' },
          { qty: 60, unit: 'g', nama: 'labu kuning', nota: 'potong dadu kecil' },
          { qty: 2, unit: 'sudu besar', nama: 'lobak merah', nota: 'parut halus' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih', nota: 'ketuk' },
          { qty: 1, unit: 'sudu teh', nama: 'minyak zaitun atau mentega', semakHalal: true }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Rebus beras', teks: 'Masukkan beras, air dan bawang putih dalam periuk. Biar mendidih, kemudian kecilkan api.', minit: 15 },
      { tajuk: 'Ayam & sayur', teks: 'Masukkan ayam cincang, labu dan lobak merah. Kacau supaya ayam tak bergumpal.' },
      {
        tajuk: 'Reneh',
        teks: 'Masak dengan api perlahan, kacau sekali-sekala, sehingga beras kembang dan labu hancur. Tambah air panas jika terlalu pekat.',
        minit: 20
      },
      { tajuk: 'Minyak', teks: 'Buang bawang putih. Masukkan minyak zaitun atau mentega dan kacau.' },
      {
        tajuk: 'Ikut umur',
        teks: '9–12 bulan: kisar sedikit supaya lembut berketul halus. 1–3 tahun: biar bertekstur dan hidang terus. Pastikan suam sebelum suap.'
      }
    ],
    petua: ['Untuk budak 1 tahun ke atas, boleh tambah secubit kecil garam.', 'Bubur menjadi pekat bila sejuk — tambah sedikit air bila panaskan semula.'],
    amaran: ['Tiada garam, gula atau madu untuk bayi bawah 12 bulan.']
  },
  {
    id: 'nuget-ayam',
    nama: 'Nuget Ayam Buatan Sendiri',
    ringkasan: 'Nuget ayam sebenar dengan sayur tersembunyi. Lebih sihat daripada beli, dan boleh bekukan untuk bekal.',
    kategori: 'bayi-anak',
    umur: '2 tahun+',
    umurMin: 24,
    masa: 45,
    tahap: 'Mudah',
    pedas: 0,
    hidangan: 4,
    tag: ['budak', 'bekal', 'ayam'],
    bahan: [
      {
        tajuk: 'Adunan',
        bahan: [
          { qty: 300, unit: 'g', nama: 'isi dada ayam', nota: 'potong kecil' },
          { qty: 1, unit: 'keping', nama: 'roti putih', nota: 'buang kulit' },
          { qty: 1, unit: 'biji', nama: 'telur' },
          { qty: 3, unit: 'sudu besar', nama: 'lobak merah', nota: 'parut halus' },
          { qty: 2, unit: 'sudu besar', nama: 'keju parut', semakHalal: true, nota: 'pilihan' },
          { qty: 1, unit: 'ulas', nama: 'bawang putih' },
          { qty: 0.25, unit: 'sudu teh', nama: 'garam' },
          { qty: 0.25, unit: 'sudu teh', nama: 'lada putih' }
        ]
      },
      {
        tajuk: 'Salutan',
        bahan: [
          { qty: 0.5, unit: 'cawan', nama: 'tepung gandum' },
          { qty: 1, unit: 'biji', nama: 'telur', nota: 'pukul' },
          { qty: 1, unit: 'cawan', nama: 'serbuk roti', semakHalal: true },
          { nama: 'minyak untuk goreng cetek', nota: 'atau guna air fryer' }
        ]
      }
    ],
    langkah: [
      { tajuk: 'Kisar adunan', teks: 'Kisar ayam, roti, telur, bawang putih, garam dan lada sehingga halus. Gaul dengan lobak merah dan keju.' },
      {
        tajuk: 'Bentuk',
        teks: 'Basahkan tangan. Ambil 1 sudu besar adunan dan leperkan jadi bentuk nuget (atau guna pemotong bentuk bintang/hati — budak suka!).',
        petua: 'Sejukkan adunan 15 minit dalam peti sejuk dulu supaya senang dibentuk.'
      },
      { tajuk: 'Salut', teks: 'Golek dalam tepung, celup dalam telur, kemudian salut dengan serbuk roti.' },
      {
        tajuk: 'Masak',
        teks: 'Goreng cetek dengan api sederhana 3 minit setiap sisi sampai keemasan. Atau air fryer 180°C selama 12 minit, terbalikkan di tengah.',
        minit: 12
      },
      { tajuk: 'Sejukkan sedikit', teks: 'Biar 5 minit sebelum hidang. Potong kecil untuk si 2 tahun. Hidang dengan sos tomato atau mayones berlogo halal.', minit: 5 }
    ],
    petua: ['Bekukan nuget mentah (selepas disalut) atas dulang dulu, kemudian masuk beg. Masak terus dari beku, tambah 3–4 minit.'],
    amaran: ['Potong kecil-kecil untuk budak 2 tahun — elak tercekik.', 'Keju & serbuk roti: pilih yang berlogo halal (keju boleh mengandungi renet haiwan).']
  }
];
