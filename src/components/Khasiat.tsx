// Fasa 17: Infografik khasiat & anggaran kos dalam halaman resepi.
import { labelHidangan, labelSatu } from '../lib/format';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Resepi } from '../data/types';
import {
  RUJUKAN,
  TENAGA_ANAK,
  bulat,
  kiraResepi,
  lencanaZat,
  pecahanTenaga,
  pingganSihat,
  rm,
  rm2,
  useHargaSendiri,
  type Kiraan,
  type Zat
} from '../lib/zat';
import { Ikon } from './Ikon';

// Warna carta (disemak untuk buta warna): karbohidrat, protein, lemak, sayur & buah.
export const WARNA = { karbo: '#e3a21a', protein: '#b8321f', lemak: '#3f5f9e', sayur: '#2e7d4a' };

const BUKAN_PINGGAN = new Set(['kuih', 'pencuci-mulut', 'minuman']);

/** Boleh dikira dengan munasabah? (Draf / resepi tanpa bahan → tidak.) */
export function bolehKira(r: Resepi, k: Kiraan) {
  return !r.draf && r.bahan.length > 0 && k.liputan >= 0.6 && k.jumlah.kcal > 0;
}

/** Dua petak kecil di bawah tajuk: kcal & RM sehidang. */
export function FaktaKhasiat({ r }: { r: Resepi }) {
  useHargaSendiri();
  const k = kiraResepi(r);
  if (!bolehKira(r, k)) return null;
  return (
    <a href="#khasiat" className="fakta-khasiat" onClick={(e) => { e.preventDefault(); document.getElementById('khasiat')?.scrollIntoView({ behavior: 'smooth' }); }}>
      <span>
        <small>Tenaga sehidang</small>
        <strong>≈ {Math.round(k.sehidang.kcal)} kcal</strong>
      </span>
      <span>
        <small>Kos sehidang</small>
        <strong>≈ {rm(k.kosSehidang)}</strong>
      </span>
      <Ikon n="kanan" size={16} />
    </a>
  );
}

function Donat({ z }: { z: Zat }) {
  const p = pecahanTenaga(z);
  const r = 46;
  const c = 2 * Math.PI * r;
  const gap = 2.5; // ruang 2px antara segmen
  let mula = 0;
  const seg = (
    [
      ['karbo', 'Karbohidrat', p.karbo, z.karbo],
      ['protein', 'Protein', p.protein, z.protein],
      ['lemak', 'Lemak', p.lemak, z.lemak]
    ] as const
  ).map(([k, nama, f, g]) => {
    const pjg = Math.max(0, f * c - gap);
    const el = (
      <circle
        key={k}
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke={WARNA[k]}
        strokeWidth="16"
        strokeDasharray={`${pjg} ${c - pjg}`}
        strokeDashoffset={-mula}
        transform="rotate(-90 60 60)"
      >
        <title>{`${nama}: ${bulat(g)} g · ${Math.round(f * 100)}% tenaga`}</title>
      </circle>
    );
    mula += f * c;
    return { el, k, nama, f, g };
  });
  return (
    <div className="donat">
      <svg viewBox="0 0 120 120" role="img" aria-label={`Pecahan tenaga: karbohidrat ${Math.round(p.karbo * 100)}%, protein ${Math.round(p.protein * 100)}%, lemak ${Math.round(p.lemak * 100)}%`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--santan)" strokeWidth="16" />
        {seg.map((s) => s.el)}
        <text x="60" y="58" textAnchor="middle" className="donat-nombor">{Math.round(z.kcal)}</text>
        <text x="60" y="75" textAnchor="middle" className="donat-unit">kcal</text>
      </svg>
      <ul className="petunjuk">
        {seg.map((s) => (
          <li key={s.k}>
            <i style={{ background: WARNA[s.k] }} />
            <span>{s.nama}</span>
            <strong>{bulat(s.g)} g</strong>
            <small>{Math.round(s.f * 100)}%</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BarRujukan({ z }: { z: Zat }) {
  const baris = (Object.keys(RUJUKAN) as (keyof Zat)[]).map((k) => {
    const ruj = RUJUKAN[k];
    const nilai = z[k];
    const peratus = (nilai / ruj.nilai) * 100;
    const awas = ruj.had && peratus >= 40;
    return { k, ruj, nilai, peratus, awas };
  });
  return (
    <ul className="bar-rujukan">
      {baris.map(({ k, ruj, nilai, peratus, awas }) => (
        <li key={k} className={awas ? 'awas' : ''}>
          <span className="br-nama">{ruj.nama}</span>
          <span className="br-nilai">
            {k === 'kcal' ? Math.round(nilai) : bulat(nilai)} {ruj.unit}
          </span>
          <span className="br-trek" aria-hidden="true">
            <span className="br-isi" style={{ width: `${Math.min(100, peratus)}%` }} />
          </span>
          <span className="br-peratus">
            {awas && <Ikon n="amaran" size={13} />}
            {Math.round(peratus)}%
          </span>
        </li>
      ))}
    </ul>
  );
}

function Pinggan({ k }: { k: Kiraan }) {
  const p = pingganSihat(k.pinggan);
  if (!p.ada) return null;
  const pai = (f: [string, number][], label: string) => {
    let sudut = -Math.PI / 2;
    const R = 40;
    return (
      <figure className="pinggan">
        <svg viewBox="0 0 100 100" role="img" aria-label={`${label}: ${f.map(([n, v]) => `${n} ${Math.round(v * 100)}%`).join(', ')}`}>
          <circle cx="50" cy="50" r="48" fill="var(--kertas)" stroke="var(--garis)" strokeWidth="1.5" />
          {f.map(([n, v]) => {
            if (v <= 0.001) return null;
            const a = sudut;
            const b = sudut + v * 2 * Math.PI;
            sudut = b;
            const kunci = n === 'Karbohidrat' ? 'karbo' : n === 'Protein' ? 'protein' : 'sayur';
            if (v >= 0.999) return <circle key={n} cx="50" cy="50" r={R} fill={WARNA[kunci]} />;
            const besar = v > 0.5 ? 1 : 0;
            const d = `M50 50 L${50 + R * Math.cos(a)} ${50 + R * Math.sin(a)} A${R} ${R} 0 ${besar} 1 ${50 + R * Math.cos(b)} ${50 + R * Math.sin(b)} Z`;
            return (
              <path key={n} d={d} fill={WARNA[kunci]} stroke="var(--kertas)" strokeWidth="2" strokeLinejoin="round">
                <title>{`${n}: ${Math.round(v * 100)}%`}</title>
              </path>
            );
          })}
        </svg>
        <figcaption>{label}</figcaption>
      </figure>
    );
  };
  const nisbah: [string, number][] = [
    ['Karbohidrat', p.karbo],
    ['Protein', p.protein],
    ['Sayur & buah', p.sayur]
  ];
  const sasaran: [string, number][] = [
    ['Karbohidrat', 0.25],
    ['Protein', 0.25],
    ['Sayur & buah', 0.5]
  ];
  const kurangSayur = p.sayur < 0.35;
  return (
    <div className="kotak-pinggan">
      <h4>Pinggan Sihat Malaysia</h4>
      <p className="kecil">Ikut berat bahan: suku nasi/karbohidrat, suku protein, separuh sayur & buah.</p>
      <div className="dua-pinggan">
        {pai(nisbah, 'Resepi ini')}
        {pai(sasaran, 'Sasaran ¼ ¼ ½')}
      </div>
      <ul className="petunjuk mendatar">
        {nisbah.map(([n, v]) => (
          <li key={n}>
            <i style={{ background: WARNA[n === 'Karbohidrat' ? 'karbo' : n === 'Protein' ? 'protein' : 'sayur'] }} />
            <span>{n}</span>
            <strong>{Math.round(v * 100)}%</strong>
          </li>
        ))}
      </ul>
      {kurangSayur && <p className="nasihat"><Ikon n="mentol" size={16} /> Tambah sepinggan sayur atau ulam di sebelah supaya lebih seimbang.</p>}
    </div>
  );
}

export function KadKhasiat({ r }: { r: Resepi }) {
  useHargaSendiri();
  const [buka, setBuka] = useState(false);
  const k = kiraResepi(r);
  if (r.draf || !r.bahan.length) return null;
  if (!bolehKira(r, k)) {
    return (
      <section className="khasiat" id="khasiat" aria-labelledby="t-khasiat">
        <h2 id="t-khasiat">Khasiat & kos</h2>
        <p className="kecil">Tidak cukup maklumat sukatan untuk anggarkan khasiat resepi ini.</p>
      </section>
    );
  }
  const z = k.sehidang;
  const lencana = lencanaZat(z);
  const anak = r.kategori !== 'bayi-anak';
  const top = [...k.baris].sort((a, b) => b.kcal - a.kcal).slice(0, 5).filter((x) => x.kcal >= 1);
  const maks = top[0]?.kcal || 1;
  const masin = z.natrium > 600;
  return (
    <section className="khasiat" id="khasiat" aria-labelledby="t-khasiat">
      <div className="seksyen-kepala">
        <h2 id="t-khasiat">Khasiat sehidang</h2>
        <span className="cip-anggaran">anggaran · 1 / {r.hidangan} resepi</span>
      </div>

      <div className="khasiat-grid">
        <div className="kad-zat">
          <Donat z={z} />
          {lencana.length > 0 && (
            <div className="lencana-zat">
              {lencana.map((l) => (
                <span key={l.teks} className={`lz lz-${l.nada}`}>
                  {l.nada === 'awas' ? <Ikon n="amaran" size={13} /> : <Ikon n="tick" size={13} />} {l.teks}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="kad-zat">
          <h4>% keperluan harian dewasa</h4>
          <BarRujukan z={z} />
          <p className="kecil">Rujukan: 2000 kcal sehari (NRV Malaysia). Natrium, gula & lemak ialah had maksimum.</p>
        </div>

        {!BUKAN_PINGGAN.has(r.kategori) && !r.minuman && (
          <div className="kad-zat">
            <Pinggan k={k} />
          </div>
        )}

        {anak && (
          <div className="kad-zat kad-anak-zat">
            <h4>
              <Ikon n="budak" size={18} /> Untuk anak-anak
            </h4>
            <ul className="senarai-anak">
              {TENAGA_ANAK.map((t) => (
                <li key={t.umur}>
                  Anak {t.umur} (≈{t.kcal.toLocaleString('ms-MY')} kcal sehari): sehidang = <strong>{Math.round((z.kcal / t.kcal) * 100)}%</strong> keperluan tenaga harian.
                </li>
              ))}
            </ul>
            <p className="kecil">Biasanya beri ⅓–½ hidangan dewasa untuk anak 2–5 tahun.</p>
            {masin && (
              <p className="nasihat awas">
                <Ikon n="amaran" size={16} /> Agak masin untuk anak ({Math.round(z.natrium)} mg natrium sehidang). Asingkan bahagian anak sebelum tambah garam, kicap atau sos.
              </p>
            )}
          </div>
        )}
      </div>

      <button className="btn-teks" onClick={() => setBuka((b) => !b)} aria-expanded={buka}>
        {buka ? 'Tutup butiran' : 'Lihat bahan penyumbang kalori & cara kiraan'}
        <Ikon n={buka ? 'atas' : 'bawah'} size={16} />
      </button>
      {buka && (
        <div className="butiran-zat">
          <h4>Penyumbang kalori utama (seluruh resepi)</h4>
          <ul className="bar-penyumbang">
            {top.map((x) => (
              <li key={x.id}>
                <span className="bp-nama">{x.nama}</span>
                <span className="bp-trek" aria-hidden="true">
                  <span style={{ width: `${(x.kcal / maks) * 100}%` }} />
                </span>
                <span className="bp-nilai">{Math.round(x.kcal)} kcal</span>
              </li>
            ))}
          </ul>
          <table className="jadual-zat">
            <caption>Jumlah khasiat</caption>
            <thead>
              <tr>
                <th scope="col">Zat</th>
                <th scope="col">Sehidang</th>
                <th scope="col">Seluruh resepi</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(RUJUKAN) as (keyof Zat)[]).map((kz) => (
                <tr key={kz}>
                  <th scope="row">{RUJUKAN[kz].nama}</th>
                  <td>{bulat(z[kz])} {RUJUKAN[kz].unit}</td>
                  <td>{bulat(k.jumlah[kz])} {RUJUKAN[kz].unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="senarai-nota">
            <li>Dikira daripada {Math.round(k.liputan * 100)}% baris bahan{k.tidak.length ? ` — tidak dikira: ${k.tidak.join(', ')}` : ''}.</li>
            {k.anggaran.map((a) => (
              <li key={a}>{a.charAt(0).toUpperCase() + a.slice(1)}.</li>
            ))}
            <li>Nilai purata bahan mentah (USDA FoodData Central & jadual komposisi makanan Malaysia). Air, rempah utuh yang dibuang dan hiasan pilihan tidak dikira.</li>
            <li>Untuk panduan keluarga sahaja — bukan nasihat diet perubatan.</li>
          </ul>
        </div>
      )}
    </section>
  );
}

export function KadKos({ r, hidangan }: { r: Resepi; hidangan: number }) {
  useHargaSendiri();
  const k = kiraResepi(r);
  if (!bolehKira(r, k)) return null;
  const f = hidangan / r.hidangan;
  const jumlah = k.kos * f;
  const baris = [...k.baris].sort((a, b) => b.rm - a.rm);
  const utama = baris.slice(0, 4);
  const lain = baris.slice(4).reduce((s, x) => s + x.rm, 0);
  const segmen = [...utama.map((x) => ({ nama: x.nama, rm: x.rm })), ...(lain > 0.005 ? [{ nama: 'Lain-lain', rm: lain }] : [])];
  const WARNA_KOS = [WARNA.protein, WARNA.karbo, WARNA.lemak, WARNA.sayur, '#a69a80'];
  return (
    <section className="kos" aria-labelledby="t-kos">
      <div className="seksyen-kepala">
        <h2 id="t-kos">Anggaran kos</h2>
        <span className="cip-anggaran">harga runcit Malaysia 2026</span>
      </div>
      <div className="kos-utama">
        <div>
          <small>{labelSatu(r)}</small>
          <strong>{rm2(k.kosSehidang)}</strong>
        </div>
        <div>
          <small>{labelHidangan(r, hidangan)}</small>
          <strong>{rm2(jumlah)}</strong>
        </div>
      </div>
      <div className="bar-kos" role="img" aria-label={`Pecahan kos: ${segmen.map((s) => `${s.nama} ${rm2(s.rm * f)}`).join(', ')}`}>
        {segmen.map((s, i) => (
          <span key={s.nama} style={{ flexGrow: s.rm, background: WARNA_KOS[i] }} title={`${s.nama}: ${rm2(s.rm * f)}`} />
        ))}
      </div>
      <ul className="petunjuk">
        {segmen.map((s, i) => (
          <li key={s.nama}>
            <i style={{ background: WARNA_KOS[i] }} />
            <span>{s.nama}</span>
            <strong>{rm2(s.rm * f)}</strong>
            <small>{Math.round((s.rm / (k.kos || 1)) * 100)}%</small>
          </li>
        ))}
      </ul>
      <p className="kecil">
        Hanya bahan yang digunakan (cth. 3 ulas bawang putih, bukan sekilo). Harga berbeza ikut kedai & negeri.{' '}
        <Link to="/harga">Ubah harga ikut kedai kita</Link>
      </p>
    </section>
  );
}
