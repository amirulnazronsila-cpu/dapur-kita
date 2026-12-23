// Every screen at every size, both languages, light and dark: nothing cut off, nothing too small, nothing unreadable.
// node test/fit.mjs [path to axe.min.js]
import { visit, DAY, end } from './kit.mjs';
// A third word splits the work, like 1/3.
const AXE = process.argv[2], [PART, OF] = (process.argv[3] || '1/1').split('/').map(Number), ON = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true } } };
const SHEETS = { reply: ['', '.mail .pill.on'], chat: ['', 'main .link:has-text("WhatsApp")'], capture: ['', '.catch, .top .go >> visible=true'], settings: ['', '#setbtn'], task: ['#tasks', '.rows .row'], goal: ['#goals', '.climb h2'], note: ['#notes', '.paper'] };
const jobs = [];
for (const [w, h] of [[320, 640], [390, 844], [720, 1000], [900, 700], [1440, 900]]) for (const lang of ['ms', 'en']) for (const hash of ['', '#tasks', '#notes', '#goals']) jobs.push({ width: w, height: h, lang, hash, dark: lang === 'en', time: lang === 'en' ? '2026-12-22T20:30:00+08:00' : '2026-12-22T09:20:00+08:00' });
for (const T of ['06:25', '13:05', '17:40', '23:30']) jobs.push({ width: 390, height: 844, hash: '', lang: 'ms', time: `2026-12-22T${T}:00+08:00` }, { width: 1280, height: 800, hash: '', lang: 'en', time: `2026-12-22T${T}:00+08:00` });
for (const [n, [hash, sel]] of Object.entries(SHEETS)) for (const [width, lang, dark] of [[360, 'en', true], [390, 'ms', false], [1280, 'ms', false]]) jobs.push({ width, height: 800, hash, lang, dark, sel, n });
// With everything automatic switched on, and a briefing that prepared itself.
const ME = { name: 'Mira', on: true, auto: true, sched: { id: 'x', at: '06:00', on: true }, remind: { on: true, lead: 10 } }, SELF = { date: '2026-12-22', at: '05:52', by: 'auto', say: { ms: 'Puan Rohani menunggu jawapan sebelum tengah hari esok.', en: 'Puan Rohani needs an answer before noon tomorrow.' }, mail: [], rest: 4, missing: [], events: [] };
for (const [width, lang, dark] of [[320, 'ms', false], [320, 'en', true], [390, 'en', false], [720, 'ms', true], [1280, 'en', false]]) jobs.push({ data: { ...DAY, prefs: { me: ME } }, width, height: 800, hash: '', lang, dark, sel: '#setbtn', n: 'automatic' }, { data: { ...DAY, prefs: { me: ME } }, width, height: 800, hash: '', lang, dark, sel: '.rows .row:has(.bell)', n: 'alert' }, { data: { ...DAY, prefs: { me: { ...ME, on: false } }, days: { '2026-12-22': SELF } }, width, height: 800, hash: '', lang, dark });
// The email screen: every pile, an open email, the drafts, the list of cleared ones, each trouble it can have.
const MAILED = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true, mail: true } } };
for (const [width, height, lang, dark] of [[320, 640, 'ms', false], [390, 844, 'en', true], [720, 1000, 'ms', true], [900, 700, 'en', false], [1280, 860, 'ms', false]]) for (const [n, o] of Object.entries({ pile: {}, bin: { sel: '.pile[data-pile=go]' }, know: { sel: '.pile[data-pile=know]', sent: true }, open: { sel: '.mopen' }, drafts: { sel: '.mbar .go' }, write: { sel: '.mhead .round' }, cleared: { sel: '.archive', then: '.mfoot .link:last-child' } })) jobs.push({ data: MAILED, hash: '#mail', width, height, lang, dark, n: 'email ' + n, wait: 600, ...(dark && { time: '2026-12-22T20:30:00+08:00' }), ...o });
for (const [n, o] of Object.entries({ first: { data: ON }, limit: { fail: { sample: 'rate_limited' } }, half: { cut: 5 }, down: { fail: { Gmail: 'needs_reauth' } }, empty: { tidy: 0 }, more: { extra: 80 }, sorting: { slow: 900 } })) jobs.push({ data: MAILED, hash: '#mail', width: 360, height: 740, lang: 'ms', n: 'email ' + n, wait: 600, ...o }, { data: MAILED, hash: '#mail', width: 1280, height: 860, lang: 'en', n: 'email ' + n, wait: 600, ...o });
jobs.push({ data: {}, width: 360, height: 700, lang: 'en', hash: '' }, { data: {}, width: 1280, height: 800, lang: 'ms', hash: '#tasks' }, { data: {}, width: 390, height: 844, lang: 'ms', hash: '#goals' });
let bad = 0;
const next = async () => { for (let j; (j = jobs.shift());) {
  const p = await visit({ data: ON, ...j }); if (j.wait) await p.waitForTimeout(j.wait); for (const x of [j.sel, j.then]) if (x) { await p.locator(x).first().click(); await p.waitForTimeout(j.wait ? 900 : 500); }
  const out = await p.evaluate(() => {
    const r = [], vis = (e) => { const b = e.getBoundingClientRect(); return b.width && b.height && getComputedStyle(e).visibility !== 'hidden'; }, name = (e) => `${e.tagName.toLowerCase()}.${e.className?.baseVal ?? e.className} "${(e.innerText || e.getAttribute('aria-label') || '').slice(0, 30)}"`;
    if (document.documentElement.scrollWidth > innerWidth) r.push('page scrolls sideways');
    const root = document.querySelector('dialog[open]') || document;
    for (const e of root.querySelectorAll('button,a[href],input,select,textarea')) if (vis(e)) { const b = (e.type === 'checkbox' ? e.closest('label') : e).getBoundingClientRect(); if (b.height < 40 || b.width < 40) { if (!e.matches('.climb div>button,.letter a')) r.push(`small target ${Math.round(b.width)}x${Math.round(b.height)} ${name(e)}`); } if (b.right > innerWidth + 1 || b.left < -1) r.push('off the side ' + name(e)); }
    for (const e of root.querySelectorAll('*')) if (vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) { if (parseFloat(getComputedStyle(e).fontSize) < 13) r.push('tiny text ' + name(e)); if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible' && !e.matches('textarea,.kite i,.letter,.subj,.what')) r.push('cut text ' + name(e)); }
    const foot = document.querySelector('dialog[open] .foot'), letter = document.querySelector('dialog[open] .letter');
    if (foot && Math.abs(foot.getBoundingClientRect().bottom - document.querySelector('dialog').getBoundingClientRect().bottom) > 2) r.push('buttons are not at the bottom of the sheet');
    if (letter && letter.clientHeight < Math.min(120, letter.scrollHeight - 1)) r.push('their email is squashed');
    const K = [...document.querySelectorAll('button.kite')].map((e) => [e, e.getBoundingClientRect()]), hit = (a, b) => a.left < b.right - 3 && b.left < a.right - 3 && a.top < b.bottom - 3 && b.top < a.bottom - 3;
    for (const [i, [e, a]] of K.entries()) { for (const [f, b] of K.slice(i + 1)) if (hit(a, b)) r.push(`kites overlap ${name(e)} ${name(f)}`); for (const w of document.querySelectorAll('.hello>*')) { const g = document.createRange(); g.selectNodeContents(w); if (w.textContent && hit(a, g.getBoundingClientRect())) r.push('kite over words ' + name(e)); } }
    return [...new Set(r)];
  });
  if (AXE) { await p.addScriptTag({ path: AXE }); out.push(...await p.evaluate(async () => (await axe.run(document, { rules: { region: { enabled: false } } })).violations.flatMap((v) => v.nodes.slice(0, 3).map((n) => `${v.id}: ${n.target} ${(n.any[0]?.message || '').slice(0, 140)}`)))); }
  if (out.length || p.errors.length) { bad++; console.log(`${j.width} ${j.lang} ${j.n || j.hash || 'today'} ${j.time?.slice(11, 16) || ''}`, out.concat(p.errors)); }
  await p.context().close();
} };
jobs.splice(0, jobs.length, ...jobs.filter((_, i) => i % OF === PART - 1)); const n = jobs.length; await Promise.all(Array.from({ length: 6 }, next)); await end(); console.log(bad ? `${bad} of ${n} need work` : `all ${n} fit`); process.exit(bad ? 1 : 0);
