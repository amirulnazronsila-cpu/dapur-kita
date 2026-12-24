// The website on this computer, for tests: the very same server, with an ordinary SQLite database in memory instead of Cloudflare's.
import http from 'node:http';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { handle, Home } from './server.js';
import { build } from './build.mjs';
export const LINK = 'pautanujian0123456789', hash = (s) => createHash('sha256').update(s).digest('hex');
export function makeHome(env = {}) {
  const db = new DatabaseSync(':memory:'), sql = { exec: (q, ...a) => { const s = db.prepare(q); return /^\s*(SELECT|PRAGMA)/i.test(q) ? s.all(...a) : (s.run(...a), []); } }, all = { SETUP: hash(LINK), OLD: 'https://claude.ai/artifact/contoh', ...env };
  const home = new Home({ storage: { sql } }, all); return { ...all, home, HOME: { idFromName: (n) => n, get: () => ({ fetch: (r) => home.fetch(r) }) } };
}
export async function serve({ port = 0, small = false, env } = {}) {
  const files = await build({ small }), box = { env: makeHome(env), down: false };
  const s = http.createServer(async (q, r) => {
    if (box.down && q.url.startsWith('/api/')) return q.socket.destroy();
    const chunks = []; for await (const c of q) chunks.push(c);
    const a = await handle(new Request(`http://${q.headers.host}${q.url}`, { method: q.method, headers: { ...q.headers, 'cf-connecting-ip': box.ip || '1.2.3.4' }, ...(chunks.length && { body: Buffer.concat(chunks) }) }), box.env, files);
    r.writeHead(a.status, Object.fromEntries(a.headers)); r.end(Buffer.from(await a.arrayBuffer()));
  });
  await new Promise((ok) => s.listen(port, '127.0.0.1', ok)); box.url = `http://localhost:${s.address().port}`; box.close = () => { s.closeAllConnections(); s.close(); }; box.files = files; return box;
}
if (process.argv[1] === new URL(import.meta.url).pathname) { const b = await serve({ port: +process.argv[2] || 8788 }); console.log(`${b.url}/#mula=${LINK}`); }
