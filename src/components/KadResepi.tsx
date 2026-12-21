import { Link } from 'react-router-dom';
import type { Resepi } from '../data/types';
import { paparMasa } from '../lib/format';
import { useKegemaran } from '../lib/storage';
import { Foto } from './Foto';
import { Ikon, MeterPedas } from './Ikon';
import { namaAsal } from '../lib/resepiSendiri';
import { CARA, MUSIM } from '../data/kategori';
import { namaNegara } from './Bendera';

/** Label kecil pada kad: umur bayi, negeri, atau asal resepi kita. */
const lencana = (r: Resepi) =>
  r.umur ?? r.negeri ?? r.anime ?? namaNegara(r.negara) ?? MUSIM.find((m) => m.id === r.musim)?.nama ?? CARA.find((c) => c.id === r.cara?.[0])?.nama ?? (r.kategori === 'sendiri' ? (r.draf ? 'Pautan video' : r.dariSiapa || namaAsal(r.asal)) : undefined);

export function KadResepi({ r, nota }: { r: Resepi; nota?: string }) {
  const [fav] = useKegemaran();
  return (
    <Link to={`/resepi/${r.id}`} className="kad-resepi">
      <div className="kad-foto">
        <Foto resepi={r} />
        {r.draf && (
          <span className="kad-foto-ikon" aria-hidden="true">
            <Ikon n="video" size={34} />
          </span>
        )}
        {fav.includes(r.id) && (
          <span className="lencana-fav" aria-label="Dalam simpanan">
            <Ikon n="hati" size={16} fill="currentColor" />
          </span>
        )}
        {lencana(r) && <span className={`lencana-umur ${r.draf ? 'draf' : ''}`}>{lencana(r)}</span>}
      </div>
      <div className="kad-isi">
        <h3>{r.nama}</h3>
        {r.draf ? (
          <div className="meta">
            <span className="meta-i">
              <Ikon n="video" size={14} /> Belum tulis bahan
            </span>
          </div>
        ) : (
          <div className="meta">
            {r.masa > 0 && (
              <span className="meta-i">
                <Ikon n="jam" size={14} />
                {paparMasa(r.masa)}
              </span>
            )}
            <span>{r.tahap}</span>
            {r.pedas > 0 ? <MeterPedas tahap={r.pedas} /> : <span className="tak-pedas">Tak pedas</span>}
          </div>
        )}
        {nota && <div className="kad-nota">{nota}</div>}
      </div>
    </Link>
  );
}

export function BarisResepi({ r, label }: { r: Resepi; label?: string }) {
  return (
    <Link to={`/resepi/${r.id}`} className="baris-resepi">
      <Foto resepi={r} className="baris-foto" />
      <div className="baris-isi">
        {(label ?? lencana(r)) && <div className="eyebrow cili">{label ?? lencana(r)}</div>}
        <div className="baris-nama">{r.nama}</div>
        <div className="baris-meta">
          {r.draf ? 'Pautan video' : r.masa > 0 ? `${paparMasa(r.masa)} · ${r.tahap}` : r.tahap}
        </div>
      </div>
      <Ikon n="kanan" size={20} />
    </Link>
  );
}
