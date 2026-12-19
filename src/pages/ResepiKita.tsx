import { useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { KadResepi } from '../components/KadResepi';
import { bacaFail } from '../lib/kongsi';
import { ASAL, useResepiSendiri } from '../lib/resepiSendiri';
import { simpanPakejSementara } from './Terima';

export default function ResepiKita() {
  const [semua] = useResepiSendiri();
  const [params, setParams] = useSearchParams();
  const nav = useNavigate();
  const failRef = useRef<HTMLInputElement>(null);
  const [mesej, setMesej] = useState('');
  const tapis = params.get('tapis') ?? '';

  const draf = semua.filter((r) => r.draf);
  const senarai = tapis === 'pautan' ? draf : tapis ? semua.filter((r) => r.asal === tapis && !r.draf) : semua;
  const asalAda = ASAL.filter((a) => semua.some((r) => r.asal === a.id && !r.draf));

  const terimaFail = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    const p = await bacaFail(f);
    if (!p) {
      setMesej('Fail ini bukan dari Dapur Kita, atau sudah rosak.');
      return;
    }
    simpanPakejSementara(p);
    nav('/terima');
  };

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <h1 className="tajuk-halaman">Resepi Kita</h1>
      <p className="sub-halaman">Resepi mak, video TikTok yang nak cuba, dan ciptaan kita sendiri — semua dalam satu tempat.</p>

      <div className="aksi-kita">
        <Link to="/resepi-kita/baru" className="aksi-besar pandan">
          <Ikon n="pensel" size={26} />
          <strong>Tulis resepi</strong>
          <small>Resepi mak, kawan atau sendiri</small>
        </Link>
        <Link to="/resepi-kita/baru?jenis=pautan" className="aksi-besar kunyit">
          <Ikon n="video" size={26} />
          <strong>Simpan pautan TikTok</strong>
          <small>Tampal pautan, tulis bahan kemudian</small>
        </Link>
      </div>
      <button className="btn btn-garis penuh" onClick={() => failRef.current?.click()}>
        <Ikon n="terima" size={18} /> Terima fail dari pasangan
      </button>
      <input ref={failRef} type="file" accept=".json,application/json" className="input-tersorok" onChange={terimaFail} aria-label="Pilih fail Dapur Kita" />
      {mesej && (
        <p className="toast amaran" role="alert">
          {mesej}
        </p>
      )}

      {semua.length > 0 && (asalAda.length > 1 || draf.length > 0) && (
        <div className="cip-baris" role="group" aria-label="Tapis">
          <button className={`cip ${!tapis ? 'cip-aktif' : ''}`} aria-pressed={!tapis} onClick={() => setParams({}, { replace: true })}>
            Semua <span className="cip-n">{semua.length}</span>
          </button>
          {asalAda.map((a) => (
            <button
              key={a.id}
              className={`cip ${tapis === a.id ? 'cip-aktif' : ''}`}
              aria-pressed={tapis === a.id}
              onClick={() => setParams({ tapis: a.id }, { replace: true })}
            >
              {a.nama} <span className="cip-n">{semua.filter((r) => r.asal === a.id && !r.draf).length}</span>
            </button>
          ))}
          {draf.length > 0 && (
            <button
              className={`cip ${tapis === 'pautan' ? 'cip-aktif' : ''}`}
              aria-pressed={tapis === 'pautan'}
              onClick={() => setParams({ tapis: 'pautan' }, { replace: true })}
            >
              Belum ditulis <span className="cip-n">{draf.length}</span>
            </button>
          )}
        </div>
      )}

      {senarai.length ? (
        <div className="grid-kad">
          {senarai.map((r) => (
            <KadResepi key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <div className="kosong">
          <Ikon n="periuk" size={40} />
          <p>
            Belum ada resepi sendiri. Mulakan dengan resepi yang paling kita rindu — mungkin masakan mak — atau simpan video TikTok yang nak cuba minggu ini.
          </p>
        </div>
      )}

      <section className="kotak-panduan-kongsi">
        <h2>Kongsi dengan pasangan</h2>
        <ol>
          <li>Buka resepi, tekan <strong>Kongsi</strong>.</li>
          <li>Pilih <strong>Hantar pautan Dapur Kita</strong> dan hantar melalui WhatsApp.</li>
          <li>Pasangan tekan pautan — resepi terus masuk ke telefonnya.</li>
        </ol>
        <Link to="/data-kita" className="pautan-anak-panah">
          Pindah semua data ke telefon lain <Ikon n="kanan" size={16} />
        </Link>
      </section>
    </main>
  );
}
