import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { resepiById } from '../data';
import type { Resepi } from '../data/types';
import { buangFoto, kongsiFoto, tambahFoto, tukarKapsyen, useFotoResepi, useFotoSemua, usePilihanUtama, type FotoPapar } from '../lib/fotoSaya';
import { tarikhPenuh } from '../lib/menu';
import { useSudahCuba } from '../lib/storage';
import { Ikon } from './Ikon';

/**
 * Butang pilih/ambil gambar. Di telefon, ia buka pilihan kamera atau galeri.
 * Foto pertama sesuatu resepi terus jadi gambar utama, dan resepi ditanda "sudah cuba".
 */
export function ButangTambahFoto({
  resepi,
  kelas,
  children,
  lepas
}: {
  resepi: string;
  kelas: string;
  children: ReactNode;
  lepas?: (baru: FotoPapar[]) => void;
}) {
  const [sibuk, setSibuk] = useState(false);
  const [pilihan, setPilihan] = usePilihanUtama();
  const [cuba, setCuba] = useSudahCuba();
  const semua = useFotoSemua();

  const pilih = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fail = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!fail.length) return;
    setSibuk(true);
    try {
      const baru = await tambahFoto(resepi, fail);
      if (baru.length) {
        const kini = pilihan[resepi];
        const masihAda = kini === 'asal' || semua.some((f) => f.id === kini);
        if (!kini || !masihAda) setPilihan((p) => ({ ...p, [resepi]: baru[0].id }));
        if (!cuba.includes(resepi)) setCuba((c) => [...c, resepi]);
      }
      lepas?.(baru);
    } catch {
      window.alert('Maaf, gambar ini tidak dapat disimpan. Cuba gambar lain.');
    } finally {
      setSibuk(false);
    }
  };

  return (
    <label className={`${kelas} ${sibuk ? 'sibuk' : ''}`} aria-busy={sibuk}>
      <input type="file" accept="image/*" multiple onChange={pilih} disabled={sibuk} className="input-tersorok" />
      {sibuk ? 'Menyimpan…' : children}
    </label>
  );
}

/** Grid kecil foto. Tekan untuk buka paparan penuh. */
function GridFoto({ fotos, buka, tambah }: { fotos: FotoPapar[]; buka: (i: number) => void; tambah?: ReactNode }) {
  const [pilihan] = usePilihanUtama();
  return (
    <div className="grid-foto">
      {fotos.map((f, i) => (
        <button key={f.id} className="petak-foto" onClick={() => buka(i)} aria-label={`Buka foto ${i + 1}`}>
          <img src={f.urlKecil} alt="" loading="lazy" decoding="async" />
          {pilihan[f.resepi] === f.id && <span className="lencana-utama">Utama</span>}
        </button>
      ))}
      {tambah}
    </div>
  );
}

/** Seksyen "Foto masakan kita" di halaman resepi. */
export function SeksyenFotoKita({ r }: { r: Resepi }) {
  const fotos = useFotoResepi(r.id);
  const [buka, setBuka] = useState<number | null>(null);
  return (
    <div className="kotak-foto-kita">
      <div className="seksyen-kepala">
        <h3>
          <Ikon n="kamera" size={20} /> Foto masakan kita
        </h3>
        {fotos.length > 0 && <span className="kiraan-foto">{fotos.length} foto</span>}
      </div>
      {fotos.length ? (
        <GridFoto
          fotos={fotos}
          buka={setBuka}
          tambah={
            <ButangTambahFoto resepi={r.id} kelas="petak-foto petak-tambah">
              <Ikon n="tambah" />
              <span>Tambah</span>
            </ButangTambahFoto>
          }
        />
      ) : (
        <>
          <p>Dah masak? Ambil gambar hasil air tangan sendiri. Foto pertama terus jadi gambar utama resepi ini.</p>
          <ButangTambahFoto resepi={r.id} kelas="btn btn-pandan">
            <Ikon n="kamera" size={18} /> Tambah foto
          </ButangTambahFoto>
        </>
      )}
      {buka !== null && fotos.length > 0 && <PaparFoto fotos={fotos} mula={buka} tutup={() => setBuka(null)} />}
    </div>
  );
}

/** Semua foto kita, untuk halaman Simpanan. */
export function GaleriKita() {
  const fotos = useFotoSemua();
  const [buka, setBuka] = useState<number | null>(null);
  if (!fotos.length) return null;
  return (
    <section className="seksyen">
      <div className="seksyen-kepala">
        <h2>Foto masakan kita ({fotos.length})</h2>
      </div>
      <GridFoto fotos={fotos} buka={setBuka} />
      {buka !== null && <PaparFoto fotos={fotos} mula={buka} tutup={() => setBuka(null)} tunjukResepi />}
    </section>
  );
}

/** Paparan penuh satu foto: leret kiri/kanan, kapsyen, jadikan gambar utama, kongsi, buang. */
export function PaparFoto({ fotos, mula, tutup, tunjukResepi = false }: { fotos: FotoPapar[]; mula: number; tutup: () => void; tunjukResepi?: boolean }) {
  const [i, setI] = useState(mula);
  const [pilihan, setPilihan] = usePilihanUtama();
  const [mesej, setMesej] = useState('');
  const sentuh = useRef<number | null>(null);
  const n = fotos.length;
  const idx = Math.min(i, n - 1);
  const f = fotos[idx];
  const r = f ? resepiById(f.resepi) : undefined;
  const [kapsyen, setKapsyen] = useState(f?.kapsyen ?? '');

  useEffect(() => setKapsyen(f?.kapsyen ?? ''), [f?.id, f?.kapsyen]);
  useEffect(() => setMesej(''), [f?.id]);
  useEffect(() => {
    if (!n) tutup();
  }, [n, tutup]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'Escape') tutup();
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, Math.min(x, n - 1) - 1));
      if (e.key === 'ArrowRight') setI((x) => Math.min(n - 1, x + 1));
    };
    window.addEventListener('keydown', k);
    const asal = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = asal;
    };
  }, [n, tutup]);

  if (!f) return null;
  const utama = pilihan[f.resepi] === f.id;
  const nama = r?.nama ?? 'Masakan kita';

  const simpanKapsyen = () => {
    if (kapsyen.trim() !== f.kapsyen) void tukarKapsyen(f.id, kapsyen.trim());
  };
  const togolUtama = () => {
    setPilihan((p) => ({ ...p, [f.resepi]: utama ? 'asal' : f.id }));
    setMesej(utama ? 'Gambar asal resepi digunakan semula.' : 'Foto ini kini gambar utama resepi.');
  };
  const kongsi = async () => {
    const hasil = await kongsiFoto(f, nama);
    if (hasil === 'muat-turun') setMesej('Foto dimuat turun ke peranti.');
  };
  const buang = async () => {
    if (!window.confirm('Buang foto ini? Ia tidak boleh dikembalikan.')) return;
    if (utama) setPilihan((p) => ({ ...p, [f.resepi]: fotos.find((x) => x.resepi === f.resepi && x.id !== f.id)?.id ?? '' }));
    await buangFoto(f.id);
  };

  return (
    <div className="papar-foto" role="dialog" aria-modal="true" aria-label={`Foto ${nama}`}>
      <div className="pf-atas">
        <button className="btn-bulat gelap" onClick={tutup} aria-label="Tutup">
          <Ikon n="tutup" />
        </button>
        {n > 1 && (
          <span className="pf-kiraan">
            {idx + 1} / {n}
          </span>
        )}
      </div>
      <div
        className="pf-gambar"
        onPointerDown={(e) => (sentuh.current = e.clientX)}
        onPointerUp={(e) => {
          if (sentuh.current == null) return;
          const dx = e.clientX - sentuh.current;
          sentuh.current = null;
          if (dx > 50) setI(Math.max(0, idx - 1));
          if (dx < -50) setI(Math.min(n - 1, idx + 1));
        }}
      >
        <img src={f.url} alt={f.kapsyen || nama} draggable={false} />
        {idx > 0 && (
          <button className="pf-anak-panah kiri btn-bulat gelap" onClick={() => setI(idx - 1)} aria-label="Foto sebelum">
            <Ikon n="kiri" />
          </button>
        )}
        {idx < n - 1 && (
          <button className="pf-anak-panah kanan btn-bulat gelap" onClick={() => setI(idx + 1)} aria-label="Foto seterusnya">
            <Ikon n="kanan" />
          </button>
        )}
      </div>
      <div className="pf-bawah">
        <div className="pf-info">
          {tunjukResepi && r ? (
            <Link to={`/resepi/${r.id}`} className="pf-resepi" onClick={tutup}>
              {r.nama} <Ikon n="kanan" size={16} />
            </Link>
          ) : (
            <span className="pf-resepi">{nama}</span>
          )}
          <span className="pf-tarikh">{tarikhPenuh(new Date(f.tarikh))}</span>
        </div>
        <input
          className="pf-kapsyen"
          value={kapsyen}
          onChange={(e) => setKapsyen(e.target.value)}
          onBlur={simpanKapsyen}
          onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
          placeholder="Tulis kapsyen… (cth. masak untuk hari jadi Along)"
          aria-label="Kapsyen foto"
          maxLength={120}
        />
        <div className="pf-aksi">
          <button className={`btn btn-garis-terang kecil ${utama ? 'aktif' : ''}`} onClick={togolUtama} aria-pressed={utama}>
            <Ikon n="tick" size={16} /> {utama ? 'Gambar utama' : 'Jadikan gambar utama'}
          </button>
          <button className="btn btn-garis-terang kecil" onClick={kongsi}>
            <Ikon n="kongsi" size={16} /> Kongsi / Simpan
          </button>
          <button className="btn btn-garis-terang kecil bahaya" onClick={buang}>
            <Ikon n="sampah" size={16} /> Buang
          </button>
        </div>
        {mesej && (
          <p className="pf-mesej" role="status">
            {mesej}
          </p>
        )}
      </div>
    </div>
  );
}
