import { Link, useParams } from 'react-router-dom';
import { resepiByKategori } from '../data';
import { KATEGORI, kategoriById } from '../data/kategori';
import { KadResepi } from '../components/KadResepi';
import { Ikon } from '../components/Ikon';
import { Batik } from '../components/Batik';

export function SemuaKategori() {
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Kategori</h1>
      <div className="grid-kategori">
        {KATEGORI.map((k) => {
          const n = resepiByKategori(k.id).length;
          return (
            <Link key={k.id} to={`/kategori/${k.id}`} className={`kad-kategori ${k.akanDatang ? 'kabur' : ''}`}>
              <div>
                <h2>{k.nama}</h2>
                <p>{k.keterangan}</p>
              </div>
              <span className="bilangan">{k.akanDatang ? 'Akan datang' : `${n} resepi`}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

export function SatuKategori() {
  const { id = '' } = useParams();
  const k = kategoriById(id);
  const senarai = resepiByKategori(id);
  if (!k) return <main className="halaman"><p>Kategori tidak dijumpai.</p></main>;
  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Kategori
      </Link>
      <h1 className="tajuk-halaman">{k.nama}</h1>
      <p className="sub-halaman">{k.keterangan}</p>
      {senarai.length ? (
        <div className="grid-kad">
          {senarai.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <div className="kosong">
          <Ikon n="periuk" size={40} />
          <p>Resepi untuk kategori ini sedang disediakan. Akan datang dalam fasa seterusnya, insya-Allah.</p>
        </div>
      )}
    </main>
  );
}
