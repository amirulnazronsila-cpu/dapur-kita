// The email screen: four piles, one at a time, until the inbox is empty.
import { t, both, lang } from './i18n.js';
import { day, plus, near, clock, nowHM } from './when.js';
import { $, h, ic, link, toast, sheet, shut } from './ui.js';
import * as brain from './brain.js';
import * as post from './mail.js';
import { drawYard, sendOff, wau } from './sky.js';
import { stand } from './link.js';

const { box } = post, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, wide = () => innerWidth >= 900;
let picked = '', chosen = false, sel = null, held = false; // the pile on show, whether you chose it, the email open beside the list, a finger on a row

export function headline() {
  const n = box.mails.length, out = post.goneToday();
  if (!box.open) return [t('m_closed')];
  return [n || box.more ? (n === 1 && !box.more ? t('m_left1') : t('m_left', { n: n + (box.more ? '+' : '') })) : t('m_empty'), out > 0 && t(out === 1 ? 'm_out1' : 'm_out', { n: out })].filter(Boolean);
}
const count = (k) => post.pile(k).length;
export const waiting = () => (box.open ? count('reply') + count('act') : 0);

// ---------- one email, opened ----------
const opened = new Map();
const fetchMail = (m) => { const k = m.id + m.date; if (!opened.has(k)) { const p = brain.openMail(m.id); opened.set(k, p); p.catch(() => opened.delete(k)); } return opened.get(k); };
// A link shows the site it really leads to, so a long or dishonest address has nowhere to hide.
function letter(text, scam) {
  const el = h('div.letter', { tabindex: 0 }); let at = 0;
  const say = (s) => el.append(s.replace(/\*\*|^#{1,6} |^\|?[-| :]{6,}\|?$/gm, '').replace(/\n{3,}/g, '\n\n'));
  for (const m of text.matchAll(brain.LINKS)) {
    say(text.slice(at, m.index)); at = m.index + m[0].length;
    const url = m[2] || m[3], site = brain.siteOf(url), words = (m[1] || '').trim(), same = /^https?:|^www\./.test(words) || words === site;
    if (m[2] && !words) continue; // a picture that was a link
    const label = words && !same ? [words, ' ', h('small', null, site)] : site;
    el.append(scam || !/^https:/.test(url) ? h('span.site', null, label) : h('a.site', { href: url, target: '_blank', rel: 'noopener noreferrer' }, label));
  }
  say(text.slice(at)); return el;
}
function read(m, act, beside) {
  const f = post.full(m), st = post.stateOf(m), text = h('div', { role: 'status' }, h('p.soft', null, t('rLoad')));
  const fill = () => fetchMail(m).then((x) => { const l = letter(x.raw || m.snippet || m.subject, f.scam); text.removeAttribute('role'); text.replaceChildren(l, ...(x.files.length ? [h('p.soft.small', { style: 'margin-top:10px;overflow-wrap:anywhere' }, t('m_files', { files: x.files.join(', ') }))] : [])); }, (e) => text.replaceChildren(h('p.warn', { role: 'alert' }, brain.why(e, brain.GMAIL)), link('again', t('m_retry'), fill)));
  fill();
  const k = post.pileOf(m);
  const gmail = m.url && h('a.link', { href: m.url, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, ic('out'), t('openGmail'));
  const doing = h(beside ? 'div.tight' : 'div.foot.tight', null, h('button.go.quiet', { type: 'button', onclick: () => act.out([m], 'bin') }, ic('bin'), t('m_bin')), h('button.go.quiet', { type: 'button', onclick: () => act.out([m], 'archive') }, ic('box'), t('m_archive')),
    !f.scam && !st && (k === 'act' || m.robot ? h('button.go', { type: 'button', onclick: () => act.task(f) }, t(beside ? 'makeTask' : 'm_task')) : h('button.go.red', { type: 'button', onclick: () => act.reply(f) }, ic('reply'), t('reply'))));
  return [h('div', null, h('b', null, m.subject), h('p.soft.small', { style: 'overflow-wrap:anywhere' }, [m.addr, whenOf(m)].filter(Boolean).join(', '))), beside && doing,
    f.scam && h('p.scam', null, t('m_scam')), f.gist && h('p.gist', null, both(f.gist)), text, gmail, !beside && doing].filter(Boolean);
}
const whenOf = (m) => { const d = m.date && new Date(m.date); return !d || Number.isNaN(+d) ? '' : day(d) === day() ? clock(nowHM(d)) : near(day(d)); };

// ---------- the list ----------
function row(m, act) {
  const f = post.full(m), k = post.pileOf(m), st = post.stateOf(m), can = !st || st === 'drafted', gist = f.gist ? both(f.gist) : m.subject;
  const li = h('li', { class: `mrow p-${k} ${sel === m.id ? 'sel' : ''}`, 'data-id': m.id });
  const main = h('button.mopen', { type: 'button', 'aria-current': sel === m.id && 'true', onclick: () => act.open(m) },
    h('b.who', null, m.unread && h('i.new', { role: 'img', 'aria-label': t('m_unread') }), h('span', null, m.sent ? t('m_to', { who: m.from }) : m.from)), h('time', null, whenOf(m)),
    h('span.what', null, gist), f.gist && k !== 'go' && h('span.subj', null, m.subject), f.scam && h('span.scam', null, t('m_scam')),
    st && h('span.state', null, ic('check'), t(st)));
  const due = f.due && can && k !== 'go' && h('span.due', { class: f.due <= plus(day(), 1) ? 'hot' : '' }, t('m_due', { when: f.due <= plus(day(), 1) && f.due >= day() ? near(f.due).toLocaleLowerCase() : near(f.due) }));
  const tool = (icon, how) => h('button.round', { type: 'button', 'aria-label': `${t('m_' + how)}: ${m.from}, ${m.subject}`, title: t('m_' + how), class: how, onclick: () => act.out([m], how) }, ic(icon));
  const go = k === 'go';
  li.append(h('div.card', null, main, h('div.acts', { class: go || k === 'know' || !can ? 'side' : '' }, k === 'reply' && can && (st ? m.url && h('a.pill', { href: m.url, target: '_blank', rel: 'noopener' }, t('openGmail')) : h('button.pill', { type: 'button', onclick: () => act.reply(f) }, ic('reply'), t('reply'))), k === 'act' && can && h('button.pill', { type: 'button', onclick: () => act.task(f) }, ic('check'), t('makeTask')), k !== 'know' && due,
    go ? h('button.pill.bare', { type: 'button', 'aria-label': `${t('m_keep')}: ${m.from}, ${m.subject}`, onclick: () => { post.keep(m); toast(t('m_kept', { who: m.from }), t('undo'), () => post.unkeep(m)); } }, t('m_keep')) : h('span.tools2', null, tool('box', 'archive'), tool('bin', 'bin')))));
  swipe(li, (how) => act.out([m], how)); return li;
}
// On a phone: a swipe to the right archives, to the left bins. The same things are always buttons too.
function swipe(li, out) {
  const card = li.firstChild; let x0 = null, y0, dx = 0, on = false;
  const end = (ok) => {
    if (x0 === null) return; x0 = null; if (!on) return;
    on = held = false; const go = ok && Math.abs(dx) > 92; card.style.transition = ''; li.classList.remove('drag', 'far');
    const hush = (e) => { e.stopPropagation(); e.preventDefault(); }; li.addEventListener('click', hush, true); setTimeout(() => li.removeEventListener('click', hush, true), 60);
    if (go) out(dx > 0 ? 'archive' : 'bin'); else card.style.transform = '';
  };
  li.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || !e.isPrimary) return; x0 = e.clientX; y0 = e.clientY; dx = 0; on = false; });
  li.addEventListener('pointermove', (e) => {
    if (x0 === null) return; dx = e.clientX - x0;
    if (!on && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(e.clientY - y0) * 1.5) { on = held = true; li.setPointerCapture(e.pointerId); li.classList.add('drag'); card.style.transition = 'none'; }
    if (on) { card.style.transform = `translateX(${dx}px)`; li.dataset.how = dx > 0 ? 'archive' : 'bin'; li.dataset.say = t('m_' + li.dataset.how); li.classList.toggle('far', Math.abs(dx) > 92); }
  });
  li.addEventListener('pointerup', () => end(true)); li.addEventListener('pointercancel', () => end(false));
}

// ---------- the screen ----------
export function mountMail(root, app) {
  const list = h('div.mlist'), pane = h('aside.pane', { 'aria-label': t('m_open') }), keys = h('p.soft.small.keys', null, t('m_keys'));
  root.append(h('div.msplit', null, list, pane));
  let paneOf = null, stop = false;
  if (box.open && !box.step && Date.now() - box.at > 300000) post.load(); // back after a while: look for new ones
  const items = () => post.pile(box.mails.some((m) => post.pileOf(m) === 'new') && !count(picked) ? 'new' : picked);
  const act = {
    open(m) { if (wide()) { sel = m.id; update(); } else sheet(m.from, ...read(m, act)); },
    reply: (m) => app.reply(m), task: (m) => app.task(m),
    async out(mails, how) {
      if (!mails.length) return;
      if ($('sheet').open) shut();
      const ids = new Set(mails.map((m) => m.id)), all = items(), at = all.findIndex((m) => ids.has(m.id)), rest = all.filter((m) => !ids.has(m.id));
      const focus = list.contains(document.activeElement) || pane.contains(document.activeElement);
      sendOff($('sky'), post.pileOf(mails[0]), mails.length, how);
      if (!calm()) { // the rows leave in the direction they go, then the list closes up
        const rows = [...list.querySelectorAll('.mrow')].filter((e) => ids.has(e.dataset.id)); stop = true;
        await Promise.all(rows.slice(0, 14).map((e, i) => e.animate([{ height: e.offsetHeight + 'px', opacity: 1 }, { height: e.offsetHeight + 'px', opacity: 0, transform: `translateX(${how === 'bin' ? -60 : 60}px)`, offset: 0.6 }, { height: 0, paddingBlock: 0, opacity: 0, transform: `translateX(${how === 'bin' ? -60 : 60}px)` }], { duration: 240, delay: i * 18, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {})));
        stop = false;
      }
      if (ids.has(sel)) sel = wide() ? (rest[Math.min(at, rest.length - 1)]?.id || null) : null;
      const going = post.move(mails, how), n = mails.length;
      if (focus) requestAnimationFrame(() => requestAnimationFrame(() => (list.querySelectorAll('.mopen')[Math.max(0, Math.min(at, rest.length - 1))] || list.querySelector('button'))?.focus({ preventScroll: true })));
      const r = await going; // said only once Gmail has answered
      if (r.bad.length) return toast(`${t(r.bad.length === 1 ? 'm_fail1' : 'm_fail', { n: r.bad.length })} ${r.why}`, t('m_retry'), () => act.out(r.bad, how));
      toast(n === 1 ? t(`m_did_${how}1`, { who: mails[0].from }) : t(`m_did_${how}`, { n }), t('undo'), async () => { const b = await post.restore(mails); toast(b.bad.length ? `${t('m_stuck', { n: b.bad.length })} ${b.why}` : t('m_back')); });
    },
  };
  root.addEventListener('keydown', (e) => {
    if (!wide() || e.ctrlKey || e.metaKey || e.altKey || $('sheet').open) return;
    const all = items(), li = document.activeElement?.closest?.('.mrow'), i = all.findIndex((m) => m.id === (li?.dataset.id || sel)), m = all[i];
    const to = (n) => { const x = all[Math.max(0, Math.min(all.length - 1, n))]; if (!x) return; sel = x.id; update(); list.querySelector(`[data-id="${CSS.escape(x.id)}"] .mopen`)?.focus(); };
    const k = e.key.toLowerCase(), go = { arrowdown: () => to(i + 1), arrowup: () => to(i - 1), e: () => m && act.out([m], 'archive'), delete: () => m && act.out([m], 'bin'), r: () => m && !m.robot && !post.full(m).scam && act.reply(post.full(m)) }[k];
    if (go && (li || pane.contains(document.activeElement))) { e.preventDefault(); go(); }
  });

  function history() {
    const body = sheet(t('m_hist')), draw = () => {
      const g = post.gone();
      body.replaceChildren(h('p.soft', null, t('m_histT')), g.length ? h('ul.hist', null, g.map((m) => h('li', null, h('div', null, h('b', null, m.from), h('span', null, m.subject), h('span.soft.small', null, t(m.how === 'bin' ? 'm_inbin' : 'm_inarch'))),
        h('button.pill', { type: 'button', 'aria-label': `${t('m_restore')}: ${m.from}, ${m.subject}`, onclick: async (e) => { const b = e.currentTarget; b.disabled = true; b.textContent = '…'; const r = await post.restore([m]); toast(r.bad.length ? r.why : t('m_back')); if (body.isConnected) draw(); } }, t('m_restore'))))) : h('p', null, t('m_histNone')));
    }; draw();
  }
  function setup() {
    return h('div.setup', null, h('h2', null, t('m_setT')), h('p', null, t('m_setB')), h('button.go.red', { type: 'button', disabled: !app.able()?.mcp, onclick: () => { app.pref({ mail: true }); post.load(); } }, t('m_setGo')), app.able() && !app.able().mcp && stand());
  }
  const bar = (k, ms) => {
    const open = ms.filter((m) => !post.stateOf(m)), n = ms.length, b = (cls, icon, text, onclick) => h('button.go', { type: 'button', class: cls, onclick }, ic(icon), text);
    if (k === 'new' && !box.err && app.able()?.claude) return b('', 'again', t('m_sortN', { n }), () => post.sort());
    if (k === 'reply' && open.length > 1) return b('red', 'reply', t('m_draftAll', { n: open.length }), () => app.replyAll(open.map(post.full)));
    if (k === 'act' && open.length > 1) return b('', 'check', t('m_taskAll', { n: open.length }), () => app.taskAll(open.map(post.full)));
    if (k === 'know' && n > 1) return b('', 'box', t('m_archN', { n }), () => act.out(ms, 'archive'));
    if (k === 'go' && n > 0) return [b('red', 'bin', t('m_binN', { n }), () => act.out(ms, 'bin')), b('quiet', 'box', t('m_archN', { n }), () => act.out(ms, 'archive'))];
    return null;
  };
  const section = (k, ms) => h('section', { class: 'p-' + k, 'aria-label': t('m_' + k) }, h('div.mhead', null, h('div.head', null, h('h2', null, t('m_' + k), ' ', h('span.count', null, ms.length)), box.step !== 'sort' && h('button.round', { type: 'button', 'aria-label': t('m_write'), title: t('m_write'), onclick: app.write }, ic('pen'))), h('p.soft', null, t('mh_' + k))), box.step !== 'sort' && h('div.mbar', null, bar(k, ms)), h('ul.mails', null, ms.map((m) => row(m, act))),
    k === 'go' && ms.length > 0 && h('p.soft.small', null, t('m_30')));

  const turn = (id, up) => { picked = id; chosen = true; sel = null; update(); if (up) scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); };
  function update() {
    const able = app.able();
    if (held || stop) return; // never redraw under a finger or a leaving row
    if (!box.open && !box.step && !box.err && app.pref().mail && able?.mcp && app.ready()) post.load();
    if (!count(picked) || (box.step === 'sort' && !chosen)) { picked = post.PILES.find(count) || picked || 'reply'; chosen = false; }
    const n = box.mails.length, out = post.goneToday(), up = box.open && !box.step ? (n || box.more ? Math.min(0.94, out / (out + n)) : 1) : 0;
    drawYard($('sky'), box.open ? post.PILES.map((id) => ({ id, name: t('mp_' + id), n: count(id) })) : [], { picked: n ? picked : '', up, onPick: (id) => turn(id) });
    const nu = post.pile('new'), show = post.pile(picked), next = post.PILES.find((k) => k !== picked && count(k)), had = list.contains(document.activeElement) && document.activeElement, id = had && had.closest('.mrow')?.dataset.id, nth = had && [...(had.closest('.mrow') || list).querySelectorAll('button,a')].indexOf(had);
    const err = box.err && h('div', null, h('p.warn', { role: 'alert' }, box.err), link('again', t('m_retry'), () => (box.open ? post.sort() : post.load())));
    const busy = (box.step || box.run?.of > 1) && h('div.busy', { role: 'status' }, wau('late', 40), box.run?.of > 1 && !box.step ? t('m_run_' + box.run.how, { a: Math.min(box.run.done + 1, box.run.of), b: box.run.of }) : box.step === 'read' ? t('m_reading') : t('m_sorting', { a: Math.min(box.done + 1, box.of), b: box.of }));
    let main;
    if (!box.open) main = box.step ? null : box.err ? null : app.pref().mail && able?.mcp !== null && (!able || able.mcp) ? h('p.soft', { role: 'status' }, t('loading')) : setup();
    else if (!n && !box.step) main = h('div.clear', null, wau('late', 96), h('h2', null, t(box.more ? 'm_doneMore' : 'm_done')), h('p.soft', null, t(box.more ? 'm_doneMoreT' : 'm_doneT')), box.more && h('button.go.red', { type: 'button', onclick: () => post.load() }, t('m_next50')));
    else main = [nu.length > 0 && !box.step && section('new', nu), show.length > 0 && section(picked, show)];
    const step = next && !box.step && show.length > 0 && h('button.link', { type: 'button', onclick: () => turn(next, true) }, t('m_nextPile', { name: t('m_' + next), n: count(next) }));
    list.replaceChildren(...[err, busy, main, step, box.open && !box.step && h('div.mfoot', null, !n && link('pen', t('m_write'), app.write), box.more && n > 0 && link('plus', t('m_more'), () => post.load(50)), link('again', t('m_again'), () => post.load()), post.gone().length > 0 && link('box', t('m_hist'), history))].flat().filter(Boolean));
    if (id) { const e = list.querySelector(`[data-id="${CSS.escape(id)}"]`); (e?.querySelectorAll('button,a')[nth] || e?.querySelector('.mopen'))?.focus({ preventScroll: true }); }
    // The open email, beside the list on a computer.
    const m = wide() && box.mails.find((x) => x.id === sel), key = m ? [m.id, m.date, post.pileOf(m), post.stateOf(m), lang(), JSON.stringify(post.noteOf(m))].join() : 'none' + lang() + (n > 0);
    if (key !== paneOf) { paneOf = key; pane.replaceChildren(...(m ? [h('h2', null, m.from), ...read(m, act, true)] : n > 0 ? [h('div.hollow', null, wau('work', 54), h('p', null, t('m_pick')), keys)] : [])); pane.scrollTop = 0; }
  }
  return update;
}
export const leave = () => { sel = null; $('sky').querySelector('.yard')?.remove(); $('sky').querySelectorAll('.off').forEach((e) => e.remove()); };
