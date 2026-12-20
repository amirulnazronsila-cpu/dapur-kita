import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RESEPI } from '../data';
import { ALAHAN } from '../data/makananPertama';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { BarisResepi } from '../components/KadResepi';
import { KotakKecemasan, LembaranCatat } from '../components/CatatMakanan';
import { LANGKAH_ALAHAN, langkahAlahan, statusMakanan, teksBilaLepas, useCatatan } from '../lib/makananPertama';

const LANGKAH = [
  ['Mula bila sudah biasa makan', 'Selepas bayi sudah makan beberapa makanan pertama (bubur, sayur, buah) dan sihat — tidak demam, tidak selesema.'],
  ['Waktu siang, di rumah', 'Beri pada waktu pagi atau tengah hari supaya ada orang dewasa memerhati selepas makan. Jangan sebelum tidur.'],
  ['¼ sudu teh dahulu', 'Campur ¼ sudu teh makanan alahan ke dalam makanan biasa yang bayi sudah suka (cth. puri labu).'],
  ['Tiada reaksi? Tambah sikit', 'Kali seterusnya beri ½ sudu teh, kemudian tambah sedikit demi sedikit ikut selera.'],
  ['Satu alahan baru pada satu masa', 'Jangan mula dua alahan baru pada hari yang sama — supaya senang tahu punca jika ada reaksi.'],
  ['Teruskan selalu', 'Bila sudah kenal, beri sebahagian daripada makanan biasa, kira-kira 2 kali seminggu. Berhenti lama boleh hilangkan "kebiasaan" badan.']
];

export default function AlahanBayi() {
  const [log] = useCatatan();
  const [catat, setCatat] = useState<string | null>(null);

  return (
    <main className="halaman panduan">
      <Batik tinggi={160} />
      <Link to="/makanan-pertama" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Makanan Pertama
      </Link>
      <h1 className="tajuk-halaman">Kenalkan Makanan Alahan</h1>
      <p className="sub-halaman">
        Langkah demi langkah untuk 9 alahan utama. Garis panduan terkini: kenalkan sebelum umur 12 bulan — menangguh tidak
        mengurangkan risiko alahan.
      </p>

      <div className="kotak-mula">
        <p>
          <strong>Bincang dengan doktor dahulu</strong> jika si kecil ada ekzema teruk, sudah ada alahan makanan, atau pernah ada
          reaksi. Doktor mungkin mahu mengenalkan alahan di klinik.
        </p>
      </div>

      <section className="seksyen-panduan">
        <h2>Cara selamat</h2>
        <ol className="garis-masa">
          {LANGKAH.map(([t, k]) => (
            <li key={t}>
              <strong>{t}</strong>
              <span>{k}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="seksyen" aria-labelledby="t-9">
        <div className="seksyen-kepala">
          <h2 id="t-9">9 alahan utama</h2>
        </div>
        <div className="senarai-alahan">
          {ALAHAN.map((m) => {
            const s = statusMakanan(m.id, log);
            const l = langkahAlahan(s);
            const resepi = RESEPI.filter((r) => r.kenalkan?.includes(m.id)).slice(0, 3);
            return (
              <article key={m.id} className={`kad-alahan ${s.reaksi ? 'reaksi' : l >= 3 ? 'kenal' : ''}`}>
                <header>
                  <h3>{m.nama}</h3>
                  <span className={`pil-status ${s.reaksi ? 'lewat' : l >= 3 ? '' : l > 0 ? 'segera' : 'belum'}`}>
                    {s.reaksi ? 'Ada reaksi — jumpa doktor' : LANGKAH_ALAHAN[l]}
                  </span>
                </header>
                <span className="titik-langkah besar" aria-hidden="true">
                  {[1, 2, 3].map((n) => (
                    <i key={n} className={!s.reaksi && n <= l ? 'on' : ''} />
                  ))}
                  {s.terakhir && <em>Terakhir: {teksBilaLepas(s.terakhir)}</em>}
                </span>
                <p>
                  <strong>Cara:</strong> {m.cara}
                </p>
                {m.jangan && (
                  <p className="jangan">
                    <strong>Jangan:</strong> {m.jangan}
                  </p>
                )}
                {m.semakHalal && <span className="semak-halal">Semak logo halal JAKIM</span>}
                {resepi.length > 0 && (
                  <div className="senarai-baris">
                    {resepi.map((r) => (
                      <BarisResepi key={r.id} r={r} label="Resepi" />
                    ))}
                  </div>
                )}
                <button type="button" className="btn btn-garis penuh" onClick={() => setCatat(m.id)} disabled={!!s.reaksi && s.reaksi === 'teruk'}>
                  <Ikon n="pensel" size={18} /> Catat {m.nama.split(' (')[0].toLowerCase()}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="seksyen-panduan" aria-labelledby="t-tanda">
        <h2 id="t-tanda">Tanda alahan</h2>
        <div className="dua-tanda">
          <div className="tanda-ringan">
            <h3>Ringan – sederhana</h3>
            <ul>
              <li>Bengkak muka, bibir atau sekeliling mata</li>
              <li>Ruam, bintat atau gatal pada kulit</li>
              <li>Muntah, sakit perut (meragam, menangis tak berhenti)</li>
            </ul>
            <p>
              <strong>Buat:</strong> berhenti beri makanan itu. Ambil gambar ruam. Hubungi doktor atau klinik kesihatan. Perhatikan
              bayi — tanda ringan boleh menjadi teruk.
            </p>
          </div>
          <div className="tanda-teruk">
            <h3>Teruk (anafilaksis)</h3>
            <ul>
              <li>Sukar bernafas atau bernafas berbunyi</li>
              <li>Batuk berterusan atau berdehit</li>
              <li>Bengkak lidah, tekak ketat</li>
              <li>Suara atau tangisan serak</li>
              <li>Pucat dan lembik</li>
            </ul>
          </div>
        </div>
        <KotakKecemasan />
      </section>

      {catat && <LembaranCatat pilihan={[catat]} tutup={() => setCatat(null)} />}
      <p className="nota-kecil">
        Berdasarkan ASCIA (Australasian Society of Clinical Immunology and Allergy) — How to introduce solid foods (2024) dan
        Allergic reactions: signs & symptoms (2024). Bukan pengganti nasihat doktor.
      </p>
    </main>
  );
}
