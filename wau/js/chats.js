// The chats behind the Messages screen, in two places at once:
// on the computer they come from Beeper; on the phone they come from locked copies the computer leaves in Wau's store.
import { t } from './i18n.js';
import { list, put, del, claim, newId, state } from './store.js';
import { pc, begin, askAccess, manage, tray } from './desk.js';
import * as bee from './beeper.js';
import { newLink, seal, unseal, tag, isCode } from './seal.js';
export { pc };

// step: '' not known yet, access, beeper, key, apps, on
// rights: what the key may do, null when Beeper does not say
export const box = { step: '', err: '', busy: false, apps: [], chats: [], alive: false, seen: 0, codeBad: false, rights: null };
let tell = () => {}, pref = () => ({}), icon = null, timer = 0, full = 0;
const now = () => Date.now(), HOLDER = 'pc-' + newId();
export const watch = (f, prefs, picture) => { tell = f; pref = prefs; icon = picture; };

// ---------- who is waiting ----------
const NICE = /\b(thank you|terima kasih|sama[- ]sama|no problem|see you|good night|selamat malam|selamat tengah hari|jumpa (esok|nanti)|so much|you too)\b/gi;
const NODS = new Set('ok okay okey oke okie okk oklah k kk baik baiklah noted tq tqvm tqsm ty thanks thx trimas welcome np alright sure cun mantap nice great lol insyaallah inshaallah insyallah waalaikumussalam wslm bye banyak cikgu encik puan tuan cik bro sis kak abang bang sir boss bos semua all ya la lah'.split(' '));
// "Ok", "terima kasih cikgu", a thumbs up or a sticker closes a chat. It is not a question left open.
export function closes(m) {
  if (m.kind === 'sticker' || m.kind === 'gone') return true; if (m.kind && !m.text) return false; if (m.kind || m.text.length > 80 || m.text.includes('?')) return false;
  const w = m.text.replace(NICE, ' ').toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  return w.every((x) => NODS.has(x) || /^(ha|he|hi){2,}h?$/.test(x)) && !(w.length === 1 && w[0] === 'ya');
}
let skips = {}; try { skips = JSON.parse(localStorage.getItem('wau.skip') || '{}'); } catch { /* start empty */ }
const mark = (c) => c.last?.id || String(c.at), farMark = (c) => (c.last ? tag(c.last.id) : String(c.at)), skipped = (c) => skips[c.id] === mark(c);
const note = (id, v) => { delete skips[id]; if (v) skips[id] = v; skips = Object.fromEntries(Object.entries(skips).slice(-300)); try { localStorage.setItem('wau.skip', JSON.stringify(skips)); } catch { /* until closed */ } };
const fresh = (c, days = 14) => now() - Date.parse(c.last?.at || c.at || 0) < days * 864e5;
const quiet = (c) => c.muted || c.low || c.ro || c.bot;
export const waits = (c) => !c.group && !quiet(c) && fresh(c) && !skipped(c) && (c.last ? !c.last.me && !c.last.notice && !closes(c.last) : c.unread > 0);
const calls = (c) => c.group && c.unread > 0 && !c.low && !c.ro && fresh(c) && !skipped(c) && (c.named || !c.muted);
const late = (c) => String(c.last?.at || c.at);

export const mode = () => (pc.here ? 'pc' : pref().link ? 'phone' : 'none');
const source = () => (mode() === 'pc' ? box.chats : mode() === 'phone' ? [...far.values()] : []);
export const waiting = () => source().filter((c) => waits(c) && !answered(c)).sort((a, b) => late(a).localeCompare(late(b))); // the longest wait first
export const groups = () => source().filter((c) => calls(c) && !answered(c)).sort((a, b) => !!b.named - !!a.named || late(b).localeCompare(late(a)));
export const rest = () => { const up = new Set([...waiting(), ...groups()].map((c) => c.id)); return source().filter((c) => !up.has(c.id) && !c.low).slice(0, 60); };
export const find = (id) => source().find((c) => c.id === id);
export const ready = () => (mode() === 'pc' ? box.step === 'on' : mode() === 'phone' && !!code() && !box.codeBad);

// ---------- on the computer ----------
export async function start() { await begin(icon); if (pc.here) await connect(); tell(); }
const plan = (ms) => { clearTimeout(timer); timer = setTimeout(tick, ms); };
const again = () => { if (pc.here && pc.access === 'granted') plan(box.step === 'on' && !box.err ? (document.hidden ? 40000 : 15000) : 8000); };
async function tick() { if (box.busy) return again(); if (box.step === 'on' && !box.err) { try { await refresh(); } catch (e) { trouble(e); } tell(); again(); } else await connect(); }
function trouble(e) {
  const c = e?.code;
  if (['closed', 'timeout'].includes(c)) box.alive = false;
  if (c === 'not_allowed' || c === 'turned_off') { pc.access = 'prompt'; box.step = 'access'; box.err = ''; } // a new version of Wau has to be allowed again
  else if (c === 'bad_key' || c === 'no_right') { box.step = 'key'; box.err = bee.why(e); } else if (box.step === 'on') box.err = bee.why(e); // what was read stays on screen
  else { box.step = 'beeper'; box.err = ['closed', 'timeout'].includes(c) ? '' : bee.why(e); }
}
export async function connect() {
  if (!pc.here || box.busy) return; if (pc.access !== 'granted') { box.step = 'access'; return tell(); }
  box.busy = true; tell();
  try {
    await bee.alive(); box.alive = true;
    if (!bee.hasKey() && !(await bee.load())) { box.step = 'key'; box.err = ''; } else { box.apps = await bee.accounts(); if (box.apps.length) await refresh(true); box.step = box.apps.length ? 'on' : 'apps'; box.err = ''; if (!box.rights) bee.rights().then((r) => { if (r) { box.rights = r; tell(); } }); }
  } catch (e) { trouble(e); }
  box.busy = false; tell(); if (box.step !== 'access' && !(box.step === 'key' && box.alive)) again(); if (box.step === 'on') passOn();
}
export async function allow() { try { await askAccess(); box.err = ''; } catch (e) { box.err = bee.why(e); } return connect(); }
export async function reallow() { await manage(); return connect(); }
export async function giveKey(key) { // tried first, kept only if it works
  await bee.accounts(key); const r = await bee.rights(key); if (r && !r.write) throw { code: 'no_right' }; // one that can only read would fail at the first answer
  await bee.setKey(key); box.rights = r; box.step = ''; return connect();
}
export async function takeKey(set) { if (bee.link()) await unlink(set); await bee.dropKey(); clearTimeout(timer); talks.clear(); Object.assign(box, { step: '', err: '', chats: [], apps: [], rights: null }); return connect(); }
export const check = async () => { clearTimeout(timer); full = 0; await tick(); };
async function refresh(all) {
  all ||= now() - full > 6e5; const got = await bee.chats(all ? 90 : 40); if (all) full = now();
  const ids = new Set(got.map((c) => c.id)), was = new Map(box.chats.map((c) => [c.id, c]));
  for (const c of got) { const o = was.get(c.id); if (o?.said && now() - Date.parse(o.said.at) < 6e5 && !(c.last && (c.last.at >= o.said.at || (c.last.me && flat(c.last.text) === flat(o.said.text))))) { c.last = c.said = o.said; c.unread = 0; } } // your own words, before Beeper lists them
  box.chats = all ? got : [...got, ...box.chats.filter((c) => !ids.has(c.id))]; box.seen = now();
  for (const c of got) { const k = talks.get(c.id); if (k?.items && c.last && k.items.at(-1)?.id !== c.last.id) read(c.id, true); }
  if (icon) tray(icon, tip()); passOn();
}
const tip = () => { const n = waiting().length; return `Wau: ${n ? t(n === 1 ? 't_wait1' : 't_wait', { n }) : t('t_clear')}`; };

// ---------- one conversation ----------
const talks = new Map(), flat = (s) => String(s).replace(/[\s*_~`\\]+/g, '').toLowerCase();
export const talk = (id) => (mode() === 'phone' ? { items: [...(far.get(id)?.msgs || []), ...sentFrom(id)], more: false } : talks.get(id) || {});
export async function read(id, again) {
  if (mode() !== 'pc') return; const k = talks.get(id) || {}; talks.set(id, k); if (k.busy || (k.items && !again)) return;
  k.busy = true; k.err = ''; if (!k.items) tell();
  try {
    const p = await bee.messages(id), have = new Set(p.items.map((m) => m.id)), first = p.items[0]?.at || '', mine = p.items.filter((m) => m.me);
    const older = (k.items || []).filter((m) => !m.own && !have.has(m.id) && m.at < first), own = (k.items || []).filter((m) => m.own && now() - Date.parse(m.at) < 6e5 && !mine.some((x) => flat(x.text) === flat(m.text) && Date.parse(x.at) > Date.parse(m.at) - 12e4));
    for (const m of mine) if (lost.some((x) => x.chat === id && flat(x.text) === flat(m.text) && Math.abs(Date.parse(m.at) - x.at) < 12e4)) m.bad = true;
    k.items = [...older, ...p.items, ...own]; if (!older.length) { k.more = p.more; k.cursor = p.cursor; }
  } catch (e) { k.err = bee.why(e); }
  k.busy = false; tell();
}
export async function earlier(id) {
  const k = talks.get(id); if (!k?.more || k.busy) return; k.busy = true; tell();
  try { const p = await bee.messages(id, k.cursor), have = new Set(k.items.map((m) => m.id)); k.items = [...p.items.filter((m) => !have.has(m.id)), ...k.items]; k.more = p.more; k.cursor = p.cursor; } catch (e) { k.err = bee.why(e); }
  k.busy = false; tell();
}
// Sends once. Resolves to sent, going (Beeper is still at it), queued (the computer will do it) or fails with the reason.
export async function send(id, text, onLate) {
  if (mode() === 'phone') return queue(id, { do: 'reply', text });
  const at = new Date().toISOString(); let r; try { r = await bee.send(id, text); } catch (e) { if (e?.code === 'no_right') { box.rights = { read: true, write: false }; tell(); } throw e; } if (r.st === 'fail') throw { code: 'fail', note: r.note };
  const said = { id: 'own' + newId(), me: true, own: true, at, text, ...(r.st === 'going' && { going: true }) }, k = talks.get(id), c = find(id);
  if (r.ref) follow(r.ref, said, c, onLate); else if (r.st === 'sent') prove();
  if (k?.items) k.items = [...k.items, said]; if (c) { c.last = c.said = said; c.unread = 0; }
  bee.markRead(id).catch(() => {}); setTimeout(() => read(id, true), 2500); if (icon) tray(icon, tip()); tell(); passOn(); return r.st;
}
// An answer whose last word is not in yet is watched for ten minutes. One that fails late comes back to the person, words and all.
let lost = []; const nap = (s) => new Promise((r) => setTimeout(r, s * 1000));
async function follow(ref, said, c, onLate) {
  for (const s of [2, 3, 5, 10, 20, 40, 80, 160, 280]) {
    await nap(s); let f; try { f = await bee.fate(ref); } catch { continue; } if (f.st === 'going') continue;
    delete said.going; if (f.st === 'taken') { tell(); continue; }
    if (f.st === 'ok') prove(); else { said.bad = true; if (onLate) onLate(f.note); lost = [{ id: 'late' + newId(), chat: ref.chat, who: c?.name || '…', app: c?.app, text: said.text, at: Date.parse(said.at), st: 'fail', why: f.note }, ...lost].slice(0, 20); }
    if (c) read(c.id, true); return tell();
  }
}
// Whether a real message has been taken by a real app from this computer at least once.
const prove = () => { try { localStorage.setItem('wau.sent', '1'); } catch { /* asked again next time */ } };
export const proven = () => { try { return !!localStorage.getItem('wau.sent'); } catch { return true; } };
// One real message, sent only when the person presses the button, with every step looked at.
// What it found is kept in Wau's own store without any name, number, message or key, so a fault can be found without guessing.
const plain = (s) => (String(s || '').match(/\b[a-z]{2,20}\b/g) || []).slice(0, 16).join(' '), coded = (s) => String(s || '').replace(/[^A-Za-z_. ]/g, '').slice(0, 60);
export function arrived() { const { id, ...r } = list('prefs').find((x) => x.id === 'trial') || {}; put('prefs', 'trial', { ...r, st: 'ok', last: 'seen' }); prove(); tell(); } // the person saw it on the phone, though the app never said so
export async function trial(id, text, on) {
  const c = find(id), at = now(), r = { at, self: !!c.self, app: c.app, step: '' }, go = (k) => { r.step = k; on(k); };
  const end = async (st, o) => { put('prefs', 'trial', { ...r, st, ms: now() - at }); check(); return { st, app: c.app, step: r.step, ...o }; };
  try {
    go('open'); r.beeper = (await bee.alive()).version;
    go('key'); const g = await bee.rights(); r.key = g ? (g.write ? 'write' : 'read') : 'unknown'; if (g) box.rights = g; if (g && !g.write) throw { code: 'no_right' };
    go('app'); const a = (await bee.accounts()).filter((x) => x.app === c.app); if (a.length && !a.some((x) => x.ok)) throw { code: 'app_off' };
    go('send'); const s = await bee.send(id, text); if (s.st === 'fail') { r.step = 'taken'; r.why = coded(s.why); throw { code: 'fail', note: s.note }; }
    go('taken'); let f = { st: s.ref ? 'going' : s.st === 'sent' ? 'ok' : 'going' };
    for (const n of s.ref ? [2, 3, 5, 10, 15, 25] : []) { await nap(n); f = await bee.fate(s.ref).catch(() => f); if (['ok', 'fail'].includes(f.st) || (f.st === 'taken' && now() - at > 2e4)) break; }
    r.last = f.st; if (f.st === 'fail') { r.why = coded(f.why); throw { code: 'fail', note: f.note }; }
    if (f.st !== 'ok') return await end('slow'); prove(); return await end('ok', { at: now() });
  } catch (e) { r.code = String(e?.code || 'other').slice(0, 20); r.http = e?.status || 0; r.words = plain(e?.note || e?.detail); return await end('fail', { code: r.code, note: e?.note, why: bee.why(e) }); }
}
export function skip(id, back) { const c = find(id); if (!c) return; note(c.id, back ? '' : mark(c)); if (mode() === 'phone') queue(id, { do: back ? 'unskip' : 'skip', n: mark(c) }).catch(() => {}); tell(); passOn(); }
export async function seen(id) { if (mode() === 'phone') { await queue(id, { do: 'read' }); note(id, mark(find(id))); } else { await bee.markRead(id); const c = find(id); if (c) { c.unread = 0; c.named = false; } passOn(); } tell(); }
export const openIn = (id) => bee.showIn(id).catch(() => {});

// ---------- passing it on to the phone, only when switched on ----------
const LIMIT = 12 * 36e5, SHOWN = 20;
let far = new Map(), told = new Map(), beat = 0, passing = false, asked = false, posting = false, more = false;
const mine = () => { const l = bee.link(); return l && pref().link?.id === l.id ? l : null; }; // a lock made on another computer is not ours to use
const small = ({ id, key, ...m }) => ({ ...m, text: m.text.slice(0, 900) });
async function wipe() { await Promise.all([...list('chats').map((x) => del('chats', x.id)), ...list('outbox').map((x) => del('outbox', x.id))]); told.clear(); beat = 0; }
export async function linkUp(set) { const l = newLink(); await wipe(); await bee.setLink(l); set({ link: { id: l.id } }); setTimeout(passOn, 50); return l.code; }
export async function unlink(set) { set?.({ link: null }); if (pc.here && bee.link()) await bee.setLink(null).catch(() => {}); held = null; try { localStorage.removeItem('wau.link'); } catch { /* fine */ } far = new Map(); await wipe(); tell(); }
export const linkCode = () => mine()?.code || '';
export async function passOn() {
  if (!pc.here || box.step !== 'on' || !state.fresh || state.mode !== 'cloud') return; // an older copy may not know that this is switched on
  if (bee.link() && !mine()) { await bee.setLink(null).catch(() => {}); told.clear(); if (!pref().link) await wipe(); return; } // switched off, or moved, from another device
  const l = mine(); if (!l) return; if (passing) { asked = true; return; } passing = true;
  try {
    const want = [...waiting(), ...groups()].slice(0, SHOWN), keep = new Set(['pc']);
    for (const c of want) {
      const id = tag(c.id); keep.add(id); let k = talks.get(c.id);
      if (!k?.items || (c.last && k.upTo !== c.last.id && !k.items.some((m) => m.id === c.last.id))) { await read(c.id, true); k = talks.get(c.id); if (k) k.upTo = c.last?.id; }
      const x = { app: c.app, name: c.name, group: c.group, unread: c.unread, at: c.at, ...(c.named && { named: true }), ...(c.muted && { muted: true }), last: c.last && { ...small(c.last), id: tag(c.last.id) }, msgs: (k?.items || []).slice(-14).map(small) }, s = JSON.stringify(x);
      if (mine()?.id !== l.id) return; if (told.get(id) !== s) { told.set(id, s); await put('chats', id, { box: await seal(l, 'chats/' + id, x) }); }
    }
    for (const x of list('chats')) if (!keep.has(x.id)) { told.delete(x.id); await del('chats', x.id); }
    if (now() - beat > 29e4) { beat = now(); await put('chats', 'pc', { at: beat, box: await seal(l, 'chats/pc', { apps: box.apps.map((a) => a.app) }) }); }
  } finally { passing = false; if (asked) { asked = false; setTimeout(passOn, 200); } }
  deliver();
}
// Replies written on the phone. Each is taken by one window, written down as taken, then sent once. If anything is unclear it is never sent again by itself.
export async function deliver() {
  const l = pc.here && box.step === 'on' && !box.err && mine(); if (!l) return; if (posting) { more = true; return; } posting = true;
  try {
    const all = list('outbox').sort((a, b) => a.at - b.at); if (all.length) { await bee.load(); if (mine()?.id !== l.id) return; } // another window may have written down more
    for (const { id: oid, ...o } of all) {
      if (!['wait', 'sending'].includes(o.st)) { if (now() - o.at > 864e5) await del('outbox', oid); continue; }
      const x = await unseal(l, 'outbox/' + oid, o.box), c = x && box.chats.find((k) => tag(k.id) === x.chat), end = async (st, why) => put('outbox', oid, { ...o, st, ...(why && { why: await seal(l, 'why/' + oid, why) }) });
      if (!x) { await del('outbox', oid); continue; } // not written by your phone
      if (bee.isDone(oid)) { if (now() - (o.took || 0) > 12e4) await end(c && await bee.wasSent(c.id, x.text, o.took || o.at).catch(() => false) ? 'sent' : 'unsure'); continue; }
      if (!c) { await end('fail', 'gone'); continue; } if (x.do === 'reply' && now() - x.at > LIMIT) { await end('old'); continue; }
      const held = await claim('outbox', oid, HOLDER); if (held?.st !== 'wait') continue;
      await bee.setDone(oid);
      if (x.do !== 'reply') { if (x.do === 'read') { await bee.markRead(c.id).catch(() => {}); c.unread = 0; } else if (x.n === farMark(c)) note(c.id, x.do === 'skip' ? mark(c) : ''); await del('outbox', oid); tell(); setTimeout(passOn, 50); continue; }
      o.took = now(); await end('sending');
      try { await send(c.id, String(x.text).slice(0, 4000), (why) => end('fail', why || '')); await end('sent'); } catch (e) { await end(e?.code === 'unsure' ? 'unsure' : 'fail', e?.note || ''); }
    }
  } finally { posting = false; if (more) { more = false; setTimeout(deliver, 50); } }
}

// ---------- on the phone ----------
let held = null; try { held = JSON.parse(localStorage.getItem('wau.link') || 'null'); } catch { /* asked for again */ }
const code = () => (held && held.id === pref().link?.id && isCode(held.code) ? held : null);
export const needsCode = () => mode() === 'phone' && (!code() || box.codeBad);
const boxes = new Map(), notes = new Map(), whys = new Map(); let run = 0;
export async function enter(c) { const l = { id: pref().link?.id, code: c }, beatDoc = list('chats').find((x) => x.id === 'pc'); if (!beatDoc) throw { code: 'no_pc' }; if (!(await unseal(l, 'chats/pc', beatDoc.box))) throw { code: 'no_match' }; held = l; try { localStorage.setItem('wau.link', JSON.stringify(l)); } catch { /* until closed */ } box.codeBad = false; await arrive(); }
export async function arrive() { // something changed in the store
  if (mode() === 'pc') { if (bee.link()) { if (!mine()) passOn(); else deliver(); } return; }
  const l = mode() === 'phone' && code(); if (!l) { if (far.size) { far = new Map(); tell(); } return; }
  const my = ++run, next = new Map(), pcDoc = list('chats').find((x) => x.id === 'pc');
  for (const x of list('chats')) if (x.id !== 'pc') { if (boxes.get(x.id)?.box !== x.box) boxes.set(x.id, { box: x.box, c: await unseal(l, 'chats/' + x.id, x.box) }); const c = boxes.get(x.id).c; if (c) next.set(x.id, { ...c, id: x.id }); }
  for (const o of list('outbox')) { if (!notes.has(o.id)) notes.set(o.id, await unseal(l, 'outbox/' + o.id, o.box)); if (o.why && !whys.has(o.id)) whys.set(o.id, String((await unseal(l, 'why/' + o.id, o.why)) || '').slice(0, 200)); }
  if (my !== run) return; box.codeBad = !!pcDoc && !next.size && !(await unseal(l, 'chats/pc', pcDoc.box)); far = next; tell();
}
export const pcSeen = () => list('chats').find((x) => x.id === 'pc')?.at || 0;
export const pcOn = () => now() - pcSeen() < 11 * 6e4;
async function queue(chat, x) { const id = newId(), at = now(), c = find(chat), all = { ...x, chat, at, who: c?.name, app: c?.app }; notes.set(id, all); await put('outbox', id, { st: 'wait', at, box: await seal(code(), 'outbox/' + id, all) }); return 'queued'; }
const sentFrom = (chat) => list('outbox').filter((o) => { const x = notes.get(o.id); return x?.do === 'reply' && x.chat === chat && !(o.st === 'sent' && far.get(chat)?.msgs.some((m) => m.me && flat(m.text) === flat(x.text))); }).sort((a, b) => a.at - b.at).map((o) => ({ id: o.id, me: true, at: new Date(o.at).toISOString(), text: notes.get(o.id).text, st: o.st, why: whys.get(o.id), out: true }));
export const cancel = (id) => { if (!lost.some((x) => x.id === id)) return del('outbox', id); lost = lost.filter((x) => x.id !== id); tell(); };
// Answered from here already, unless they have written again since.
const answered = (c) => mode() === 'phone' && sentFrom(c.id).some((m) => ['wait', 'sending', 'sent'].includes(m.st) && m.at > late(c));
export const outs = () => (mode() === 'pc' ? lost : (mode() === 'phone' && code() ? list('outbox') : []).map((o) => ({ ...o, x: notes.get(o.id) })).filter((o) => o.x?.do === 'reply' && o.st !== 'sent').sort((a, b) => b.at - a.at).map((o) => ({ id: o.id, chat: o.x.chat, who: o.x.who || '…', app: o.x.app, text: o.x.text, st: o.st, why: whys.get(o.id) })));
