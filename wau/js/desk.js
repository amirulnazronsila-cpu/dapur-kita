// Wau as a Windows app: what its own window may do on this computer, and the one command it ever runs.
// That command is curl, it talks to Beeper on this same computer, and it cannot reach anywhere else.
import { use } from './store.js';

export const pc = { known: false, here: false, install: 'unavailable', access: '', os: '' };
let d = null;

// ---------- the one command ----------
// The command itself never changes. The address, the key and the message are handed over beside it, as curl's own settings,
// so nothing that anybody wrote can become part of a command, and the key shows in no list of running programs.
const CURL = { win32: '%SystemRoot%\\System32\\curl.exe -q -sS -K -' }, UNIX = 'curl -q -sS -K -';
export const HOME = 'http://localhost:23373', KEY = /^[\x21-\x7e]{8,2000}$/;
const quoted = (s) => `"${String(s).replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t')}"`;
const ascii = (s) => s.replace(/[^\x20-\x7e]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
export function settings({ method = 'GET', path, key, body, form, wait = 20 }) {
  if (!/^(\/v1\/[\x21-\x7e]*|\/oauth\/(introspect|userinfo))$/.test(path) || !/^(GET|POST)$/.test(method)) throw { code: 'bad_call' };
  if (key && !KEY.test(key)) throw { code: 'bad_key' };
  return [`url = ${quoted(HOME + path)}`, `request = ${quoted(method)}`, 'proto = "=http"', 'noproxy = "*"', 'globoff', 'connect-timeout = 5', `max-time = ${+wait}`, `write-out = ${quoted('\n%{http_code}')}`,
    key && `header = ${quoted(`Authorization: Bearer ${key}`)}`, ...(body ? ['header = "Content-Type: application/json"', `data-raw = ${quoted(ascii(JSON.stringify(body)))}`] : []), form && `data-raw = ${quoted(Object.entries(form).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&'))}`].filter(Boolean).join('\n') + '\n';
}
export function answer({ stdout = '', stderr = '', code, truncated }) {
  if (code === 7) throw { code: 'closed' }; // nobody home: Beeper is not running, or its switch is off
  if (code === 28) throw { code: 'timeout' };
  if (code) throw { code: /not recognized|not found|No such file/i.test(stderr) || code === 9009 || code === 127 ? 'no_curl' : 'broken', detail: stderr.slice(0, 200) };
  if (truncated) throw { code: 'too_big' };
  const cut = stdout.lastIndexOf('\n'), status = +stdout.slice(cut + 1), text = stdout.slice(0, Math.max(0, cut));
  let data = null; try { data = text.trim() ? JSON.parse(text) : {}; } catch { if (status < 400) throw { code: 'broken' }; }
  if (status >= 200 && status < 300) return data;
  throw { code: status === 401 ? 'bad_key' : status === 403 ? 'no_right' : status === 404 ? 'missing' : status === 429 ? 'busy' : status >= 500 ? 'trouble' : 'refused', status, detail: String(data?.message || '').slice(0, 200) };
}
const code = (e) => (e?.code && !/^[A-Z]/.test(e.code) ? e : { code: /^EPERM/.test(e?.message) ? 'not_allowed' : /^ENOTSUP/.test(e?.message) ? 'hidden' : /^ENOSYS/.test(e?.message) ? 'turned_off' : /^EAGAIN/.test(e?.message) ? 'busy' : 'broken', detail: String(e?.message || '').slice(0, 200) });
let running = 0; const line = [];
const turn = () => (running < 4 ? (running++, null) : new Promise((go) => line.push(go))), done = () => { const n = line.shift(); if (n) n(); else running--; };
export async function talk(o) {
  const input = settings(o); await turn();
  try { return answer(await d.childProcess.exec(CURL[pc.os] || UNIX, { input, timeout: ((o.wait || 20) + 6) * 1000 })); } catch (e) { throw code(e); } finally { done(); }
}

// ---------- the small file on this computer that holds the key ----------
const dir = () => (pc.os === 'win32' ? '~/AppData/Local/Wau' : '~/.wau'), file = () => `${dir()}/beeper.json`;
// {} when there is no file, null when it is there but cannot be made out just now (another window may be writing it).
export async function recall(tries = 3) { try { const x = JSON.parse(await d.fs.readFile(file(), 'utf8')); return x && typeof x === 'object' ? x : {}; } catch (e) { if (/^(EPERM|ENOTSUP|ENOSYS)/.test(e?.message)) throw code(e); if (/^ENOENT/.test(e?.message)) return {}; if (tries < 2) return null; await new Promise((r) => setTimeout(r, 80)); return recall(tries - 1); } }
export async function remember(x) { try { await d.fs.mkdir(dir(), { recursive: true }); await d.fs.writeFile(file(), JSON.stringify(x), 'utf8'); } catch (e) { throw code(e); } }
export async function forget() { try { if (await d.fs.exists(file())) await d.fs.rm(file()); } catch (e) { throw code(e); } }

// ---------- the window ----------
export async function begin(icon) {
  d = await use('desktop');
  if (d?.fs) {
    pc.here = true; pc.os = await d.os.platform().catch(() => 'win32');
    pc.access = await d.permissions.state('full-access').catch(() => 'unavailable');
    icon?.(512).then((png) => png && d.app.dock.setIcon(png)).catch(() => {});
    d.window.setOptions({ width: 1240, height: 860, minWidth: 380, minHeight: 560 }).catch(() => {}); // the same every time, or the window would reload for ever
  } else if (d?.install) pc.install = await d.install.state().catch(() => 'unavailable');
  pc.known = true; return pc;
}
export async function askAccess() { try { pc.access = (await d.permissions.request(['full-access']))['full-access']; } catch (e) { pc.access = await d.permissions.state('full-access').catch(() => 'unavailable'); if (pc.access === 'prompt') throw code(e); } return pc.access; }
export async function manage() { await d.permissions.manage().catch(() => {}); pc.access = await d.permissions.state('full-access').catch(() => 'unavailable'); return pc.access; }
export async function install() { const r = pc.install === 'installed' && d.install.open ? await d.install.open() : await d.install.request(); pc.install = await d.install.state().catch(() => pc.install); return r; }
// The small wau beside the clock. A press brings the window back.
let said = null;
export async function tray(icon, tip) {
  if (!pc.here || said === tip || (await d.permissions.state('menu-bar').catch(() => '')) !== 'granted') return;
  said = tip; const png = await icon(64); if (png) d.tray.set({ icon: png, iconIsTemplate: false, toolTip: tip.slice(0, 100), click: () => d.window.show().catch(() => {}) }).catch(() => { said = null; });
}
