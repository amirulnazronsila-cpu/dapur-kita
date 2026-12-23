// Questions about your own files: finding them, choosing what Claude reads, and checking its quotes against the files.
import { list, get, put, del, newId } from './store.js';
import * as brain from './brain.js';

// recent: files on the line. run: the question being worked on. show: the saved answer on screen.
export const box = { recent: null, at: 0, busy: false, err: '', run: null, show: '' };
const OPEN = 5, NAMES = 5, ROOM = 60000, KEEP = 40; // files read, files known by name, characters handed to Claude, answers remembered
let tell = () => {};
export const watch = (f) => { tell = f; };

export async function recent(force) {
  if (box.busy || (!force && box.recent && Date.now() - box.at < 300000)) return;
  box.busy = true; box.err = ''; tell();
  try { box.recent = (await brain.recentFiles()).filter((f) => f.opens).slice(0, 9); box.at = Date.now(); } catch (e) { box.err = brain.why(e, brain.GDRIVE); }
  box.busy = false; tell();
}
export const past = () => list('asks').sort((a, b) => b.at - a.at);
export const shown = () => (box.show ? get('asks', box.show) : null);

// ---------- words ----------
const SMALL = new Set('ada adakah akan anda apa apakah atau bagi bagaimana berapa bila bilakah boleh dalam dan dari daripada dengan di fail ialah ini itu juga kah ke kepada kita mana manakah mengapa oleh pada pun saja sahaja saya semua sebab siapa siapakah tak tentang tidak untuk yang about and any are can did does file files for from has have how into its many much our show sum tell that the their them there these this was were what when where which who why will with you your'.split(' '));
const terms = (...all) => [...new Set(all.flat().join(' ').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => (w.length > 2 || /^\d+$/.test(w)) && !SMALL.has(w)))];

// ---------- choosing the parts of a long file ----------
function pieces(text, size = 1100) {
  const out = []; let now = '';
  const add = (s) => { if (now && now.length + s.length > size) { out.push(now); now = ''; } now += (now ? '\n' : '') + s; };
  for (const l of text.split('\n')) for (let s = l; ; ) { if (s.length <= size) { add(s); break; } const at = s.lastIndexOf(' ', size), k = at > size / 2 ? at : size; add(s.slice(0, k)); s = s.slice(k).trimStart(); }
  if (now.trim()) out.push(now);
  return out;
}
export function passages(text, words, room) {
  if (text.length <= room) return text;
  const all = pieces(text), low = all.map((p) => p.toLowerCase()), rare = words.map((w) => { const n = low.filter((p) => p.includes(w)).length; return n ? Math.log(1 + all.length / n) : 0; });
  const score = low.map((p, i) => [words.reduce((s, w, j) => (p.includes(w) ? s + rare[j] * (p.indexOf(w) !== p.lastIndexOf(w) ? 1.25 : 1) : s), 0), i]).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  // The opening says what the file is and names a table's columns. A strong part is read with the one after it, where its table goes on.
  const want = [0, ...score.slice(0, 4).flatMap((i) => [i, i + 1]), ...score, ...(score.length ? [] : all.map((_, i) => Math.floor((i * all.length) / Math.ceil(room / 1200))))];
  const take = new Set(); let left = room;
  for (const i of want) if (all[i] && !take.has(i) && all[i].length < left) { take.add(i); left -= all[i].length + 6; }
  let out = '', last = -1;
  for (const i of [...take].sort((a, b) => a - b)) { out += (out ? (i === last + 1 ? '\n' : '\n[…]\n') : '') + all[i]; last = i; }
  return out + (last < all.length - 1 ? '\n[…]' : '');
}

// ---------- checking a quote ----------
// Letters and digits only, each with the place it stood, so spaces, line breaks and punctuation cannot hide a true quote.
const bares = new Map();
function bare(s) {
  let out = ''; const at = [];
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) < 128 ? s[i].toLowerCase() : s[i].normalize('NFKC').toLowerCase();
    for (const d of c) if (/[\p{L}\p{N}]/u.test(d)) { out += d; for (let k = 0; k < d.length; k++) at.push(i); }
  }
  return { out, at };
}
export function prove(quote, text) {
  if (!bares.has(text)) { if (bares.size > 12) bares.clear(); bares.set(text, bare(text)); }
  const hay = bares.get(text);
  // A quote joined from two places is checked by its longest piece.
  for (const p of [quote, ...quote.split(/…|\.{3}|\n/).sort((a, b) => b.length - a.length).slice(0, 1)]) {
    const q = bare(p).out; if (q.length < (p === quote ? 5 : 16)) continue;
    const i = hay.out.indexOf(q); if (i < 0) continue;
    let to = hay.at[i + q.length - 1] + 1; while (/[)\]%”"]/.test(text[to] || '')) to++;
    const from = hay.at[i], flat = (s) => s.replace(/\s+/g, ' ');
    const a = flat(text.slice(Math.max(0, from - 130), from)), b = flat(text.slice(to, to + 130));
    return { a: from > 130 ? '…' + a.replace(/^\S*\s/, '') : a, quote: flat(text.slice(from, to)).slice(0, 600), b: to + 130 < text.length ? b.replace(/\s\S*$/, '') + '…' : b };
  }
  return null;
}

// ---------- reading what Claude wrote, also while it is still writing ----------
export function parse(raw, n, done) {
  const nl = raw.indexOf('\n'), word = raw.slice(0, nl < 0 ? undefined : nl).toLowerCase().replace(/[^a-z]/g, '');
  if (nl < 0 && !done) return { found: '', text: '', order: [], quotes: {}, try: [], task: null };
  const known = ['yes', 'part', 'no'].includes(word);
  let body = known ? (nl < 0 ? '' : raw.slice(nl + 1)) : raw, tail = '';
  const end = body.search(/(^|\n)[ \t]*(={3,}|```|\{"(?:file|try|task)")/);
  if (end >= 0) { tail = body.slice(end); body = body.slice(0, end); }
  if (!done) body = body.replace(/(\n\s*[={][^\n]*|\s*\[[\d, ]*)$/, '');
  const order = [], place = (x) => { if (!order.includes(x)) order.push(x); return order.indexOf(x) + 1; };
  const text = body.replace(/\*\*|^#{1,6} /gm, '').replace(/\s*\[(\d+(?:\s*,\s*\d+)*)\]/g, (all, ns) => { const x = ns.split(',').map(Number), ok = x.filter((k) => k >= 1 && k <= n); return ok.length ? ok.map((k) => `[${place(k)}]`).join('') : x.some((k) => k > 60) ? all : ''; }).trim();
  const quotes = {}, r = { found: known ? word : 'yes', text, order, quotes, try: [], task: null };
  if (done) for (const l of tail.split('\n')) {
    let x; try { x = JSON.parse(l.trim().replace(/,$/, '')); } catch { continue; }
    if (x?.file >= 1 && x.file <= n && !(x.file in quotes)) { quotes[x.file] = typeof x.quote === 'string' ? x.quote : ''; if (r.found !== 'no') place(+x.file); }
    if (Array.isArray(x?.try)) r.try = x.try.map((w) => String(w).trim().slice(0, 60)).filter(Boolean).slice(0, 3);
    if (x?.task?.title) r.task = { title: String(x.task.title).slice(0, 160), due: brain.isDay(x.task.due) ? x.task.due : null };
  }
  return r;
}

// ---------- asking ----------
const texts = new Map(); // files read this visit, so a second question about them is quick
const open = (f) => { const k = f.id + f.changed; if (!texts.has(k)) { if (texts.size > 14) texts.delete(texts.keys().next().value); const p = brain.readFile(f.id); texts.set(k, p); p.catch(() => texts.delete(k)); } return texts.get(k); };
const slim = ({ id, title, kind, url, changed, opens }) => ({ id, title, kind, url, changed, opens: opens !== false });
const SOFT = ['invalid_json', 'upstream_error', 'empty_completion', 'refused'];

function merge(groups, words, first = []) {
  const all = new Map();
  groups.forEach((g, k) => g.forEach((f, i) => { const x = all.get(f.id) || { f, s: 0 }; x.s += (k ? 1 : 1.3) / (i + 2); all.set(f.id, x); }));
  for (const x of all.values()) { const name = x.f.title.toLowerCase(); x.s += words.filter((w) => name.includes(w)).length * 0.12; }
  const found = [...all.values()].sort((a, b) => b.s - a.s || String(b.f.changed).localeCompare(String(a.f.changed))).map((x) => x.f), ids = new Set(first.map((f) => f.id));
  return [...first, ...found.filter((f) => !ids.has(f.id))];
}
export function halt() {
  const r = box.run; if (!r) return;
  r.ctl.abort(); if (r.text) { r.step = 'stopped'; } else box.run = null;
  tell();
}
export async function ask(q, { only = null, before = null, search = null, name = '' } = {}) {
  box.run?.ctl.abort();
  const ctl = new AbortController(), run = (box.run = { q, only, before, step: only ? 'read' : search ? 'find' : 'words', words: search || [], files: only ? [only] : [], text: '', found: '', order: [], err: '', ctl });
  box.show = ''; tell();
  const gone = () => box.run !== run || ctl.signal.aborted, go = (step, o) => { Object.assign(run, { step }, o); tell(); };
  let server = null, plan = { search: search || [], words: [], since: null };
  const think = async () => { try { plan = await brain.searchWords(q, before, ctl.signal); } catch (e) { if (!SOFT.includes(e?.code)) throw e; } if (!plan.search.length && !plan.since) plan.search = [terms(q).slice(0, 2).join(' '), ...terms(q).slice(0, 3)].filter(Boolean); };
  try {
    let pool = only ? [only] : [];
    if (!only) {
      if (!search) { await think(); if (gone()) return; go('find', { words: plan.search }); }
      const look = async (ws) => { const g = await Promise.allSettled(ws.map((w) => brain.findFiles(w, plan.since))); if (g.length && g.every((x) => x.status === 'rejected')) { server = brain.GDRIVE; throw g[0].reason; } return g.map((x) => x.value || []); };
      let g = await look(plan.search.length ? plan.search : ['']); if (gone()) return;
      const one = terms(plan.words, q).filter((w) => !plan.search.includes(w)).slice(0, 4);
      if (!g.flat().length && one.length) { go('find', { words: one }); plan.search = [...plan.search, ...one]; g = await look(one); if (gone()) return; }
      pool = merge(g, terms(plan.search, plan.words, q), (before?.sources || []).slice(0, 3).map(slim));
    }
    const read = pool.filter((f) => f.opens).slice(0, OPEN), named = pool.filter((f) => !read.includes(f)).slice(0, NAMES);
    let fs = [];
    if (pool.length) {
      go('read', { files: read.length ? read : named });
      const got = await Promise.allSettled(read.map((f) => open(f).then((x) => { run.files = run.files.map((y) => (y.id === f.id ? { ...y, read: true } : y)); if (!gone()) tell(); return x; }))); if (gone()) return;
      if (read.length && got.every((x) => x.status === 'rejected')) { server = brain.GDRIVE; throw got[0].reason; }
      const whole = read.map((f, i) => got[i].value || f.about || '');
      if (only && whole[0].length > ROOM) { await think(); if (gone()) return; }
      const words = terms(plan.search, plan.words, q); let left = ROOM;
      fs = [...read.map((f, i) => { const room = only ? ROOM : Math.min(24000, Math.max(6000, (left / (read.length - i)) * 1.6)), text = passages(whole[i], words, room); left -= text.length; return { ...f, whole: whole[i], text }; }), ...named.map((f) => ({ ...f, whole: f.about || '', text: (f.about || '').slice(0, 500) }))];
      go('write');
    }
    // No file at all needs no Claude to say so.
    const r = fs.length ? await brain.answer({ q, before, files: fs, only, name }, { signal: ctl.signal, onText: (raw) => { if (gone()) return; const p = parse(raw, fs.length); if (p.text !== run.text || p.found !== run.found) { Object.assign(run, { text: p.text, found: p.found, order: p.order }); tell(); } } }) : { raw: 'no\n' };
    if (gone()) return;
    const p = parse(r.raw, fs.length, true), used = new Set(p.order.map((n) => fs[n - 1].id));
    const sources = p.order.map((n) => { const f = fs[n - 1], said = p.quotes[n], proof = said ? prove(said, f.whole) : null; return { ...slim(f), ...proof, ok: proof ? true : said ? false : null }; });
    const id = newId();
    put('asks', id, { q, at: Date.now(), found: p.found, text: p.text, sources, also: fs.filter((f) => f.opens && !used.has(f.id)).map(slim), words: plan.search, try: p.try, task: p.task, only: only && slim(only), after: before?.id || null, long: fs.some((f) => f.kind === 'pdf' && f.whole.length > 40000), cut: !!r.cut });
    past().slice(KEEP).forEach((x) => del('asks', x.id));
    box.run = null; box.show = id; tell(); return id;
  } catch (e) {
    if (gone() || e?.code === 'cancelled') return;
    if (e?.code === 'refused') run.text = '';
    go('error', { err: brain.why(e, server) });
  }
}
