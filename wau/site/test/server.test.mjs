// What the server must and must not do. node test/server.test.mjs            on this computer
//                                      WORKERD=1 node test/server.test.mjs  the same, inside Cloudflare's own engine
import assert from 'node:assert/strict';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { handle, dayIn, weekIn, isDay } from '../server.js';
import { makeHome, LINK, hash } from '../serve.mjs';
import { build } from '../build.mjs';
const O = 'https://wau.example', files = await build(), PASS = 'layang bulan merah';
let engine = null, n = 0;
async function fresh(env) {
  if (!process.env.WORKERD) { const e = makeHome(env); return (r) => handle(r, e, files); }
  const { start } = await import('./engine.mjs'); await engine?.stop(); engine = await start({ SETUP: hash(LINK), OLD: 'https://claude.ai/artifact/contoh', ...env }); return engine.fetch;
}
const ask = (go, ip = '1.1.1.1') => { let jar = ''; const f = async (method, path, body, o = {}) => {
  const r = await go(new Request(O + path, { method, headers: { ...(jar && { cookie: jar }), 'cf-connecting-ip': o.ip || ip, 'user-agent': o.ua || 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X)', ...(method !== 'GET' && { origin: O, 'content-type': 'application/json' }), ...o.headers }, ...(body !== undefined && { body: typeof body === 'string' ? body : JSON.stringify(body) }) }));
  const c = r.headers.get('set-cookie'); if (c) { f.cookie = c; jar = c.split(';')[0]; if (/Max-Age=0/.test(c)) jar = ''; }
  const t = await r.text(); let d = t; try { d = JSON.parse(t); } catch { /* a page */ } return { s: r.status, d, h: r.headers };
}; return f; };
const test = async (name, f) => { await f(); n++; console.log('ok', name); };

await test('anybody gets the app itself, and nothing of the person', async () => {
  const p = ask(await fresh()), a = await p('GET', '/');
  assert.equal(a.s, 200); assert.match(a.d, /apple-mobile-web-app-capable/); assert.match(a.h.get('content-security-policy'), /script-src 'self';/); assert.equal(a.h.get('x-robots-tag'), 'noindex, nofollow');
  assert.doesNotMatch(a.d, /googleapis|claude/i);
  for (const x of ['/api/data', '/api/data?since=1']) assert.equal((await p('GET', x)).s, 401);
  for (const x of ['/data', '/leave', '/others', '/password', '/key', '/nokey']) assert.equal((await p('POST', '/api' + x, {})).s, 401, x);
  assert.equal((await p('GET', '/server.js')).s, 404); assert.equal((await p('POST', '/', {})).s, 405);
  assert.deepEqual((await p('GET', '/api/door')).d, { set: false, in: false });
  const again = await p('GET', '/', undefined, { headers: { 'if-none-match': a.h.get('etag') } }); assert.equal(again.s, 304);
});
await test('the one-time link makes the password, once', async () => {
  const go = await fresh(), p = ask(go), q = ask(go, '2.2.2.2');
  assert.equal((await q('POST', '/api/claim', { token: 'salah-salah-salah', pass: PASS })).d.why, 'link');
  assert.equal((await q('POST', '/api/claim', { pass: PASS })).d.why, 'link');
  assert.equal((await q('POST', '/api/enter', { pass: PASS })).d.why, 'unset');
  for (const [pass, why] of [['pendek', 'short'], ['aaaaaaaaaa', 'easy'], ['password1', 'easy'], ['12345678', 'easy'], ['x'.repeat(201), 'long'], [undefined, 'short'], [12345678, 'short']]) assert.equal((await p('POST', '/api/claim', { token: LINK, pass })).d.why, why);
  const a = await p('POST', '/api/claim', { token: LINK, pass: PASS }); assert.equal(a.s, 200); assert.equal(a.d.seats[0].name, 'iPhone');
  assert.match(p.cookie, /^__Host-wau=\w{43}; Path=\/; Max-Age=34560000; Secure; HttpOnly; SameSite=Strict$/);
  assert.deepEqual((await p('GET', '/api/door')).d, { set: true, in: true });
  assert.equal((await q('POST', '/api/claim', { token: LINK, pass: 'orang lain punya' })).d.why, 'used');
  assert.equal((await q('GET', '/api/data')).s, 401); assert.equal((await p('GET', '/api/data')).s, 200);
});
await test('without a link prepared, nobody can claim it', async () => { const p = ask(await fresh({ SETUP: '' })); assert.equal((await p('POST', '/api/claim', { token: '', pass: PASS })).d.why, 'link'); });
await test('wrong passwords have to wait, and the right one waits too', async () => {
  const go = await fresh(), p = ask(go), q = ask(go, '9.9.9.9'), r = ask(go, '5.5.5.5'); await p('POST', '/api/claim', { token: LINK, pass: PASS });
  for (let i = 0; i < 5; i++) assert.equal((await q('POST', '/api/enter', { pass: 'teka teki ' + i })).d.why, 'wrong');
  const w = await q('POST', '/api/enter', { pass: PASS }); assert.equal(w.s, 429); assert.ok(w.d.s > 50 && w.d.s <= 60);
  assert.equal((await r('POST', '/api/enter', { pass: PASS })).s, 200, 'the owner elsewhere is not held up'); assert.equal((await p('GET', '/api/data')).s, 200, 'nor on a device already in');
});
await test('only its own pages can change anything', async () => {
  const p = ask(await fresh()); await p('POST', '/api/claim', { token: LINK, pass: PASS });
  for (const origin of ['https://evil.example', 'null', '']) for (const x of ['/data', '/leave', '/key', '/password']) assert.equal((await p('POST', '/api' + x, { ops: [] }, { headers: { origin } })).s, 403);
  assert.equal((await p('GET', '/api/data')).s, 200);
});
await test('things are kept, changed, deleted, and told to other devices', async () => {
  const go = await fresh(), p = ask(go), pc = ask(go, '3.3.3.3'); await p('POST', '/api/claim', { token: LINK, pass: PASS }); await pc('POST', '/api/enter', { pass: PASS }, { ua: 'Mozilla/5.0 (Windows NT 10.0)' });
  const w = await p('POST', '/api/data', { ops: [{ l: 'tasks', id: 'a', d: { title: 'Hantar RPH' } }, { l: 'notes', id: 'n1', d: { text: "Nota '); DROP TABLE items;--" } }] }); assert.equal(w.d.rev, 2);
  const all = (await pc('GET', '/api/data')).d; assert.equal(all.full, true); assert.equal(all.items.length, 2); assert.deepEqual(all.about.seats.map((s) => s.name).sort(), ['Windows', 'iPhone']); assert.equal(all.about.old, 'https://claude.ai/artifact/contoh');
  await pc('POST', '/api/data', { ops: [{ l: 'tasks', id: 'a', d: null }] });
  const more = (await p('GET', '/api/data?since=2')).d; assert.deepEqual(more.items, [{ l: 'tasks', id: 'a', d: null }]); assert.equal(more.full, false); assert.equal((await p('GET', '/api/data?since=3')).d.items.length, 0);
  assert.equal((await p('GET', '/api/data')).d.items.length, 1, 'a deleted one is not told to a new device'); assert.equal((await p('GET', '/api/data?since=999')).d.full, true, 'a device that knows too much starts afresh');
});
await test('odd things are turned away whole', async () => {
  const p = ask(await fresh()); await p('POST', '/api/claim', { token: LINK, pass: PASS });
  for (const ops of [[], null, 'x', [{ l: 'secrets', id: 'a', d: {} }], [{ l: 'tasks', id: '', d: {} }], [{ l: 'tasks', id: 'a b', d: {} }], [{ l: 'tasks', id: 'a', d: 'x' }], [{ l: 'tasks', id: 'a', d: [] }], [{ l: 'tasks', id: 'a' }], [{ l: 'tasks', id: 'ok', d: {} }, { l: 'x', id: 'b', d: {} }], Array(201).fill({ l: 'tasks', id: 'a', d: {} })]) assert.equal((await p('POST', '/api/data', { ops })).s, 400, JSON.stringify(ops)?.slice(0, 60));
  assert.equal((await p('POST', '/api/data', '{bad')).s, 400); assert.equal((await p('POST', '/api/data', '[]')).s, 400);
  const big = await p('POST', '/api/data', { ops: [{ l: 'notes', id: 'n', d: { text: 'x'.repeat(200001) } }] }); assert.equal(big.s, 413); assert.equal(big.d.id, 'n');
  assert.equal((await p('POST', '/api/data', { ops: [{ l: 'notes', id: 'n', d: { text: 'x'.repeat(2e6) } }] })).s, 413); assert.equal((await p('GET', '/api/data')).d.items.length, 0);
});
await test('changing the password, signing out, and signing others out', async () => {
  const go = await fresh(), p = ask(go), q = ask(go, '4.4.4.4'); await p('POST', '/api/claim', { token: LINK, pass: PASS }); await q('POST', '/api/enter', { pass: PASS });
  assert.equal((await p('POST', '/api/password', { now: 'bukan ini', next: 'ombak pantai timur' })).d.why, 'wrong'); assert.equal((await p('POST', '/api/password', { now: PASS, next: 'abc' })).d.why, 'short'); assert.equal((await q('GET', '/api/data')).s, 200);
  assert.equal((await p('POST', '/api/password', { now: PASS, next: 'ombak pantai timur' })).s, 200); assert.equal((await q('GET', '/api/data')).s, 401); assert.equal((await p('GET', '/api/data')).s, 200);
  assert.equal((await q('POST', '/api/enter', { pass: PASS })).s, 403); assert.equal((await q('POST', '/api/enter', { pass: 'ombak pantai timur' })).s, 200);
  assert.equal((await p('POST', '/api/others', {})).d.seats.length, 1); assert.equal((await q('GET', '/api/data')).s, 401);
  const old = p.cookie.split(';')[0]; assert.equal((await p('POST', '/api/leave', {})).s, 200); assert.equal((await p('GET', '/api/data', undefined, { headers: { cookie: old } })).s, 401, 'the old sign-in is worth nothing');
});
const DAYDOC = { date: '2026-12-25', at: '05:49', say: { ms: 'Cuti.', en: 'A holiday.' }, mail: [{ id: 't1', from: 'Puan Rohani', subject: 'Bengkel', date: '2026-12-24T10:00:00Z', url: 'https://mail.google.com/x', do: 'reply', gist: { ms: 'Mahu tarikh', en: 'Wants a date' }, next: { ms: 'Balas', en: 'Reply' }, due: null, state: 'done' }], rest: 2, missing: [], events: [{ id: 'e1', title: 'Mesyuarat', date: '2026-12-25', time: '14:30', place: 'Bilik 2', url: 'https://calendar.google.com/x' }] };
await test('the morning task: reads a little, writes one page, and nothing else', async () => {
  const go = await fresh(), p = ask(go); await p('POST', '/api/claim', { token: LINK, pass: PASS });
  await p('POST', '/api/data', { ops: [{ l: 'prefs', id: 'me', d: { name: 'Mira', lang: 'en', secret: 'x' } }, { l: 'tasks', id: 'a', d: { title: 'Hantar RPH', due: '2026-12-25', done: false, note: 'rahsia' } }, { l: 'tasks', id: 'old', d: { title: 'Lama', done: true, doneAt: 1 } }, { l: 'notes', id: 'n', d: { text: 'nota peribadi' } }, { l: 'goals', id: 'g', d: { title: 'Lari', done: false, steps: [{ text: '2 km', done: true }] } }] });
  const c = ask(go, '7.7.7.7'); assert.equal((await c('GET', '/api/claude')).s, 401);
  const k = (await p('POST', '/api/key', {})).d; assert.match(k.secret, /^wau_\w{40}$/); assert.equal(k.key.used, null); const H = { headers: { authorization: 'Bearer ' + k.secret, origin: '' } };
  const r = await c('GET', '/api/claude?day=2026-12-25&week=2026-12-21', undefined, H); assert.equal(r.s, 200); assert.deepEqual(r.d.me, { name: 'Mira', lang: 'en', wstart: 1 }); assert.equal(r.d.tasks.length, 1); assert.equal(r.d.goals[0].steps[0].text, '2 km'); assert.doesNotMatch(JSON.stringify(r.d), /rahsia|peribadi|secret/); assert.equal(r.d.day, null);
  for (const [m, x] of [['GET', '/api/data'], ['POST', '/api/data'], ['POST', '/api/key'], ['POST', '/api/leave']]) assert.ok([401, 403].includes((await c(m, x, m === 'POST' ? { ops: [] } : undefined, H)).s), x);
  assert.equal((await c('PUT', '/api/claude/day/2026-12-25', DAYDOC, H)).s, 200);
  const d = (await p('GET', '/api/data')).d; const day = d.items.find((x) => x.l === 'days').d; assert.equal(day.mail[0].state, null, 'its word on what is finished does not count'); assert.equal(day.by, 'auto'); assert.equal(day.events[0].time, '14:30'); assert.ok(d.about.key.used);
  await p('POST', '/api/data', { ops: [{ l: 'days', id: '2026-12-25', d: { ...day, mail: [{ ...day.mail[0], state: 'tasked' }] } }] }); await c('PUT', '/api/claude/day/2026-12-25', DAYDOC, H);
  assert.equal((await p('GET', '/api/data')).d.items.find((x) => x.l === 'days').d.mail[0].state, 'tasked', 'what the person did stays');
  for (const x of ['/api/claude/day/2026-13-40', '/api/claude/tasks/a', '/api/claude/day/x', '/api/claude/']) assert.equal((await c('PUT', x, DAYDOC, H)).s, 404, x);
  assert.equal((await c('PUT', '/api/claude', DAYDOC, H)).s, 405); assert.equal((await c('DELETE', '/api/claude/day/2026-12-25', undefined, H)).s, 405); assert.equal((await c('PUT', '/api/claude/day/2026-12-25', { say: {} }, H)).d.why, 'empty');
  assert.equal((await c('PUT', '/api/claude/week/2026-12-21', { say: { ms: 'Minggu baik.', en: 'A good week.' }, need: [{ do: { ms: 'Cetak borang', en: 'Print the form' }, why: { ms: 'Isnin', en: 'Monday' }, area: 'work', task: null, due: '2026-12-28' }], fates: { a: 'drop' } }, H)).s, 200);
  let w = (await p('GET', '/api/data')).d.items.find((x) => x.l === 'weeks').d; assert.equal(w.fates, undefined); assert.equal(w.need[0].due, '2026-12-28');
  await p('POST', '/api/data', { ops: [{ l: 'weeks', id: '2026-12-21', d: { ...w, closed: 5, keep: 'Rehat' } }] }); assert.equal((await c('PUT', '/api/claude/week/2026-12-21', { say: { ms: 'x', en: 'x' } }, H)).d.why, 'closed');
  await p('POST', '/api/key', {}); assert.equal((await c('GET', '/api/claude', undefined, H)).s, 401, 'a new key ends the old one'); await p('POST', '/api/nokey', {}); assert.equal((await p('GET', '/api/data')).d.about.key, null);
});
await test('a briefing is taken in as plain words only', async () => {
  const d = dayIn('2026-12-25', { ...DAYDOC, at: '99:99', rest: -4, extra: { x: 1 }, say: { ms: 'Satu\u202e\u0000 dua', en: 7 }, mail: [{ id: 5, url: 'javascript:alert(1)', do: 'send', from: 'x'.repeat(500), due: 'esok', gist: 'teks' }, 'x', null, {}], events: [{ id: 'q', title: 'T', date: '2026-02-31' }, { id: 'e', title: 'T', date: '2026-12-25', time: '7pm', url: 'http://x' }], missing: ['x', { ms: 'Tiada kalendar' }] });
  assert.deepEqual(d.say, { ms: 'Satu dua', en: 'Satu dua' }); assert.equal(d.at, null); assert.equal(d.rest, 0); assert.equal(d.extra, undefined); assert.equal(d.mail.length, 1); assert.equal(d.mail[0].url, null); assert.equal(d.mail[0].do, 'read'); assert.equal(d.mail[0].from.length, 80); assert.equal(d.mail[0].due, null); assert.equal(d.events.length, 1); assert.equal(d.events[0].time, null); assert.equal(d.events[0].url, null); assert.deepEqual(d.missing, [{ ms: 'Tiada kalendar', en: 'Tiada kalendar' }]);
  assert.equal(dayIn('2026-12-25', null), null); assert.equal(weekIn('2026-12-21', { say: 'x' }), null); assert.equal(isDay('2026-02-30'), false); assert.equal(isDay('2026-12-25'), true);
});
await test('a new one-time link replaces a forgotten password and signs every device out, but keeps every thing', async () => {
  const next = hash('pautan-kedua-0987654321'); let go, renew;
  if (process.env.WORKERD) {
    const { start } = await import('./engine.mjs'), dir = await mkdtemp(join(tmpdir(), 'wau-')); await engine?.stop();
    engine = await start({ SETUP: hash(LINK) }, dir); go = (r) => engine.fetch(r); renew = async () => { await engine.stop(); engine = await start({ SETUP: next }, dir); };
  } else { const e = makeHome(); go = (r) => handle(r, e, files); renew = async () => { e.home.env = { ...e.home.env, SETUP: next }; }; }
  const p = ask(go); await p('POST', '/api/claim', { token: LINK, pass: PASS }); await p('POST', '/api/data', { ops: [{ l: 'tasks', id: 'a', d: { title: 'Kekal' } }] });
  await renew(); const q = ask(go, '8.8.8.8'); assert.equal((await p('GET', '/api/data')).d.items[0].d.title, 'Kekal', 'an unused link changes nothing');
  assert.equal((await q('POST', '/api/claim', { token: LINK, pass: 'cubaan orang lain' })).d.why, 'link');
  assert.equal((await q('POST', '/api/claim', { token: 'pautan-kedua-0987654321', pass: 'kata laluan baharu' })).s, 200); assert.equal((await p('GET', '/api/data')).s, 401); assert.equal((await q('GET', '/api/data')).d.items[0].d.title, 'Kekal');
});
await engine?.stop(); console.log(n, 'server tests passed', process.env.WORKERD ? "in Cloudflare's engine" : '');
