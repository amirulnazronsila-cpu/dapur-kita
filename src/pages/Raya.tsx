import { Link, useNavigate } from 'react-router-dom';
import { RESEPI, resepiById } from '../data';
import type { Resepi } from '../data/types';
import { Batik } from '../components/Batik';
import { Foto } from '../components/Foto';
import { Ikon } from '../components/Ikon';
import { BarisResepi } from '../components/KadResepi';
import { useSenarai, useStored } from '../lib/storage';
import { dariKunci, gabungBahan, kunci, tambahHari } from '../lib/menu';
import { fasaMusim, tarikhPanjang, tarikhSederhana, useMusim } from '../lib/musim';

interface PilihanRaya {
  tetamu: number;
  /** Hidangan dipilih; `adunan` untuk kuih raya (bilangan adunan resepi). */
  hidangan: { id: string; adunan?: number }[];
}

const LALAI: PilihanRaya = {
  tetamu: 20,
  hidangan: [
    { id: 'nasi-impit' },
    { id: 'kuah-kacang' },
    { id: 'rendang-ayam' },
    { id: 'lontong' },
    { id: 'serunding-daging' },
    { id: 'tart-nenas', adunan: 1 },
    { id: 'biskut-semperit', adunan: 1 },
    { id: 'cornflakes-madu', adunan: 1 }
  ]
};

/** Tugas am yang bukan resepi — ikut bilangan hari sebelum raya. */
const TUGAS: { id: string; hari: number; teks: string }[] = [
  { id: 'tugas-menu', hari: 21, teks: 'Tetapkan menu & bilangan tetamu. Beli bahan kering (tepung, mentega, gula, badam, balang) sebelum harga naik.' },
  { id: 'tugas-daging', hari: 3, teks: 'Beli daging & ayam. Bahagi ikut resepi dan simpan dalam peti beku.' },
  { id: 'tugas-segar', hari: 1, teks: 'Beli santan, kelapa parut, daun pisang & sayur segar. Pindahkan daging dari peti beku ke peti sejuk.' },
  { id: 'tugas-pagi', hari: 0, teks: 'Rebus telur, panaskan rendang & kuah kacang, susun kuih dalam balang. Selamat Hari Raya!' }
];

const labelHari = (n: number) =>
  n === 0 ? 'Pagi raya' : n === 1 ? 'Malam raya' : n >= 14 ? `${Math.round(n / 7)} minggu sebelum` : n >= 7 ? 'Seminggu sebelum' : `${n} hari sebelum`;

/** Bila banyak lauk, tetamu ambil sedikit setiap satu — kurangkan hidangan setiap jenis. */
const faktorLauk = (n: number) => (n <= 2 ? 1 : n <= 4 ? 0.75 : 0.6);

export default function Raya() {
  const nav = useNavigate();
  const [m] = useMusim();
  const [p, setP] = useStored<PilihanRaya>('raya-pilihan', LALAI);
  const [siap, setSiap] = useStored<string[]>('raya-siap', []);
  const [, setSenarai] = useSenarai();
  const f = fasaMusim(new Date(), m);
  const hariIni = kunci(new Date());
  const lagi = Math.round((dariKunci(m.syawal).getTime() - dariKunci(hariIni).getTime()) / 86400000);

  const dipilih = p.hidangan.map((h) => ({ ...h, r: resepiById(h.id) })).filter((h): h is typeof h & { r: Resepi } => !!h.r);
  const kuih = (r: Resepi) => r.musim === 'kuih-raya' || r.kategori === 'kuih';
  const bilLauk = dipilih.filter((h) => !kuih(h.r)).length;
  const faktor = faktorLauk(bilLauk);
  const kali = (h: (typeof dipilih)[number]) => (kuih(h.r) ? (h.adunan ?? 1) : Math.max(0.5, (p.tetamu * faktor) / h.r.hidangan));
  const hidanganUntuk = (h: (typeof dipilih)[number]) => Math.round(h.r.hidangan * kali(h));

  const calon = RESEPI.filter((r) => r.musim === 'raya' || r.musim === 'kuih-raya').filter((r) => !p.hidangan.some((h) => h.id === r.id));
  const lain = ['rendang-daging', 'rendang-tok', 'ayam-masak-merah', 'kuah-dal', 'satay-ayam', 'nasi-briyani-ayam', 'kurma-ayam', 'kek-batik', 'kuih-lapis', 'agar-agar-santan']
    .map((id) => resepiById(id))
    .filter((r): r is Resepi => !!r && !p.hidangan.some((h) => h.id === r.id));

  const tambah = (id: string) => setP({ ...p, hidangan: [...p.hidangan, kuih(resepiById(id)!) ? { id, adunan: 1 } : { id }] });
  const buang = (id: string) => setP({ ...p, hidangan: p.hidangan.filter((h) => h.id !== id) });
  const ubahAdunan = (id: string, d: number) =>
    setP({ ...p, hidangan: p.hidangan.map((h) => (h.id === id ? { ...h, adunan: Math.max(1, Math.min(6, (h.adunan ?? 1) + d)) } : h)) });

  const masukSenarai = () => {
    const nama = 'Persiapan Raya';
    const items = gabungBahan(
      dipilih.map((h) => ({ r: h.r, kali: kali(h) })),
      nama
    );
    setSenarai((s) => [...s.filter((x) => x.resepi !== nama && x.resepi !== 'Semak stok dapur'), ...items]);
    nav('/senarai');
  };

  // Jadual: resepi dengan buatAwal + tugas am, dikumpul ikut hari sebelum raya
  const jadual = new Map<number, { id: string; teks: string; simpan?: string; r?: Resepi }[]>();
  const letak = (hari: number, x: { id: string; teks: string; simpan?: string; r?: Resepi }) => jadual.set(hari, [...(jadual.get(hari) ?? []), x]);
  TUGAS.forEach((t) => letak(t.hari, t));
  dipilih.forEach((h) => letak(h.r.buatAwal?.hari ?? 0, { id: h.id, teks: h.r.nama, simpan: h.r.buatAwal?.simpan, r: h.r }));
  const hariJadual = [...jadual.keys()].sort((a, b) => b - a);
  const togol = (id: string) => setSiap((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const jumlahTugas = [...jadual.values()].flat().length;
  const siapTugas = [...jadual.values()].flat().filter((x) => siap.includes(x.id)).length;

  return (
    <main className="halaman panduan raya">
      <Batik tinggi={160} />
      <Link to="/kategori/ramadan" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Ramadan & Raya
      </Link>
      <h1 className="tajuk-halaman">Persiapan Raya</h1>

      <div className="status-musim">
        <span className="status-musim-ikon" aria-hidden="true">
          <Ikon n="ketupat" size={30} />
        </span>
        <div>
          {lagi > 0 ? (
            <>
              <strong>Hari Raya dalam {lagi} hari</strong>
              <p>1 Syawal dijangka {tarikhPanjang(m.syawal)}. Ikut jadual di bawah — kerja besar siap awal.</p>
            </>
          ) : lagi > -30 ? (
            <>
              <strong>{f.jenis === 'syawal' && f.hari <= 3 ? 'Selamat Hari Raya!' : `Syawal hari ke-${1 - lagi}`}</strong>
              <p>Rumah terbuka sepanjang Syawal — kira semula bahan ikut tetamu.</p>
            </>
          ) : (
            <>
              <strong>Hari Raya Aidilfitri</strong>
              <p>Kemas kini tarikh musim dalam halaman Musim Ramadan.</p>
            </>
          )}
        </div>
      </div>

      <section className="seksyen" aria-labelledby="tetamu-tajuk">
        <h2 id="tetamu-tajuk">Rumah terbuka</h2>
        <div className="kotak-tetamu">
          <span>Bilangan tetamu</span>
          <div className="stepper">
            <button className="btn-bulat" onClick={() => setP({ ...p, tetamu: Math.max(4, p.tetamu - 5) })} aria-label="Kurang 5 tetamu">
              <Ikon n="tolak" size={18} />
            </button>
            <strong aria-live="polite">{p.tetamu}</strong>
            <button className="btn-bulat" onClick={() => setP({ ...p, tetamu: Math.min(200, p.tetamu + 5) })} aria-label="Tambah 5 tetamu">
              <Ikon n="tambah" size={18} />
            </button>
          </div>
        </div>
        {bilLauk > 2 && (
          <p className="nota-kecil">
            {bilLauk} jenis hidangan — tetamu ambil sedikit setiap satu, jadi setiap hidangan dikira untuk {Math.round(p.tetamu * faktor)} orang.
          </p>
        )}

        <div className="senarai-raya">
          {dipilih.map((h) => (
            <div key={h.id} className="baris-raya">
              <Link to={`/resepi/${h.id}`} className="baris-raya-pautan">
                <Foto resepi={h.r} className="baris-foto" />
                <span>
                  <strong>{h.r.nama}</strong>
                  <small>
                    {kuih(h.r)
                      ? `${h.adunan ?? 1} adunan · ±${h.r.hidangan * (h.adunan ?? 1)} biji`
                      : `Untuk ${hidanganUntuk(h)} orang · ×${kali(h).toFixed(1).replace('.0', '')} resepi`}
                  </small>
                </span>
              </Link>
              {kuih(h.r) && (
                <div className="stepper kecil">
                  <button className="btn-bulat" onClick={() => ubahAdunan(h.id, -1)} aria-label={`Kurang adunan ${h.r.nama}`}>
                    <Ikon n="tolak" size={14} />
                  </button>
                  <button className="btn-bulat" onClick={() => ubahAdunan(h.id, 1)} aria-label={`Tambah adunan ${h.r.nama}`}>
                    <Ikon n="tambah" size={14} />
                  </button>
                </div>
              )}
              <button className="hidangan-buang" onClick={() => buang(h.id)} aria-label={`Buang ${h.r.nama}`}>
                <Ikon n="tutup" size={16} />
              </button>
            </div>
          ))}
        </div>

        {(calon.length > 0 || lain.length > 0) && (
          <details className="kotak-butiran">
            <summary>
              <Ikon n="tambah" size={18} /> Tambah hidangan
            </summary>
            <div className="cip-baris balut">
              {[...calon, ...lain].map((r) => (
                <button key={r.id} className="cip" onClick={() => tambah(r.id)}>
                  + {r.nama}
                </button>
              ))}
            </div>
          </details>
        )}

        <button className="btn btn-pandan penuh" onClick={masukSenarai} disabled={!dipilih.length}>
          <Ikon n="beg" size={18} /> Masukkan bahan ke senarai barang
        </button>
      </section>

      <section className="seksyen" aria-labelledby="jadual-tajuk">
        <div className="seksyen-kepala">
          <h2 id="jadual-tajuk">Jadual masak</h2>
          <span className="lencana-kira">
            {siapTugas}/{jumlahTugas} siap
          </span>
        </div>
        <ol className="jadual-raya">
          {hariJadual.map((n) => {
            const tarikh = kunci(tambahHari(dariKunci(m.syawal), -n));
            const lepas = tarikh < hariIni;
            return (
              <li key={n} className={`${tarikh === hariIni ? 'kini' : ''} ${lepas ? 'lepas' : ''}`}>
                <header>
                  <strong>{labelHari(n)}</strong>
                  <small>{tarikhSederhana(tarikh)}</small>
                </header>
                {jadual.get(n)!.map((x) => (
                  <label key={x.id} className={`tugas ${siap.includes(x.id) ? 'siap' : ''}`}>
                    <input type="checkbox" checked={siap.includes(x.id)} onChange={() => togol(x.id)} />
                    <span>
                      {x.r ? <strong>{x.teks}</strong> : x.teks}
                      {x.simpan && <small>{x.simpan}</small>}
                    </span>
                  </label>
                ))}
              </li>
            );
          })}
        </ol>
        {siap.length > 0 && (
          <button className="pautan-butang" onClick={() => window.confirm('Kosongkan semua tanda siap?') && setSiap([])}>
            Kosongkan tanda (untuk tahun depan)
          </button>
        )}
      </section>

      <section className="seksyen panduan-isi" aria-labelledby="haji-tajuk">
        <div className="seksyen-kepala">
          <h2 id="haji-tajuk">Aidiladha & daging korban</h2>
          <Link to="/kategori/ramadan?musim=aidiladha">Resepi</Link>
        </div>
        <p className="sub-halaman">Aidiladha dijangka {tarikhPanjang(m.aidiladha)}.</p>
        <details className="kotak-butiran">
          <summary>Cara simpan daging korban</summary>
          <ul>
            <li>Masukkan daging ke dalam peti sejuk dalam masa 2 jam selepas diterima — lebih cepat dalam cuaca panas.</li>
            <li>Jangan basuh berkali-kali. Lap darah dengan kertas dapur; basuh sekali sahaja sebelum dimasak.</li>
            <li>Bahagi ikut sekali masak (500 g – 1 kg), masuk beg zip, picit keluar udara, tulis tarikh.</li>
            <li>Peti beku: daging 3–4 bulan, tulang & daging cincang 2–3 bulan. Peti sejuk: 2–3 hari sahaja.</li>
            <li>Daging korban segar lebih liat. Rehatkan dalam peti sejuk semalaman sebelum dimasak, atau guna periuk tekanan.</li>
            <li>Cairkan dalam peti sejuk semalaman — bukan atas meja.</li>
          </ul>
        </details>
        <div className="senarai-baris">
          {RESEPI.filter((r) => r.musim === 'aidiladha').map((r) => (
            <BarisResepi key={r.id} r={r} />
          ))}
        </div>
      </section>
    </main>
  );
}
