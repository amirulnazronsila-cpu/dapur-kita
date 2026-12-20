import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { BAHAN_DAPUR, KUMPULAN_STOR, bahanDalamTeks, hampirHabis, tetapStatus, useDapur, type StatusStok } from '../lib/dapur';
import { useSenarai } from '../lib/storage';
import { MulaAsas } from './ApaAda';

const STATUS: { id: StatusStok; nama: string }[] = [
  { id: 'ada', nama: 'Ada' },
  { id: 'sikit', nama: 'Sikit' },
  { id: 'habis', nama: 'Habis' }
];

export default function StorDapur() {
  const [dapur, setDapur] = useDapur();
  const [senarai, setSenarai] = useSenarai();
  const [ditambah, setDitambah] = useState(0);
  const stor = BAHAN_DAPUR.filter((b) => b.jenis === 'stor');
  const belumMula = !stor.some((b) => dapur[b.id]);
  const kurang = hampirHabis(dapur);
  // Barang yang sudah ada dalam senarai barang (belum dibeli) tidak ditambah lagi.
  const dalamSenarai = new Set(senarai.filter((x) => !x.siap).flatMap((x) => bahanDalamTeks(x.teks)));
  const perluBeli = kurang.filter((b) => !dalamSenarai.has(b.id));
  const kira = (s: StatusStok) => stor.filter((b) => dapur[b.id]?.s === s).length;

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/apa-ada" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Apa ada dalam peti?
      </Link>
      <h1 className="tajuk-halaman">Stor Dapur</h1>
      <p className="sub-halaman">Beras, minyak, sos & rempah yang tahan lama. Tekan "Sikit" bila hampir habis — Dapur Kita ingatkan untuk beli.</p>

      <div className="ringkasan-stor" role="status">
        <div className="ada">
          <strong>{kira('ada')}</strong>
          <span>ada</span>
        </div>
        <div className="sikit">
          <strong>{kira('sikit')}</strong>
          <span>tinggal sikit</span>
        </div>
        <div className="habis">
          <strong>{kira('habis')}</strong>
          <span>habis</span>
        </div>
      </div>

      {belumMula && <MulaAsas />}

      {kurang.length > 0 && (
        <div className="kotak-amaran" role="note">
          <Ikon n="amaran" />
          <div>
            <p>
              <strong>Perlu beli:</strong> {kurang.map((b) => `${b.nama.split(' (')[0]}${dapur[b.id]?.s === 'habis' ? ' (habis)' : ''}`).join(', ')}
            </p>
            {perluBeli.length > 0 ? (
              <button
                type="button"
                className="btn btn-kunyit kecil"
                onClick={() => {
                  setSenarai((s) => [...s, ...perluBeli.map((b) => ({ id: crypto.randomUUID(), teks: b.nama.split(' (')[0], resepi: 'Stor dapur', siap: false }))]);
                  setDitambah(perluBeli.length);
                }}
              >
                <Ikon n="beg" size={16} /> Tambah {perluBeli.length} barang ke senarai
              </button>
            ) : (
              <p className="medan-nota">
                {ditambah ? `${ditambah} barang ditambah. ` : 'Semua sudah dalam senarai barang. '}
                <Link to="/senarai">Buka senarai barang</Link>
              </p>
            )}
          </div>
        </div>
      )}

      {KUMPULAN_STOR.map((k) => (
        <section key={k} className="seksyen" aria-labelledby={`t-${k}`}>
          <div className="seksyen-kepala">
            <h2 id={`t-${k}`}>{k}</h2>
          </div>
          <ul className="senarai-stor">
            {stor
              .filter((b) => b.kumpulan === k)
              .map((b) => {
                const s = dapur[b.id]?.s;
                return (
                  <li key={b.id} className={s ? `stor-${s}` : ''}>
                    <span className="stor-nama">{b.nama}</span>
                    <div className="tiga-status" role="group" aria-label={`Status ${b.nama}`}>
                      {STATUS.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          className={s === st.id ? `aktif ${st.id}` : ''}
                          aria-pressed={s === st.id}
                          onClick={() => setDapur((d) => tetapStatus(d, b.id, s === st.id ? null : st.id))}
                        >
                          {st.nama}
                        </button>
                      ))}
                    </div>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}

      <p className="medan-nota tengah">
        Tekan sekali lagi untuk padam tanda. Bila barang ditanda "sudah dibeli" dalam Senarai Barang, stor ini ditanda Ada sendiri.
      </p>
    </main>
  );
}
