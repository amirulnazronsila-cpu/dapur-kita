import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { resepiById } from '../data';
import type { Bahan, Resepi } from '../data/types';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { useSudahCuba } from '../lib/storage';
import { labelHidangan, skalaBahan } from '../lib/format';
import { bakiSaat, bukaBunyi, sebutBaki, tindakanPemasa as T, useDetik, usePemasa } from '../lib/pemasa';
import { SENARAI_ARAHAN, bolehCakap, bolehDengar, cakap, henti, useDengarArahan, useSuara, useTetapanMasak, type Arahan } from '../lib/suara';
import { Foto } from '../components/Foto';
import { ButangTambahFoto } from '../components/FotoKita';
import { Ikon } from '../components/Ikon';
import { Lembaran } from '../components/Lembaran';
import { BarisPemasa } from '../components/Pemasa';
import { LembaranJurnal } from '../components/Jurnal';

// ---------- Bahan yang disebut dalam satu langkah ----------
const UMUM = new Set(['minyak', 'tepung', 'serbuk', 'daun', 'biji', 'sos', 'air', 'gula', 'cili', 'bawang', 'lada', 'kacang', 'buah', 'susu', 'stok', 'pes', 'jus', 'kek', 'nasi']);
const UTAMA = ['ayam', 'daging', 'ikan', 'udang', 'sotong', 'kambing', 'telur', 'tauhu', 'tempe', 'beras', 'santan', 'kentang', 'tomato', 'kimchi', 'sohun', 'bihun', 'mi'];
const ada = (teks: string, k: string) => new RegExp(`(^|[^\\p{L}])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'u').test(teks);

export function bahanLangkah(r: Resepi, teksLangkah: string): Bahan[] {
  const t = teksLangkah.toLowerCase();
  const hasil: Bahan[] = [];
  const kena = new Set<string>();
  for (const k of r.bahan)
    for (const b of k.bahan) {
      const kunci = b.nama.toLowerCase().split(/[,(]| atau | dan | & /)[0].trim();
      const w = kunci.split(/\s+/).filter(Boolean);
      if (!w.length || kunci.length < 3) continue;
      const calon = [kunci];
      if (w.length >= 2) calon.push(w.slice(0, 2).join(' '));
      if (w[0].length >= 4 && !UMUM.has(w[0])) calon.push(w[0]);
      // "air rebusan ayam", "stok ayam" bukan ayam — hanya padan protein jika perkataan pertama bukan bahan umum.
      if (!UMUM.has(w[0])) calon.push(...w.filter((x) => UTAMA.includes(x)));
      const c = calon.find((x) => ada(t, x));
      // Bahan sama dalam kumpulan lain (cth. minyak sapi untuk ayam & untuk nasi) — ambil yang pertama sahaja.
      if (!c || kena.has(c) || hasil.some((h) => h.nama === b.nama)) continue;
      kena.add(c);
      hasil.push(b);
    }
  return hasil.slice(0, 8);
}

// ---------- Nombor dalam arahan suara ("pemasa lima minit") ----------
const ANGKA: [string, number][] = [
  ['empat puluh lima', 45], ['tiga puluh', 30], ['dua puluh lima', 25], ['dua puluh', 20], ['lima belas', 15], ['sepuluh', 10],
  ['sebelas', 11], ['dua belas', 12], ['satu', 1], ['dua', 2], ['tiga', 3], ['empat', 4], ['lima', 5], ['enam', 6], ['tujuh', 7],
  ['lapan', 8], ['sembilan', 9], ['setengah', 0.5], ['seminit', 1]
];
export function minitDalam(teks: string): number | null {
  const t = teks.toLowerCase();
  if (/\bsejam\b|\bsatu jam\b/.test(t)) return 60;
  const j = t.match(/(\d+)\s*jam/);
  if (j) return Number(j[1]) * 60;
  const d = t.match(/(\d+(?:[.,]\d+)?)\s*(minit|min|minute)/);
  if (d) return Number(d[1].replace(',', '.'));
  for (const [k, n] of ANGKA) if (new RegExp(`\\b${k}( minit)?\\b`).test(t) && (/minit/.test(t) || k === 'seminit')) return n;
  return null;
}

const PILIHAN_MINIT = [1, 3, 5, 10, 15, 20, 30, 45, 60];

export default function MasakMode() {
  const { id = '' } = useParams();
  const [cari] = useSearchParams();
  const nav = useNavigate();
  useResepiSendiri();
  const r = resepiById(id);
  const n = r ? r.langkah.length : 0;
  const [i, setI] = useState(() => Math.min(n, Math.max(0, Number(cari.get('langkah')) || 0)));
  const orang = Number(cari.get('orang')) || r?.hidangan || 1;
  const faktor = r ? orang / r.hidangan : 1;
  const [fotoBaru, setFotoBaru] = useState<string[]>([]);
  const [bukaJurnal, setBukaJurnal] = useState(false);
  const [jurnalDicatat, setJurnalDicatat] = useState(false);
  const [cuba, setCuba] = useSudahCuba();
  const [tetapan, setTetapan] = useTetapanMasak();
  const [lembar, setLembar] = useState<null | 'bahan' | 'bantuan' | 'pemasa'>(null);
  const [maklum, setMaklum] = useState('');
  const [senarai] = usePemasa();
  const kini = useDetik(senarai.some((p) => p.tamat != null || p.dering), 250);
  const suara = useSuara();
  const sentuh = useRef<number | null>(null);
  const siap = i >= n;
  const bacaAuto = tetapan.autoBaca || tetapan.dengar;

  // Skrin kekal menyala semasa memasak.
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    const minta = () =>
      navigator.wakeLock
        ?.request('screen')
        .then((l) => (lock = l))
        .catch(() => {});
    minta();
    const vis = () => document.visibilityState === 'visible' && minta();
    document.addEventListener('visibilitychange', vis);
    return () => {
      document.removeEventListener('visibilitychange', vis);
      lock?.release().catch(() => {});
      henti();
    };
  }, []);

  const pergi = useCallback((d: number) => setI((x) => Math.min(n, Math.max(0, x + d))), [n]);

  const teksLangkah = useCallback(
    (k: number) => {
      if (!r) return '';
      if (k >= n) return 'Alhamdulillah, siap. Selamat menjamu selera.';
      const l = r.langkah[k];
      const pemasa = l.minit ? ` Langkah ini ada pemasa ${l.minit} minit.${tetapan.dengar ? ' Sebut "mula pemasa" bila sedia.' : ''}` : '';
      return `Langkah ${k + 1} daripada ${n}. ${l.tajuk ? `${l.tajuk}. ` : ''}${l.teks}${l.petua ? ` Petua: ${l.petua}` : ''}${pemasa}`;
    },
    [r, n, tetapan.dengar]
  );

  const baca = useCallback(() => void cakap(teksLangkah(i), tetapan.kadar), [teksLangkah, i, tetapan.kadar]);

  // Baca automatik setiap kali langkah bertukar.
  const langkahDibaca = useRef<number | null>(null);
  useEffect(() => {
    if (!bacaAuto) {
      langkahDibaca.current = null;
      return;
    }
    if (langkahDibaca.current === i) return;
    langkahDibaca.current = i;
    baca();
  }, [i, bacaAuto, baca]);

  const pemasaLangkah = r ? senarai.find((p) => p.resepi === r.id && p.langkah === i) : undefined;
  const pemasaLain = senarai.filter((p) => p !== pemasaLangkah);

  const mulaPemasa = useCallback(
    (minit: number, label?: string) => {
      if (!r) return;
      bukaBunyi();
      const l = r.langkah[i];
      T.mula({ label: label ?? l?.tajuk ?? `Langkah ${i + 1}`, minit, resepi: r.id, namaResepi: r.nama, langkah: i < n ? i : undefined });
    },
    [r, i, n]
  );

  const senaraiBahanTeks = useCallback(
    () => (r ? r.bahan.flatMap((k) => k.bahan.map((b) => skalaBahan(b, faktor))).join('. ') : ''),
    [r, faktor]
  );

  const bilaArahan = (a: Arahan, didengar: string) => {
    if (!r) return;
    const nama: Record<Arahan, string> = {
      seterusnya: 'Seterusnya', sebelum: 'Sebelum', ulang: 'Ulang', pemasa: 'Pemasa', baki: 'Baki masa', senyap: 'Senyap', bahan: 'Bahan', tutup: 'Tutup'
    };
    setMaklum(nama[a]);
    switch (a) {
      case 'seterusnya':
        pergi(1);
        break;
      case 'sebelum':
        pergi(-1);
        break;
      case 'ulang':
        baca();
        break;
      case 'senyap':
        henti();
        T.senyapSemua();
        break;
      case 'tutup':
        setLembar(null);
        break;
      case 'bahan':
        setLembar('bahan');
        void cakap(`Bahan untuk ${r ? labelHidangan(r, orang) : orang + ' orang'}. ${senaraiBahanTeks()}`, tetapan.kadar);
        break;
      case 'pemasa': {
        const l = r.langkah[i];
        const m = minitDalam(didengar) ?? l?.minit ?? null;
        if (pemasaLangkah && !minitDalam(didengar)) {
          if (pemasaLangkah.tamat == null && !pemasaLangkah.dering) T.sambung(pemasaLangkah.id);
          void cakap(`Pemasa ${pemasaLangkah.label}, ${sebutBaki(bakiSaat(pemasaLangkah))} lagi.`, tetapan.kadar);
        } else if (m) {
          mulaPemasa(m);
          void cakap(`Baik. Pemasa ${m} minit dimulakan.`, tetapan.kadar);
        } else {
          void cakap('Langkah ini tiada pemasa. Sebut contohnya, pemasa lima minit.', tetapan.kadar);
        }
        break;
      }
      case 'baki': {
        const aktif = senarai.filter((p) => p.tamat != null || p.dering || p.baki > 0);
        void cakap(
          aktif.length ? aktif.map((p) => `${p.label}, ${p.dering ? 'sudah tamat' : `${sebutBaki(bakiSaat(p))} lagi`}${p.tamat == null && !p.dering ? ', dijeda' : ''}.`).join(' ') : 'Tiada pemasa berjalan.',
          tetapan.kadar
        );
        break;
      }
    }
  };
  const dengar = useDengarArahan(tetapan.dengar, bilaArahan);

  useEffect(() => {
    if (!maklum) return;
    const t = setTimeout(() => setMaklum(''), 2200);
    return () => clearTimeout(t);
  }, [maklum]);

  const bahanIni = useMemo(() => (r && !siap ? bahanLangkah(r, `${r.langkah[i].tajuk} ${r.langkah[i].teks}`) : []), [r, i, siap]);

  if (!r) return <main className="halaman"><p>Resepi tidak dijumpai.</p></main>;
  const l = r.langkah[i];

  const togol = (k: 'autoBaca' | 'dengar') => {
    bukaBunyi();
    const nilai = !tetapan[k];
    setTetapan({ ...tetapan, [k]: nilai });
    if (nilai) {
      langkahDibaca.current = i;
      // Sebut dalam sentuhan ini supaya iPhone benarkan suara.
      void cakap(k === 'dengar' ? `Arahan suara hidup. Sebut "seterusnya" untuk langkah seterusnya. ${teksLangkah(i)}` : teksLangkah(i), tetapan.kadar);
    } else henti();
  };

  return (
    <main
      className="mod-masak"
      onTouchStart={(e) => (sentuh.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (sentuh.current == null || lembar) return;
        const dx = e.changedTouches[0].clientX - sentuh.current;
        if (Math.abs(dx) > 60) pergi(dx < 0 ? 1 : -1);
        sentuh.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') pergi(1);
        if (e.key === 'ArrowLeft') pergi(-1);
      }}
    >
      <header className="mm-atas">
        <button className="btn-bulat gelap" onClick={() => nav(`/resepi/${r.id}`)} aria-label="Keluar mod masak">
          <Ikon n="tutup" />
        </button>
        <div className="mm-tajuk">
          <div className="mm-nama">{r.nama}</div>
          <div className="mm-kiraan">{siap ? 'Siap!' : `Langkah ${i + 1} daripada ${n}`}</div>
        </div>
        <button className="btn-bulat gelap" onClick={() => setLembar('bahan')} aria-label="Senarai bahan">
          <Ikon n="senarai" />
        </button>
      </header>
      <div className="mm-kemajuan" aria-hidden="true">
        {r.langkah.map((_, k) => (
          <span key={k} className={k < i ? 'lepas' : k === i ? 'kini' : ''} />
        ))}
      </div>

      <div className="mm-tanpa-sentuh" role="group" aria-label="Tanpa sentuh">
        <button className={`mm-togol ${tetapan.autoBaca ? 'hidup' : ''}`} aria-pressed={tetapan.autoBaca} onClick={() => togol('autoBaca')} disabled={!bolehCakap()}>
          <Ikon n="suara" size={18} /> Baca automatik
        </button>
        {bolehDengar() && (
          <button className={`mm-togol ${tetapan.dengar ? 'hidup' : ''}`} aria-pressed={tetapan.dengar} onClick={() => togol('dengar')}>
            <Ikon n="mikrofon" size={18} /> Arahan suara
          </button>
        )}
        <button className="mm-togol mm-togol-kecil" onClick={() => setLembar('bantuan')} aria-label="Cara guna tanpa sentuh">
          ?
        </button>
      </div>
      {tetapan.dengar && (
        <p className={`mm-dengar ${dengar.keadaan}`} role="status">
          {dengar.ralat ? (
            <>
              <Ikon n="amaran" size={16} /> {dengar.ralat}
            </>
          ) : maklum ? (
            <>
              <Ikon n="tick" size={16} /> {maklum}
            </>
          ) : dengar.keadaan === 'jeda' ? (
            'Sedang membaca…'
          ) : (
            <>
              <span className="titik-dengar" aria-hidden="true" />
              <span className="mm-dengar-teks">
                Mendengar — sebut “seterusnya”, “ulang”, “mula pemasa”
                {dengar.didengar ? <span className="mm-didengar"> · didengar: “{dengar.didengar}”</span> : null}
              </span>
            </>
          )}
        </p>
      )}

      {siap ? (
        <section className="mm-siap">
          <Foto resepi={r} className="mm-siap-foto" />
          <h1>Alhamdulillah, siap!</h1>
          <p>Selamat menjamu selera. Jangan lupa baca doa makan.</p>
          {jurnalDicatat ? (
            <p className="mm-ok" role="status">
              <Ikon n="buku" size={18} /> Dicatat dalam jurnal masak
            </p>
          ) : (
            <button className="btn btn-kunyit btn-besar" onClick={() => setBukaJurnal(true)}>
              <Ikon n="buku" /> Catat dalam jurnal
            </button>
          )}
          {fotoBaru.length > 0 ? (
            <p className="mm-ok" role="status">
              <Ikon n="tick" size={18} /> {fotoBaru.length} foto disimpan dalam resepi ini
            </p>
          ) : (
            <ButangTambahFoto resepi={r.id} kelas="btn btn-garis-terang btn-besar" lepas={(b) => setFotoBaru((x) => [...x, ...b.map((f) => f.id)])}>
              <Ikon n="kamera" /> Ambil gambar hasil masakan
            </ButangTambahFoto>
          )}
          <button
            className="btn btn-garis-terang btn-besar"
            onClick={() => {
              if (!cuba.includes(r.id)) setCuba([...cuba, r.id]);
              nav(`/resepi/${r.id}`);
            }}
          >
            <Ikon n="tick" /> {cuba.includes(r.id) ? 'Kembali ke resepi' : 'Tanda sudah cuba'}
          </button>
          {bukaJurnal && (
            <LembaranJurnal
              resepi={r.id}
              nama={r.nama}
              fotoAwal={fotoBaru[0]}
              tutup={() => setBukaJurnal(false)}
              lepasSimpan={() => setJurnalDicatat(true)}
            />
          )}
          <Link to="/" className="mm-pautan">
            Kembali ke Utama
          </Link>
        </section>
      ) : (
        <section className="mm-langkah" aria-live="polite" key={i}>
          <div className="mm-nombor-baris">
            <div className="mm-nombor" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </div>
            <button className="btn-bulat gelap" onClick={baca} aria-label="Bacakan langkah ini" disabled={!bolehCakap()}>
              <Ikon n="suara" />
            </button>
          </div>
          {l.tajuk ? <h1>{l.tajuk}</h1> : null}
          <p className={`mm-teks ${l.tajuk ? '' : 'mm-teks-utama'}`}>{l.teks}</p>
          {bahanIni.length > 0 && (
            <div className="mm-bahan-ini" aria-label="Bahan dalam langkah ini">
              {bahanIni.map((b) => (
                <span key={b.nama} className="mm-cip-bahan">
                  {skalaBahan(b, faktor)}
                </span>
              ))}
            </div>
          )}
          {l.petua && (
            <p className="mm-petua">
              <Ikon n="mentol" size={20} /> {l.petua}
            </p>
          )}
          {pemasaLangkah ? (
            <BarisPemasa p={pemasaLangkah} kini={kini} besar />
          ) : l.minit ? (
            <button className="pemasa pemasa-mula" onClick={() => mulaPemasa(l.minit!)}>
              <span className="pemasa-masa">{String(l.minit).padStart(2, '0')}:00</span>
              <span className="btn btn-kunyit">
                <Ikon n="main" size={18} /> Mula pemasa
              </span>
            </button>
          ) : null}
        </section>
      )}

      <section className="mm-dulang" aria-label="Pemasa">
        {pemasaLain.length > 0 && <h2 className="mm-dulang-tajuk">Pemasa lain ({pemasaLain.length})</h2>}
        {pemasaLain.map((p) => (
          <BarisPemasa key={p.id} p={p} kini={kini} />
        ))}
        <button className="mm-tambah-pemasa" onClick={() => setLembar('pemasa')}>
          <Ikon n="tambah" size={18} /> Tambah pemasa
        </button>
      </section>

      <footer className="mm-bawah">
        <button className="btn btn-gelap" onClick={() => pergi(-1)} disabled={i === 0}>
          <Ikon n="kiri" /> Sebelum
        </button>
        {!siap && (
          <button className="btn btn-kunyit" onClick={() => pergi(1)}>
            {i === n - 1 ? 'Selesai' : 'Seterusnya'} <Ikon n="kanan" />
          </button>
        )}
      </footer>

      {lembar === 'bahan' && (
        <Lembaran tajuk={`Bahan · ${r ? labelHidangan(r, orang) : orang + ' orang'}`} tutup={() => setLembar(null)}>
          <div className="mm-senarai-bahan">
            {r.bahan.map((k, ki) => (
              <div key={ki}>
                {k.tajuk && <h3 className="sub-tajuk">{k.tajuk}</h3>}
                <ul>
                  {k.bahan.map((b, bi) => (
                    <li key={bi} className={bahanIni.includes(b) ? 'kini' : ''}>
                      {skalaBahan(b, faktor)}
                      {b.nota ? <span className="nota"> — {b.nota}</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <button className="btn btn-pandan penuh" onClick={() => void cakap(`Bahan untuk ${r ? labelHidangan(r, orang) : orang + ' orang'}. ${senaraiBahanTeks()}`, tetapan.kadar)} disabled={!bolehCakap()}>
            <Ikon n="suara" size={18} /> Bacakan bahan
          </button>
        </Lembaran>
      )}

      {lembar === 'pemasa' && (
        <Lembaran tajuk="Tambah pemasa" tutup={() => setLembar(null)}>
          <p className="ket">Untuk {l?.tajuk ? `“${l.tajuk}”` : 'langkah ini'} — boleh berjalan serentak dengan pemasa lain.</p>
          <div className="grid-minit">
            {PILIHAN_MINIT.map((m) => (
              <button
                key={m}
                className="btn btn-garis"
                onClick={() => {
                  mulaPemasa(m, l?.tajuk ? undefined : `Pemasa ${m} minit`);
                  setLembar(null);
                }}
              >
                {m < 60 ? `${m} min` : '1 jam'}
              </button>
            ))}
          </div>
        </Lembaran>
      )}

      {lembar === 'bantuan' && (
        <Lembaran tajuk="Masak tanpa sentuh" tutup={() => setLembar(null)}>
          <p className="ket">
            <b>Baca automatik</b> membacakan setiap langkah bila bertukar. <b>Arahan suara</b> membolehkan anda bertukar langkah dan memulakan pemasa
            dengan suara — tangan berminyak pun tak apa.
          </p>
          <table className="jadual-arahan">
            <tbody>
              {SENARAI_ARAHAN.map((a) => (
                <tr key={a.arahan}>
                  <th scope="row">{a.sebut}</th>
                  <td>{a.buat}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">"Pemasa lima minit"</th>
                <td>Mula pemasa baharu dengan masa sendiri</td>
              </tr>
            </tbody>
          </table>
          <label className="medan">
            <span>Kelajuan bacaan</span>
            <input
              type="range"
              min={0.7}
              max={1.3}
              step={0.05}
              value={tetapan.kadar}
              onChange={(e) => setTetapan({ ...tetapan, kadar: Number(e.target.value) })}
              onPointerUp={() => void cakap('Ini kelajuan bacaan.', tetapan.kadar)}
            />
          </label>
          <ul className="senarai-nota">
            <li>Suara: {suara ? `${suara.name} (${suara.lang})` : bolehCakap() ? 'suara asal telefon — tiada suara Bahasa Melayu dijumpai, sebutan mungkin pelik' : 'pelayar ini tidak boleh membaca'}.</li>
            {bolehDengar() ? (
              <li>Arahan suara perlukan internet dan kebenaran mikrofon. Letak telefon dekat — bunyi kipas dan periuk tekanan boleh mengganggu.</li>
            ) : (
              <li>Pelayar ini tidak menyokong arahan suara. Cuba Chrome (Android) atau Safari (iPhone), atau guna butang dan leret kiri/kanan.</li>
            )}
            <li>Skrin kekal menyala dalam mod masak. Pemasa terus berjalan walaupun anda keluar dari mod masak — loceng berbunyi selagi app terbuka.</li>
          </ul>
        </Lembaran>
      )}
    </main>
  );
}
