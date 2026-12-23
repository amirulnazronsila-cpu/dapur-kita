// The week screen: what was finished, what slipped and is freed one at a time, what the days ahead need, and a line to close on.
import { t, both } from './i18n.js';
import { day, plus, near, clock, nowHM, weekday, span, toDate } from './when.js';
import { $, h, ic, link, field, mem, toast, painter } from './ui.js';
import * as brain from './brain.js';
import * as auto from './auto.js';
import * as week from './week.js';
import { list, get } from './store.js';
import { drawWeek, fly, wau } from './sky.js';

let shown = '', picked = null, flying = false, hush = () => {};
const at = () => shown || week.pick();
const cut = (s, n = 34) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const stamp = (ms) => { const d = new Date(ms), s = day(d); return `${s === day() ? near(s).toLowerCase() : s > plus(day(), -7) ? weekday(s) : near(s)}, ${clock(nowHM(d))}`; };
export const line = (start) => { const a = week.finished(start).length, b = week.stuck(start).length; return b ? t('w_line', { a, b }) : !a ? t('w_new') : t(week.fates(start).length && week.isLive(start) ? 'w_lineF' : 'w_line0', { a }); };
const count = (start) => (week.isLive(start) ? line(start) : t('w_n', { n: week.finished(start).length }));
export const open = (start) => { shown = start === week.pick() ? '' : start; picked = null; };
export function leave() { shown = ''; picked = null; hush(); $('sky').querySelector('.wscene')?.remove(); }
export function headline() {
  const s = at(), c = week.current(), end = plus(s, 6);
  return { title: s === c ? t('w_this') : s === week.before(c) ? t('w_last') : t('w_on', { date: near(s) }), lines: [span(s, end), count(s)] };
}

export function mountWeek(root, app) {
  let speaking = false, all = false, noteT;
  const box = (c) => h('section.' + c), back = h('div'), say = box('wsay'), done = box('wdone'), free = box('wfree'), next = box('wnext'), goals = box('wgoals'), shut = box('wshut'), past = box('wpast');
  root.append(h('div.wgrid', null, h('div', null, back, say, done, free), h('div', null, next, goals)), h('div.wgrid.wend', null, h('div', null, shut), h('div', null, past)));
  const fill = painter(), noteKey = () => 'week.' + at();
  hush = () => { if (speaking) app.able()?.tts?.stop(); };
  const jump = (start) => { open(start); all = false; app.paint(); scrollTo(0, 0); $('view').focus({ preventScroll: true }); };
  const name = (d) => weekday(d);

  // ---------- the written part ----------
  function top(start, d, able, live) {
    if (week.job.start) return h('div.busy', { role: 'status' }, wau('late', 40), t('w_busy'));
    const go = () => week.write(start, { name: app.pref().name, able }), err = week.job.err && h('p.warn', { role: 'alert' }, week.job.err);
    if (d.say) {
      const tts = able?.tts, talk = tts && link(speaking ? 'stop' : 'sound', t(speaking ? 'hush' : 'listen'), () => { if (speaking) return tts.stop(); speaking = true; app.paint(); tts.speak(both(d.say), { language: brain.speakLang() }).catch(() => {}).finally(() => { speaking = false; app.paint(); }); });
      return [h('p.say', null, both(d.say)), h('div.tools', null, talk, live && able?.claude && link('again', t('rAgain'), go), d.at && h('span.soft.small', null, t('w_at', { when: stamp(d.at) }))), err];
    }
    if (!live) return null;
    if (able && !able.claude) return h('p.soft', null, t('w_cantwrite'));
    const due = auto.weekDue(), wait = due && week.startOf(due) === start || (due && start !== week.current() && due === day());
    if (wait) return [h('p.soft', null, t('w_soon', { when: `${due === day() ? near(due).toLowerCase() : weekday(due)}, ${clock(auto.weekClock().at)}` })), able && h('div.tools', null, link('pen', t('w_now'), go)), err];
    if (!week.something(start)) return h('div.setup', null, h('p', null, t('w_blank')), h('button.go.red', { type: 'button', onclick: () => app.task({}) }, t('w_blankB')));
    return h('div.setup', null, h('p', null, t('w_writeB')), h('button.go.red', { type: 'button', onclick: go, disabled: !able || !app.ready() }, t('w_write')), err);
  }

  // ---------- finished ----------
  const LONG = 9;
  function finished(xs) {
    if (!xs.length) return [h('div.head', null, h('h2', null, t('w_done'))), h('p.soft', null, t('w_done0'))];
    const cutAt = all || xs.length <= LONG + 2 ? xs.length : LONG, days = [...new Set(xs.slice(0, cutAt).map((x) => x.day))];
    return [h('div.head', null, h('h2', null, t('w_done')), h('span.count', null, xs.length)),
      h('dl.wlog', null, days.map((d) => h('div', null, h('dt', null, weekday(d, 'short')), xs.slice(0, cutAt).filter((x) => x.day === d).map((x) => h('dd', { class: x.area }, h('i'), h('span', null, x.title, x.goal && h('small', null, x.goal))))))),
      cutAt < xs.length && link(null, t('w_more', { n: xs.length - cutAt }), () => { all = true; app.paint(); })];
  }

  // ---------- slipped ----------
  async function decide(start, moves, say) {
    if (flying) return; flying = true;
    const held = free.contains(document.activeElement);
    if (moves.length === 1) await fly($('sky'), moves[0].id, moves[0].how, moves[0].id === picked && free.querySelector('.wwho .wau'));
    const undo = week.free(start, moves); flying = false; picked = null;
    toast(say, t('undo'), undo);
    if (held) requestAnimationFrame(() => requestAnimationFrame(() => free.querySelector('[tabindex]')?.focus({ preventScroll: true })));
  }
  function slipped(start, xs, x, freed) {
    const empty = !x && freed.length > 0, head = h('div.head', null, h('h2', { tabindex: -1 }, t(empty ? 'w_freed' : 'w_stuck')), xs.length > 0 && h('span.count', null, xs.length));
    const log = freed.length > 0 && h('div.wfreed', null, !empty && h('h3', null, t('w_freed')), h('ul', null, freed.map((f) => h('li', null, h('b', null, f.title), h('span', null, f.how === 'move' && f.to ? t('w_f_move', { day: f.to > plus(day(), -1) && f.to < plus(day(), 8) ? name(f.to) : near(f.to) }) : t('w_f_' + (f.how === 'move' ? 'done' : f.how)))))));
    if (!x) return [head, !freed.length && h('p.soft', null, t(done.querySelector('dl') ? 'w_none' : 'w_none0')), log];
    const days = week.strip(start), evs = week.events(start), best = week.lightest(days, evs, x.area), goal = x.goal && get('goals', x.goal), what = cut(x.title);
    const pickDay = (d) => decide(start, [{ id: x.id, how: 'move', to: d }], t('w_t_move', { what, day: name(d) }));
    return [head, h('div.wcase', null,
      h('div.wwho', { class: x.area }, wau('late', 44), h('div', null, h('h3', null, h('button', { type: 'button', onclick: () => app.edit(x.id) }, x.title)), h('p.meta', null, h('span.hot', null, t('w_was', { when: x.due >= start ? weekday(x.due) : near(x.due) })), h('span.tag', null, t(x.area === 'work' ? 'work' : 'me')), goal && h('span', null, goal.title)))),
      x.moved >= 2 && h('p.wtip', null, t('w_times', { n: x.moved })),
      h('p.wask', { id: 'wask' }, t('w_where')),
      h('div.wdays', { role: 'group', 'aria-labelledby': 'wask' }, days.map((d) => { const n = week.load(d, evs); return h('button', { type: 'button', class: `${d === best ? 'best' : ''} ${week.isRest(d) ? 'rest' : ''}`, onclick: () => pickDay(d) }, h('span', null, weekday(d, 'short')), h('b', null, +d.slice(8)), h('i.wdots', { 'aria-hidden': 'true' }, Array.from({ length: Math.min(n, 4) }, () => h('i'))), h('span.hush', null, `, ${n === 1 ? t('w_load1') : n ? t('w_load', { n }) : t('w_clear')}${d === best ? ', ' + t('w_room') : ''}`)); })),
      h('p.wbest', { 'aria-hidden': 'true' }, h('i'), `${name(best)}: ${t('w_room')}`),
      h('div.acts', null, h('button.pill', { type: 'button', onclick: () => decide(start, [{ id: x.id, how: 'done' }], t('doneT', { what })) }, ic('check'), t('w_did')), h('button.pill', { type: 'button', onclick: () => decide(start, [{ id: x.id, how: 'drop' }], t('w_t_drop', { what })) }, t('w_drop')),
        xs.length > 1 && h('button.pill.bare', { type: 'button', onclick: () => { picked = xs[(xs.indexOf(x) + 1) % xs.length].id; app.paint(); } }, t('m_skip')))),
      xs.length > 1 && link('week', t('w_spread', { n: xs.length }), () => decide(start, week.spread(start), t('w_t_all', { n: xs.length }))), log];
  }

  // ---------- the days ahead ----------
  function needs(start, d) {
    return d.need.length > 0 && h('ol.wneed', null, d.need.map((n) => {
      const x = n.task && get('tasks', n.task), due = n.due && n.due >= day() ? n.due : null;
      const act = n.task && !x ? null : x ? h('button.link', { type: 'button', onclick: () => app.edit(n.task) }, x.done && ic('check'), x.done ? t('w_isdone') : x.due ? t('w_in', { day: x.due < plus(day(), 7) && x.due >= day() ? name(x.due) : near(x.due) }) : t('w_in0'))
        : h('button.pill', { type: 'button', onclick: () => { const id = app.add({ title: both(n.do), note: both(n.why), due, area: n.area }); week.listed(start, n.i, id); toast(t('tasked'), t('edit'), () => app.edit(id)); } }, ic('plus'), due ? t('w_put', { day: name(due) }) : t('makeTask'));
      return h('li', null, h('div', null, h('b', null, both(n.do)), both(n.why) && h('p', null, both(n.why))), act);
    }));
  }
  function coming(start, d, able) {
    const days = week.strip(start), evs = week.events(start), a = week.ahead, tasks = list('tasks').filter((x) => !x.done && x.due), long = evs.filter((e) => e.until);
    const ask = able?.mcp && !a.events && !a.busy && !a.err && !app.pref().on;
    return [h('div.head', null, h('h2', null, t(week.startOf(days[0]) === days[0] ? 'w_ahead' : 'w_ahead7'))), needs(start, d),
      a.busy ? h('p.soft.small', { role: 'status' }, t('st_cal')) : a.err ? [h('p.warn', null, a.err), link('again', t('m_retry'), () => week.look(start, true))] : ask && link('week', t('w_cal'), () => week.look(start, true)),
      long.map((e) => h('p.wlong', null, h('b', null, e.title), ' ', h('span', null, t('w_until', { when: near(e.until) })))),
      h('ul.wplan', null, days.map((s) => {
        const xs = [...evs.filter((e) => e.date === s && !e.until).map((e) => ({ k: e.time || '', el: h('li.cal', null, h(e.url ? 'a' : 'span', e.url && { href: e.url, target: '_blank', rel: 'noopener' }, h('i'), h('span', null, e.title), h('small', null, e.time ? clock(e.time) : t('fromCal')))) })),
          ...tasks.filter((x) => x.due === s).map((x) => ({ k: x.time || '}', el: h('li', { class: x.area }, h('button', { type: 'button', onclick: () => app.edit(x.id) }, h('i'), h('span', null, x.title), x.time && h('small', null, clock(x.time)))) }))].sort((p, q) => (p.k < q.k ? -1 : p.k > q.k ? 1 : 0));
        return h('li', { class: week.isRest(s) ? 'rest' : '' }, h('p', null, h('span', null, weekday(s, 'short')), h('b', null, +s.slice(8))), xs.length ? h('ul', null, xs.map((x) => x.el)) : h('p.soft', null, t('w_clear')), h('button.round', { type: 'button', 'aria-label': t('w_add', { day: name(s) }), onclick: () => app.task({ due: s }) }, ic('plus')));
      }))];
  }

  // ---------- goals ----------
  function climbs(start, gs) {
    if (!gs.length) return [h('div.head', null, h('h2', null, t('goals'))), h('p.soft', null, t('w_nogoal')), link('plus', t('newGoal'), () => app.goal())];
    const days = week.strip(start), evs = week.events(start);
    const extra = {};
    return [h('div.head', null, h('h2', null, t('goals'))), gs.map((g) => {
      const up = week.moved(g, start).length, s = week.nextStep(g), x = s && week.taskFor(g, s), to = s && !x && week.lightest(days, evs, g.area, extra);
      if (to) extra[to] = (extra[to] || 0) + 1; // two goals, two days
      return h('article.wgoal', { class: g.area }, h('div.wair', { 'aria-hidden': 'true', style: `--up:${week.height(g)};--was:${week.height(g, up)}` }, h('u'), up > 0 && h('s'), wau(g.area, 36)),
        h('div', null, h('h3', null, h('button', { type: 'button', onclick: () => app.goal(g.id) }, g.title)), h('p.meta', null, h('span', { class: up ? 'wup' : '' }, up > 1 ? t('w_steps', { n: up }) : t(up ? 'w_step1' : 'w_step0')), g.by && h('span', { class: g.by < day() ? 'hot' : '' }, t('by', { date: near(g.by) }))),
          s ? h('div.wstep', null, h('button.tick', { type: 'button', role: 'checkbox', 'aria-checked': 'false', 'aria-label': s.text, onclick: () => { week.tick(g.id, s.id); toast(t('doneT', { what: cut(s.text) }), t('undo'), () => week.tick(g.id, s.id)); } }, h('i')), h('b', null, s.text),
            x ? h('button.link', { type: 'button', onclick: () => app.edit(x.id) }, x.due ? t('w_in', { day: x.due >= day() && x.due < plus(day(), 7) ? name(x.due) : near(x.due) }) : t('w_in0')) : h('button.pill', { type: 'button', onclick: () => { const id = app.add({ title: s.text, area: g.area, due: to, goal: g.id, step: s.id }); toast(t('tasked'), t('edit'), () => app.edit(id)); } }, ic('plus'), t('w_put', { day: name(to) })))
            : !g.steps?.length && link('plus', t('w_first'), () => app.goal(g.id))));
    })];
  }

  // ---------- closing, and weeks gone by ----------
  function closing(start, d, live, left) {
    if (d.closed || !live) return [d.keep && h('p.wkeep', null, d.keep), h('div.tools', null, d.closed && h('span.soft', null, t('w_closed', { when: stamp(d.closed) })), d.closed && start === week.current() && link('again', t('w_open'), () => week.close(start, false)))];
    const text = h('textarea.field', { id: 'wkeep', rows: 2, maxlength: 500, placeholder: t('w_keepEx'), value: mem.get(noteKey()) || d.keep, oninput: () => { mem.set(noteKey(), text.value); clearTimeout(noteT); noteT = setTimeout(() => store(start, text.value), 1500); } });
    return [field(t('w_keep'), text), left > 0 && h('p.soft.small', null, t('w_left', { n: left })), h('button.go', { type: 'button', onclick: () => { store(start, text.value); week.close(start, true); shown = start; toast(t('w_closedT'), t('undo'), () => week.close(start, false)); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }, t('w_close'))];
  }
  const store = (start, text) => { clearTimeout(noteT); if (text.trim() !== week.doc(start).keep) week.keep(start, text.trim()); mem.set('week.' + start, ''); };

  return () => {
    const start = at(), able = app.able(), live = week.isLive(start), here = live || start === week.current(), d = week.doc(start), xs = week.finished(start), bad = week.stuck(start), now = day(), freed = week.fates(start);
    if (!bad.some((x) => x.id === picked)) picked = bad[0]?.id || null;
    const x = bad.find((b) => b.id === picked), tasks = list('tasks'), gs = list('goals').filter((g) => !g.done && (week.height(g) < 1 || week.moved(g, start).length)).sort((a, b) => (a.by || '9').localeCompare(b.by || '9') || a.created - b.created);
    drawWeek($('sky'), { picked, stuck: bad, onPick: (id) => { picked = id; app.paint(); free.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, words: { tree: t('w_tree'), racks: t('w_racks') },
      days: week.daysOf(start).map((s) => ({ name: weekday(s, 'short'), letter: weekday(s, 'narrow'), areas: xs.filter((q) => q.day === s).map((q) => q.area), today: s === now, future: s > now })) });
    if (here && able?.mcp && app.pref().on && app.ready()) week.look(start);
    const ahead = [week.ahead.from, week.ahead.busy, week.ahead.err, week.ahead.events];
    fill(back, [start, week.pick()], () => start !== week.pick() && link('week', t('w_back'), () => jump(week.pick())));
    fill(say, [start, d, live, !!able, able?.claude && 1, app.ready(), week.job, speaking, app.pref().wsched, now, nowHM().slice(0, 2), week.something(start)], () => top(start, d, able, live)); say.hidden = !say.childElementCount;
    fill(done, [start, xs, all], () => finished(xs));
    fill(free, [start, bad, picked, freed, ahead, here && tasks, now], () => slipped(start, bad, x, freed)); free.hidden = !live && !freed.length;
    fill(next, [start, here && [tasks, ahead, d.need, now, !!able?.mcp, app.pref().on]], () => (here ? coming(start, d, able) : null)); next.hidden = !here;
    fill(goals, [start, here && [gs, tasks.filter((q) => q.step), ahead, tasks.length, now]], () => (here ? climbs(start, gs) : null)); goals.hidden = !here;
    if (!shut.contains(document.activeElement) || document.activeElement.id !== 'wkeep') fill(shut, [start, d.closed, live, d.keep, bad.length], () => closing(start, d, live, bad.length));
    const old = week.past().filter((s) => s !== start);
    fill(past, [start, old, old.map((s) => [week.finished(s).length, week.doc(s).say, week.doc(s).keep])], () => old.length > 0 && [h('div.head', null, h('h2', null, t('w_past'))), h('ul.pasts', null, old.map((s) => { const o = week.doc(s); return h('li', null, h('button', { type: 'button', onclick: () => jump(s) }, h('b', null, span(s, plus(s, 6))), h('small', null, t('w_n', { n: week.finished(s).length })), (o.keep || o.say) && h('span', null, o.keep || both(o.say)))); }))]);
    past.hidden = !old.length;
  };
}
