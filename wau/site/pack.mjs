// One worker with every file inside it, as Cloudflare takes it: small modules, and the pages, fonts and icons as they are.
import { readFile } from 'node:fs/promises';
import { build } from './build.mjs';
export async function pack() {
  const files = await build(), parts = Object.entries(files).map(([path, f], i) => ({ path, name: `f${i}.bin`, f }));
  const main = `import { handle, Home } from './server.js';\n${parts.map((p, i) => `import b${i} from './${p.name}';`).join('\n')}\nconst files = {${parts.map((p, i) => `${JSON.stringify(p.path)}:{type:${JSON.stringify(p.f.type)},tag:${JSON.stringify(p.f.tag)},keep:${!!p.f.keep},body:b${i}}`).join(',')}};\nexport { Home };\nexport default { fetch: (req, env) => handle(req, env, files) };\n`;
  return { files, modules: [{ type: 'ESModule', path: '/main.js', contents: main }, { type: 'ESModule', path: '/server.js', contents: await readFile(new URL('server.js', import.meta.url), 'utf8') }, ...parts.map((p) => ({ type: 'Data', path: '/' + p.name, contents: Buffer.from(p.f.body) }))] };
}
