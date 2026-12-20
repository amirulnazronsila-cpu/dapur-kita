// Data Kita (Fasa 17): segerak telefon, sandaran penuh, titik pulih automatik & storan.
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { bacaFail, kongsiFail, mesejHasil, type Pakej } from '../lib/kongsi';
import { useFotoSemua } from '../lib/fotoSaya';
import {
  ambilStor,
  buangTitik,
  buatTitik,
  mintaKekal,
  pakejSandaran,
  pulihTitik,
  ringkas,
  senaraiTitik,
  statusStoran,
  tandaSudahSandar,
  teksRingkas,
  useSandaranTerakhir,
  type TitikPulih
} from '../lib/sandaran';
import { senaraiPasangan } from '../lib/segerak';
import { simpanPakejSementara } from './Terima';

const tarikhMasa = (iso: string) =>
  new Date(iso).toLocaleString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const saizTeks = (n: number) => (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1000))} KB`);

export default function DataKita() {
  const nav = useNavigate();
  const foto = useFotoSemua();
  const terakhir = useSandaranTerakhir();
  const [denganFoto, setDenganFoto] = useState(true);
  const [mesej, setMesej] = useState('');
  const [sibuk, setSibuk] = useState(false);
  const [sedia, setSedia] = useState<Pakej | null>(null);
  const [titik, setTitik] = useState<TitikPulih[] | null>(null);
  const [storan, setStoran] = useState<{ kekal: boolean; guna: number; kuota: number } | null>(null);
  const failRef = useRef<HTMLInputElement>(null);
  const isi = ringkas(ambilStor());
  const pasangan = senaraiPasangan()[0];

  const muatTitik = () => void senaraiTitik().then(setTitik);
  useEffect(() => {
    muatTitik();
    void statusStoran().then(setStoran);
  }, []);

  const papar = (t: string) => {
    setMesej(t);
    window.setTimeout(() => setMesej(''), 5000);
  };

  // Dua langkah: sediakan fail dahulu, kemudian hantar (menu kongsi perlu dibuka terus dari tekanan butang).
  const sediakan = async () => {
    setSibuk(true);
    try {
      setSedia(await pakejSandaran(denganFoto));
    } catch {
      papar('Tak berjaya sediakan fail. Cuba tanpa foto.');
    } finally {
      setSibuk(false);
    }
  };
  const hantar = async () => {
    if (!sedia) return;
    const h = await kongsiFail(sedia, 'sandaran');
    if (h !== 'batal') tandaSudahSandar();
    papar(mesejHasil[h] || '');
  };
  const saiz = sedia ? JSON.stringify(sedia).length : 0;

  const pilihFail = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const p = await bacaFail(f);
    if (!p) return papar('Fail ini bukan dari Dapur Kita, atau sudah rosak.');
    simpanPakejSementara(p);
    nav('/terima');
  };

  const pulih = async (t: TitikPulih) => {
    if (!window.confirm(`Pulihkan data seperti pada ${tarikhMasa(t.tarikh)}?\n\n${t.ringkasan}\n\nData sekarang disimpan dahulu sebagai titik pulih baru, jadi boleh undur semula.`)) return;
    setSibuk(true);
    try {
      await pulihTitik(t.id);
      papar('Data dipulihkan.');
      muatTitik();
    } catch (e) {
      papar((e as Error).message);
    } finally {
      setSibuk(false);
    }
  };

  const hariSandar = terakhir ? Math.floor((Date.now() - Date.parse(terakhir)) / 86400000) : null;

  return (
    <main className="halaman">
      <Batik tinggi={140} />
      <Link to="/simpanan" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Simpanan
      </Link>
      <h1 className="tajuk-halaman">Data Kita</h1>
      <p className="sub-halaman">Segerak dengan telefon pasangan, simpan sandaran, dan pulihkan jika tersilap.</p>

      <section className="kotak-data ringkas-data">
        <h2>Dalam telefon ini</h2>
        <p>{teksRingkas(isi)}{foto.length ? ` · ${foto.length} foto` : ''}</p>
      </section>

      <Link to="/segerak" className="kad-pilihan besar">
        <span className="pilihan-ikon pandan">
          <Ikon n="segerak" />
        </span>
        <span>
          <strong>Segerak telefon</strong>
          <small>{pasangan ? `Dengan ${pasangan.nama} · ${tarikhMasa(pasangan.terakhir)}` : 'Imbas kod QR antara dua telefon — tiada akaun diperlukan'}</small>
        </span>
        <Ikon n="kanan" size={18} />
      </Link>

      <section className="kotak-data">
        <h2>
          <Ikon n="sandar" /> Sandaran penuh
        </h2>
        <p className={`status-sandar ${hariSandar == null || hariSandar >= 14 ? 'awas' : ''}`}>
          {terakhir ? `Sandaran terakhir: ${tarikhMasa(terakhir)}${hariSandar ? ` (${hariSandar} hari lalu)` : ''}` : 'Belum pernah disandar.'}
        </p>
        <p className="nota-kecil">Satu fail mengandungi SEMUA data: resepi kita, menu, senarai, peti beku, stor dapur, catatan bayi, nota, harga & tetapan{denganFoto ? ', dan foto' : ''}. Simpan di Google Drive, iCloud atau hantar ke WhatsApp sendiri.</p>
        <label className="suis gelap">
          <input
            type="checkbox"
            checked={denganFoto}
            onChange={(e) => {
              setDenganFoto(e.target.checked);
              setSedia(null);
            }}
          />
          <span>Sertakan foto {foto.length > 0 && <small>({foto.length} foto, fail lebih besar)</small>}</span>
        </label>
        {sedia ? (
          <button className="btn btn-kunyit btn-besar penuh" onClick={hantar}>
            <Ikon n="kongsi" size={18} /> Simpan fail sandaran ({saizTeks(saiz)})
          </button>
        ) : (
          <button className="btn btn-pandan btn-besar penuh" onClick={sediakan} disabled={sibuk}>
            <Ikon n="fail" size={18} /> {sibuk ? 'Menyediakan…' : 'Sediakan fail sandaran'}
          </button>
        )}
        <button className="btn btn-garis penuh" onClick={() => failRef.current?.click()}>
          <Ikon n="terima" size={18} /> Pulihkan / terima dari fail
        </button>
        <input ref={failRef} type="file" accept=".json,application/json" className="input-tersorok" onChange={pilihFail} aria-label="Pilih fail Dapur Kita" />
        <p className="nota-kecil">Pindah ke telefon baru: simpan fail sandaran di telefon lama, kemudian buka Dapur Kita di telefon baru → Data Kita → Pulihkan dari fail.</p>
      </section>

      <section className="kotak-data">
        <div className="seksyen-kepala">
          <h2>Titik pulih automatik</h2>
          <button
            className="pautan-butang"
            disabled={sibuk}
            onClick={async () => {
              const t = await buatTitik('Disimpan sendiri');
              papar(t ? 'Titik pulih disimpan.' : 'Tiada data untuk disimpan.');
              muatTitik();
            }}
          >
            + Simpan sekarang
          </button>
        </div>
        <p className="nota-kecil">Disimpan dalam telefon ini setiap hari, dan sebelum segerak, pulih atau terima fail. 12 terkini disimpan (tanpa foto).</p>
        {titik === null ? (
          <p className="nota-kecil">Memuat…</p>
        ) : titik.length ? (
          <ul className="senarai-titik">
            {titik.map((t) => (
              <li key={t.id}>
                <div>
                  <strong>{tarikhMasa(t.tarikh)}</strong>
                  <small>
                    {t.sebab} · {t.ringkasan}
                  </small>
                </div>
                <button className="btn btn-garis kecil" onClick={() => void pulih(t)} disabled={sibuk}>
                  Pulihkan
                </button>
                <button
                  className="btn-bulat kecil-bulat"
                  aria-label={`Buang titik pulih ${tarikhMasa(t.tarikh)}`}
                  onClick={async () => {
                    await buangTitik(t.id);
                    muatTitik();
                  }}
                >
                  <Ikon n="sampah" size={16} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="nota-kecil">Belum ada titik pulih.</p>
        )}
      </section>

      {storan && (
        <section className="kotak-data">
          <h2>Storan telefon</h2>
          <p className="nota-kecil">
            Digunakan: {saizTeks(storan.guna)}
            {storan.kuota ? ` daripada ${saizTeks(storan.kuota)}` : ''}.{' '}
            {storan.kekal ? 'Storan kekal aktif — pelayar tidak akan padam data Dapur Kita bila telefon penuh.' : 'Pelayar mungkin padam data jika telefon kehabisan ruang atau lama tidak dibuka.'}
          </p>
          {!storan.kekal && (
            <button
              className="btn btn-garis penuh"
              onClick={async () => {
                const ok = await mintaKekal();
                setStoran(await statusStoran());
                papar(ok ? 'Storan kekal diaktifkan.' : 'Pelayar belum benarkan. Pasang Dapur Kita di skrin utama (Tambah ke Skrin Utama) dan cuba lagi.');
              }}
            >
              <Ikon n="kunci" size={18} /> Minta storan kekal
            </button>
          )}
        </section>
      )}

      <Link to="/harga" className="kad-pilihan">
        <span className="pilihan-ikon kunyit">
          <Ikon n="duit" />
        </span>
        <span>
          <strong>Harga barang</strong>
          <small>Ubah anggaran harga ikut kedai kita</small>
        </span>
        <Ikon n="kanan" size={18} />
      </Link>

      {mesej && (
        <p className="toast" role="status">
          {mesej}
        </p>
      )}
    </main>
  );
}
