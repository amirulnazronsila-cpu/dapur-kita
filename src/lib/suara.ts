// Mod masak tanpa sentuh (Fasa 16): baca langkah dengan suara, dan dengar arahan suara.
// Kedua-duanya guna Web Speech API dalam pelayar — tiada pelayan, tiada akaun.
import { useEffect, useRef, useState } from 'react';
import { useStored } from './storage';

// ---------- Tetapan ----------
export interface TetapanMasak {
  /** Baca setiap langkah secara automatik bila bertukar langkah. */
  autoBaca: boolean;
  /** Dengar arahan suara ("seterusnya", "mula pemasa"…). */
  dengar: boolean;
  /** Kelajuan bacaan, 0.7–1.3. */
  kadar: number;
}
const ASAL: TetapanMasak = { autoBaca: false, dengar: false, kadar: 0.95 };
export const useTetapanMasak = () => useStored<TetapanMasak>('masak-tetapan', ASAL);

// ---------- Bacaan (text-to-speech) ----------
export const bolehCakap = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Tulis semula simbol dapur supaya disebut dengan betul. */
export function sebutan(t: string): string {
  return t
    .replace(/(\d)\s*°C/g, '$1 darjah Celsius')
    .replace(/°C/g, ' darjah Celsius')
    .replace(/(\d)½/g, '$1 setengah')
    .replace(/(\d)¼/g, '$1 suku')
    .replace(/(\d)¾/g, '$1 tiga suku')
    .replace(/½/g, 'setengah')
    .replace(/¼/g, 'suku')
    .replace(/¾/g, 'tiga suku')
    .replace(/⅓/g, 'satu pertiga')
    .replace(/(\d)\s*[–-]\s*(\d)/g, '$1 hingga $2')
    .replace(/(\d)\s*×/g, '$1 kali')
    .replace(/\b(\d+)\s*cm\b/g, '$1 sentimeter')
    .replace(/\b(\d+)\s*g\b/g, '$1 gram')
    .replace(/\b(\d+)\s*kg\b/g, '$1 kilogram')
    .replace(/\b(\d+)\s*ml\b/g, '$1 mililiter')
    .replace(/\bL\b/g, 'liter')
    .replace(/—|–/g, ', ')
    .replace(/[()]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Pilih suara Bahasa Melayu; jika tiada, Bahasa Indonesia (sebutan hampir sama). */
export function cariSuara(): SpeechSynthesisVoice | undefined {
  if (!bolehCakap()) return undefined;
  const v = speechSynthesis.getVoices();
  return v.find((x) => /^ms([-_]|$)/i.test(x.lang)) ?? v.find((x) => /^id([-_]|$)/i.test(x.lang)) ?? v.find((x) => /^in([-_]|$)/i.test(x.lang));
}

/** Nama suara yang akan digunakan (untuk dipaparkan), dikemas kini bila senarai suara dimuat. */
export function useSuara() {
  const [suara, setSuara] = useState(() => cariSuara());
  useEffect(() => {
    if (!bolehCakap()) return;
    const k = () => setSuara(cariSuara());
    speechSynthesis.addEventListener?.('voiceschanged', k);
    k();
    return () => speechSynthesis.removeEventListener?.('voiceschanged', k);
  }, []);
  return suara;
}

let semasaCakap: (() => void) | null = null;

/** Sebut teks. Bacaan sebelum ini dihentikan. Selesai (atau dibatalkan) → janji selesai. */
export function cakap(teks: string, kadar = 0.95): Promise<void> {
  if (!bolehCakap()) return Promise.resolve();
  henti();
  return new Promise((selesai) => {
    const u = new SpeechSynthesisUtterance(sebutan(teks));
    const s = cariSuara();
    u.lang = s?.lang ?? 'ms-MY';
    if (s) u.voice = s;
    u.rate = kadar;
    let siap = false;
    const tamat = () => {
      if (siap) return;
      siap = true;
      if (semasaCakap === tamat) semasaCakap = null;
      pendengar?.sambungSelepasCakap();
      selesai();
    };
    u.onend = tamat;
    u.onerror = tamat;
    semasaCakap = tamat;
    // Jangan dengar suara sendiri semasa membaca.
    pendengar?.jedaUntukCakap();
    speechSynthesis.speak(u);
    // Sesetengah pelayar tidak hantar onend — lepaskan selepas anggaran masa.
    setTimeout(tamat, 4000 + teks.length * 110);
  });
}

export function henti() {
  if (!bolehCakap()) return;
  const t = semasaCakap;
  semasaCakap = null;
  speechSynthesis.cancel();
  t?.();
}

// ---------- Arahan suara (speech recognition) ----------
export type Arahan = 'seterusnya' | 'sebelum' | 'ulang' | 'pemasa' | 'baki' | 'senyap' | 'bahan' | 'tutup';

/** Senarai arahan untuk dipaparkan kepada pengguna. */
export const SENARAI_ARAHAN: { arahan: Arahan; sebut: string; buat: string }[] = [
  { arahan: 'seterusnya', sebut: '"Seterusnya"', buat: 'Langkah seterusnya' },
  { arahan: 'sebelum', sebut: '"Sebelum" / "balik"', buat: 'Langkah sebelumnya' },
  { arahan: 'ulang', sebut: '"Ulang" / "baca"', buat: 'Baca langkah ini sekali lagi' },
  { arahan: 'pemasa', sebut: '"Mula pemasa"', buat: 'Mula pemasa langkah ini' },
  { arahan: 'baki', sebut: '"Berapa lama"', buat: 'Sebut baki masa semua pemasa' },
  { arahan: 'bahan', sebut: '"Bahan"', buat: 'Buka & baca senarai bahan' },
  { arahan: 'senyap', sebut: '"Senyap" / "okey"', buat: 'Berhenti membaca, senyapkan loceng' },
  { arahan: 'tutup', sebut: '"Tutup"', buat: 'Tutup senarai bahan' }
];

// Disemak ikut susunan — yang lebih khusus dahulu.
const POLA: [Arahan, RegExp][] = [
  ['pemasa', /\b(mula(kan)? (pe)?masa|pasang (pe)?masa|start (the )?timer|pemasa|timer)\b/],
  ['baki', /\b(berapa (lama|minit)|tinggal berapa|baki( masa)?|lagi berapa|how long)\b/],
  ['senyap', /\b(senyap|diam|berhenti|stop|okey|okay|ok|cukup)\b/],
  ['tutup', /\b(tutup|close)\b/],
  ['bahan', /\b(bahan|ingredients?)\b/],
  ['sebelum', /\b(sebelum(nya)?|balik|undur|kembali|back|previous)\b/],
  ['seterusnya', /\b(seterusnya|terus(kan)?|lepas (ni|ini)|next|langkah (baru|depan))\b/],
  ['ulang', /\b(ulang(i)?|baca( semula| lagi)?|sekali lagi|apa (tadi|dia)|repeat|again)\b/]
];

/** Tukar apa yang didengar kepada arahan, atau null jika bukan arahan. */
export function kenalArahan(teks: string): Arahan | null {
  const t = ' ' + teks.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N} ]/gu, ' ') + ' ';
  for (const [a, re] of POLA) if (re.test(t)) return a;
  return null;
}

type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } } & ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type SRCtor = new () => SR;

const KelasSR = (): SRCtor | undefined =>
  typeof window === 'undefined' ? undefined : ((window as unknown as { SpeechRecognition?: SRCtor; webkitSpeechRecognition?: SRCtor }).SpeechRecognition ??
    (window as unknown as { webkitSpeechRecognition?: SRCtor }).webkitSpeechRecognition);

export const bolehDengar = () => !!KelasSR();

export type KeadaanDengar = 'mati' | 'dengar' | 'jeda' | 'ralat';

interface Pendengar {
  jedaUntukCakap: () => void;
  sambungSelepasCakap: () => void;
}
let pendengar: Pendengar | null = null;

/**
 * Dengar arahan selagi `aktif`. Pengecaman dimulakan semula sendiri bila pelayar
 * menghentikannya (biasanya selepas beberapa saat senyap), dan dijeda semasa app bercakap.
 */
export function useDengarArahan(aktif: boolean, bila: (a: Arahan, teks: string) => void) {
  const [keadaan, setKeadaan] = useState<KeadaanDengar>('mati');
  const [didengar, setDidengar] = useState('');
  const [ralat, setRalat] = useState('');
  const bilaRef = useRef(bila);
  bilaRef.current = bila;

  useEffect(() => {
    const K = KelasSR();
    if (!aktif || !K) {
      setKeadaan('mati');
      return;
    }
    let hidup = true;
    let bercakap = false;
    let sr: SR | null = null;
    let ulang: ReturnType<typeof setTimeout> | undefined;
    let gagal = 0;

    const mula = () => {
      if (!hidup || bercakap || sr) return;
      try {
        const ini = new K();
        sr = ini;
        ini.lang = 'ms-MY';
        ini.continuous = true;
        ini.interimResults = false;
        ini.maxAlternatives = 3;
        ini.onresult = (e) => {
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const r = e.results[i];
            if (!r.isFinal) continue;
            gagal = 0;
            const calon = Array.from({ length: r.length }, (_, k) => r[k].transcript);
            const t = calon[0]?.trim() ?? '';
            setDidengar(t);
            const a = calon.map(kenalArahan).find(Boolean);
            if (a) bilaRef.current(a, t);
          }
        };
        ini.onerror = (e) => {
          if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
            hidup = false;
            setKeadaan('ralat');
            setRalat('Mikrofon tidak dibenarkan. Benarkan mikrofon untuk laman ini dalam tetapan pelayar, kemudian cuba lagi.');
          } else if (e.error === 'network') {
            gagal++;
            setRalat('Arahan suara perlukan internet. Semak sambungan.');
          } else if (e.error === 'language-not-supported') {
            hidup = false;
            setKeadaan('ralat');
            setRalat('Telefon ini tidak kenal Bahasa Melayu untuk arahan suara.');
          }
        };
        ini.onend = () => {
          // Abaikan "tamat" lewat daripada sesi lama.
          if (sr !== ini && sr !== null) return;
          sr = null;
          if (!hidup || bercakap) return;
          // Pelayar berhenti sendiri selepas senyap — mula semula.
          ulang = setTimeout(mula, gagal > 3 ? 5000 : 300);
        };
        ini.start();
        setKeadaan('dengar');
      } catch {
        sr = null;
        ulang = setTimeout(mula, 1000);
      }
    };

    pendengar = {
      jedaUntukCakap: () => {
        bercakap = true;
        clearTimeout(ulang);
        if (sr) {
          const s = sr;
          sr = null;
          try {
            s.abort();
          } catch {
            /* abaikan */
          }
        }
        if (hidup) setKeadaan('jeda');
      },
      sambungSelepasCakap: () => {
        bercakap = false;
        clearTimeout(ulang);
        ulang = setTimeout(mula, 250);
      }
    };
    setRalat('');
    mula();
    return () => {
      hidup = false;
      clearTimeout(ulang);
      pendengar = null;
      try {
        sr?.abort();
      } catch {
        /* abaikan */
      }
      sr = null;
    };
  }, [aktif]);

  return { keadaan, didengar, ralat };
}
