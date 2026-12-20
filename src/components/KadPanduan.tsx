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
