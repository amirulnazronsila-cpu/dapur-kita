// What a finished screen must hold to, wherever it is shown: nothing cut off, nothing too small, nothing on top of anything else, and axe's own rules.
import { readFile } from 'node:fs/promises';
export async function measure(p, AXE) {
  // Measure where things come to rest, not where they are on the way in.
  await p.evaluate(() => Promise.race([Promise.all(document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime < 5000).map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, 3000))]));
  const out = await p.evaluate(() => {
    const r = [], vis = (e) => { const b = e.getBoundingClientRect(); return b.width && b.height && e.checkVisibility({ visibilityProperty: true }); }, name = (e) => `${e.tagName.toLowerCase()}.${e.className?.baseVal ?? e.className} "${(e.innerText || e.getAttribute('aria-label') || '').slice(0, 30)}"`;
    if (document.documentElement.scrollWidth > innerWidth) r.push('page scrolls sideways');
    const root = document.querySelector('dialog[open]') || document;
    for (const e of root.querySelectorAll('button,a[href],input,select,textarea')) if (vis(e)) { const b = (/checkbox|radio/.test(e.type) ? e.closest('label') : e).getBoundingClientRect(); if (b.height < 40 || b.width < 40) { if (!e.matches('.climb div>button,.letter a,.cite')) r.push(`small target ${Math.round(b.width)}x${Math.round(b.height)} ${name(e)}`); } if (!e.closest('.ampai') && (b.right > innerWidth + 1 || b.left < -1)) r.push('off the side ' + name(e)); }
    for (const e of root.querySelectorAll('*')) if (vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) { if (parseFloat(getComputedStyle(e).fontSize) < 13) r.push('tiny text ' + name(e)); if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible' && !e.matches('textarea,.kite i,.letter,.subj,.what,.only b,.hush')) r.push('cut text ' + name(e)); }
    const br = document.querySelector('.brand'), next = br.parentNode.querySelector('.round'), tx = document.createRange(); tx.selectNodeContents(br); if (vis(next) && tx.getBoundingClientRect().right > next.getBoundingClientRect().left - 2) r.push('the name runs into the buttons'); if (br.querySelector('svg')?.getBoundingClientRect().width > br.firstElementChild.getBoundingClientRect().width + 1) r.push('the logo is squeezed');
    const B = [...root.querySelectorAll('button,a[href],input,select,textarea,.brand span,.brand b')].filter((e) => vis(e) && !e.closest('.ampai,.tabs,#toast,.secret .link') && !e.matches('.kite,.cite')), over = (a, b) => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2;
    for (const [i, e] of B.entries()) for (const f of B.slice(i + 1)) if (!e.contains(f) && !f.contains(e) && !e.closest('.foot') === !f.closest('.foot') && over(e.getBoundingClientRect(), f.getBoundingClientRect())) r.push(`on top of each other ${name(e)} ${name(f)}`);
    const foot = document.querySelector('dialog[open] .foot'), letter = document.querySelector('dialog[open] .letter');
    if (foot && Math.abs(foot.getBoundingClientRect().bottom - document.querySelector('dialog').getBoundingClientRect().bottom) > 2) r.push('buttons are not at the bottom of the sheet');
    if (letter && letter.clientHeight < Math.min(120, letter.scrollHeight - 1)) r.push('their email is squashed');
    const K = [...document.querySelectorAll('button.kite')].map((e) => [e, e.getBoundingClientRect()]), hit = (a, b) => a.left < b.right - 3 && b.left < a.right - 3 && a.top < b.bottom - 3 && b.top < a.bottom - 3;
    for (const [i, [e, a]] of K.entries()) { for (const [f, b] of K.slice(i + 1)) if (hit(a, b)) r.push(`kites overlap ${name(e)} ${name(f)}`); for (const w of document.querySelectorAll('.hello>*')) { const g = document.createRange(); g.selectNodeContents(w); if (w.textContent && hit(a, g.getBoundingClientRect())) r.push('kite over words ' + name(e)); } }
    const L = document.querySelector('.ampai')?.getBoundingClientRect(); if (L) for (const w of document.querySelectorAll('.hello>*')) { const g = document.createRange(); g.selectNodeContents(w); if (w.textContent && hit({ ...L.toJSON(), top: L.top + 6 }, g.getBoundingClientRect())) r.push('clothesline over words ' + name(w)); }
    const orb = document.querySelector('#sky:not(.yardsky) .orb')?.getBoundingClientRect(); if (orb) for (const w of document.querySelectorAll('.hello>*')) { const g = document.createRange(); g.selectNodeContents(w); if (w.textContent && hit(orb, g.getBoundingClientRect())) r.push('sun or moon behind the words ' + name(w)); }
    const stall = document.querySelector('.stall')?.getBoundingClientRect(); if (stall) for (const w of document.querySelectorAll('.hello>*')) { const g = document.createRange(); g.selectNodeContents(w); if (w.textContent && hit(stall, g.getBoundingClientRect())) r.push('stall over words ' + name(w)); }
    const say = document.querySelector('#tk-say'); if (say && !document.querySelector('dialog[open] #tk-title') && say.getBoundingClientRect().bottom > innerHeight) r.push('the box to write in is out of sight');
    for (const e of document.querySelectorAll('.cloth b')) if (e.scrollWidth > e.clientWidth + 1) r.push('file name cut on the line ' + name(e));
    return [...new Set(r)];
  });
  if (AXE) { await p.evaluate(await readFile(AXE, 'utf8')); out.push(...await p.evaluate(async () => (await axe.run(document, { rules: { region: { enabled: false } } })).violations.flatMap((v) => v.nodes.slice(0, 3).map((n) => `${v.id}: ${n.target} ${(n.any[0]?.message || '').slice(0, 140)}`)))); }
  return out;
}
