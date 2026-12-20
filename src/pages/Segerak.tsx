// Fasa 17: Segerak telefon — tukar kod QR, tiada pelayan, tiada log masuk.
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { PaparQR, PengimbasQR } from '../components/KodQR';
import { bukaKod, kodPakej, kongsiFail, mesejHasil, type Pakej } from '../lib/kongsi';
import { buatTitik } from '../lib/sandaran';
import {
  bilRekod,
  lupakanPasangan,
  pakejSegerak,
  peranti,
  senaraiPasangan,
  terimaSegerak,
  tukarNamaPeranti,
  type DataSegerak,
  type HasilSegerak,
  type Pasangan
} from '../lib/segerak';
import { simpanPakejSementara } from './Terima';

type Tahap = 'utama' | 'tunjuk' | 'imbas' | 'hasil';

const masaLalu = (iso: string) => {
  const min = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (min < 1) return 'baru sahaja';
  if (min < 60) return `${min} minit lalu`;
  const j = Math.round(min / 60);
  if (j < 24) return `${j} jam lalu`;
  const h = Math.round(j / 24);
  return h === 1 ? 'semalam' : `${h} hari lalu`;
};

export default function Segerak() {
  const nav = useNavigate();
  const [saya, setSaya] = useState(peranti);
  const [nama, setNama] = useState(saya.nama === 'Telefon ini' ? '' : saya.nama);
  const [pasangan, setPasangan] = useState<Pasangan[]>(senaraiPasangan);
  const [untuk, setUntuk] = useState<string | undefined>(pasangan[0]?.id);
  const [tahap, setTahap] = useState<Tahap>('utama');
  const [kod, setKod] = useState('');
  const [bil, setBil] = useState(0);
  const [penuh, setPenuh] = useState(false);
  const [hasil, setHasil] = useState<HasilSegerak | null>(null);
  const [dahTunjuk, setDahTunjuk] = useState(false);
  const [ralat, setRalat] = useState('');
  const [mesej, setMesej] = useState('');

  useEffect(() => {
    if (tahap === 'utama') setPasangan(senaraiPasangan());
  }, [tahap]);

  const simpanNama = () => setSaya(tukarNamaPeranti(nama));

  const tunjuk = async (sasaran = untuk) => {
    setRalat('');
    const p = pakejSegerak(sasaran);
    setBil(bilRekod(p));
    setPenuh(p.penuh);
    setKod(await kodPakej(p));
    setTahap('tunjuk');
    setDahTunjuk(true);
  };

  const imbas = () => {
    setRalat('');
    setTahap('imbas');
  };

  const diimbas = async (k: string) => {
    const p = await bukaKod(k);
    if (!p) {
      setRalat('Kod tidak lengkap. Cuba imbas sekali lagi.');
      setTahap('utama');
      return;
    }
    if (p.jenis !== 'segerak') {
      simpanPakejSementara(p);
      nav('/terima');
      return;
    }
    await terimaPakej(p);
  };

  const terimaPakej = async (p: Extract<Pakej, { jenis: 'segerak' }>) => {
    try {
      await buatTitik(`Sebelum segerak dengan ${p.dari.nama}`, true);
      const h = terimaSegerak(p as unknown as DataSegerak);
      setHasil(h);
      setUntuk(h.dari.id);
      setTahap('hasil');
    } catch (e) {
      setRalat((e as Error).message || 'Tak berjaya segerak.');
      setTahap('utama');
    }
  };

  const hantarFail = async () => {
    const p = pakejSegerak(untuk);
    setMesej(mesejHasil[await kongsiFail(p, 'segerak')] || '');
  };

  const sasaranNama = pasangan.find((x) => x.id === untuk)?.nama;

  return (
    <main className="halaman">
      <Batik tinggi={150} />
      <Link to="/data-kita" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Data Kita
      </Link>
      <h1 className="tajuk-halaman">Segerak Telefon</h1>
      <p className="sub-halaman">Samakan resepi, menu, senarai barang & catatan antara dua telefon. Tiada akaun, tiada internet diperlukan — cuma imbas kod.</p>

      {ralat && (
        <p className="toast awas" role="alert">
          {ralat}
        </p>
      )}

      {tahap === 'utama' && (
        <>
          <ol className="langkah-segerak" aria-label="Cara segerak">
            <li>
              <span>1</span>
              <div>
                <strong>Telefon A: Tunjuk kod</strong>
                <small>Kod QR bergerak muncul.</small>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>Telefon B: Imbas kod</strong>
                <small>B terima perubahan A, kemudian tunjuk kod balasan.</small>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>Telefon A: Imbas balasan</strong>
                <small>Siap — kedua-dua telefon sama.</small>
              </div>
            </li>
          </ol>

          <div className="dua-butang">
            <button className="btn btn-pandan btn-besar" onClick={() => void tunjuk()}>
              <Ikon n="qr" /> Tunjuk kod
            </button>
            <button className="btn btn-kunyit btn-besar" onClick={imbas}>
              <Ikon n="imbas" /> Imbas kod
            </button>
          </div>

          <section className="kotak-data">
            <h2>Telefon ini</h2>
            <label className="medan">
              <span>Nama telefon (dilihat oleh pasangan)</span>
              <input value={nama} onChange={(e) => setNama(e.target.value)} onBlur={simpanNama} placeholder="cth. Telefon Abang / Telefon Sayang" maxLength={30} />
            </label>
            {pasangan.length > 0 ? (
              <>
                <h3 className="tajuk-kecil">Pasangan segerak</h3>
                <ul className="senarai-pasangan">
                  {pasangan.map((p) => (
                    <li key={p.id} className={p.id === untuk ? 'pilih' : ''}>
                      <label>
                        <input type="radio" name="pasangan" checked={p.id === untuk} onChange={() => setUntuk(p.id)} />
                        <Ikon n="telefon" size={20} />
                        <span>
                          <strong>{p.nama}</strong>
                          <small>Segerak terakhir {masaLalu(p.terakhir)}</small>
                        </span>
                      </label>
                      <button
                        className="pautan-butang"
                        onClick={() => {
                          if (!window.confirm(`Lupakan ${p.nama}? Segerak seterusnya akan hantar semua data semula.`)) return;
                          lupakanPasangan(p.id);
                          setPasangan(senaraiPasangan());
                          if (untuk === p.id) setUntuk(undefined);
                        }}
                      >
                        Lupakan
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="nota-kecil">Kod hanya mengandungi perubahan sejak segerak terakhir dengan {sasaranNama ?? 'pasangan'}.</p>
              </>
            ) : (
              <p className="nota-kecil">Belum pernah segerak. Kali pertama, semua data dihantar (kecuali foto).</p>
            )}
          </section>

          <section className="kotak-data">
            <h2>Berjauhan?</h2>
            <p className="nota-kecil">Hantar perubahan sebagai fail melalui WhatsApp. Pasangan buka fail itu dalam Dapur Kita (Data Kita → Pilih fail).</p>
            <button className="btn btn-garis penuh" onClick={() => void hantarFail()}>
              <Ikon n="kongsi" size={18} /> Hantar perubahan sebagai fail
            </button>
            {mesej && <p className="nota-kecil">{mesej}</p>}
          </section>

          <ul className="senarai-nota">
            <li>Yang disegerak: resepi kita, simpanan, sudah cuba, menu, senarai barang (termasuk tanda sudah beli), peti beku, stor dapur, makanan pertama bayi, nota, harga barang & persiapan raya.</li>
            <li>Jika kedua-dua telefon ubah perkara yang sama, perubahan paling baru menang. Barang yang dipadam di satu telefon dipadam juga di telefon lain.</li>
            <li>Foto masakan tidak masuk kod QR (terlalu besar) — hantar melalui Sandaran fail.</li>
            <li>Titik pulih disimpan automatik sebelum setiap segerak, jadi boleh undur jika tersilap.</li>
          </ul>
        </>
      )}

      {tahap === 'tunjuk' && (
        <section className="kotak-qr">
          <p className="qr-arahan">
            <strong>{hasil ? 'Kod balasan' : 'Pada telefon pasangan:'}</strong>{' '}
            {hasil ? `Biar ${hasil.dari.nama} imbas kod ini untuk lengkapkan segerak.` : 'buka Dapur Kita → Data Kita → Segerak Telefon → Imbas kod.'}
          </p>
          <PaparQR kod={kod} label="Kod segerak Dapur Kita" />
          <p className="nota-kecil tengah">
            {bil === 0 ? 'Tiada perubahan baru untuk dihantar — tetapi pasangan masih boleh imbas untuk sahkan.' : `${bil} rekod ${penuh ? '(semua data)' : 'berubah'} · daripada ${saya.nama}`}
          </p>
          {kod.length > 20000 && <p className="nota-kecil tengah">Data banyak — jika lambat, guna “Hantar perubahan sebagai fail”.</p>}
          <div className="dua-butang">
            {!hasil && (
              <button className="btn btn-kunyit" onClick={imbas}>
                <Ikon n="imbas" size={18} /> Imbas balasan
              </button>
            )}
            <button
              className="btn btn-garis"
              onClick={() => {
                setHasil(null);
                setTahap('utama');
              }}
            >
              Selesai
            </button>
          </div>
        </section>
      )}

      {tahap === 'imbas' && <PengimbasQR siap={(k) => void diimbas(k)} batal={() => setTahap('utama')} />}

      {tahap === 'hasil' && hasil && (
        <>
          <div className="kotak-berjaya" role="status">
            <Ikon n="tick" size={28} />
            <div>
              <strong>Diterima dari {hasil.dari.nama}</strong>
              {hasil.jumlah ? (
                <ul>
                  {Object.entries(hasil.ubah).map(([k, n]) => (
                    <li key={k}>
                      {n} perubahan · {k}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Telefon ini sudah sama — tiada perubahan baru.</p>
              )}
              {hasil.kekal > 0 && <p className="nota-kecil">{hasil.kekal} perkara di telefon ini lebih baru, jadi dikekalkan.</p>}
            </div>
          </div>
          {dahTunjuk ? (
            <>
              <p className="sub-halaman">Siap! Kedua-dua telefon kini sama.</p>
              <button
                className="btn btn-pandan penuh"
                onClick={() => {
                  setHasil(null);
                  setDahTunjuk(false);
                  setTahap('utama');
                }}
              >
                Selesai
              </button>
            </>
          ) : (
            <>
              <p className="sub-halaman">Langkah terakhir: tunjuk kod balasan supaya {hasil.dari.nama} dapat perubahan dari telefon ini.</p>
              <button className="btn btn-pandan btn-besar penuh" onClick={() => void tunjuk(hasil.dari.id)}>
                <Ikon n="qr" /> Tunjuk kod balasan
              </button>
            </>
          )}
        </>
      )}
    </main>
  );
}
