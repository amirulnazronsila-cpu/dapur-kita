// Versi pukal: muat turun foto baharu (3 serentak) dan ambil semua kredit & lesen dalam satu permintaan API.
// Guna: NODE_USE_ENV_PROXY=1 node scripts/fetch-kredit-pukal.mjs — kemudian jalankan fetch-images.mjs untuk jana gambar.ts.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const H = { headers: { 'User-Agent': 'recipe-photo-tool/1.0' } };
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
async function ambil(url) {
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url, H);
    if (r.ok) return r;
    const w = Number(r.headers.get('retry-after')) || 10;
    console.error(r.status, 'tunggu', w);
    await tidur((w + 1) * 1000);
  }
  throw new Error('gagal ' + url);
}
const pilihan = JSON.parse(readFileSync('scripts/pilihan-foto.json', 'utf8'));
const rekod = JSON.parse(readFileSync('scripts/gambar.json', 'utf8'));
const baru = Object.entries(pilihan).filter(([id, p]) => rekod[id]?.fail !== p.fail || !rekod[id].lesen);
const giliran = [...baru];
await Promise.all([0, 1, 2].map(async () => {
  for (let x; (x = giliran.shift()); ) {
    const buf = Buffer.from(await (await ambil(x[1].thumb)).arrayBuffer());
    await sharp(buf).rotate().resize(960, 720, { fit: 'cover', position: 'attention' }).webp({ quality: 76 }).toFile(`public/img/${x[0]}.webp`);
  }
}));
console.log('foto', baru.length);
const bersih = (s = '') => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
for (let i = 0; i < baru.length; i += 50) {
  const kump = baru.slice(i, i + 50);
  const u = new URL('https://commons.wikimedia.org/w/api.php');
  u.search = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', prop: 'imageinfo', iiprop: 'extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName', titles: kump.map(([, p]) => p.fail).join('|') });
  const q = (await (await ambil(u)).json()).query;
  const nama = new Map((q.normalized ?? []).map((n) => [n.from, n.to]));
  for (const [id, p] of kump) {
    const m = q.pages.find((x) => x.title === (nama.get(p.fail) ?? p.fail).normalize('NFC') || x.title === (nama.get(p.fail) ?? p.fail))?.imageinfo?.[0]?.extmetadata;
    const s = bersih(m?.LicenseShortName?.value);
    rekod[id] = { fail: p.fail, src: `img/${id}.webp`, kredit: bersih(m?.Artist?.value).slice(0, 80) || 'Tidak dinyatakan', lesen: /^public domain$/i.test(s) ? 'Domain awam' : /^CC0/i.test(s) ? 'CC0' : s, sumber: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.fail.replace(/ /g, '_')).replace(/%3A/, ':')}` };
    console.log(id, '|', rekod[id].kredit, '|', rekod[id].lesen);
  }
}
writeFileSync('scripts/gambar.json', JSON.stringify(rekod, null, 2));
