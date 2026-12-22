import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { resepiById } from '../data';
import { kategoriById } from '../data/kategori';
import { Bendera, adaBendera, namaNegara } from '../components/Bendera';
import { labelHidangan, paparMasa, skalaBahan } from '../lib/format';
import { useKegemaran, useNota, useSenarai, useSudahCuba } from '../lib/storage';
import { Foto } from '../components/Foto';
import { Ikon, MeterPedas } from '../components/Ikon';
import { TambahKeMenu } from '../components/Lembaran';
import { SeksyenFotoKita } from '../components/FotoKita';
import { useFotoUtama } from '../lib/fotoSaya';
import { KotakSimpan } from '../components/SimpanPeti';
import { KotakMakananPertama } from '../components/KotakMakananPertama';
import { TEKSTUR } from '../data/makananPertama';
import { bahanTiada, dapurAktif, keperluanResepi, padanResepi, tiadaDiDapur, useDapur } from '../lib/dapur';
import { tarikhPenuh } from '../lib/menu';
import { LembaranKongsi } from '../components/Kongsi';
import { pautanResepi, teksResepi } from '../lib/kongsi';
import { pakejResepi } from '../lib/gabung';
import { dariTikTok, namaAsal, useResepiSendiri } from '../lib/resepiSendiri';
import { FaktaKhasiat, KadKhasiat, KadKos } from '../components/Khasiat';
import { teknikDalam } from '../data/teknik';
import { KotakJurnalResepi } from '../components/Jurnal';
import { useJurnal } from '../lib/jurnal';
import { sosBuatSendiri } from '../lib/sosRumah';

export default function Resepi() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  useResepiSendiri(); // papar semula selepas resepi kita disunting
  const r = resepiById(id);
  const [hidangan, setHidangan] = useState(r?.hidangan ?? 4);
  const [ditanda, setDitanda] = useState<Set<string>>(new Set());
  const [fav, setFav] = useKegemaran();
  const [cuba, setCuba] = useSudahCuba();
  const [, setSenarai] = useSenarai();
  const [nota, setNota] = useNota(id);
  const [jurnal] = useJurnal();
  const [ditambah, setDitambah] = useState(false);
  const [keMenu, setKeMenu] = useState(false);
  const [kongsi, setKongsi] = useState(false);
  const fotoSendiri = useFotoUtama(id);
  const [dapur] = useDapur();

  if (!r) return <main className="halaman"><p>Resepi tidak dijumpai.</p></main>;

  const faktor = hidangan / r.hidangan;
  // Resepi besar (kuih raya, kenduri) naik 5 sekali tekan
  const langkahHidangan = r.hidangan >= 20 ? 5 : 1;
  const maksHidangan = Math.max(30, r.hidangan * 4);
  const isFav = fav.includes(r.id);
  const isCuba = cuba.includes(r.id);
  const kat = kategoriById(r.kategori);
  const sendiri = r.kategori === 'sendiri';
  const adaLangkah = r.langkah.length > 0;
  const adaJurnal = jurnal.some((c) => c.resepi === r.id);
  // Pautan ke Teknik Asas — setiap teknik hanya pada langkah pertama ia muncul
  const dahTeknik = new Set<string>();
  const teknikLangkah = r.langkah.map((l) =>
    teknikDalam(l.tajuk + ' ' + l.teks).filter((t) => !dahTeknik.has(t.id) && (dahTeknik.add(t.id), true))
  );

  const togol = (list: string[], set: (v: string[]) => void) =>
    set(list.includes(r.id) ? list.filter((x) => x !== r.id) : [...list, r.id]);

  const tambahSenarai = () => {
    const items = r.bahan.flatMap((k) =>
      k.bahan.map((b) => ({ id: crypto.randomUUID(), teks: skalaBahan(b, faktor), resepi: r.nama, siap: false }))
    );
    setSenarai((s) => [...s.filter((x) => x.resepi !== r.nama), ...items]);
    setDitambah(true);
  };

  // Semak dengan Stor Dapur / Apa Ada Dalam Peti
  const semakDapur = dapurAktif(dapur) && !r.draf;
  const padan = semakDapur ? padanResepi(r, dapur) : undefined;
  const jumlahKeperluan = semakDapur ? keperluanResepi(r).senarai.length : 0;
  const tambahTiada = () => {
    const items = bahanTiada(r, dapur).map((b) => ({ id: crypto.randomUUID(), teks: skalaBahan(b, faktor), resepi: r.nama, siap: false }));
    setSenarai((s) => [...s.filter((x) => x.resepi !== r.nama), ...items]);
    setDitambah(true);
  };

  return (
    <main className="halaman resepi">
      <div className="resepi-hero">
        <Foto resepi={r} eager />
        <div className="hero-butang">
          <button className="btn-bulat" onClick={() => nav(-1)} aria-label="Kembali">
            <Ikon n="kiri" />
          </button>
          <span className="hero-kanan">
          {sendiri && (
            <Link to={`/resepi-kita/${r.id}/sunting`} className="btn-bulat" aria-label="Sunting resepi">
              <Ikon n="pensel" />
            </Link>
          )}
          <button className="btn-bulat" onClick={() => setKongsi(true)} aria-label="Kongsi resepi">
            <Ikon n="kongsi" />
          </button>
          <button
            className={`btn-bulat ${isFav ? 'aktif' : ''}`}
            onClick={() => togol(fav, setFav)}
            aria-label={isFav ? 'Buang dari simpanan' : 'Simpan resepi'}
            aria-pressed={isFav}
          >
            <Ikon n="hati" fill={isFav ? 'currentColor' : 'none'} />
          </button>
          </span>
        </div>
      </div>
      {fotoSendiri ? (
        <p className="kredit">Foto: masakan kita sendiri · {tarikhPenuh(new Date(fotoSendiri.tarikh))}</p>
      ) : r.gambar?.kredit && (
        <p className="kredit">
          Foto: {r.gambar.kredit}
          {r.gambar.lesen ? ` · ${r.gambar.lesen}` : ''}
          {r.gambar.sumber && (
            <>
              {' · '}
              <a href={r.gambar.sumber} target="_blank" rel="noreferrer">
                Wikimedia Commons
              </a>
            </>
          )}
        </p>
      )}

      <div className="resepi-kepala">
        <Link to={sendiri ? '/resepi-kita' : `/kategori/${r.kategori}`} className="eyebrow cili">
          {kat?.nama}
          {sendiri ? ` · ${namaAsal(r.asal)}${r.dariSiapa ? ` (${r.dariSiapa})` : ''}` : ''}
          {r.umur ? ` · ${r.umur}` : ''}
          {r.tekstur ? ` · ${TEKSTUR.find((t) => t.id === r.tekstur)?.nama}` : ''}
          {r.negeri ? ` · ${r.negeri}` : ''}
        </Link>
        {(adaBendera(r.negara) || r.anime) && (
          <p className="asal-hidangan">
            {adaBendera(r.negara) && (
              <span>
                <Bendera kod={r.negara} tinggi={15} /> {namaNegara(r.negara)}
              </span>
            )}
            {r.anime && (
              <span>
                <Ikon n="anime" size={16} /> Dalam anime: <b>{r.anime}</b>
              </span>
            )}
          </p>
        )}
        <h1>{r.nama}</h1>
        {r.ringkasan && <p className="ringkasan">{r.ringkasan}</p>}
        {r.pautan && (
          <a href={r.pautan} target="_blank" rel="noreferrer" className="kad-video">
            <span className="pilihan-ikon kunyit">
              <Ikon n="video" />
            </span>
            <span>
              <strong>{dariTikTok(r.pautan) ? 'Tonton video di TikTok' : 'Buka sumber asal'}</strong>
              <small>{r.pautan.replace(/^https?:\/\//, '').slice(0, 42)}</small>
            </span>
            <Ikon n="kanan" size={18} />
          </a>
        )}
        {r.draf && (
          <div className="kotak-draf">
            <p>
              <strong>Baru pautan sahaja.</strong> Lepas tonton, tulis bahan & langkah supaya boleh guna Mod Masak, tambah ke menu dan senarai barang.
            </p>
            <Link to={`/resepi-kita/${r.id}/sunting`} className="btn btn-kunyit">
              <Ikon n="pensel" size={18} /> Tulis bahan & langkah
            </Link>
          </div>
        )}
        <div className="fakta">
          <div>
            <span className="fakta-label">Masa</span>
            <span className="fakta-nilai">{r.masa ? paparMasa(r.masa) : '—'}</span>
          </div>
          <div>
            <span className="fakta-label">Tahap</span>
            <span className="fakta-nilai">{r.tahap}</span>
          </div>
          <div>
            <span className="fakta-label">Pedas</span>
            <span className="fakta-nilai">
              {r.pedas > 0 ? <MeterPedas tahap={r.pedas} /> : <span className="tak-pedas">Tiada</span>}
            </span>
          </div>
        </div>
        <FaktaKhasiat r={r} />
        <div className="aksi-baris">
          {adaLangkah && (
            <Link to={`/resepi/${r.id}/masak${hidangan !== r.hidangan ? `?orang=${hidangan}` : ''}`} className="btn btn-pandan btn-besar">
              <Ikon n="periuk" /> Mula Masak
            </Link>
          )}
          <button className={`btn btn-garis ${isCuba ? 'aktif' : ''}`} onClick={() => togol(cuba, setCuba)} aria-pressed={isCuba}>
            <Ikon n="tick" size={18} /> {isCuba ? 'Sudah cuba' : 'Tanda sudah cuba'}
          </button>
          <button className="btn btn-garis" onClick={() => setKeMenu(true)}>
            <Ikon n="kalendar" size={18} /> Tambah ke menu
          </button>
        </div>
      </div>

      {r.amaran && (
        <div className="kotak-amaran" role="note">
          <Ikon n="amaran" />
          <ul>
            {r.amaran.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      {r.tukarHalal && r.tukarHalal.length > 0 && (
        <section className="kotak-halal" aria-labelledby="tajuk-halal">
          <h2 id="tajuk-halal">
            <Ikon n="tick" size={18} /> Pertukaran halal
          </h2>
          <p className="kecil">Resepi asal guna bahan di kiri. Versi Dapur Kita guna bahan di kanan.</p>
          <ul>
            {r.tukarHalal.map((t) => (
              <li key={t.asal}>
                <span className="th-asal">{t.asal}</span>
                <Ikon n="anakPanah" size={16} />
                <span className="th-ganti">{t.ganti}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {r.buatAwal && (
        <Link to="/raya" className="kotak-awal">
          <Ikon n="kalendar" size={22} />
          <span>
            <strong>{r.buatAwal.hari === 0 ? 'Masak pada hari raya' : `Boleh dibuat ${r.buatAwal.hari >= 7 ? `${Math.round(r.buatAwal.hari / 7)} minggu` : `${r.buatAwal.hari} hari`} sebelum raya`}</strong>
            <small>{r.buatAwal.simpan}</small>
          </span>
          <Ikon n="kanan" size={18} />
        </Link>
      )}

      {adaJurnal && <KotakJurnalResepi resepi={r.id} nama={r.nama} />}

      <div className="resepi-badan">
        {r.bahan.length > 0 && (
        <section className="bahan" aria-labelledby="t-bahan">
          <div className="seksyen-kepala">
            <h2 id="t-bahan">Bahan-bahan</h2>
            <div className="pelaras" role="group" aria-label="Bilangan hidangan">
              <button onClick={() => setHidangan((h) => Math.max(1, h - langkahHidangan))} aria-label="Kurangkan hidangan">
                <Ikon n="tolak" size={18} />
              </button>
              <span>{labelHidangan(r, hidangan)}</span>
              <button onClick={() => setHidangan((h) => Math.min(maksHidangan, h + langkahHidangan))} aria-label="Tambah hidangan">
                <Ikon n="tambah" size={18} />
              </button>
            </div>
          </div>
          {padan && (
            <div className={`kotak-dapur ${padan.tiada.length ? '' : 'cukup'}`} role="status">
              <Ikon n={padan.tiada.length ? 'peti' : 'tick'} size={20} />
              <div>
                <strong>
                  {padan.tiada.length
                    ? `Di dapur: ada ${jumlahKeperluan - padan.tiada.length} daripada ${jumlahKeperluan} bahan`
                    : 'Semua bahan ada di dapur'}
                </strong>
                {padan.tiada.length > 0 && <span>Tiada: {padan.tiada.join(', ')}</span>}
                {padan.lain.length > 0 && <span>Semak sendiri: {padan.lain.join(', ')}</span>}
                <span className="kotak-dapur-aksi">
                  {padan.tiada.length > 0 && (
                    <button type="button" className="pautan-butang" onClick={tambahTiada}>
                      Tambah yang tiada sahaja ke senarai
                    </button>
                  )}
                  <Link to="/apa-ada">Kemas kini dapur</Link>
                </span>
              </div>
            </div>
          )}
          {r.bahan.map((k, ki) => (
            <div key={ki} className="kumpulan">
              {k.tajuk && <h3>{k.tajuk}</h3>}
              <ul>
                {k.bahan.map((b, bi) => {
                  const key = `${ki}-${bi}`;
                  const on = ditanda.has(key);
                  const sosId = sosBuatSendiri(b, r.id);
                  const sos = sosId ? resepiById(sosId) : undefined;
                  return (
                    <li key={key}>
                      <label className={on ? 'tertanda' : ''}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() =>
                            setDitanda((s) => {
                              const n = new Set(s);
                              if (n.has(key)) n.delete(key);
                              else n.add(key);
                              return n;
                            })
                          }
                        />
                        <span className="bahan-teks">
                          {skalaBahan(b, faktor)}
                          {b.nota && <span className="bahan-nota"> — {b.nota}</span>}
                          {b.semakHalal && <span className="semak-halal">Semak logo halal</span>}
                          {semakDapur && tiadaDiDapur(b, dapur) && <span className="pil-tiada">Tiada di dapur</span>}
                        </span>
                      </label>
                      {sos && (
                        <Link to={`/resepi/${sos.id}`} className="pautan-sos">
                          <Ikon n="botol" size={14} /> Buat sendiri: {sos.nama}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <button className="btn btn-garis penuh" onClick={tambahSenarai}>
            <Ikon n="beg" size={18} /> {ditambah ? 'Ditambah ke senarai barang' : 'Tambah ke senarai barang'}
          </button>
        </section>
        )}

        <section className="langkah" aria-labelledby="t-langkah">
          {adaLangkah && <h2 id="t-langkah">Cara memasak</h2>}
          <ol>
            {r.langkah.map((l, i) => (
              <li key={i}>
                <span className="no-langkah" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className={l.tajuk ? '' : 'tanpa-tajuk'}>
                    {l.tajuk}
                    {l.minit && (
                      <span className="minit">
                        <Ikon n="jam" size={14} /> {l.minit} min
                      </span>
                    )}
                  </h3>
                  <p>{l.teks}</p>
                  {teknikLangkah[i].length > 0 && (
                    <p className="pautan-teknik">
                      {teknikLangkah[i].map((t) => (
                        <Link key={t.id} to={`/teknik/${t.id}`}>
                          <Ikon n="topi" size={15} /> Teknik: {t.nama}
                        </Link>
                      ))}
                    </p>
                  )}
                  {l.petua && (
                    <p className="petua">
                      <Ikon n="mentol" size={16} /> {l.petua}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {r.versiAnak && (
            <div className="kotak-anak">
              <h3>
                <Ikon n="budak" size={20} /> {(r.umurMin ?? 99) < 12 ? 'Untuk si 2 & 5 tahun' : 'Versi anak'}
              </h3>
              <p>{r.versiAnak}</p>
            </div>
          )}

          {r.kenalkan && r.kenalkan.length > 0 && (r.umurMin ?? 99) < 24 && <KotakMakananPertama r={r} />}
          <KotakSimpan r={r} />

          {r.petua && (
            <div className="kotak-petua">
              <h3>
                <Ikon n="mentol" size={20} /> Petua
              </h3>
              <ul>
                {r.petua.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="kotak-nota">
            <label htmlFor="nota">
              <h3>Nota kita</h3>
            </label>
            <textarea
              id="nota"
              rows={3}
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Cth. kurang garam sikit, anak suka tambah keju…"
            />
          </div>

          {!adaJurnal && <KotakJurnalResepi resepi={r.id} nama={r.nama} />}
          <SeksyenFotoKita r={r} />
        </section>
      </div>
      <div className="resepi-khasiat">
        <KadKhasiat r={r} />
        <KadKos r={r} hidangan={hidangan} />
      </div>
      {keMenu && <TambahKeMenu resepi={r} tutup={() => setKeMenu(false)} />}
      {kongsi && (
        <LembaranKongsi
          tajuk="Kongsi resepi"
          nama={r.nama}
          teks={() => teksResepi(r, hidangan) + (sendiri ? '' : `\n${pautanResepi(r.id)}`)}
          pakej={sendiri ? (kecil) => pakejResepi(r, !kecil) : undefined}
          tutup={() => setKongsi(false)}
        />
      )}
    </main>
  );
}
