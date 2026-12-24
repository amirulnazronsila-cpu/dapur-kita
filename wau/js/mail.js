// The inbox: which emails are in it, the pile each belongs to, and moving them out with a way back.
import { get, put, list } from './store.js';
import * as brain from './brain.js';
import { day } from './when.js';

export const PILES = ['reply', 'act', 'know', 'go'];
export const box = { mails: [], open: false, more: false, step: '', done: 0, of: 0, err: '', run: null };
let tell = () => {}, moved = () => {};
export const watch = (paint, onMoved) => { tell = paint; moved = onMoved; };

// ---------- what is remembered between visits ----------
// 'sorted' holds each email's pile and one-line summary, so it is never sorted twice; 'gone' the last ones moved out; 'keep' the senders you want to see.
const notes = () => get('mail', 'sorted')?.items || {}, fresh = new Map();
export const noteOf = (m) => { const n = fresh.get(m.id) || notes()[m.id]; return n && n.date === m.date ? n : null; };
const save = (extra) => put('mail', 'sorted', { items: { ...notes(), ...Object.fromEntries(fresh), ...extra } });
const settled = (m, n) => m.sent || n?.st === 'replied' || n?.st === 'tasked';
export const pileOf = (m) => { const n = noteOf(m); return settled(m, n) ? 'know' : n ? n.p : 'new'; };
export const stateOf = (m) => (m.sent ? 'replied' : noteOf(m)?.st || null);
const RANK = (m) => (stateOf(m) && stateOf(m) !== 'drafted' ? 0 : noteOf(m)?.scam ? 1 : 2);
export const pile = (k) => box.mails.filter((m) => pileOf(m) === k).sort((a, b) => RANK(a) - RANK(b) || (k === 'reply' || k === 'act' ? (noteOf(a).due || '9').localeCompare(noteOf(b).due || '9') : 0));
export const full = (m) => ({ ...m, ...noteOf(m), date: m.date });
const keepers = () => get('mail', 'keep')?.who || [];

export function mark(id, st) {
  const m = box.mails.find((x) => x.id === id); if (!m) return;
  save({ [id]: { p: 'know', ...noteOf(m), date: m.date, st } }); tell();
}
// "Keep this": off the throw-away pile now, and the sender stays off it from here on.
export function keep(m) {
  save({ [m.id]: { ...noteOf(m), p: 'know', scam: undefined } });
  if (m.addr && !keepers().includes(m.addr)) put('mail', 'keep', { who: [m.addr, ...keepers()].slice(0, 300) });
  tell();
}
export function unkeep(m) { save({ [m.id]: { ...noteOf(m), p: 'go' } }); put('mail', 'keep', { who: keepers().filter((a) => a !== m.addr) }); tell(); }

// ---------- reading and sorting ----------
const away = new Map(); // moved out during this visit, so an answer Gmail prepared a moment earlier cannot bring them back
export async function load(more = 0) {
  if (box.step) return;
  Object.assign(box, { step: 'read', err: '', done: 0, of: 0 }); tell();
  try {
    // Always from the newest: emails that left the inbox shift everything after them, so an old page mark cannot be trusted.
    const want = Math.max(50, box.mails.length + more), seen = new Map(); let next = null, pages = 0;
    do { const p = await brain.page(next); for (const m of p.mails) if (away.get(m.id) !== m.date) seen.set(m.id, m); next = p.next; pages += 1; } while (next && seen.size < want - 15 && pages < 12);
    Object.assign(box, { mails: [...seen.values()], more: !!next, open: true, at: Date.now() });
  } catch (e) { Object.assign(box, { step: '', err: brain.why(e, brain.GMAIL) }); tell(); return; }
  box.step = ''; await sort();
}
export async function sort() {
  const todo = box.mails.filter((m) => !m.sent && !noteOf(m));
  if (box.step || !todo.length) return tell();
  Object.assign(box, { step: 'sort', err: '', done: 0, of: todo.length }); tell();
  const mine = keepers(), tasked = new Set(list('days').flatMap((d) => (Array.isArray(d.mail) ? d.mail : [])).filter((m) => m?.state === 'tasked').map((m) => m.id)); // made into tasks from the briefing
  try {
    for (let i = 0; i < todo.length; i += 50) await brain.sortMail(todo.slice(i, i + 50), (m, n) => { fresh.set(m.id, { ...n, ...(n.p === 'go' && !n.scam && mine.includes(m.addr) && { p: 'know' }), ...(tasked.has(m.id) && { st: 'tasked' }), date: m.date }); box.done += 1; tell(); });
  } catch (e) { box.err = brain.why(e); }
  box.step = '';
  if (fresh.size) {
    // Keep notes for what is here, what can still be brought back, and what is older than this page reaches.
    const here = new Set([...box.mails, ...gone()].map((m) => m.id)), oldest = box.more ? box.mails.reduce((a, m) => (m.date && m.date < a ? m.date : a), '9') : '';
    const all = { ...notes(), ...Object.fromEntries(fresh) };
    put('mail', 'sorted', { items: Object.fromEntries(Object.entries(all).filter(([id, n]) => here.has(id) || (n.date || '') < oldest).slice(-400)) });
    fresh.clear();
  }
  tell();
}

// ---------- moving out, and back ----------
export const gone = () => get('mail', 'gone')?.list || [];
export const goneToday = () => { const g = get('mail', 'gone'); return g?.day === day() ? g.n : 0; };
const jot = (list, by) => put('mail', 'gone', { list: list.slice(0, 80), day: day(), n: Math.max(0, goneToday() + by) });
const nap = (ms) => new Promise((r) => setTimeout(r, ms));
const STOP = ['cut', 'needs_reauth', 'server_not_connected', 'server_not_found', 'selection_required', 'not_in_manifest', 'not_granted', 'blocked_by_policy', 'approval_required', 'consent_required', 'cancelled'];

// Gmail takes one email at a time. The first goes alone, so a question about permission is asked once; then four side by side.
async function each(items, job, onDone) {
  const bad = []; let i = 0, stop = null, why = null;
  const one = async (x) => {
    try { await job(x); } catch (e) {
      let last = e;
      if (e?.retryable) { await nap(Math.min(e.retryAfterMs || 700, 4000)); try { await job(x); last = null; } catch (again) { last = again; } }
      if (last) { bad.push(x); why = last; if (STOP.includes(last.code)) stop = last; }
    }
    onDone?.();
  };
  if (items.length) await one(items[i++]);
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < items.length) { const x = items[i++]; if (stop) bad.push(x); else await one(x); } }));
  return { bad, why: why && brain.why(why, brain.GMAIL) };
}
const put_back = (mails) => { const ids = new Set(box.mails.map((m) => m.id)); box.mails = [...box.mails, ...mails.filter((m) => !ids.has(m.id))].sort((a, b) => String(b.date).localeCompare(String(a.date))); };
const going = new Set();

export async function move(mails, how) {
  const ids = new Set(mails.map((m) => m.id)), run = { how, of: mails.length, done: 0 };
  box.mails = box.mails.filter((m) => !ids.has(m.id)); mails.forEach((m) => away.set(m.id, m.date));
  jot([...mails.map(({ snippet, ...m }) => ({ ...m, how, at: Date.now() })), ...gone().filter((g) => !ids.has(g.id))], mails.length);
  box.run = run; tell();
  const work = each(mails, (m) => brain.takeOut(m.id, how), () => { run.done += 1; tell(); });
  going.add(work); const r = await work; going.delete(work);
  if (r.bad.length) {
    const back = new Set(r.bad.map((m) => m.id));
    r.bad.forEach((m) => away.delete(m.id)); jot(gone().filter((g) => !back.has(g.id)), -r.bad.length); put_back(r.bad);
  }
  if (box.run === run) box.run = null;
  moved(mails.filter((m) => !r.bad.includes(m)), true); tell();
  return r;
}
export async function restore(mails) {
  await Promise.allSettled([...going]); // never cross an email that is still on its way out
  const all = new Map(gone().map((g) => [g.id, g])), items = mails.map((m) => all.get(m.id)).filter(Boolean);
  const run = { how: 'back', of: items.length, done: 0 }; box.run = run; tell();
  const r = await each(items, (g) => brain.bringBack(g.id, g.how), () => { run.done += 1; tell(); });
  const ok = items.filter((g) => !r.bad.includes(g)), ids = new Set(ok.map((g) => g.id));
  ok.forEach((g) => away.delete(g.id)); jot(gone().filter((g) => !ids.has(g.id)), -ok.length);
  put_back(ok.map(({ how, at, ...m }) => ({ snippet: '', ...m })));
  if (box.run === run) box.run = null;
  moved(ok, false); tell();
  return r;
}
