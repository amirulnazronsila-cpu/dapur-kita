import { Link } from 'react-router-dom';
import { RESEPI } from '../data';
import { useKegemaran, useSudahCuba } from '../lib/storage';
import { KadResepi } from '../components/KadResepi';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';
import { GaleriKita } from '../components/FotoKita';

export default function Simpanan() {
  const [fav] = useKegemaran();
  const [cuba] = useSudahCuba();
  const disimpan = RESEPI.filter((r) => fav.includes(r.id));
  const dicuba = RESEPI.filter((r) => cuba.includes(r.id));
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Simpanan</h1>
      {disimpan.length ? (
        <div className="grid-kad">
          {disimpan.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <div className="kosong">
          <Ikon n="hati" size={40} />
          <p>Belum ada resepi disimpan. Tekan ikon hati pada mana-mana resepi untuk simpan di sini.</p>
          <Link to="/kategori" className="btn btn-pandan">
            Lihat resepi
          </Link>
        </div>
      )}
      <GaleriKita />
      {dicuba.length > 0 && (
        <section className="seksyen">
          <div className="seksyen-kepala">
            <h2>Sudah kita cuba ({dicuba.length})</h2>
          </div>
          <div className="grid-kad">
            {dicuba.map((r) => (
              <KadResepi key={r.id} r={r} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
