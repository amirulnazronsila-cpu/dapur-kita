import { useState } from 'react';
import type { Resepi } from '../data/types';

/** Gambar sebenar makanan. Jika tiada fail, papar blok batik dengan nama resepi. */
export function Foto({ resepi, className = '', eager = false }: { resepi: Resepi; className?: string; eager?: boolean }) {
  const [gagal, setGagal] = useState(false);
  const src = resepi.gambar?.src;
  if (!src || gagal) {
    return (
      <div className={`foto foto-kosong ${className}`} role="img" aria-label={`Gambar ${resepi.nama} belum ada`}>
        <span>{resepi.nama}</span>
      </div>
    );
  }
  return (
    <img
      className={`foto ${className}`}
      src={src}
      alt={resepi.nama}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setGagal(true)}
    />
  );
}
