// The week: what was finished, what is caught in the tree, and where there is room in the days ahead.
// Everything is counted from the tasks and goals themselves; only the written part comes from Claude (list 'weeks').
import { list, get, put, patch, del } from './store.js';
import { day, plus, gap, toDate, isDay } from './when.js';
import * as brain from './brain.js';

const dayAt = (ms) => day(new Date(ms)), arr = (a) => (Array.isArray(a) ? a.filter((x) => x && typeof x === 'object') : []);
export const firstDay = () => (get('prefs', 'me')?.wstart === 0 ? 0 : 1); // Monday, or Sunday where the weekend is Friday and Saturday
export const startOf = (s, first = firstDay()) => plus(s, -((toDate(s).getDay() - first + 7) % 7));
export const daysOf = (start) => Array.from({ length: 7 }, (_, i) => plus(start, i));
const inWeek = (ms, start) => { if (!ms) return false; const n = gap(start, dayAt(ms)); return n >= 0 && n < 7; };
export const isRest = (s) => { const d = toDate(s).getDay(); return firstDay() ? d === 0 || d === 6 : d === 5 || d === 6; };

// ---------- the saved page of one week ----------
export const doc = (start) => {
  const d = get('weeks', start) || {}, say = brain.pair(d.say);
  return {
    say: say.ms ? say : null, need: arr(d.need).map((n, i) => ({ i, do: brain.pair(n.do), why: brain.pair(n.why), area: n.area === 'me' ? 'me' : 'work', task: typeof n.task === 'string' ? n.task : null, due: isDay(n.due) ? n.due : null })).filter((n) => n.do.ms).slice(0, 3),
    at: Number.isFinite(+d.at) && +d.at > 0 ? +d.at : null, by: d.by, fates: d.fates && typeof d.fates === 'object' ? d.fates : {}, keep: String(d.keep || ''), closed: +d.closed || null,
  };
};
const save = (start, o) => put('weeks', start, { ...get('weeks', start), start, ...o });

// ---------- which week ----------
export const current = () => startOf(day());
export const before = (start) => plus(start, -7);
const anything = (start) => !!get('weeks', start) || finished(start).length > 0 || list('tasks').some((x) => !x.done && x.due && x.due >= start && x.due <= plus(start, 6));
// In the first two days of a week, last week is still waiting to be looked at, until it is closed.
export const pick = () => { const c = current(), p = before(c); return gap(c, day()) < 2 && !doc(p).closed && anything(p) ? p : c; };
export const isLive = (start) => start === current() || (start === before(current()) && !doc(start).closed && gap(current(), day()) < 2);
// The moment to look back: from the last working day, until it is closed.
export const ripe = () => { const p = pick(); return !doc(p).closed && (p !== current() || gap(p, day()) >= 4) ? p : null; };

// ---------- finished ----------
export function finished(start) {
  const tasks = list('tasks').filter((x) => x.done && inWeek(x.doneAt, start)), steps = new Set(tasks.map((x) => x.step).filter(Boolean));
  return [...tasks.map((x) => ({ id: x.id, title: x.title, area: x.area, at: x.doneAt, goal: (x.goal && get('goals', x.goal)?.title) || '' })),
    ...list('goals').flatMap((g) => arr(g.steps).filter((s) => s.done && inWeek(s.at, start) && !steps.has(s.id)).map((s) => ({ id: s.id, title: s.text, area: g.area, at: s.at, goal: g.title })))]
    .map((x) => ({ ...x, day: dayAt(x.at) })).sort((a, b) => a.at - b.at);
}
export const moved = (g, start) => arr(g.steps).filter((s) => s.done && inWeek(s.at, start));

// ---------- slipped, and freeing it ----------
export function stuck(start) {
  if (!isLive(start)) return [];
  const now = day(), end = plus(start, 6);
  return list('tasks').filter((x) => !x.done && x.due && x.due < now && x.due <= end).sort((a, b) => a.due.localeCompare(b.due) || a.created - b.created);
}
export const fates = (start) => Object.entries(doc(start).fates).map(([id, f]) => ({ id, ...f })).filter((f) => f.title && ['move', 'done', 'drop'].includes(f.how)).sort((a, b) => a.at - b.at);

// A task made from a goal's step carries that step with it: finishing one finishes the other.
export function finish(id, done, at = Date.now()) {
  const x = patch('tasks', id, { done, doneAt: done ? at : null }) && get('tasks', id), g = x?.step && get('goals', x.goal);
  if (g) patch('goals', x.goal, { steps: arr(g.steps).map((s) => (s.id === x.step ? { ...s, done, at: done ? at : null } : s)) });
}
export const tick = (goal, step) => patch('goals', goal, { steps: arr(get('goals', goal)?.steps).map((s) => (s.id === step ? { ...s, done: !s.done, at: s.done ? null : Date.now() } : s)) });

// how: 'move' (to a day), 'done' (it was finished after all) or 'drop'. Gives back the way to undo it.
export function free(start, moves) {
  const were = moves.map(({ id }) => [id, get('tasks', id)]).filter(([, x]) => x), old = { ...doc(start).fates }, goals = new Map();
  for (const { id, how, to } of moves) {
    const x = get('tasks', id); if (!x) continue;
    if (how === 'move') patch('tasks', id, { due: to, moved: (x.moved || 0) + 1 });
    else if (how === 'done') { if (x.step && get('goals', x.goal)) goals.set(x.goal, get('goals', x.goal)); finish(id, true, Math.min(Date.now(), +toDate(plus(start, 7)) - 6e4)); } else del('tasks', id);
  }
  const at = Date.now();
  save(start, { fates: { ...old, ...Object.fromEntries(moves.map(({ id, how, to }, i) => [id, were.find(([w]) => w === id) && { title: get('tasks', id)?.title || were.find(([w]) => w === id)[1].title, how, to: to || null, at: at + i }]).filter(([, f]) => f)) } });
  return () => {
    for (const [id, x] of were) put('tasks', id, x);
    for (const [id, g] of goals) put('goals', id, g);
    const now = { ...doc(start).fates }; for (const [id] of were) { delete now[id]; if (old[id]) now[id] = old[id]; } save(start, { fates: now });
  };
}

// ---------- the days ahead ----------
export const ahead = { from: '', at: 0, events: null, busy: false, err: '' };
let tell = () => {};
export const watch = (f) => { tell = f; };
// Seven days: the rest of this week and on into the next, or, looking back at last week, the one under way.
export const strip = (start) => Array.from({ length: 7 }, (_, i) => plus(day(), i + (start === current() ? 1 : 0)));
// Asked for by the screen itself, it never tries again after a failure and looks afresh every ten minutes at most; a press always tries.
export async function look(start, pressed) {
  const from = strip(start)[0];
  if (ahead.busy || (!pressed && (ahead.err || (ahead.from === from && Date.now() - ahead.at < 6e5)))) return;
  Object.assign(ahead, { busy: true, err: '' }); tell();
  try { ahead.events = await brain.agenda(from, 7); Object.assign(ahead, { from, at: Date.now() }); } catch (e) { ahead.err = brain.why(e, brain.GCAL); }
  ahead.busy = false; tell();
}
export const events = (start) => (ahead.from === strip(start)[0] && ahead.events) || [];
export const load = (d, evs) => list('tasks').filter((x) => !x.done && x.due === d).length + evs.filter((e) => e.date === d && !e.until).length;
// Work goes on a working day; anything of your own may go on any day. The earliest of the emptiest wins.
export function lightest(days, evs, area, extra = {}) {
  const ok = area === 'work' ? days.filter((d) => !isRest(d)) : days;
  return ok.reduce((m, d) => (m === null || load(d, evs) + (extra[d] || 0) < load(m, evs) + (extra[m] || 0) ? d : m), null) || days[0];
}
export function spread(start) {
  const days = strip(start), evs = events(start), extra = {};
  return stuck(start).map((x) => { const to = lightest(days, evs, x.area, extra); extra[to] = (extra[to] || 0) + 1; return { id: x.id, how: 'move', to }; });
}

// ---------- goals ----------
export const nextStep = (g) => arr(g.steps).find((s) => !s.done) || null;
export const taskFor = (g, s) => list('tasks').find((x) => !x.done && x.goal === g.id && x.step === s.id) || null;
export const height = (g, less = 0) => (g.steps?.length ? Math.max(0, g.steps.filter((s) => s.done).length - less) / g.steps.length : g.done ? 1 : 0);

// ---------- the written review ----------
export const job = { start: '', err: '' };
export async function write(start, { name, able } = {}) {
  if (job.start) return;
  Object.assign(job, { start, err: '' }); tell();
  try {
    if (able?.mcp) await look(start, true);
    const evs = events(start), days = strip(start), end = plus(start, 6), task = (x) => ({ id: x.id, title: x.title, area: x.area, time: x.time || undefined });
    const open = list('tasks').filter((x) => !x.done && x.due);
    const r = await brain.weekly({
      name, start, end, days, missing: able?.mcp && ahead.err ? ahead.err : '',
      data: {
        finished: finished(start).slice(-60).map((x) => ({ title: x.title, area: x.area, day: x.day, goal: x.goal || undefined })),
        slipped: stuck(start).slice(0, 40).map((x) => ({ ...task(x), due: x.due, moved_before: x.moved || 0 })),
        decided: fates(start).slice(-40).map((f) => ({ title: f.title, decision: { move: 'moved to ' + f.to, done: 'was finished after all', drop: 'let go' }[f.how] })),
        goals: list('goals').filter((g) => !g.done).slice(0, 12).map((g) => ({ title: g.title, by: g.by, steps_done: `${arr(g.steps).filter((s) => s.done).length} of ${arr(g.steps).length}`, finished_this_week: moved(g, start).map((s) => s.text), next_step: nextStep(g)?.text })),
        days_ahead: days.map((d) => ({ date: d, tasks: open.filter((x) => x.due === d).map(task), events: evs.filter((e) => e.date === d).map((e) => ({ title: e.title, time: e.time || undefined, until: e.until })) })),
        later: open.filter((x) => x.due > days[6] && x.due <= plus(days[6], 14)).slice(0, 15).map((x) => ({ ...task(x), due: x.due })),
      },
    });
    save(start, { ...r, at: Date.now(), by: 'me' });
  } catch (e) { job.err = brain.why(e); }
  job.start = ''; tell();
}
export const something = (start) => finished(start).length + stuck(start).length + list('goals').filter((g) => !g.done).length + list('tasks').filter((x) => !x.done && x.due).length > 0;
export const listed = (start, i, task) => save(start, { need: arr(get('weeks', start)?.need).map((n, k) => (k === i ? { ...n, task } : n)) });
export const keep = (start, text) => save(start, { keep: text });
export const close = (start, on) => save(start, { closed: on ? Date.now() : null });

// ---------- weeks gone by ----------
export function past() {
  const c = current(), all = new Set(list('weeks').map((d) => d.id).filter(isDay));
  for (const x of list('tasks')) if (x.done && x.doneAt) all.add(startOf(dayAt(x.doneAt)));
  return [...all].filter((s) => s < c).sort().reverse().slice(0, 26);
}
