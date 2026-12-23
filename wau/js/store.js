// Your data. Inside Claude it lives in the page's private store (only you can read it, on every device).
// Outside Claude it falls back to this browser.
const LISTS = ['tasks', 'notes', 'goals', 'people', 'prefs', 'days', 'rems', 'mail', 'asks', 'weeks', 'chats', 'outbox'];
export const S = Object.fromEntries(LISTS.map((l) => [l, new Map()]));
export const state = { mode: 'opening', ready: false, slow: false, lost: false };
export const hooks = { tasks: () => {} }; // tasks: told when this device changes one. chats, outbox, prefs: told of any change, from any device
let root = null, tell = () => {}, oops = () => {};
const chains = {};

export const use = async (name) => { try { return window.claude?.use ? await window.claude.use(name) : null; } catch { return null; } };
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export async function open(onChange, onError) {
  tell = onChange; oops = onError;
  const timer = setTimeout(() => { state.slow = true; tell(); }, 10000);
  const settle = () => { clearTimeout(timer); state.slow = false; };
  const [db, user] = await Promise.all([use('db'), use('user')]);
  const uid = db && user ? await user.id().catch(() => null) : null;
  if (!uid) { settle(); return local(); }
  state.mode = 'cloud';
  root = (l) => db.collection(`data/users/${uid}/lists/${l}`);
  const heard = new Set();
  for (const l of LISTS) {
    const q = l === 'days' ? root(l).orderBy('date', 'desc').limit(9) : root(l);
    q.onSnapshot((snap) => {
      S[l] = new Map(snap.docs.map((d) => [d.id, d.data()]));
      if (!snap.metadata.fromCache || !snap.empty) heard.add(l);
      if (!snap.metadata.fromCache) settle();
      state.ready = heard.size === LISTS.length;
      tell(l); if (l !== 'tasks') hooks[l]?.();
    }, () => { settle(); state.lost = true; tell(); });
  }
}

function local() {
  state.mode = 'device'; state.ready = true;
  for (const l of LISTS) {
    try { S[l] = new Map(Object.entries(JSON.parse(localStorage.getItem('wau.' + l) || '{}'))); } catch { /* start empty */ }
  }
  tell();
}
const keep = (l) => { try { localStorage.setItem('wau.' + l, JSON.stringify(Object.fromEntries(S[l]))); } catch { oops(); } };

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
