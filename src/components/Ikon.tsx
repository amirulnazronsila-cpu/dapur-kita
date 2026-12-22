// Ikon garis ringkas (SVG). Semua dekoratif kecuali diberi label oleh induk.
import type { SVGProps } from 'react';

const P = {
  rumah: 'M3 11 12 4l9 7v9h-6v-6H9v6H3z',
  senarai: 'M4 5h16M4 12h16M4 19h10',
  simpan: 'M6 3h12v18l-6-4-6 4z',
  beg: 'M5 7h14l-1.5 12h-11zM9 7a3 3 0 0 1 6 0',
  cari: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5',
  jam: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  anakPanah: 'M5 12h14M13 6l6 6-6 6',
  kiri: 'M15 6l-6 6 6 6',
  kanan: 'm9 6 6 6-6 6',
  tutup: 'M6 6l12 12M18 6 6 18',
  tick: 'M20 6 9 17l-5-5',
  tambah: 'M12 5v14M5 12h14',
  tolak: 'M5 12h14',
  hati: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  main: 'M8 5v14l11-7z',
  jeda: 'M8 5v14M16 5v14',
  ulang: 'M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4',
  mikrofon: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6',
  suara: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  amaran: 'M12 4 2.5 20h19zM12 10v4M12 17v.5',
  mentol: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  sampah: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  budak: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 21c0-4 3-6 7-6s7 2 7 6',
  kalendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2',
  kamera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  kongsi: 'M12 3v12M8 7l4-4 4 4M5 12v8h14v-8',
  mesej: 'M4 5h16v11H9l-5 4z',
  pautan: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  fail: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',
  pensel: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  terima: 'M12 3v12M8 11l4 4 4-4M5 15v5h14v-5',
  video: 'M4 6h16v12H4zM10 9v6l5-3z',
  periuk: 'M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2',
  bulan: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  ketupat: 'M12 3l7 7-7 7-7-7zM8.5 6.5l7 7M15.5 6.5l-7 7M12 17v4',
  salji: 'M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 3.5l3 2 3-2M9 20.5l3-2 3 2',
  bekal: 'M3 9h18v11H3zM3 14h18M9 9V6h6v3',
  kilat: 'M13 2 4 14h7l-1 8 9-12h-7z',
  peti: 'M6 2h12v20H6zM6 10h12M9 5v2.5M9 13v3',
  atas: 'm6 15 6-6 6 6',
  bawah: 'm6 9 6 6 6-6',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2M14 18h2v2M18 18h2v2h-2',
  imbas: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16',
  segerak: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
  duit: 'M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6.5 12h.01M17.5 12h.01',
  sandar: 'M5 4h14v16H5zM9 4v5h6V4M8 14h8M8 17h5',
  kunci: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3',
  telefon: 'M7 2h10v20H7zM11 18h2',
  matahari: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  cawan: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3.5v2M12 3.5v2',
  mangkuk: 'M3 11h18a9 9 0 0 1-18 0zM8 7.5c0-1.2 1-1.5 1-3M12 7.5c0-1.2 1-1.5 1-3M16 7.5c0-1.2 1-1.5 1-3',
  kek: 'M4 12h16v8H4zM4 15.5c2.7 1.3 5.3-1.3 8 0s5.3 1.3 8 0M8 12V9M12 12V9M16 12V9M8 6.5v.5M12 6.5v.5M16 6.5v.5',
  pisau: 'M3 21 14 10M14 10l4.6-4.6a2.1 2.1 0 0 1 3 3L17 13l-3-3z',
  buku: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5zM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7h6M9 10.5h6',
  anime: 'M3 7h18v12H3zM8 3l4 4 4-4M10 10.5v5l4-2.5z',
  daun: 'M5 19C5 10 10 5 20 4c-1 10-6 15-15 15zM5 19l8-8',
  botol: 'M10 3h4v3l2 3v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3zM8 13h8',
  aiskrim: 'M7 10a5 5 0 0 1 10 0zM7 10l5 11 5-11',
  roti: 'M5 10a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1a2 2 0 0 1-1 1.7V19H6v-6.3A2 2 0 0 1 5 11zM10 9.5v2.5M14 9.5v2.5',
  cili: 'M15 6c2 1 2.5 3 2 5-1.5 5-6 9-13 9 4-2 7-6 8-11 .4-2 1.5-3 3-3zM15 6c0-1.5.8-2.5 2.5-3',
  ikan: 'M2 12c3.5-5 10-6.5 14.5-2.5L21 6v12l-4.5-3.5C12 18.5 5.5 17 2 12zM7.5 11v.5',
  bintang: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  telur: 'M12 3c-3.6 0-6.5 5.6-6.5 10a6.5 6.5 0 0 0 13 0C18.5 8.6 15.6 3 12 3zM9 13a3 3 0 0 0 3 3',
  burger: 'M4 10a8 6 0 0 1 16 0zM3.5 13.5h17M5 17h14v.5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM9 7.5v.01M13 6.8v.01',
  topi: 'M7 18h10v3H7zM7 18c-2.5-1-4-3-4-5.5A4 4 0 0 1 8.5 9 4.5 4.5 0 0 1 17 8.5a4 4 0 0 1 4 4c0 2.5-1.5 4.5-4 5.5',
} as const;

export type NamaIkon = keyof typeof P;

export function Ikon({ n, size = 22, ...rest }: { n: NamaIkon; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d={P[n]} />
    </svg>
  );
}

export function Cili({ penuh }: { penuh: boolean }) {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24">
      <path
        d="M5 19c6 0 13-5 14-13l-3-1c-2 6-6 9-11 10z"
        fill={penuh ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={penuh ? 0 : 1.6}
      />
    </svg>
  );
}

export function MeterPedas({ tahap }: { tahap: number }) {
  const label = tahap === 0 ? 'Tidak pedas' : `Pedas ${tahap} daripada 3`;
  return (
    <span className="pedas" role="img" aria-label={label} title={label}>
      {[1, 2, 3].map((i) => (
        <Cili key={i} penuh={i <= tahap} />
      ))}
    </span>
  );
}
