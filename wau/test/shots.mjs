// Pictures of every screen, for looking at. node test/shots.mjs <folder> [names…]
import { visit, DAY, end } from './kit.mjs';
const out = process.argv[2], only = process.argv.slice(3);
const ON = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true } } };
const S = {
  first: { data: {} }, morning: { data: ON }, dawn: { data: ON, time: '2026-12-22T06:25:00+08:00' }, noon: { data: ON, time: '2026-12-22T13:05:00+08:00' }, evening: { data: ON, time: '2026-12-22T17:40:00+08:00' }, night: { data: ON, time: '2026-12-22T20:30:00+08:00', dark: true },
  tasks: { data: ON, hash: '#tasks' }, notes: { data: ON, hash: '#notes' }, goals: { data: ON, hash: '#goals' }, goalsD: { data: ON, hash: '#goals', dark: true, time: '2026-12-22T20:30:00+08:00' },
  wide: { data: ON, width: 1280, height: 860 }, wideN: { data: ON, width: 1280, height: 860, dark: true, time: '2026-12-22T20:30:00+08:00', lang: 'en' }, wideT: { data: ON, width: 1280, height: 860, hash: '#tasks', lang: 'en' }, wideNo: { data: ON, width: 1280, height: 860, hash: '#notes' }, wideG: { data: ON, width: 1280, height: 860, hash: '#goals' },
  reply: { data: ON, go: async (p) => { await p.click('.mail .pill.on'); await p.waitForTimeout(700); } }, chat: { data: ON, go: async (p) => { await p.click('text=Balas WhatsApp'); await p.fill('#ch-who', 'Hafiz'); await p.fill('#ch-msg', 'Jadi ke bola petang ni?'); await p.click('text=Tulis balasan'); await p.waitForTimeout(700); } },
  cap: { data: ON, go: async (p) => { await p.click('.catch'); await p.waitForTimeout(200); } }, sorted: { data: ON, go: async (p) => { await p.click('.catch'); await p.fill('#cap-text', 'esok hantar RPH'); await p.click('text=Asingkan >> nth=-1'); await p.waitForTimeout(400); } },
  set: { data: ON, go: async (p) => { await p.click('#setbtn'); await p.click('text=Semak sambungan'); await p.waitForTimeout(300); } }, edit: { data: ON, hash: '#tasks', go: async (p) => { await p.click('.rows .row >> nth=0'); await p.waitForTimeout(300); } },
  tablet: { data: ON, width: 720, height: 1000 }, small: { data: ON, width: 360, height: 700, lang: 'en' }, busy: { data: ON, think: 4000 },
};
for (const [n, o] of Object.entries(S)) {
  if (only.length && !only.includes(n)) continue;
  const p = await visit(o); if (o.go) await o.go(p); await p.waitForTimeout(200);
  await p.screenshot({ path: `${out}/${n}.png` });
  if (!o.go && !o.width) await p.screenshot({ path: `${out}/${n}-full.png`, fullPage: true });
  if (p.errors.length) console.log(n, p.errors);
}
await end();
