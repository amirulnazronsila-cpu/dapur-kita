import { useState } from 'react';
import type { Resepi } from '../data/types';
import { useFotoUtama } from '../lib/fotoSaya';

/**
 * Gambar sebenar makanan. Jika kita ada foto sendiri yang dijadikan gambar utama,
 * itu yang dipapar. Jika tiada fail langsung, papar blok batik dengan nama resepi.
 */
export function Foto({ resepi, className = '', eager = false }: { resepi: Resepi; className?: string; eager?: boolean }) {
  const [gagal, setGagal] = useState<string | null>(null);
  const sendiri = useFotoUtama(resepi.id);
  const src = sendiri ? (eager ? sendiri.url : sendiri.urlKecil) : resepi.gambar?.src;
  if (!src || gagal === src) {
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
      alt={sendiri ? `${resepi.nama}, masakan kita sendiri` : resepi.nama}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setGagal(src)}
    />
  );
}
