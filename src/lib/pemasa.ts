// Pemasa berbilang (Fasa 16). Beberapa pemasa boleh berjalan serentak — nasi dalam periuk,
// ayam dalam ketuhar, sos atas dapur. Disimpan dalam telefon dengan masa tamat (bukan kiraan
// detik), jadi tetap tepat walaupun skrin dimatikan atau halaman dimuat semula.
import { useEffect, useState } from 'react';
import { bacaStor, tulisStor, useStored } from './storage';

export interface Pemasa {
  id: string;
  /** Nama pendek, cth. "Rebus ayam" — disebut bila tamat. */
  label: string;
  /** Resepi & langkah asal (untuk pautan kembali ke mod masak). */
  resepi?: string;
  namaResepi?: string;
  langkah?: number;
  /** Jumlah asal dalam saat. */
  jumlah: number;
  /** Masa tamat (ms epoch) semasa berjalan. */
  tamat?: number;
  /** Baki saat semasa dijeda. */
  baki: number;
  /** Sudah sampai 00:00 dan sedang berdering (belum disenyapkan). */
  dering?: boolean;
  /** Bila mula berdering — dering berhenti sendiri selepas 3 minit. */
  deringSejak?: number;
}

const KUNCI = 'pemasa-masak';
export const usePemasa = () => useStored<Pemasa[]>(KUNCI, []);

const baru = (): string => (crypto.randomUUID?.() ?? String(Date.now() + Math.random()));

/** Baki saat bagi satu pemasa pada masa `kini`. */
export function bakiSaat(p: Pemasa, kini = Date.now()): number {
  if (p.tamat == null) return p.baki;
  return Math.max(0, Math.ceil((p.tamat - kini) / 1000));
}
export const berjalan = (p: Pemasa) => p.tamat != null;

export function paparDetik(s: number): string {
  const j = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const d = s % 60;
  const mm = String(m).padStart(j ? 2 : 2, '0');
  return j ? `${j}:${mm}:${String(d).padStart(2, '0')}` : `${mm}:${String(d).padStart(2, '0')}`;
}

/** Sebut baki masa dalam ayat, cth. "4 minit 30 saat". */
export function sebutBaki(s: number): string {
  if (s <= 0) return 'sudah tamat';
  const m = Math.floor(s / 60);
  const d = s % 60;
  if (m >= 60) {
    const j = Math.floor(m / 60);
    return `${j} jam${m % 60 ? ` ${m % 60} minit` : ''}`;
  }
  if (!m) return `${d} saat`;
  return d >= 30 && m < 10 ? `${m} minit ${d} saat` : `${m} minit`;
}

const ubah = (f: (l: Pemasa[]) => Pemasa[]) => tulisStor(KUNCI, f(bacaStor<Pemasa[]>(KUNCI, [])));

export const tindakanPemasa = {
  /** Mula pemasa baharu dan terus berjalan. */
  mula(p: { label: string; minit: number; resepi?: string; namaResepi?: string; langkah?: number }): string {
    const id = baru();
    const jumlah = Math.round(p.minit * 60);
    ubah((l) => {
      // Nama unik supaya mudah dibezakan bila disebut: "Tumis nasi", "Tumis nasi 2".
      let label = p.label;
      for (let k = 2; l.some((x) => x.label === label); k++) label = `${p.label} ${k}`;
      return [...l, { id, label, resepi: p.resepi, namaResepi: p.namaResepi, langkah: p.langkah, jumlah, baki: jumlah, tamat: Date.now() + jumlah * 1000 }];
    });
    return id;
  },
  jeda(id: string) {
    ubah((l) => l.map((p) => (p.id === id && p.tamat != null ? { ...p, baki: bakiSaat(p), tamat: undefined } : p)));
  },
  sambung(id: string) {
    ubah((l) => l.map((p) => (p.id === id && p.tamat == null && p.baki > 0 ? { ...p, tamat: Date.now() + p.baki * 1000 } : p)));
  },
  /** Tambah (atau tolak) saat. */
  tambah(id: string, saat: number) {
    ubah((l) =>
      l.map((p) => {
        if (p.id !== id) return p;
        const b = Math.max(0, bakiSaat(p) + saat);
        const jumlah = Math.max(p.jumlah, b);
        if (p.dering) return { ...p, jumlah: b, baki: b, tamat: Date.now() + b * 1000, dering: false, deringSejak: undefined };
        return p.tamat != null ? { ...p, jumlah, tamat: Date.now() + b * 1000 } : { ...p, jumlah, baki: b };
      })
    );
  },
  padam(id: string) {
    ubah((l) => l.filter((p) => p.id !== id));
  },
  /** Senyapkan semua yang berdering (dan buang dari senarai). */
  senyapSemua() {
    ubah((l) => l.filter((p) => !p.dering));
  },
  /** Tandakan pemasa yang sudah sampai 00:00. Pulangkan yang baru tamat. */
  semakTamat(kini = Date.now()): Pemasa[] {
    const l = bacaStor<Pemasa[]>(KUNCI, []);
    const tamat = l.filter((p) => p.tamat != null && p.tamat <= kini && !p.dering);
    if (tamat.length) {
      tulisStor(
        KUNCI,
        l.map((p) => (tamat.includes(p) ? { ...p, tamat: undefined, baki: 0, dering: true, deringSejak: kini } : p))
      );
    }
    return tamat;
  }
};

/** Render semula setiap `ms` selagi `aktif` — untuk paparan detik. */
export function useDetik(aktif: boolean, ms = 250) {
  const [kini, setKini] = useState(() => Date.now());
  useEffect(() => {
    if (!aktif) return;
    const t = setInterval(() => setKini(Date.now()), ms);
    const vis = () => setKini(Date.now());
    document.addEventListener('visibilitychange', vis);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', vis);
    };
  }, [aktif, ms]);
  return kini;
}

// ---------- Bunyi loceng ----------
let ctx: AudioContext | null = null;

/** Panggil semasa pengguna menekan butang (iPhone perlukan sentuhan untuk benarkan bunyi). */
export function bukaBunyi() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    /* tiada audio */
  }
}

export function bunyiLoceng() {
  try {
    bukaBunyi();
    if (!ctx) return;
    const c = ctx;
    [0, 0.35, 0.7].forEach((t) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.4, c.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t + 0.3);
      o.connect(g).connect(c.destination);
      o.start(c.currentTime + t);
      o.stop(c.currentTime + t + 0.32);
    });
  } catch {
    /* tiada audio */
  }
  try {
    navigator.vibrate?.([300, 150, 300]);
  } catch {
    /* tiada getaran */
  }
}
