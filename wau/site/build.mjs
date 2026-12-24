// Puts Wau's website together: the same app as inside Claude, one script, one style sheet, its own fonts and icons. Returns every file, ready to hand out.
import { build as bundle, transform } from 'esbuild';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
const here = (p) => new URL(p, import.meta.url), text = (p) => readFile(here(p), 'utf8'), req = createRequire(import.meta.url);
const tag = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16);
const font = (pkg, file) => readFile(join(dirname(req.resolve(`@fontsource-variable/${pkg}/package.json`)), 'files', `${pkg}-${file}-wght-normal.woff2`));

export async function build({ small = true } = {}) {
  const files = {}, add = (path, type, body, keep = false) => { files[path] = { type, body, tag: tag(body), keep }; return path; };
  const js = (await bundle({ entryPoints: [here('start.js').pathname], bundle: true, format: 'esm', target: ['safari17.5', 'chrome123'], minify: small, write: false, legalComments: 'none', charset: 'utf8' })).outputFiles[0].text;
  const css = (await transform((await text('../css/wau.css')) + '\n' + (await text('site.css')), { loader: 'css', minify: small, charset: 'utf8' })).code;
  const J = add(`/wau.${tag(js).slice(0, 10)}.js`, 'text/javascript; charset=utf-8', js, true), C = add(`/wau.${tag(css).slice(0, 10)}.css`, 'text/css; charset=utf-8', css, true);
  for (const [name, pkg, f] of [['display', 'funnel-display', 'latin'], ['display-x', 'funnel-display', 'latin-ext'], ['sans', 'funnel-sans', 'latin'], ['sans-x', 'funnel-sans', 'latin-ext']]) add(`/f/${name}.woff2`, 'font/woff2', await font(pkg, f), true);
  for (const f of await readdir(here('icons/'))) add('/' + f, 'image/png', await readFile(here('icons/' + f)));
  const icon = (f, size, purpose) => ({ src: `/${f}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose });
  add('/manifest.webmanifest', 'application/manifest+json', JSON.stringify({ id: '/', name: 'Wau', short_name: 'Wau', description: 'Hari anda sebagai langit. Your day as a sky.', lang: 'ms', start_url: '/', scope: '/', display: 'standalone', background_color: '#1f9fd1', theme_color: '#1d6fa3', icons: [icon('icon-192', 192, 'any'), icon('icon-512', 512, 'any'), icon('icon-full-512', 512, 'maskable')] }));
  // The same page as inside Claude: only its head is different.
  const body = /<body>[\s\S]*<\/body>/.exec(await text('../index.html'))[0].replace('js/app.js', J);
  add('/index.html', 'text/html; charset=utf-8', (await text('index.html')).replace('{{CSS}}', C).replace('{{BODY}}', body));
  const shell = ['/', ...Object.keys(files).filter((f) => f !== '/index.html')], mark = tag(Object.values(files).map((f) => f.tag).join());
  add('/sw.js', 'text/javascript; charset=utf-8', (await text('sw.js')).replace('{{BUILD}}', mark).replace('{{FILES}}', JSON.stringify(shell)));
  add('/robots.txt', 'text/plain', 'User-agent: *\nDisallow: /\n');
  return files;
}
