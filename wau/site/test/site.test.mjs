// What a person does on Wau's own website, step by step. node test/site.test.mjs [part/of]
import assert from 'node:assert/strict';
import { serve, phone, enter, fill, end, DAY, WEEK, SUNDAY, LINK, PASS } from './kit.mjs';
import { BRIEF } from './brief.mjs';
const [PART, OF] = (process.argv[2] || '1/1').split('/').map(Number), T = [];
const step = (name, f) => T.push([name, f]), START = { hash: '#mula=' + LINK }, sync = (p) => p.evaluate(() => wauHome.sync()), text = (p, s = 'body') => p.locator(s).first().innerText();
const items = (site) => JSON.parse(JSON.stringify(site.env.home.q('SELECT l, id, d FROM items'))).map((x) => ({ ...x, d: x.d && JSON.parse(x.d) }));
const ready = async (data = DAY, o = {}) => { const site = await serve(); await fill(site, data); const p = await phone(site, { ...START, ...o }); await enter(p); return [site, p]; };

step('the first visit: link, password, an empty sky, and the first things written down', async () => {
  const site = await serve(), p = await phone(site, START); assert.equal(new URL(p.url()).hash, '', 'the link does not stay in the address');
  assert.match(await text(p, '#hi'), /Ini Wau anda/); await p.fill('#door-pass', 'pendek'); await p.click('.gate .go'); await p.waitForSelector('.gate .warn:not([hidden])'); assert.match(await text(p, '.gate .warn'), /Terlalu pendek/);
  await enter(p); assert.match(await text(p, '#view'), /Apa yang ada dalam fikiran anda/); assert.equal(await p.locator('#mailbtn').isVisible(), false);
  await p.click('.setup .go.red'); await p.fill('#cap-text', 'esok 10 pagi hantar RPH\nbayar bil Jumaat\nnota: saiz kasut Adik 37\nmatlamat: lari 5 km'); await p.click('dialog .foot .go'); await p.waitForSelector('.found li');
  assert.deepEqual(await p.locator('.found select').evaluateAll((a) => a.map((x) => x.value)), ['task', 'task', 'note', 'goal']); await p.click('dialog .foot .go.red'); await p.waitForTimeout(500);
  const all = items(site), by = (l) => all.filter((x) => x.l === l).map((x) => x.d); assert.equal(by('tasks').length, 2); assert.deepEqual(by('tasks').map((x) => [x.due, x.time]).sort(), [['2026-12-23', '10:00'], ['2026-12-25', null]]); assert.match(by('notes')[0].text, /^Saiz kasut Adik 37/); assert.match(by('goals')[0].title, /lari 5 km/i); return [site, p];
});
step('two devices see the same things', async () => {
  const [site, p] = await ready(), q = await phone(site, { width: 1280, height: 800, app: false }); assert.match(await text(q, '#hi'), /Selamat kembali/); await enter(q);
  await q.evaluate(() => { location.hash = 'tasks'; }); await q.fill('#quick', 'Beli ubat gigi'); await q.keyboard.press('Enter'); await q.waitForTimeout(400);
  await sync(p); await p.evaluate(() => { location.hash = 'tasks'; }); await p.waitForTimeout(300); assert.match(await text(p, '#view'), /Beli ubat gigi/); return [site, p, q];
});
step('without a signal everything still opens and is sent later', async () => {
  const [site, p] = await ready(); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.context().setOffline(true); site.down = true;
  await p.reload(); await p.waitForSelector('#tabs a'); await p.waitForTimeout(700); assert.match(await text(p, '#view'), /Senarai hari ini/); assert.match(await text(p, '#view'), /Telefon klinik gigi/);
  await p.evaluate(() => { location.hash = 'tasks'; }); await p.waitForSelector('.apart.slim'); assert.match(await text(p, '.apart.slim'), /Tiada talian/);
  await p.fill('#quick', 'Tulis tanpa talian esok'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); assert.match(await text(p, '#view'), /Tulis tanpa talian/); assert.ok(!items(site).some((x) => /tanpa talian/.test(x.d?.title)));
  await p.reload(); await p.waitForSelector('#tabs a'); await p.waitForTimeout(500); assert.match(await text(p, '#view'), /Tulis tanpa talian/, 'still there after closing and opening');
  site.down = false; await p.context().setOffline(false); await sync(p); await p.waitForTimeout(400); assert.ok(items(site).some((x) => /tanpa talian/.test(x.d?.title))); assert.equal(await p.locator('.apart.slim').count(), 0); return [site, p];
});
step('something changed on two devices at once: the last one written stays, nothing disappears', async () => {
  const [site, p] = await ready(); site.down = true; await p.evaluate(() => wauHome.use('db').then((d) => d.collection('x/tasks').doc('a').set({ title: 'Dari telefon', area: 'work', done: false, created: 1 }))).catch(() => {});
  site.env.home.write({ ops: [{ l: 'tasks', id: 'a', d: { title: 'Dari komputer', area: 'work', done: false, created: 1 } }, { l: 'tasks', id: 'baru', d: { title: 'Baharu', area: 'me', done: false, created: 2 } }] });
  site.down = false; await sync(p); await p.waitForTimeout(300); const n = Object.fromEntries(items(site).map((x) => [x.id, x.d])); assert.equal(n.a.title, 'Dari telefon'); assert.equal(n.baru.title, 'Baharu'); assert.match(JSON.stringify(await p.evaluate(() => wauHome.copy().tasks)), /Baharu/); return [site, p];
});
step('the key is made, the briefing arrives, and it can be acted on', async () => {
  const [site, p] = await ready(); await p.click('#setbtn'); await p.click('.feedrow .pill'); await p.click('.sbody .go.red'); const key = await p.inputValue('#feed-key'); assert.match(key, /^wau_\w{40}$/); await p.click('.copyrow .go'); assert.equal(await p.evaluate(() => navigator.clipboard.readText()), key);
  const H = { authorization: 'Bearer ' + key, 'content-type': 'application/json' }; let r = await fetch(site.url + '/api/claude?day=2026-12-22', { headers: H }); assert.equal(r.status, 200); assert.ok((await r.json()).tasks.length > 3);
  r = await fetch(site.url + '/api/claude/day/2026-12-22', { method: 'PUT', headers: H, body: JSON.stringify(BRIEF) }); assert.equal(r.status, 200); await p.keyboard.press('Escape'); await sync(p); await p.waitForTimeout(400);
  assert.match(await text(p, '.say'), /Pagi ini agak lapang/); assert.match(await text(p, '#view'), /Puan Rohani/); assert.equal(await p.locator('a.pill.on:has-text("Balas di Gmail")').first().getAttribute('href'), 'https://mail.google.com/mail/u/0/#inbox/t1'); assert.ok(await p.locator('.kite:has-text("2:30")').count());
  await p.locator('.pill:has-text("Jadikan tugasan")').first().click(); await p.waitForTimeout(300); if (await p.locator('dialog[open] .foot .go').count()) { await p.locator('dialog[open] .foot .go').last().click(); await p.waitForTimeout(400); }
  assert.ok(items(site).some((x) => x.l === 'tasks' && !DAY.tasks[x.id]), 'a task was made from the email'); r = await fetch(site.url + '/api/claude/day/2026-12-22', { method: 'PUT', headers: H, body: JSON.stringify(BRIEF) }); assert.ok(items(site).find((x) => x.l === 'days').d.mail.some((m) => m.state), 'what was done stays done when it is written again');
  await p.click('#setbtn'); assert.match(await text(p, '.feedrow'), /Kali terakhir diterima/); await p.click('.feedrow .pill'); await p.locator('.sbody .link').click(); await p.waitForTimeout(300); assert.equal((await fetch(site.url + '/api/claude', { headers: H })).status, 401); return [site, p];
});
step('nothing from an email can run as code', async () => {
  const [site, p] = await ready(), bad = '<img src=x onerror="window.HACKED=1"><script>window.HACKED=1</script>'; await fill(site, { days: { '2026-12-22': { ...BRIEF, say: { ms: bad, en: bad }, mail: [{ ...BRIEF.mail[0], from: bad, gist: { ms: bad, en: bad } }] } }, notes: { x: { text: bad, area: 'me', created: 1, updated: 1 } } });
  await sync(p); await p.waitForTimeout(400); assert.match(await text(p, '.say'), /<img src=x/); await p.evaluate(() => { location.hash = 'notes'; }); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => window.HACKED), undefined); return [site, p];
});
step('signing out leaves nothing behind, and the password lets you back in', async () => {
  const [site, p] = await ready(); await p.click('#setbtn'); await p.locator('.acc .pill:has-text("Log keluar")').click(); await p.waitForSelector('.atdoor .gate'); assert.equal(await p.evaluate(() => localStorage.getItem('wau.home')), null); assert.doesNotMatch(JSON.stringify(await p.evaluate(() => ({ ...localStorage, ...sessionStorage }))), /klinik|RPH/);
  assert.match(await text(p, '#hi'), /Selamat kembali/); await p.fill('#door-pass', 'bukan yang ini'); await p.click('.gate .go'); await p.waitForSelector('.gate .warn:not([hidden])'); assert.match(await text(p, '.gate .warn'), /tidak betul/); await enter(p); assert.match(await text(p, '#view'), /Telefon klinik gigi/);
  return [site, p];
});
step('a password changed elsewhere brings this device back to the door, with nothing left on it', async () => {
  const [site, p] = await ready(), q = await phone(site, { width: 1280, height: 800, app: false }); await enter(q); await q.click('#setbtn'); await q.locator('.acc .pill').first().click(); await q.fill('#pw-now', PASS); await q.fill('#pw-next', 'ombak pantai timur'); await q.click('.sbody .go'); await q.waitForTimeout(500);
  await sync(p).catch(() => {}); await p.waitForSelector('.atdoor .gate'); assert.equal(await p.evaluate(() => localStorage.getItem('wau.home')), null); return [site, p, q];
});
step('too many wrong tries: told how long to wait', async () => {
  const site = await serve(), p = await phone(site, START); await enter(p); site.ip = '9.9.9.9'; const q = await phone(site); for (let i = 0; i < 6; i++) { await q.fill('#door-pass', 'cubaan ' + i); await q.click('.gate .go'); await q.waitForTimeout(260); } assert.match(await text(q, '.gate .warn'), /Terlalu banyak cubaan/); return [site, p, q];
});
step('every timed task has its kite, however late or early', async () => {
  const at = (time) => ({ title: 'Ujian ' + time, area: 'me', due: '2026-12-22', time, done: false, created: 1 }), ps = [], sites = [];
  for (const times of [['23:45'], ['23:59', '23:30'], ['00:10'], ['06:00', '23:45']]) for (const width of [320, 390, 1280]) { const [site, p] = await ready({ tasks: Object.fromEntries(times.map((x, i) => ['t' + i, at(x)])) }, { width, app: width < 700, time: '2026-12-22T00:05:00+08:00' }); assert.equal(await p.locator('button.kite').count(), times.length, `${times} at ${width}`); assert.equal(await p.locator('.extra').count(), 0); ps.push(p); sites.push(site); }
  for (const x of sites.slice(1)) x.close(); return [sites[0], ...ps];
});
step('both languages, and the choice is kept', async () => {
  const [site, p] = await ready(); await p.click('#langbtn'); await p.waitForTimeout(300); assert.match(await text(p, '#hi'), /Good morning/); assert.match(await text(p, '#view'), /is late/); await p.reload(); await p.waitForSelector('#tabs a'); await p.waitForTimeout(400); assert.match(await text(p, '#hi'), /Good morning/); assert.equal(items(site).find((x) => x.l === 'prefs')?.d.lang, 'en', 'the morning task knows which language'); return [site, p];
});
step('only what works here is offered', async () => {
  const [site, p] = await ready(); for (const v of ['mail', 'chats', 'files']) { await p.evaluate((x) => { location.hash = x; }, v); await p.waitForTimeout(250); assert.match(await text(p, '#hi'), /Selamat pagi/, v); } assert.doesNotMatch(await text(p, '#view'), /WhatsApp|claude\.ai|Permissions/i); await p.click('#filebtn'); await p.waitForTimeout(300); assert.match(await text(p, '#hi'), /Minggu ini/); return [site, p];
});
step('the week works by itself: what slipped is moved, and the week is closed', async () => {
  const [site, p] = await ready(WEEK, { time: SUNDAY }); await p.evaluate(() => { location.hash = 'week'; }); await p.waitForTimeout(500); assert.match(await text(p, '#view'), /Claude menulis ulasan ini setiap Ahad malam/); assert.match(await text(p, '#date'), /21 hingga 27/); const go = p.locator('.wshut .go'); if (await go.count()) { await go.click(); await p.waitForTimeout(500); assert.ok(items(site).some((x) => x.l === 'weeks' && x.d.closed)); } return [site, p];
});
step('the copy that can be saved holds everything', async () => {
  const [site, p] = await ready(); await p.click('#setbtn'); const [d] = await Promise.all([p.waitForEvent('download'), p.locator('.acc .pill:has-text("Simpan satu salinan")').click()]); assert.equal(d.suggestedFilename(), 'wau-2026-12-22.json'); const { readFile } = await import('node:fs/promises'), j = JSON.parse(await readFile(await d.path(), 'utf8')); assert.equal(Object.keys(j.tasks).length, Object.keys(DAY.tasks).length); assert.equal(Object.keys(j.notes).length, Object.keys(DAY.notes).length); return [site, p];
});
step('Listen reads the briefing in the right language', async () => {
  const site = await serve(); await fill(site, DAY); const p = await phone(site, { hash: '' }); await p.addInitScript(() => { window.SAID = []; const s = { cancel() {}, getVoices: () => [{ lang: 'en-US', name: 'a' }, { lang: 'id-ID', name: 'b' }], speak(u) { SAID.push([u.text, u.lang, u.voice?.lang]); setTimeout(() => u.onend?.(), 30); } }; Object.defineProperty(window, 'speechSynthesis', { value: s }); window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } }; });
  await p.goto(site.url + '/?x' + START.hash); await enter(p); await p.locator('.link:has-text("Dengar")').click(); await p.waitForTimeout(200); const said = await p.evaluate(() => SAID); assert.equal(said.length, 1); assert.match(said[0][0], /sudah lewat/); assert.deepEqual(said[0].slice(1), ['ms-MY', 'id-ID']); return [site, p];
});
step('it can be put on the Home Screen as a real app', async () => {
  const [site, p] = await ready(DAY, { app: false }); const m = await (await fetch(site.url + '/manifest.webmanifest')).json(); assert.equal(m.display, 'standalone'); for (const i of m.icons) { const r = await fetch(site.url + i.src); assert.equal(r.headers.get('content-type'), 'image/png'); } const s = await p.context().newCDPSession(p), { installabilityErrors: e = [] } = await s.send('Page.getInstallabilityErrors'); assert.deepEqual(e.filter((x) => x.errorId !== 'in-incognito'), []);
  assert.equal(await p.locator('link[rel=apple-touch-icon]').getAttribute('href'), '/icon-180.png'); await p.click('#setbtn'); await p.click('.placerow'); await p.waitForTimeout(400); const g = await text(p, 'dialog .sbody'); assert.match(g, /Add to Home Screen/); assert.match(g, /Tekan Add/); assert.doesNotMatch(g, /Claude/);
  const q = await phone(site, { width: 1280, height: 800, app: false }); await enter(q); await q.click('#setbtn'); await q.click('.placerow'); await q.locator('dialog .seg button:has-text("iPhone")').click(); await q.waitForTimeout(300); assert.match(await text(q, 'dialog .sbody'), /Safari/); assert.equal(await q.locator('dialog .addr').inputValue(), site.url); return [site, p];
});

const mine = T.filter((_, i) => i % OF === PART - 1); let bad = 0;
await Promise.all(Array.from({ length: 3 }, async () => { for (let t; (t = mine.shift());) try { const [site, ...ps] = await t[1](); for (const p of ps) { assert.deepEqual(p.errors, []); await p.context().close(); } site.close(); console.log('ok  ', t[0]); } catch (e) { bad++; console.log('FAIL', t[0], '\n', String(e.stack || e).slice(0, 700)); } }));
await end(); console.log(bad ? bad + ' failed' : 'all good'); process.exit(bad ? 1 : 0);
