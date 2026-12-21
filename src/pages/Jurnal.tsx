// Fasa 19: Jurnal Masak — sejarah masakan keluarga, statistik & kalendar.
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { cariResepi, resepiById, RESEPI } from '../data';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { useFotoSemua } from '../lib/fotoSaya';
import { useKegemaran } from '../lib/storage';
import { BULAN_PENUH, ikutTarikh, statistik, useJurnal, REAKSI, LAGI, PEMASAK, type CatatanJurnal } from '../lib/jurnal';
import { kunci, dariKunci, namaHari } from '../lib/menu';
import { Bintang, LembaranJurnal } from '../components/Jurnal';
import { Lembaran } from '../components/Lembaran';
import { Foto } from '../components/Foto';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';

type Tapis = 'semua' | 'lima' | 'anak' | 'lagi';
const TAPIS: { id: Tapis; nama: string; padan: (c: CatatanJurnal) => boolean }[] = [
  { id: 'semua', nama: 'Semua', padan: () => true },
  { id: 'lima', nama: '5 bintang', padan: (c) => c.bintang === 5 },
  { id: 'anak', nama: 'Anak suka', padan: (c) => c.anak === 'suka' },
  { id: 'lagi', nama: 'Nak masak lagi', padan: (c) => c.lagi === 'ya' }
];

/** Pilih resepi untuk dicatat: cadangan dari resepi disimpan, atau cari. */
function PilihResepi({ pilih, tutup }: { pilih: (id: string) => void; tutup: () => void }) {
  const [q, setQ] = useState('');
  const [fav] = useKegemaran();
  const hasil = q.trim() ? cariResepi(q).slice(0, 20) : fav.map((id) => resepiById(id)).filter((r) => !!r).slice(0, 12);
  return (
    <Lembaran tajuk="Apa yang dimasak?" tutup={tutup}>
      <label className="medan">
        <span>Cari resepi</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cth. ayam masak merah" autoFocus />
      </label>
      {!q.trim() && hasil.length > 0 && <p className="seksyen-ket">Dari resepi disimpan</p>}
      <ul className="senarai-pilih-resepi">
        {hasil.map((r) => (
          <li key={r.id}>
            <button type="button" onClick={() => pilih(r.id)}>
              <span className="thumb">
                <Foto resepi={r} />
              </span>
              <span>{r.nama}</span>
              <Ikon n="kanan" size={18} />
            </button>
          </li>
        ))}
      </ul>
      {q.trim() && !hasil.length && <p className="seksyen-ket">Tiada resepi dijumpai.</p>}
    </Lembaran>
  );
}

function Kalendar({ hari, bulan, setBulan, pilih, setPilih }: { hari: Map<string, number>; bulan: Date; setBulan: (d: Date) => void; pilih: string | null; setPilih: (k: string | null) => void }) {
  const tahun = bulan.getFullYear();
  const m = bulan.getMonth();
  const mula = (new Date(tahun, m, 1).getDay() + 6) % 7; // Isnin = 0
  const bil = new Date(tahun, m + 1, 0).getDate();
  const hariIni = kunci(new Date());
  const sel: (string | null)[] = [...Array(mula).fill(null), ...Array.from({ length: bil }, (_, i) => kunci(new Date(tahun, m, i + 1)))];
  const masakBulan = sel.filter((k) => k && hari.has(k)).length;
  return (
    <section className="kalendar-jurnal" aria-labelledby="t-kal">
      <div className="kalendar-kepala">
        <button type="button" className="btn-bulat" onClick={() => setBulan(new Date(tahun, m - 1, 1))} aria-label="Bulan sebelum">
          <Ikon n="kiri" />
        </button>
        <div>
          <h2 id="t-kal">
            {BULAN_PENUH[m]} {tahun}
          </h2>
          <small>{masakBulan} hari memasak</small>
        </div>
        <button type="button" className="btn-bulat" onClick={() => setBulan(new Date(tahun, m + 1, 1))} aria-label="Bulan seterusnya">
          <Ikon n="kanan" />
        </button>
      </div>
      <div className="kalendar-grid" role="grid">
        {['Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa', 'Ah'].map((h) => (
          <span key={h} className="kal-hari-nama" aria-hidden="true">
            {h}
          </span>
        ))}
        {sel.map((k, i) =>
          k ? (
            <button
              key={k}
              type="button"
              className={`kal-hari ${hari.has(k) ? 'ada' : ''} ${k === hariIni ? 'kini' : ''} ${pilih === k ? 'pilih' : ''}`}
              aria-pressed={pilih === k}
              aria-label={`${namaHari(dariKunci(k))} ${dariKunci(k).getDate()}${hari.has(k) ? `, ${hari.get(k)} catatan` : ''}`}
              disabled={!hari.has(k)}
              onClick={() => setPilih(pilih === k ? null : k)}
            >
              {dariKunci(k).getDate()}
              {(hari.get(k) ?? 0) > 1 && <span className="kal-bil">{hari.get(k)}</span>}
            </button>
          ) : (
            <span key={'k' + i} />
          )
        )}
      </div>
    </section>
  );
}

export default function Jurnal() {
  useResepiSendiri();
  const [jurnal] = useJurnal();
  const semuaFoto = useFotoSemua();
  const [params, setParams] = useSearchParams();
  const [tapis, setTapis] = useState<Tapis>('semua');
  const [bulan, setBulan] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [pilihHari, setPilihHari] = useState<string | null>(null);
  const [sunting, setSunting] = useState<CatatanJurnal | null>(null);
  const [baru, setBaru] = useState<'pilih' | string | null>(null);
  const resepiTapis = params.get('resepi');

  const st = useMemo(() => statistik(jurnal), [jurnal]);
  const hari = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of jurnal) m.set(c.tarikh, (m.get(c.tarikh) ?? 0) + 1);
    return m;
  }, [jurnal]);
  const t = TAPIS.find((x) => x.id === tapis)!;
  const senarai = ikutTarikh(jurnal).filter((c) => t.padan(c) && (!resepiTapis || c.resepi === resepiTapis) && (!pilihHari || c.tarikh === pilihHari));
  const ikutBulan = new Map<string, CatatanJurnal[]>();
  for (const c of senarai) {
    const k = c.tarikh.slice(0, 7);
    ikutBulan.set(k, [...(ikutBulan.get(k) ?? []), c]);
  }
  const namaResepi = (id: string) => resepiById(id)?.nama ?? 'Resepi dipadam';

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Utama
      </Link>
      <h1 className="tajuk-halaman">Jurnal Masak</h1>
      <p className="sub-halaman">Apa kita masak, siapa suka, dan apa nak ubah kali depan.</p>

      <button type="button" className="btn btn-pandan btn-besar catat-baru" onClick={() => setBaru('pilih')}>
        <Ikon n="tambah" /> Catat masakan
      </button>

      {jurnal.length > 0 ? (
        <>
          <div className="statistik-jurnal">
            <div>
              <strong>{st.bulanIni}</strong>
              <span>kali masak bulan ini</span>
            </div>
            <div>
              <strong>{st.resepiBaru}</strong>
              <span>resepi baru dicuba bulan ini</span>
            </div>
            <div>
              <strong>{st.rentetanMinggu}</strong>
              <span>minggu berturut-turut</span>
            </div>
            <div>
              <strong>{jurnal.length}</strong>
              <span>jumlah catatan</span>
            </div>
          </div>

          <Kalendar hari={hari} bulan={bulan} setBulan={setBulan} pilih={pilihHari} setPilih={setPilihHari} />

          {st.kegemaran.length > 0 && (
            <section className="seksyen" aria-labelledby="t-gemar">
              <h2 id="t-gemar" className="tajuk-kumpulan-teknik">Kegemaran keluarga</h2>
              <ol className="senarai-gemar">
                {st.kegemaran.map((g, i) => {
                  const r = resepiById(g.resepi);
                  return (
                    <li key={g.resepi}>
                      <Link to={r ? `/resepi/${r.id}` : '/jurnal'}>
                        <span className="no-gemar">{i + 1}</span>
                        <span className="thumb">{r && <Foto resepi={r} />}</span>
                        <span className="gemar-isi">
                          <strong>{namaResepi(g.resepi)}</strong>
                          <small>
                            <Bintang n={g.purata} saiz={13} /> {g.purata.toFixed(1)} · {g.kali} kali
                          </small>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          <section className="seksyen" aria-labelledby="t-sejarah">
            <h2 id="t-sejarah" className="tajuk-kumpulan-teknik">Sejarah</h2>
            <div className="cip-baris" role="group" aria-label="Tapis catatan">
              {TAPIS.map((x) => (
                <button key={x.id} type="button" className={`cip ${tapis === x.id ? 'cip-aktif' : ''}`} aria-pressed={tapis === x.id} onClick={() => setTapis(x.id)}>
                  {x.nama}
                </button>
              ))}
            </div>
            {(resepiTapis || pilihHari) && (
              <p className="tapis-aktif">
                {resepiTapis && <>Resepi: <strong>{namaResepi(resepiTapis)}</strong> </>}
                {pilihHari && <>Tarikh: <strong>{dariKunci(pilihHari).getDate()} {BULAN_PENUH[dariKunci(pilihHari).getMonth()]}</strong> </>}
                <button
                  type="button"
                  className="btn-teks"
                  onClick={() => {
                    setPilihHari(null);
                    setParams({}, { replace: true });
                  }}
                >
                  <Ikon n="tutup" size={14} /> Buang tapisan
                </button>
              </p>
            )}
            {[...ikutBulan.entries()].map(([b, l]) => (
              <div key={b} className="bulan-jurnal">
                <h3>
                  {BULAN_PENUH[Number(b.slice(5)) - 1]} {b.slice(0, 4)}
                </h3>
                <ul className="senarai-jurnal">
                  {l.map((c) => {
                    const r = resepiById(c.resepi);
                    const fotoSendiri = semuaFoto.find((f) => f.id === c.foto);
                    const d = dariKunci(c.tarikh);
                    return (
                      <li key={c.id}>
                        <button type="button" className="kad-jurnal" onClick={() => setSunting(c)} aria-label={`Sunting catatan ${namaResepi(c.resepi)}`}>
                          <span className="tarikh-jurnal">
                            <strong>{d.getDate()}</strong>
                            <small>{namaHari(d).slice(0, 3)}</small>
                          </span>
                          <span className="thumb">{fotoSendiri ? <img src={fotoSendiri.urlKecil} alt="" /> : r ? <Foto resepi={r} /> : null}</span>
                          <span className="kad-jurnal-isi">
                            <strong>{namaResepi(c.resepi)}</strong>
                            <Bintang n={c.bintang} saiz={14} />
                            <span className="tag-jurnal">
                              {c.anak && <span className={`reaksi reaksi-${c.anak}`}>{REAKSI.find((x) => x.id === c.anak)?.nama}</span>}
                              {c.lagi && <span>{LAGI.find((x) => x.id === c.lagi)?.nama}</span>}
                              {c.oleh && <span>oleh {PEMASAK.find((x) => x.id === c.oleh)?.nama.toLowerCase()}</span>}
                              {c.tag.map((x) => (
                                <span key={x}>{x}</span>
                              ))}
                            </span>
                            {c.nota && <span className="nota-jurnal">“{c.nota}”</span>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            {!senarai.length && <p className="seksyen-ket">Tiada catatan untuk tapisan ini.</p>}
          </section>
        </>
      ) : (
        <div className="kosong">
          <Ikon n="buku" size={40} />
          <p>
            <strong>Jurnal masih kosong.</strong> Setiap kali siap masak, catat bintang, reaksi anak dan apa nak ubah. Bila buka resepi yang sama nanti, app akan
            ingatkan — "kali lepas kurang garam".
          </p>
          <Link to={`/resepi/${RESEPI[0].id}`} className="btn btn-garis">
            Cuba dengan {RESEPI[0].nama}
          </Link>
        </div>
      )}

      {sunting && <LembaranJurnal resepi={sunting.resepi} nama={namaResepi(sunting.resepi)} asal={sunting} tutup={() => setSunting(null)} />}
      {baru === 'pilih' && <PilihResepi pilih={(id) => setBaru(id)} tutup={() => setBaru(null)} />}
      {baru && baru !== 'pilih' && <LembaranJurnal resepi={baru} nama={namaResepi(baru)} tutup={() => setBaru(null)} />}
    </main>
  );
}
