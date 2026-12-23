// Pictures of every screen, for looking at. node test/shots.mjs <folder> [names…]
import { visit, DAY, end } from './kit.mjs';
const out = process.argv[2], only = process.argv.slice(3);
const ON = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true } } };
const MAILED = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true, mail: true } } }, DONE = { go: async (p) => { await p.waitForTimeout(900); }, full: true };
const AUTO = { me: { name: 'Mira', on: true, auto: true, lang: 'ms', sched: { id: 'x', at: '06:00', on: true }, remind: { on: true, lead: 10 } } }, SET = { go: async (p) => { await p.waitForTimeout(500); await p.click('#setbtn'); await p.waitForTimeout(300); } };
const S = {
  self: { data: { ...ON, prefs: { me: { sched: { id: 'x', at: '06:00', on: true } } }, days: { '2026-12-22': { date: '2026-12-22', at: '05:52', by: 'auto', say: { ms: 'Puan Rohani menunggu jawapan sebelum tengah hari esok. Mesyuarat panitia pukul 2.30 petang.', en: 'Puan Rohani needs an answer before noon tomorrow. The panel meets at 2.30 pm.' }, mail: [], rest: 4, missing: [], events: [] } } } },
  auto: { data: { ...ON, prefs: AUTO }, ...SET }, autoD: { data: { ...ON, prefs: AUTO }, ...SET, dark: true, lang: 'en', time: '2026-12-22T20:30:00+08:00' }, autoW: { data: { ...ON, prefs: AUTO }, ...SET, width: 1280, height: 860 }, rings: { data: { ...ON, prefs: AUTO } }, soon: { data: { ...ON, prefs: AUTO }, time: '2026-12-22T05:30:00+08:00' }, leadEdit: { data: { ...ON, prefs: AUTO }, go: async (p) => { await p.click('.rows .row >> nth=1'); await p.waitForTimeout(300); } },
  first: { data: {} }, morning: { data: ON }, dawn: { data: ON, time: '2026-12-22T06:25:00+08:00' }, noon: { data: ON, time: '2026-12-22T13:05:00+08:00' }, evening: { data: ON, time: '2026-12-22T17:40:00+08:00' }, night: { data: ON, time: '2026-12-22T20:30:00+08:00', dark: true },
  tasks: { data: ON, hash: '#tasks' }, notes: { data: ON, hash: '#notes' }, goals: { data: ON, hash: '#goals' }, goalsD: { data: ON, hash: '#goals', dark: true, time: '2026-12-22T20:30:00+08:00' },
  wide: { data: ON, width: 1280, height: 860 }, wideN: { data: ON, width: 1280, height: 860, dark: true, time: '2026-12-22T20:30:00+08:00', lang: 'en' }, wideT: { data: ON, width: 1280, height: 860, hash: '#tasks', lang: 'en' }, wideNo: { data: ON, width: 1280, height: 860, hash: '#notes' }, wideG: { data: ON, width: 1280, height: 860, hash: '#goals' },
  reply: { data: ON, go: async (p) => { await p.click('.mail .pill.on'); await p.waitForTimeout(700); } }, chat: { data: ON, go: async (p) => { await p.click('text=Balas WhatsApp'); await p.fill('#ch-who', 'Hafiz'); await p.fill('#ch-msg', 'Jadi ke bola petang ni?'); await p.click('text=Tulis balasan'); await p.waitForTimeout(700); } },
  cap: { data: ON, go: async (p) => { await p.click('.catch'); await p.waitForTimeout(200); } }, sorted: { data: ON, go: async (p) => { await p.click('.catch'); await p.fill('#cap-text', 'esok hantar RPH'); await p.click('text=Asingkan >> nth=-1'); await p.waitForTimeout(400); } },
  set: { data: ON, go: async (p) => { await p.click('#setbtn'); await p.click('text=Semak sambungan'); await p.waitForTimeout(300); } }, edit: { data: ON, hash: '#tasks', go: async (p) => { await p.click('.rows .row >> nth=0'); await p.waitForTimeout(300); } },
  mailSet: { data: ON, hash: '#mail' }, mail: { data: MAILED, hash: '#mail', ...DONE }, mailGo: { data: MAILED, hash: '#mail', go: async (p) => { await p.waitForTimeout(700); await p.click('.pile[data-pile=go]'); await p.waitForTimeout(500); } }, mailD: { data: MAILED, hash: '#mail', dark: true, lang: 'en', time: '2026-12-22T20:30:00+08:00', ...DONE },
  mailW: { data: MAILED, hash: '#mail', width: 1280, height: 860, go: async (p) => { await p.waitForTimeout(700); await p.click('.mopen >> nth=1'); await p.waitForTimeout(500); } }, mailWG: { data: MAILED, hash: '#mail', width: 1280, height: 860, lang: 'en', time: '2026-12-22T17:40:00+08:00', go: async (p) => { await p.waitForTimeout(700); await p.click('.pile[data-pile=go]'); await p.waitForTimeout(400); } },
  mailRead: { data: MAILED, hash: '#mail', go: async (p) => { await p.waitForTimeout(700); await p.click('.mopen >> nth=0'); await p.waitForTimeout(500); } }, mailRun: { data: MAILED, hash: '#mail', go: async (p) => { await p.waitForTimeout(700); await p.click('.mbar .go'); await p.waitForTimeout(1200); } },
  mailHalf: { data: MAILED, hash: '#mail', go: async (p) => { await p.waitForTimeout(700); await p.click('.pile[data-pile=go]'); await p.click('.mbar .red'); await p.waitForTimeout(3200); } }, mailEmpty: { data: MAILED, tidy: 3, hash: '#mail', go: async (p) => { await p.waitForTimeout(700); while (await p.locator('.mopen').count()) { await p.locator('.mrow .round.archive').first().click(); await p.waitForTimeout(600); } await p.waitForTimeout(1200); } },
  mailNew: { data: MAILED, hash: '#mail', go: async (p) => { await p.waitForTimeout(700); await p.click('.mhead .round'); await p.fill('#nm-to', 'razak@sekolah.example'); await p.fill('#nm-want', 'minta Encik Razak pinjamkan dewan Jumaat 2 hingga 4'); await p.click('dialog >> text=Tulis draf'); await p.waitForTimeout(700); } },
  mailSort: { data: MAILED, hash: '#mail', slow: 90, go: async (p) => { await p.waitForTimeout(500); } },
  tablet: { data: ON, width: 720, height: 1000 }, small: { data: ON, width: 360, height: 700, lang: 'en' }, busy: { data: ON, think: 4000 },
};
for (const [n, o] of Object.entries(S)) {
  if (only.length && !only.includes(n)) continue;
  const p = await visit(o); if (o.go) await o.go(p); await p.waitForTimeout(200);
  await p.screenshot({ path: `${out}/${n}.png` });
  if ((!o.go || o.full) && !o.width) await p.screenshot({ path: `${out}/${n}-full.png`, fullPage: true });
  if (p.errors.length) console.log(n, p.errors);
}
await end();
