// Shared by the tests: a small web server, a browser, and a made-up day.
import { createRequire } from 'node:module';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { KEY, world, reply } from './beeper.mjs';
import { seal } from '../js/seal.js';
import { DAY, WEEK, WROTE, SUNDAY, AHEAD } from './days.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = fileURLToPath(new URL('..', import.meta.url)), TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
export const server = http.createServer(async (q, r) => { try { const p = normalize(new URL(q.url, 'http://x').pathname).replace(/^\/$/, '/index.html'); const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': TYPE[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
export const URL0 = `http://0e6f8a2c-4b1d-4c3e-9f70-2a5b6c7d8e9f.localhost:${server.address().port}/`;
export const browser = await chromium.launch();
export { DAY, WEEK, WROTE, SUNDAY, AHEAD };
// The Windows app beside a pretend Beeper, already joined. room: one store shared by two devices.
export const JOINED = { caps: ['db', 'user', 'sample', 'mcp', 'tts', 'dictation', 'desktop'], desk: { files: { '~/AppData/Local/Wau/beeper.json': JSON.stringify({ key: KEY }) } }, beeper: true };
export const room = (data = {}) => ({ data, pages: new Set(), leases: new Map() });
// A phone that already has the code, and what the computer left for it: chats, and answers in every state.
const LINK = { id: 'pretendlink', code: 'ABCDEFGHJK' }, ago = (min) => new Date(Date.UTC(2026, 11, 22, 1, 20) - min * 6e4).toISOString();
export const NOCODE = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true, link: { id: LINK.id } } } };
export const PHONE = async (seen = 2) => {
  const shut = async (l, all) => Object.fromEntries(await Promise.all(Object.entries(all).map(async ([id, { st, why, ...x }]) => [id, { box: await seal(LINK, `${l}/${id}`, x), ...(l === 'outbox' && { st, at: x.at, ...(why && { why: await seal(LINK, 'why/' + id, why) }) }) }]))), said = (who, min, text, o = {}) => ({ id: 'x' + min, me: !who, who: who || 'Mira', at: ago(min), text, ...o });
  const chat = (app, name, msgs, o = {}) => ({ app, name, group: false, unread: 1, at: msgs.at(-1).at, last: msgs.at(-1), msgs, ...o });
  const chats = await shut('chats', { c1: chat('WhatsApp', 'Puan Mei Ling', [said('Puan Mei Ling', 1330, 'Cikgu, anak saya Jia demam sejak semalam. Boleh dia hantar kerja rumah lambat sedikit?')]), c2: chat('WhatsApp', 'Hafiz', [said('', 1500, 'Khamis ni free tak?'), said('Hafiz', 14, 'Jadi ke bola petang ni?'), said('Hafiz', 12, 'Kalau jadi aku bawa bola, kau bawa air boleh?')], { unread: 2 }), c3: chat('Telegram', 'Keluarga Besar', [said('Kak Long', 30, 'Sabtu ni kenduri pukul 12')], { group: true }), pc: { apps: ['WhatsApp', 'Telegram'] } }); chats.pc.at = Date.parse(ago(seen));
  const out = (who, st, min, text, why) => ({ do: 'reply', chat: { Hafiz: 'c2' }[who] || 'gone', who, app: 'WhatsApp', at: Date.parse(ago(min)), text, st, why });
  return { data: { ...NOCODE, chats, outbox: await shut('outbox', { o1: out('Kak Long', 'wait', 3, 'Kak, nanti saya telefon lepas mesyuarat ya'), o2: out('Encik Raj', 'fail', 20, 'Resit sudah saya emel pagi tadi, minta tolong semak.', 'Nombor ini tidak menerima mesej'), o3: out('Siti', 'unsure', 25, 'Jumpa Ahad'), o4: out('Hafiz', 'old', 900, 'Jadi! Aku bawa air') }) }, kept: { 'wau.link': JSON.stringify(LINK) }, hash: '#chats' };
};
const live = new Set();
export async function visit({ time = '2026-12-22T09:20:00+08:00', width = 390, height = 844, dark = false, lang = 'ms', scale = 1, touch = width < 700, hash = '', theme, beeper, share, kept = {}, ...pretend } = {}) {
  const c = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme: dark ? 'dark' : 'light', timezoneId: 'Asia/Kuala_Lumpur', locale: 'en-GB', hasTouch: touch, isMobile: touch, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await c.newPage(); page.errors = []; page.setDefaultTimeout(15000);
  page.on('pageerror', (e) => page.errors.push(String(e.stack || e))); page.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && page.errors.push(m.text()));
  await page.clock.setFixedTime(new Date(time));
  if (share) {
    pretend.data = structuredClone(share.data); share.pages.add(page); await page.exposeFunction('LEASE', (k, who) => { if (!share.leases.has(k)) share.leases.set(k, who); return share.leases.get(k) === who; });
    await page.exposeFunction('SHARED', async (path, id, v) => { const l = path.split('/').pop(); share.data[l] ||= {}; if (v) share.data[l][id] = v; else delete share.data[l][id]; for (const q of share.pages) if (q !== page) await q.evaluate(([a, b, c]) => window.FROMOTHER(a, b, c), [path, id, v]).catch(() => {}); });
  }
  if (beeper) { page.beeper = beeper === true ? world(Date.parse(time)) : beeper; await page.exposeFunction('BEEP', (m, p, auth, body) => reply(page.beeper, m, p, auth, body, () => page.beeper.clock || Date.parse(time))); }
  await page.addInitScript(([l, p, th, ls]) => { try { if (!localStorage.getItem('wau.lang')) localStorage.setItem('wau.lang', l); } catch {} for (const [k, v] of Object.entries(ls)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v); window.PRETEND = p; if (th) document.documentElement.dataset.theme = th; }, [lang, pretend, theme, kept]);
  await page.addInitScript({ path: join(ROOT, 'test/pretend.js') });
  await page.goto(URL0 + hash); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(350);
  live.add(c); return page;
}
export const end = async () => { await browser.close(); server.close(); };
