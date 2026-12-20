// Fasa 17: Kod QR bergerak (untuk data besar) dan pengimbas kamera.
// Data dipecahkan kepada beberapa bahagian; QR bertukar setiap ~0.3 saat dan
// telefon pengimbas mengumpul semua bahagian (urutan tidak penting).
import { useEffect, useRef, useState } from 'react';
import { Ikon } from './Ikon';

const SAIZ = 420;
const AWALAN = 'DK1';

/** "DK1:sesi:i/n:data" */
export function pecahKod(kod: string): string[] {
  const sesi = Math.random().toString(36).slice(2, 6);
  const n = Math.max(1, Math.ceil(kod.length / SAIZ));
  return Array.from({ length: n }, (_, i) => `${AWALAN}:${sesi}:${i + 1}/${n}:${kod.slice(i * SAIZ, (i + 1) * SAIZ)}`);
}

export function PaparQR({ kod, label }: { kod: string; label: string }) {
  const [gambar, setGambar] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const [jeda, setJeda] = useState(false);

  useEffect(() => {
    let batal = false;
    void (async () => {
      const QR = (await import('qrcode')).default;
      const bahagian = pecahKod(kod);
      const svg = await Promise.all(
        bahagian.map((b) => QR.toString(b, { type: 'svg', errorCorrectionLevel: 'L', margin: 2, color: { dark: '#1f2a1eff', light: '#ffffffff' } }))
      );
      if (!batal) {
        setGambar(svg.map((s) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`));
        setI(0);
      }
    })();
    return () => {
      batal = true;
    };
  }, [kod]);

  useEffect(() => {
    if (gambar.length < 2 || jeda) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % gambar.length), 320);
    return () => window.clearInterval(t);
  }, [gambar.length, jeda]);

  if (!gambar.length) return <div className="qr-kotak memuat" aria-busy="true">Menyediakan kod…</div>;
  return (
    <figure className="qr-kotak">
      <img src={gambar[i]} alt={label} width={300} height={300} data-bahagian={`${i + 1}/${gambar.length}`} />
      {gambar.length > 1 && (
        <figcaption>
          <span className="qr-titik" aria-hidden="true">
            <span style={{ width: `${((i + 1) / gambar.length) * 100}%` }} />
          </span>
          <span>
            {gambar.length} bahagian bergilir — biarkan telefon pasangan mengimbas sehingga penuh.
          </span>
          <button className="pautan-butang" onClick={() => setJeda((j) => !j)}>
            {jeda ? 'Sambung' : 'Jeda'}
          </button>
        </figcaption>
      )}
    </figure>
  );
}

type Pengesan = (v: HTMLVideoElement, c: HTMLCanvasElement) => Promise<string | null>;

async function buatPengesan(): Promise<Pengesan> {
  const BD = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => { detect: (s: CanvasImageSource) => Promise<{ rawValue: string }[]> } }).BarcodeDetector;
  if (BD) {
    try {
      const bd = new BD({ formats: ['qr_code'] });
      return async (v) => (await bd.detect(v))[0]?.rawValue ?? null;
    } catch {
      /* guna jsQR */
    }
  }
  const jsQR = (await import('jsqr')).default;
  return async (v, c) => {
    const w = Math.min(640, v.videoWidth);
    const h = Math.round((v.videoHeight / v.videoWidth) * w);
    if (!w || !h) return null;
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(v, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h);
    return jsQR(d.data, w, h, { inversionAttempts: 'dontInvert' })?.data ?? null;
  };
}

/** Imbas kod Dapur Kita (satu atau berbilang bahagian). Pulangkan kod penuh. */
export function PengimbasQR({ siap, batal }: { siap: (kod: string) => void; batal: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const [ralat, setRalat] = useState('');
  const [dapat, setDapat] = useState<{ n: number; ada: number }>({ n: 0, ada: 0 });
  const siapRef = useRef(siap);
  siapRef.current = siap;

  useEffect(() => {
    let aliran: MediaStream | null = null;
    let henti = false;
    let sesi = '';
    const bahagian = new Map<number, string>();
    let jumlah = 0;

    const proses = (teks: string) => {
      const m = teks.match(/^DK1:([a-z0-9]+):(\d+)\/(\d+):(.*)$/s);
      if (!m) {
        // Pautan Dapur Kita biasa (#/terima?d=…)
        const d = teks.match(/[#?&]d=([A-Za-z0-9_-]+)/);
        if (d) {
          henti = true;
          siapRef.current(d[1]);
        } else setRalat('Ini bukan kod Dapur Kita.');
        return;
      }
      const [, s, i, n, data] = m;
      if (s !== sesi) {
        sesi = s;
        bahagian.clear();
        jumlah = Number(n);
      }
      bahagian.set(Number(i), data);
      setRalat('');
      setDapat({ n: jumlah, ada: bahagian.size });
      if (bahagian.size === jumlah) {
        henti = true;
        siapRef.current(Array.from({ length: jumlah }, (_, k) => bahagian.get(k + 1)).join(''));
      }
    };

    void (async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setRalat('Kamera tidak boleh digunakan di sini. Buka Dapur Kita melalui pautan https (atau ikon di skrin utama).');
        return;
      }
      try {
        aliran = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      } catch (e) {
        setRalat((e as Error).name === 'NotAllowedError' ? 'Kebenaran kamera ditolak. Benarkan kamera untuk Dapur Kita dalam tetapan pelayar.' : 'Kamera tidak dapat dibuka.');
        return;
      }
      if (henti || !video.current) return;
      video.current.srcObject = aliran;
      await video.current.play().catch(() => undefined);
      const kesan = await buatPengesan();
      const gelung = async () => {
        if (henti || !video.current || !kanvas.current) return;
        try {
          if (video.current.readyState >= 2) {
            const t = await kesan(video.current, kanvas.current);
            if (t) proses(t);
          }
        } catch {
          /* bingkai seterusnya */
        }
        if (!henti) window.setTimeout(gelung, 90);
      };
      void gelung();
    })();

    return () => {
      henti = true;
      aliran?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <div className="pengimbas">
      <div className="pengimbas-video">
        <video ref={video} playsInline muted aria-label="Paparan kamera" />
        <span className="pengimbas-bingkai" aria-hidden="true" />
      </div>
      <canvas ref={kanvas} hidden />
      <p className="pengimbas-status" role="status">
        {ralat ||
          (dapat.n > 1
            ? `Menerima… ${dapat.ada} daripada ${dapat.n} bahagian`
            : 'Halakan kamera ke kod QR di telefon pasangan.')}
      </p>
      {dapat.n > 1 && (
        <span className="qr-titik besar" aria-hidden="true">
          <span style={{ width: `${(dapat.ada / dapat.n) * 100}%` }} />
        </span>
      )}
      <button className="btn btn-garis penuh" onClick={batal}>
        <Ikon n="tutup" size={18} /> Berhenti imbas
      </button>
    </div>
  );
}
