// Cari calon foto sebenar di Wikimedia Commons (halaman carian HTML) dan buat helaian kenalan.
// Guna: NODE_USE_ENV_PROXY=1 node scripts/cari-foto.mjs <folder-output> [id...]
import sharp from 'sharp';
import { writeFileSync, existsSync, readFileSync } from 'node:fs';

const OUT = process.argv[2];
const HANYA = process.argv.slice(3);
const UA = 'DapurKitaFamilyRecipeApp/0.1 (private, non-commercial)';
export const CARIAN = {
  'nasi-lemak': ['nasi lemak'],
  'ayam-masak-merah': ['ayam masak merah'],
  'rendang-daging': ['rendang daging', 'beef rendang'],
  'asam-pedas-ikan': ['asam pedas ikan', 'asam pedas'],
  'sayur-lemak-labu': ['sayur lemak labu', 'gulai labu', 'masak lemak labu'],
  'nasi-goreng-kampung': ['nasi goreng kampung', 'nasi goreng ikan bilis'],
  'ikan-goreng-kunyit': ['ikan goreng', 'ikan kembung goreng', 'fried fish turmeric'],
  'sup-ayam': ['sup ayam'],
  'sup-ikan-haruan': ['sup ikan', 'clear fish soup', 'sup ikan haruan'],
  'ayam-masak-halia': ['ayam masak halia', 'ginger chicken'],
  'puri-labu': ['pumpkin puree', 'mashed pumpkin', 'baby food puree'],
  'bubur-nasi-ayam-labu': ['bubur ayam', 'chicken porridge'],
  'nuget-ayam': ['homemade chicken nuggets', 'chicken nuggets'],
  'puri-ubi-keledek': ['sweet potato puree', 'mashed sweet potato'],
  'puri-epal': ['apple puree', 'applesauce'],
  'puri-avokado-pisang': ['mashed avocado', 'avocado banana'],
  'bubur-nasi-pertama': ['plain rice porridge', 'congee plain', 'bubur nasi'],
  'bubur-ikan-bayam': ['fish porridge', 'fish congee'],
  'lenyek-kentang-ayam': ['mashed potatoes carrots', 'mashed potato'],
  'pancake-pisang': ['banana pancakes', 'banana oat pancakes'],
  'telur-dadar-sayur': ['telur dadar', 'vegetable omelette'],
  'mi-sup-ayam': ['mee sup ayam', 'chicken noodle soup'],
  'sup-bebola-ayam': ['chicken meatball soup', 'meatball soup'],
  'muffin-pisang': ['banana muffins', 'banana muffin'],
  'sandwich-telur': ['egg mayonnaise sandwich', 'egg salad sandwich'],
  'bihun-goreng-anak': ['bihun goreng', 'fried rice vermicelli'],
  'ayam-goreng-madu': ['honey chicken', 'honey garlic chicken', 'ayam goreng madu'],
  'seri-muka': ['kuih seri muka', 'seri muka', 'kuih salat'],
  'kuih-lapis': ['kuih lapis', 'kue lapis'],
  'onde-onde': ['onde-onde', 'klepon'],
  'kuih-ketayap': ['kuih ketayap', 'kuih dadar', 'dadar gulung'],
  'cucur-udang': ['cucur udang', 'prawn fritters'],
  'bingka-ubi-kayu': ['bingka ubi', 'kuih bingka', 'cassava cake'],
  'karipap-kentang': ['karipap', 'curry puff'],
  'apam-balik': ['apam balik', 'martabak manis', 'terang bulan'],
  'bubur-kacang-hijau': ['bubur kacang hijau', 'mung bean porridge'],
  'pengat-pisang': ['pengat pisang', 'kolak pisang'],
  'sago-gula-melaka': ['sagu gula melaka', 'gula melaka sago', 'sago pudding gula melaka', 'sago pudding'],
  'bubur-cha-cha': ['bubur cha cha', 'bubur caca'],
  'puding-roti': ['bread pudding', 'bread and butter pudding'],
  'kek-batik': ['kek batik', 'chocolate biscuit cake'],
  'ikan-kukus-halia': ['steamed fish ginger', 'ikan kukus', 'steamed fish'],
  'ikan-bakar-kunyit': ['ikan bakar', 'grilled fish turmeric', 'grilled fish'],
  'ikan-masak-kicap-halia': ['ikan masak kicap', 'fish in soy sauce', 'braised fish ginger'],
  'sup-daging-lada-hitam': ['sup daging', 'sup tulang', 'beef soup'],
  'hati-ayam-kicap': ['chicken livers onions', 'sauteed chicken livers', 'hati ayam kecap'],
  'bayam-masak-air': ['sayur bening bayam', 'sayur bening', 'spinach soup'],
  'sawi-tumis-halia': ['sawi tumis', 'stir fried choy sum', 'stir fried greens garlic'],
  'telur-dadar-halia': ['omelette spring onion', 'telur dadar', 'scallion omelette'],
  'bubur-nasi-ikan-halia': ['fish porridge', 'fish congee ginger', 'sliced fish congee'],
  'air-halia-kurma': ['ginger tea', 'air halia', 'ginger drink'],
  'sup-sayur-campur': ['sayur sop', 'sop sayur', 'vegetable soup', 'cabbage carrot soup'],
  'roti-canai': ['roti canai', 'roti prata', 'roti canai dhal'],
  'kuah-dal': ['dal fry', 'yellow dal', 'parippu curry', 'dhal'],
  'kari-ayam-mamak': ['kari ayam', 'malaysian chicken curry', 'chicken curry potato'],
  'kurma-ayam': ['kurma ayam', 'chicken korma', 'korma'],
  'mi-goreng-mamak': ['mee goreng mamak', 'mee goreng', 'mi goreng'],
  'nasi-briyani-ayam': ['nasi briyani', 'chicken biryani', 'biryani'],
  'murtabak-ayam': ['murtabak', 'martabak telur', 'mutabbaq'],
  'thosai': ['thosai', 'dosa chutney', 'plain dosa'],
  'capati': ['chapati', 'chapatti', 'roti chapati'],
  'kari-kepala-ikan': ['fish head curry', 'kari kepala ikan', 'fish curry'],
  'rojak-mamak': ['rojak mamak', 'pasembur', 'mamak rojak'],
  'teh-tarik': ['teh tarik', 'pulled tea'],
  'nasi-ayam-hainan': ['hainanese chicken rice', 'nasi ayam hainan', 'chicken rice'],
  'char-kuey-teow': ['char kuey teow halal', 'char kway teow prawns', 'char kway teow'],
  'kuey-teow-sup-ayam': ['ipoh hor fun', 'chicken hor fun', 'hor fun'],
  'siu-mai-ayam': ['chicken siu mai', 'chicken shumai', 'halal dim sum', 'siu mai'],
  'pau-ayam': ['steamed chicken bun', 'chinese steamed buns', 'baozi'],
  'ayam-kung-pao': ['kung pao chicken', 'gong bao chicken'],
  'sup-wantan': ['chicken wonton soup', 'wonton soup'],
  'nasi-goreng-cina': ['egg fried rice', 'yangzhou fried rice', 'chinese fried rice'],
  'ayam-masam-manis': ['sweet and sour chicken', 'ayam asam manis'],
  'yong-tau-foo': ['yong tau foo', 'yong tau fu'],
  'sayur-campur-sos-tiram': ['stir fried mixed vegetables', 'chop suey vegetables', 'stir-fried broccoli'],
  'telur-tomato': ['tomato egg stir fry', 'stir-fried tomato and scrambled eggs', 'tomato and egg'],
  'cendol': ['cendol', 'chendol'],
  'agar-agar-santan': ['agar-agar gula melaka', 'coconut agar agar', 'agar-agar dessert', 'kuih agar-agar', 'jelly dessert coconut']
};
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
async function ambil(url) {
  for (let cuba = 0; cuba < 5; cuba++) {
    await tidur(1200 + cuba * 8000);
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r;
    console.error('cuba lagi', r.status, String(url).slice(0, 90));
  }
  throw new Error('gagal ' + url);
}

const FAIL = `${OUT}/calon.json`;
const semua = existsSync(FAIL) ? JSON.parse(readFileSync(FAIL, 'utf8')) : {};
for (const [id, qs] of Object.entries(CARIAN)) {
  if (HANYA.length ? !HANYA.includes(id) : semua[id]?.length) continue;
  const calon = [];
  for (const q of qs) {
    if (calon.length >= 8) break;
    const u = `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(q)}&title=Special:Search&ns6=1&fulltext=1&limit=40`;
    let html = '';
    for (let k = 0; k < 5; k++) {
      html = await (await ambil(u)).text();
      if (!html.includes('too busy')) break;
      console.error('carian sibuk, tunggu', q);
      await tidur(20000);
    }
    const m = html.matchAll(/thumb\.wikimedia\.org\/wikipedia\/commons\/thumb\/([0-9a-f])\/([0-9a-f]{2})\/([^/"?]+)\//g);
    for (const [, a, ab, nama] of m) {
      if (!/\.(jpe?g)$/i.test(nama) || calon.some((c) => c.nama === nama)) continue;
      calon.push({ nama, thumb: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${a}/${ab}/${nama}/330px-${nama}`, asal: `https://upload.wikimedia.org/wikipedia/commons/${a}/${ab}/${nama}`, fail: 'File:' + decodeURIComponent(nama).replace(/_/g, ' ') });
      if (calon.length >= 8) break;
    }
  }
  const tiles = [];
  for (const [i, c] of calon.entries()) {
    try {
      const buf = Buffer.from(await (await ambil(c.thumb)).arrayBuffer());
      const meta = await sharp(buf).metadata();
      c.w = meta.width; c.h = meta.height;
      const img = await sharp(buf).rotate().resize(300, 225, { fit: 'cover' }).toBuffer();
      const label = Buffer.from(`<svg width="300" height="225"><rect width="44" height="34" fill="#000"/><text x="10" y="25" font-size="22" fill="#fff" font-family="sans-serif">${i}</text></svg>`);
      tiles.push({ input: await sharp(img).composite([{ input: label }]).toBuffer(), left: (i % 4) * 304, top: Math.floor(i / 4) * 229 });
    } catch (e) { console.error(id, i, e.message); }
  }
  semua[id] = calon;
  if (tiles.length) await sharp({ create: { width: 1212, height: 454, channels: 3, background: '#fff' } }).composite(tiles).jpeg({ quality: 72 }).toFile(`${OUT}/${id}.jpg`);
  console.log(id, calon.length, calon.map((c) => c.nama.slice(0, 50)).join(' | '));
  writeFileSync(FAIL, JSON.stringify(semua, null, 2));
}
