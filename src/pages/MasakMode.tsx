import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { resepiById } from '../data';
import { useResepiSendiri } from '../lib/resepiSendiri';
import { useSudahCuba } from '../lib/storage';
import { Foto } from '../components/Foto';
import { ButangTambahFoto } from '../components/FotoKita';
import { Ikon } from '../components/Ikon';

function bunyiLoceng() {
  try {
    const ctx = new AudioContext();
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.3);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.32);
    });
    navigator.vibrate?.([300, 150, 300]);
  } catch {
    /* tiada audio */
  }
}

function Pemasa({ minit, kunci }: { minit: number; kunci: string }) {
  const [baki, setBaki] = useState(minit * 60);
  const [jalan, setJalan] = useState(false);
  const tamat = useRef<number | null>(null);

  useEffect(() => {
    setBaki(minit * 60);
    setJalan(false);
    tamat.current = null;
  }, [minit, kunci]);

  useEffect(() => {
    if (!jalan) return;
    const t = setInterval(() => {
      const s = Math.max(0, Math.round(((tamat.current ?? Date.now()) - Date.now()) / 1000));
      setBaki(s);
      if (s === 0) {
        setJalan(false);
        bunyiLoceng();
      }
    }, 250);
    return () => clearInterval(t);
  }, [jalan]);

  const mula = () => {
    if (baki === 0) return;
    tamat.current = Date.now() + baki * 1000;
    setJalan(true);
  };
  const mm = String(Math.floor(baki / 60)).padStart(2, '0');
  const ss = String(baki % 60).padStart(2, '0');
  const peratus = 1 - baki / (minit * 60);

  return (
    <div className={`pemasa ${baki === 0 ? 'siap' : ''}`}>
      <div className="pemasa-bar" style={{ transform: `scaleX(${peratus})` }} aria-hidden="true" />
      <div className="pemasa-masa" role="timer" aria-live="off">
        {mm}:{ss}
      </div>
      <div className="pemasa-butang">
        {jalan ? (
          <button className="btn btn-kunyit" onClick={() => setJalan(false)}>
            <Ikon n="jeda" size={18} /> Jeda
          </button>
        ) : (
          <button className="btn btn-kunyit" onClick={mula} disabled={baki === 0}>
            <Ikon n="main" size={18} /> {baki === minit * 60 ? 'Mula pemasa' : baki === 0 ? 'Masa tamat!' : 'Sambung'}
          </button>
        )}
        <button
          className="btn-bulat gelap"
          onClick={() => {
            setJalan(false);
            setBaki(minit * 60);
          }}
          aria-label="Set semula pemasa"
        >
          <Ikon n="ulang" size={18} />
        </button>
      </div>
    </div>
  );
}

export default function MasakMode() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  useResepiSendiri();
  const r = resepiById(id);
  const [i, setI] = useState(0);
  const [fotoBaru, setFotoBaru] = useState(0);
  const [cuba, setCuba] = useSudahCuba();
  const sentuh = useRef<number | null>(null);
  const n = r ? r.langkah.length : 0;
  const siap = i >= n;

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
      speechSynthesis?.cancel();
    };
  }, []);

  const pergi = useCallback((d: number) => setI((x) => Math.min(n, Math.max(0, x + d))), [n]);

  const baca = () => {
    if (!r || siap || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const l = r.langkah[i];
    const u = new SpeechSynthesisUtterance(`Langkah ${i + 1}. ${l.tajuk ? `${l.tajuk}. ` : ''}${l.teks} ${l.petua ?? ''}`);
    u.lang = 'ms-MY';
    const suara = speechSynthesis.getVoices().find((v) => v.lang.startsWith('ms') || v.lang.startsWith('id'));
    if (suara) u.voice = suara;
    u.rate = 0.95;
    speechSynthesis.speak(u);
  };

  if (!r) return <main className="halaman"><p>Resepi tidak dijumpai.</p></main>;
  const l = r.langkah[i];

  return (
    <main
      className="mod-masak"
      onTouchStart={(e) => (sentuh.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (sentuh.current == null) return;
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
        <button className="btn-bulat gelap" onClick={baca} aria-label="Bacakan langkah ini" disabled={siap}>
          <Ikon n="suara" />
        </button>
      </header>
      <div className="mm-kemajuan" aria-hidden="true">
        {r.langkah.map((_, k) => (
          <span key={k} className={k < i ? 'lepas' : k === i ? 'kini' : ''} />
        ))}
      </div>

      {siap ? (
        <section className="mm-siap">
          <Foto resepi={r} className="mm-siap-foto" />
          <h1>Alhamdulillah, siap!</h1>
          <p>Selamat menjamu selera. Jangan lupa baca doa makan.</p>
          {fotoBaru > 0 ? (
            <p className="mm-ok" role="status">
              <Ikon n="tick" size={18} /> {fotoBaru} foto disimpan dalam resepi ini
            </p>
          ) : (
            <ButangTambahFoto resepi={r.id} kelas="btn btn-kunyit btn-besar" lepas={(b) => setFotoBaru((x) => x + b.length)}>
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
          <Link to="/" className="mm-pautan">
            Kembali ke Utama
          </Link>
        </section>
      ) : (
        <section className="mm-langkah" aria-live="polite" key={i}>
          <div className="mm-nombor" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </div>
          {l.tajuk ? <h1>{l.tajuk}</h1> : null}
          <p className={`mm-teks ${l.tajuk ? '' : 'mm-teks-utama'}`}>{l.teks}</p>
          {l.petua && (
            <p className="mm-petua">
              <Ikon n="mentol" size={20} /> {l.petua}
            </p>
          )}
          {l.minit && <Pemasa minit={l.minit} kunci={`${r.id}-${i}`} />}
        </section>
      )}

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
    </main>
  );
}
