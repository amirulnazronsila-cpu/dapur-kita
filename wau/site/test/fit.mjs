// Every screen of the website at every size, both languages, light and dark, with and without a phone's clock over it.
// node test/fit.mjs [path to axe.min.js] [part/of]
import { serve, phone, enter, fill, end, DAY, WEEK, WROTE, SUNDAY, LINK, PASS } from './kit.mjs';
import { BRIEF } from './brief.mjs';
import { measure } from '../../test/measure.mjs';
const AXE = process.argv[2], [PART, OF] = (process.argv[3] || '1/1').split('/').map(Number), jobs = [];
const SIZES = [[320, 568, 'ms', false], [375, 667, 'en', true], [390, 844, 'ms', false], [430, 932, 'en', false], [768, 1024, 'ms', true], [900, 700, 'en', false], [1280, 800, 'ms', false]];
const LONG = { ...DAY, tasks: { ...DAY.tasks, z: { ...DAY.tasks.a, title: 'Sediakan laporan kewangan kokurikulum sekolah rendah serta lampiran-lampirannya untuk mesyuarat PIBG' } } }, SET = '#setbtn';
const S = {
  doorNew: { door: true }, doorBack: { door: true, back: true }, doorShut: { door: true, shut: true }, doorWrong: { door: true, back: true, wrong: true },
  empty: { data: {} }, today: {}, long: { data: LONG }, brief: { brief: true }, tasks: { hash: 'tasks' }, notes: { hash: 'notes' }, goals: { hash: 'goals' }, week: { hash: 'week' }, sunday: { hash: 'week', data: WEEK, time: SUNDAY, wrote: true },
  offline: { off: true }, offTasks: { off: true, hash: 'tasks' }, capture: { sel: ['.catch, .top .go >> visible=true'] }, settings: { sel: [SET] }, feed: { sel: [SET, '.feedrow .pill'] }, key: { sel: [SET, '.feedrow .pill', '.sbody .go.red'] }, pass: { sel: [SET, '.acc .pill'] }, place: { sel: [SET, '.placerow'] }, placeOther: { sel: [SET, '.placerow', 'dialog .seg [aria-pressed=false]'] },
};
for (const [width, height, lang, dark] of SIZES) for (const [n, o] of Object.entries(S)) jobs.push({ width, height, lang, dark, n, ...o });
for (const T of ['00:20', '06:25', '08:10', '13:05', '17:40', '20:30', '23:30']) for (const width of [360, 1280]) for (const hash of ['', 'tasks', 'week']) jobs.push({ width, height: 800, lang: width === 360 ? 'ms' : 'en', n: 'hour ' + hash, hash, time: `2026-12-22T${T}:00+08:00` });
const mine = jobs.filter((_, i) => i % OF === PART - 1), n = mine.length; let bad = 0;
const next = async () => { for (let j; (j = mine.shift());) {
  const site = await serve(), app = j.width < 700; if (!j.shut) await fill(site, j.data || DAY);
  if (j.brief) await fill(site, { days: { '2026-12-22': BRIEF } }); if (j.wrote) await fill(site, { weeks: { '2026-12-21': WROTE } });
  if (j.back) { const r = await fetch(site.url + '/api/claim', { method: 'POST', headers: { origin: site.url, 'content-type': 'application/json' }, body: JSON.stringify({ token: LINK, pass: PASS }) }); if (!r.ok) throw Error('claim'); }
  const p = await phone(site, { ...j, app, hash: j.shut || j.back ? '' : '#mula=' + LINK });
  if (j.wrong) { await p.fill('#door-pass', 'teka sahaja'); await p.click('.gate .go'); await p.waitForSelector('.gate .warn:not([hidden])'); }
  if (!j.door) { await enter(p); if (j.hash) { await p.evaluate((v) => { location.hash = v; }, j.hash); await p.waitForTimeout(350); } }
  if (j.off) { site.down = true; await p.evaluate(() => wauHome.sync()); await p.waitForSelector('.apart.slim', { state: 'attached', timeout: 3000 }).catch(() => {}); }
  for (const x of j.sel || []) { await p.locator(x).first().click(); await p.waitForTimeout(450); }
  const out = await measure(p, AXE);
  if (app && !j.door) out.push(...await p.evaluate(() => { const r = [], b = document.querySelector('.bar .brand').getBoundingClientRect(), t = document.querySelector('.tabs').getBoundingClientRect(); if (b.top < 58) r.push("the name is under the phone's clock"); if (Math.abs(t.bottom - innerHeight) > 1) r.push('the tabs do not reach the bottom'); const d = document.querySelector('dialog[open]'); if (d && d.getBoundingClientRect().top < 58) r.push("the sheet is under the phone's clock " + Math.round(d.getBoundingClientRect().top)); return r; }));
  if (out.length || p.errors.length) { bad++; console.log(`${j.width} ${j.lang} ${j.n} ${j.time?.slice(11, 16) || ''}`, out.concat(p.errors)); }
  await p.context().close(); site.close();
} };
await Promise.all(Array.from({ length: 5 }, next)); await end(); console.log(bad ? `${bad} of ${n} need work` : `all ${n} fit`); process.exit(bad ? 1 : 0);
