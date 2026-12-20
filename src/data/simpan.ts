import type { Simpan } from './types';

// Cara simpan untuk resepi sedia ada yang sesuai dimasak lebih dan disimpan.
// Anggaran berhati-hati: peti sejuk 4°C, peti beku -18°C. Jika ragu, buang.
// Resepi baharu menulis `simpan` terus dalam datanya sendiri.

const LAUK: Simpan = { peti: 3, beku: 8, panaskan: 'Cairkan dalam peti sejuk semalaman. Panaskan dalam periuk sampai mendidih.' };
const KUAH_SANTAN: Simpan = { peti: 3, beku: 8, panaskan: 'Cairkan dalam peti semalaman. Panaskan perlahan sambil dikacau — santan mungkin pecah sedikit, tetap selamat.' };
const IKAN: Simpan = { peti: 2, beku: 4, panaskan: 'Panaskan perlahan sampai mendidih; jangan kacau kuat supaya ikan tidak hancur.' };
const SUP: Simpan = { peti: 3, beku: 12, panaskan: 'Cairkan dan didihkan semula. Sayur hijau masukkan baru.', nota: 'Bekukan kuah sup sahaja; kentang & sayur hijau lembik selepas beku.' };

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
  'mee-rebus': { peti: 3, beku: 8, panaskan: 'Bekukan kuah sahaja. Celur mi dan sediakan hiasan baru.' }
};
