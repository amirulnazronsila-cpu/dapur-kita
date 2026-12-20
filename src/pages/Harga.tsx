// Fasa 17: Harga barang dapur — anggaran lalai (Malaysia 2026) yang boleh diubah ikut kedai sendiri.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { BAHAN_DAPUR, KUMPULAN_SEGAR, KUMPULAN_STOR } from '../lib/dapur';
import { ADA_HARGA, hargaBahan, rm2, useHargaSendiri } from '../lib/zat';

export default function Harga() {
  const [sendiri, setSendiri] = useHargaSendiri();
  const [q, setQ] = useState('');
  const [hanyaDiubah, setHanyaDiubah] = useState(false);
  const bil = Object.keys(sendiri).length;

  const kumpulan = useMemo(() => {
    const t = q.trim().toLowerCase();
    return [...KUMPULAN_SEGAR, ...KUMPULAN_STOR]
      .map((k) => ({
        k,
        bahan: BAHAN_DAPUR.filter(
          (b) => b.kumpulan === k && ADA_HARGA(b.id) && (!t || b.nama.toLowerCase().includes(t)) && (!hanyaDiubah || sendiri[b.id] != null)
        )
      }))
      .filter((x) => x.bahan.length);
  }, [q, hanyaDiubah, sendiri]);

  const tetap = (id: string, nilai: string) => {
    const n = parseFloat(nilai.replace(',', '.'));
    setSendiri((s) => {
      const baru = { ...s };
      if (!nilai.trim() || Number.isNaN(n) || n <= 0) delete baru[id];
      else baru[id] = Math.round(n * 100) / 100;
      return baru;
    });
  };

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/data-kita" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Data Kita
      </Link>
      <h1 className="tajuk-halaman">Harga Barang</h1>
      <p className="sub-halaman">
        Anggaran harga runcit Malaysia (purata data KPDN PriceCatcher, 2026). Tulis harga kedai kita sendiri — kos resepi, menu & senarai barang akan ikut.
      </p>

      <div className="kotak-cari">
        <Ikon n="cari" size={20} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari bahan, cth. ayam" aria-label="Cari bahan" />
      </div>
      <div className="baris-alat">
        <label className="suis">
          <input type="checkbox" checked={hanyaDiubah} onChange={(e) => setHanyaDiubah(e.target.checked)} />
          <span>Yang diubah sahaja ({bil})</span>
        </label>
        {bil > 0 && (
          <button className="pautan-butang" onClick={() => window.confirm('Kembalikan semua harga kepada anggaran asal?') && setSendiri({})}>
            Set semula semua
          </button>
        )}
      </div>

      {kumpulan.map(({ k, bahan }) => (
        <section key={k} className="kumpulan-harga" aria-label={k}>
          <h2>{k}</h2>
          <ul>
            {bahan.map((b) => {
              const h = hargaBahan(b.id, sendiri)!;
              return (
                <li key={b.id} className={h.diubah ? 'diubah' : ''}>
                  <label htmlFor={`h-${b.id}`}>
                    <strong>{b.nama}</strong>
                    <small>
                      sebagai {h.label}
                      {h.diubah ? ` · asal ${rm2(h.lalai)}` : ''}
                    </small>
                  </label>
                  <span className="input-rm">
                    <span aria-hidden="true">RM</span>
                    <input
                      key={`${b.id}-${h.rm}-${h.diubah}`}
                      id={`h-${b.id}`}
                      inputMode="decimal"
                      defaultValue={h.diubah ? String(h.rm) : ''}
                      placeholder={h.lalai.toFixed(2)}
                      onBlur={(e) => tetap(b.id, e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
                      aria-label={`Harga ${b.nama} sebagai ${h.label}, ringgit`}
                    />
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {!kumpulan.length && <p className="kecil">Tiada bahan dijumpai.</p>}

      <ul className="senarai-nota">
        <li>Kos resepi hanya mengira bahan yang digunakan (cth. 2 sudu besar sos tiram, bukan sebotol).</li>
        <li>Senarai barang pula mengira bungkusan penuh untuk barang berbungkus kecil (sos, santan kotak, mentega).</li>
        <li>Harga ayam, ikan & sayur berubah setiap minggu dan berbeza ikut negeri. Semak aplikasi PriceCatcher KPDN untuk harga semasa di kawasan kita.</li>
      </ul>
    </main>
  );
}
