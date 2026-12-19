import { useState } from 'react';
import { useSenarai } from '../lib/storage';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';

export default function Senarai() {
  const [senarai, setSenarai] = useSenarai();
  const [baru, setBaru] = useState('');
  const kumpulan = new Map<string, typeof senarai>();
  for (const s of senarai) {
    const k = s.resepi ?? 'Lain-lain';
    kumpulan.set(k, [...(kumpulan.get(k) ?? []), s]);
  }
  const siap = senarai.filter((s) => s.siap).length;

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Senarai Barang</h1>
      <p className="sub-halaman">
        {senarai.length ? `${siap} daripada ${senarai.length} sudah dibeli` : 'Tambah bahan dari mana-mana resepi, atau tulis sendiri.'}
      </p>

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
            <button
              className="pautan-butang"
              onClick={() => setSenarai((s) => s.filter((x) => (x.resepi ?? 'Lain-lain') !== nama))}
            >
              Buang
            </button>
          </div>
          <ul className="senarai-tick">
            {items.map((it) => (
              <li key={it.id}>
                <label className={it.siap ? 'tertanda' : ''}>
                  <input
                    type="checkbox"
                    checked={it.siap}
                    onChange={() => setSenarai((s) => s.map((x) => (x.id === it.id ? { ...x, siap: !x.siap } : x)))}
                  />
                  <span>{it.teks}</span>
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
    </main>
  );
}
