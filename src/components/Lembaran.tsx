import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { RESEPI, cariResepi, resepiById, resepiByKategori, semuaResepi } from '../data';
import { useResepiSendiri } from '../lib/resepiSendiri';
import type { Resepi } from '../data/types';
import { KATEGORI } from '../data/kategori';
import { useKegemaran } from '../lib/storage';
import { dariKunci, kunci, namaHari, namaWaktu, sesuaiUntuk, tambahHari, tarikhPendek, useMenu, waktuHari, type Waktu } from '../lib/menu';
import { paparMasa } from '../lib/format';
import { Foto } from './Foto';
import { Ikon } from './Ikon';

/** Lembaran bawah (bottom sheet) ringkas. Tutup dengan Esc atau tekan latar. */
export function Lembaran({ tajuk, tutup, children }: { tajuk: string; tutup: () => void; children: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && tutup();
    window.addEventListener('keydown', k);
    const asal = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = asal;
    };
  }, [tutup]);
  return (
    <div className="lembaran-latar" onClick={tutup}>
      <div className="lembaran" role="dialog" aria-modal="true" aria-label={tajuk} onClick={(e) => e.stopPropagation()}>
        <div className="lembaran-kepala">
          <h2>{tajuk}</h2>
          <button className="btn-bulat" onClick={tutup} aria-label="Tutup">
            <Ikon n="tutup" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Pilih resepi untuk satu waktu makan. Cadangan ikut waktu dipapar dahulu. */
export function PemilihResepi({ waktu, tajuk, pilih, tutup }: { waktu: Waktu; tajuk: string; pilih: (id: string) => void; tutup: () => void }) {
  const [q, setQ] = useState('');
  const [tapis, setTapis] = useState<string>('cadangan');
  const [fav] = useKegemaran();
  const [sendiri] = useResepiSendiri();
  const senarai = useMemo(() => {
    if (q.trim()) return cariResepi(q);
    if (tapis === 'cadangan') return RESEPI.filter((r) => sesuaiUntuk(r, waktu));
    if (tapis === 'kegemaran') return semuaResepi().filter((r) => fav.includes(r.id));
    return resepiByKategori(tapis);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, tapis, waktu, fav, sendiri]);

  const cip = [
    { id: 'cadangan', nama: 'Sesuai' },
    { id: 'kegemaran', nama: 'Simpanan' },
    ...KATEGORI.map((k) => ({ id: k.id as string, nama: k.nama }))
  ];

  return (
    <Lembaran tajuk={tajuk} tutup={tutup}>
      <form className="kotak-cari" role="search" onSubmit={(e) => e.preventDefault()}>
        <Ikon n="cari" size={20} />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari resepi…" aria-label="Cari resepi" />
      </form>
      {!q && (
        <div className="cip-baris" aria-label="Tapis">
          {cip.map((c) => (
            <button key={c.id} className={`cip ${tapis === c.id ? 'cip-aktif' : ''}`} onClick={() => setTapis(c.id)} aria-pressed={tapis === c.id}>
              {c.nama}
            </button>
          ))}
        </div>
      )}
      <div className="lembaran-senarai">
        {senarai.length === 0 && <p className="sub-halaman">Tiada resepi. Simpan resepi dengan ikon hati dahulu.</p>}
        {senarai.map((r) => (
          <button key={r.id} className="baris-resepi baris-pilih" onClick={() => pilih(r.id)}>
            <Foto resepi={r} className="baris-foto" />
            <span className="baris-isi">
              <span className="baris-nama">{r.nama}</span>
              <span className="baris-meta">
                {paparMasa(r.masa)} · {r.tahap}
                {r.pedas === 0 ? ' · Tak pedas' : ''}
              </span>
            </span>
            <span className="baris-tambah" aria-hidden="true">
              <Ikon n="tambah" size={20} />
            </span>
          </button>
        ))}
      </div>
    </Lembaran>
  );
}

/** Dari halaman resepi: pilih hari (7 hari akan datang) dan waktu, kemudian tambah ke menu. */
export function TambahKeMenu({ resepi, tutup }: { resepi: Resepi; tutup: () => void }) {
  const [menu, setMenu] = useMenu();
  const hari = Array.from({ length: 7 }, (_, i) => tambahHari(new Date(), i));
  const [tarikh, setTarikh] = useState(kunci(hari[0]));
  const bekal = sesuaiUntuk(resepi, 'bekal');
  const lalaiUntuk = (k: string): Waktu => {
    const ada = waktuHari(k, undefined, { bekal }).map((w) => w.id);
    const susun: Waktu[] = ['berbuka', 'malam', 'tengahari', 'sahur', 'sarapan', 'petang', 'moreh'];
    return susun.find((w) => ada.includes(w) && sesuaiUntuk(resepi, w)) ?? ada[ada.length > 1 ? 1 : 0];
  };
  const [waktuDipilih, setWaktu] = useState<Waktu>(() => lalaiUntuk(kunci(hari[0])));
  const pilihanWaktu = waktuHari(tarikh, undefined, { bekal });
  // Bila tukar ke hari Ramadan (atau sebaliknya), waktu yang tiada lagi ditukar kepada lalai hari itu
  const waktu = pilihanWaktu.some((w) => w.id === waktuDipilih) ? waktuDipilih : lalaiUntuk(tarikh);
  const [siap, setSiap] = useState(false);
  const sedia = menu[tarikh]?.[waktu] ?? [];

  return (
    <Lembaran tajuk={`Tambah ${resepi.nama} ke menu`} tutup={tutup}>
      {siap ? (
        <div className="kosong">
          <Ikon n="tick" size={40} />
          <p>
            Ditambah ke {namaWaktu(waktu).toLowerCase()}, {namaHari(dariKunci(tarikh))} {tarikhPendek(dariKunci(tarikh))}.
          </p>
          <div className="aksi-baris">
            <Link to="/menu" className="btn btn-pandan">
              Lihat menu minggu
            </Link>
            <button className="btn btn-garis" onClick={tutup}>
              Tutup
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="medan">
            Hari
            <div className="grid-hari">
              {hari.map((d, i) => (
                <button key={kunci(d)} className={`pil-hari ${tarikh === kunci(d) ? 'aktif' : ''}`} onClick={() => setTarikh(kunci(d))} aria-pressed={tarikh === kunci(d)}>
                  <small>{i === 0 ? 'Hari ini' : i === 1 ? 'Esok' : namaHari(d)}</small>
                  <strong>{d.getDate()}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="medan">
            Waktu
            <div className="cip-baris balut">
              {pilihanWaktu.map((w) => (
                <button key={w.id} className={`cip ${waktu === w.id ? 'cip-aktif' : ''}`} onClick={() => setWaktu(w.id)} aria-pressed={waktu === w.id}>
                  {w.nama}
                </button>
              ))}
            </div>
          </div>
          {sedia.length > 0 && (
            <p className="sub-halaman">Sudah ada: {sedia.map((id) => resepiById(id)?.nama).filter(Boolean).join(', ')}</p>
          )}
          <button
            className="btn btn-kunyit btn-besar penuh"
            onClick={() => {
              setMenu((m) => ({ ...m, [tarikh]: { ...(m[tarikh] ?? {}), [waktu]: [...(m[tarikh]?.[waktu] ?? []), resepi.id] } }));
              setSiap(true);
            }}
          >
            <Ikon n="kalendar" size={20} /> Tambah ke menu
          </button>
        </>
      )}
    </Lembaran>
  );
}
