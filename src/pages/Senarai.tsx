import { useState } from 'react';
import { useSenarai, useStored } from '../lib/storage';
import { kumpulIkutKedai } from '../lib/kedai';
import { kemasKiniDariBelian } from '../lib/dapur';
import { bungkus, teksSenarai } from '../lib/kongsi';
import { LembaranKongsi } from '../components/Kongsi';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';
import { Link } from 'react-router-dom';
import { hargaBaris, rm2, useHargaSendiri } from '../lib/zat';

export default function Senarai() {
  const [senarai, setSenarai] = useSenarai();
  const [baru, setBaru] = useState('');
  const [paparan, setPaparan] = useStored<'resepi' | 'kedai'>('senarai-paparan', 'kedai');
  const [kongsi, setKongsi] = useState(false);
  const kumpulan = new Map<string, typeof senarai>();
  if (paparan === 'kedai') {
    for (const [b, l] of kumpulIkutKedai(senarai)) kumpulan.set(b, l);
  } else {
    for (const s of senarai) {
      const k = s.resepi ?? 'Lain-lain';
      kumpulan.set(k, [...(kumpulan.get(k) ?? []), s]);
    }
  }
  const ikutKedai = paparan === 'kedai';
  const siap = senarai.filter((s) => s.siap).length;
  useHargaSendiri();
  const belum = senarai.filter((s) => !s.siap);
  let belanja = 0;
  let takTahu = 0;
  for (const s of belum) {
    const h = hargaBaris(s.teks);
    if (h == null) takTahu++;
    else belanja += h;
  }

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Senarai Barang</h1>
      <p className="sub-halaman">
        {senarai.length ? `${siap} daripada ${senarai.length} sudah dibeli` : 'Tambah bahan dari mana-mana resepi, atau tulis sendiri.'}
      </p>

      {belum.length > 0 && belanja > 0 && (
        <div className="kotak-belanja">
          <Ikon n="duit" />
          <div>
            <small>Anggaran belanja ({belum.length - takTahu} barang)</small>
            <strong>≈ {rm2(belanja)}</strong>
            {takTahu > 0 && <small>{takTahu} barang lagi tidak dapat dianggar</small>}
          </div>
          <Link to="/harga" className="pautan-kecil">Ubah harga</Link>
        </div>
      )}

      {senarai.length > 0 && (
        <div className="baris-alat">
          <div className="togol" role="group" aria-label="Susun senarai">
            <button className={ikutKedai ? 'aktif' : ''} aria-pressed={ikutKedai} onClick={() => setPaparan('kedai')}>
              Ikut kedai
            </button>
            <button className={!ikutKedai ? 'aktif' : ''} aria-pressed={!ikutKedai} onClick={() => setPaparan('resepi')}>
              Ikut resepi
            </button>
          </div>
          <button className="btn btn-garis kecil" onClick={() => setKongsi(true)}>
            <Ikon n="kongsi" size={16} /> Kongsi
          </button>
        </div>
      )}

      <form
        className="kotak-cari"
        onSubmit={(e) => {
          e.preventDefault();
          if (!baru.trim()) return;
          setSenarai((s) => [...s, { id: crypto.randomUUID(), teks: baru.trim(), siap: false }]);
          setBaru('');
        }}
      >
        <Ikon n="tambah" size={20} />
        <input value={baru} onChange={(e) => setBaru(e.target.value)} placeholder="Tambah barang, cth. susu 1 kotak" aria-label="Barang baru" />
        <button type="submit" className="btn btn-pandan kecil">
          Tambah
        </button>
      </form>

      {[...kumpulan.entries()].map(([nama, items]) => (
        <section key={nama} className="kumpulan-senarai">
          <div className="seksyen-kepala">
            <h2>{nama}</h2>
            {!ikutKedai && (
              <button
                className="pautan-butang"
                onClick={() => setSenarai((s) => s.filter((x) => (x.resepi ?? 'Lain-lain') !== nama))}
              >
                Buang
              </button>
            )}
          </div>
          <ul className="senarai-tick">
            {items.map((it) => (
              <li key={it.id}>
                <label className={it.siap ? 'tertanda' : ''}>
                  <input
                    type="checkbox"
                    checked={it.siap}
                    onChange={() => {
                      // Sudah dibeli → tanda ada di Stor Dapur / Apa Ada Dalam Peti
                      if (!it.siap) kemasKiniDariBelian(it.teks);
                      setSenarai((s) => s.map((x) => (x.id === it.id ? { ...x, siap: !x.siap } : x)));
                    }}
                  />
                  <span>
                    {it.teks}
                    {ikutKedai && it.resepi && !it.teks.includes('·') && <small className="dari-resepi"> · {it.resepi}</small>}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {siap > 0 && (
        <button className="btn btn-garis penuh" onClick={() => setSenarai((s) => s.filter((x) => !x.siap))}>
          <Ikon n="sampah" size={18} /> Buang yang sudah dibeli
        </button>
      )}
      {kongsi && (
        <LembaranKongsi
          tajuk="Kongsi senarai barang"
          nama="Senarai barang"
          teks={() => teksSenarai(senarai)}
          pakej={() => bungkus({ jenis: 'senarai', senarai: senarai.filter((x) => !x.siap) })}
          tutup={() => setKongsi(false)}
        />
      )}
    </main>
  );
}
