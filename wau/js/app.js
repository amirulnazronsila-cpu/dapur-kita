import { t, lang, setLang, both } from './i18n.js';
import { state, hooks, own, open, put, del, list, get, patch, newId } from './store.js';
import { day, plus, gap, hours, nowHM, clock, short, longDay, near, part, parse, toDate, weekday } from './when.js';
import * as brain from './brain.js';
import * as auto from './auto.js';
import { drawSky, letGo, wau } from './sky.js';
import { iconPng } from './icon.js';
import { placeCard, placeRow } from './place.js';
import { $, h, ic, link, seg, field, mem, dictate, toast, sheet, shut, whenShut } from './ui.js';
import * as post from './mail.js';
import { mountMail, headline, leave } from './inbox.js';
import * as drive from './drive.js';
import * as ask from './files.js';
import * as week from './week.js';
import * as review from './review.js';
import * as chats from './chats.js';
import * as table from './talk.js';
import * as joint from './link.js';

const prefs = () => get('prefs', 'me') || {};
const setPref = (o) => put('prefs', 'me', { ...prefs(), ...o });

// ---------- tasks ----------
const order = (a, b) => (a.due || '9').localeCompare(b.due || '9') || (a.time || '99').localeCompare(b.time || '99') || a.created - b.created;
const isLate = (x) => !x.done && x.due && (x.due < day() || (x.due === day() && x.time && x.time < nowHM()));
const newTask = (o) => { const id = newId(); put('tasks', id, { title: '', area: 'me', due: null, time: null, note: '', goal: null, link: null, done: false, doneAt: null, created: Date.now(), ...o }); return id; };

async function toggle(x) {
  const done = !x.done;
  if (done && view === 'today') await letGo($('sky'), x.id);
  week.finish(x.id, done);
  if (done) toast(t('doneT', { what: x.title.length > 34 ? x.title.slice(0, 33) + '…' : x.title }), t('undo'), () => week.finish(x.id, false));
}
function taskRow(x, { date = true } = {}) {
  const late = isLate(x), goal = x.goal && get('goals', x.goal);
  return h('li', { class: `${x.area} ${x.done ? 'done' : ''}` },
    h('button.tick', { type: 'button', role: 'checkbox', 'aria-checked': String(!!x.done), 'aria-label': `${t(x.done ? 'unfinish' : 'finish')}: ${x.title}`, onclick: () => toggle(x) }, h('i')),
    h('button.row', { type: 'button', onclick: () => editTask(x.id) }, h('b', null, x.title), h('span.meta', null,
      (x.time || (date && x.due)) && h('span', { class: late ? 'hot' : '' }, [date && x.due && near(x.due), x.time && clock(x.time)].filter(Boolean).join(', ')), bell(x),
      h('span.tag', null, t(x.area === 'work' ? 'work' : 'me')), goal && h('span', null, goal.title), x.link?.who && h('span', null, x.link.who))));
}
const bell = (x) => { const at = auto.ringAt(x); return at && h('span.bell', { role: 'img', 'aria-label': t('rem_at', { time: (day(at) === x.due ? '' : near(day(at)) + ', ') + clock(nowHM(at)) }) }, ic('bell')); };
function editTask(id, preset = {}) {
  const x = id ? { ...get('tasks', id) } : { title: '', area: 'me', due: null, time: null, note: '', goal: null, link: null, ...preset };
  const err = h('p.warn', { hidden: true });
  const ti = h('input.field', { id: 'tk-title', value: x.title, maxlength: 200, enterkeyhint: 'done' }), da = h('input.field', { id: 'tk-date', type: 'date', value: x.due || '' }), tm = h('input.field', { id: 'tk-time', type: 'time', value: x.time || '' });
  const no = h('textarea.field', { id: 'tk-note', value: x.note || '', style: 'min-height:96px' });
  const goals = list('goals').filter((g) => !g.done || g.id === x.goal);
  const go = h('select.field', { id: 'tk-goal' }, h('option', { value: '' }, t('noGoal')), goals.map((g) => h('option', { value: g.id }, g.title)));
  go.value = x.goal || '';
  const usual = auto.remind().lead ?? 10, ld = auto.remind().on && h('select.field', { id: 'tk-lead' }, h('option', { value: '' }, t('rem_def', { lead: t('rem_' + usual) })), [...auto.LEADS, 1440].map((n) => h('option', { value: n }, t('rem_' + n))), h('option', { value: -1 }, t('rem_none')));
  if (ld) ld.value = x.lead ?? '';
  const ldF = ld && field(t('rem_t'), ld), fit = () => { if (ldF) ldF.hidden = !tm.value; }; tm.addEventListener('input', fit); fit();
  const save = () => {
    const title = ti.value.trim();
    if (!title) { err.textContent = t('needTitle'); err.hidden = false; ti.focus(); return; }
    const o = { title, area: x.area, due: da.value || (tm.value ? day() : null), time: tm.value ? tm.value.slice(0, 5) : null, note: no.value.trim(), goal: go.value || null, ...(ld && { lead: ld.value === '' ? null : +ld.value }) };
    id ? patch('tasks', id, o) : newTask({ ...x, ...o });
    shut(); toast(t('saved'));
  };
  sheet(t(id ? 'editTask' : 'newTask'), field(t('title'), ti), err, seg([['work', t('work')], ['me', t('me')]], x.area, (v) => { x.area = v; }, t('area')),
    h('div.two', null, field(t('date'), da), field(t('time'), tm)), ldF, field(t('note'), no), goals.length > 0 && field(t('goal'), go),
    x.link?.url && h('a.pill', { href: x.link.url, target: '_blank', rel: 'noopener', style: 'justify-self:start' }, ic('out'), x.link.kind === 'mail' ? t('openGmail') : t('cOpen', { app: x.link.app || '' })), x.link?.kind === 'wau' && h('a.pill', { href: '#chats', onclick: shut, style: 'justify-self:start' }, ic('chat'), t('t_all')),
    h('div.foot', null, id && link(null, t('del'), () => { const was = get('tasks', id); shut(); del('tasks', id); toast(t('deleted'), t('undo'), () => put('tasks', id, was)); }), h('button.go', { type: 'button', onclick: save }, t('save'))));
  ti.addEventListener('keydown', (e) => e.key === 'Enter' && save());
}

// ---------- today ----------
const job = { busy: false, step: '', err: '' };
let events = null, able = null;
const dayDoc = () => brain.tidyDay(get('days', day()));
const todays = () => { const own = auto.mine(); return (events || dayDoc()?.events || []).filter((e) => e.date === day() && !own.has(e.id)); };

async function makeBrief() {
  if (job.busy) return;
  Object.assign(job, { busy: true, step: t('st_mail'), err: '' }); paint();
  const missing = [], id = day();
  let mails = [];
  try { mails = await brain.inbox(); } catch (e) { missing.push(brain.why(e, brain.GMAIL)); }
  job.step = t('st_cal'); paint();
  try { events = await brain.agenda(); } catch (e) { missing.push(brain.why(e, brain.GCAL)); }
  job.step = t('st_think'); paint();
  try {
    const tasks = list('tasks').filter((x) => !x.done && (!x.due || x.due <= plus(id, 3))).sort(order).slice(0, 40).map((x) => ({ title: x.title, area: x.area, due: x.due, time: x.time, late: !!isLate(x) }));
    const goals = list('goals').filter((g) => !g.done).slice(0, 12).map((g) => ({ title: g.title, by: g.by }));
    const b = await brain.brief({ mails, events: events || [], tasks, goals, name: prefs().name, missing: missing.map(both) });
    const old = new Map((get('days', id)?.mail || []).map((m) => [m.id, m.state]));
    put('days', id, { date: id, at: nowHM(), ...b, mail: b.mail.map((m) => ({ ...m, state: old.get(m.id) || null })), missing, events: events || [] });
    if (!prefs().on) setPref({ on: true, lang: lang() });
  } catch (e) { job.err = [brain.why(e), ...missing].join(' '); }
  job.busy = false; paint();
}
const setMail = (id, st) => { post.mark(id, st); setDay([id], st); };
// The briefing shows some of the same emails; what happens to one there or here shows in both.
const setDay = (ids, st) => { const d = dayDoc(); if (d?.mail.some((m) => ids.includes(m.id))) put('days', day(), { ...d, mail: d.mail.map((m) => (ids.includes(m.id) ? { ...m, state: st } : m)) }); };
const taskOf = (m) => ({ title: both(m.next) || m.subject, area: 'work', due: m.due || day(), note: both(m.gist), link: { kind: 'mail', url: m.url, who: m.from } });
const mailTask = (m) => {
  const id = newTask(taskOf(m));
  setMail(m.id, 'tasked'); shut(); toast(t('tasked'), ...(view === 'mail' ? [t('m_archive'), () => post.move([m], 'archive')] : [t('edit'), () => editTask(id)]));
};
const mailTasks = (ms) => {
  const ids = ms.map((m) => [m.id, newTask(taskOf(m))]); ids.forEach(([id]) => setMail(id, 'tasked'));
  toast(t('m_tasks', { n: ids.length }), t('undo'), () => ids.forEach(([id, task]) => { del('tasks', task); setMail(id, null); }));
};

function mailRow(m) {
  const when = m.date ? new Date(m.date) : null, label = when && (day(when) === day() ? clock(nowHM(when)) : near(day(when)));
  const state = { replied: 'replied', tasked: 'tasked', drafted: 'drafted' }[m.state];
  return h('li', { class: m.state ? 'fade' : '' }, h('h3', null, h('span', null, m.from), label && h('time', null, label)), h('p', null, both(m.gist) || m.subject),
    state ? h('span.state', null, ic('check'), t(state)) : h('div.acts', null,
      m.do === 'reply' && (own ? m.url && h('a.pill.on', { href: m.url, target: '_blank', rel: 'noopener' }, ic('reply'), t('s_reply')) : h('button.pill.on', { type: 'button', onclick: () => replyMail(m) }, ic('reply'), t('reply'))),
      m.do !== 'read' && h('button.pill', { type: 'button', onclick: () => mailTask(m) }, t('makeTask')),
      m.do === 'read' && m.url && h('a.pill', { href: m.url, target: '_blank', rel: 'noopener' }, t('openGmail')),
      m.do === 'act' && m.url && h('a.pill.bare', { href: m.url, target: '_blank', rel: 'noopener', 'aria-label': t('openGmail') }, t('openIt')),
      h('button.pill.bare', { type: 'button', onclick: () => { setMail(m.id, 'done'); brain.markRead(m.id); } }, t('gotIt'))));
}

function mountToday(root) {
  const a = h('div'), b = h('div');
  root.append(h('div.split', null, a, b));
  let speaking = false;
  const aloud = (text) => { const tts = able?.tts; return tts && h('button.link', { type: 'button', onclick: () => { if (speaking) { tts.stop(); return; } speaking = true; paint(); tts.speak(text, { language: brain.speakLang() }).catch(() => {}).finally(() => { speaking = false; paint(); }); } }, ic(speaking ? 'stop' : 'sound'), t(speaking ? 'hush' : 'listen')); };
  return () => {
    const d = dayDoc(), mail = (d?.mail || []).filter((m) => m.state !== 'done'), left = mail.filter((m) => !m.state).length;
    const err = job.err && h('p.warn', { role: 'alert' }, job.err);
    let top;
    if (job.busy) top = h('div.busy', { role: 'status' }, wau('late', 40), job.step);
    else if (d?.say) {
      top = [h('p.say', null, both(d.say)), h('div.tools', null, aloud(both(d.say)), able?.claude && link('again', t('briefAgain'), makeBrief), d.at && h('span.soft.small', null, t(d.by === 'auto' ? 'briefAuto' : 'briefAt', { time: clock(d.at) }))), d.missing.length > 0 && h('p.warn', null, d.missing.map(both).join(' ')),
        !prefs().on && able?.mcp && h('div.offer', null, h('p', null, t('allowT')), h('button.pill.on', { type: 'button', onclick: allow }, t('allow')))];
    } else if (own) top = own.parts.today({ late: isLate, order, capture, tools: aloud });
    else if (state.cut || (able && !able.claude)) top = joint.apart();
    else if (prefs().on && auto.stillComing()) top = [h('p.say', null, t('briefSoon', { time: clock(auto.clockOf().at) })), able?.claude && h('div.tools', null, link('again', t('briefNow'), makeBrief))];
    else if (prefs().on) top = [h('p.say', null, t('briefNone')), h('div.tools', null, h('button.go', { type: 'button', onclick: makeBrief }, t('briefGo')))];
    else top = h('div.setup', null, h('h2', null, t('setupTitle')), h('p', null, t('setupBody')), h('button.go.red', { type: 'button', onclick: makeBrief, disabled: !state.ready || !able }, t('setupGo')));
    a.replaceChildren(h('section', { 'aria-label': t('briefing') }, top, err),
      h('section', { hidden: !d?.say && !able?.claude }, d?.say && h('div.head', null, h('h2', null, t('waiting')), left > 0 && h('span.count', null, left)),
        d?.say && (mail.length ? h('ul.mail', null, mail.map(mailRow)) : h('p.soft', null, t('waitingNone'))),
        d?.rest > 0 && h('p.soft.small', { style: 'margin-top:10px' }, d.rest === 1 ? t('skipped1') : t('skipped', { n: d.rest })),
        d?.say && able?.mcp && h('a.pill.toall', { href: '#mail' }, ic('mail'), t('m_all')),
        !own && [chatPart(), link('chat', t('answerChat'), () => replyChat())]));
    const now = day(), tasks = list('tasks').filter((x) => (x.done ? x.doneAt && day(new Date(x.doneAt)) === now : x.due && x.due <= now)).sort((x, y) => x.done - y.done || order(x, y));
    const evs = todays();
    const rows = [...evs.map((e) => ({ k: e.time || '', el: h('li.cal', null, h('span.dot', null, wau('cal', 24)), h(e.url ? 'a.row' : 'div.row', e.url && { href: e.url, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, h('b', null, e.title), h('span.meta', null, h('span', null, e.time ? clock(e.time) : t('allDay')), h('span.tag', null, t('fromCal')), e.place && h('span', null, e.place)))) })),
      ...tasks.map((x) => ({ k: x.done ? '~' : x.due < now ? ' ' : x.time || '}', el: taskRow(x, { date: x.due < now && !x.done }) }))].sort((x, y) => x.k.localeCompare(y.k, 'en') || 0);
    rows.sort((x, y) => (x.k < y.k ? -1 : x.k > y.k ? 1 : 0));
    b.replaceChildren(h('section', null, h('div.head', null, h('h2', null, t('todayList')), h('button.round', { type: 'button', 'aria-label': t('newTask'), onclick: () => editTask(null, { due: now }) }, ic('plus'))), !state.cut && status(), rows.length ? h('ul.rows', null, rows.map((r) => r.el)) : state.ready && h('p.soft', null, t('todayNone')),
      able?.mcp && prefs().on && auto.remind().on === undefined && tasks.some(auto.ahead) && h('div.offer', null, h('p', null, t('rem_ask')), h('div.acts', null, h('button.pill.on', { type: 'button', onclick: async () => { if (await alerts({ on: true, lead: 10 })) toast(t('rem_ok')); } }, ic('bell'), t('rem_yes')), h('button.pill.bare', { type: 'button', onclick: () => setPref({ remind: { on: false } }) }, t('rem_nah')))), weekCard(), placeCard(() => paint())));
  };
}
// People waiting in WhatsApp, Telegram or Instagram, where this device can read them. A quiet way in where it could be set up.
function chatPart() {
  if (!chats.ready()) return able?.mcp && (chats.pc.here || chats.mode() === 'phone' || ['available', 'installed'].includes(chats.pc.install)) && h('a.pill.toall', { href: '#chats' }, ic('chat'), t(chats.mode() === 'phone' ? 't_all' : 't_setup'));
  const w = chats.waiting(); if (!w.length) return h('a.pill.toall', { href: '#chats' }, ic('chat'), t('t_all'));
  return h('div.chats', null, h('div.head', null, h('h2', null, t('chats')), h('span.count', null, w.length)), h('ul.mail', null, w.slice(0, 3).map((c) => h('li', null, h('h3', null, h('span', null, c.name), h('small', null, c.app)), h('p', { dir: 'auto' }, table.says(c)), h('div.acts', null, h('button.pill.on', { type: 'button', 'aria-label': `${t('reply')}: ${c.name}`, onclick: () => table.openChat(c.id) }, ic('reply'), t('reply')))))),
    h('a.pill.toall', { href: '#chats' }, ic('chat'), t('t_all')));
}
// The way to the week: a proper invitation when it is time to look back, a quiet link until then.
function weekCard() {
  const s = week.ripe(), n = state.ready && review.line(s || week.pick());
  if (!n) return null;
  return s ? h('div.offer', null, h('p', null, t('w_ripe', { line: n.charAt(0).toLowerCase() + n.slice(1) })), h('a.pill.on', { href: '#week' }, ic('week'), t('w_go'))) : h('a.pill.toall', { href: '#week' }, ic('week'), t('w_sofar', { line: n.charAt(0).toLowerCase() + n.slice(1) }));
}
async function allow() {
  const r = await brain.check(), no = [r.mail, r.cal].filter((v) => v !== 'ok');
  if (no.length) toast(no.join(' ')); else setPref({ on: true, lang: lang() });
}
// Alerts follow the tasks: any change here is passed on, and what fails is said once.
let alertT, saidErr = '';
auto.job.tell = () => { paint(); auto.job.show?.(); };
async function runAlerts(quiet) {
  clearTimeout(alertT); alertT = 0; await auto.keepAlerts();
  if (auto.job.err && !quiet && auto.job.err !== saidErr) toast(t('rem_err', { why: auto.job.err }));
  saidErr = auto.job.err; return !auto.job.err;
}
async function alerts(o) { setPref({ remind: { ...auto.remind(), ...o } }); return runAlerts(); }
hooks.tasks = () => { clearTimeout(alertT); alertT = setTimeout(runAlerts, 400); };
const status = () => (own ? own.parts.strip() || (!state.ready ? h('p.soft', null, t(state.slow ? 'slow' : 'loading')) : null) : state.lost ? joint.strip('lost') : state.slow ? joint.strip('slow') : !state.ready ? h('p.soft', null, t('loading')) : state.cut ? joint.strip() : null);

// ---------- replying ----------
const INTENTS = ['i_yes', 'i_no', 'i_time', 'i_ask', 'i_thanks'];
function writer({ key, app, info, auto, onBusy = () => {} }) {
  const box = h('textarea.field', { id: 'rp-text', 'aria-label': t('rText'), value: mem.get('r.' + key), style: 'min-height:170px', oninput: () => { halt(); mem.set('r.' + key, box.value); } }); // typing takes over from a draft still being written
  const want = h('input.field', { id: 'rp-want', placeholder: t('rWantEx'), enterkeyhint: 'go' });
  const err = h('p.warn', { hidden: true }), st = h('p.soft', { role: 'status', hidden: true }), again = h('button.pill', { type: 'button' });
  let ctl = null, pick = '';
  const chips = h('div.chips');
  const drawChips = () => chips.replaceChildren(...INTENTS.map((k) => h('button', { type: 'button', 'aria-pressed': String(pick === k), onclick: () => { pick = pick === k ? '' : k; drawChips(); if (pick) run(); } }, t(k))));
  const label = () => { again.replaceChildren(ic(ctl ? 'stop' : 'again'), ctl ? t('stop') : t(box.value ? 'rAgain' : 'rWrite')); onBusy(!!ctl); };
  const halt = () => { if (ctl) { ctl.abort(); ctl = null; st.hidden = true; label(); } };
  async function run() {
    ctl?.abort(); const my = ctl = new AbortController(), was = box.value;
    err.hidden = true; st.hidden = false; st.textContent = t('rWriting'); label();
    try {
      const i = info();
      const text = await brain.draft({ app, ...i, want: [pick && t(pick), want.value.trim()].filter(Boolean).join('. '), tone: prefs().tone, name: prefs().name, now: was }, { signal: my.signal, onText: ({ text }) => { if (my === ctl) box.value = text; } });
      if (my === ctl) { box.value = text; mem.set('r.' + key, text); }
    } catch (e) { if (my === ctl && e?.code !== 'cancelled') { err.textContent = brain.why(e); err.hidden = false; box.value = e?.text || was; } }
    if (my === ctl) { ctl = null; st.hidden = true; label(); }
  }
  again.onclick = () => (ctl ? halt() : run());
  want.addEventListener('keydown', (e) => e.key === 'Enter' && run());
  whenShut(() => ctl?.abort());
  drawChips(); queueMicrotask(() => { label(); if (auto && !box.value) run(); });
  // An email opens with its draft ready, so the text comes first; a chat starts with what you want to say.
  const how = [field(t('rWant'), want), chips], text = field(t('rText'), box), redo = h('div', null, again);
  return { box, run, nodes: auto ? [text, st, err, ...how, redo] : [...how, redo, st, err, text], stop: halt, busy: () => !!ctl };
}

// Several replies in a row. Each draft is written on its own, from its own email only, so nothing from one can slip into another.
const drafts = new Map();
const prepare = (m) => {
  if (!drafts.has(m.id)) drafts.set(m.id, (async () => {
    const x = await brain.openMail(m.id);
    if (!x.robot && !mem.get('r.' + m.id)) mem.set('r.' + m.id, await brain.draft({ app: 'email', who: x.name, subject: x.subject, text: x.text, earlier: x.earlier, want: '', tone: prefs().tone, name: prefs().name }, {}));
    return x;
  })().catch(() => { drafts.delete(m.id); return null; }));
  return drafts.get(m.id);
};
async function replyAll(list) {
  const run = { list, i: 0, sent: 0, kept: 0, on: true };
  run.next = () => { run.i += 1; if (run.i < list.length) return replyMail(list[run.i], run); run.on = false; shut(); toast(run.sent + run.kept ? t('m_ran', { a: run.sent, b: run.kept }) : t('m_ran0')); };
  replyMail(list[0], run);
  let i = 1; await Promise.all([0, 1].map(async () => { while (run.on && i < list.length) await prepare(list[i++]); })); // two at a time, while you check the first
}
async function replyMail(m, run) {
  const where = run && h('p.soft.small.nth', null, t('m_of', { a: run.i + 1, b: run.list.length }));
  const body = sheet(t('rTitle', { who: m.from }), where, h('p.soft', { role: 'status' }, t(drafts.has(m.id) ? 'rWriting' : 'rLoad')));
  const still = () => $('sheet').contains(body), quit = () => { if (run) run.on = false; };
  whenShut(quit); if (run) run.on = true; // opening this sheet closed the one before it
  const skip = run && h('button.go.quiet', { type: 'button', onclick: () => run.next() }, t('m_skip'));
  let x = drafts.has(m.id) && await drafts.get(m.id); drafts.delete(m.id);
  try { x ||= await brain.openMail(m.id); } catch (e) { if (still()) body.replaceChildren(h('p.warn', { role: 'alert' }, brain.why(e, brain.GMAIL)), h('div.foot', null, skip, h('button.go', { type: 'button', onclick: () => replyMail(m, run) }, t('rAgain')))); return; }
  if (!still()) return;
  const head = [where, h('div', null, h('b', null, x.subject), h('p.soft.small', { style: 'overflow-wrap:anywhere' }, t('rTo', { who: `${x.name} (${x.email})` }))), h('div.letter', { tabindex: 0 }, x.text || m.subject)].filter(Boolean);
  if (x.robot) { body.replaceChildren(...head, h('p', null, t('rNo')), h('div.foot', null, skip, h('button.go', { type: 'button', onclick: () => { mailTask(m); if (run) run.next(); } }, t('makeTask')))); return; }
  const w = writer({ key: m.id, app: 'email', auto: true, onBusy: (b) => { send.disabled = keep.disabled = b; }, info: () => ({ who: x.name, subject: x.subject, text: x.text, earlier: x.earlier }) });
  whenShut(() => { w.stop(); quit(); });
  const note = h('p.warn', { role: 'alert', hidden: true });
  const send = h('button.go.red', { type: 'button' }, t('rSend', { who: x.name })), keep = h('button.go.quiet', { type: 'button' }, t('rDraft'));
  const act = async (btn, fn, st, ok) => {
    const text = w.box.value.trim(); if (!text) { w.box.focus(); return; }
    w.stop(); note.hidden = true; send.disabled = keep.disabled = true; if (skip) skip.disabled = true; const was = btn.textContent; btn.textContent = t('rSending');
    try {
      await fn(text); mem.set('r.' + m.id, ''); setMail(m.id, st); if (st === 'replied') brain.markRead(m.id);
      if (run) run[st === 'replied' ? 'sent' : 'kept'] += 1;
      if (still()) { if (run) run.next(); else shut(); }
      if (!run || run.on) toast(ok, ...(view === 'mail' && !run && st === 'replied' ? [t('m_archive'), () => post.move([m], 'archive')] : []));
    } catch (e) {
      // These answers do not prove that nothing was sent, so say so instead of inviting a second send.
      const unsure = btn === send && ['server_unavailable', 'upstream_error', 'response_too_large', 'cancelled', undefined].includes(e?.code);
      note.textContent = unsure ? t('rMaybe') : brain.why(e, brain.GMAIL); note.hidden = false; btn.textContent = was; send.disabled = keep.disabled = false; if (skip) skip.disabled = false;
    }
  };
  send.onclick = () => act(send, (s) => brain.sendReply(x.messageId, s), 'replied', t('rSent', { who: x.name }));
  keep.onclick = () => act(keep, (s) => brain.saveDraft(x, s), 'drafted', t('rDraftOk'));
  body.replaceChildren(...head, ...w.nodes, note, h('div.foot', null, skip, keep, send)); body.scrollTop = 0;
}

// ---------- a new email ----------
function newMail() {
  const keepIt = (id) => (e) => mem.set(id, e.target.value);
  const to = h('input.field', { id: 'nm-to', type: 'email', multiple: true, autocomplete: 'email', autocapitalize: 'off', value: mem.get('nm-to'), oninput: keepIt('nm-to') }), want = h('textarea.field', { id: 'nm-want', placeholder: t('n_wantEx'), value: mem.get('nm-want'), style: 'min-height:84px', oninput: keepIt('nm-want') });
  const subj = h('input.field', { id: 'nm-subj', value: mem.get('nm-subj'), maxlength: 200, oninput: keepIt('nm-subj') }), text = h('textarea.field', { id: 'nm-text', value: mem.get('nm-text'), style: 'min-height:190px', oninput: (e) => { stop(); keepIt('nm-text')(e); } });
  const err = h('p.warn', { role: 'alert', hidden: true }), go = h('button.pill', { type: 'button', style: 'justify-self:start' }), send = h('button.go.red', { type: 'button' }, t('n_send')), keep = h('button.go.quiet', { type: 'button' }, t('rDraft'));
  let ctl = null; const say = (x) => { err.textContent = x || ''; err.hidden = !x; };
  const label = () => { go.replaceChildren(ic(ctl ? 'stop' : text.value ? 'again' : 'reply'), t(ctl ? 'stop' : text.value ? 'rAgain' : 'n_go')); send.disabled = keep.disabled = !!ctl; };
  const stop = () => { if (ctl) { ctl.abort(); ctl = null; label(); } };
  const fill = (x) => { if (x.subject) subj.value = x.subject; text.value = x.text; };
  go.onclick = async () => {
    if (ctl) return stop(); if (!want.value.trim()) return want.focus();
    const my = ctl = new AbortController(), was = { subject: subj.value, text: text.value }; say(); label();
    try { const x = await brain.compose({ want: want.value.trim(), to: to.value.trim(), tone: prefs().tone, name: prefs().name, now: was.text }, { signal: my.signal, onText: (x) => my === ctl && fill(x) }); if (my === ctl) { fill(x); mem.set('nm-subj', subj.value); mem.set('nm-text', text.value); } } catch (e) { if (my === ctl) { fill(was); say(brain.why(e)); } }
    if (my === ctl) { ctl = null; label(); }
  };
  const act = async (btn, fn, ok) => {
    const who = to.value.split(/[,;\s]+/).filter(Boolean), body = text.value.trim(); if (!body) return text.focus();
    if (!who.length || who.some((a) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a))) { say(t('n_badTo')); return to.focus(); }
    say(); const was = btn.textContent; send.disabled = keep.disabled = true; btn.textContent = t('rSending');
    try { await fn(who, subj.value.trim(), body); ['nm-to', 'nm-want', 'nm-subj', 'nm-text'].forEach((k) => mem.set(k, '')); shut(); toast(ok(who)); } catch (e) {
      say(btn === send && ['server_unavailable', 'upstream_error', 'response_too_large', 'cancelled', undefined].includes(e?.code) ? t('rMaybe') : brain.why(e, brain.GMAIL)); btn.textContent = was; send.disabled = keep.disabled = false;
    }
  };
  send.onclick = () => act(send, brain.sendNew, (who) => t('n_sent', { who: who.join(', ') })); keep.onclick = () => act(keep, brain.draftNew, () => t('rDraftOk'));
  sheet(t('m_write'), field(t('n_to'), to), field(t('n_want'), want), go, field(t('n_subj'), subj), field(t('n_text'), text), err, h('div.foot', null, keep, send)); whenShut(stop); label();
}

const APPS = ['WhatsApp', 'Telegram', 'Instagram', 'TikTok'];
function chatLink(app, who, text) {
  const q = encodeURIComponent(text), user = who.replace(/^@|^https?:\/\/[^/]+\//g, '').trim(), num = who.replace(/\D/g, '').replace(/^0/, '60');
  if (app === 'WhatsApp') return { url: `https://wa.me/${num}?text=${q}`, typed: true };
  if (app === 'Telegram') return user ? { url: `https://t.me/${encodeURIComponent(user)}?text=${q}`, typed: true } : null;
  if (app === 'Instagram') return { url: user ? `https://ig.me/m/${encodeURIComponent(user)}` : 'https://www.instagram.com/direct/inbox/' };
  return { url: 'https://www.tiktok.com/messages' };
}
function replyChat() {
  let app = mem.get('chat.app') || 'WhatsApp';
  const who = h('input.field', { id: 'ch-who', autocomplete: 'off', list: 'ch-people' }), num = h('input.field', { id: 'ch-num', autocomplete: 'off', autocapitalize: 'off' }), msg = h('textarea.field', { id: 'ch-msg', style: 'min-height:104px' });
  const numL = h('span'), openA = h('div', { style: 'flex:1 1 auto;display:grid' }), err = h('p.warn', { hidden: true });
  const w = writer({ key: 'chat', app: 'chat', auto: false, onBusy: () => draw(), info: () => ({ app, who: who.value.trim(), text: msg.value.trim() }) });
  const people = h('datalist', { id: 'ch-people' });
  const draw = () => {
    numL.textContent = t(app === 'WhatsApp' ? 'cPhone' : 'cUser'); num.type = app === 'WhatsApp' ? 'tel' : 'text'; num.placeholder = app === 'WhatsApp' ? '012-345 6789' : '@nama';
    num.closest('label')?.toggleAttribute('hidden', app === 'TikTok');
    people.replaceChildren(...list('people').filter((p) => p.app === app).map((p) => h('option', { value: p.name })));
    const l = chatLink(app, num.value, w.box.value);
    openA.replaceChildren(l && w.box.value.trim() && !w.busy() ? h('a.go.red', { href: l.url, target: '_blank', rel: 'noopener', onclick: () => { navigator.clipboard?.writeText(w.box.value).then(() => { if (!l.typed) toast(t('cPaste')); }).catch(() => {}); if (who.value.trim() && num.value.trim()) { const id = (app + '-' + who.value.trim()).toLowerCase().replace(/[^\p{L}\d]+/gu, '-').replace(/[^\x20-\x7e]/g, '').slice(0, 80); put('people', id, { name: who.value.trim(), app, handle: num.value.trim() }); } } }, t(l.typed ? 'cOpen' : 'cOpenCopy', { app }))
      : h('button.go.quiet', { type: 'button', disabled: !w.box.value.trim() || w.busy(), onclick: () => navigator.clipboard?.writeText(w.box.value).then(() => toast(t('copied'))).catch(() => w.box.select()) }, t('copy')));
  };
  who.addEventListener('input', () => { const p = list('people').find((p) => p.app === app && p.name === who.value); if (p) num.value = p.handle; draw(); });
  for (const e of [num, w.box]) e.addEventListener('input', draw);
  const later = link(null, t('cLater'), () => {
    const l = chatLink(app, num.value, w.box.value.trim());
    newTask({ title: t('cLaterTask', { who: who.value.trim() || '…', app }), due: day(), note: [msg.value.trim(), w.box.value.trim()].filter(Boolean).join('\n\n'), link: l && { kind: 'chat', app, url: l.url } });
    mem.set('r.chat', ''); shut(); toast(t('cLaterOk'));
  });
  sheet(t('cTitle'), h('p.soft', null, t('cHint')), seg(APPS.map((a) => [a, a]), app, (v) => { app = v; mem.set('chat.app', v); draw(); }, t('cApp')),
    h('div.two', null, field(t('cWho'), who), h('label.f', null, numL, num)), people, field(t('cMsg'), msg), ...w.nodes, err, h('div.foot', null, later, openA));
  whenShut(() => w.stop());
  draw();
}

// ---------- capture ----------
// Without Claude: one thing per line (or between commas, when it was all said in one breath), and the first word may say what it is.
const byLine = (text) => text.split(/\n/.test(text) ? /\n+|;\s+/ : /[,;]\s+/).map((s) => s.trim()).filter(Boolean).map((s) => {
  const [, k, rest] = /^(nota|note|catatan|matlamat|goal|sasaran)\b\s*[:,-]?\s+(.+)$/i.exec(s) || [], o = { type: 'task', area: 'me', note: '', steps: [] };
  if (!k) return { ...o, ...parse(s) };
  return /^[nc]/i.test(k) ? { ...o, type: 'note', title: rest.charAt(0).toUpperCase() + rest.slice(1), due: null, time: null } : { ...o, ...parse(rest), type: 'goal' };
});
async function capture() {
  const box = h('textarea.field', { id: 'cap-text', placeholder: t('capEx'), 'aria-label': t('capTitle'), value: mem.get('cap'), style: 'min-height:170px', oninput: () => mem.set('cap', box.value) });
  const err = h('p.warn', { role: 'alert', hidden: true }), guess = h('p.soft.mid', { 'aria-live': 'polite' });
  const go = h('button.go.red', { type: 'button' }, t('capGo'));
  const plain = link(null, t('capPlain'), () => { const s = box.value.trim(); if (!s) return box.focus(); newNote({ text: s }); mem.set('cap', ''); shut(); toast(t('saved')); });
  const dict = able?.dictation;
  const mic = dict && h('button.mic', { type: 'button', 'aria-label': t('mic') }, ic('mic'));
  const ear = dict && dictate(dict, mic, { add: (x) => { box.value = (box.value + x).replace(/^\s+/, ''); mem.set('cap', box.value); }, say: (x) => { guess.textContent = x || t('mic'); }, gone: () => { guess.textContent = t('micPhone'); } });
  if (dict) guess.textContent = t('mic');
  const first = () => [h('p.soft', null, t('capHint')), mic, dict && guess, box, !dict && matchMedia('(pointer:coarse)').matches && h('p.soft.small', null, t('micPhone')), err, h('div.foot', null, plain, go)];
  const body = sheet(t('capTitle'), ...first());
  whenShut(() => ear?.off());
  if (!dict) box.focus();
  go.onclick = async () => {
    await ear?.stop();
    const text = box.value.trim(); if (!text) return box.focus();
    err.hidden = true; go.disabled = true; go.textContent = t('capWait');
    let items;
    try {
      if (able?.claude) items = await brain.sort(text);
      else items = byLine(text);
    } catch (e) { err.textContent = brain.why(e); err.hidden = false; }
    go.disabled = false; go.textContent = t('capGo');
    if (!items || !body.isConnected) return;
    if (!items.length) { err.textContent = t('capNone'); err.hidden = false; return; }
    review(items);
  };
  function review(items) {
    const ul = h('ul.found'), save = h('button.go.red', { type: 'button' });
    const draw = () => {
      save.textContent = t('capSave', { n: items.length }); save.disabled = !items.length;
      ul.replaceChildren(...items.map((x, i) => {
        const ty = h('select', { 'aria-label': t('edit'), id: `c-type-${i}`, onchange: () => { x.type = ty.value; draw(); } }, ['task', 'note', 'goal'].map((k) => h('option', { value: k }, t('k_' + k)))); ty.value = x.type;
        return h('li', { class: x.area }, h('div.line', null, ty, seg([['work', t('work')], ['me', t('me')]], x.area, (v) => { x.area = v; }, t('area')), h('button.round', { type: 'button', 'aria-label': `${t('drop')}: ${x.title}`, style: 'margin-left:auto', onclick: () => { items.splice(i, 1); draw(); } }, ic('x'))),
          h('input.field', { id: `c-title-${i}`, 'aria-label': t('title'), value: x.title, oninput: (e) => { x.title = e.target.value; } }),
          x.type !== 'note' && h('div.line', null, h('input', { type: 'date', id: `c-date-${i}`, 'aria-label': t('date'), value: x.due || '', onchange: (e) => { x.due = e.target.value || null; } }), x.type === 'task' && h('input', { type: 'time', id: `c-time-${i}`, 'aria-label': t('time'), value: x.time || '', onchange: (e) => { x.time = e.target.value || null; } })),
          x.type === 'note' && x.note && x.note !== x.title && h('p.soft', null, x.note), x.type === 'goal' && x.steps.length > 0 && h('p.soft', null, x.steps.join(', ')));
      }));
    };
    draw();
    body.replaceChildren(h('p.soft', null, t('capFound')), ul, h('div.foot', null, link(null, t('capBack'), () => body.replaceChildren(...first())), save));
    save.onclick = () => {
      const now = items.filter((x) => x.title.trim());
      for (const x of now) {
        if (x.type === 'task') newTask({ title: x.title.trim(), area: x.area, due: x.due || (x.time ? day() : null), time: x.time, note: x.note });
        else if (x.type === 'goal') put('goals', newId(), { title: x.title.trim(), area: x.area, by: x.due, steps: x.steps.map((s) => ({ id: newId(), text: s, done: false })), done: false, created: Date.now() });
        else newNote({ text: x.note && !x.note.toLowerCase().startsWith(x.title.toLowerCase()) ? `${x.title.trim()}\n${x.note}` : x.note || x.title.trim(), area: x.area });
      }
      mem.set('cap', ''); shut(); toast(now.length === 1 ? t('capSaved1') : t('capSaved', { n: now.length }));
    };
  }
}

// ---------- tasks view ----------
let filter = 'all';
function mountTasks(root) {
  const inp = h('input', { id: 'quick', placeholder: t('addTask'), 'aria-label': t('newTask'), enterkeyhint: 'done', autocomplete: 'off', value: mem.get('q') }), guess = h('p.guess', { 'aria-live': 'polite' });
  const add = () => { const s = inp.value.trim(); if (!s) return inp.focus(); newTask({ ...parse(s), area: filter === 'work' ? 'work' : 'me' }); inp.value = ''; mem.set('q', ''); guess.textContent = ''; };
  inp.addEventListener('input', () => { mem.set('q', inp.value); const p = parse(inp.value); guess.textContent = p.due ? [near(p.due), p.time && clock(p.time)].filter(Boolean).join(', ') : ''; });
  inp.addEventListener('keydown', (e) => e.key === 'Enter' && add());
  const out = h('div');
  root.append(h('div.quick', null, inp, h('button.go.red', { type: 'button', 'aria-label': t('add'), onclick: add }, ic('plus'))), guess, seg([['all', t('all')], ['work', t('work')], ['me', t('me')]], filter, (v) => { filter = v; paint(); }, t('area')), out);
  return () => {
    const now = day(), all = list('tasks').filter((x) => filter === 'all' || x.area === filter), openT = all.filter((x) => !x.done).sort(order);
    const G = { late: [], today: [], week: [], later: [], none: [] };
    for (const x of openT) (!x.due ? G.none : x.due < now ? G.late : x.due === now ? G.today : gap(now, x.due) <= 7 ? G.week : G.later).push(x);
    const done = all.filter((x) => x.done).sort((a, b) => b.doneAt - a.doneAt).slice(0, 15);
    const grp = (k, xs) => xs.length > 0 && h('div.group', { class: k === 'late' ? 'hot' : '' }, h('h2', null, t('g_' + k), h('span.count', null, xs.length)), h('ul.rows', null, xs.map((x) => taskRow(x, { date: k !== 'today' }))), k === 'late' && filter === 'all' && xs.length > 1 && link('week', t('w_one'), () => { location.hash = '#week'; }));
    const L = [grp('late', G.late), grp('today', G.today), grp('week', G.week)], R = [grp('later', G.later), grp('none', G.none), grp('done', done)];
    const st = status();
    out.replaceChildren(...[st, all.length ? h('div.cols', null, L.some(Boolean) && h('div', null, L), R.some(Boolean) && h('div', null, R)) : (!st || state.cut) && h('p.soft', { style: 'margin-top:20px;max-width:52ch' }, t('tasksNone'))].filter(Boolean));
  };
}

// ---------- notes ----------
const newNote = (o) => put('notes', newId(), { text: '', area: 'me', pinned: false, created: Date.now(), updated: Date.now(), ...o });
function editNote(id) {
  const x = id ? { ...get('notes', id) } : { text: '', area: 'me', pinned: false, created: Date.now() };
  const key = 'n.' + (id || 'new');
  const box = h('textarea.field', { id: 'nt-text', 'aria-label': t('noteText'), value: mem.get(key) || x.text, style: 'min-height:260px', oninput: () => mem.set(key, box.value) }), err = h('p.warn', { hidden: true }, t('needText')), pin = h('input', { type: 'checkbox', id: 'nt-pin', checked: x.pinned });
  sheet(t(id ? 'editNote' : 'newNote'), box, err, seg([['work', t('work')], ['me', t('me')]], x.area, (v) => { x.area = v; }, t('area')), h('label.switch', null, pin, t('pin')),
    h('div.foot', null, id && link(null, t('del'), () => { const was = get('notes', id); shut(); del('notes', id); toast(t('deleted'), t('undo'), () => put('notes', id, was)); }), h('button.go', { type: 'button', onclick: () => { const text = box.value.trim(); if (!text) { err.hidden = false; box.focus(); return; } put('notes', id || newId(), { ...x, text, pinned: pin.checked, updated: Date.now() }); mem.set(key, ''); shut(); toast(t('saved')); } }, t('save'))));
  if (!id) box.focus();
}
function mountNotes(root) {
  let q = '', said = '';
  const out = h('div');
  root.append(h('div.quick', null, h('input', { id: 'find', type: 'search', placeholder: t('searchNotes'), 'aria-label': t('searchNotes'), oninput: (e) => { said = e.target.value.trim(); q = said.toLowerCase(); paint(); } }), h('button.go.red', { type: 'button', 'aria-label': t('newNote'), onclick: () => editNote() }, ic('plus'))), out);
  return () => {
    const all = list('notes').sort((a, b) => b.pinned - a.pinned || b.updated - a.updated), hit = all.filter((n) => !q || n.text.toLowerCase().includes(q));
    const st = status();
    out.replaceChildren(...[st, hit.length ? h('ul.notes', null, hit.map((n) => { const [a, ...rest] = n.text.split('\n'), long = a.length > 70; return h('li', { class: n.area }, h('button.paper', { type: 'button', onclick: () => editNote(n.id) }, !long && h('b', null, a), h('span.body', null, long ? n.text : rest.join('\n').trim()), h('span.small', null, h('span', null, near(day(new Date(n.updated)))), n.pinned && h('span', null, t('pinned'))))); })) : (!st || state.cut) && h('p.soft', { style: 'margin-top:14px;max-width:52ch' }, t(all.length ? 'notesNoHit' : 'notesNone')), q.length > 2 && prefs().files && link('files', t('f_ask', { q: said }), () => { mem.set('ask', said); drive.box.show = ''; location.hash = '#files'; })].filter(Boolean));
  };
}

// ---------- goals ----------
const climbed = (g) => (g.steps?.length ? g.steps.filter((s) => s.done).length / g.steps.length : g.done ? 1 : 0);
function editGoal(id) {
  const x = id ? { ...get('goals', id) } : { title: '', area: 'me', by: null, steps: [], done: false, created: Date.now() };
  const ti = h('input.field', { id: 'gl-title', value: x.title, maxlength: 160 }), by = h('input.field', { id: 'gl-by', type: 'date', value: x.by || '' }), st = h('textarea.field', { id: 'gl-steps', value: (x.steps || []).map((s) => s.text).join('\n'), placeholder: t('stepsHint') }), err = h('p.warn', { hidden: true }, t('needTitle'));
  sheet(t(id ? 'editGoal' : 'newGoal'), field(t('title'), ti), err, seg([['work', t('work')], ['me', t('me')]], x.area, (v) => { x.area = v; }, t('area')), field(t('target'), by), field(`${t('steps')} (${t('stepsHint').toLowerCase()})`, st),
    h('div.foot', null, id && link(null, t('del'), () => { const was = get('goals', id); shut(); del('goals', id); toast(t('deleted'), t('undo'), () => put('goals', id, was)); }), h('button.go', { type: 'button', onclick: () => {
      if (!ti.value.trim()) { err.hidden = false; ti.focus(); return; }
      const old = [...(x.steps || [])];
      const steps = st.value.split('\n').map((s) => s.trim()).filter(Boolean).map((text) => { const i = old.findIndex((o) => o.text === text); return i >= 0 ? old.splice(i, 1)[0] : { id: newId(), text, done: false }; });
      put('goals', id || newId(), { ...x, title: ti.value.trim(), by: by.value || null, steps }); shut(); toast(t('saved'));
    } }, t('save'))));
}
function mountGoals(root) {
  const out = h('div');
  root.append(h('div.head', { style: 'justify-content:flex-end' }, h('button.go.red', { type: 'button', onclick: () => editGoal() }, ic('plus'), t('newGoal'))), out);
  return () => {
    const gs = list('goals').sort((a, b) => (climbed(a) === 1) - (climbed(b) === 1) || (a.by || '9').localeCompare(b.by || '9') || a.created - b.created), st = status();
    // Keep each goal's sky in place so the kite is seen climbing.
    const was = new Map([...out.querySelectorAll('.climb')].map((e) => [e.dataset.id, e.querySelector('.air')]));
    out.replaceChildren(...[st, gs.length ? h('div.goals', null, gs.map((g) => {
      const up = climbed(g), n = g.steps?.length || 0;
      let air = was.get(g.id);
      if (!air || air.dataset.area !== g.area) { air = h('div.air', { 'data-area': g.area, 'aria-hidden': 'true', style: `--up:${up}` }, h('u'), wau(g.area, 58)); } else requestAnimationFrame(() => air.style.setProperty('--up', up));
      return h('article.climb', { 'data-id': g.id, class: g.area }, air, h('div', null, h('button', { type: 'button', onclick: () => editGoal(g.id) }, h('h2', null, g.title)), h('p.meta', null, g.by && h('span', { class: g.by < day() && up < 1 ? 'hot' : '' }, t('by', { date: near(g.by) })), n > 0 && h('span', null, up === 1 ? t('goalTop') : t('stepsOf', { a: g.steps.filter((s) => s.done).length, b: n }))),
        n ? h('ul.rows', null, g.steps.map((s) => h('li', { class: `${g.area} ${s.done ? 'done' : ''}` }, h('button.tick', { type: 'button', role: 'checkbox', 'aria-checked': String(s.done), 'aria-label': s.text, onclick: () => week.tick(g.id, s.id) }, h('i')), h('span.row', null, h('b', null, s.text))))) : h('p.soft.small', { style: 'margin-top:8px' }, t('noSteps'))));
    })) : (!st || state.cut) && h('p.soft', { style: 'max-width:52ch' }, t('goalsNone'))].filter(Boolean));
  };
}

// ---------- settings ----------
const swi = (id, on, text, onchange) => h('label.switch', null, h('input', { type: 'checkbox', id, checked: on, onchange }), h('span', null, text));
// Pick the hour by flying the kite across the dawn.
function dawn(at, onPick) {
  const LO = 240, HI = 660, label = h('b'), air = h('div.dawn', null, h('u'), wau('late', 46), h('i', null, clock('04:00')), h('i', null, clock('11:00')));
  const r = h('input', { type: 'range', id: 'st-at', min: LO, max: HI, step: 15, 'aria-label': t('a_when'), value: auto.mins(at) });
  const draw = () => { const v = +r.value, say = clock(auto.hm(v)); air.style.setProperty('--x', (v - LO) / (HI - LO)); label.textContent = t('a_ready', { time: say }); r.setAttribute('aria-valuetext', say); };
  let wait; r.addEventListener('input', draw); r.addEventListener('change', () => { clearTimeout(wait); wait = setTimeout(() => onPick(auto.hm(+r.value)), 500); });
  air.append(r); draw(); return [label, air];
}
// The weekly review: its day, its hour, and the day a week begins on.
function weekClock(box, warn, draw) {
  const c = auto.weekClock(), pick = (id, label, val, opts, on) => { const e = h('select.field', { id, onchange: () => on(e.value) }, opts.map(([v, l]) => h('option', { value: v }, l))); e.value = val; return field(label, e); };
  const named = (d) => weekday(plus('2026-12-27', d)), say = (o) => `${named(o.day)}, ${clock(o.at)}`;
  const change = async (o) => { warn.hidden = true; try { const n = await auto.setWeekClock(o); setPref({ wsched: n }); toast(n.on ? t('a_wnew', { when: say(n) }) : t('a_woff')); } catch { warn.textContent = t('a_fail'); warn.hidden = false; } draw(); };
  return [c && swi('st-week', c.on, t('a_week'), (e) => change({ on: e.target.checked })),
    c?.on && h('div.two.wset', null, pick('st-wday', t('a_wday'), c.day, [1, 2, 3, 4, 5, 6, 0].map((d) => [d, named(d)]), (v) => change({ day: +v })), pick('st-wtime', t('a_wtime'), c.at, [...new Set([...Array.from({ length: 17 }, (_, i) => auto.hm((i + 6) * 60)), c.at])].sort().map((v) => [v, clock(v)]), (v) => change({ at: v }))),
    h('div.wset', null, h('b', null, t('a_wstart')), seg([[1, named(1)], [0, named(0)]], week.firstDay(), (v) => setPref({ wstart: v }), t('a_wstart')))];
}
function automatic() {
  const box = h('section.auto', { 'aria-label': t('autoT') }), warn = h('p.warn', { role: 'alert', hidden: true });
  const change = async (o) => {
    warn.hidden = true;
    try { const next = await auto.setClock(o); setPref({ sched: next, auto: next.on }); toast(next.on ? t('a_new', { time: clock(next.at) }) : t('a_off')); } catch { draw(); warn.textContent = t('a_fail'); warn.hidden = false; }
  };
  function draw() {
    const c = auto.clockOf(), d = dayDoc(), r = auto.remind(), n = list('tasks').filter((x) => auto.ringAt(x)).length, all = () => [...box.querySelectorAll('button,input')], had = all().indexOf(document.activeElement), id = had >= 0 && document.activeElement.id;
    box.replaceChildren(...[h('h3', null, t('autoT')),
      c ? swi('st-auto', c.on, t('a_brief'), (e) => { const on = e.target.checked; setPref({ sched: { ...c, on } }); draw(); change({ on }).then(() => { if (!warn.hidden) { setPref({ sched: c }); draw(); } }); }) : swi('st-auto', prefs().auto !== false, t('sAuto'), (e) => setPref({ auto: e.target.checked })),
      c?.on && dawn(c.at, (at) => change({ at })), c?.on && h('p.soft.small', null, [d?.by === 'auto' && d.say && d.at && t('a_done', { time: clock(d.at) }), t('a_ping')].filter(Boolean).join(' ')), warn, weekClock(box, warn, draw),
      able?.mcp && state.mode === 'cloud' && [swi('st-ring', !!r.on, t('rem_on'), async (e) => { const go = alerts({ on: e.target.checked }); draw(); await go; draw(); }),
        r.on && seg(auto.LEADS.map((k) => [k, t('rem_' + k)]), r.lead ?? 10, async (v) => { await alerts({ lead: v }); draw(); }, t('rem_lead')),
        h('p.soft.small', null, r.on && !auto.job.err ? [auto.job.busy ? t('rem_busy') : n === 1 ? t('rem_n1') : n ? t('rem_n', { n }) : t('rem_n0'), ' '] : null, t('rem_hint')), r.on && auto.job.err && h('p.warn', { role: 'alert' }, auto.job.err)]].flat(9).filter(Boolean));
    if (had >= 0) ((id && $(id)) || all()[had])?.focus();
  }
  draw(); auto.job.show = () => (box.isConnected ? draw() : (auto.job.show = null));
  return box;
}
function settings() {
  const langs = h('div.f', null, h('b', null, t('sLang')), h('div', { style: 'margin-top:5px' }, seg([['ms', 'Bahasa Melayu'], ['en', 'English']], lang(), (v) => { flip(v); settings(); }, t('sLang'))));
  const p = prefs(), name = h('input.field', { id: 'st-name', value: p.name || '', maxlength: 40, autocomplete: 'given-name', onchange: () => { setPref({ name: name.value.trim() }); } });
  if (own) return own.parts.settings({ place: placeRow(), name: field(t('sName'), name), lang: langs, start: weekClock()[2] });
  const conn = h('ul.conn'), row = (l, v) => h('li', null, h('span', null, l), h('span', { class: v === 'ok' ? 'ok' : v && v !== '…' ? 'no' : 'soft' }, v === 'ok' ? t('c_ok') : v === '…' ? t('c_wait') : v || t('c_unk')));
  const draw = (r = {}) => conn.replaceChildren(row('Gmail', r.mail), row('Google Calendar', r.cal), row('Google Drive', r.drive), row(t('c_brain'), r.brain), h('li', null, h('span', null, t('c_chats')), h('span', { class: chats.ready() && !chats.box.err ? 'ok' : 'soft' }, chats.box.err || t(chats.ready() ? 'c_ok' : 'c_later'))), h('li', null, h('span', null, t('c_store')), h('span', { class: state.mode === 'cloud' ? 'ok' : 'soft' }, t(state.mode === 'cloud' ? 'c_cloud' : 'c_device'))));
  draw(able && !able.mcp ? { mail: t('c_no'), cal: t('c_no'), drive: t('c_no'), brain: able.claude ? 'ok' : t('c_no') } : {});
  sheet(t('settings'), placeRow(), automatic(), field(t('sName'), name), langs,
    h('div', null, h('b', null, t('sTone')), h('div', { style: 'margin-top:5px' }, seg(['warm', 'polite', 'short'].map((k) => [k, t('tone_' + k)]), p.tone || 'warm', (v) => setPref({ tone: v }), t('sTone')))),
    h('div', null, h('b', null, t('sConn')), state.cut && joint.strip(), conn), h('button.go.quiet', { type: 'button', onclick: async () => { draw({ mail: '…', cal: '…', drive: '…', brain: '…' }); draw(await brain.check()); } }, t('sCheck')));
}

// ---------- frame ----------
const mail = (root) => mountMail(root, { able: () => able, ready: () => state.ready, pref: (o) => (o ? setPref(o) : prefs()), reply: (m) => replyMail(m), replyAll, task: mailTask, taskAll: mailTasks, write: () => newMail() });
post.watch(() => paint(), (ms, out) => (out ? setDay(ms.map((m) => m.id), 'done') : ms.forEach((m) => setDay([m.id], post.stateOf(m)))));
const files = (root) => ask.mountFiles(root, { able: () => able, ready: () => state.ready, pref: (o) => (o ? setPref(o) : prefs()), task: (o) => editTask(null, o), note: (text) => newNote({ text, area: 'me' }) });
drive.watch(() => paint());
const weekly = (root) => review.mountWeek(root, { able: () => able, ready: () => state.ready, pref: prefs, paint: () => paint(), task: (o) => editTask(null, o), edit: (id) => editTask(id), add: newTask, goal: (id) => editGoal(id) });
week.watch(() => paint());
const talks = (root) => table.mountTalk(root, { able: () => able, ready: () => state.ready, pref: (o) => (o ? setPref(o) : prefs()), task: (o) => editTask(null, o), safe: () => replyChat() });
chats.watch(() => paint(), prefs, (size) => iconPng(size, { round: true, tiny: size < 100 })); hooks.chats = hooks.outbox = hooks.prefs = () => chats.arrive();
// On a phone, email and messages share one place.
const duo = h('nav.seg.duo');
const drawDuo = () => { const n = chats.ready() ? chats.waiting().length : 0, k = [view, lang(), n].join(); if (duo.dataset.k === k) return; duo.dataset.k = k; duo.setAttribute('aria-label', t('mailchat')); duo.replaceChildren(...['mail', 'chats'].map((v) => h('a', { href: '#' + v, 'aria-current': v === view && 'page' }, t(v), v === 'chats' && n > 0 && h('b', null, n)))); };
const VIEWS = { today: mountToday, mail, chats: talks, files, tasks: mountTasks, notes: mountNotes, goals: mountGoals, week: weekly };
const HERE = Object.keys(VIEWS).filter((v) => !own || !['mail', 'chats', 'files'].includes(v)); // on its own website Wau shows only what works there
let view = '', update = () => {}, queued = false;
const paint = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); update(); }); } };

function frame() {
  const now = new Date(), sky = $('sky'), today = view === 'today', yard = ['mail', 'chats', 'files', 'week'].includes(view), H = now.getHours() + now.getMinutes() / 60;
  sky.classList.toggle('slim', !today && !yard); sky.classList.toggle('yardsky', yard && view !== 'week'); sky.classList.toggle('weeksky', view === 'week'); sky.classList.toggle('linesky', view === 'files'); sky.classList.toggle('stallsky', view === 'chats'); drawDuo();
  const name = prefs().name, wk = view === 'week' && review.headline();
  $('hi').textContent = today ? t('hi_' + part(H)) + (name ? `, ${name}` : '') : wk ? wk.title : t(view === 'files' ? 'f_title' : view);
  $('hi').classList.toggle('long', $('hi').textContent.length > 20);
  const line = wk ? wk.lines : view === 'files' ? ask.headline() : view === 'chats' ? table.headline() : yard ? headline() : null; $('date').textContent = line ? line[0] : longDay(now);
  const hm = nowHM(now), hour = hours(hm);
  const items = [...list('tasks').filter((x) => !x.done && x.due === day() && x.time).map((x) => ({ id: x.id, time: x.time, title: x.title, kind: isLate(x) ? 'late' : x.area, go: () => editTask(x.id) })),
    ...todays().filter((e) => e.time && hours(e.time) + 1 > hour).map((e) => ({ id: e.id, time: e.time, title: e.title, kind: 'cal', go: () => sheet(e.title, h('p', null, clock(e.time)), e.place && h('p.soft', null, e.place), e.url && h('a.go', { href: e.url, target: '_blank', rel: 'noopener' }, t('cOpen', { app: 'Google Calendar' }))) }))];
  const nx = items.filter((x) => x.time >= hm).sort((a, b) => a.time.localeCompare(b.time))[0];
  $('nextup').textContent = line ? line[1] || '' : !state.ready ? '' : nx ? t('next', { time: clock(nx.time), what: nx.title.length > 46 ? nx.title.slice(0, 45) + '…' : nx.title }) : items.length || (own && !list('tasks').length) ? '' : t(list('tasks').some((x) => x.done && x.due === day() && x.time) ? 'skyDone' : 'skyEmpty');
  // A longer greeting makes the sky taller, so the kites keep their room.
  const under = $('hi').parentNode.offsetTop + $('hi').parentNode.offsetHeight; sky.style.height = sky.clientWidth >= 900 ? '' : today ? Math.max(430, under + 268) + 'px' : view === 'chats' ? Math.max(392, under + 256) + 'px' : '';
  const key = [view, sky.clientWidth, sky.clientHeight, wk ? wk.lines : under, Math.floor(hour * 12), lang(), JSON.stringify(items)].join();
  if (key !== frame.key) { frame.key = key; drawSky(sky, items, { slim: !today, yard: yard && view, now, onPick: (x) => x.go() }); }
}
function chrome() {
  document.documentElement.lang = lang();
  const a = (v) => h('a', { href: '#' + v, 'aria-current': v === view && 'page' }, ic(v), h('span', null, t(v)));
  $('tabs').replaceChildren(a('today'), a('tasks'), h('button.catch', { type: 'button', onclick: capture }, h('span', null, ic('mic')), h('em', null, t('capture'))), a('notes'), a('goals'));
  $('topnav').replaceChildren(...HERE.map((v) => h('a', { href: '#' + v, 'aria-current': v === view && 'page' }, t(v))), h('button.go.red', { type: 'button', onclick: capture }, ic('mic'), t('capture')));
  $('langbtn').textContent = lang() === 'ms' ? 'EN' : 'BM'; $('langbtn').setAttribute('aria-label', `${$('langbtn').textContent}: ${t('switchTo')}`);
  if (own) { $('mailbtn').hidden = true; $('filebtn').href = '#week'; $('filebtn').replaceChildren(ic('week')); $('filebtn').setAttribute('aria-label', t('week')); $('filebtn').toggleAttribute('aria-current', view === 'week'); $('setbtn').replaceChildren(ic('gear')); $('setbtn').setAttribute('aria-label', t('settings')); return; }
  $('mailbtn').replaceChildren(ic('mail')); $('mailbtn').setAttribute('aria-label', t('mailchat')); $('mailbtn').toggleAttribute('aria-current', view === 'mail' || view === 'chats');
  $('filebtn').replaceChildren(ic('files')); $('filebtn').setAttribute('aria-label', t('f_title')); $('filebtn').toggleAttribute('aria-current', view === 'files');
  $('setbtn').replaceChildren(ic('gear')); $('setbtn').setAttribute('aria-label', t('settings'));
}
function show(force) {
  const v = HERE.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'today';
  if (v === view && !force) return;
  if (v !== view) { scrollTo(0, 0); leave(); ask.leave(); review.leave(); table.leave(); }
  view = v; chrome();
  $('view').replaceChildren(...(v === 'mail' || v === 'chats' ? [duo] : [])); update = VIEWS[v]($('view'));
  frame(); update();
}
function flip(l) { setLang(l); if (prefs().on || own) setPref({ lang: l }); show(true); }

let tried = false, rung = false;
async function settle() {
  // Once your data and the services are both known: refresh the calendar, or prepare the day's first briefing.
  // Nothing here counts as tried before what it needs has answered, since Claude can answer later than the store.
  // Nor before the store itself has answered: a copy from last time does not know this morning's briefing, and must not replace it.
  if (!able?.mcp || !state.fresh || state.mode !== 'cloud') return;
  if (!rung) { rung = true; runAlerts(true); }
  if (tried) return;
  const none = !dayDoc()?.say, write = none && prefs().on && prefs().auto !== false && new Date().getHours() >= 4;
  if (none && auto.stillComing()) return; // the morning run is on its way; asked again every minute
  if (write && !able.claude) return;
  tried = true;
  if (!prefs().on) return;
  if (write) return makeBrief();
  try { const e = await brain.agenda(); events = e; const d = dayDoc(); if (d && JSON.stringify(d.events) !== JSON.stringify(e)) put('days', day(), { ...d, events: e }); else paint(); } catch { /* the saved copy stays on screen */ }
}

$('mark').replaceChildren(wau('late', 28)); if (own) own.onChange = () => paint();
$('langbtn').onclick = () => flip(lang() === 'ms' ? 'en' : 'ms');
$('setbtn').onclick = settings;
addEventListener('hashchange', () => show());
new ResizeObserver(() => paint()).observe($('sky'));
document.fonts?.ready.then(() => { frame.key = ''; paint(); });
setInterval(() => { if (!document.hidden) { paint(); settle(); } }, 60000);
let seenDay = day();
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (alertT) runAlerts(true); } else { if (day() !== seenDay) { seenDay = day(); events = null; tried = false; settle(); } paint(); } });
setLang(lang()); show();
joint.start(paint, () => meet());
open(() => { paint(); settle(); }, () => toast(t('notSaved'))); if (own) own.onBad = () => toast(t('notSaved'));
// What Claude lends this page. Anything missing is asked for again for a while, since it can answer late.
const meet = async (times) => { const [claude, mcp, tts, dictation] = await Promise.all([brain.claude(), brain.mcp(), brain.voice(), brain.dictation()]); able = { claude, mcp, tts, dictation }; joint.heard(!!(claude && mcp), times); paint(); settle(); return claude && mcp; };
(async () => { for (const [i, s] of [4, 8, 18, 30, 0].entries()) { if (await meet(i + 1) || !joint.inside() || !s) return; await new Promise((r) => setTimeout(r, s * 1000)); } })();
chats.start();
