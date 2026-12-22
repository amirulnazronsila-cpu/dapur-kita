import type { Simpan } from './types';

// Cara simpan untuk resepi sedia ada yang sesuai dimasak lebih dan disimpan.
// Anggaran berhati-hati: peti sejuk 4°C, peti beku -18°C. Jika ragu, buang.
// Resepi baharu menulis `simpan` terus dalam datanya sendiri.

const LAUK: Simpan = { peti: 3, beku: 8, panaskan: 'Cairkan dalam peti sejuk semalaman. Panaskan dalam periuk sampai mendidih.' };
const KUAH_SANTAN: Simpan = { peti: 3, beku: 8, panaskan: 'Cairkan dalam peti semalaman. Panaskan perlahan sambil dikacau — santan mungkin pecah sedikit, tetap selamat.' };
const IKAN: Simpan = { peti: 2, beku: 4, panaskan: 'Panaskan perlahan sampai mendidih; jangan kacau kuat supaya ikan tidak hancur.' };
const SUP: Simpan = { peti: 3, beku: 12, panaskan: 'Cairkan dan didihkan semula. Sayur hijau masukkan baru.', nota: 'Bekukan kuah sup sahaja; kentang & sayur hijau lembik selepas beku.' };

// Untuk resepi lama yang dilengkapkan pada Disember 2026.
const NASI: Simpan = { peti: 1, beku: 4, panaskan: 'Percik sedikit air, panaskan sampai berasap panas. Panaskan sekali sahaja.', nota: 'Sejukkan cepat dan masuk peti dalam 1 jam.' };
const GORENG: Simpan = { peti: 2, beku: 4, panaskan: 'Air fryer 180°C 5 minit supaya rangup semula.' };
const TUMIS: Simpan = { peti: 3, beku: 8, panaskan: 'Cairkan dalam peti semalaman. Panaskan dalam kuali dengan sesudu air sampai berasap.' };
const IKAN_SEKALI: Simpan = { peti: 2, beku: 0, panaskan: 'Kukus 5 minit sampai panas berasap.', nota: 'Paling sedap dimakan terus; ikan jadi kering jika dipanaskan lama.' };
const SAYUR: Simpan = { peti: 1, beku: 0, panaskan: 'Panaskan cepat dalam kuali, sekali sahaja.', nota: 'Sayur hijau layu dan hilang rasa — masak secukupnya untuk sekali makan.' };
const MI: Simpan = { peti: 1, beku: 0, panaskan: 'Kuali panas dengan sesudu air sampai berasap.', nota: 'Mi kembang dan mudah putus selepas disimpan.' };
const SEGERA: Simpan = { peti: 0, beku: 0, nota: 'Makan sebaik siap — tidak sesuai disimpan.' };
const BALANG: Simpan = { bilik: '3–4 minggu', peti: 0, beku: 8, nota: 'Sejukkan sepenuhnya, balang kedap udara. Dari peti beku: biar cair dalam bekas bertutup supaya tidak lembap.' };
const BALANG_SAHAJA: Simpan = { bilik: '3–4 minggu', peti: 0, beku: 0, nota: 'Sejukkan sepenuhnya, simpan dalam balang kedap udara. Lembap = lembik.' };
const PURI: Simpan = { peti: 2, beku: 4, panaskan: 'Cairkan dalam peti semalaman. Panaskan sampai berasap, kacau, sejukkan dan uji suhu sebelum suap.', nota: 'Bekukan dalam acuan ais bertutup SEBELUM dicampur susu. Campur susu ibu atau formula ketika hidang. Buang baki yang sudah disuap.' };
const BAYI: Simpan = { peti: 1, beku: 4, panaskan: 'Cairkan dalam peti semalaman. Panaskan sampai berasap, kacau, sejukkan dan uji suhu sebelum suap.', nota: 'Masuk peti dalam 1 jam, atau bekukan dalam acuan ais bertutup. Panaskan sekali sahaja dan buang baki yang sudah disuap.' };
const KOPI: Simpan = { peti: 1, beku: 0, nota: 'Paling sedap diminum terus. Kopi pekat tanpa susu tahan 3 hari dalam peti — tambah susu ketika hidang.' };
const TEH: Simpan = { peti: 1, beku: 0, nota: 'Paling sedap diminum terus. Teh pekat tanpa susu tahan 2 hari dalam peti — tambah susu ketika hidang.' };
const LAKSA: Simpan = { peti: 2, beku: 8, panaskan: 'Didihkan kuah sampai berasap. Celur mi dan hiris ulam baru.', nota: 'Bekukan kuah sahaja, tanpa mi, telur dan ulam.' };
const BAKAR: Simpan = { peti: 3, beku: 8, panaskan: 'Air fryer 180°C 5 minit atau kuali panas.', nota: 'Boleh dibekukan mentah selepas diperap atau dibentuk. Tzatziki dan sayur jangan dibekukan.' };
const INTI_MEXICO: Simpan = { peti: 3, beku: 8, panaskan: 'Panaskan inti dalam kuali sampai berasap; hangatkan tortilla berasingan.', nota: 'Simpan inti sahaja. Salad, salsa dan krim disediakan baru.' };
const MINUM_SEGERA: Simpan = { peti: 0, beku: 0, nota: 'Minum sebaik siap — ais cair dan rasanya jadi tawar.' };

export const SIMPAN: Record<string, Simpan> = {
  'rendang-daging': { peti: 5, beku: 12, panaskan: 'Panaskan perlahan dalam kuali dengan 2–3 sudu air sampai berminyak semula.', nota: 'Rendang kering makin sedap hari kedua. Guna sudu kering setiap kali ambil.' },
  'rendang-tok': { peti: 5, beku: 12, panaskan: 'Panaskan perlahan dalam kuali dengan sedikit air.', nota: 'Makin kering, makin tahan.' },
  'rendang-ayam': { peti: 4, beku: 12, panaskan: 'Panaskan perlahan dalam kuali dengan sedikit air.' },
  'ayam-masak-merah': LAUK,
  'kari-ayam-mamak': KUAH_SANTAN,
  'kurma-ayam': KUAH_SANTAN,
  'kuah-dal': { peti: 3, beku: 12, panaskan: 'Dal memekat dalam peti — tambah air panas, kacau sampai mendidih.' },
  'daging-masak-kicap': LAUK,
  'ayam-masak-halia': LAUK,
  'ayam-pongteh': LAUK,
  'gulai-kawah': KUAH_SANTAN,
  'sup-tulang': SUP,
  'sup-ayam': SUP,
  'sup-daging-lada-hitam': SUP,
  'sup-bebola-ayam': SUP,
  'serunding-daging': { peti: 30, beku: 24, panaskan: 'Makan terus. Simpan dalam balang kedap.', nota: 'Tahan 2–3 minggu di suhu bilik jika benar-benar kering.' },
  'asam-pedas-ikan': IKAN,
  'spaghetti-bolognese': { peti: 3, beku: 12, panaskan: 'Bekukan sos sahaja. Rebus spageti baru.', nota: 'Sos bolognese antara masakan paling sesuai untuk masak borong.' },
  'kuah-kacang': { peti: 5, beku: 12, panaskan: 'Tambah sedikit air, panaskan sambil dikacau supaya tidak hangus di dasar.' },
  'sambal-goreng-jawa': { peti: 3, beku: 0, panaskan: 'Panaskan dalam kuali.', nota: 'Kentang dan tempe tidak sedap selepas dibekukan.' },
  'telur-masak-kicap': { peti: 2, beku: 0, panaskan: 'Panaskan dalam kuali dengan kuahnya.', nota: 'Telur rebus jadi getah selepas beku.' },
  'karipap-kentang': { peti: 2, beku: 12, panaskan: 'Bekukan karipap mentah atas dulang. Goreng terus dari beku, api sederhana-perlahan, 8–10 minit.' },
  'pau-ayam': { peti: 3, beku: 8, panaskan: 'Kukus terus dari beku 12–15 minit.' },
  'siu-mai-ayam': { peti: 1, beku: 8, panaskan: 'Bekukan mentah. Kukus terus dari beku 12 minit sampai isi masak penuh.' },
  'nuget-ayam': { peti: 3, beku: 12, panaskan: 'Bekukan mentah selepas disalut. Air fryer dari beku 190°C, 12 minit.' },
  'murtabak-ayam': { peti: 2, beku: 8, panaskan: 'Inti boleh dibekukan berasingan. Murtabak siap: panaskan atas kuali kering.' },
  'ayam-katsu-kari': { peti: 3, beku: 8, panaskan: 'Bekukan sos kari sahaja. Ayam katsu bekukan mentah bersalut, masak baru.' },
  'muffin-pisang': { peti: 5, beku: 12, panaskan: 'Dari beku: biar 1 jam di suhu bilik atau microwave 20 saat.' },
  'kek-batik': { peti: 7, beku: 8, panaskan: 'Makan sejuk dari peti.' },
  'puding-roti': { peti: 3, beku: 0, panaskan: 'Makan sejuk atau microwave 30 saat.' },
  'nasi-lemak': { peti: 1, beku: 4, panaskan: 'Percik sedikit air, kukus atau microwave sampai berasap panas.', nota: 'Nasi santan cepat basi — sejukkan dalam 1 jam dan masuk peti.' },
  'bubur-kacang-hijau': { peti: 3, beku: 8, panaskan: 'Tambah air, panaskan sambil dikacau.' },
  'mee-rebus': { peti: 3, beku: 8, panaskan: 'Bekukan kuah sahaja. Celur mi dan sediakan hiasan baru.' },

  // Melayu
  'sayur-lemak-labu': { peti: 2, beku: 0, panaskan: 'Panaskan perlahan sambil dikacau; jangan mendidih kuat supaya santan tidak pecah.', nota: 'Labu menjadi lembik — sedap juga dilenyek.' },
  'nasi-goreng-kampung': NASI,
  'ikan-goreng-kunyit': { peti: 2, beku: 4, panaskan: 'Air fryer 180°C 5 minit supaya rangup semula.', nota: 'Ikan yang sudah dilumur kunyit boleh dibekukan mentah dan digoreng selepas dicairkan dalam peti.' },

  // Ramadan & Raya
  'oat-kurma-semalaman': { peti: 2, beku: 0, panaskan: 'Makan sejuk terus dari peti.', nota: 'Hiris pisang ketika hendak makan supaya tidak hitam.' },
  'milkshake-kurma': { peti: 1, beku: 0, nota: 'Goncang semula sebelum minum. Untuk sahur, sediakan malam tadi tanpa ais.' },
  'bubur-lambuk': { peti: 2, beku: 4, panaskan: 'Bubur memekat — tambah air panas, kacau sampai mendidih.', nota: 'Bahagi ke bekas cetek supaya cepat sejuk dan masuk peti dalam 1 jam.' },
  'popia-goreng': { peti: 1, beku: 4, panaskan: 'Goreng terus dari beku, api sederhana, 6–8 minit. Yang sudah digoreng: air fryer 180°C 5 minit.', nota: 'Bekukan mentah: susun atas dulang 2 jam, baru masuk beg.' },
  'roti-john': { peti: 1, beku: 0, panaskan: 'Kuali kering, api kecil, sampai telur dan daging panas berasap.', nota: 'Inti daging sahaja tahan 2 hari — masak dengan telur dan roti ketika hendak makan.' },
  'tepung-pelita': { peti: 2, beku: 0, panaskan: 'Makan sejuk terus dari peti.', nota: 'Lapisan santan cepat basi — jangan tinggal di suhu bilik lebih 2 jam.' },
  'kuih-koci': { peti: 3, beku: 4, panaskan: 'Kukus 5–8 minit sampai lembut semula.', nota: 'Suhu bilik sehari sahaja kerana ada kelapa.' },
  'sirap-bandung': { peti: 1, beku: 0, nota: 'Sirap pekat tanpa susu tahan 2–3 minggu dalam botol bersih di peti. Tambah susu ketika hidang.' },
  'air-mata-kucing': { peti: 3, beku: 0, panaskan: 'Minum sejuk, atau panaskan perlahan.' },
  'nasi-impit': { peti: 2, beku: 0, panaskan: 'Kukus 10 minit sampai panas dan lembut semula.', nota: 'Balut rapat supaya tidak kering. Jangan tinggal di suhu bilik lebih 2 jam — termasuk ketika rumah terbuka.' },
  'lontong': { peti: 2, beku: 0, panaskan: 'Didihkan kuah perlahan; kukus nasi impit berasingan.', nota: 'Simpan kuah dan nasi impit berasingan. Rempah tumis boleh dibekukan 2 bulan.' },
  'nasi-minyak': NASI,
  'tart-nenas': { bilik: '3–4 minggu', peti: 0, beku: 8, nota: 'Balang kedap udara. Jem nenas sahaja tahan 2 minggu dalam peti atau 3 bulan beku.' },
  'biskut-semperit': BALANG,
  'biskut-makmur': BALANG_SAHAJA,
  'biskut-dahlia': BALANG,
  'kuih-bangkit': BALANG_SAHAJA,
  'biskut-suji': BALANG,
  'biskut-mazola': BALANG,
  'biskut-cip-coklat': BALANG,
  'biskut-batang-buruk': BALANG_SAHAJA,
  'biskut-nestum': BALANG,
  'biskut-mentega-susu': BALANG,
  'biskut-kacang-tanah': BALANG,
  'cornflakes-madu': { bilik: '2–3 minggu', peti: 0, beku: 0, nota: 'Balang kedap udara. Jika lembik, bakar semula 150°C 5 minit.' },
  'almond-london': { bilik: '2–3 minggu', peti: 0, beku: 0, nota: 'Simpan di tempat sejuk supaya coklat tidak cair. Jika cuaca panas, balang kedap dalam peti — keluarkan 10 minit awal.' },
  'biskut-coklat-badam': { bilik: '3 minggu', peti: 0, beku: 0, nota: 'Simpan di tempat sejuk supaya coklat tidak cair, dalam balang kedap udara.' },
  'kuih-bahulu': { bilik: '1–2 minggu', peti: 0, beku: 8, panaskan: 'Bakar 150°C 3 minit supaya rangup semula.', nota: 'Balang kedap udara, selepas sejuk sepenuhnya.' },
  'daging-bakar-air-asam': { peti: 3, beku: 8, panaskan: 'Panaskan sekejap dalam kuali supaya daging tidak liat.', nota: 'Simpan air asam berasingan: 2 hari dalam peti, tidak sesuai dibekukan.' },

  // Berpantang
  'sup-ikan-haruan': IKAN,
  'ikan-kukus-halia': IKAN_SEKALI,
  'ikan-bakar-kunyit': IKAN_SEKALI,
  'ikan-masak-kicap-halia': IKAN,
  'hati-ayam-kicap': { peti: 2, beku: 4, panaskan: 'Panaskan perlahan dengan sedikit air sampai berasap — api kuat menjadikan hati keras.' },
  'bayam-masak-air': SAYUR,
  'sawi-tumis-halia': SAYUR,
  'telur-dadar-halia': { peti: 1, beku: 0, panaskan: 'Kuali kering, api kecil, sampai panas berasap.', nota: 'Lebih baik dimasak baru — 5 minit sahaja.' },
  'bubur-nasi-ikan-halia': { peti: 1, beku: 4, panaskan: 'Tambah air panas, kacau sampai mendidih.', nota: 'Masuk peti dalam 1 jam. Bekukan bubur tanpa ikan; masukkan ikan segar ketika memanaskan.' },
  'sup-sayur-campur': SUP,
  'air-halia-kurma': { peti: 3, beku: 0, panaskan: 'Panaskan dan minum suam.', nota: 'Simpan tanpa madu; tambah madu selepas air suam.' },

  // Bayi & anak
  'puri-labu': PURI,
  'puri-ubi-keledek': PURI,
  'puri-epal': PURI,
  'bubur-nasi-pertama': BAYI,
  'puri-labu-telur': BAYI,
  'lenyek-ikan-kentang': BAYI,
  'bubur-daging-lobak': BAYI,
  'bubur-ikan-bayam': BAYI,
  'bubur-udang-labu': BAYI,
  'bubur-nasi-ayam-labu': BAYI,
  'lenyek-kentang-ayam': BAYI,
  'puri-avokado-pisang': { peti: 0, beku: 0, nota: 'Lenyek baru setiap kali — avokado dan pisang cepat hitam. Ambil secebis sahaja; baki buah untuk ibu dan ayah.' },
  'bubur-oat-kacang': { peti: 1, beku: 0, panaskan: 'Tambah air, panaskan sampai berasap, kacau dan sejukkan.', nota: 'Buang baki yang sudah disuap.' },
  'yogurt-pisang': { peti: 0, beku: 0, nota: 'Campur baru setiap kali. Cedok yogurt ke mangkuk dahulu — jangan suap terus dari bekas.' },
  'tauhu-bayam-lenyek': { peti: 1, beku: 0, panaskan: 'Panaskan sampai berasap, kacau dan sejukkan.', nota: 'Bayam paling baik dimakan hari yang sama. Buang baki yang sudah disuap.' },
  'jejari-sayur-kukus': { peti: 2, beku: 4, panaskan: 'Kukus 3–5 minit sampai panas dan lembut, kemudian sejukkan.', nota: 'Pastikan masih cukup lembut untuk dipicit dengan jari.' },
  'pancake-pisang': { peti: 2, beku: 4, panaskan: 'Microwave 20 saat atau kuali kering. Sejukkan sebelum diberi.', nota: 'Bekukan berselang kertas pembakar — mudah ambil sekeping.' },
  'telur-dadar-sayur': { peti: 1, beku: 0, panaskan: 'Panaskan sampai berasap, kemudian sejukkan.' },
  'roti-telur-jari': { peti: 1, beku: 4, panaskan: 'Pembakar roti atau kuali kering sampai panas di tengah.', nota: 'Bekukan berselang kertas pembakar.' },
  'mi-sup-ayam': { peti: 2, beku: 8, panaskan: 'Didihkan sup, celur mi baru.', nota: 'Bekukan sup dan ayam sahaja, tanpa mi dan sayur.' },
  'ayam-goreng-madu': { peti: 2, beku: 4, panaskan: 'Air fryer 180°C 4 minit atau kuali dengan sesudu air.' },
  'bihun-goreng-anak': MI,
  'sandwich-telur': { peti: 1, beku: 0, panaskan: 'Makan sejuk.', nota: 'Simpan inti telur berasingan dan sapu ketika hendak makan. Untuk bekal, wajib ais pek.' },

  // Kuih & pencuci mulut
  'seri-muka': { peti: 3, beku: 0, panaskan: 'Kukus 5–8 minit supaya pulut lembut semula.', nota: 'Suhu bilik sehari sahaja — ada santan dan telur.' },
  'kuih-lapis': { peti: 3, beku: 0, panaskan: 'Kukus 5 minit dan sejukkan supaya kenyal semula.', nota: 'Balut rapat supaya permukaan tidak kering.' },
  'onde-onde': { peti: 1, beku: 4, panaskan: 'Rebus terus dari beku sampai timbul, kemudian golek dalam kelapa.', nota: 'Bekukan yang belum direbus. Yang sudah siap, makan hari yang sama.' },
  'kuih-ketayap': { peti: 2, beku: 0, panaskan: 'Kukus 3 minit atau makan sejuk.', nota: 'Inti kelapa sahaja tahan 1 minggu dalam peti atau 2 bulan beku.' },
  'cucur-udang': GORENG,
  'bingka-ubi-kayu': { peti: 4, beku: 4, panaskan: 'Kukus atau microwave sampai suam.', nota: 'Potong dan balut satu-satu sebelum dibekukan.' },
  'apam-balik': { peti: 1, beku: 4, panaskan: 'Kuali kering, api kecil, 2–3 minit supaya tepi rangup semula.' },
  'pengat-pisang': { peti: 2, beku: 0, panaskan: 'Panaskan perlahan sambil dikacau; jangan mendidih kuat.' },
  'sago-gula-melaka': { peti: 2, beku: 0, panaskan: 'Makan sejuk.', nota: 'Simpan sagu, santan dan sirap berasingan. Sirap gula melaka tahan 2 minggu dalam peti.' },
  'bubur-cha-cha': { peti: 2, beku: 0, panaskan: 'Panaskan perlahan, tambah sedikit air jika sagu memekat.' },
  'cendol': { peti: 2, beku: 0, panaskan: 'Makan sejuk dengan ais.', nota: 'Rendam cendol dalam air sejuk, tukar air setiap hari. Santan dan sirap berasingan; santan guna dalam sehari.' },
  'agar-agar-santan': { peti: 3, beku: 0, panaskan: 'Makan sejuk.', nota: 'Agar-agar berair jika dibekukan.' },

  // Mamak & India
  'roti-canai': { peti: 1, beku: 8, panaskan: 'Kuali kering terus dari beku, 2 minit setiap sisi, kemudian tepuk supaya berlapis.', nota: 'Bekukan roti separuh masak berselang plastik. Doh berminyak tahan 2 hari dalam peti.' },
  'mi-goreng-mamak': MI,
  'nasi-briyani-ayam': NASI,
  'thosai': { peti: 3, beku: 0, panaskan: 'Bakar thosai baru dari adunan yang disimpan.', nota: 'Tempoh ini untuk adunan. Chutney kelapa tahan sehari sahaja.' },
  'capati': { peti: 2, beku: 8, panaskan: 'Kuali kering 30 saat setiap sisi.', nota: 'Bekukan berselang kertas pembakar.' },
  'kari-kepala-ikan': IKAN,
  'rojak-mamak': { peti: 1, beku: 0, panaskan: 'Garingkan cucur dan tauhu dalam air fryer.', nota: 'Kuah kacang sahaja tahan 5 hari dalam peti atau 2 bulan beku. Hiris sayur ketika hendak makan.' },
  'teh-tarik': TEH,

  // Cina halal
  'nasi-ayam-hainan': { peti: 1, beku: 4, panaskan: 'Percik air pada nasi, panaskan sampai berasap. Panaskan ayam sampai panas di tengah.', nota: 'Simpan berasingan: ayam dan sup tahan 2 hari; nasi 1 hari.' },
  'char-kuey-teow': MI,
  'kuey-teow-sup-ayam': { peti: 2, beku: 8, panaskan: 'Didihkan sup, celur kuey teow baru.', nota: 'Bekukan sup sahaja.' },
  'ayam-kung-pao': TUMIS,
  'sup-wantan': { peti: 1, beku: 8, panaskan: 'Rebus wantan terus dari beku, tambah 2 minit.', nota: 'Bekukan wantan mentah atas dulang, kemudian masuk beg.' },
  'nasi-goreng-cina': NASI,
  'ayam-masam-manis': { peti: 2, beku: 4, panaskan: 'Garingkan ayam dalam air fryer 180°C 5 minit, kemudian gaul dengan sos panas.', nota: 'Simpan ayam dan sos berasingan supaya tidak lembik.' },
  'yong-tau-foo': { peti: 2, beku: 0, panaskan: 'Didihkan sup sampai inti panas berasap.', nota: 'Bebola ikan sahaja boleh dibekukan mentah 1 bulan; tauhu dan sayur tidak sesuai.' },
  'sayur-campur-sos-tiram': SAYUR,
  'telur-tomato': { peti: 2, beku: 0, panaskan: 'Panaskan perlahan sampai berasap.' },

  // Negeri
  'laksa-perlis': LAKSA,
  'asam-laksa-penang': LAKSA,
  'laksa-johor': LAKSA,
  'laksa-sarawak': LAKSA,
  'nasi-daging-kedah': { peti: 1, beku: 4, panaskan: 'Percik air pada nasi dan panaskan sampai berasap; panaskan daging dengan sedikit kuah.', nota: 'Daging berkuah berasingan tahan 3 hari. Air asam: 2 hari dalam peti, jangan dibekukan.' },
  'satay-ayam': { peti: 2, beku: 8, panaskan: 'Cairkan dalam peti semalaman, terus bakar.', nota: 'Bekukan ayam yang sudah diperap tetapi belum dibakar. Kuah kacang tahan 5 hari dalam peti atau 3 bulan beku.' },
  'masak-lemak-cili-api': KUAH_SANTAN,
  'gulai-tempoyak-patin': IKAN,
  'nasi-dagang': { peti: 1, beku: 4, panaskan: 'Kukus nasi 10 minit; panaskan gulai sampai mendidih.', nota: 'Nasi bersantan cepat basi — masuk peti dalam 1 jam. Gulai ikan berasingan tahan 2 hari.' },
  'nasi-kerabu': { peti: 1, beku: 0, panaskan: 'Panaskan nasi dan ikan sahaja.', nota: 'Simpan setiap bahagian berasingan. Hiris ulam ketika hendak makan.' },
  'ayam-percik': { peti: 3, beku: 8, panaskan: 'Bungkus kerajang, ketuhar 170°C 12 minit, kemudian sapu baki kuah.' },
  'hinava': { peti: 0, beku: 0, nota: 'Ikan tidak dimasak dengan api — makan terus selepas disediakan dan buang bakinya.' },
  'ayam-pansuh': { peti: 3, beku: 8, panaskan: 'Panaskan bersama kuahnya sampai mendidih.' },

  // Thai
  'tomyam-campur': { peti: 2, beku: 8, panaskan: 'Didihkan kuah, masukkan makanan laut dan sayur segar.', nota: 'Bekukan kuah sahaja — udang dan sotong jadi liat.' },
  'nasi-goreng-tomyam': NASI,
  'nasi-goreng-pattaya': { peti: 1, beku: 4, panaskan: 'Panaskan nasi sampai berasap, dadar telur baru.', nota: 'Simpan nasi sahaja. Masuk peti dalam 1 jam.' },
  'ayam-paprik': TUMIS,
  'kailan-ikan-masin': SAYUR,
  'nasi-daging-merah': { peti: 3, beku: 8, panaskan: 'Panaskan daging dan kuah sampai mendidih. Masak nasi dan telur baru.', nota: 'Tempoh ini untuk daging dan kuah sahaja; nasi 1 hari.' },
  'telur-bistik': { peti: 2, beku: 0, panaskan: 'Panaskan kuah dahulu, masukkan telur sekejap.' },
  'ayam-kra-pao': TUMIS,
  'somtam': { peti: 0, beku: 0, nota: 'Makan sebaik ditumbuk — betik berair dan lembik. Kuahnya sahaja tahan 3 hari dalam peti.' },
  'siakap-stim-limau': IKAN_SEKALI,
  'pad-thai-ayam': MI,
  'pulut-mangga': { peti: 1, beku: 0, panaskan: 'Kukus pulut 8 minit sampai lembut dan panas.', nota: 'Simpan pulut, santan dan mangga berasingan. Jangan tinggal di suhu bilik lebih 2 jam.' },

  // Jepun, Korea & anime
  'ayam-teriyaki': TUMIS,
  'oyakodon': { peti: 1, beku: 0, panaskan: 'Panaskan sampai telur dan ayam berasap panas.', nota: 'Rebusan ayam dan bawang tanpa telur tahan 3 hari — pecahkan telur ketika memanaskan.' },
  'gyudon': { peti: 3, beku: 8, panaskan: 'Panaskan daging sampai mendidih. Masak nasi baru.', nota: 'Tempoh ini untuk daging sahaja; nasi 1 hari.' },
  'ramen-ayam': { peti: 3, beku: 12, panaskan: 'Didihkan sup, rebus mi baru.', nota: 'Bekukan sup sahaja.' },
  'tamagoyaki': { peti: 2, beku: 0, panaskan: 'Makan sejuk atau microwave 20 saat.' },
  'onigiri-tuna': { peti: 1, beku: 0, panaskan: 'Microwave sampai nasi lembut dan panas.', nota: 'Balut rapat dan pakai nori ketika hendak makan. Jangan tinggal di suhu bilik lebih 2 jam.' },
  'sup-miso': { peti: 2, beku: 0, panaskan: 'Panaskan perlahan tanpa mendidih kuat supaya bau miso kekal.' },
  'ebi-tempura': { peti: 1, beku: 0, panaskan: 'Air fryer 190°C 4 minit.', nota: 'Tidak akan serangup baru. Kuah cicah tahan 3 hari dalam peti.' },
  'yakisoba-ayam': MI,
  'chawanmushi': { peti: 1, beku: 0, panaskan: 'Kukus api kecil 5–8 minit sampai panas berasap.' },
  'bibimbap': { peti: 1, beku: 0, panaskan: 'Panaskan nasi dan daging sampai berasap; goreng telur baru.', nota: 'Simpan berasingan: sayur dan daging tahan 2 hari, nasi 1 hari.' },
  'tteokbokki': { peti: 2, beku: 0, panaskan: 'Panaskan dengan sedikit air sampai kek beras lembut semula.' },
  'katsudon-ayam': { peti: 1, beku: 4, panaskan: 'Garingkan ayam katsu dalam air fryer, kemudian masak dengan telur baru.', nota: 'Bekukan ayam bersalut mentah sahaja; goreng selepas dicairkan dalam peti.' },
  'omurice': { peti: 1, beku: 4, panaskan: 'Panaskan nasi sampai berasap, dadar telur baru.', nota: 'Simpan nasi sahaja. Masuk peti dalam 1 jam.' },
  'bacon-telur-howl': SEGERA,
  'ramen-ponyo': SEGERA,
  'okonomiyaki': { peti: 2, beku: 4, panaskan: 'Kuali kering bertutup 3 minit setiap sisi.', nota: 'Sapu sos dan mayonis selepas dipanaskan.' },
  'hanami-dango': { peti: 1, beku: 0, panaskan: 'Celup dalam air panas 1–2 minit supaya lembut semula.', nota: 'Dango mengeras dalam peti — paling sedap hari yang sama.' },

  // Barat, Eropah, Greek, Turki & Mexico
  'kentang-goreng': { peti: 1, beku: 8, panaskan: 'Goreng kedua terus dari beku, atau air fryer 200°C 12 minit.', nota: 'Bekukan selepas gorengan pertama: susun atas dulang 2 jam, baru masuk beg.' },
  'chicken-chop': { peti: 3, beku: 8, panaskan: 'Air fryer 180°C 6 minit; panaskan sos berasingan.', nota: 'Ayam yang diperap mentah juga boleh dibekukan 2 bulan.' },
  'fish-and-chips': { peti: 1, beku: 0, panaskan: 'Air fryer 190°C 6 minit.', nota: 'Salutan jadi lembik — paling sedap dimakan terus.' },
  'aglio-olio-udang': MI,
  'carbonara-ayam': { peti: 2, beku: 0, panaskan: 'Api kecil dengan sedikit susu, kacau sampai panas berasap.', nota: 'Sos krim berpecah jika dibekukan.' },
  'burger-daging': { peti: 2, beku: 12, panaskan: 'Cairkan patty dalam peti, kemudian masak sampai tiada warna merah jambu di tengah.', nota: 'Bekukan patty mentah berselang kertas pembakar. Patty masak tahan 2 hari; pasang burger ketika hendak makan.' },
  'sup-cendawan': { peti: 3, beku: 8, panaskan: 'Panaskan perlahan sambil dikacau; tambah susu jika pekat.', nota: 'Lebih licin jika dibekukan sebelum krim atau susu dimasukkan.' },
  'mac-and-cheese': { peti: 3, beku: 8, panaskan: 'Ketuhar 170°C 15 minit dengan sedikit susu, bertutup kerajang.' },
  'lamb-chop': { peti: 2, beku: 8, panaskan: 'Ketuhar 160°C 8 minit supaya tidak kering.', nota: 'Paling elok dibekukan mentah selepas diperap.' },
  'risotto-cendawan': { peti: 1, beku: 0, panaskan: 'Tambah stok panas, kacau sampai berasap.', nota: 'Sejukkan dan masuk peti dalam 1 jam. Baki sedap dijadikan bebola goreng.' },
  'ayam-parmigiana': { peti: 3, beku: 8, panaskan: 'Ketuhar 180°C 12–15 minit supaya salutan garing.', nota: 'Bekukan ayam bersalut dan sos berasingan.' },
  'crepe': { peti: 2, beku: 4, panaskan: 'Kuali kering 30 saat setiap sisi.', nota: 'Bekukan berselang kertas pembakar, tanpa inti.' },
  'ratatouille': { peti: 4, beku: 12, panaskan: 'Panaskan perlahan sampai mendidih.', nota: 'Lebih sedap hari kedua.' },
  'paella-ayam-makanan-laut': { peti: 1, beku: 0, panaskan: 'Percik stok, panaskan bertutup sampai berasap.', nota: 'Masuk peti dalam 1 jam. Buang kerang yang tidak terbuka.' },
  'souvlaki-ayam': BAKAR,
  'kofte-kebab': BAKAR,
  'menemen': { peti: 1, beku: 0, panaskan: 'Panaskan perlahan sampai telur berasap.', nota: 'Tumisan tomato tanpa telur tahan 3 hari — tambah telur baru.' },
  'taco-ayam': INTI_MEXICO,
  'fajita-daging': INTI_MEXICO,
  'quesadilla-ayam': { peti: 2, beku: 4, panaskan: 'Kuali kering, api kecil, sampai keju cair.', nota: 'Bekukan berselang kertas pembakar.' },
  'nachos-guacamole': { peti: 1, beku: 0, nota: 'Guacamole cepat perang — tekan plastik terus pada permukaannya. Salsa tahan 3 hari; cip rangup 1 minggu dalam bekas kedap.' },
  'churros': { peti: 1, beku: 4, panaskan: 'Goreng terus dari beku, tambah 1–2 minit.', nota: 'Bekukan doh mentah yang sudah dipaip. Sos coklat tahan 5 hari dalam peti.' },

  // Minuman
  'kopi-susu-vietnam': KOPI,
  'kopi-susu-kopitiam': KOPI,
  'kopi-ais': KOPI,
  'cham-kopi-teh': KOPI,
  'teh-halia': TEH,
  'teh-susu-thai': TEH,
  'kopi-dalgona': { peti: 2, beku: 0, nota: 'Tempoh ini untuk buih kopi dalam bekas bertutup; pukul semula sebelum guna. Tuang atas susu segar ketika hidang.' },
  'latte-ais-rumah': { peti: 1, beku: 0, nota: 'Sirap gula melaka tahan 2 minggu dalam peti. Bancuh kopi dan susu ketika hendak minum.' },
  'teh-c-special': { peti: 1, beku: 0, nota: 'Sirap gula melaka tahan 2 minggu dalam peti; teh tanpa susu 2 hari. Susun lapisan ketika hidang.' },
  'teh-hijau-madu-limau': { peti: 1, beku: 0, nota: 'Simpan tanpa ais dan pudina. Teh jadi pahit jika terlalu lama.' },
  'milkshake-strawberi': MINUM_SEGERA,
  'air-limau-asam-boi': { peti: 1, beku: 0, nota: 'Simpan tanpa ais; buang kulit limau supaya tidak pahit.' },
  'cincau-susu-soya': { peti: 1, beku: 0, nota: 'Cincau sahaja tahan 3 hari dalam peti, direndam air bersih. Campur soya ketika hidang.' },
  'sirap-selasih-ais': { peti: 2, beku: 0, nota: 'Simpan tanpa ais. Biji selasih mengembang lagi — kacau dahulu sebelum minum.' },
  'milo-ais-dinosaur': MINUM_SEGERA,
  'coklat-panas': { peti: 1, beku: 0, panaskan: 'Panaskan perlahan sambil dikacau; jangan mendidih.' },
  'susu-kunyit-madu': { peti: 1, beku: 0, panaskan: 'Panaskan perlahan, tapis semula.', nota: 'Simpan tanpa madu; tambah madu selepas suam.' }
};
