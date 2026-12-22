import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import type { Resepi } from '../data/types';
import { RESEPI, resepiByKategori } from '../data';
import { BEKAL_LAIN } from '../lib/menu';
import { PENAPIS_SIHAT, notaSihat, tapisSihat } from '../lib/sihat';
import { TEKSTUR } from '../data/makananPertama';
import { CARA, JENIS_KUIH, JENIS_LAUK, JENIS_MINUMAN, JENIS_BAKERI, JENIS_SOS, KATEGORI, MUSIM, NEGERI_SUSUNAN, kategoriById, pautanKategori } from '../data/kategori';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { KadResepi } from '../components/KadResepi';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';
import { IDENTITI, Lencana } from '../components/Bendera';
import { GAMBAR } from '../data/gambar';
import { KadPanduan, PANDUAN_BAYI, PANDUAN_ALAHAN, PANDUAN_APA_ADA, PANDUAN_BEKAL, PANDUAN_MAKANAN_PERTAMA, PANDUAN_BORONG, PANDUAN_PANTANG, PANDUAN_PETI, PANDUAN_RAMADAN, PANDUAN_RAYA } from '../components/KadPanduan';

export function SemuaKategori() {
  useResepiSendiri();
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Kategori</h1>
      <div className="grid-kategori">
        {KATEGORI.map((k) => {
          const n = resepiByKategori(k.id).length;
          const idn = IDENTITI[k.id];
          const wakil = (idn?.wakil && GAMBAR[idn.wakil]?.src) || resepiByKategori(k.id).find((r) => r.gambar)?.gambar?.src;
          return (
            <Link key={k.id} to={pautanKategori(k.id)} className={`kad-kategori ${k.akanDatang ? 'kabur' : ''} ${k.id === 'sendiri' ? 'kad-kategori-kita' : ''} ${wakil ? 'ada-foto' : ''}`}>
              {wakil && (
                <span className="kk-foto" aria-hidden="true">
                  <img src={wakil} alt="" loading="lazy" decoding="async" />
                </span>
              )}
              <span className="bilangan">{k.akanDatang ? 'Akan datang' : `${n} resepi`}</span>
              <div className="kk-isi">
                <Lencana kategori={k.id} />
                <h2>{k.nama}</h2>
                <p>{k.keterangan}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

/** Kategori yang dipecah kepada cip (resepi boleh datang dari kategori lain). */
const KUMPULAN: Record<string, { param: string; label: string; cip: { id: string; nama: string; keterangan: string }[]; jenis: (r: Resepi) => string | undefined; lainTajuk: string; lainKet: string }> = {
  melayu: { param: 'lauk', label: 'Tapis ikut bahan utama', cip: JENIS_LAUK, jenis: (r) => r.jenisLauk, lainTajuk: 'Nasi & lain-lain', lainKet: 'Nasi lemak, nasi goreng & hidangan sepinggan' },
  kuih: { param: 'jenis', label: 'Tapis ikut jenis kuih', cip: JENIS_KUIH, jenis: (r) => r.jenisKuih, lainTajuk: 'Kuih lain', lainKet: 'Kuih yang belum bercip' }
};

/** Peringkat umur untuk seksyen Bayi & Anak (umur dalam bulan). */
export const PERINGKAT = [
  { id: '6', nama: '6–8 bulan', padan: (m: number) => m < 9 },
  { id: '9', nama: '9–11 bulan', padan: (m: number) => m >= 9 && m < 12 },
  { id: '12', nama: '1 tahun+', padan: (m: number) => m >= 12 && m < 24 },
  { id: '24', nama: '2 tahun+', padan: (m: number) => m >= 24 }
];

export function SatuKategori() {
  const { id = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const k = kategoriById(id);
  if (id === 'sendiri') return <Navigate to="/resepi-kita" replace />;
  const semua = resepiByKategori(id);
  const bayi = id === 'bayi-anak';
  const peringkat = bayi ? PERINGKAT.find((p) => p.id === params.get('umur')) : undefined;
  const teksturPilih = bayi ? TEKSTUR.find((t) => t.id === params.get('tekstur')) : undefined;
  const negeriPilih = id === 'negeri' ? params.get('negeri') : null;
  const ramadan = id === 'ramadan';
  const musimPilih = ramadan ? MUSIM.find((m) => m.id === params.get('musim')) : undefined;
  const minum = id === 'minuman';
  const jenisPilih = minum ? JENIS_MINUMAN.find((j) => j.id === params.get('jenis')) : undefined;
  const tanpaKafein = minum && params.get('anak') === '1';
  const setMinum = (jenis?: string, anak = tanpaKafein) => {
    const p: Record<string, string> = {};
    if (jenis) p.jenis = jenis;
    if (anak) p.anak = '1';
    setParams(p, { replace: true });
  };
  const sihat = id === 'sihat';
  const tapisPilih = sihat ? PENAPIS_SIHAT.find((t) => t.id === params.get('tapis')) : undefined;
  const hasilSihat = tapisPilih ? tapisSihat(RESEPI, tapisPilih.id) : [];
  const bakeriKat = id === 'bakeri';
  const jenisBakeri = bakeriKat ? JENIS_BAKERI.find((j) => j.id === params.get('jenis')) : undefined;
  const ikutBakeri = (j: (typeof JENIS_BAKERI)[number]['id']) =>
    j === 'biskut-raya' ? RESEPI.filter((r) => r.musim === 'kuih-raya') : semua.filter((r) => r.bakeri === j);
  // Fasa 22/23: Melayu (ikut bahan utama) & Kuih-muih (ikut cara masak) — senarai cip ambil dari semua kategori
  const kump = KUMPULAN[id];
  const laukPilih = kump?.cip.find((j) => j.id === params.get(kump.param));
  const ikutLauk = (j: string) => (kump ? RESEPI.filter((r) => kump.jenis(r) === j) : []);
  const melayuLain = kump ? semua.filter((r) => !kump.jenis(r)) : [];
  const sosKat = id === 'sos';
  const jenisSos = sosKat ? JENIS_SOS.find((j) => j.id === params.get('jenis')) : undefined;
  const cepat = id === 'cepat';
  const caraPilih = cepat ? CARA.find((c) => c.id === params.get('cara')) : undefined;
  // Resepi kategori lain yang juga cepat siap / sesuai bekal
  const laju = cepat ? RESEPI.filter((r) => r.kategori !== 'cepat' && r.kategori !== 'bayi-anak' && r.masa > 0 && r.masa <= 20) : [];
  const bekalLain = cepat ? RESEPI.filter((r) => BEKAL_LAIN.has(r.id)) : [];
  const ikutCara = (c: (typeof CARA)[number]['id']) => [
    ...semua.filter((r) => r.cara?.includes(c)),
    ...(c === '20-minit' ? laju : c === 'bekal' ? bekalLain : [])
  ];
  const senarai: Resepi[] = laukPilih
    ? ikutLauk(laukPilih.id)
    : jenisBakeri
    ? ikutBakeri(jenisBakeri.id)
    : jenisSos
    ? semua.filter((r) => r.sos === jenisSos.id)
    : minum
    ? semua.filter((r) => (!jenisPilih || r.minuman === jenisPilih.id) && (!tanpaKafein || !r.kafein))
    : caraPilih
    ? ikutCara(caraPilih.id)
    : peringkat
    ? semua.filter((r) => peringkat.padan(r.umurMin ?? 0))
    : teksturPilih
    ? semua.filter((r) => r.tekstur === teksturPilih.id)
    : negeriPilih
      ? semua.filter((r) => r.negeri === negeriPilih)
      : musimPilih
        ? semua.filter((r) => r.musim === musimPilih.id)
        : semua;
  if (!k) return <main className="halaman"><p>Kategori tidak dijumpai.</p></main>;
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Kategori
      </Link>
      <div className="tajuk-lencana">
        <Lencana kategori={k.id} tinggi={26} ikonSaiz={22} />
        {IDENTITI[k.id]?.asal && <span>Asal: {IDENTITI[k.id]?.asal}</span>}
      </div>
      <h1 className="tajuk-halaman">{k.nama}</h1>
      <p className="sub-halaman">{k.keterangan}</p>
      {id === 'berpantang' && <KadPanduan {...PANDUAN_PANTANG} />}
      {ramadan && (
        <>
          <div className="dua-panduan">
            <KadPanduan {...PANDUAN_RAMADAN} />
            <KadPanduan {...PANDUAN_RAYA} />
          </div>
          <div className="cip-baris" role="group" aria-label="Tapis ikut bahagian">
            <button type="button" className={`cip ${!musimPilih ? 'cip-aktif' : ''}`} aria-pressed={!musimPilih} onClick={() => setParams({}, { replace: true })}>
              Semua
            </button>
            {MUSIM.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`cip ${musimPilih?.id === m.id ? 'cip-aktif' : ''}`}
                aria-pressed={musimPilih?.id === m.id}
                onClick={() => setParams({ musim: m.id }, { replace: true })}
              >
                {m.nama} <span className="cip-n">{semua.filter((r) => r.musim === m.id).length}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {minum && (
        <>
          <div className="cip-baris" role="group" aria-label="Tapis ikut jenis minuman">
            <button type="button" className={`cip ${!jenisPilih ? 'cip-aktif' : ''}`} aria-pressed={!jenisPilih} onClick={() => setMinum()}>
              Semua
            </button>
            {JENIS_MINUMAN.filter((j) => semua.some((r) => r.minuman === j.id && (!tanpaKafein || !r.kafein))).map((j) => (
              <button
                key={j.id}
                type="button"
                className={`cip ${jenisPilih?.id === j.id ? 'cip-aktif' : ''}`}
                aria-pressed={jenisPilih?.id === j.id}
                onClick={() => setMinum(j.id)}
              >
                {j.nama} <span className="cip-n">{semua.filter((r) => r.minuman === j.id && (!tanpaKafein || !r.kafein)).length}</span>
              </button>
            ))}
          </div>
          <label className="suis gelap suis-anak">
            <input type="checkbox" checked={tanpaKafein} onChange={(e) => setMinum(jenisPilih?.id, e.target.checked)} />
            <span>
              Tanpa kafein — sesuai anak <small>(sembunyikan kopi & teh)</small>
            </span>
          </label>
          {tanpaKafein && (
            <div className="kotak-info-minum" role="note">
              <strong>Minuman anak-anak</strong>
              <ul>
                <li>Air kosong & susu ialah minuman utama. Bayi bawah 6 bulan: susu ibu/formula sahaja, tiada air lain.</li>
                <li>Jus buah: tiada untuk bawah 1 tahun; si 2 tahun paling banyak ½ cawan sehari, si 5 tahun ¾ cawan.</li>
                <li>Madu dilarang bawah 1 tahun. Kurangkan gula & susu pekat dalam bahagian anak.</li>
                <li>Biji selasih, cincau & jeli: kembangkan / potong kecil — risiko tercekik.</li>
              </ul>
            </div>
          )}
          {jenisPilih && <p className="seksyen-ket">{jenisPilih.keterangan}</p>}
        </>
      )}
      {sihat && (
        <>
          <div className="cip-baris" role="group" aria-label="Tapis ikut khasiat">
            <button type="button" className={`cip ${!tapisPilih ? 'cip-aktif' : ''}`} aria-pressed={!tapisPilih} onClick={() => setParams({}, { replace: true })}>
              Resepi sihat <span className="cip-n">{semua.length}</span>
            </button>
            {PENAPIS_SIHAT.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`cip ${tapisPilih?.id === t.id ? 'cip-aktif' : ''}`}
                aria-pressed={tapisPilih?.id === t.id}
                onClick={() => setParams({ tapis: t.id }, { replace: true })}
              >
                {t.nama}
              </button>
            ))}
          </div>
          {tapisPilih && (
            <p className="seksyen-ket">
              {tapisPilih.keterangan}. {hasilSihat.length} resepi. Angka ialah anggaran daripada bahan resepi.
            </p>
          )}
        </>
      )}
      {kump && (
        <div className="cip-baris" role="group" aria-label={kump.label}>
          <button type="button" className={`cip ${!laukPilih ? 'cip-aktif' : ''}`} aria-pressed={!laukPilih} onClick={() => setParams({}, { replace: true })}>
            Semua
          </button>
          {kump.cip.map((j) => (
            <button
              key={j.id}
              type="button"
              className={`cip ${laukPilih?.id === j.id ? 'cip-aktif' : ''}`}
              aria-pressed={laukPilih?.id === j.id}
              onClick={() => setParams({ [kump.param]: j.id }, { replace: true })}
            >
              {j.nama} <span className="cip-n">{ikutLauk(j.id).length}</span>
            </button>
          ))}
        </div>
      )}
      {laukPilih && <p className="seksyen-ket">{laukPilih.keterangan}</p>}
      {bakeriKat && (
        <div className="cip-baris" role="group" aria-label="Tapis ikut jenis bakeri">
          <button type="button" className={`cip ${!jenisBakeri ? 'cip-aktif' : ''}`} aria-pressed={!jenisBakeri} onClick={() => setParams({}, { replace: true })}>
            Semua
          </button>
          {JENIS_BAKERI.map((j) => (
            <button
              key={j.id}
              type="button"
              className={`cip ${jenisBakeri?.id === j.id ? 'cip-aktif' : ''}`}
              aria-pressed={jenisBakeri?.id === j.id}
              onClick={() => setParams({ jenis: j.id }, { replace: true })}
            >
              {j.nama} <span className="cip-n">{ikutBakeri(j.id).length}</span>
            </button>
          ))}
        </div>
      )}
      {sosKat && (
        <div className="cip-baris" role="group" aria-label="Tapis ikut jenis">
          <button type="button" className={`cip ${!jenisSos ? 'cip-aktif' : ''}`} aria-pressed={!jenisSos} onClick={() => setParams({}, { replace: true })}>
            Semua
          </button>
          {JENIS_SOS.map((j) => (
            <button
              key={j.id}
              type="button"
              className={`cip ${jenisSos?.id === j.id ? 'cip-aktif' : ''}`}
              aria-pressed={jenisSos?.id === j.id}
              onClick={() => setParams({ jenis: j.id }, { replace: true })}
            >
              {j.nama} <span className="cip-n">{semua.filter((r) => r.sos === j.id).length}</span>
            </button>
          ))}
        </div>
      )}
      {cepat && (
        <>
          <div className="tiga-panduan">
            <KadPanduan {...PANDUAN_APA_ADA} />
            <KadPanduan {...PANDUAN_BORONG} />
            <KadPanduan {...PANDUAN_PETI} />
            <KadPanduan {...PANDUAN_BEKAL} />
          </div>
          <div className="cip-baris" role="group" aria-label="Tapis ikut cara masak">
            <button type="button" className={`cip ${!caraPilih ? 'cip-aktif' : ''}`} aria-pressed={!caraPilih} onClick={() => setParams({}, { replace: true })}>
              Semua
            </button>
            {CARA.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`cip ${caraPilih?.id === c.id ? 'cip-aktif' : ''}`}
                aria-pressed={caraPilih?.id === c.id}
                onClick={() => setParams({ cara: c.id }, { replace: true })}
              >
                {c.nama} <span className="cip-n">{ikutCara(c.id).length}</span>
              </button>
            ))}
          </div>
          {caraPilih && <p className="seksyen-ket">{caraPilih.keterangan}</p>}
        </>
      )}
      {bayi && (
        <>
          <div className="tiga-panduan">
            <KadPanduan {...PANDUAN_MAKANAN_PERTAMA} />
            <KadPanduan {...PANDUAN_ALAHAN} />
            <KadPanduan {...PANDUAN_BAYI} />
          </div>
          <div className="cip-baris" role="group" aria-label="Tapis ikut umur">
            <button
              type="button"
              className={`cip ${!peringkat && !teksturPilih ? 'cip-aktif' : ''}`}
              aria-pressed={!peringkat && !teksturPilih}
              onClick={() => setParams({}, { replace: true })}
            >
              Semua
            </button>
            {PERINGKAT.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`cip ${peringkat?.id === p.id ? 'cip-aktif' : ''}`}
                aria-pressed={peringkat?.id === p.id}
                onClick={() => setParams({ umur: p.id }, { replace: true })}
              >
                {p.nama} <span className="cip-n">{semua.filter((r) => p.padan(r.umurMin ?? 0)).length}</span>
              </button>
            ))}
          </div>
          <div className="cip-baris" role="group" aria-label="Tapis ikut tekstur">
            {TEKSTUR.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`cip ${teksturPilih?.id === t.id ? 'cip-aktif' : ''}`}
                aria-pressed={teksturPilih?.id === t.id}
                onClick={() => setParams(teksturPilih?.id === t.id ? {} : { tekstur: t.id }, { replace: true })}
              >
                {t.nama} <span className="cip-n">{semua.filter((r) => r.tekstur === t.id).length}</span>
              </button>
            ))}
          </div>
          {teksturPilih && <p className="seksyen-ket">{teksturPilih.umur}: {teksturPilih.teks}</p>}
        </>
      )}
      {id === 'negeri' && (
        <div className="cip-baris" role="group" aria-label="Tapis ikut negeri">
          <button
            type="button"
            className={`cip ${!negeriPilih ? 'cip-aktif' : ''}`}
            aria-pressed={!negeriPilih}
            onClick={() => setParams({}, { replace: true })}
          >
            Semua negeri
          </button>
          {NEGERI_SUSUNAN.filter((n) => semua.some((r) => r.negeri === n)).map((n) => (
            <button
              key={n}
              type="button"
              className={`cip ${negeriPilih === n ? 'cip-aktif' : ''}`}
              aria-pressed={negeriPilih === n}
              onClick={() => setParams({ negeri: n }, { replace: true })}
            >
              {n} <span className="cip-n">{semua.filter((r) => r.negeri === n).length}</span>
            </button>
          ))}
        </div>
      )}
      {tapisPilih ? (
        <div className="grid-kad">
          {hasilSihat.map((h) => (
            <KadResepi key={h.r.id} r={h.r} nota={notaSihat(h)} />
          ))}
        </div>
      ) : kump && !laukPilih ? (
        <>
          {kump.cip.map((j) => (
            <section key={j.id} className="seksyen" aria-labelledby={`lauk-${j.id}`}>
              <div className="seksyen-kepala">
                <div>
                  <h2 id={`lauk-${j.id}`}>{j.nama}</h2>
                  <p className="seksyen-ket">{j.keterangan}</p>
                </div>
                <Link to={`/kategori/${id}?${kump.param}=${j.id}`} replace>
                  Semua
                </Link>
              </div>
              <div className="grid-kad">
                {[...ikutLauk(j.id)].sort((x, y) => Number(!!y.gambar) - Number(!!x.gambar)).slice(0, 4).map((r) => (
                  <KadResepi key={r.id} r={r} />
                ))}
              </div>
            </section>
          ))}
          {melayuLain.length > 0 && (
            <section className="seksyen" aria-labelledby="lauk-lain">
              <div className="seksyen-kepala">
                <div>
                  <h2 id="lauk-lain">{kump.lainTajuk}</h2>
                  <p className="seksyen-ket">{kump.lainKet}</p>
                </div>
              </div>
              <div className="grid-kad">
                {melayuLain.map((r) => (
                  <KadResepi key={r.id} r={r} />
                ))}
              </div>
            </section>
          )}
        </>
      ) : bakeriKat && !jenisBakeri ? (
        JENIS_BAKERI.map((j) => (
          <section key={j.id} className="seksyen" aria-labelledby={`bakeri-${j.id}`}>
            <div className="seksyen-kepala">
              <div>
                <h2 id={`bakeri-${j.id}`}>{j.nama}</h2>
                <p className="seksyen-ket">{j.keterangan}</p>
              </div>
            </div>
            <div className="grid-kad">
              {ikutBakeri(j.id).map((r) => (
                <KadResepi key={r.id} r={r} />
              ))}
            </div>
          </section>
        ))
      ) : sosKat && !jenisSos ? (
        JENIS_SOS.map((j) => (
          <section key={j.id} className="seksyen" aria-labelledby={`sos-${j.id}`}>
            <div className="seksyen-kepala">
              <div>
                <h2 id={`sos-${j.id}`}>{j.nama}</h2>
                <p className="seksyen-ket">{j.keterangan}</p>
              </div>
            </div>
            <div className="grid-kad">
              {semua
                .filter((r) => r.sos === j.id)
                .map((r) => (
                  <KadResepi key={r.id} r={r} />
                ))}
            </div>
          </section>
        ))
      ) : cepat && !caraPilih ? (
        <>
          {CARA.map((c) => (
            <section key={c.id} className="seksyen" aria-labelledby={`cara-${c.id}`}>
              <div className="seksyen-kepala">
                <div>
                  <h2 id={`cara-${c.id}`}>{c.nama}</h2>
                  <p className="seksyen-ket">{c.keterangan}</p>
                </div>
              </div>
              <div className="grid-kad">
                {semua
                  .filter((r) => r.cara?.[0] === c.id)
                  .map((r) => (
                    <KadResepi key={r.id} r={r} />
                  ))}
              </div>
            </section>
          ))}
          <section className="seksyen" aria-labelledby="cara-lain">
            <div className="seksyen-kepala">
              <div>
                <h2 id="cara-lain">Dari kategori lain — siap 20 minit</h2>
                <p className="seksyen-ket">{laju.length} resepi sedia ada yang juga cepat</p>
              </div>
            </div>
            <div className="grid-kad">
              {laju.map((r) => (
                <KadResepi key={r.id} r={r} />
              ))}
            </div>
          </section>
        </>
      ) : minum && !jenisPilih ? (
        JENIS_MINUMAN.map((j) => {
          const l = senarai.filter((r) => r.minuman === j.id);
          if (!l.length) return null;
          return (
            <section key={j.id} className="seksyen" aria-labelledby={`jenis-${j.id}`}>
              <div className="seksyen-kepala">
                <div>
                  <h2 id={`jenis-${j.id}`}>{j.nama}</h2>
                  <p className="seksyen-ket">{j.keterangan}</p>
                </div>
                <Link to={{ search: `?jenis=${j.id}${tanpaKafein ? '&anak=1' : ''}` }} replace>
                  Semua
                </Link>
              </div>
              <div className="grid-kad">
                {l.map((r) => (
                  <KadResepi key={r.id} r={r} />
                ))}
              </div>
            </section>
          );
        })
      ) : ramadan && !musimPilih ? (
        MUSIM.map((m) => (
          <section key={m.id} className="seksyen" aria-labelledby={`musim-${m.id}`}>
            <div className="seksyen-kepala">
              <div>
                <h2 id={`musim-${m.id}`}>{m.nama}</h2>
                <p className="seksyen-ket">{m.keterangan}</p>
              </div>
            </div>
            <div className="grid-kad">
              {semua
                .filter((r) => r.musim === m.id)
                .map((r) => (
                  <KadResepi key={r.id} r={r} />
                ))}
            </div>
          </section>
        ))
      ) : senarai.length ? (
        <div className="grid-kad">
          {senarai.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <div className="kosong">
          <Ikon n="periuk" size={40} />
          <p>Resepi untuk kategori ini sedang disediakan. Akan datang dalam fasa seterusnya, insya-Allah.</p>
        </div>
      )}
    </main>
  );
}
