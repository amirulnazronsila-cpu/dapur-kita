// The server inside Cloudflare's own engine (workerd), packed exactly as it goes live.
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { pack } from '../pack.mjs';
export async function start(bindings = {}, keep) { // keep: a folder, so that what was stored is still there after a restart
  const mf = new Miniflare(convertV4MiniflareOptions({ modules: (await pack()).modules, modulesRoot: '/', compatibilityDate: '2026-06-01', bindings, durableObjects: { HOME: { className: 'Home', useSQLite: true } }, ...(keep && { resourcePersistencePath: keep }) }));
  await mf.ready;
  return { stop: () => mf.dispose(), fetch: async (r) => { const h = Object.fromEntries(r.headers); return mf.dispatchFetch(r.url, { method: r.method, headers: h, redirect: 'manual', ...(!['GET', 'HEAD'].includes(r.method) && { body: Buffer.from(await r.arrayBuffer()) }) }); } };
}
