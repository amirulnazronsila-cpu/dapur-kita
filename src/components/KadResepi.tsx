import { Link } from 'react-router-dom';
import type { Resepi } from '../data/types';
import { paparMasa } from '../lib/format';
import { useKegemaran } from '../lib/storage';
import { Foto } from './Foto';
import { Ikon, MeterPedas } from './Ikon';

export function KadResepi({ r }: { r: Resepi }) {
  const [fav] = useKegemaran();
  return (
    <Link to={`/resepi/${r.id}`} className="kad-resepi">
      <div className="kad-foto">
        <Foto resepi={r} />
        {fav.includes(r.id) && (
          <span className="lencana-fav" aria-label="Dalam simpanan">
            <Ikon n="hati" size={16} fill="currentColor" />
          </span>
        )}
        {(r.umur ?? r.negeri) && <span className="lencana-umur">{r.umur ?? r.negeri}</span>}
      </div>
      <div className="kad-isi">
        <h3>{r.nama}</h3>
        <div className="meta">
          <span className="meta-i">
            <Ikon n="jam" size={14} />
            {paparMasa(r.masa)}
          </span>
          <span>{r.tahap}</span>
          {r.pedas > 0 ? <MeterPedas tahap={r.pedas} /> : <span className="tak-pedas">Tak pedas</span>}
        </div>
      </div>
    </Link>
  );
}

export function BarisResepi({ r, label }: { r: Resepi; label?: string }) {
  return (
    <Link to={`/resepi/${r.id}`} className="baris-resepi">
      <Foto resepi={r} className="baris-foto" />
      <div className="baris-isi">
        {(label ?? r.umur ?? r.negeri) && <div className="eyebrow cili">{label ?? r.umur ?? r.negeri}</div>}
        <div className="baris-nama">{r.nama}</div>
        <div className="baris-meta">
          {paparMasa(r.masa)} · {r.tahap}
        </div>
      </div>
      <Ikon n="kanan" size={20} />
    </Link>
  );
}
