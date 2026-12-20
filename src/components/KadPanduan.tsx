import { Link } from 'react-router-dom';
import { Ikon, type NamaIkon } from './Ikon';

/** Kad hijau yang membawa ke halaman panduan. */
export function KadPanduan({ ke, tajuk, teks, ikon = 'budak' }: { ke: string; tajuk: string; teks: string; ikon?: NamaIkon }) {
  return (
    <Link to={ke} className="kad-panduan">
      <span className="kad-panduan-ikon">
        <Ikon n={ikon} size={26} />
      </span>
      <span>
        <strong>{tajuk}</strong>
        <small>{teks}</small>
      </span>
      <Ikon n="kanan" size={20} />
    </Link>
  );
}

export const PANDUAN_BAYI = { ke: '/panduan-bayi', tajuk: 'Panduan Makan Bayi', teks: 'Bila mula, tekstur ikut umur, makanan dilarang & bahaya tercekik' };
export const PANDUAN_PANTANG = { ke: '/panduan-berpantang', tajuk: 'Panduan Berpantang', teks: 'Kiraan 44 hari, menu hari ini & tanda perlu jumpa doktor', ikon: 'hati' as NamaIkon };
export const PANDUAN_RAMADAN = { ke: '/ramadan', tajuk: 'Musim Ramadan', teks: 'Kiraan hari, waktu imsak & berbuka, cadangan sahur dan juadah', ikon: 'bulan' as NamaIkon };
export const PANDUAN_RAYA = { ke: '/raya', tajuk: 'Persiapan Raya', teks: 'Pilih hidangan, kira bahan ikut tetamu & jadual masak sebelum raya', ikon: 'ketupat' as NamaIkon };
export const PANDUAN_BORONG = { ke: '/masak-borong', tajuk: 'Masak Borong', teks: 'Pilih lauk, senarai barang, susunan masak & agih ke makan malam', ikon: 'periuk' as NamaIkon };
export const PANDUAN_PETI = { ke: '/peti-beku', tajuk: 'Peti Beku Kita', teks: 'Apa yang ada dalam peti, berapa bekas & bila perlu guna', ikon: 'salji' as NamaIkon };
export const PANDUAN_APA_ADA = { ke: '/apa-ada', tajuk: 'Apa Ada Dalam Peti?', teks: 'Tanda bahan yang ada — dapat cadangan apa boleh dimasak sekarang', ikon: 'peti' as NamaIkon };
export const PANDUAN_STOR = { ke: '/stor-dapur', tajuk: 'Stor Dapur', teks: 'Beras, minyak, sos & rempah — tanda bila tinggal sikit, terus masuk senarai barang', ikon: 'beg' as NamaIkon };
export const PANDUAN_MAKANAN_PERTAMA = { ke: '/makanan-pertama', tajuk: 'Makanan Pertama', teks: 'Catat setiap makanan baru si kecil, suka atau tidak & sebarang reaksi', ikon: 'pensel' as NamaIkon };
export const PANDUAN_ALAHAN = { ke: '/alahan-bayi', tajuk: 'Kenalkan Makanan Alahan', teks: 'Telur, kacang, ikan & 6 lagi — langkah demi langkah, dengan tanda bahaya', ikon: 'amaran' as NamaIkon };
export const PANDUAN_BEKAL = { ke: '/bekal', tajuk: 'Bekal Tadika', teks: 'Rancang bekal Isnin–Jumaat untuk si 5 tahun, dengan buah setiap hari', ikon: 'bekal' as NamaIkon };
