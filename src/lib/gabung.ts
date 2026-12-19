// Gabungkan data yang diterima dari telefon lain. Prinsip: TIDAK memadam apa-apa
// di telefon ini — hanya tambah yang belum ada, dan kemas kini resepi yang lebih baru.
import type { Resepi } from '../data/types';
import { eksportFoto, importFoto, type FotoEksport } from './fotoSaya';
import { bungkus, type Pakej } from './kongsi';
import type { Menu } from './menu';
import { bacaResepiSendiri, KUNCI_SENDIRI } from './resepiSendiri';
import { bacaStor, tulisStor, type ItemSenarai } from './storage';

export type StatusResepi = 'baru' | 'lebih-baru' | 'sama';

export function statusResepi(r: Resepi): StatusResepi {
  const ada = bacaResepiSendiri().find((x) => x.id === r.id);
  if (!ada) return 'baru';
  return (r.dikemas ?? '') > (ada.dikemas ?? '') ? 'lebih-baru' : 'sama';
}

/** Simpan resepi yang diterima. Pulangkan bilangan yang ditambah/dikemas kini. */
export function gabungResepi(list: Resepi[]): number {
  let semua = bacaResepiSendiri();
  let n = 0;
  for (const r of list) {
    if (!r?.id?.startsWith('kita-') || !r.nama) continue;
    const st = statusResepi(r);
    if (st === 'sama') continue;
    const rekod: Resepi = { ...r, kategori: 'sendiri' };
    semua = st === 'baru' ? [rekod, ...semua] : semua.map((x) => (x.id === r.id ? rekod : x));
    n++;
  }
  if (n) tulisStor(KUNCI_SENDIRI, semua);
  return n;
}

export function gabungMenu(masuk: Menu, cara: 'gabung' | 'ganti'): number {
  const menu = { ...bacaStor<Menu>('menu', {}) };
  let n = 0;
  for (const [tarikh, waktu] of Object.entries(masuk)) {
    const hari = cara === 'ganti' ? {} : { ...(menu[tarikh] ?? {}) };
    for (const [w, ids] of Object.entries(waktu ?? {}) as [keyof typeof hari, string[]][]) {
      const lama = hari[w] ?? [];
      const tambah = (ids ?? []).filter((id) => !lama.includes(id));
      n += tambah.length;
      hari[w] = [...lama, ...tambah];
    }
    menu[tarikh] = hari;
  }
  tulisStor('menu', menu);
  return n;
}

export function gabungSenarai(masuk: ItemSenarai[]): number {
  const senarai = bacaStor<ItemSenarai[]>('senarai', []);
  const ada = new Set(senarai.map((x) => `${x.resepi ?? ''}|${x.teks}`));
  const baru = masuk.filter((x) => x?.teks && !ada.has(`${x.resepi ?? ''}|${x.teks}`)).map((x) => ({ ...x, id: crypto.randomUUID(), siap: false }));
  if (baru.length) tulisStor('senarai', [...senarai, ...baru]);
  return baru.length;
}

function gabungSet(kunci: string, masuk: string[]) {
  const lama = bacaStor<string[]>(kunci, []);
  const baru = masuk.filter((x) => !lama.includes(x));
  if (baru.length) tulisStor(kunci, [...lama, ...baru]);
  return baru.length;
}

export async function gabungFoto(foto: FotoEksport[] | undefined, utama: Record<string, string> | undefined) {
  const n = foto?.length ? await importFoto(foto) : 0;
  if (utama) {
    const kini = bacaStor<Record<string, string>>('foto-utama', {});
    const tambah = Object.fromEntries(Object.entries(utama).filter(([r]) => !kini[r]));
    if (Object.keys(tambah).length) tulisStor('foto-utama', { ...kini, ...tambah });
  }
  return n;
}

export interface PilihanSemua {
  resepi: boolean;
  simpanan: boolean;
  menu: boolean;
  senarai: boolean;
  nota: boolean;
  foto: boolean;
}

/** Terima pakej "semua data" mengikut pilihan. Pulangkan ringkasan untuk dipapar. */
export async function gabungSemua(p: Extract<Pakej, { jenis: 'semua' }>, pilih: PilihanSemua): Promise<string[]> {
  const hasil: string[] = [];
  if (pilih.resepi) hasil.push(`${gabungResepi(p.resepi)} resepi kita`);
  if (pilih.simpanan) hasil.push(`${gabungSet('kegemaran', p.kegemaran) + gabungSet('sudah-cuba', p.sudahCuba)} tanda simpanan / sudah cuba`);
  if (pilih.menu) hasil.push(`${gabungMenu(p.menu, 'gabung')} hidangan dalam menu`);
  if (pilih.senarai) hasil.push(`${gabungSenarai(p.senarai)} barang`);
  if (pilih.nota) {
    let n = 0;
    for (const [id, teks] of Object.entries(p.nota)) {
      const lama = bacaStor<string>('nota:' + id, '');
      if (!teks || lama.includes(teks)) continue;
      tulisStor('nota:' + id, lama ? `${lama}\n— ${teks}` : teks);
      n++;
    }
    hasil.push(`${n} nota`);
  }
  if (pilih.foto) hasil.push(`${await gabungFoto(p.foto, p.fotoUtama)} foto`);
  if (p.tarikhLahirBayi && !bacaStor<string>('tarikhLahirBayi', '')) tulisStor('tarikhLahirBayi', p.tarikhLahirBayi);
  return hasil;
}

// ---------- Bina pakej dari telefon ini ----------
function semuaNota(): Record<string, string> {
  const nota: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k?.startsWith('dapurkita:nota:')) continue;
    const id = k.slice('dapurkita:nota:'.length);
    const v = bacaStor<string>('nota:' + id, '');
    if (v.trim()) nota[id] = v;
  }
  return nota;
}

export async function pakejSemua(denganFoto: boolean): Promise<Pakej> {
  return bungkus({
    jenis: 'semua',
    resepi: bacaResepiSendiri(),
    kegemaran: bacaStor<string[]>('kegemaran', []),
    sudahCuba: bacaStor<string[]>('sudah-cuba', []),
    senarai: bacaStor<ItemSenarai[]>('senarai', []),
    menu: bacaStor<Menu>('menu', {}),
    nota: semuaNota(),
    fotoUtama: bacaStor<Record<string, string>>('foto-utama', {}),
    tarikhLahirBayi: bacaStor<string>('tarikhLahirBayi', '') || undefined,
    foto: denganFoto ? await eksportFoto() : undefined
  });
}

/** Pakej untuk satu resepi kita (dengan sehingga 3 foto jika dihantar sebagai fail). */
export async function pakejResepi(r: Resepi, denganFoto: boolean): Promise<Pakej> {
  const utama = bacaStor<Record<string, string>>('foto-utama', {})[r.id];
  return bungkus({
    jenis: 'resepi',
    resepi: [r],
    foto: denganFoto ? (await eksportFoto([r.id])).sort((a, b) => Number(b.id === utama) - Number(a.id === utama)).slice(0, 3) : undefined,
    fotoUtama: denganFoto && utama ? { [r.id]: utama } : undefined
  });
}
