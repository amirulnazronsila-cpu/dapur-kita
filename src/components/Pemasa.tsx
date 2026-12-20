// Paparan pemasa berbilang (Fasa 16).
import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { bakiSaat, bunyiLoceng, paparDetik, tindakanPemasa as T, useDetik, usePemasa, type Pemasa } from '../lib/pemasa';
import { cakap, useTetapanMasak } from '../lib/suara';
import { Ikon } from './Ikon';

const DERING_MAKS = 3 * 60 * 1000;

/**
 * Dipasang sekali di akar app: semak pemasa yang tamat, bunyikan loceng dan sebut namanya,
 * dan (di luar mod masak) papar pil kecil di atas navigasi supaya pemasa tidak dilupakan.
 */
export function PemasaLatar() {
  const [senarai] = usePemasa();
  const [tetapan] = useTetapanMasak();
  const loc = useLocation();
  const adaAktif = senarai.some((p) => p.tamat != null || p.dering);
  const kini = useDetik(adaAktif, 500);
  const deringTerakhir = useRef(0);

  useEffect(() => {
    const baru = T.semakTamat(kini);
    if (baru.length) {
      bunyiLoceng();
      deringTerakhir.current = kini;
      const nama = baru.map((p) => p.label).join(' dan ');
      void cakap(`Pemasa ${nama} sudah tamat.`, tetapan.kadar);
      return;
    }
    // Ulang loceng setiap 6 saat sehingga disenyapkan (maksimum 3 minit).
    const masihDering = senarai.some((p) => p.dering && kini - (p.deringSejak ?? kini) < DERING_MAKS);
    if (masihDering && kini - deringTerakhir.current > 6000) {
      deringTerakhir.current = kini;
      bunyiLoceng();
    }
  }, [kini, senarai, tetapan.kadar]);

  const modMasak = loc.pathname.endsWith('/masak');
  if (modMasak || !senarai.length) return null;
  // Yang berdering dahulu, kemudian yang paling hampir tamat. Paparkan 2 sahaja supaya tidak menutup skrin.
  const susun = [...senarai].sort((a, b) => Number(!!b.dering) - Number(!!a.dering) || bakiSaat(a, kini) - bakiSaat(b, kini));
  const lebih = susun.length - 2;
  const ke = susun[0].resepi ? `/resepi/${susun[0].resepi}/masak` : null;
  return (
    <div className="pil-pemasa-latar" role="region" aria-label="Pemasa berjalan">
      {susun.slice(0, 2).map((p) => (
        <PilPemasa key={p.id} p={p} kini={kini} />
      ))}
      {lebih > 0 &&
        (ke ? (
          <Link to={ke} className="pil-pemasa-lagi">
            +{lebih} pemasa lagi
          </Link>
        ) : (
          <span className="pil-pemasa-lagi">+{lebih} pemasa lagi</span>
        ))}
    </div>
  );
}

function PilPemasa({ p, kini }: { p: Pemasa; kini: number }) {
  const s = bakiSaat(p, kini);
  const ke = p.resepi ? `/resepi/${p.resepi}/masak${p.langkah != null ? `?langkah=${p.langkah}` : ''}` : null;
  return (
    <div className={`pil-pemasa ${p.dering ? 'dering' : ''}`}>
      {ke ? (
        <Link to={ke} className="pil-pemasa-isi">
          <Ikon n="jam" size={18} />
          <span className="pil-pemasa-label">{p.label}</span>
          <b>{p.dering ? 'Tamat!' : paparDetik(s)}</b>
        </Link>
      ) : (
        <span className="pil-pemasa-isi">
          <Ikon n="jam" size={18} />
          <span className="pil-pemasa-label">{p.label}</span>
          <b>{p.dering ? 'Tamat!' : paparDetik(s)}</b>
        </span>
      )}
      <button className="pil-pemasa-tutup" onClick={() => T.padam(p.id)} aria-label={p.dering ? `Senyapkan ${p.label}` : `Padam pemasa ${p.label}`}>
        <Ikon n="tutup" size={16} />
      </button>
    </div>
  );
}

/** Satu baris pemasa penuh (dalam mod masak). */
export function BarisPemasa({ p, kini, besar }: { p: Pemasa; kini: number; besar?: boolean }) {
  const s = bakiSaat(p, kini);
  const jalan = p.tamat != null;
  const peratus = p.jumlah ? 1 - s / p.jumlah : 1;
  return (
    <div className={`pemasa ${besar ? '' : 'pemasa-kecil'} ${p.dering ? 'siap dering' : ''}`} role="group" aria-label={`Pemasa ${p.label}`}>
      <div className="pemasa-bar" style={{ transform: `scaleX(${Math.min(1, Math.max(0, peratus))})` }} aria-hidden="true" />
      <div className="pemasa-kiri">
        {!besar && <div className="pemasa-label">{p.label}</div>}
        <div className="pemasa-masa" role="timer" aria-live="off">
          {p.dering ? 'Tamat!' : paparDetik(s)}
        </div>
      </div>
      <div className="pemasa-butang">
        {p.dering ? (
          <>
            <button className="btn btn-kunyit" onClick={() => T.padam(p.id)}>
              <Ikon n="tick" size={18} /> Senyap
            </button>
            <button className="btn-bulat gelap" onClick={() => T.tambah(p.id, 60)} aria-label={`Tambah 1 minit pada ${p.label}`}>
              +1
            </button>
          </>
        ) : (
          <>
            {jalan ? (
              <button className="btn-bulat gelap" onClick={() => T.jeda(p.id)} aria-label={`Jeda ${p.label}`}>
                <Ikon n="jeda" size={18} />
              </button>
            ) : (
              <button className="btn-bulat gelap" onClick={() => T.sambung(p.id)} aria-label={`Sambung ${p.label}`}>
                <Ikon n="main" size={18} />
              </button>
            )}
            <button className="btn-bulat gelap" onClick={() => T.tambah(p.id, 60)} aria-label={`Tambah 1 minit pada ${p.label}`}>
              +1
            </button>
            <button className="btn-bulat gelap" onClick={() => T.padam(p.id)} aria-label={`Padam pemasa ${p.label}`}>
              <Ikon n="tutup" size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
