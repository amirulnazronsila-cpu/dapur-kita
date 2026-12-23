// Shared by the tests: a small web server, a browser, and a made-up day.
import { createRequire } from 'node:module';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = fileURLToPath(new URL('..', import.meta.url)), TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
export const server = http.createServer(async (q, r) => { try { const p = normalize(new URL(q.url, 'http://x').pathname).replace(/^\/$/, '/index.html'); const b = await readFile(join(ROOT, p)); r.writeHead(200, { 'content-type': TYPE[extname(p)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
export const URL0 = `http://127.0.0.1:${server.address().port}/`;
export const browser = await chromium.launch();
const at = (n) => Date.UTC(2026, 11, 20) + n * 60000;
const task = (title, area, due, time, o = {}) => ({ title, area, due, time, note: '', goal: null, link: null, done: false, doneAt: null, created: at(1), ...o });
export const DAY = {
  tasks: {
    a: task('Hantar laporan kokurikulum', 'work', '2026-12-21', null), b: task('Telefon klinik gigi', 'me', '2026-12-22', '11:30'), c: task('Semak kertas soalan Tahun 5', 'work', '2026-12-22', '16:00', { goal: 'g1' }),
    d: task('Bola sepak dengan Hafiz', 'me', '2026-12-22', '18:15'), e: task('Kemas bilik stor', 'me', '2026-12-22', null), f: task('Beli hadiah hari jadi Adik', 'me', '2026-12-26', null), g: task('Sediakan RPH minggu pertama', 'work', '2027-01-04', null, { goal: 'g1' }),
    h: task('Baiki paip dapur', 'me', null, null), i: task('Bayar bil internet', 'me', '2026-12-22', '08:00', { done: true, doneAt: Date.UTC(2026, 11, 22, 0, 10) }), j: task('Hubungi kelab robotik', 'work', '2026-12-24', '10:00'),
  },
  notes: { n1: { text: 'Idea aktiviti kelas\nAjar kata kerja guna lagu rakyat. Setiap kumpulan reka gerak tangan sendiri, kemudian tukar kumpulan.', area: 'work', pinned: true, created: at(1), updated: at(2) }, n2: { text: 'Saiz kasut Adik\n37, atau 38 kalau jenama kecil', area: 'me', pinned: false, created: at(1), updated: at(1500) }, n3: { text: 'Resipi sambal Mak\n10 cili kering\n3 bawang merah\n1 sudu gula melaka\nTumis perlahan sampai pecah minyak', area: 'me', pinned: false, created: at(1), updated: at(1200) }, n4: { text: 'Kata laluan projektor tanya Encik Azman, bilik media tingkat 2', area: 'work', pinned: false, created: at(1), updated: at(900) } },
  goals: { g1: { title: 'Bersedia untuk penggal baharu', area: 'work', by: '2027-01-08', done: false, created: at(1), steps: [{ id: 's1', text: 'Siapkan RPH bulan Januari', done: true }, { id: 's2', text: 'Hias papan kenyataan', done: true }, { id: 's3', text: 'Cetak buku kerja', done: false }] }, g2: { title: 'Lari 5 km tanpa henti', area: 'me', by: '2027-03-01', done: false, created: at(2), steps: [{ id: 'q1', text: 'Lari 2 km', done: true }, { id: 'q2', text: 'Lari 3 km', done: false }, { id: 'q3', text: 'Lari 4 km', done: false }, { id: 'q4', text: 'Lari 5 km', done: false }] } },
  people: { w1: { name: 'Hafiz', app: 'WhatsApp', handle: '012-345 6789' } }, prefs: {}, days: {},
};
// The same person at the end of that week, Sunday evening: a week lived, three things that slipped, and days ahead with something in them.
const won = (title, area, d, h, o = {}) => task(title, area, null, null, { done: true, doneAt: Date.UTC(2026, 11, d, h - 8, 20), ...o });
export const SUNDAY = '2026-12-27T20:10:00+08:00', AHEAD = { today: '2026-12-29', yesterday: '2026-12-21' };
export const WEEK = {
  ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true } },
  tasks: {
    a: task('Hantar laporan kokurikulum', 'work', '2026-12-21', null, { moved: 2 }), e: task('Kemas bilik stor', 'me', '2026-12-23', null), j: task('Hubungi kelab robotik', 'work', '2026-12-24', '10:00'),
    f: won('Beli hadiah hari jadi Adik', 'me', 26, 11), i: won('Bayar bil internet', 'me', 21, 9), b: won('Telefon klinik gigi', 'me', 22, 12), c: won('Semak kertas soalan Tahun 5', 'work', 22, 16, { goal: 'g1' }), d: won('Bola sepak dengan Hafiz', 'me', 22, 21),
    w1: won('Balas Puan Rohani tentang bengkel', 'work', 23, 8), w2: won('Sahkan harga kain rentang', 'work', 23, 10), w3: won('Hantar kereta servis', 'me', 24, 15), w4: won('Tanda 32 buku latihan Tahun 6', 'work', 24, 17), w5: won('Tempah dewan untuk bengkel', 'work', 24, 9), w6: won('Cuci langsir', 'me', 27, 10),
    n1: task('Cetak borang pendaftaran', 'work', '2026-12-28', null), n2: task('Beli baju sekolah Adik', 'me', '2026-12-29', null), n3: task('Hantar borang keberhasilan', 'work', '2026-12-31', '16:00'), n4: task('Makan malam rumah Mak', 'me', '2027-01-02', '20:00'),
    g: task('Sediakan RPH minggu pertama', 'work', '2027-01-04', null, { goal: 'g1' }), h: task('Baiki paip dapur', 'me', null, null),
  },
  goals: { g1: { ...DAY.goals.g1, steps: [{ id: 's1', text: 'Siapkan RPH bulan Januari', done: true, at: Date.UTC(2026, 11, 17) }, { id: 's2', text: 'Hias papan kenyataan', done: true, at: Date.UTC(2026, 11, 25, 4) }, { id: 's3', text: 'Cetak buku kerja', done: false }] }, g2: DAY.goals.g2 },
};
export const WROTE = { start: '2026-12-21', at: Date.UTC(2026, 11, 27, 11, 52), by: 'auto', say: { ms: 'Bengkel guru sudah beres: dewan ditempah dan Puan Rohani sudah dijawab. Laporan kokurikulum pula tersangkut kali ketiga, dan larian 5 km belum bergerak.', en: 'The teachers’ workshop is settled: the hall is booked and Puan Rohani has her answer. The co-curriculum report slipped for the third time, and the 5 km run has not moved.' },
  need: [{ do: { ms: 'Hantar borang keberhasilan', en: 'Hand in the performance form' }, why: { ms: 'Tarikh akhirnya Khamis, sebelum pukul 4 petang', en: 'It is due on Thursday, before 4 pm' }, task: 'n3', due: null }, { do: { ms: 'Siapkan nota untuk mesyuarat panitia', en: 'Get your notes ready for the panel meeting' }, why: { ms: 'Mesyuarat itu pada petang Selasa', en: 'The meeting is on Tuesday afternoon' }, task: null, due: '2026-12-28' }] };
const live = new Set();
export async function visit({ time = '2026-12-22T09:20:00+08:00', width = 390, height = 844, dark = false, lang = 'ms', scale = 1, touch = width < 700, hash = '', theme, ...pretend } = {}) {
  const c = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme: dark ? 'dark' : 'light', timezoneId: 'Asia/Kuala_Lumpur', locale: 'en-GB', hasTouch: touch, isMobile: touch, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await c.newPage(); page.errors = []; page.setDefaultTimeout(15000);
  page.on('pageerror', (e) => page.errors.push(String(e.stack || e))); page.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && page.errors.push(m.text()));
  await page.clock.setFixedTime(new Date(time));
  await page.addInitScript(([l, p, th]) => { try { if (!localStorage.getItem('wau.lang')) localStorage.setItem('wau.lang', l); } catch {} window.PRETEND = p; if (th) document.documentElement.dataset.theme = th; }, [lang, pretend, theme]);
  await page.addInitScript({ path: join(ROOT, 'test/pretend.js') });
  await page.goto(URL0 + hash); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(350);
  live.add(c); return page;
}
export const end = async () => { await browser.close(); server.close(); };
