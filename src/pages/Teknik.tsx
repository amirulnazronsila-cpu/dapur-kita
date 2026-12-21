// Fasa 19: Teknik Asas — senarai teknik & halaman satu teknik.
import { Link, useParams } from 'react-router-dom';
import { KUMPULAN_TEKNIK, TEKNIK, teknikById, type Teknik } from '../data/teknik';
import { GAMBAR } from '../data/gambar';
import { RESEPI } from '../data';
import { useTeknikMahir } from '../lib/storage';
import { KadResepi } from '../components/KadResepi';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';

function FotoTeknik({ t, eager = false }: { t: Teknik; eager?: boolean }) {
  const g = GAMBAR[t.id];
  if (!g) return <div className="foto foto-kosong" role="img" aria-label={`Gambar ${t.nama} belum ada`}><span>{t.nama}</span></div>;
  return <img className="foto" src={g.src} alt={t.nama} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function SemuaTeknik() {
  const [mahir] = useTeknikMahir();
  const n = TEKNIK.filter((t) => mahir.includes(t.id)).length;
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Utama
      </Link>
      <h1 className="tajuk-halaman">Teknik Asas</h1>
      <p className="sub-halaman">Kemahiran dapur yang buat setiap resepi menjadi — dari pegang pisau sampai rempah pecah minyak.</p>

      <div className="kemajuan-teknik" role="group" aria-label="Kemajuan teknik">
        <div>
          <strong>{n} / {TEKNIK.length}</strong> teknik dikuasai
          <span>{n === TEKNIK.length ? 'Tahniah — chef rumah!' : n === 0 ? 'Mula dengan "Tumis sampai pecah minyak".' : 'Teruskan — sikit lagi!'}</span>
        </div>
        <div className="bar-kemajuan" aria-hidden="true">
          <span style={{ width: `${(n / TEKNIK.length) * 100}%` }} />
        </div>
      </div>

      {KUMPULAN_TEKNIK.map((k) => {
        const senarai = TEKNIK.filter((t) => t.kumpulan === k.id);
        if (!senarai.length) return null;
        return (
          <section key={k.id} className="seksyen" aria-labelledby={`tk-${k.id}`}>
            <div>
              <h2 id={`tk-${k.id}`} className="tajuk-kumpulan-teknik">{k.nama}</h2>
              <p className="seksyen-ket">{k.keterangan}</p>
            </div>
            <div className="grid-teknik">
              {senarai.map((t) => (
                <Link key={t.id} to={`/teknik/${t.id}`} className="kad-teknik">
                  <div className="kad-teknik-foto">
                    <FotoTeknik t={t} />
                    {mahir.includes(t.id) && (
                      <span className="tag-mahir">
                        <Ikon n="tick" size={13} /> Dikuasai
                      </span>
                    )}
                  </div>
                  <div className="kad-teknik-isi">
                    <h3>{t.nama}</h3>
                    <p>{t.ringkas}</p>
                    <span className="meta-teknik">
                      <span className={`tahap tahap-${t.tahap === 'Asas' ? 'asas' : 'sederhana'}`}>{t.tahap}</span>
                      <span className="meta-i">
                        <Ikon n="jam" size={14} /> {t.masa}
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}

export function SatuTeknik() {
  const { id = '' } = useParams();
  const t = teknikById(id);
  const [mahir, setMahir] = useTeknikMahir();
  if (!t) return <main className="halaman"><p>Teknik tidak dijumpai. <Link to="/teknik">Semua teknik</Link></p></main>;
  const dah = mahir.includes(t.id);
  const resepi = t.resepi.map((rid) => RESEPI.find((r) => r.id === rid)).filter((r) => !!r);
  const kumpulan = KUMPULAN_TEKNIK.find((k) => k.id === t.kumpulan);
  const i = TEKNIK.indexOf(t);
  const seterus = TEKNIK[(i + 1) % TEKNIK.length];
  const g = GAMBAR[t.id];
  return (
    <main className="halaman teknik">
      <Link to="/teknik" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Teknik Asas
      </Link>
      <div className="teknik-hero">
        <FotoTeknik t={t} eager />
      </div>
      <p className="eyebrow">{kumpulan?.nama}</p>
      <h1 className="tajuk-halaman">{t.nama}</h1>
      <p className="sub-halaman">{t.ringkas}</p>
      <div className="meta-teknik besar">
        <span className={`tahap tahap-${t.tahap === 'Asas' ? 'asas' : 'sederhana'}`}>{t.tahap}</span>
        <span className="meta-i">
          <Ikon n="jam" size={15} /> Latihan {t.masa}
        </span>
      </div>

      <section className="kotak-kenapa" aria-labelledby="t-kenapa">
        <h2 id="t-kenapa">Kenapa penting</h2>
        <p>{t.kenapa}</p>
      </section>

      <section className="seksyen" aria-labelledby="t-alat">
        <h2 id="t-alat" className="tajuk-kumpulan-teknik">Alat</h2>
        <ul className="senarai-alat">
          {t.alat.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section className="langkah" aria-labelledby="t-cara">
        <h2 id="t-cara">Cara</h2>
        <ol>
          {t.langkah.map((l, n) => (
            <li key={n}>
              <span className="no-langkah" aria-hidden="true">{n + 1}</span>
              <div>
                <p className="teks-langkah-teknik">
                  {l.teks}
                  {l.minit && (
                    <span className="minit">
                      <Ikon n="jam" size={14} /> {l.minit} min
                    </span>
                  )}
                </p>
                {l.tip && (
                  <p className="petua">
                    <Ikon n="mentol" size={16} /> {l.tip}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="kotak-tanda" aria-labelledby="t-tanda">
        <h2 id="t-tanda">
          <Ikon n="tick" size={20} /> Tanda dah betul
        </h2>
        <ul>
          {t.tanda.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className="seksyen" aria-labelledby="t-silap">
        <h2 id="t-silap" className="tajuk-kumpulan-teknik">Kesilapan biasa</h2>
        <div className="grid-silap">
          {t.kesilapan.map((k) => (
            <div key={k.salah} className="kad-silap">
              <p className="salah">
                <span aria-hidden="true"><Ikon n="tutup" size={14} /></span>
                <span><span className="sr-only">Salah: </span>{k.salah}</span>
              </p>
              <p className="betul">
                <span aria-hidden="true"><Ikon n="tick" size={14} /></span>
                <span><span className="sr-only">Betul: </span>{k.betul}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {t.awas && (
        <p className="kotak-awas">
          <Ikon n="amaran" size={18} />
          <span>{t.awas}</span>
        </p>
      )}

      <button type="button" className={`butang-mahir ${dah ? 'dah' : ''}`} aria-pressed={dah} onClick={() => setMahir((m) => (dah ? m.filter((x) => x !== t.id) : [...m, t.id]))}>
        <Ikon n={dah ? 'tick' : 'bintang'} size={20} />
        {dah ? 'Dah dikuasai' : 'Tandakan: saya dah kuasai teknik ini'}
      </button>

      {resepi.length > 0 && (
        <section className="seksyen" aria-labelledby="t-latih">
          <div className="seksyen-kepala">
            <h2 id="t-latih">Latih dengan resepi ini</h2>
          </div>
          <div className="grid-kad">
            {resepi.map((r) => (
              <KadResepi key={r.id} r={r} />
            ))}
          </div>
        </section>
      )}

      <Link to={`/teknik/${seterus.id}`} className="teknik-seterus">
        <span>Teknik seterusnya</span>
        <strong>{seterus.nama}</strong>
        <Ikon n="anakPanah" size={20} />
      </Link>
      {g && (
        <p className="kredit-foto">
          Foto: {g.kredit}
          {g.lesen ? `, ${g.lesen}` : ''} — <a href={g.sumber} target="_blank" rel="noreferrer">Wikimedia Commons</a>
        </p>
      )}
    </main>
  );
}
