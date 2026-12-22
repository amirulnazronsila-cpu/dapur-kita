import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Resepi } from '../data/types';
import { Lembaran } from './Lembaran';
import { Ikon } from './Ikon';
import { kunci, tarikhPenuh, tambahHari, dariKunci } from '../lib/menu';
import { bolehBeku, bolehPeti, tahanHari, tambahStok, usePeti, type Tempat } from '../lib/peti';

/** Kotak "Simpan & panaskan" pada halaman resepi. */
export function KotakSimpan({ r }: { r: Resepi }) {
  const [buka, setBuka] = useState(false);
  const s = r.simpan;
  if (!s) return null;
  const beku = s.beku ?? 0;
  return (
    <section className="kotak-simpan" aria-labelledby="t-simpan">
      <h3 id="t-simpan">
        <Ikon n="salji" size={20} /> Simpan & panaskan
      </h3>
      <div className="simpan-fakta">
        {s.bilik && (
          <div>
            <span className="fakta-label">Suhu bilik</span>
            <span className="fakta-nilai">{s.bilik}</span>
          </div>
        )}
        <div>
          <span className="fakta-label">Peti sejuk</span>
          <span className="fakta-nilai">{s.peti ? `${s.peti} hari` : s.bilik ? 'Tak perlu' : beku > 0 ? 'Tidak sesuai' : 'Makan segera'}</span>
        </div>
        <div>
          <span className="fakta-label">Peti beku</span>
          <span className="fakta-nilai">{beku > 0 ? (beku >= 8 ? `${Math.round(beku / 4)} bulan` : `${beku} minggu`) : 'Tidak sesuai'}</span>
        </div>
      </div>
      {s.panaskan && <p>{s.panaskan}</p>}
      {s.nota && <p className="simpan-nota">{s.nota}</p>}
      {(bolehPeti(r) || bolehBeku(r)) && (
        <button type="button" className="btn btn-garis penuh" onClick={() => setBuka(true)}>
          <Ikon n="salji" size={18} /> Simpan baki ke Peti Beku Kita
        </button>
      )}
      {buka && <LembaranSimpan r={r} tutup={() => setBuka(false)} />}
    </section>
  );
}

/** Rekod bekas yang disimpan: berapa bekas, di mana, bila dimasak. */
export function LembaranSimpan({ r, tutup }: { r: Resepi; tutup: () => void }) {
  const [, setPeti] = usePeti();
  const boleh = bolehBeku(r);
  const bolehSejuk = bolehPeti(r);
  const [tempat, setTempat] = useState<Tempat>(boleh ? 'beku' : 'peti');
  const [bekas, setBekas] = useState(2);
  const [dibuat, setDibuat] = useState(kunci(new Date()));
  const [siap, setSiap] = useState(false);
  const hari = tahanHari(r, tempat) ?? 3;
  const tamat = tambahHari(dariKunci(dibuat), hari);

  return (
    <Lembaran tajuk={`Simpan ${r.nama}`} tutup={tutup}>
      {siap ? (
        <div className="kosong">
          <Ikon n="tick" size={40} />
          <p>
            {bekas} bekas disimpan dalam {tempat === 'beku' ? 'peti beku' : 'peti sejuk'}. Guna sebelum {tarikhPenuh(tamat)}.
          </p>
          <div className="aksi-baris">
            <Link to="/peti-beku" className="btn btn-pandan">
              Lihat Peti Beku Kita
            </Link>
            <button className="btn btn-garis" onClick={tutup}>
              Tutup
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="medan">
            Di mana?
            <div className="cip-baris balut">
              <button type="button" className={`cip ${tempat === 'beku' ? 'cip-aktif' : ''}`} aria-pressed={tempat === 'beku'} disabled={!boleh} onClick={() => setTempat('beku')}>
                Peti beku
              </button>
              <button type="button" className={`cip ${tempat === 'peti' ? 'cip-aktif' : ''}`} aria-pressed={tempat === 'peti'} disabled={!bolehSejuk} onClick={() => setTempat('peti')}>
                Peti sejuk
              </button>
            </div>
            {!boleh && <small className="medan-nota">Resepi ini tidak sesuai dibekukan.</small>}
            {!bolehSejuk && <small className="medan-nota">Resepi ini tidak disimpan dalam peti sejuk.</small>}
          </div>
          <div className="medan">
            Berapa bekas?
            <div className="stepper">
              <button type="button" className="btn-bulat" onClick={() => setBekas((b) => Math.max(1, b - 1))} aria-label="Kurangkan bekas">
                <Ikon n="tolak" size={18} />
              </button>
              <strong aria-live="polite">{bekas}</strong>
              <button type="button" className="btn-bulat" onClick={() => setBekas((b) => Math.min(30, b + 1))} aria-label="Tambah bekas">
                <Ikon n="tambah" size={18} />
              </button>
            </div>
            <small className="medan-nota">1 bekas ≈ 1 kali makan sekeluarga.</small>
          </div>
          <label className="medan">
            Tarikh dimasak
            <input type="date" value={dibuat} max={kunci(new Date())} onChange={(e) => e.target.value && setDibuat(e.target.value)} />
          </label>
          <p className="sub-halaman">
            Guna sebelum <strong>{tarikhPenuh(tamat)}</strong> ({tempat === 'beku' ? `${Math.round(hari / 7)} minggu` : `${hari} hari`}).
          </p>
          <button
            type="button"
            className="btn btn-kunyit btn-besar penuh"
            onClick={() => {
              setPeti((l) => tambahStok(l, { nama: r.nama, resepi: r.id, bekas, tempat, dibuat, hari }));
              setSiap(true);
            }}
          >
            <Ikon n="salji" size={20} /> Simpan
          </button>
        </>
      )}
    </Lembaran>
  );
}
