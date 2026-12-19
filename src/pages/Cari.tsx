import { useSearchParams } from 'react-router-dom';
import { cariResepi } from '../data';
import { KadResepi } from '../components/KadResepi';
import { Ikon } from '../components/Ikon';

export default function Cari() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const hasil = cariResepi(q);
  return (
    <main className="halaman">
      <h1 className="tajuk-halaman">Cari</h1>
      <form className="kotak-cari" role="search" onSubmit={(e) => e.preventDefault()}>
        <Ikon n="cari" size={20} />
        <input
          type="search"
          autoFocus
          value={q}
          onChange={(e) => setParams({ q: e.target.value }, { replace: true })}
          placeholder="Nama resepi atau bahan, cth. ayam labu"
          aria-label="Cari resepi atau bahan"
        />
      </form>
      <p className="sub-halaman" aria-live="polite">
        {q ? `${hasil.length} resepi dijumpai` : 'Taip nama lauk, atau bahan yang ada dalam peti ais.'}
      </p>
      <div className="grid-kad">
        {hasil.map((r) => (
          <KadResepi key={r.id} r={r} />
        ))}
      </div>
    </main>
  );
}
