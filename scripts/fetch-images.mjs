// Muat turun foto pilihan (gambar kecil 960px) dari Wikimedia Commons, tukar ke WebP,
// ambil nama jurugambar & lesen dari halaman fail, dan jana src/data/gambar.ts.
// Guna: NODE_USE_ENV_PROXY=1 node scripts/fetch-images.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const UA = 'DapurKitaFamilyRecipeApp/0.1 (private, non-commercial)';
const pilihan = JSON.parse(readFileSync('scripts/pilihan-foto.json', 'utf8'));
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const bersih = (s = '') =>
  s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

async function ambil(url) {
  for (let cuba = 0; cuba < 6; cuba++) {
    await tidur(1500 + cuba * 8000);
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    console.error('cuba lagi', r.status);
  }
  throw new Error('gagal ' + url);
}

mkdirSync('public/img', { recursive: true });
const rekod = existsSync('scripts/gambar.json') ? JSON.parse(readFileSync('scripts/gambar.json', 'utf8')) : {};

for (const [id, p] of Object.entries(pilihan)) {
  const out = `public/img/${id}.webp`;
  const sedia = rekod[id]?.fail === p.fail && existsSync(out);
  if (sedia && rekod[id].lesen) continue;
  if (!sedia) {
    const buf = Buffer.from(await (await ambil(p.thumb)).arrayBuffer());
    await sharp(buf).rotate().resize(960, 720, { fit: 'cover', position: 'attention' }).webp({ quality: 76 }).toFile(out);
  }
  const laman = `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.fail.replace(/ /g, '_')).replace(/%3A/, ':')}`;
  const html = await (await ambil(laman)).text();
  const teks = bersih(html.slice(html.indexOf('id="Summary"'))).replace(/&#\d+;/g, ' ');
  const lesenTeks = teks.slice(teks.indexOf('Licensing'), teks.indexOf('Licensing') + 1500);
  const by = lesenTeks.match(/Attribution(-ShareAlike)? (\d\.\d)/);
  const lesen = by
    ? `CC BY${by[1] ? '-SA' : ''} ${by[2]}`
    : /CC0|Public Domain Dedication/i.test(lesenTeks) ? 'CC0' : /public domain/i.test(lesenTeks) ? 'Domain awam' : '';
  const aut = teks.match(/ Author (.+?) (Licensing|Permission|Other versions|Camera location|Attribution)/)?.[1];
  rekod[id] = { fail: p.fail, src: `img/${id}.webp`, kredit: bersih(aut).slice(0, 80) || 'Tidak dinyatakan', lesen, sumber: laman };
  console.log('foto', id, '|', rekod[id].kredit, '|', lesen);
  writeFileSync('scripts/gambar.json', JSON.stringify(rekod, null, 2));
}

const ts = `// Dijana oleh scripts/fetch-images.mjs — jangan ubah dengan tangan.
// Semua foto ialah gambar sebenar dari Wikimedia Commons (lesen bebas).
import type { Gambar } from './types';

export const GAMBAR: Record<string, Gambar> = ${JSON.stringify(
  Object.fromEntries(Object.entries(rekod).map(([id, { fail, ...g }]) => [id, g])),
  null,
  2
)};
`;
writeFileSync('src/data/gambar.ts', ts);
console.log('siap', Object.keys(rekod).length);
