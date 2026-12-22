// Fasa 19: Bendera & lencana kategori — supaya setiap kategori ada identiti sendiri.
// Bendera dari pakej flag-icons (MIT), fail SVG kecil yang disimpan dalam app (berfungsi luar talian).
import my from 'flag-icons/flags/4x3/my.svg';
import jp from 'flag-icons/flags/4x3/jp.svg';
import kr from 'flag-icons/flags/4x3/kr.svg';
import th from 'flag-icons/flags/4x3/th.svg';
import cn from 'flag-icons/flags/4x3/cn.svg';
import inn from 'flag-icons/flags/4x3/in.svg';
import sa from 'flag-icons/flags/4x3/sa.svg';
import ye from 'flag-icons/flags/4x3/ye.svg';
import lb from 'flag-icons/flags/4x3/lb.svg';
import id from 'flag-icons/flags/4x3/id.svg';
import us from 'flag-icons/flags/4x3/us.svg';
import gb from 'flag-icons/flags/4x3/gb.svg';
import it from 'flag-icons/flags/4x3/it.svg';
import fr from 'flag-icons/flags/4x3/fr.svg';
import es from 'flag-icons/flags/4x3/es.svg';
import hu from 'flag-icons/flags/4x3/hu.svg';
import se from 'flag-icons/flags/4x3/se.svg';
import gr from 'flag-icons/flags/4x3/gr.svg';
import tr from 'flag-icons/flags/4x3/tr.svg';
import mx from 'flag-icons/flags/4x3/mx.svg';
import vn from 'flag-icons/flags/4x3/vn.svg';
import ps from 'flag-icons/flags/4x3/ps.svg';
import eg from 'flag-icons/flags/4x3/eg.svg';
import { Ikon, type NamaIkon } from './Ikon';

const BENDERA = {
  my: [my, 'Malaysia'],
  jp: [jp, 'Jepun'],
  kr: [kr, 'Korea Selatan'],
  th: [th, 'Thailand'],
  cn: [cn, 'China'],
  in: [inn, 'India'],
  sa: [sa, 'Arab Saudi'],
  ye: [ye, 'Yaman'],
  lb: [lb, 'Lubnan'],
  id: [id, 'Indonesia'],
  us: [us, 'Amerika Syarikat'],
  gb: [gb, 'United Kingdom'],
  it: [it, 'Itali'],
  fr: [fr, 'Perancis'],
  es: [es, 'Sepanyol'],
  hu: [hu, 'Hungary'],
  se: [se, 'Sweden'],
  gr: [gr, 'Greece'],
  tr: [tr, 'Turki'],
  mx: [mx, 'Mexico'],
  vn: [vn, 'Vietnam'],
  ps: [ps, 'Palestin'],
  eg: [eg, 'Mesir']
} as const;
export type KodBendera = keyof typeof BENDERA;
export const adaBendera = (k?: string): k is KodBendera => !!k && k in BENDERA;
/** Nama negara (BM) bagi kod bendera, cth. 'fr' → 'Perancis'. */
export const namaNegara = (k?: string) => (adaBendera(k) ? BENDERA[k][1] : undefined);

/** Identiti setiap kategori: bendera asal masakan, atau ikon bagi kategori bukan negara; dan resepi wakil untuk foto. */
export const IDENTITI: Record<string, { bendera?: KodBendera[]; ikon?: NamaIkon; wakil?: string; asal?: string }> = {
  sendiri: { ikon: 'pensel' },
  melayu: { bendera: ['my'], wakil: 'nasi-lemak', asal: 'Malaysia' },
  cepat: { ikon: 'kilat', wakil: 'nasi-goreng-kampung' },
  minuman: { ikon: 'cawan', wakil: 'jus-tembikai' },
  ramadan: { ikon: 'bulan', wakil: 'lontong' },
  negeri: { bendera: ['my'], wakil: 'laksa-sarawak', asal: 'Malaysia' },
  berpantang: { ikon: 'mangkuk', wakil: 'ayam-masak-halia' },
  'bayi-anak': { ikon: 'budak', wakil: 'pancake-pisang' },
  'mamak-india': { bendera: ['my', 'in'], wakil: 'roti-canai', asal: 'Malaysia & India' },
  'cina-halal': { bendera: ['cn'], wakil: 'nasi-ayam-hainan', asal: 'China' },
  thai: { bendera: ['th'], wakil: 'tomyam-campur', asal: 'Thailand' },
  jepun: { bendera: ['jp'], wakil: 'ramen-ayam', asal: 'Jepun' },
  korea: { bendera: ['kr'], wakil: 'bibimbap', asal: 'Korea Selatan' },
  arab: { bendera: ['sa', 'ye', 'lb'], wakil: 'nasi-mandy-ayam', asal: 'Arab Saudi, Yaman, Lubnan, Palestin & Mesir' },
  indonesia: { bendera: ['id'], wakil: 'ayam-penyet', asal: 'Indonesia' },
  barat: { bendera: ['gb', 'us', 'it'], wakil: 'chicken-chop', asal: 'UK, Amerika & Itali' },
  kuih: { bendera: ['my'], wakil: 'kuih-lapis', asal: 'Malaysia' },
  'pencuci-mulut': { ikon: 'kek', wakil: 'cendol' },
  eropah: { bendera: ['it', 'fr', 'es'], wakil: 'lasagna-daging', asal: 'Itali, Perancis, Sepanyol, Hungary, UK & Sweden' },
  'greek-turki': { bendera: ['gr', 'tr'], wakil: 'souvlaki-ayam', asal: 'Greece & Turki' },
  mexico: { bendera: ['mx'], wakil: 'taco-ayam', asal: 'Mexico' },
  vietnam: { bendera: ['vn'], wakil: 'pho-bo', asal: 'Vietnam' },
  'india-utara': { bendera: ['in'], wakil: 'butter-chicken', asal: 'India Utara (Punjab, Delhi & Kashmir)' },
  anime: { ikon: 'anime', wakil: 'omurice' },
  telur: { ikon: 'telur', wakil: 'telur-poach' },
  'puas-hati': { ikon: 'burger', wakil: 'burger-jalanan' },
  'fine-dining': { ikon: 'bintang', wakil: 'beef-wellington' },
  sihat: { ikon: 'daun', wakil: 'salad-greek' },
  sos: { ikon: 'botol', wakil: 'mayonis-rumah' },
  aiskrim: { ikon: 'aiskrim', wakil: 'aiskrim-vanila' },
  sambal: { ikon: 'cili', wakil: 'sambal-belacan' },
  laut: { ikon: 'ikan', wakil: 'ketam-masak-cili' },
  bakeri: { ikon: 'roti', wakil: 'kek-coklat-moist' }
};

export function Bendera({ kod, tinggi = 18 }: { kod: KodBendera; tinggi?: number }) {
  const [src, nama] = BENDERA[kod];
  return <img className="bendera" src={src} alt={`Bendera ${nama}`} width={Math.round((tinggi * 4) / 3)} height={tinggi} />;
}

/** Bendera bertindih (atau ikon) bagi satu kategori. */
export function Lencana({ kategori, tinggi = 22, ikonSaiz = 20, kecil = false }: { kategori: string; tinggi?: number; ikonSaiz?: number; kecil?: boolean }) {
  const idn = IDENTITI[kategori];
  if (!idn) return null;
  if (kecil && !idn.bendera) return idn.ikon ? <Ikon n={idn.ikon} size={ikonSaiz} className="lencana-kecil" /> : null;
  if (idn.bendera)
    return (
      <span className={`lencana-bendera ${kecil ? 'kecil' : ''}`} title={idn.asal}>
        {idn.bendera.map((b) => (
          <Bendera key={b} kod={b} tinggi={tinggi} />
        ))}
      </span>
    );
  return idn.ikon ? (
    <span className="lencana-ikon" style={{ width: tinggi + 12, height: tinggi + 12 }}>
      <Ikon n={idn.ikon} size={ikonSaiz} />
    </span>
  ) : null;
}
