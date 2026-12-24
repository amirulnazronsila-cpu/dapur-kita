// The server behind Wau's own website: one person, one small database, one password.
// It hands out the app's files to anybody, and the person's things only to a device that has signed in.
// Everything the person writes is kept in a single Durable Object, on their own Cloudflare account.

export const LISTS = ['tasks', 'notes', 'goals', 'people', 'prefs', 'days', 'weeks'];
const DAY = 864e5, SEAT = 400 * DAY, ROUNDS = 100000, MAXDOC = 200000, MAXBODY = 2e6;
const enc = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
// Letters that cannot be mistaken for one another, for anything a person may have to copy.
const word = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => 'abcdefghjkmnpqrstuvwxyzACDEFGHJKLMNPQRSTUVWXYZ234679'[x % 52]).join('');
const same = (a, b) => { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
async function stretch(pass, salt) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pass.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ROUNDS }, k, 256));
}

// ---------- what goes out with every answer ----------
const SAFE = {
  'content-security-policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'",
  'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-robots-tag': 'noindex, nofollow', 'strict-transport-security': 'max-age=31536000',
  'permissions-policy': 'camera=(), geolocation=(), payment=(), usb=()', 'cross-origin-opener-policy': 'same-origin', 'cross-origin-resource-policy': 'same-origin',
};
const say = (status, body, more) => new Response(JSON.stringify(body), { status, headers: { ...SAFE, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...more } });
const no = (status, why, more) => { throw say(status, { why, ...more }); };

// ---------- the app's files, for everybody ----------
export async function handle(req, env, files) {
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/')) {
    // Kept near the person, not near whoever happened to call first.
    return env.HOME.get(env.HOME.idFromName('home'), { locationHint: 'apac' }).fetch(req);
  }
  if (!['GET', 'HEAD'].includes(req.method)) return new Response(null, { status: 405, headers: SAFE });
  const f = files[url.pathname === '/' ? '/index.html' : url.pathname];
  if (!f) return new Response('Tiada di sini. Not here.', { status: 404, headers: { ...SAFE, 'content-type': 'text/plain; charset=utf-8' } });
  const head = { ...SAFE, 'content-type': f.type, etag: `"${f.tag}"`, 'cache-control': f.keep ? 'public, max-age=31536000, immutable' : 'no-cache' };
  if (req.headers.get('if-none-match')?.includes(f.tag)) return new Response(null, { status: 304, headers: head });
  return new Response(req.method === 'HEAD' ? null : f.body, { headers: head });
}

// ---------- the morning task's words, taken in piece by piece ----------
// Claude writes them after reading email, so only the expected fields come in, as plain text of a sensible length.
const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), arr = (x, n) => (Array.isArray(x) ? x.slice(0, n) : []);
const txt = (x, n) => (typeof x === 'string' ? x.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, n) : '');
const two = (x, n) => { const o = obj(x), ms = txt(o.ms, n), en = txt(o.en, n); return { ms: ms || en, en: en || ms }; };
const web = (x) => { const s = txt(x, 2000); return /^https:\/\//.test(s) ? s : null; };
export const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const time = (s) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(s) ? s : null), when = (s) => (isDay(s) ? s : null);
export function dayIn(id, x, old) {
  x = obj(x); const st = new Map(arr(old?.mail, 50).map((m) => [m.id, m.state])), say = two(x.say, 600);
  if (!say.ms) return null;
  return {
    date: id, at: time(x.at), by: 'auto', say, rest: Math.max(0, Math.min(999, Math.floor(+x.rest) || 0)), missing: arr(x.missing, 4).map((m) => two(m, 200)).filter((m) => m.ms),
    mail: arr(x.mail, 12).map(obj).filter((m) => m.id).map((m) => ({ id: txt(String(m.id), 80), from: txt(m.from, 80), subject: txt(m.subject, 200), date: txt(m.date, 60), url: web(m.url), do: ['reply', 'act', 'read'].includes(m.do) ? m.do : 'read', gist: two(m.gist, 300), next: two(m.next, 160), due: when(m.due), state: st.get(String(m.id)) || null })),
    events: arr(x.events, 60).map(obj).filter((e) => isDay(e.date)).map((e) => ({ id: txt(String(e.id ?? ''), 200), title: txt(e.title, 160), date: e.date, time: time(e.time), place: txt(e.place, 160), url: web(e.url) })),
  };
}
export function weekIn(id, x, old) {
  x = obj(x); const say = two(x.say, 800); if (!say.ms) return null;
  return { ...old, start: id, at: Date.now(), by: 'auto', say, need: arr(x.need, 3).map(obj).map((n) => ({ do: two(n.do, 160), why: two(n.why, 240), area: n.area === 'me' ? 'me' : 'work', task: n.task ? txt(String(n.task), 80) : null, due: when(n.due) })).filter((n) => n.do.ms) };
}

// ---------- the person's own store ----------
export class Home {
  constructor(ctx, env) {
    this.env = env; const sql = ctx.storage.sql; this.q = (s, ...a) => [...sql.exec(s, ...a)];
    this.q('CREATE TABLE IF NOT EXISTS items (l TEXT NOT NULL, id TEXT NOT NULL, d TEXT, rev INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (l, id))');
    this.q('CREATE INDEX IF NOT EXISTS by_rev ON items (rev)');
    this.q('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)');
    this.q('CREATE TABLE IF NOT EXISTS seats (h TEXT PRIMARY KEY, made INTEGER, seen INTEGER, name TEXT)');
    this.q('CREATE TABLE IF NOT EXISTS tries (who TEXT PRIMARY KEY, n INTEGER, till INTEGER)');
  }
  get(k) { const r = this.q('SELECT v FROM kv WHERE k = ?', k)[0]; return r ? JSON.parse(r.v) : null; }
  set(k, v) { if (v === null) this.q('DELETE FROM kv WHERE k = ?', k); else this.q('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v', k, JSON.stringify(v)); }
  doc(l, id) { const r = this.q('SELECT d FROM items WHERE l = ? AND id = ?', l, id)[0]; return r?.d ? JSON.parse(r.d) : null; }
  put(l, id, d) { const rev = (this.get('rev') || 0) + 1; this.set('rev', rev); this.q('INSERT INTO items (l, id, d, rev, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (l, id) DO UPDATE SET d = excluded.d, rev = excluded.rev, at = excluded.at', l, id, d ? JSON.stringify(d) : null, rev, Date.now()); return rev; }
  all(l) { return this.q('SELECT id, d FROM items WHERE l = ? AND d IS NOT NULL', l).map((r) => ({ id: r.id, ...JSON.parse(r.d) })); }

  async fetch(req) {
    try { return await this.route(req, new URL(req.url)); } catch (e) { if (e instanceof Response) return e; console.error(e?.stack || String(e)); return say(500, { why: 'broken' }); }
  }
  async route(req, url) {
    const at = `${req.method} ${url.pathname.slice(4)}`;
    if (url.pathname.startsWith('/api/claude')) return this.claude(req, url);
    // Only Wau's own pages may change anything with the sign-in this browser carries.
    if (req.method !== 'GET' && req.headers.get('origin') !== url.origin) no(403, 'origin');
    if (at === 'GET /door') return say(200, { set: !!this.get('pass'), in: !!(await this.seat(req)) });
    if (at === 'POST /claim') return this.claim(req, await this.body(req));
    if (at === 'POST /enter') return this.enter(req, await this.body(req));
    const seat = await this.seat(req);
    if (!seat) no(401, 'door');
    if (at === 'GET /data') return say(200, this.since(+url.searchParams.get('since') || 0));
    if (at === 'POST /data') return this.write(await this.body(req));
    if (at === 'POST /leave') { this.q('DELETE FROM seats WHERE h = ?', seat); return say(200, {}, this.cookie('', 0)); }
    if (at === 'POST /others') { this.q('DELETE FROM seats WHERE h <> ?', seat); return say(200, this.about()); }
    if (at === 'POST /password') return this.change(req, seat, await this.body(req));
    if (at === 'POST /key') { const key = 'wau_' + word(40); this.set('key', { h: await sha(key), made: Date.now(), used: null }); return say(200, { ...this.about(), secret: key }); }
    if (at === 'POST /nokey') { this.set('key', null); return say(200, this.about()); }
    return say(404, { why: 'missing' });
  }
  async body(req, max = MAXBODY) {
    if (+req.headers.get('content-length') > max) no(413, 'big');
    const s = await req.text(); if (s.length > max) no(413, 'big');
    let b; try { b = JSON.parse(s); } catch { no(400, 'shape'); }
    if (!b || typeof b !== 'object' || Array.isArray(b)) no(400, 'shape'); return b;
  }

  // ---------- the door ----------
  cookie(v, age = SEAT) { return { 'set-cookie': `__Host-wau=${v}; Path=/; Max-Age=${Math.floor(age / 1000)}; Secure; HttpOnly; SameSite=Strict` }; }
  async seat(req) {
    const v = /(?:^|;\s*)__Host-wau=([\w-]{20,80})/.exec(req.headers.get('cookie') || '')?.[1]; if (!v) return null;
    const h = await sha(v), r = this.q('SELECT seen FROM seats WHERE h = ?', h)[0], now = Date.now();
    if (!r || now - r.seen > SEAT) return null;
    if (now - r.seen > DAY / 4) this.q('UPDATE seats SET seen = ? WHERE h = ?', now, h);
    return h;
  }
  async sit(req) {
    const v = word(43), now = Date.now(), ua = req.headers.get('user-agent') || '';
    const name = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Web';
    this.q('DELETE FROM seats WHERE seen < ?', now - SEAT); this.q('INSERT INTO seats (h, made, seen, name) VALUES (?, ?, ?, ?)', await sha(v), now, now, name);
    return say(200, this.about(), this.cookie(v));
  }
  about() { const k = this.get('key'); return { seats: this.q('SELECT name, seen FROM seats ORDER BY seen DESC').map((r) => ({ name: r.name, seen: r.seen })), key: k && { made: k.made, used: k.used }, old: this.env.OLD || null }; }
  // Five wrong words in a row from one place, and it waits: a minute, then two, then four, up to an hour. Everybody together has 200 an hour.
  async wait(req) { const now = Date.now(), who = (await sha('ip:' + (req.headers.get('cf-connecting-ip') || ''))).slice(0, 24); for (const w of [who, this.hour()]) { const r = this.q('SELECT till FROM tries WHERE who = ?', w)[0]; if (r && r.till > now) no(429, 'wait', { s: Math.ceil((r.till - now) / 1000) }); } return who; }
  hour() { return 'all:' + Math.floor(Date.now() / 36e5); }
  wrong(who) {
    const now = Date.now(); this.q('DELETE FROM tries WHERE till < ?', now - DAY);
    for (const [w, free] of [[who, 5], [this.hour(), 200]]) { const n = (this.q('SELECT n FROM tries WHERE who = ?', w)[0]?.n || 0) + 1, over = n - free; this.q('INSERT INTO tries (who, n, till) VALUES (?, ?, ?) ON CONFLICT (who) DO UPDATE SET n = excluded.n, till = excluded.till', w, n, over >= 0 ? now + Math.min(3600e3, 60e3 * 2 ** Math.min(over, 6)) : now); }
  }
  async lock(pass) { const salt = word(22); return { salt, h: await stretch(pass, salt) }; }
  good(pass) { if (typeof pass !== 'string' || pass.length < 8) no(400, 'short'); if (pass.length > 200) no(400, 'long'); if (new Set(pass.toLowerCase()).size < 4 || /^(12345678\d*|password\d*|katalaluan\d*|qwertyui\w*|abcd1234|iloveyou\d*)$/i.test(pass)) no(400, 'easy'); return pass; }
  // The one-time link. It opens the door once, for whoever holds it, and a new one (made on the Cloudflare account) replaces a forgotten password.
  async claim(req, { token, pass }) {
    const who = await this.wait(req), want = this.env.SETUP || '', h = await sha(String(token || ''));
    if (!want || !same(h, want)) { this.wrong(who); no(403, 'link'); }
    if (this.get('claimed') === want) no(410, 'used');
    const kept = await this.lock(this.good(pass));
    if (this.get('claimed') === want) no(410, 'used'); // two at the same moment: the first one has it
    this.set('claimed', want); this.set('pass', kept); this.q('DELETE FROM seats'); this.q('DELETE FROM tries');
    return this.sit(req);
  }
  async enter(req, { pass }) {
    const kept = this.get('pass'); if (!kept) no(409, 'unset');
    const who = await this.wait(req);
    if (typeof pass !== 'string' || pass.length > 200 || !same(await stretch(pass, kept.salt), kept.h)) { this.wrong(who); no(403, 'wrong'); }
    this.q('DELETE FROM tries WHERE who = ?', who); return this.sit(req);
  }
  async change(req, seat, { now, next }) {
    const who = await this.wait(req), kept = this.get('pass');
    if (typeof now !== 'string' || now.length > 200 || !same(await stretch(now, kept.salt), kept.h)) { this.wrong(who); no(403, 'wrong'); }
    this.set('pass', await this.lock(this.good(next))); this.q('DELETE FROM seats WHERE h <> ?', seat); return say(200, this.about());
  }

  // ---------- the person's things ----------
  // Everything that changed after the number a device last heard. Old briefings stay here, but are not sent to every new device.
  since(n) {
    const rev = this.get('rev') || 0, full = n <= 0 || n > rev, old = new Date(Date.now() - 21 * DAY).toISOString().slice(0, 10);
    const rows = full ? this.q("SELECT l, id, d, rev FROM items WHERE d IS NOT NULL AND NOT (l = 'days' AND id < ?)", old) : this.q('SELECT l, id, d, rev FROM items WHERE rev > ? ORDER BY rev', n);
    return { rev, full, items: rows.map((r) => ({ l: r.l, id: r.id, d: r.d ? JSON.parse(r.d) : null })), about: this.about() };
  }
  write({ ops }) {
    if (!Array.isArray(ops) || !ops.length || ops.length > 200) no(400, 'shape');
    for (const o of ops) if (!o || !LISTS.includes(o.l) || typeof o.id !== 'string' || !/^[\x21-\x7e]{1,120}$/.test(o.id) || (o.d !== null && (typeof o.d !== 'object' || Array.isArray(o.d)))) no(400, 'shape'); else if (o.d && JSON.stringify(o.d).length > MAXDOC) no(413, 'big', { l: o.l, id: o.id });
    if (this.q('SELECT COUNT(*) AS n FROM items')[0].n + ops.length > 50000) no(507, 'full');
    let rev = 0; for (const o of ops) rev = this.put(o.l, o.id, o.d);
    return say(200, { rev });
  }

  // ---------- the narrow way in for the morning task ----------
  // Its key reads open tasks, the last weeks' finished ones and goals, and writes one briefing or one weekly review. Nothing else: no notes, no sign-in, no deleting.
  async claude(req, url) {
    const who = await this.wait(req), key = this.get('key'), given = /^Bearer (\S{10,100})$/.exec(req.headers.get('authorization') || '')?.[1];
    if (!key || !given || !same(await sha(given), key.h)) { if (given) this.wrong(who); no(401, 'key'); }
    const m = /^\/api\/claude(?:\/(day|week)\/(\d{4}-\d{2}-\d{2}))?$/.exec(url.pathname); if (!m || (m[2] && !isDay(m[2]))) no(404, 'missing');
    if (req.method === 'GET' && !m[1]) {
      const me = this.doc('prefs', 'me') || {}, from = Date.now() - 21 * DAY, today = when(url.searchParams.get('day')), week = when(url.searchParams.get('week')), d = today && this.doc('days', today), w = week && this.doc('weeks', week);
      return say(200, {
        me: { name: me.name || '', lang: me.lang === 'en' ? 'en' : 'ms', wstart: me.wstart === 0 ? 0 : 1 },
        tasks: this.all('tasks').filter((x) => !x.done || x.doneAt > from).slice(0, 400).map((x) => ({ id: x.id, title: x.title, area: x.area, due: x.due || null, time: x.time || null, done: !!x.done, doneAt: x.doneAt || null, moved: x.moved || 0, goal: x.goal || null })),
        goals: this.all('goals').filter((g) => !g.done).slice(0, 60).map((g) => ({ id: g.id, title: g.title, by: g.by || null, steps: arr(g.steps, 60).map((s) => ({ text: s.text, done: !!s.done, at: s.at || null })) })),
        day: d ? { at: d.at, by: d.by || null } : null, week: w ? { closed: !!w.closed, fates: w.fates || {} } : null, key: { made: key.made },
      });
    }
    if (req.method !== 'PUT' || !m[1]) no(405, 'method');
    const b = await this.body(req, 200000), l = m[1] === 'day' ? 'days' : 'weeks', old = this.doc(l, m[2]);
    if (l === 'weeks' && old?.closed) no(409, 'closed');
    const d = l === 'days' ? dayIn(m[2], b, old) : weekIn(m[2], b, old); if (!d) no(400, 'empty');
    this.put(l, m[2], d); this.set('key', { ...this.get('key'), used: Date.now() }); return say(200, { ok: true, saved: m[2] });
  }
}
