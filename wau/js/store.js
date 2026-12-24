// Your data. Inside Claude it lives in the page's private store (only you can read it, on every device).
// Where that store cannot be reached it is kept in this browser, and moves into the store by itself once it answers.
const LISTS = ['tasks', 'notes', 'goals', 'people', 'prefs', 'days', 'rems', 'mail', 'asks', 'weeks', 'chats', 'outbox'];
export const S = Object.fromEntries(LISTS.map((l) => [l, new Map()]));
// ready: enough to show. fresh: every list has come from the store itself, not from a copy kept since last time. cut: opened in Claude, yet Claude gave no store.
export const state = { mode: 'opening', ready: false, fresh: false, slow: false, lost: false, cut: false };
// tasks: told when this device changes one. chats, outbox, prefs: told of any change, from any device. cut, back: see link.js
export const hooks = { tasks: () => {}, cut: () => {}, back: () => {} };
export const asked = {}; // what Claude answered when asked for each service: { ok, ms }
export const own = window.wauHome || null; // Wau on its own website, where site/home.js takes Claude's place
let root = null, tell = () => {}, oops = () => {}, late = 0;
const chains = {}, mine = {}; // mine: what this device still holds alone, list by list

export const use = async (name) => {
  const at = performance.now(); let got = null;
  try { got = (await (own || window.claude)?.use?.(name)) || null; } catch { /* the same as not there */ }
  asked[name] = { ok: !!got, ms: Math.round(performance.now() - at) }; return got;
};
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const held = (l) => { try { return new Map(Object.entries(JSON.parse(localStorage.getItem('wau.' + l) || '{}'))); } catch { return new Map(); } };
const store = (l, m) => (m.size ? localStorage.setItem('wau.' + l, JSON.stringify(Object.fromEntries(m))) : localStorage.removeItem('wau.' + l));
const slowly = () => { clearTimeout(late); late = setTimeout(() => { state.slow = true; tell(); }, 10000); }, settle = () => { clearTimeout(late); state.slow = false; };

export async function open(onChange, onError) {
  tell = onChange; oops = onError; slowly();
  for (const l of LISTS) S[l] = held(l);
  if (await join(false)) return;
  settle(); state.mode = 'device'; state.ready = true; state.cut = !!window.claude?.use; tell();
  if (!state.cut) return;
  hooks.cut();
  for (let i = 0; ; i++) { await new Promise((r) => setTimeout(r, ([4, 8, 18, 30][i] || 60) * 1000)); if (await join(true)) return; }
}
async function join(same) {
  const [db, user] = await Promise.all([use('db'), use('user')]), uid = db && user ? await user.id().catch(() => null) : null;
  if (user && db && !uid) asked.user.ok = false;
  if (!uid) return false;
  Object.assign(state, { mode: 'cloud', ready: false, cut: false }); slowly();
  root = (l) => db.collection(`data/users/${uid}/lists/${l}`);
  const heard = new Set(), sure = new Set(), moves = [];
  for (const l of LISTS) {
    mine[l] = ['chats', 'outbox'].includes(l) ? new Map() : held(l); // an answer to a person never leaves because of this
    const q = l === 'days' ? root(l).orderBy('date', 'desc').limit(9) : root(l);
    q.onSnapshot((snap) => {
      const there = new Map(snap.docs.map((d) => [d.id, d.data()])), now = !snap.metadata.fromCache;
      S[l] = new Map([...mine[l], ...there]);
      if (now || !snap.empty || snap.metadata.whole) heard.add(l); // whole: a copy that is known to hold every list, so an empty one is really empty
      if (now) { settle(); if (!sure.has(l)) { sure.add(l); moves.push(bring(l)); if (sure.size === LISTS.length) { state.fresh = true; Promise.all(moves).then((n) => hooks.back(n.reduce((a, b) => a + b, 0), same)); } } }
      state.ready = heard.size === LISTS.length;
      tell(l); if (l !== 'tasks') hooks[l]?.();
    }, () => { settle(); state.lost = true; tell(); });
  }
  return true;
}
// Moves what this device kept by itself into your store, and only then lets go of it here. Nothing already there is written over:
// where both hold the same week or your settings, only what is missing there is added, and two closing sentences are kept as two.
const both = {
  prefs: (a, b, id) => { const add = id === 'me' ? ['name', 'tone'].filter((k) => a[k] && !b[k]) : []; return add.length ? { ...b, ...Object.fromEntries(add.map((k) => [k, a[k]])) } : null; },
  weeks: (a, b) => ({ ...a, ...b, fates: { ...a.fates, ...b.fates }, keep: [...new Set([b.keep, a.keep].filter(Boolean))].join(' ').slice(0, 1000) }),
};
async function bring(l) {
  const m = mine[l]; if (!m.size) return 0;
  let n = 0;
  await Promise.all([...m].map(([id, d]) => {
    const k = l + '/' + id, move = async () => {
      if (!m.has(id)) return;
      const r = root(l).doc(id), s = await r.get(), all = s.exists ? both[l]?.(d, s.data(), id) : d;
      if (all) await r.set(all); if (!s.exists) n++; m.delete(id);
    };
    return (chains[k] = (chains[k] || Promise.resolve()).then(move).catch(() => { /* it stays here, and is tried again at the next opening */ }));
  }));
  try { store(l, m); } catch { /* full or closed: tried again at the next opening */ }
  return ['tasks', 'notes', 'goals'].includes(l) ? n : 0;
}
const keep = (l) => { try { store(l, S[l]); } catch { oops(); } };

// One write at a time per item, in order.
function write(l, id, job) {
  const k = l + '/' + id;
  chains[k] = (chains[k] || Promise.resolve()).then(job).catch(() => oops());
  return chains[k];
}
export function put(l, id, data) {
  const clean = JSON.parse(JSON.stringify(data));
  S[l] = new Map(S[l]).set(id, clean);
  tell(l); hooks[l]?.();
  if (!root) return keep(l);
  return write(l, id, () => root(l).doc(id).set(clean));
}
export function del(l, id) {
  S[l] = new Map(S[l]); S[l].delete(id);
  tell(l); hooks[l]?.();
  if (!root) return keep(l);
  if (mine[l]?.delete(id)) try { store(l, mine[l]); } catch { /* fine */ }
  return write(l, id, () => root(l).doc(id).delete());
}
export const list = (l) => [...S[l]].map(([id, d]) => ({ id, ...d }));
export const get = (l, id) => S[l].get(id);
export const patch = (l, id, d) => (S[l].has(id) ? put(l, id, { ...S[l].get(id), ...d }) : null);
// Only one open Wau may take an item: whoever holds it reads what is really stored now.
export async function claim(l, id, holder) {
  if (!root) return get(l, id) || null;
  const d = root(l).doc(id);
  try { if (!(await d.acquire({ holder, ttlMs: 60000 })).acquired) return null; const s = await d.get(); return s.exists ? s.data() : null; } catch { return null; }
}
