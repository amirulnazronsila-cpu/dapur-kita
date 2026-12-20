// Kongsi antara dua telefon tanpa log masuk: pautan, fail atau teks WhatsApp.
// Data dibungkus dalam "pakej" JSON, dimampatkan, kemudian dihantar.
import type { Resepi } from '../data/types';
import { paparMasa, skalaBahan } from './format';
import { WAKTU_SEMUA, kunci, namaHari, tarikhPendek, type Menu } from './menu';
import type { ItemSenarai } from './storage';
import { kumpulIkutKedai } from './kedai';
import { namaAsal } from './resepiSendiri';

import type { FotoEksport } from './fotoSaya';
import type { DataSegerak } from './segerak';
export type { FotoEksport };

export type IsiPakej =
  | { jenis: 'resepi'; resepi: Resepi[]; foto?: FotoEksport[]; fotoUtama?: Record<string, string> }
  | { jenis: 'menu'; label: string; menu: Menu; resepi?: Resepi[] }
  | { jenis: 'senarai'; senarai: ItemSenarai[] }
  | {
      jenis: 'semua';
      resepi: Resepi[];
      kegemaran: string[];
      sudahCuba: string[];
      senarai: ItemSenarai[];
      menu: Menu;
      nota: Record<string, string>;
      fotoUtama: Record<string, string>;
      tarikhLahirBayi?: string;
      foto?: FotoEksport[];
    }
  | ({ jenis: 'segerak' } & DataSegerak)
  | {
      /** Sandaran penuh (Fasa 17): semua data telefon, tepat seperti disimpan. */
      jenis: 'sandaran';
      dari: string;
      stor: Record<string, unknown>;
      foto?: FotoEksport[];
    };

export type Pakej = IsiPakej & { app: 'dapur-kita'; v: 1; dibuat: string };

export const bungkus = (isi: IsiPakej): Pakej => ({ app: 'dapur-kita', v: 1, dibuat: new Date().toISOString(), ...isi });

export function sahPakej(x: unknown): Pakej | null {
  if (!x || typeof x !== 'object') return null;
  const p = x as Pakej;
  if (p.app !== 'dapur-kita' || !['resepi', 'menu', 'senarai', 'semua', 'segerak', 'sandaran'].includes(p.jenis)) return null;
  return p;
}

// ---------- Mampat untuk pautan ----------
const keB64url = (b: Uint8Array) => {
  let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const dariB64url = (s: string) => {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
};

async function aliran(data: Uint8Array, s: CompressionStream | DecompressionStream) {
  const res = new Response(new Blob([data as BlobPart]).stream().pipeThrough(s));
  return new Uint8Array(await res.arrayBuffer());
}

export async function kodPakej(p: Pakej): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(p));
  if (typeof CompressionStream !== 'undefined') {
    try {
      return 'z' + keB64url(await aliran(json, new CompressionStream('deflate-raw')));
    } catch {
      /* jatuh ke tanpa mampat */
    }
  }
  return 'j' + keB64url(json);
}

export async function bukaKod(kod: string): Promise<Pakej | null> {
  try {
    const bait = dariB64url(kod.slice(1));
    const json = kod[0] === 'z' ? await aliran(bait, new DecompressionStream('deflate-raw')) : bait;
    return sahPakej(JSON.parse(new TextDecoder().decode(json)));
  } catch {
    return null;
  }
}

/** Pautan yang membuka Dapur Kita di telefon penerima dan terus tawar untuk simpan. */
export async function pautanPakej(p: Pakej): Promise<string | null> {
  const kod = await kodPakej(p);
  if (kod.length > 7000) return null; // terlalu panjang untuk pautan — guna fail
  return `${location.origin}${location.pathname}#/terima?d=${kod}`;
}

export const pautanResepi = (id: string) => `${location.origin}${location.pathname}#/resepi/${id}`;

// ---------- Hantar ----------
export type Hasil = 'kongsi' | 'whatsapp' | 'muat-turun' | 'salin' | 'batal';

async function salin(teks: string) {
  try {
    await navigator.clipboard.writeText(teks);
    return true;
  } catch {
    return false;
  }
}

/** Kongsi teks melalui menu kongsi telefon; jika tiada, buka WhatsApp. */
export async function kongsiTeks(teks: string, tajuk?: string): Promise<Hasil> {
  if (navigator.share) {
    try {
      await navigator.share({ text: teks, title: tajuk });
      return 'kongsi';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'batal';
    }
  }
  const w = window.open(`https://wa.me/?text=${encodeURIComponent(teks)}`, '_blank', 'noopener');
  if (w) return 'whatsapp';
  return (await salin(teks)) ? 'salin' : 'batal';
}

export async function salinTeks(teks: string): Promise<Hasil> {
  return (await salin(teks)) ? 'salin' : 'batal';
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'data';

/** Hantar pakej sebagai fail (WhatsApp, Telegram, e-mel) — atau muat turun jika telefon tak boleh kongsi fail. */
export async function kongsiFail(p: Pakej, nama: string, teks?: string): Promise<Hasil> {
  const namaFail = `dapur-kita-${slug(nama)}-${p.dibuat.slice(0, 10)}.json`;
  const fail = new File([JSON.stringify(p)], namaFail, { type: 'application/json' });
  if (navigator.canShare?.({ files: [fail] })) {
    try {
      await navigator.share({ files: [fail], title: `Dapur Kita: ${nama}`, text: teks });
      return 'kongsi';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'batal';
    }
  }
  const url = URL.createObjectURL(fail);
  const a = document.createElement('a');
  a.href = url;
  a.download = namaFail;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  return 'muat-turun';
}

export async function bacaFail(f: File): Promise<Pakej | null> {
  try {
    return sahPakej(JSON.parse(await f.text()));
  } catch {
    return null;
  }
}

export const mesejHasil: Record<Hasil, string> = {
  kongsi: 'Dihantar.',
  whatsapp: 'WhatsApp dibuka — pilih siapa nak hantar.',
  'muat-turun': 'Fail disimpan dalam folder Muat Turun. Hantar fail itu melalui WhatsApp.',
  salin: 'Disalin. Tampal dalam WhatsApp.',
  batal: ''
};

// ---------- Teks mesra WhatsApp ----------
export function teksResepi(r: Resepi, hidangan = r.hidangan): string {
  const f = hidangan / r.hidangan;
  const baris: string[] = [`*${r.nama}*`];
  if (r.ringkasan) baris.push(`_${r.ringkasan}_`);
  const meta = [r.masa ? paparMasa(r.masa) : '', `${hidangan} orang`, r.tahap].filter(Boolean).join(' · ');
  baris.push(meta);
  if (r.kategori === 'sendiri') baris.push(`${namaAsal(r.asal)}${r.dariSiapa ? ` (${r.dariSiapa})` : ''}`);
  if (r.bahan.length) {
    baris.push('', '*Bahan*');
    for (const k of r.bahan) {
      if (k.tajuk) baris.push(`_${k.tajuk}_`);
      for (const b of k.bahan) baris.push(`• ${skalaBahan(b, f)}${b.nota ? ` (${b.nota})` : ''}`);
    }
  }
  if (r.langkah.length) {
    baris.push('', '*Cara*');
    r.langkah.forEach((l, i) => baris.push(`${i + 1}. ${l.tajuk ? `${l.tajuk}: ` : ''}${l.teks}`));
  }
  if (r.petua?.length) {
    baris.push('', '*Petua*');
    r.petua.forEach((p) => baris.push(`• ${p}`));
  }
  if (r.pautan) baris.push('', `Video asal: ${r.pautan}`);
  baris.push('', '— dari Dapur Kita');
  return baris.join('\n');
}

export function teksMenu(menu: Menu, hari: Date[], label: string, nama: (id: string) => string | undefined): string {
  const baris = [`*Menu ${label}*`];
  for (const d of hari) {
    const isi = WAKTU_SEMUA.map((w) => {
      const l = (menu[kunci(d)]?.[w.id] ?? []).map(nama).filter(Boolean);
      return l.length ? `${w.nama}: ${l.join(', ')}` : '';
    }).filter(Boolean);
    if (!isi.length) continue;
    baris.push('', `*${namaHari(d)} ${tarikhPendek(d)}*`, ...isi);
  }
  baris.push('', '— dari Dapur Kita');
  return baris.join('\n');
}

export function teksSenarai(items: ItemSenarai[]): string {
  const belum = items.filter((x) => !x.siap);
  const baris = ['*Senarai barang*'];
  for (const [bahagian, l] of kumpulIkutKedai(belum)) {
    baris.push('', `*${bahagian}*`, ...l.map((x) => `☐ ${x.teks}`));
  }
  baris.push('', '— dari Dapur Kita');
  return baris.join('\n');
}
