import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { pakejSemua } from '../lib/gabung';
import { bacaFail, kongsiFail, mesejHasil, type Pakej } from '../lib/kongsi';
import { useFotoSemua } from '../lib/fotoSaya';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { useKegemaran, useSenarai } from '../lib/storage';
import { simpanPakejSementara } from './Terima';

/** Pindah atau sandar semua data telefon ini dalam satu fail. */
export default function DataKita() {
  const nav = useNavigate();
  const [resepi] = useResepiSendiri();
  const [fav] = useKegemaran();
  const [senarai] = useSenarai();
  const foto = useFotoSemua();
  const [denganFoto, setDenganFoto] = useState(true);
  const [mesej, setMesej] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const [sedia, setSedia] = useState<Pakej | null>(null);
  const failRef = useRef<HTMLInputElement>(null);

  // Dua langkah: sediakan fail dahulu, kemudian hantar. Menu kongsi telefon
  // hanya boleh dibuka terus dari tekanan butang.
  const sediakan = async () => {
    setSibuk(true);
    setMesej('');
    try {
      setSedia(await pakejSemua(denganFoto));
    } catch {
      setMesej('Tak berjaya sediakan fail. Cuba tanpa foto.');
    } finally {
      setSibuk(false);
    }
  };
  const hantar = async () => {
    if (!sedia) return;
    setMesej(mesejHasil[await kongsiFail(sedia, 'semua data')] || '');
  };
  const saiz = sedia ? JSON.stringify(sedia).length : 0;

  const terima = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const p = await bacaFail(f);
    if (!p) return setMesej('Fail ini bukan dari Dapur Kita, atau sudah rosak.');
    simpanPakejSementara(p);
    nav('/terima');
  };

  return (
    <main className="halaman">
      <Batik tinggi={140} />
      <Link to="/simpanan" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Simpanan
      </Link>
      <h1 className="tajuk-halaman">Pindah & sandar data</h1>
      <p className="sub-halaman">
        Setiap telefon simpan datanya sendiri. Guna halaman ini untuk salin semuanya ke telefon pasangan, ke telefon baru, atau simpan sandaran.
      </p>

      <section className="kotak-data">
        <h2>Dalam telefon ini</h2>
        <ul className="statistik">
          <li>
            <strong>{resepi.length}</strong> resepi kita
          </li>
          <li>
            <strong>{fav.length}</strong> simpanan
          </li>
          <li>
            <strong>{senarai.length}</strong> barang
          </li>
          <li>
            <strong>{foto.length}</strong> foto
          </li>
        </ul>
        <label className="suis gelap">
          <input
            type="checkbox"
            checked={denganFoto}
            onChange={(e) => {
              setDenganFoto(e.target.checked);
              setSedia(null);
            }}
          />
          <span>Sertakan foto {foto.length > 0 && <small>(fail lebih besar)</small>}</span>
        </label>
        {sedia ? (
          <>
            <button className="btn btn-kunyit btn-besar penuh" onClick={hantar}>
              <Ikon n="kongsi" size={18} /> Hantar fail ({saiz > 1e6 ? `${(saiz / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(saiz / 1000))} KB`})
            </button>
          </>
        ) : (
          <button className="btn btn-pandan btn-besar penuh" onClick={sediakan} disabled={sibuk}>
            <Ikon n="fail" size={18} /> {sibuk ? 'Menyediakan fail…' : 'Sediakan fail semua data'}
          </button>
        )}
        <p className="nota-kecil">Hantar fail ini melalui WhatsApp kepada pasangan, atau simpan dalam Google Drive / iCloud sebagai sandaran.</p>
      </section>

      <section className="kotak-data">
        <h2>Terima dari telefon lain</h2>
        <p className="nota-kecil">Pilih fail Dapur Kita yang diterima. Anda boleh pilih apa yang nak dimasukkan. Data dalam telefon ini tidak akan dipadam.</p>
        <button className="btn btn-garis penuh" onClick={() => failRef.current?.click()}>
          <Ikon n="terima" size={18} /> Pilih fail
        </button>
        <input ref={failRef} type="file" accept=".json,application/json" className="input-tersorok" onChange={terima} aria-label="Pilih fail Dapur Kita" />
      </section>

      {mesej && (
        <p className="toast" role="status">
          {mesej}
        </p>
      )}
    </main>
  );
}
