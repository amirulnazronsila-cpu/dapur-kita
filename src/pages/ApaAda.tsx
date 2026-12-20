import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { semuaResepi } from '../data';
import type { Resepi } from '../data/types';
import { Batik } from '../components/Batik';
import { Ikon } from '../components/Ikon';
import { KadResepi } from '../components/KadResepi';
import {
  BAHAN_DAPUR,
  KUMPULAN_SEGAR,
  adaDiDapur,
  bahanTiada,
  kurang,
  padanResepi,
  tandaAsas,
  tetapStatus,
  useDapur,
  type BahanDapur,
  type Padanan
} from '../lib/dapur';
import { usePeti } from '../lib/peti';
import { skalaBahan } from '../lib/format';
import { useSenarai } from '../lib/storage';
import { useResepiSendiri } from '../lib/resepiSendiri';

/** Puri & bubur bayi bawah setahun tidak dicadangkan sebagai "makan malam". */
const sesuaiDicadang = (r: Resepi) => !r.draf && r.bahan.length > 0 && !(r.kategori === 'bayi-anak' && (r.umurMin ?? 12) < 12);

const ikutSkor = (a: Padanan, b: Padanan) => b.guna - a.guna || a.r.masa - b.r.masa;

function KadPadan({ p }: { p: Padanan }) {
  const [senarai, setSenarai] = useSenarai();
  const [dapur] = useDapur();
  const sudah = senarai.some((x) => x.resepi === p.r.nama && !x.siap);
  const perlu = [...p.tiada, ...p.lain];
  return (
    <div className="kad-padan">
      <KadResepi r={p.r} />
      {perlu.length > 0 && (
        <div className="perlu-lagi">
          <span>
            <strong>Perlu:</strong> {perlu.join(', ')}
          </span>
          <button
            type="button"
            className="pautan-butang"
            disabled={sudah}
            onClick={() =>
              setSenarai((s) => [
                ...s,
                ...bahanTiada(p.r, dapur).map((b) => ({ id: crypto.randomUUID(), teks: skalaBahan(b, 1), resepi: p.r.nama, siap: false }))
              ])
            }
          >
            {sudah ? 'Dalam senarai' : '+ Senarai barang'}
          </button>
        </div>
      )}
    </div>
  );
}

function Kumpulan({ tajuk, nota, list, had = 6 }: { tajuk: string; nota: string; list: Padanan[]; had?: number }) {
  const [semua, setSemua] = useState(false);
  if (!list.length) return null;
  const papar = semua ? list : list.slice(0, had);
  return (
    <section className="seksyen" aria-label={tajuk}>
      <div className="seksyen-kepala">
        <h2>
          {tajuk} <span className="cip-n">{list.length}</span>
        </h2>
      </div>
      <p className="sub-seksyen">{nota}</p>
      <div className="grid-kad">
        {papar.map((p) => (
          <KadPadan key={p.r.id} p={p} />
        ))}
      </div>
      {list.length > had && (
        <button type="button" className="btn btn-garis penuh" onClick={() => setSemua((x) => !x)}>
          {semua ? 'Tunjuk sikit' : `Tunjuk semua ${list.length}`}
        </button>
      )}
    </section>
  );
}

export function MulaAsas() {
  const [, setDapur] = useDapur();
  const contoh = BAHAN_DAPUR.filter((b) => b.asas)
    .slice(0, 8)
    .map((b) => b.nama.split(' (')[0].toLowerCase());
  return (
    <div className="kotak-mula">
      <p>
        <strong>Mula di sini.</strong> Tanda barang asas yang biasanya ada di dapur ({contoh.join(', ')}…) sekali tekan. Boleh ubah satu-satu di Stor Dapur.
      </p>
      <button type="button" className="btn btn-pandan" onClick={() => setDapur((d) => tandaAsas(d))}>
        <Ikon n="tick" size={18} /> Tanda barang asas sebagai ada
      </button>
    </div>
  );
}

export default function ApaAda() {
  useResepiSendiri();
  const [dapur, setDapur] = useDapur();
  const [peti] = usePeti();
  const [cari, setCari] = useState('');
  const [fokus, setFokus] = useState<string[]>([]);

  const segar = BAHAN_DAPUR.filter((b) => b.jenis === 'segar');
  const adaSegar = segar.filter((b) => adaDiDapur(dapur, b.id));
  const storAda = BAHAN_DAPUR.filter((b) => b.jenis === 'stor' && adaDiDapur(dapur, b.id));
  const belumMula = !BAHAN_DAPUR.some((b) => b.jenis === 'stor' && dapur[b.id]);
  const fokusSah = fokus.filter((id) => adaDiDapur(dapur, id));
  const bekasBeku = peti.reduce((n, x) => n + x.bekas, 0);

  const padanan = useMemo(() => {
    let l = semuaResepi().filter(sesuaiDicadang).map((r) => padanResepi(r, dapur));
    if (fokusSah.length) l = l.filter((p) => fokusSah.every((id) => p.ids.has(id)));
    else if (adaSegar.length) l = l.filter((p) => p.guna > 0);
    return l;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dapur, fokusSah.join(), adaSegar.length]);

  const boleh = padanan.filter((p) => kurang(p) === 0).sort(ikutSkor);
  const satu = padanan.filter((p) => kurang(p) === 1).sort(ikutSkor);
  const dua = padanan.filter((p) => kurang(p) === 2).sort(ikutSkor);

  const q = cari.trim().toLowerCase();
  const padanCari = (b: BahanDapur) => !q || b.nama.toLowerCase().includes(q);
  const togol = (id: string) => setDapur((d) => tetapStatus(d, id, adaDiDapur(d, id) ? null : 'ada'));

  return (
    <main className="halaman">
      <Batik tinggi={160} />
      <Link to="/kategori/cepat" className="pautan-balik">
        <Ikon n="kiri" size={18} /> Cepat & Mudah
      </Link>
      <h1 className="tajuk-halaman">Apa Ada Dalam Peti?</h1>
      <p className="sub-halaman">Tanda bahan yang ada di rumah. Dapur Kita cadangkan apa yang boleh dimasak sekarang — tak perlu keluar beli.</p>

      <div className="ringkasan-peti" role="status">
        <div>
          <Ikon n="salji" size={22} />
          <strong>{adaSegar.length}</strong>
          <span>bahan segar ditanda</span>
        </div>
        <Link to="/stor-dapur" className="ringkasan-pautan">
          <Ikon n="beg" size={22} />
          <strong>{storAda.length}</strong>
          <span>barang stor ada ›</span>
        </Link>
      </div>

      {belumMula && <MulaAsas />}

      {bekasBeku > 0 && (
        <Link to="/peti-beku" className="kad-peti">
          <span className="kad-panduan-ikon">
            <Ikon n="salji" size={24} />
          </span>
          <span>
            <strong>Atau tak perlu masak langsung</strong>
            <small>{bekasBeku} bekas lauk siap dalam Peti Beku Kita</small>
          </span>
          <Ikon n="kanan" size={20} />
        </Link>
      )}

      <section className="seksyen" aria-labelledby="t-tanda">
        <div className="seksyen-kepala">
          <h2 id="t-tanda">Apa ada hari ini?</h2>
          {adaSegar.length > 0 && (
            <button
              type="button"
              className="pautan-butang"
              onClick={() => {
                if (!confirm('Kosongkan semua tanda bahan segar?')) return;
                setDapur((d) => {
                  let n = d;
                  for (const b of segar) n = tetapStatus(n, b.id, null);
                  return n;
                });
                setFokus([]);
              }}
            >
              Kosongkan
            </button>
          )}
        </div>
        <div className="kotak-cari kecil">
          <Ikon n="cari" size={20} />
          <input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari bahan, cth. kentang" aria-label="Cari bahan" />
          {cari && (
            <button type="button" className="btn-bulat kecil-bulat" onClick={() => setCari('')} aria-label="Padam carian">
              <Ikon n="tutup" size={16} />
            </button>
          )}
        </div>
        {KUMPULAN_SEGAR.map((k) => {
          const list = segar.filter((b) => b.kumpulan === k && padanCari(b));
          if (!list.length) return null;
          return (
            <div key={k} className="kumpulan-tanda">
              <h3 className="sub-tajuk">{k}</h3>
              <div className="cip-baris balut" role="group" aria-label={k}>
                {list.map((b) => {
                  const on = adaDiDapur(dapur, b.id);
                  return (
                    <button key={b.id} type="button" className={`cip cip-tanda ${on ? 'cip-aktif' : ''}`} aria-pressed={on} onClick={() => togol(b.id)}>
                      {on && <Ikon n="tick" size={16} />}
                      {b.nama}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {q && !segar.some(padanCari) && (
          <p className="medan-nota">
            Tiada bahan segar bernama "{cari}". Barang kering, sos & rempah ada di <Link to="/stor-dapur">Stor Dapur</Link>.
          </p>
        )}
      </section>

      {adaSegar.length > 1 && (
        <section className="seksyen" aria-labelledby="t-fokus">
          <h2 id="t-fokus" className="sub-tajuk">
            Mesti guna (pilihan)
          </h2>
          <div className="cip-baris balut" role="group" aria-label="Mesti guna bahan">
            {adaSegar.map((b) => {
              const on = fokusSah.includes(b.id);
              return (
                <button
                  key={b.id}
                  type="button"
                  className={`cip ${on ? 'cip-aktif' : ''}`}
                  aria-pressed={on}
                  onClick={() => setFokus((f) => (f.includes(b.id) ? f.filter((x) => x !== b.id) : [...f, b.id]))}
                >
                  {b.nama}
                </button>
              );
            })}
          </div>
          <p className="medan-nota">Cth. ayam nak habis — pilih "Ayam" supaya semua cadangan guna ayam.</p>
        </section>
      )}

      {boleh.length === 0 && satu.length === 0 && dua.length === 0 ? (
        <div className="kosong">
          <Ikon n="periuk" size={40} />
          <p>
            {belumMula
              ? 'Tanda barang asas dahulu, kemudian pilih bahan segar yang ada.'
              : adaSegar.length
                ? 'Belum jumpa resepi yang cukup bahan. Cuba tanda lebih banyak bahan, atau buang pilihan "Mesti guna".'
                : 'Tanda bahan segar yang ada dalam peti — ayam, telur, sayur…'}
          </p>
        </div>
      ) : (
        <>
          <Kumpulan tajuk="Boleh masak sekarang" nota="Semua bahan ada. Air dan bahan pilihan/hiasan tidak dikira." list={boleh} had={8} />
          <Kumpulan tajuk="Kurang 1 bahan" nota="Boleh ganti, pinjam jiran, atau singgah kedai sekejap." list={satu} />
          <Kumpulan tajuk="Kurang 2 bahan" nota="Untuk rancang beli esok." list={dua} had={4} />
        </>
      )}

      <p className="medan-nota tengah">
        Tanda disimpan dalam telefon ini. Barang yang ditanda "sudah dibeli" dalam Senarai Barang akan ditanda ada secara automatik.
      </p>
    </main>
  );
}
