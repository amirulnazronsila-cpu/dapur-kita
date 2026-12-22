import type { Kategori } from './types';

export const KATEGORI: Kategori[] = [
  { id: 'sendiri', nama: 'Resepi Kita', keterangan: 'Resepi mak, simpanan TikTok & ciptaan kita sendiri' },
  { id: 'melayu', nama: 'Melayu', keterangan: 'Lauk harian — pilih ikut ayam, daging, ikan, udang, sotong, sup & sayur' },
  { id: 'cepat', nama: 'Cepat & Mudah', keterangan: 'Siap 20 minit, satu periuk, periuk nasi, air fryer, masak borong & bekal anak' },
  { id: 'minuman', nama: 'Minuman', keterangan: 'Kopi, teh, jus buah, smoothie, air bazar & susu panas' },
  { id: 'ramadan', nama: 'Ramadan & Raya', keterangan: 'Sahur, juadah berbuka, hidangan pagi raya, kuih raya & Aidiladha' },
  { id: 'negeri', nama: 'Warisan Negeri', keterangan: 'Laksa, nasi dagang, rendang tok, pansuh, mi kolok — dari Perlis ke Sabah & Sarawak' },
  { id: 'laut', nama: 'Makanan Laut', keterangan: 'Udang, sotong, ketam, lala & kerang — masak lemak, sambal, butter, lada hitam' },
  { id: 'berpantang', nama: 'Ibu Berpantang', keterangan: 'Sup, halia & lauk berkhasiat selepas bersalin' },
  { id: 'bayi-anak', nama: 'Bayi & Anak', keterangan: 'Bayi 6 bulan+, budak 2 & 5 tahun' },
  { id: 'mamak-india', nama: 'Mamak & India', keterangan: 'Roti canai, kari, briyani, thosai, teh tarik' },
  { id: 'india-utara', nama: 'India Utara', keterangan: 'Butter chicken, tikka, dal makhani, palak paneer, naan & gulab jamun' },
  { id: 'cina-halal', nama: 'Cina Halal', keterangan: 'Nasi ayam, kuey teow, dim sum, pau' },
  { id: 'thai', nama: 'Thai & Kedai Tomyam', keterangan: 'Tomyam, pattaya, paprik, daging merah, kailan' },
  { id: 'vietnam', nama: 'Vietnam Halal', keterangan: 'Pho, bánh mì, popia segar, bún chả & bánh xèo — tanpa babi & wain beras' },
  { id: 'jepun', nama: 'Jepun Halal', keterangan: 'Teriyaki, katsu, ramen, donburi — tanpa mirin & sake' },
  { id: 'korea', nama: 'Korea Halal', keterangan: 'Bulgogi, bibimbap, kimbap, sundubu, samgyetang & hotteok — gochujang halal' },
  { id: 'arab', nama: 'Arab & Timur Tengah', keterangan: 'Nasi mandy, maqluba, shawarma, kofta, fattoush, hummus & umm ali' },
  { id: 'indonesia', nama: 'Indonesia', keterangan: 'Rendang Padang, sate, rawon, taliwang, pempek, soto & martabak manis' },
  { id: 'barat', nama: 'Barat Halal', keterangan: 'Chicken chop, fries, spaghetti, burger, mac & cheese' },
  { id: 'eropah', nama: 'Eropah', keterangan: 'Lasagna, pizza, risotto, paella, quiche, goulash — tanpa wain & babi' },
  { id: 'greek-turki', nama: 'Greek & Turki', keterangan: 'Souvlaki, gyros, moussaka, köfte, menemen & baklava' },
  { id: 'mexico', nama: 'Mexico', keterangan: 'Taco, burrito, quesadilla, chili con carne & churros' },
  { id: 'anime', nama: 'Hidangan Anime', keterangan: 'Katsudon, omurice, ramen Ichiraku, dorayaki — versi halal' },
  { id: 'telur', nama: 'Telur', keterangan: 'Rebus, poach, mata, hancur, dadar & kukus — semua cara masak telur' },
  { id: 'puas-hati', nama: 'Guilty Pleasure', keterangan: 'Burger, ayam goreng, corn dog, kentang keju & pizza — sekali-sekala, puas hati' },
  { id: 'fine-dining', nama: 'Fine Dining', keterangan: 'Gaya MasterChef & Hell’s Kitchen di rumah — Wellington, kekapis, risotto & lava coklat, semuanya halal' },
  { id: 'sihat', nama: 'Sihat & Diet', keterangan: 'Salad, poke bowl, nasi kembang kol & lauk tinggi protein' },
  { id: 'sambal', nama: 'Sambal', keterangan: 'Belacan, tempoyak, mangga muda, hijau, matah, bilis garing — pedas pembuka selera' },
  { id: 'sos', nama: 'Sos & Dressing', keterangan: 'Mayonis, Thousand Island, sos tomato, BBQ, pesto — buat sendiri' },
  { id: 'bakeri', nama: 'Bakeri', keterangan: 'Kek, roti, donat, brownies, pai & biskut raya — bakar sendiri di rumah' },
  { id: 'kuih', nama: 'Kuih-muih', keterangan: 'Kuih minum petang — pilih ikut kukus, goreng, bakar, pulut & berlauk' },
  { id: 'pencuci-mulut', nama: 'Pencuci Mulut', keterangan: 'Bubur, cendol, agar-agar, kek batik' },
  { id: 'aiskrim', nama: 'Aiskrim & Sorbet', keterangan: 'Aiskrim tanpa mesin, aiskrim potong, sorbet buah, ABC, panna cotta & tiramisu' },
];

/** Susunan negeri dari utara ke selatan, kemudian Borneo. */
export const NEGERI_SUSUNAN = [
  'Perlis', 'Kedah', 'Pulau Pinang', 'Perak', 'Selangor', 'Negeri Sembilan', 'Melaka', 'Johor',
  'Pahang', 'Terengganu', 'Kelantan', 'Sabah', 'Sarawak'
];

export const kategoriById = (id: string) => KATEGORI.find((k) => k.id === id);

/** Resepi Kita ada halaman sendiri (tulis, simpan pautan, import). */
export const pautanKategori = (id: string) => (id === 'sendiri' ? '/resepi-kita' : `/kategori/${id}`);

/** Bahagian dalam kategori Ramadan & Raya, ikut susunan musim. */
export const MUSIM: { id: import('./types').Musim; nama: string; keterangan: string }[] = [
  { id: 'sahur', nama: 'Sahur', keterangan: 'Cepat, mengenyangkan, boleh disediakan malam sebelum' },
  { id: 'berbuka', nama: 'Juadah berbuka', keterangan: 'Kuih, bubur & minuman bazar Ramadan' },
  { id: 'raya', nama: 'Pagi raya', keterangan: 'Nasi impit, kuah kacang, rendang, lontong & serunding' },
  { id: 'kuih-raya', nama: 'Kuih raya', keterangan: 'Biskut balang — buat 2 minggu awal' },
  { id: 'aidiladha', nama: 'Aidiladha', keterangan: 'Cara memasak daging korban' }
];

/** Bahagian dalam kategori Cepat & Mudah. */
export const CARA: { id: import('./types').Cara; nama: string; keterangan: string }[] = [
  { id: '20-minit', nama: 'Siap 20 minit', keterangan: 'Dari mula potong sampai terhidang' },
  { id: 'satu-periuk', nama: 'Satu periuk', keterangan: 'Satu periuk sahaja — kurang pinggan untuk dibasuh' },
  { id: 'periuk-nasi', nama: 'Periuk nasi', keterangan: 'Masuk semua, tekan butang, pergi dodoikan baby' },
  { id: 'air-fryer', nama: 'Air fryer', keterangan: 'Rangup tanpa periuk minyak panas' },
  { id: 'borong', nama: 'Masak borong', keterangan: 'Masak hujung minggu, simpan dalam peti beku' },
  { id: 'bekal', nama: 'Bekal tadika', keterangan: 'Senang dimakan sendiri, tahan sampai waktu rehat' }
];

/** Bahagian dalam kategori Minuman. */
export const JENIS_MINUMAN: { id: import('./types').JenisMinuman; nama: string; keterangan: string }[] = [
  { id: 'kopi', nama: 'Kopi', keterangan: 'Kopi O, kopi susu kopitiam, kopi ais, cham & dalgona' },
  { id: 'teh', nama: 'Teh', keterangan: 'Teh tarik, teh O ais limau, teh halia, teh C special & teh Thai' },
  { id: 'jus', nama: 'Jus buah', keterangan: 'Diblend segar — tembikai, oren, mangga, jambu, lobak susu' },
  { id: 'smoothie', nama: 'Smoothie & milkshake', keterangan: 'Pekat & mengenyangkan — sarapan cepat atau minum petang' },
  { id: 'tradisional', nama: 'Air tradisional & bazar', keterangan: 'Sirap bandung, barli, soya, jagung, cincau, asam boi' },
  { id: 'susu-panas', nama: 'Susu & minuman panas', keterangan: 'Milo, coklat panas, susu kunyit & air halia' }
];

/** Bahagian dalam kategori Sos & Dressing. */
/** Fasa 21B: bahagian dalam kategori Bakeri ('biskut-raya' diambil dari Ramadan & Raya → Kuih raya). */
export const JENIS_BAKERI: { id: import('./types').JenisBakeri | 'biskut-raya'; nama: string; keterangan: string }[] = [
  { id: 'kek', nama: 'Kek', keterangan: 'Kek span, coklat, marble, cheesecake & cupcake' },
  { id: 'roti', nama: 'Roti & donat', keterangan: 'Doh yis — uli, naik, bakar. Roti sandwic, bun, cinnamon roll & donat' },
  { id: 'pastri', nama: 'Pastri, brownies & muffin', keterangan: 'Pai, tart telur, scone, brownies & muffin' },
  { id: 'biskut-raya', nama: 'Biskut raya', keterangan: 'Biskut balang — buat 2 minggu sebelum raya' }
];
/** Fasa 22: cip lauk harian di halaman Melayu (resepi dari semua kategori yang bertanda jenisLauk). */
export const JENIS_LAUK: { id: import('./types').JenisLauk; nama: string; keterangan: string }[] = [
  { id: 'ayam', nama: 'Ayam', keterangan: 'Goreng, masak merah, masak lemak, kicap & rendang' },
  { id: 'daging', nama: 'Daging & kambing', keterangan: 'Masak hitam, cili api, lada hitam, kurma & rendang' },
  { id: 'ikan', nama: 'Ikan', keterangan: 'Goreng, bakar, asam pedas, masak lemak & singgang' },
  { id: 'udang', nama: 'Udang', keterangan: 'Masak lemak, sambal, masak merah & goreng berempah' },
  { id: 'sotong', nama: 'Sotong', keterangan: 'Sambal, masak hitam, kicap, masak lemak & sotong sumbat' },
  { id: 'ketam-kerang', nama: 'Ketam & kerang', keterangan: 'Ketam, lala & kerang — masak cili, masak lemak & rebus' },
  { id: 'sup-gulai', nama: 'Sup, gulai & kari', keterangan: 'Lauk berkuah: sup daging, sup ekor, gulai ayam, kari ikan' },
  { id: 'sayur', nama: 'Sayur', keterangan: 'Lauk sayur harian — goreng, masak lemak & lodeh' },
  { id: 'telur', nama: 'Telur, tauhu & tempe', keterangan: 'Lauk murah & cepat — sambal telur, tauhu sumbat, tempe' }
];
export const JENIS_KUIH: { id: import('./types').JenisKuih; nama: string; keterangan: string }[] = [
  { id: 'kukus', nama: 'Kuih kukus', keterangan: 'Lapis, talam, lompang, kosui & apam — kukus dalam loyang atau cawan kecil' },
  { id: 'goreng', nama: 'Kuih goreng', keterangan: 'Keria, kuih bom, cekodok, donut & kuih dadar di kuali' },
  { id: 'bakar', nama: 'Bakar & bingka', keterangan: 'Kuih bakar, bingka, bahulu & kuih cara — guna ketuhar atau acuan' },
  { id: 'pulut', nama: 'Pulut & lepat', keterangan: 'Seri muka, onde-onde, lepat, pulut inti, wajik & koci' },
  { id: 'berlauk', nama: 'Kuih berlauk', keterangan: 'Kuih masin: karipap, cucur, popia, pau & roti jala' }
];
export const JENIS_SOS: { id: import('./types').JenisSos; nama: string; keterangan: string }[] = [
  { id: 'sos', nama: 'Sos', keterangan: 'Untuk cicah, sapu & masak — tahan seminggu dalam peti sejuk' },
  { id: 'dressing', nama: 'Dressing salad', keterangan: 'Kacau atau goncang dalam balang — siap 5 minit' }
];
