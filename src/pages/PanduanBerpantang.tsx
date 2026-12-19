import { Link } from 'react-router-dom';
import { resepiById } from '../data';
import { useStored } from '../lib/storage';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';

const TEMPOH = 44;

/** Tiga contoh menu sehari — bertukar setiap hari. */
const MENU: { masa: string; ids: string[]; lain?: string }[][] = [
  [
    { masa: 'Sarapan', ids: ['bubur-nasi-ikan-halia', 'air-halia-kurma'] },
    { masa: 'Tengah hari', ids: ['ikan-bakar-kunyit', 'bayam-masak-air'], lain: 'nasi putih & sepotong buah' },
    { masa: 'Petang', ids: [], lain: 'kurma, biskut kraker atau buah + segelas air suam' },
    { masa: 'Malam', ids: ['sup-daging-lada-hitam', 'sawi-tumis-halia'], lain: 'nasi putih' }
  ],
  [
    { masa: 'Sarapan', ids: ['telur-dadar-halia'], lain: 'roti atau nasi, air suam' },
    { masa: 'Tengah hari', ids: ['sup-ikan-haruan', 'sawi-tumis-halia'], lain: 'nasi putih & buah' },
    { masa: 'Petang', ids: ['air-halia-kurma'], lain: 'buah potong' },
    { masa: 'Malam', ids: ['ayam-masak-halia', 'sup-sayur-campur'], lain: 'nasi putih' }
  ],
  [
    { masa: 'Sarapan', ids: ['bubur-nasi-ikan-halia'], lain: 'air suam atau susu' },
    { masa: 'Tengah hari', ids: ['ikan-masak-kicap-halia', 'bayam-masak-air'], lain: 'nasi putih & buah' },
    { masa: 'Petang', ids: ['air-halia-kurma'], lain: 'kekacang atau biskut' },
    { masa: 'Malam', ids: ['hati-ayam-kicap', 'ikan-kukus-halia', 'sup-sayur-campur'], lain: 'nasi putih' }
  ]
];

function KiraHari() {
  const [lahir, setLahir] = useStored<string>('tarikhLahirBayi', '');
  const d = lahir ? new Date(lahir + 'T00:00:00') : null;
  const sah = d && !isNaN(d.getTime()) && d.getTime() <= Date.now();
  const hari = sah ? Math.floor((Date.now() - d.getTime()) / 86400000) + 1 : 0;
  const tamat = sah ? new Date(d.getTime() + TEMPOH * 86400000) : null;

  return (
    <section className="kad-umur" aria-labelledby="hari-tajuk">
      <h2 id="hari-tajuk">Kiraan hari berpantang</h2>
      <label className="medan">
        <span>Tarikh bersalin</span>
        <input type="date" value={lahir} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setLahir(e.target.value)} />
      </label>
      {sah && (
        <div className="umur-hasil">
          {hari <= TEMPOH ? (
            <>
              <p className="umur-besar">
                Hari ke-{hari} <small>daripada {TEMPOH}</small>
              </p>
              <div className="bar-hari" role="progressbar" aria-valuemin={0} aria-valuemax={TEMPOH} aria-valuenow={hari}>
                <span style={{ width: `${(hari / TEMPOH) * 100}%` }} />
              </div>
              <p>
                Tinggal <strong>{TEMPOH - hari} hari</strong> lagi — sehingga{' '}
                {tamat!.toLocaleDateString('ms-MY', { day: 'numeric', month: 'long' })}. Rehat secukupnya, insya-Allah.
              </p>
            </>
          ) : (
            <p>
              Tempoh {TEMPOH} hari sudah selesai. Alhamdulillah! Jangan lupa pemeriksaan selepas bersalin di klinik.
            </p>
          )}
        </div>
      )}
      <p className="nota-kecil">Tarikh yang sama digunakan dalam Panduan Makan Bayi. Disimpan dalam telefon ini sahaja.</p>
    </section>
  );
}

export default function PanduanBerpantang() {
  const hari = Math.floor(Date.now() / 86400000);
  const menu = MENU[hari % MENU.length];

  return (
    <main className="halaman panduan">
      <Batik tinggi={160} />
      <Link to="/kategori/berpantang" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Ibu Berpantang
      </Link>
      <h1 className="tajuk-halaman">Panduan Berpantang</h1>
      <p className="sub-halaman">Makan dengan baik untuk pulih dan menyusukan si kecil. Ikut nasihat doktor dan jururawat anda.</p>

      <KiraHari />

      <section className="seksyen-panduan">
        <h2>Menu hari ini</h2>
        <ol className="garis-masa">
          {menu.map((m) => (
            <li key={m.masa}>
              <strong>{m.masa}</strong>
              <span>
                {m.ids.map((id, i) => {
                  const r = resepiById(id);
                  return r ? (
                    <span key={id}>
                      {i > 0 && ' + '}
                      <Link to={`/resepi/${id}`}>{r.nama}</Link>
                    </span>
                  ) : null;
                })}
                {m.lain && (m.ids.length ? `, ${m.lain}` : m.lain.charAt(0).toUpperCase() + m.lain.slice(1))}
              </span>
            </li>
          ))}
        </ol>
        <p className="nota-kecil">Menu bertukar setiap hari. Tekan nama resepi untuk mula memasak.</p>
      </section>

      <section className="seksyen-panduan">
        <h2>Apa yang badan perlukan</h2>
        <div className="grid-larangan">
          {[
            ['Protein', 'Ikan, ayam, telur dan daging setiap kali makan — untuk luka cepat sembuh.'],
            ['Zat besi', 'Daging, hati dan sayur hijau. Makan bersama buah (vitamin C) supaya mudah diserap.'],
            ['Serat', 'Sayur dan buah setiap hari supaya tidak sembelit — penting selepas jahitan atau czer.'],
            ['Air', 'Ibu menyusu perlukan lebih air. Segelas air suam setiap kali menyusukan bayi.']
          ].map(([t, k]) => (
            <div key={t} className="larangan baik">
              <Ikon n="tick" size={18} strokeWidth={2.6} />
              <div>
                <strong>{t}</strong>
                <span>{k}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="seksyen-panduan">
        <h2>Adat & pantang larang</h2>
        <p>
          Banyak keluarga Melayu mengelak makanan yang dianggap "sejuk" (seperti timun, nenas dan air batu) atau "berangin"
          semasa berpantang. Ikutlah adat keluarga jika selesa, tetapi pastikan ibu masih cukup makan sayur, buah dan air —
          kekurangan inilah punca biasa sembelit dan badan lemah.
        </p>
        <p>
          Kopi dan teh: sederhana sahaja, 1–2 cawan sehari, kerana kafein boleh sampai kepada bayi melalui susu ibu. Elak
          ubat dan jamu tanpa nasihat doktor atau ahli farmasi.
        </p>
      </section>

      <section className="seksyen-panduan">
        <h2>Jumpa doktor segera jika</h2>
        <div className="kotak-amaran">
          <Ikon n="amaran" size={22} />
          <ul>
            <li>Demam 38°C atau lebih</li>
            <li>Darah keluar banyak (tuala wanita basah dalam sejam) atau ketulan darah besar</li>
            <li>Lelehan berbau busuk</li>
            <li>Luka jahitan atau czer merah, bengkak, bernanah atau terbuka</li>
            <li>Sakit kepala teruk, pandangan kabur atau sesak nafas</li>
            <li>Sebelah kaki bengkak, merah dan sakit</li>
            <li>Sedih, cemas atau tidak boleh tidur yang berlarutan lebih 2 minggu</li>
          </ul>
        </div>
        <p>Perasaan sedih yang berpanjangan selepas bersalin bukan tanda lemah iman atau lemah semangat — ia boleh dirawat. Bercakaplah dengan suami dan doktor.</p>
      </section>

      <p className="nota-kecil">
        Panduan umum sahaja, bukan pengganti nasihat doktor — terutamanya selepas pembedahan, atau jika ada darah tinggi,
        kencing manis atau anemia.
      </p>
    </main>
  );
}
