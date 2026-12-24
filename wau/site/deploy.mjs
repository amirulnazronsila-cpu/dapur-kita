// Puts Wau's website on Cloudflare: one worker with every file inside it, and one small private store.
//   node deploy.mjs --look            says what is there and what would be sent, changes nothing
//   node deploy.mjs                   puts the new version up; password, devices and things stay as they are
//   node deploy.mjs --link            the same, and makes a one-time link (the first opening, or a forgotten password)
// Needs CLOUDFLARE_API_TOKEN. WAU_OLD may hold the address of Wau inside Claude, for the link in its settings.
import { randomBytes, createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { pack } from './pack.mjs';
const NAME = 'wau', args = process.argv.slice(2), key = process.env.CLOUDFLARE_API_TOKEN; if (!key) throw Error('CLOUDFLARE_API_TOKEN is missing');
async function api(method, path, body, okay = []) {
  const r = await fetch('https://api.cloudflare.com/client/v4' + path, { method, headers: { authorization: 'Bearer ' + key, ...(body && !(body instanceof FormData) && { 'content-type': 'application/json' }) }, body: body instanceof FormData ? body : body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({})); if (!r.ok && !okay.includes(r.status)) throw Error(`${method} ${path.replace(/\/accounts\/\w+/, '')}: ${r.status} ${(d.errors || []).map((e) => `${e.code} ${e.message}`).join('; ')}`); return r.ok ? d.result : null;
}
const [home] = await api('GET', '/accounts'), at = `/accounts/${home.id}/workers`, all = await api('GET', at + '/scripts'), there = all.some((s) => s.id === NAME), was = there ? (await api('GET', `${at}/scripts/${NAME}/settings`)).bindings || [] : [];
const { modules } = await pack(), size = gzipSync(Buffer.concat(modules.map((m) => Buffer.from(m.contents)))).length;
console.log(there ? 'already there, will be renewed' : 'not there yet, will be new', `| ${modules.length} parts, ${Math.round(size / 1024)} KB packed`);
if (there && !was.some((b) => b.type === 'durable_object_namespace' && b.name === 'HOME')) throw Error(`a worker called ${NAME} is there already, and it is not this one`);
if (args.includes('--look')) process.exit();
const token = args.includes('--link') && randomBytes(24).toString('base64url'), keep = (n) => was.find((b) => b.name === n)?.text;
const bindings = [{ type: 'durable_object_namespace', name: 'HOME', class_name: 'Home' }, { type: 'plain_text', name: 'SETUP', text: token ? createHash('sha256').update(token).digest('hex') : keep('SETUP') || '' }, { type: 'plain_text', name: 'OLD', text: process.env.WAU_OLD || keep('OLD') || '' }];
const form = new FormData(), TYPE = { ESModule: 'application/javascript+module', Data: 'application/octet-stream' };
form.set('metadata', new Blob([JSON.stringify({ main_module: 'main.js', compatibility_date: '2026-06-01', bindings, ...(!there && { migrations: { new_tag: 'v1', new_sqlite_classes: ['Home'] } }), observability: { enabled: false } })], { type: 'application/json' }));
for (const m of modules) { const n = m.path.slice(1); form.set(n, new Blob([m.contents], { type: TYPE[m.type] }), n); }
await api('PUT', `${at}/scripts/${NAME}`, form); await api('POST', `${at}/scripts/${NAME}/subdomain`, { enabled: true, previews_enabled: false });
const { subdomain } = await api('GET', at + '/subdomain'), url = `https://${NAME}.${subdomain}.workers.dev`;
console.log('up:', url); if (token) console.log(`one-time link: ${url}/#mula=${token}`);
