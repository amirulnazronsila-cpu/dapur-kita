// What Wau does by itself: the clock of the morning briefing, and phone alerts through Google Calendar.
// It only ever changes calendar events that it made; each carries a mark with its task's id.
import { list, get, put, del, state } from './store.js';
import { call, mcp, why, GCAL, MARK } from './brain.js';
import { t } from './i18n.js';
import { day, plus, nowHM, toDate, isTime } from './when.js';

const p2 = (n) => String(n).padStart(2, '0');
export const mins = (hm) => +hm.slice(0, 2) * 60 + +hm.slice(3);
export const hm = (m) => `${p2(Math.floor(m / 60))}:${p2(m % 60)}`;
const zone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kuala_Lumpur'; } catch { return 'Asia/Kuala_Lumpur'; } };

// ---------- the morning briefing ----------
const EARLY = 12, GRACE = 8; // it starts 12 minutes before it should be ready, and gets 8 more before Wau steps in
export const clockOf = () => { const c = get('prefs', 'me')?.sched; return c?.id && isTime(c.at) ? c : null; };
export async function setClock(change) {
  const next = { ...clockOf(), ...change }, m = mins(next.at) - EARLY;
  await call('Claude Code Remote', 'update_trigger', { trigger_id: next.id, enabled: !!next.on, ...(next.on && { cron_expression: `CRON_TZ=${zone()} ${m % 60} ${Math.floor(m / 60)} * * *` }) });
  return next;
}
// The weekly review has its own clock: a day of the week and an hour.
export const weekClock = () => { const c = get('prefs', 'me')?.wsched; return c?.id && isTime(c.at) && c.day >= 0 && c.day < 7 ? c : null; };
export async function setWeekClock(change) {
  const next = { ...weekClock(), ...change }, m = mins(next.at) - EARLY;
  await call('Claude Code Remote', 'update_trigger', { trigger_id: next.id, enabled: !!next.on, ...(next.on && { cron_expression: `CRON_TZ=${zone()} ${m % 60} ${Math.floor(m / 60)} * * ${next.day}` }) });
  return next;
}
// The next time it is due, as a day, with a few minutes of grace on the day itself. Null when it is off.
export const weekDue = () => { const c = weekClock(); if (!c?.on) return null; const n = (c.day - new Date().getDay() + 7) % 7; return plus(day(), n || mins(nowHM()) <= mins(c.at) + GRACE ? n : 7); };
export const stillComing = () => { const c = clockOf(); return !!c?.on && mins(nowHM()) <= mins(c.at) + GRACE; };

// ---------- phone alerts ----------
export const LEADS = [0, 10, 30, 60];
export const remind = () => get('prefs', 'me')?.remind || {};
export const leadOf = (x) => { const n = x.lead ?? remind().lead ?? 10; return n < 0 ? null : n; };
const start = (x) => { const d = toDate(x.due); d.setHours(+x.time.slice(0, 2), +x.time.slice(3)); return +d; };
export const ahead = (x) => !!(!x.done && x.due && x.time && start(x) > Date.now());
const wants = (x) => !!(remind().on && x && !x.done && x.due && x.time && leadOf(x) !== null);
const sig = (x) => [x.due, x.time, leadOf(x), x.title].join('|');
const local = (ms) => { const d = new Date(ms); return `${day(d)}T${nowHM(d)}:00`; };
// When the phone will ring for this task, once Google Calendar has said yes.
export const ringAt = (x) => { const r = get('rems', x.id); if (!r?.ev || !wants(x) || r.sig !== sig(x)) return null; const at = start(x) - (r.min || 0) * 60000; return at > Date.now() ? new Date(at) : null; };
export const mine = () => new Set(list('rems').map((r) => r.ev));

export const job = { busy: false, err: '', tell: () => {} };
let running = null, again = false;
export function keepAlerts() {
  if (running) { again = true; return running; }
  running = (async () => { do { again = false; await pass(); } while (again && !job.err); })().finally(() => { running = null; });
  return running;
}

async function pass() {
  if (state.mode !== 'cloud' || !state.fresh || !(await mcp())) return; // an older copy does not know every task, nor every reminder already made
  const olds = list('rems').filter((r) => !wants(get('tasks', r.id)) || r.at < Date.now()), news = list('tasks').filter((x) => { const r = get('rems', x.id); return wants(x) && ahead(x) && !(r?.ev && r.sig === sig(x)); });
  job.err = '';
  if (!olds.length && !news.length) return;
  job.busy = true; job.tell();
  // One thing going wrong should not stop the rest, unless the calendar itself is out of reach.
  const each = async (xs, f) => { for (const x of xs) try { await f(x); } catch (e) { job.err = why(e, GCAL); if (e?.code !== 'tool_error') throw e; } };
  try { await each(olds, drop); await each(news, set); } catch { /* the reason is in job.err, and the next pass picks up what is left */ }
  job.busy = false; job.tell();
}

const gone = (e) => e?.code === 'tool_error' && /not.?found|deleted|40[14]|410/i.test(e?.message || '');
async function find(id, due) {
  const p = await call(GCAL, 'list_events', { startTime: `${due}T00:00:00`, endTime: `${plus(due, 1)}T00:00:00`, pageSize: 100 }, { cache: { refresh: true } });
  return (p.events || []).find((e) => e.status !== 'cancelled' && String(e.description || '').includes(MARK + id))?.id || null;
}
async function drop(r) {
  // One that has already rung stays in the calendar as it is.
  if (r.at > Date.now()) {
    const ev = r.ev || await find(r.id, r.due);
    if (ev) try { await call(GCAL, 'delete_event', { eventId: ev, notificationLevel: 'NONE' }); } catch (e) { if (!gone(e)) throw e; }
  }
  await del('rems', r.id);
}
async function set({ id }) {
  const x = get('tasks', id); if (!wants({ ...x }) || !ahead(x)) return;
  // When the usual moment has already passed, it rings at the time itself.
  const r = get('rems', id), at = start(x), s = sig(x), min = at - leadOf(x) * 60000 > Date.now() ? leadOf(x) : 0;
  const what = { summary: x.title, startTime: local(at), endTime: local(at + 15 * 60000), timeZone: zone(), overrideReminders: [{ method: 'popup', minutes: min }], notificationLevel: 'NONE' };
  // An earlier try that ended without an answer may still have worked: look before making a second one.
  let ev = r ? r.ev || await find(id, r.due) : null;
  if (ev) try { await call(GCAL, 'update_event', { eventId: ev, ...what }); } catch (e) { if (!gone(e)) throw e; ev = null; }
  if (!ev) {
    await put('rems', id, { ev: null, sig: '', at, due: x.due });
    const p = await call(GCAL, 'create_event', { ...what, description: `${t('rem_desc')}\n${MARK}${id}`, availability: 'AVAILABILITY_FREE', visibility: 'private' });
    ev = p.id || p.event?.id || await find(id, x.due);
    if (!ev) throw { code: 'server_unavailable' };
  }
  await put('rems', id, { ev, sig: s, at, due: x.due, min });
}
