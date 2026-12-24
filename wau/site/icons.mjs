// Draws the kite icon in the sizes a phone and a computer ask for. Run again only when js/icon.js changes: node icons.mjs
import { createRequire } from 'node:module';
import { writeFile, mkdir } from 'node:fs/promises';
import { iconSvg } from '../js/icon.js';
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), here = new URL('icons/', import.meta.url);
await mkdir(here, { recursive: true });
for (const [name, size, o] of [['icon-180', 180, {}], ['icon-192', 192, { round: true }], ['icon-512', 512, { round: true }], ['icon-full-512', 512, {}], ['icon-64', 64, { round: true, tiny: true }]]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>*{margin:0}svg{display:block}</style>${iconSvg({ size, ...o })}`);
  await writeFile(new URL(name + '.png', here), await p.screenshot({ omitBackground: !!o.round })); await p.close();
}
await b.close();
