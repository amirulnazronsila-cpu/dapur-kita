// "Apa ada dalam peti?" & Stor Dapur.
// Nama bahan dalam resepi ditulis bebas ("air atau stok ayam", "garam & lada putih"),
// jadi setiap nama dipadankan kepada senarai bahan asas di bawah.
import type { Bahan, Resepi } from '../data/types';
import { bacaStor, tulisStor, useStored } from './storage';

export type JenisBahan = 'segar' | 'stor';
export type Kumpulan =
  | 'Ayam, daging & ikan'
  | 'Sayur'
  | 'Daun & herba'
  | 'Buah'
  | 'Peti sejuk & beku'
  | 'Beras, mi & tepung'
  | 'Bawang & rempah'
  | 'Sos & perasa'
  | 'Tin, kering & lain-lain';

export const KUMPULAN_SEGAR: Kumpulan[] = ['Ayam, daging & ikan', 'Sayur', 'Daun & herba', 'Buah', 'Peti sejuk & beku'];
export const KUMPULAN_STOR: Kumpulan[] = ['Beras, mi & tepung', 'Bawang & rempah', 'Sos & perasa', 'Tin, kering & lain-lain'];

export interface BahanDapur {
  id: string;
  nama: string;
  kumpulan: Kumpulan;
  jenis: JenisBahan;
  /** Barang asas yang hampir semua dapur Malaysia ada — untuk "tanda semua sekali gus". */
  asas?: boolean;
}

type Def = [id: string, nama: string, kumpulan: Kumpulan, asas?: boolean];

// Susunan paparan (dalam setiap kumpulan).
const DEF: Def[] = [
  ['ayam', 'Ayam', 'Ayam, daging & ikan'],
  ['daging', 'Daging lembu', 'Ayam, daging & ikan'],
  ['kambing', 'Kambing', 'Ayam, daging & ikan'],
  ['ikan', 'Ikan', 'Ayam, daging & ikan'],
  ['udang', 'Udang', 'Ayam, daging & ikan'],
  ['sotong', 'Sotong', 'Ayam, daging & ikan'],
  ['kerang', 'Kerang / lala', 'Ayam, daging & ikan'],
  ['ketam', 'Ketam', 'Ayam, daging & ikan'],
  ['telur', 'Telur', 'Ayam, daging & ikan'],
  ['tauhu', 'Tauhu', 'Ayam, daging & ikan'],
  ['tempe', 'Tempe', 'Ayam, daging & ikan'],

  ['kentang', 'Kentang', 'Sayur'],
  ['lobak-merah', 'Lobak merah', 'Sayur'],
  ['tomato', 'Tomato', 'Sayur'],
  ['timun', 'Timun', 'Sayur'],
  ['kobis', 'Kobis', 'Sayur'],
  ['sawi', 'Sawi / pak choy', 'Sayur'],
  ['bayam', 'Bayam', 'Sayur'],
  ['kangkung', 'Kangkung', 'Sayur'],
  ['kailan', 'Kailan', 'Sayur'],
  ['brokoli', 'Brokoli / kobis bunga', 'Sayur'],
  ['taugeh', 'Taugeh', 'Sayur'],
  ['cendawan', 'Cendawan', 'Sayur'],
  ['kacang-panjang', 'Kacang panjang', 'Sayur'],
  ['buncis', 'Kacang buncis', 'Sayur'],
  ['bendi', 'Bendi', 'Sayur'],
  ['terung', 'Terung', 'Sayur'],
  ['zukini', 'Zukini', 'Sayur'],
  ['labu', 'Labu', 'Sayur'],
  ['jagung', 'Jagung', 'Sayur'],
  ['lada-benggala', 'Lada benggala', 'Sayur'],
  ['lobak-putih', 'Lobak putih', 'Sayur'],
  ['sengkuang', 'Sengkuang', 'Sayur'],
  ['keledek', 'Ubi keledek', 'Sayur'],
  ['ubi-kayu', 'Ubi kayu / keladi', 'Sayur'],
  ['salad', 'Daun salad', 'Sayur'],
  ['asparagus', 'Asparagus', 'Sayur'],
  ['cili-merah', 'Cili merah', 'Sayur'],
  ['cili-hijau', 'Cili hijau', 'Sayur'],
  ['cili-padi', 'Cili padi', 'Sayur'],
  ['halia', 'Halia', 'Sayur'],
  ['lengkuas', 'Lengkuas', 'Sayur'],
  ['serai', 'Serai', 'Sayur'],
  ['kunyit-hidup', 'Kunyit hidup', 'Sayur'],

  ['daun-bawang', 'Daun bawang / kucai', 'Daun & herba'],
  ['daun-sup', 'Daun sup / saderi', 'Daun & herba'],
  ['daun-ketumbar', 'Daun ketumbar', 'Daun & herba'],
  ['daun-pandan', 'Daun pandan', 'Daun & herba'],
  ['daun-kari', 'Daun kari', 'Daun & herba'],
  ['daun-limau', 'Daun limau purut', 'Daun & herba'],
  ['daun-kunyit', 'Daun kunyit', 'Daun & herba'],
  ['daun-kesum', 'Daun kesum', 'Daun & herba'],
  ['bunga-kantan', 'Bunga kantan', 'Daun & herba'],
  ['daun-pudina', 'Daun pudina', 'Daun & herba'],
  ['daun-selasih', 'Daun selasih', 'Daun & herba'],
  ['daun-pisang', 'Daun pisang', 'Daun & herba'],
  ['ulam', 'Ulam raja / pegaga', 'Daun & herba'],
  ['paku', 'Pucuk paku / midin', 'Sayur'],
  ['pucuk-ubi', 'Pucuk ubi', 'Sayur'],
  ['nangka-muda', 'Nangka muda', 'Sayur'],
  ['daun-salam', 'Daun salam', 'Daun & herba'],
  ['bunga-telang', 'Bunga telang', 'Daun & herba'],
  ['air-kapur', 'Kapur makan (air kapur)', 'Sos & perasa'],
  ['petai', 'Petai', 'Sayur'],

  ['limau', 'Limau nipis / kasturi / lemon', 'Buah'],
  ['pisang', 'Pisang', 'Buah'],
  ['nanas', 'Nanas', 'Buah'],
  ['epal', 'Epal', 'Buah'],
  ['mangga', 'Mangga', 'Buah'],
  ['avokado', 'Avokado', 'Buah'],
  ['durian', 'Durian', 'Buah'],
  ['laici', 'Laici (tin)', 'Buah'],
  ['betik', 'Betik', 'Buah'],
  ['tembikai', 'Tembikai', 'Buah'],
  ['oren', 'Oren / limau mandarin', 'Buah'],
  ['jambu-batu', 'Jambu batu', 'Buah'],
  ['strawberi', 'Strawberi', 'Buah'],
  ['anggur', 'Anggur / jus anggur', 'Buah'],

  ['santan', 'Santan', 'Peti sejuk & beku'],
  ['kelapa', 'Kelapa parut', 'Peti sejuk & beku'],
  ['susu', 'Susu segar', 'Peti sejuk & beku'],
  ['mentega', 'Mentega / marjerin', 'Peti sejuk & beku'],
  ['keju', 'Keju', 'Peti sejuk & beku'],
  ['paneer', 'Paneer', 'Peti sejuk & beku'],
  ['kacang-fava', 'Kacang ful / fava', 'Tin, kering & lain-lain'],
  ['bulgur', 'Bulgur / couscous', 'Beras, mi & tepung'],
  ['keluak', 'Buah keluak', 'Bawang & rempah'],
  ['yogurt', 'Yogurt', 'Peti sejuk & beku'],
  ['ais-krim', 'Ais krim', 'Peti sejuk & beku'],
  ['kimchi', 'Kimchi', 'Peti sejuk & beku'],
  ['krim', 'Krim masakan / putar', 'Peti sejuk & beku'],
  ['sosej', 'Sosej / nuget / bebola', 'Peti sejuk & beku'],
  ['sayur-beku', 'Kacang pis / sayur campur beku', 'Peti sejuk & beku'],
  ['cendol', 'Cendol', 'Peti sejuk & beku'],
  ['kulit-pastri', 'Kulit popia / wantan / pastri', 'Peti sejuk & beku'],

  ['beras', 'Beras', 'Beras, mi & tepung', true],
  ['pulut', 'Beras pulut', 'Beras, mi & tepung'],
  ['mi', 'Mi kuning', 'Beras, mi & tepung'],
  ['bihun', 'Bihun / so’un', 'Beras, mi & tepung'],
  ['kuey-teow', 'Kuey teow / laksa', 'Beras, mi & tepung'],
  ['pasta', 'Spageti / makaroni', 'Beras, mi & tepung'],
  ['roti', 'Roti', 'Beras, mi & tepung'],
  ['oat', 'Oat', 'Beras, mi & tepung'],
  ['quinoa', 'Quinoa', 'Beras, mi & tepung'],
  ['tepung-gandum', 'Tepung gandum', 'Beras, mi & tepung', true],
  ['tepung-jagung', 'Tepung jagung', 'Beras, mi & tepung', true],
  ['tepung-beras', 'Tepung beras', 'Beras, mi & tepung'],
  ['tepung-pulut', 'Tepung pulut', 'Beras, mi & tepung'],
  ['tepung-roti', 'Serbuk roti / panko', 'Beras, mi & tepung'],
  ['penaik', 'Serbuk penaik / soda / yis', 'Beras, mi & tepung'],

  ['bawang-merah', 'Bawang merah', 'Bawang & rempah', true],
  ['bawang-putih', 'Bawang putih', 'Bawang & rempah', true],
  ['bawang-besar', 'Bawang besar', 'Bawang & rempah', true],
  ['cili-kering', 'Cili kering / cili boh', 'Bawang & rempah', true],
  ['lada-hitam', 'Lada hitam', 'Bawang & rempah', true],
  ['lada-putih', 'Lada putih', 'Bawang & rempah', true],
  ['serbuk-kunyit', 'Serbuk kunyit', 'Bawang & rempah', true],
  ['serbuk-cili', 'Serbuk cili / paprika', 'Bawang & rempah'],
  ['serbuk-kari', 'Serbuk kari / rempah kari', 'Bawang & rempah', true],
  ['rempah-ratus', 'Rempah 4 sekawan (kayu manis, bunga lawang, cengkih, pelaga)', 'Bawang & rempah', true],
  ['ketumbar-jintan', 'Ketumbar, jintan & biji sawi', 'Bawang & rempah'],
  ['herba-kering', 'Herba kering (oregano, thyme)', 'Bawang & rempah'],

  ['garam', 'Garam', 'Sos & perasa', true],
  ['gula', 'Gula', 'Sos & perasa', true],
  ['gula-melaka', 'Gula melaka', 'Sos & perasa'],
  ['minyak', 'Minyak masak', 'Sos & perasa', true],
  ['minyak-bijan', 'Minyak bijan', 'Sos & perasa'],
  ['minyak-zaitun', 'Minyak zaitun', 'Sos & perasa'],
  ['minyak-sapi', 'Minyak sapi (ghee)', 'Sos & perasa'],
  ['kicap-manis', 'Kicap manis', 'Sos & perasa', true],
  ['kicap', 'Kicap cair / masin', 'Sos & perasa', true],
  ['kicap-jepun', 'Kicap Jepun (shoyu)', 'Sos & perasa'],
  ['sos-tiram', 'Sos tiram', 'Sos & perasa', true],
  ['sos-tomato', 'Sos tomato', 'Sos & perasa', true],
  ['sos-cili', 'Sos cili', 'Sos & perasa', true],
  ['sos-ikan', 'Sos ikan', 'Sos & perasa'],
  ['stok', 'Stok / kiub pati ayam', 'Sos & perasa'],
  ['cuka', 'Cuka', 'Sos & perasa'],
  ['madu', 'Madu', 'Sos & perasa'],
  ['mayonis', 'Mayonis', 'Sos & perasa'],
  ['mustard', 'Mustard kuning', 'Sos & perasa'],
  ['gochujang', 'Gochujang (halal)', 'Sos & perasa'],
  ['tahini', 'Tahini (pes bijan)', 'Sos & perasa'],
  ['perisa', 'Esen vanila / pewarna', 'Sos & perasa'],

  ['asam-jawa', 'Asam jawa', 'Tin, kering & lain-lain', true],
  ['asam-keping', 'Asam keping', 'Tin, kering & lain-lain'],
  ['belacan', 'Belacan', 'Tin, kering & lain-lain'],
  ['ikan-bilis', 'Ikan bilis', 'Tin, kering & lain-lain'],
  ['udang-kering', 'Udang kering', 'Tin, kering & lain-lain'],
  ['ikan-masin', 'Ikan masin', 'Tin, kering & lain-lain'],
  ['kerisik', 'Kerisik', 'Tin, kering & lain-lain'],
  ['sardin', 'Sardin / tuna tin', 'Tin, kering & lain-lain'],
  ['tomato-tin', 'Tomato tin / pes tomato', 'Tin, kering & lain-lain'],
  ['susu-tin', 'Susu pekat / cair / tepung', 'Tin, kering & lain-lain'],
  ['kacang-tanah', 'Kacang tanah / gajus', 'Tin, kering & lain-lain'],
  ['kacang-hijau', 'Kacang hijau', 'Tin, kering & lain-lain'],
  ['kacang-dal', 'Kacang dal / lentil', 'Tin, kering & lain-lain'],
  ['kacang-kuda', 'Kacang kuda (chickpea)', 'Tin, kering & lain-lain'],
  ['kacang-merah', 'Kacang merah (tin)', 'Tin, kering & lain-lain'],
  ['buah-keras', 'Buah keras', 'Tin, kering & lain-lain'],
  ['bijan', 'Bijan', 'Tin, kering & lain-lain'],
  ['kurma', 'Kurma', 'Tin, kering & lain-lain'],
  ['kismis', 'Kismis', 'Tin, kering & lain-lain'],
  ['badam', 'Badam', 'Tin, kering & lain-lain'],
  ['agar', 'Serbuk agar-agar', 'Tin, kering & lain-lain'],
  ['sagu', 'Sagu (mutiara)', 'Tin, kering & lain-lain'],
  ['coklat', 'Coklat / serbuk koko', 'Tin, kering & lain-lain'],
  ['kopi', 'Serbuk kopi', 'Tin, kering & lain-lain'],
  ['kopi-segera', 'Kopi segera', 'Tin, kering & lain-lain'],
  ['teh', 'Serbuk / uncang teh', 'Tin, kering & lain-lain'],
  ['milo', 'Milo / minuman coklat malt', 'Tin, kering & lain-lain'],
  ['sirap', 'Sirap / kordial', 'Tin, kering & lain-lain'],
  ['cincau', 'Cincau', 'Tin, kering & lain-lain'],
  ['asam-boi', 'Asam boi', 'Tin, kering & lain-lain'],
  ['barli', 'Barli', 'Tin, kering & lain-lain'],
  ['kacang-soya', 'Kacang soya', 'Tin, kering & lain-lain'],
  ['biji-selasih', 'Biji selasih / chia', 'Tin, kering & lain-lain'],
  ['tempoyak', 'Tempoyak', 'Tin, kering & lain-lain'],
  ['sambal-tumis', 'Sambal tumis (balang)', 'Tin, kering & lain-lain'],
  ['tepung-ubi', 'Tepung ubi / tapioka', 'Beras, mi & tepung'],
  ['ceri', 'Ceri merah (hiasan)', 'Tin, kering & lain-lain'],
  ['nestum', 'Bijirin Nestum', 'Tin, kering & lain-lain'],
  ['ovalette', 'Ovalette / emulsifier kek', 'Tin, kering & lain-lain'],
  ['cream-tartar', 'Cream of tartar', 'Tin, kering & lain-lain'],
  ['walnut', 'Walnut', 'Tin, kering & lain-lain'],
  ['taburan-warna', 'Taburan warna (sprinkles)', 'Tin, kering & lain-lain'],
  ['nori', 'Nori / rumpai laut', 'Tin, kering & lain-lain'],
  ['zaitun', 'Buah zaitun (balang)', 'Tin, kering & lain-lain'],
  ['jeruk-timun', 'Jeruk timun (pickle)', 'Tin, kering & lain-lain'],
  ['biskut', 'Biskut ladyfinger / Marie', 'Tin, kering & lain-lain']
];

const SEGAR = new Set<Kumpulan>(KUMPULAN_SEGAR);
export const BAHAN_DAPUR: BahanDapur[] = DEF.map(([id, nama, kumpulan, asas]) => ({
  id,
  nama,
  kumpulan,
  jenis: SEGAR.has(kumpulan) ? 'segar' : 'stor',
  asas
}));
const IKUT_ID = new Map(BAHAN_DAPUR.map((b) => [b.id, b]));
export const bahanDapur = (id: string) => IKUT_ID.get(id);

// ---------- Padanan nama → bahan asas ----------
// Disemak ikut susunan; yang pertama padan menang. Yang khusus dahulu
// (cth. "stok ayam" ialah stok, bukan ayam; "daun kari" bukan serbuk kari).
const ABAI = 'abai';
const TIADA = 'tiada';
const PERATURAN: [string, RegExp][] = [
  // Bukan bahan yang dibeli / tidak perlu disemak
  [ABAI, /^air( (panas|sejuk|suam|masak|mendidih|ais|berais|batu))?$|^ais\b(?! krim)|air berais|susu ibu|formula|air kukusan|air rebusan|^lidi|cawan kertas|buluh|minyak sembur|^arang$|^tali\b/],
  // Bahan khas yang tiada dalam senarai — kekal "perlu juga"
  ['biji-selasih', /biji (selasih|chia)/],
  ['mayonis', /dressing caesar/],
  ['jeruk-timun', /jeruk timun|pickle/],
  ['zaitun', /buah zaitun|zaitun (hitam|hijau)/],
  ['quinoa', /quinoa/],
  ['mustard', /mustard/],
  ['durian', /durian/],
  ['laici', /laici/],
  ['cendol', /^cendol/],
  ['biskut', /ladyfinger|savoiardi|biskut marie/],
  ['asparagus', /asparagus/],
  ['ulam', /ulam raja|pegaga/],
  ['sayur-beku', /edamame/],
  ['brokoli', /kembang kol/],
  ['ketam', /ketam/],
  ['petai', /petai/],
  ['tempoyak', /^tempoyak/],
  ['paku', /pucuk paku|midin/],
  ['sambal-tumis', /^sambal tumis/],
  ['rempah-ratus', /lima rempah|five spice/],
  ['tepung-ubi', /tepung (ubi|tapioka)/],
  ['pucuk-ubi', /pucuk ubi|daun ubi kayu/],
  ['nangka-muda', /nangka muda/],
  ['daun-salam', /daun salam/],
  ['bunga-telang', /bunga telang/],
  ['paneer', /paneer/],
  ['kacang-fava', /kacang ful|fava/],
  ['bulgur', /bulgur|couscous/],
  ['keluak', /keluak|kluwek/],
  ['air-kapur', /air kapur|kapur makan/],
  ['ceri', /\bceri\b/],
  ['nestum', /nestum/],
  ['ovalette', /ovalette|emulsifier/],
  ['cream-tartar', /cream of tartar/],
  ['walnut', /walnut/],
  ['taburan-warna', /taburan warna|sprinkle/],
  [TIADA, /jeruk|telur masin|telur ikan|cucur udang|nasi impit|daun ubi|keropok|tepung (ubi|tapioka|kastard|hun kwe)|pes (laksa|tomyam|miso)|tempoyak|budu|taucu|petis/],
  [TIADA, /kek (beras|ikan)|tteok|eomuk|fishcake|limau kering|loomi|daun salam/],
  ['bihun', /dangmyeon|sohun ubi keledek/],
  ['anggur', /anggur/],
  ['kacang-hijau', /kacang merah kecil|azuki/],
  ['kacang-merah', /kacang merah/],
  ['zukini', /zukini|zucchini/],
  ['rempah-ratus', /lada sulah|allspice|sumac/],
  ['mi', /mi segera/],
  ['kopi-segera', /kopi segera|nescaf/],
  ['kopi', /\bkopi\b/],
  ['milo', /\bmilo\b|coklat malt/],
  ['teh', /\bteh\b/],
  ['ais-krim', /ais krim/],
  ['cincau', /cincau/],
  ['asam-boi', /asam boi/],
  ['barli', /barli/],
  ['kacang-soya', /kacang soya/],
  ['tembikai', /tembikai/],
  ['jambu-batu', /jambu/],
  ['strawberi', /strawberi/],
  ['oren', /\boren\b|limau (mandarin|manis|sunkist)/],
  ['sirap', /\bsirap\b(?! mawar)|kordial/],
  ['gochujang', /gochujang/],
  ['kimchi', /kimchi/],
  ['tahini', /tahini/],
  ['kacang-kuda', /kacang kuda|chickpea/],
  ['buah-keras', /buah keras|kemiri/],
  ['sardin', /sardin|tuna/],
  ['stok', /\bstok\b|kiub|pati ayam|dashi/],
  ['minyak', /lemak ayam/],
  ['daun-kari', /daun kari/],
  ['serbuk-kari', /\bkari\b|garam masala|rempah (briyani|kurma)/],
  ['sos-cili', /sos cili|sambal belacan/],
  ['sos-tomato', /sos (tomato|pizza)/],
  ['sos-tiram', /sos (tiram|hoisin)/],
  ['sos-ikan', /sos ikan/],
  ['minyak-bijan', /minyak bijan/],
  ['minyak-zaitun', /minyak zaitun/],
  ['minyak-sapi', /minyak sapi|ghee/],
  ['minyak', /minyak/],
  ['ikan-bilis', /ikan bilis/],
  ['ikan-masin', /ikan masin/],
  ['udang-kering', /udang kering|heh ko/],
  ['daun-kunyit', /daun kunyit/],
  ['serbuk-kunyit', /serbuk kunyit|kunyit atau pewarna/],
  ['kunyit-hidup', /kunyit/],
  ['serbuk-cili', /serbuk (cili|paprika)|paprika/],
  ['cili-kering', /cili (kering|boh|kisar)|chili flakes/],
  ['cili-padi', /cili padi/],
  ['cili-hijau', /cili hijau/],
  ['cili-merah', /\bcili\b/],
  ['daun-limau', /daun limau|daun bungkal/],
  ['daun-kesum', /kesum|selom/],
  ['bunga-kantan', /kantan/],
  ['daun-pandan', /pandan/],
  ['daun-bawang', /daun bawang|kucai/],
  ['daun-sup', /daun sup|saderi|pasli|celery/],
  ['daun-ketumbar', /daun ketumbar|ketumbar daun/],
  ['daun-pudina', /pudina/],
  ['daun-selasih', /selasih|kemangi/],
  ['daun-pisang', /daun pisang/],
  ['herba-kering', /herba|oregano|thyme|rosemary|daun bay|daun salam/],
  ['rempah-ratus', /kayu manis|bunga lawang|cengkih|cengkeh|pelaga|rempah (empat|4)|rempah sup|buah pala|serbuk pala/],
  ['ketumbar-jintan', /ketumbar|jintan|halba|biji sawi|rempah tumis/],
  ['lada-benggala', /lada benggala|capsicum/],
  ['lada-hitam', /lada hitam|lada szechuan/],
  ['lada-putih', /lada putih/],
  ['asam-jawa', /asam jawa/],
  ['asam-keping', /asam (keping|gelugur)/],
  ['belacan', /belacan/],
  ['kerisik', /kerisik/],
  ['santan', /santan/],
  ['kelapa', /kelapa/],
  ['gula-melaka', /gula (melaka|merah)/],
  ['gula', /\bgula\b/],
  ['susu-tin', /susu (pekat|cair|sejat|tepung)/],
  ['tepung-jagung', /tepung jagung|kanji/],
  ['tepung-beras', /tepung beras/],
  ['tepung-pulut', /tepung pulut/],
  ['tepung-roti', /serbuk roti|panko|tepung roti/],
  ['tepung-gandum', /tepung (gandum|atta|pau|kek)|tepung\b/],
  ['penaik', /serbuk penaik|soda bikarbonat|\byis\b/],
  ['kicap-manis', /kicap (manis|pekat)/],
  ['kicap-jepun', /kicap jepun|shoyu/],
  ['kicap', /kicap/],
  ['madu', /madu/],
  ['cuka', /cuka/],
  ['mayonis', /mayon/],
  ['perisa', /esen|vanila|pewarna|(sirap|air) mawar/],
  ['minyak-bijan', /bijan sangai/],
  ['bijan', /bijan/],
  ['kacang-tanah', /kacang tanah|gajus|kacang kuda|mentega kacang/],
  ['kacang-hijau', /kacang hijau/],
  ['kacang-dal', /\bdal\b|dhal|lentil/],
  ['kacang-panjang', /kacang panjang/],
  ['buncis', /buncis|kacang pis manis|snow peas|kacang botol/],
  ['sayur-beku', /kacang pis|sayur campur/],
  ['tomato-tin', /tomato (tin|hancur)|pes tomato/],
  ['tomato', /tomato/],
  ['jagung', /jagung/],
  ['bawang-putih', /bawang putih/],
  ['bawang-besar', /bawang besar|bawang holland/],
  ['bawang-merah', /bawang/],
  ['halia', /halia/],
  ['lengkuas', /lengkuas|kencur|cekur/],
  ['serai', /serai/],
  ['kentang', /kentang/],
  ['lobak-merah', /lobak merah/],
  ['lobak-putih', /lobak putih/],
  ['brokoli', /brokoli|(kobis|kubis) bunga/],
  ['kobis', /kobis|kubis/],
  ['sawi', /sawi|pak ?choy/],
  ['bayam', /bayam/],
  ['kangkung', /kangkung/],
  ['kailan', /kailan/],
  ['taugeh', /taug/],
  ['timun', /timun/],
  ['cendawan', /cendawan/],
  ['bendi', /bendi/],
  ['terung', /terung/],
  ['labu', /labu|kundur/],
  ['sengkuang', /sengkuang/],
  ['keledek', /keledek/],
  ['ubi-kayu', /ubi kayu|keladi/],
  ['salad', /salad/],
  ['limau', /limau|lemon/],
  ['pisang', /pisang/],
  ['nanas', /n[ae]n[ae]s/],
  ['epal', /epal/],
  ['mangga', /mangga/],
  ['avokado', /avokado/],
  ['betik', /betik/],
  ['kurma', /kurma/],
  ['kismis', /kismis/],
  ['badam', /badam/],
  ['agar', /agar/],
  ['sagu', /\bsagu\b/],
  ['coklat', /coklat|koko/],
  ['nori', /nori|wakame|kombu/],
  ['kulit-pastri', /kulit (popia|wantan|karipap)|pastri|doh roti/],
  ['sosej', /sosej|nuget|bebola|fishball/],
  ['ayam', /ayam/],
  ['kambing', /kambing|lamb|biri/],
  ['daging', /daging|lembu|beef/],
  ['ikan', /ikan|patin|siakap|kembung|tenggiri|haruan|dori|tongkol|kurau|pari|jenahak|selayang|gelama|salmon/],
  ['udang', /udang/],
  ['sotong', /sotong/],
  ['kerang', /kerang|lala|kekapis/],
  ['telur', /telur/],
  ['tauhu', /tauhu|fucuk/],
  ['tempe', /tempe/],
  ['susu', /susu/],
  ['mentega', /mentega|marjerin|butter|shortening/],
  ['keju', /keju/],
  ['yogurt', /yogh?urt/],
  ['krim', /krim/],
  ['pulut', /pulut/],
  ['kuey-teow', /kuey ?teow|mi beras|laksa/],
  ['mi', /\bmi\b|\bmee\b|ramen|yakisoba|udon/],
  ['bihun', /bihun|so.?un|suhun/],
  ['pasta', /spag|pasta|makaroni|macaroni|fettuccine|penne/],
  ['beras', /beras|nasi/],
  ['roti', /roti|tortilla|baguette|\bbun\b/],
  ['oat', /\boat\b/],
  ['garam', /garam/]
];

/** Satu nama (tanpa "atau") → id bahan asas, 'abai', atau undefined jika tiada padanan. */
function padanSatu(nama: string): string | undefined {
  const t = nama.trim();
  if (!t) return ABAI;
  for (const [id, re] of PERATURAN) if (re.test(t)) return id === TIADA ? undefined : id;
  return undefined;
}

/** Satu keperluan: mana-mana satu pilihan (atau) memadai. `abai` = sentiasa cukup. */
export interface Keperluan {
  teks: string;
  pilihan: string[];
  abai: boolean;
}

const bersih = (s: string) =>
  s
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[±~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** "garam & lada putih" → 2 keperluan; "ikan dori, siakap atau tenggiri" → 1 keperluan dengan pilihan. */
export function pecahNama(nama: string): Keperluan[] {
  const t = bersih(nama);
  // "dan"/"&" memisahkan bahan berbeza — kecuali bila nama penuh ialah satu bahan (cth. "daging dan tulang lembu").
  const bahagian = t.split(/\s*&\s*|\s+dan\s+/).filter(Boolean);
  const keputusan: Keperluan[] = [];
  for (const b of bahagian) {
    const alt = b.split(/\s*,\s*|\s+atau\s+/).filter(Boolean);
    const id = alt.map(padanSatu);
    if (id.includes(ABAI)) {
      keputusan.push({ teks: b, pilihan: [], abai: true });
      continue;
    }
    let ada = [...new Set(id.filter((x): x is string => !!x))];
    // "tulang & rangka ayam": bahagian "tulang" sendiri tak bermakna — guna nama penuh.
    if (!ada.length && bahagian.length > 1) {
      const penuh = padanSatu(t);
      if (penuh === ABAI) continue;
      if (penuh) ada = [penuh];
    }
    keputusan.push({ teks: b, pilihan: ada, abai: false });
  }
  // "daging dan tulang lembu" → kedua-dua bahagian padan "daging": satukan.
  const unik = new Map<string, Keperluan>();
  for (const k of keputusan) unik.set(k.abai ? `abai:${k.teks}` : k.pilihan.length ? k.pilihan.join('|') : `?:${k.teks}`, k);
  return [...unik.values()];
}

/** Id bahan asas yang disebut dalam teks bebas (senarai barang). */
export function bahanDalamTeks(teks: string): string[] {
  const t = teks.split('·')[0].replace(/^[\d\s./½¼¾-]+(g|kg|ml|l|cawan|sudu (besar|teh)|biji|ulas|batang|helai|tin|paket|kotak|ikat|keping|ekor|labu|cm|inci)?\b/i, '');
  return [...new Set(pecahNama(t).flatMap((k) => k.pilihan))];
}

const OPSYEN = /pilihan|hiasan|jika (suka|ada|mahu)|kalau (suka|ada)|untuk dicicah|untuk dihidang/;
export const bahanOpsyen = (b: Bahan) => OPSYEN.test((b.nota ?? '').toLowerCase());

export interface KeperluanResepi {
  /** Keperluan yang dipadan kepada bahan asas. */
  senarai: Keperluan[];
  /** Nama bahan yang tidak dikenal pasti (perlu disemak sendiri). */
  lain: string[];
}

const cache = new Map<string, KeperluanResepi>();
export function keperluanResepi(r: Resepi): KeperluanResepi {
  const k = `${r.id}|${r.dikemas ?? ''}`;
  const c = cache.get(k);
  if (c) return c;
  const senarai: Keperluan[] = [];
  const lain: string[] = [];
  const dilihat = new Set<string>();
  for (const kump of r.bahan)
    for (const b of kump.bahan) {
      if (bahanOpsyen(b)) continue;
      for (const kp of pecahNama(b.nama)) {
        if (kp.abai) continue;
        if (!kp.pilihan.length) {
          if (!lain.includes(b.nama)) lain.push(b.nama);
          continue;
        }
        const key = kp.pilihan.join('|');
        if (dilihat.has(key)) continue;
        dilihat.add(key);
        senarai.push(kp);
      }
    }
  const hasil = { senarai, lain };
  cache.set(k, hasil);
  return hasil;
}

// ---------- Simpanan: apa yang ada ----------
export type StatusStok = 'ada' | 'sikit' | 'habis';
export interface RekodDapur {
  s: StatusStok;
  /** Tarikh dikemas kini (YYYY-MM-DD). */
  t: string;
}
export type Dapur = Record<string, RekodDapur>;
export const KUNCI_DAPUR = 'dapur';
export const useDapur = () => useStored<Dapur>(KUNCI_DAPUR, {});

const hariIni = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function tetapStatus(d: Dapur, id: string, s: StatusStok | null): Dapur {
  const n = { ...d };
  if (s) n[id] = { s, t: hariIni() };
  else delete n[id];
  return n;
}

/** "Sikit" masih dikira ada untuk memasak. */
export const adaDiDapur = (d: Dapur, id: string) => d[id]?.s === 'ada' || d[id]?.s === 'sikit';

export const tandaAsas = (d: Dapur): Dapur => {
  const n = { ...d };
  for (const b of BAHAN_DAPUR) if (b.asas && !n[b.id]) n[b.id] = { s: 'ada', t: hariIni() };
  return n;
};

/** Barang stor yang hampir habis atau sudah habis. */
export const hampirHabis = (d: Dapur) =>
  BAHAN_DAPUR.filter((b) => b.jenis === 'stor' && (d[b.id]?.s === 'sikit' || d[b.id]?.s === 'habis'));

/** Bila barang ditanda "sudah dibeli" dalam senarai barang → tanda ada di dapur. */
export function kemasKiniDariBelian(teks: string) {
  const ids = bahanDalamTeks(teks);
  if (!ids.length) return;
  let d = bacaStor<Dapur>(KUNCI_DAPUR, {});
  for (const id of ids) if (d[id]?.s !== 'ada') d = tetapStatus(d, id, 'ada');
  tulisStor(KUNCI_DAPUR, d);
}

// ---------- Cadangan masak ----------
export interface Padanan {
  r: Resepi;
  /** Nama bahan asas yang tiada (satu bagi setiap keperluan). */
  tiada: string[];
  /** Nama bahan lain yang tidak dikenali — perlu disemak sendiri. */
  lain: string[];
  /** Bilangan bahan segar yang ditanda dan digunakan resepi ini. */
  guna: number;
  /** Id bahan asas yang digunakan resepi. */
  ids: Set<string>;
}

export function padanResepi(r: Resepi, d: Dapur): Padanan {
  const { senarai, lain } = keperluanResepi(r);
  const tiada: string[] = [];
  const ids = new Set<string>();
  let guna = 0;
  for (const k of senarai) {
    k.pilihan.forEach((id) => ids.add(id));
    const punya = k.pilihan.find((id) => adaDiDapur(d, id));
    if (!punya) tiada.push(bahanDapur(k.pilihan[0])?.nama ?? k.teks);
    else if (bahanDapur(punya)?.jenis === 'segar') guna++;
  }
  return { r, tiada, lain, guna, ids };
}

/** Kurang = bahan asas tiada + bahan lain yang tak dikenali. */
export const kurang = (p: Padanan) => p.tiada.length + p.lain.length;

/** Baris bahan resepi yang tiada di dapur (untuk tambah ke senarai barang). Bahan tak dikenali tidak dikira. */
export const tiadaDiDapur = (b: Bahan, d: Dapur) =>
  !bahanOpsyen(b) && pecahNama(b.nama).some((kp) => !kp.abai && kp.pilihan.length > 0 && !kp.pilihan.some((id) => adaDiDapur(d, id)));

export function bahanTiada(r: Resepi, d: Dapur): Bahan[] {
  return r.bahan.flatMap((k) => k.bahan).filter((b) => tiadaDiDapur(b, d));
}

/** Sudah mula guna Stor Dapur? (Kalau belum, jangan tanda bahan sebagai "tiada".) */
export const dapurAktif = (d: Dapur) => BAHAN_DAPUR.some((b) => b.jenis === 'stor' && d[b.id]);
