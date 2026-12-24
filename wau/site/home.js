// Wau at home on its own website. It gives the app what Claude otherwise lends it: a private store that every device shares, who you are, and a voice.
// Each device keeps a copy, so Wau opens at once and works without a signal. What you change there is sent as soon as there is one.
const LISTS = ['tasks', 'notes', 'goals', 'people', 'prefs', 'days', 'weeks'], KEEP = 'wau.home';
const docs = Object.fromEntries(LISTS.map((l) => [l, new Map()])), wait = new Map(), ears = new Set(), extra = new Map();
let rev = 0, whole = false, live = false;
export const home = { off: false, about: null, onChange: () => {}, onDoor: () => {}, onBad: () => {} };

// ---------- the copy on this device ----------
const has = () => { try { return JSON.parse(localStorage.getItem(KEEP) || 'null'); } catch { return null; } };
function save() {
  try { localStorage.setItem(KEEP, JSON.stringify({ rev, whole, about: home.about, wait: [...wait.values()], docs: Object.fromEntries(LISTS.map((l) => [l, Object.fromEntries(docs[l])])) })); return true; } catch { return false; }
}
export function restore() {
  const b = has(); if (!b) return false;
  for (const o of b.wait || []) wait.set(o.l + '/' + o.id, o);
  if (!b.whole) return false;
  rev = b.rev; whole = true; home.about = b.about; for (const l of LISTS) docs[l] = new Map(Object.entries(b.docs?.[l] || {})); return true;
}
// Signed out: nothing of the person's stays here, except what was written and never sent, which goes in after the next sign-in.
function forget(all) {
  rev = 0; whole = live = false; home.about = null; for (const l of LISTS) docs[l] = new Map(); if (all) wait.clear();
  try { if (wait.size) save(); else localStorage.removeItem(KEEP); for (const k of Object.keys(localStorage)) if (k.startsWith('wau.') && !['wau.lang', 'wau.placed', KEEP].includes(k)) localStorage.removeItem(k); sessionStorage.clear(); } catch { /* fine */ }
}

// ---------- talking to the server ----------
export async function call(method, path, body) {
  let r; const stop = AbortSignal.timeout?.(20000);
  try { r = await fetch('/api' + path, { method, credentials: 'same-origin', cache: 'no-store', signal: stop, ...(method !== 'GET' && { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}) }) }); } catch { throw { code: 'off' }; }
  let d = {}; try { d = await r.json(); } catch { if (r.ok) throw { code: 'off' }; }
  if (r.ok) return d;
  throw { code: r.status >= 500 && r.status !== 507 ? 'off' : d.why || 'off', ...d };
}
function show(e) {
  let ds = [...(docs[e.l] || extra.get(e.l) || new Map())]; if (e.by) ds.sort(([, a], [, b]) => (e.down ? -1 : 1) * String(a[e.by] ?? '').localeCompare(String(b[e.by] ?? ''))); if (e.max) ds = ds.slice(0, e.max);
  e.f({ docs: ds.map(([id, d]) => ({ id, exists: true, data: () => d })), empty: !ds.length, metadata: { fromCache: !live, whole } });
}
const tell = (l) => { for (const e of ears) if (!l || e.l === l) show(e); };
function take(r) {
  const first = !live, hit = new Set();
  if (r.full) { for (const l of LISTS) { docs[l] = new Map(); hit.add(l); } }
  for (const { l, id, d } of r.items) if (docs[l]) { if (d) docs[l].set(id, d); else docs[l].delete(id); hit.add(l); }
  for (const { l, id, d } of wait.values()) if (docs[l]) { if (d) docs[l].set(id, d); else docs[l].delete(id); } // what is still on its way out counts here already
  if (docs.days.size > 14) docs.days = new Map([...docs.days].sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 14));
  const was = JSON.stringify(home.about); rev = r.rev; home.about = r.about; live = whole = true;
  if (hit.size || first || was !== JSON.stringify(home.about)) save();
  if (first) tell(); else hit.forEach(tell);
  if (was !== JSON.stringify(home.about)) home.onChange();
}
// First what is waiting goes out, then what is new comes in. One at a time.
let busy = null, again = false, nap = 0, tries = 0;
export const sync = () => { if (busy) { again = true; return busy; } clearTimeout(nap); busy = pass().finally(() => { busy = null; if (again) { again = false; sync(); } }); return busy; };
async function pass() {
  const seen = home.off;
  try {
    while (wait.size) {
      const some = [...wait].slice(0, 100), out = async (xs) => { await call('POST', '/data', { ops: xs.map(([, o]) => o) }); for (const [k, o] of xs) if (wait.get(k) === o) wait.delete(k); };
      try { await out(some); } catch (e) {
        if (!['big', 'shape'].includes(e.code)) throw e;
        for (const x of some) try { await out([x]); } catch (e2) { if (!['big', 'shape'].includes(e2.code)) throw e2; wait.delete(x[0]); rev = 0; home.onBad(); } // one the server will never take: say so, and show what it really has
      }
      save();
    }
    take(await call('GET', '/data?since=' + rev)); home.off = false; tries = 0;
  } catch (e) {
    if (e.code === 'door') { forget(); home.onDoor(); return; }
    home.off = true; nap = setTimeout(sync, Math.min(60, 4 * 2 ** tries++) * 1000);
  }
  if (seen !== home.off) home.onChange();
}
function put(l, id, d) {
  if (!docs[l]) { if (!extra.has(l)) extra.set(l, new Map()); if (d) extra.get(l).set(id, d); else extra.get(l).delete(id); tell(l); return Promise.resolve(); } // lists that live in Wau inside Claude only
  if (d) docs[l].set(id, d); else docs[l].delete(id);
  const k = l + '/' + id; wait.set(k, { l, id, d: d || null });
  const kept = save(), went = sync(); tell(l);
  return kept ? Promise.resolve() : went.then(() => { if (wait.has(k)) throw { code: 'off' }; }); // no room on this device: only safe once the server has it
}

// ---------- what the app asks for ----------
const last = (p) => p.split('/').pop();
const db = {
  collection(path) {
    const l = last(path), make = (o) => ({
      orderBy: (by, dir) => make({ ...o, by, down: dir === 'desc' }), limit: (max) => make({ ...o, max }),
      onSnapshot(f) { const e = { ...o, l, f }; ears.add(e); queueMicrotask(() => { if (whole) show(e); }); return () => ears.delete(e); },
      doc: (id) => ({ set: (d) => put(l, id, d), delete: () => put(l, id, null), get: async () => { const d = (docs[l] || extra.get(l))?.get(id); return { exists: !!d, data: () => d }; } }),
    }); return make({});
  },
};
const voices = () => window.speechSynthesis?.getVoices() || [];
let speaking = null; // held on to, or some browsers forget to say when they have finished
const tts = window.speechSynthesis && {
  speak: (text, { language = 'ms' } = {}) => new Promise((done) => {
    speechSynthesis.cancel(); const u = speaking = new SpeechSynthesisUtterance(text), v = (p) => voices().find((x) => x.lang.toLowerCase().replace('_', '-').startsWith(p));
    u.lang = language === 'en' ? 'en-GB' : 'ms-MY'; const mine = language === 'en' ? v('en-gb') || v('en') : v('ms') || v('id'); if (mine) u.voice = mine; u.rate = 0.98; u.onend = u.onerror = () => { if (speaking === u) speaking = null; done(); }; speechSynthesis.speak(u);
  }),
  stop: () => speechSynthesis.cancel(),
};
voices(); // some browsers only start looking for voices once asked
const GIVES = { db, user: { id: async () => 'me' }, tts };
window.wauHome = home; home.use = async (name) => GIVES[name] || null; home.call = call; home.sync = sync;
home.leave = async () => { await call('POST', '/leave'); forget(true); };
home.copy = () => ({ app: 'Wau', made: new Date().toISOString(), ...Object.fromEntries(LISTS.map((l) => [l, Object.fromEntries(docs[l])])) });
// Something new may have come from another device: asked for when Wau comes into view, when the signal returns, and three times a minute while it is open.
export function keepUp() {
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); }); addEventListener('online', sync); addEventListener('focus', sync);
  setInterval(() => { if (!document.hidden && !home.off) sync(); }, 20000); sync();
}
