import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Resepi } from '../data/types';
import { makananById } from '../data/makananPertama';
import { statusMakanan, useCatatan } from '../lib/makananPertama';
import { LembaranCatat } from './CatatMakanan';
import { Ikon } from './Ikon';

/** Pada resepi bayi: makanan pertama yang dikenalkan, dan sudah dicuba atau belum. */
export function KotakMakananPertama({ r }: { r: Resepi }) {
  const [log] = useCatatan();
  const [buka, setBuka] = useState(false);
  const ids = (r.kenalkan ?? []).filter((id) => makananById(id));
  return (
    <div className="kotak-pertama">
      <h3>
        <Ikon n="pensel" size={20} /> Makanan pertama dalam resepi ini
      </h3>
      <ul>
        {ids.map((id) => {
          const s = statusMakanan(id, log);
          return (
            <li key={id} className={s.reaksi ? 'reaksi' : s.kali ? 'dicuba' : ''}>
              {s.reaksi ? <Ikon n="amaran" size={14} /> : s.kali ? <Ikon n="tick" size={14} strokeWidth={3} /> : null}
              {s.m.nama}
              {s.m.alahan && <em>alahan</em>}
              <small>{s.reaksi ? 'ada reaksi — tanya doktor' : s.kali ? `${s.kali}× dicuba` : 'belum dicuba'}</small>
            </li>
          );
        })}
      </ul>
      <div className="aksi-baris">
        <button type="button" className="btn btn-pandan" onClick={() => setBuka(true)}>
          <Ikon n="pensel" size={18} /> Catat selepas makan
        </button>
        <Link to="/makanan-pertama" className="btn btn-garis">
          Makanan Pertama
        </Link>
      </div>
      {buka && <LembaranCatat pilihan={ids} awal={ids} tutup={() => setBuka(false)} />}
    </div>
  );
}
