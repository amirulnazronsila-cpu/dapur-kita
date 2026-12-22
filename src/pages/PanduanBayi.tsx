import { Link } from 'react-router-dom';
import { resepiByKategori } from '../data';
import { useStored } from '../lib/storage';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';
import { BarisResepi } from '../components/KadResepi';
import { PERINGKAT } from './Kategori';
import { kiraUmur } from '../lib/makananPertama';
import { TEKSTUR } from '../data/makananPertama';
import { KadPanduan, PANDUAN_ALAHAN, PANDUAN_MAKANAN_PERTAMA } from '../components/KadPanduan';

const tarikhBM = (d: Date) => d.toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });

function UmurSiKecil() {
  const [lahir, setLahir] = useStored<string>('tarikhLahirBayi', '');
  const d = lahir ? new Date(lahir + 'T00:00:00') : null;
  const sah = d && !isNaN(d.getTime()) && d.getTime() <= Date.now();
  const umur = sah ? kiraUmur(d) : null;
  const enamBulan = sah ? new Date(d.getFullYear(), d.getMonth() + 6, d.getDate()) : null;
  const peringkat = umur && umur.bulan >= 6 ? PERINGKAT.find((p) => p.padan(umur.bulan)) : undefined;
  const sesuai = umur ? resepiByKategori('bayi-anak').filter((r) => (r.umurMin ?? 0) <= umur.bulan).slice(-3) : [];

  return (
    <section className="kad-umur" aria-labelledby="umur-tajuk">
      <h2 id="umur-tajuk">Umur si kecil</h2>
      <label className="medan">
        <span>Tarikh lahir</span>
        <input type="date" value={lahir} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setLahir(e.target.value)} />
      </label>
      {umur && (
        <div className="umur-hasil">
          <p className="umur-besar">
            {umur.bulan >= 24
              ? `${Math.floor(umur.bulan / 12)} tahun ${umur.bulan % 12} bulan`
              : `${umur.bulan} bulan ${umur.hari} hari`}
          </p>
          {umur.bulan < 6 ? (
            <p>
              Susu ibu (atau formula) <strong>sahaja</strong> buat masa ini — tiada air, bubur atau makanan lain. Makanan
              pejal boleh dimulakan sekitar <strong>{tarikhBM(enamBulan!)}</strong>, bila doktor atau klinik kesihatan
              setuju bayi sudah bersedia.
            </p>
          ) : (
            <p>
              Peringkat sekarang: <strong>{peringkat?.nama}</strong>.{' '}
              <Link to={`/kategori/bayi-anak?umur=${peringkat?.id}`}>Lihat resepi peringkat ini</Link>
            </p>
          )}
          {umur.bulan >= 6 && sesuai.length > 0 && (
            <div className="senarai-baris">
              {sesuai.map((r) => (
                <BarisResepi key={r.id} r={r} />
              ))}
            </div>
          )}
        </div>
      )}
      <p className="nota-kecil">Disimpan dalam telefon ini sahaja.</p>
    </section>
  );
}


export default function PanduanBayi() {
  return (
    <main className="halaman panduan">
      <Batik tinggi={160} />
      <Link to="/kategori/bayi-anak" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Bayi & Anak
      </Link>
      <h1 className="tajuk-halaman">Panduan Makan Bayi</h1>
      <p className="sub-halaman">Ringkasan untuk rujukan cepat di dapur. Ikut nasihat doktor dan klinik kesihatan anda.</p>

      <UmurSiKecil />

      <section className="seksyen-panduan">
        <h2>Bila boleh mula?</h2>
        <p>
          Sekitar <strong>6 bulan</strong>. Sebelum itu susu ibu atau formula sahaja. Teruskan susu ibu bersama makanan
          sehingga 2 tahun jika boleh.
        </p>
        <h3>Tanda bayi sudah bersedia</h3>
        <ul className="senarai-tanda">
          <li>Boleh duduk dengan sokongan dan kepala tegak stabil</li>
          <li>Berminat melihat dan mencapai makanan</li>
          <li>Tidak lagi menolak sudu keluar dengan lidah</li>
          <li>Boleh bawa tangan atau barang ke mulut</li>
        </ul>
      </section>

      <section className="seksyen-panduan">
        <h2>Tekstur ikut umur</h2>
        <ol className="garis-masa">
          {TEKSTUR.map((t) => (
            <li key={t.id}>
              <strong>
                {t.umur} · {t.nama}
              </strong>
              <span>
                {t.teks} <Link to={`/kategori/bayi-anak?tekstur=${t.id}`}>Lihat resepi</Link>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="seksyen-panduan">
        <h2>Jangan beri sebelum 1 tahun</h2>
        <div className="grid-larangan">
          {[
            ['Madu', 'Risiko botulisme bayi — walaupun sedikit, walaupun dalam masakan.'],
            ['Garam & kiub perasa', 'Buah pinggang bayi belum mampu. Termasuk kicap, sos tiram dan stok kiub.'],
            ['Gula & minuman manis', 'Termasuk jus buah, sirap, air tebu dan minuman berkarbonat.'],
            ['Teh & kopi', 'Kafein, dan teh mengurangkan penyerapan zat besi.'],
            ['Susu lembu sebagai minuman utama', 'Boleh digunakan sedikit dalam masakan selepas 6 bulan.'],
            ['Telur separuh masak', 'Telur mesti masak penuh — kuning dan putih keras.'],
            ['Ikan tinggi merkuri', 'Ikan todak, jerung dan marlin — elak untuk budak juga.'],
            ['Kacang utuh', 'Bahaya tercekik. Kacang yang dikisar licin (mentega kacang) boleh.']
          ].map(([t, k]) => (
            <div key={t} className="larangan">
              <Ikon n="tutup" size={18} strokeWidth={2.6} />
              <div>
                <strong>{t}</strong>
                <span>{k}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="seksyen-panduan">
        <h2>Bahaya tercekik (bawah 5 tahun)</h2>
        <div className="kotak-amaran">
          <Ikon n="amaran" size={22} />
          <ul>
            <li>Anggur & tomato ceri — potong 4 memanjang</li>
            <li>Sosej — potong memanjang, kemudian kecil</li>
            <li>Kacang utuh, bertih jagung, gula-gula keras</li>
            <li>Epal & lobak merah mentah — kukus atau parut</li>
            <li>Tulang ikan — raba isi dengan jari dahulu</li>
            <li>Jeli konjak dalam cawan kecil</li>
          </ul>
        </div>
        <p>Sentiasa duduk tegak semasa makan dan jangan tinggalkan anak makan seorang diri.</p>
      </section>

      <section className="seksyen-panduan">
        <h2>Makanan alahan</h2>
        <p>
          Alahan biasa — telur, kacang tanah, susu lembu, gandum, ikan, udang, soya, bijan, badam/gajus — patut{' '}
          <strong>dikenalkan sebelum 12 bulan</strong>, satu alahan baru pada satu masa, mula ¼ sudu teh pada waktu siang.
          Bila sudah kenal, teruskan kira-kira 2 kali seminggu. Menangguh tidak mengurangkan risiko alahan.
        </p>
        <p>
          Hentikan dan dapatkan nasihat doktor jika muncul ruam, bengkak bibir atau mata, atau muntah.
          <strong> Sukar bernafas, pucat atau lembik — telefon 999.</strong>
        </p>
        <KadPanduan {...PANDUAN_ALAHAN} />
        <KadPanduan {...PANDUAN_MAKANAN_PERTAMA} />
      </section>

      <section className="seksyen-panduan">
        <h2>Simpanan & kebersihan</h2>
        <ul className="senarai-tanda">
          <li>Puri sayur & buah dalam peti sejuk: sehingga 2 hari. Yang ada nasi, daging, ayam, ikan atau telur: 1 hari sahaja</li>
          <li>Dalam peti beku (acuan ais bertutup): sehingga 1 bulan</li>
          <li>Jangan bekukan semula makanan yang sudah dicairkan</li>
          <li>Cedok ke mangkuk dahulu — jangan suap terus dari bekas simpanan</li>
          <li>Makanan bayi dalam paket: semak logo halal JAKIM dan tarikh luput</li>
        </ul>
      </section>

      <p className="nota-kecil">
        Disusun berdasarkan garis panduan pemakanan bayi yang umum (WHO dan Kementerian Kesihatan Malaysia). Ia bukan
        pengganti nasihat doktor, terutamanya untuk bayi pramatang, alahan atau masalah kesihatan.
      </p>
    </main>
  );
}
