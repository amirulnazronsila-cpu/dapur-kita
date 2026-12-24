// The parts of the screens that are different on Wau's own website: today's words without Claude, the morning key, the account.
import { t } from '../js/i18n.js';
import { state, list } from '../js/store.js';
import { day, plus, near, clock, nowHM } from '../js/when.js';
import { h, ic, link, sheet, shut, toast } from '../js/ui.js';
import { home, call, sync } from './home.js';
import { secret, trouble } from './door.js';

const cut = (s, n = 52) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const stamp = (ms) => { const d = new Date(ms); return `${near(day(d)).toLowerCase()}, ${clock(nowHM(d))}`; };
const fail = (e) => toast(t(e?.code === 'off' ? 's_need' : 'notSaved'));

// ---------- today, said from your own lists ----------
export function sayToday({ late, order }) {
  const now = day(), open = list('tasks').filter((x) => !x.done), old = open.filter(late).sort(order), today = open.filter((x) => x.due === now && !late(x)).sort(order), out = [];
  if (!list('tasks').length) return null;
  if (old.length) out.push(t(old.length === 1 ? 's_late1' : 's_late', { n: old.length, what: cut(old[0].title) }));
  const next = today.find((x) => x.time) || today[0];
  if (next) out.push(t((today.length === 1 ? 's_one' : 's_many') + (next.time ? 'At' : ''), { n: today.length, what: cut(next.title), time: next.time && clock(next.time) }));
  else if (list('tasks').some((x) => x.done && x.due === now) && !old.length) out.push(t('s_done'));
  else if (!old.length) { const soon = open.filter((x) => x.due > now && x.due <= plus(now, 14)).sort(order)[0]; out.push(t('s_free')); if (soon) out.push(t('s_soon', { what: cut(soon.title), when: [near(soon.due).toLowerCase(), soon.time && clock(soon.time)].filter(Boolean).join(', ') })); }
  return out.join(' ');
}
// What stands at the top of Today until Claude's briefing arrives.
export function today({ late, order, capture, tools }) {
  const s = state.ready && sayToday({ late, order }), ask = !home.about?.key && link('mail', t('s_feedAsk'), openFeed);
  if (!state.ready) return h('p.soft', null, t('loading'));
  if (!s) return h('div.setup', null, h('h2', null, t('s_hello')), h('p', null, t('s_helloB')), h('button.go.red', { type: 'button', onclick: capture }, ic('pen'), t('s_helloGo')), ask && h('div.tools', null, ask));
  return [h('p.say', null, s), h('div.tools', null, tools(s), h('span.soft.small', null, t('s_own'))), ask && h('div.tools', null, ask)];
}
// One line at the top of a list while there is no signal.
export const strip = () => (home.off ? h('div.apart.slim', { role: 'status' }, h('p', null, t('s_off')), link('again', t('s_try'), sync)) : null);

// ---------- the morning task's key ----------
const step = (n, text) => h('li', null, h('i', { 'aria-hidden': 'true' }, n), h('div', null, h('p', null, text)));
export function openFeed() {
  const box = h('div.gaps');
  function draw(fresh) {
    const k = home.about?.key;
    const make = h('button.go' + (k ? '.quiet' : '.red'), { type: 'button', onclick: async () => { make.disabled = true; try { const r = await call('POST', '/key'); const { secret: s, ...about } = r; home.about = about; home.onChange(); draw(s); } catch (e) { fail(e); make.disabled = false; } } }, t(k ? 's_fNew' : 's_fGo'));
    const drop = k && link(null, t('s_fNo'), async () => { try { home.about = await call('POST', '/nokey'); home.onChange(); draw(); toast(t('s_fOut')); } catch (e) { fail(e); } });
    let shown = null;
    if (fresh) {
      const field = h('input.field.addr', { readonly: true, id: 'feed-key', value: fresh, 'aria-label': t('s_fKey'), autocomplete: 'off', onclick: (e) => e.currentTarget.select() }), hand = () => { field.focus(); field.select(); toast(t('h_linkHand')); };
      shown = h('div', null, h('div.copyrow', null, field, h('button.go.red', { type: 'button', onclick: () => (navigator.clipboard?.writeText ? navigator.clipboard.writeText(fresh).then(() => toast(t('copied')), hand) : hand()) }, ic('copy'), t('s_fCopy'))), h('p.soft.small', null, t('s_fOnce')));
    }
    box.replaceChildren(...[h('p', null, t('s_fB')), k && !fresh && h('p.feedst', { class: k.used ? 'ok' : '' }, ic(k.used ? 'check' : 'today'), k.used ? t('s_f2', { when: stamp(k.used) }) : t('s_f1')),
      (!k || fresh || !k.used) && h('ol.steps', null, step(1, t('s_f_1')), step(2, t('s_f_2')), step(3, t('s_f_3'))), shown, h('p.soft.small', null, t('s_fCan')), h('div.foot', null, drop, !fresh && make)].filter(Boolean));
  }
  draw(); sheet(t('s_fT'), box);
}
const feedRow = () => { const k = home.about?.key; return h('div.feedrow', null, h('div', null, h('b', null, t('s_fT')), h('p.soft.small', null, k?.used ? t('s_f2', { when: stamp(k.used) }) : t(k ? 's_f1' : 's_f0'))), h('button.pill' + (k?.used ? '' : '.on'), { type: 'button', onclick: openFeed }, t(k?.used ? 's_fSee' : 's_fSet'))); };

// ---------- settings ----------
function newPass() {
  const now = secret('pw-now', t('s_passO'), false), next = secret('pw-next', t('s_passN'), true, t('s_hint')), err = h('p.warn', { role: 'alert', hidden: true }), go = h('button.go', { type: 'submit' }, t('s_change'));
  sheet(t('s_change'), h('form.gaps', { onsubmit: async (e) => {
    e.preventDefault(); if (!now.box.value) return now.box.focus(); if (!next.box.value) return next.box.focus();
    go.disabled = true; err.hidden = true;
    try { home.about = await call('POST', '/password', { now: now.box.value, next: next.box.value }); home.onChange(); shut(); toast(t('s_changed')); } catch (x) { go.disabled = false; err.textContent = trouble(x); err.hidden = false; }
  } }, h('input', { type: 'text', name: 'username', autocomplete: 'username', value: 'wau', hidden: true, tabindex: -1 }), now.row, next.row, err, h('div.foot', null, go)));
}
function keepCopy() {
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(home.copy(), null, 1)], { type: 'application/json' })), download: `wau-${day()}.json` });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export function settings({ place, name, lang, start }) {
  const box = h('section.acc', { 'aria-label': t('s_acc') });
  const draw = () => {
    const s = home.about?.seats || [], many = s.length > 1;
    box.replaceChildren(...[h('h3', null, t('s_acc')), h('p.soft', null, many ? t('s_n', { n: s.length, list: s.map((x) => x.name).join(', ') }) : t('s_n1')),
      h('div.acts', null, h('button.pill', { type: 'button', onclick: newPass }, t('s_change')), many && h('button.pill', { type: 'button', onclick: async () => { try { home.about = await call('POST', '/others'); home.onChange(); draw(); toast(t('s_othersOk')); } catch (e) { fail(e); } } }, t('s_others')), h('button.pill', { type: 'button', onclick: keepCopy }, t('s_copy')),
        h('button.pill', { type: 'button', onclick: async () => { try { await home.leave(); location.replace('/'); } catch (e) { fail(e); } } }, t('s_out')))].filter(Boolean));
  };
  draw();
  const old = home.about?.old;
  sheet(t('settings'), place, feedRow(), name, lang, start, box, h('section', null, h('h3', null, t('s_soonT')), h('p.soft', null, t('s_soonB')), old && h('div.acts', null, h('a.pill', { href: old, target: '_blank', rel: 'noopener' }, ic('out'), t('s_old')))));
}
