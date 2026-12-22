import { t, lang, setLang, both } from './i18n.js';
import { state, hooks, open, put, del, list, get, patch, newId } from './store.js';
import { day, plus, gap, hours, nowHM, clock, short, longDay, near, part, parse, toDate } from './when.js';
import * as brain from './brain.js';
import * as auto from './auto.js';
import { drawSky, letGo, wau } from './sky.js';

// ---------- small tools ----------
const $ = (id) => document.getElementById(id);
function h(tag, props, ...kids) {
  const [name, ...cls] = tag.split('.');
  const e = document.createElement(name || 'div');
  if (cls.length) e.className = cls.join(' ');
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className += ' ' + v;
    else if (['value', 'checked', 'disabled', 'hidden'].includes(k)) e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(9).filter((x) => x !== null && x !== undefined && x !== false));
  return e;
}
const IC = {
  today: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
  tasks: '<path d="M6.5 3.2l3.3 3.3-3.3 3.3L3.2 6.5zM6.5 14.2l3.3 3.3-3.3 3.3-3.3-3.3zM14 6.5h7M14 17.5h7"/>',
  notes: '<path d="M5 3.5h10.5L19 7v13.5H8.5L5 17zM8.7 9h6.6M8.7 13h6.6"/>',
  goals: '<path d="M3 20.5L9.2 8.6l4 6.4 2.4-3.6L21 20.5zM9.2 8.6V3l5 2.1-5 2.1"/>',
  mic: '<rect x="9" y="2.8" width="6" height="11" rx="3"/><path d="M5.5 11.3a6.5 6.5 0 0 0 13 0M12 17.8v3.4"/>',
  gear: '<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.4"/><circle cx="8.5" cy="17" r="2.4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', reply: '<path d="M9.5 6L4 11.3l5.5 5.3M4.5 11.3H14a6 6 0 0 1 6 6v1.2"/>',
  sound: '<path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5zM16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/>', again: '<path d="M20 11.5A8 8 0 1 0 18 17.6M20.3 5.8v5.8h-5.8"/>',
  check: '<path d="M4.5 12.8l4.8 4.7L19.5 7"/>', bell: '<path d="M6 16.8V11a6 6 0 0 1 12 0v5.8l1.6 1.7H4.4zM10 21h4M12 5V3"/>', chat: '<path d="M4 5h16v11.5h-8.4L7 20.5v-4H4z"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>', out: '<path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9"/>',
};
const ic = (n) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = IC[n]; return s; };
const link = (icon, text, onclick) => h('button.link', { type: 'button', onclick }, icon && ic(icon), text);
const seg = (opts, val, on, label) => { const el = h('div.seg', { role: 'group', 'aria-label': label }); const draw = (v) => el.replaceChildren(...opts.map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(k === v), onclick: () => { draw(k); on(k); } }, l))); draw(val); return el; };
const field = (label, input) => h('label.f', null, label, input);
const mem = { get(k) { try { return sessionStorage.getItem('wau.' + k) || ''; } catch { return ''; } }, set(k, v) { try { v ? sessionStorage.setItem('wau.' + k, v) : sessionStorage.removeItem('wau.' + k); } catch { /* fine */ } } };

let toastT;
function toast(text, act, onAct) {
  clearTimeout(toastT);
  const host = $('sheet').open ? $('sheet') : document.body;
  const box = $('toast'); if (box.parentNode !== host) host.append(box);
  const off = () => box.replaceChildren();
  box.replaceChildren(h('div', null, h('span', null, text), act && h('button', { type: 'button', onclick: () => { off(); onAct(); } }, act)));
  toastT = setTimeout(off, act ? 6000 : 3200);
}
const prefs = () => get('prefs', 'me') || {};
const setPref = (o) => put('prefs', 'me', { ...prefs(), ...o });

// ---------- sheets ----------
let onClose = null;
function sheet(title, ...body) {
  const d = $('sheet'); onClose?.(); onClose = null;
  if ($('toast').parentNode === d) document.body.append($('toast'));
  d.replaceChildren(h('div.shead', null, h('h2', { id: 'sht' }, title), h('button.round', { type: 'button', 'aria-label': t('close'), onclick: () => d.close() }, ic('x'))), h('div.sbody', { tabindex: -1 }, ...body));
  d.setAttribute('aria-labelledby', 'sht');
  if (!d.open) d.showModal();
  return d.querySelector('.sbody');
}
const shut = () => $('sheet').close();
$('sheet').addEventListener('close', () => { onClose?.(); onClose = null; if ($('toast').parentNode !== document.body) document.body.append($('toast')); $('sheet').replaceChildren(); });
$('sheet').addEventListener('click', (e) => { if (e.target === $('sheet')) shut(); });

// ---------- tasks ----------
const order = (a, b) => (a.due || '9').localeCompare(b.due || '9') || (a.time || '99').localeCompare(b.time || '99') || a.created - b.created;
const isLate = (x) => !x.done && x.due && (x.due < day() || (x.due === day() && x.time && x.time < nowHM()));
const newTask = (o) => { const id = newId(); put('tasks', id, { title: '', area: 'me', due: null, time: null, note: '', goal: null, link: null, done: false, doneAt: null, created: Date.now(), ...o }); return id; };

async function toggle(x) {
  const done = !x.done;
  if (done && view === 'today') await letGo($('sky'), x.id);
  patch('tasks', x.id, { done, doneAt: done ? Date.now() : null });
  if (done) toast(t('doneT', { what: x.title.length > 34 ? x.title.slice(0, 33) + '…' : x.title }), t('undo'), () => patch('tasks', x.id, { done: false, doneAt: null }));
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
    x.link?.url && h('a.pill', { href: x.link.url, target: '_blank', rel: 'noopener', style: 'justify-self:start' }, ic('out'), x.link.kind === 'mail' ? t('openGmail') : t('cOpen', { app: x.link.app || '' })),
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
const setMail = (id, st) => { const d = dayDoc(); if (d) put('days', day(), { ...d, mail: d.mail.map((m) => (m.id === id ? { ...m, state: st } : m)) }); };
const mailTask = (m) => {
  const id = newTask({ title: both(m.next) || m.subject, area: 'work', due: m.due || day(), note: both(m.gist), link: { kind: 'mail', url: m.url, who: m.from } });
  setMail(m.id, 'tasked'); shut(); toast(t('tasked'), t('edit'), () => editTask(id));
};

function mailRow(m) {
  const when = m.date ? new Date(m.date) : null, label = when && (day(when) === day() ? clock(nowHM(when)) : near(day(when)));
  const state = { replied: 'replied', tasked: 'tasked', drafted: 'drafted' }[m.state];
  return h('li', { class: m.state ? 'fade' : '' }, h('h3', null, h('span', null, m.from), label && h('time', null, label)), h('p', null, both(m.gist) || m.subject),
    state ? h('span.state', null, ic('check'), t(state)) : h('div.acts', null,
      m.do === 'reply' && h('button.pill.on', { type: 'button', onclick: () => replyMail(m) }, ic('reply'), t('reply')),
      m.do !== 'read' && h('button.pill', { type: 'button', onclick: () => mailTask(m) }, t('makeTask')),
      m.do === 'read' && m.url && h('a.pill', { href: m.url, target: '_blank', rel: 'noopener' }, t('openGmail')),
      m.do === 'act' && m.url && h('a.pill.bare', { href: m.url, target: '_blank', rel: 'noopener', 'aria-label': t('openGmail') }, t('openIt')),
      h('button.pill.bare', { type: 'button', onclick: () => { setMail(m.id, 'done'); brain.markRead(m.id); } }, t('gotIt'))));
}

function mountToday(root) {
  const a = h('div'), b = h('div');
  root.append(h('div.split', null, a, b));
  let speaking = false;
  return () => {
    const d = dayDoc(), mail = (d?.mail || []).filter((m) => m.state !== 'done'), left = mail.filter((m) => !m.state).length;
    const err = job.err && h('p.warn', { role: 'alert' }, job.err);
    let top;
    if (job.busy) top = h('div.busy', { role: 'status' }, wau('late', 40), job.step);
    else if (d?.say) {
      const tts = able?.tts;
      const talk = tts && h('button.link', { type: 'button', onclick: () => { if (speaking) { tts.stop(); return; } speaking = true; paint(); tts.speak(both(d.say), { language: brain.speakLang() }).catch(() => {}).finally(() => { speaking = false; paint(); }); } }, ic(speaking ? 'stop' : 'sound'), t(speaking ? 'hush' : 'listen'));
      top = [h('p.say', null, both(d.say)), h('div.tools', null, talk, able?.claude && link('again', t('briefAgain'), makeBrief), d.at && h('span.soft.small', null, t(d.by === 'auto' ? 'briefAuto' : 'briefAt', { time: clock(d.at) }))), d.missing.length > 0 && h('p.warn', null, d.missing.map(both).join(' ')),
        !prefs().on && able?.mcp && h('div.offer', null, h('p', null, t('allowT')), h('button.pill.on', { type: 'button', onclick: allow }, t('allow')))];
    } else if (able && !able.claude) top = h('p.soft', null, t('deviceOnly'));
    else if (prefs().on && auto.stillComing()) top = [h('p.say', null, t('briefSoon', { time: clock(auto.clockOf().at) })), able?.claude && h('div.tools', null, link('again', t('briefNow'), makeBrief))];
    else if (prefs().on) top = [h('p.say', null, t('briefNone')), h('div.tools', null, h('button.go', { type: 'button', onclick: makeBrief }, t('briefGo')))];
    else top = h('div.setup', null, h('h2', null, t('setupTitle')), h('p', null, t('setupBody')), h('button.go.red', { type: 'button', onclick: makeBrief, disabled: !state.ready || !able }, t('setupGo')));
    a.replaceChildren(h('section', { 'aria-label': t('briefing') }, top, err),
      h('section', { hidden: !d?.say && !able?.claude }, d?.say && h('div.head', null, h('h2', null, t('waiting')), left > 0 && h('span.count', null, left)),
        d?.say && (mail.length ? h('ul.mail', null, mail.map(mailRow)) : h('p.soft', null, t('waitingNone'))),
        d?.rest > 0 && h('p.soft.small', { style: 'margin-top:10px' }, d.rest === 1 ? t('skipped1') : t('skipped', { n: d.rest })),
        link('chat', t('answerChat'), () => replyChat())));
    const now = day(), tasks = list('tasks').filter((x) => (x.done ? x.doneAt && day(new Date(x.doneAt)) === now : x.due && x.due <= now)).sort((x, y) => x.done - y.done || order(x, y));
    const evs = todays();
    const rows = [...evs.map((e) => ({ k: e.time || '', el: h('li.cal', null, h('span.dot', null, wau('cal', 24)), h(e.url ? 'a.row' : 'div.row', e.url && { href: e.url, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, h('b', null, e.title), h('span.meta', null, h('span', null, e.time ? clock(e.time) : t('allDay')), h('span.tag', null, t('fromCal')), e.place && h('span', null, e.place)))) })),
      ...tasks.map((x) => ({ k: x.done ? '~' : x.due < now ? ' ' : x.time || '}', el: taskRow(x, { date: x.due < now && !x.done }) }))].sort((x, y) => x.k.localeCompare(y.k, 'en') || 0);
    rows.sort((x, y) => (x.k < y.k ? -1 : x.k > y.k ? 1 : 0));
    b.replaceChildren(h('section', null, h('div.head', null, h('h2', null, t('todayList')), h('button.round', { type: 'button', 'aria-label': t('newTask'), onclick: () => editTask(null, { due: now }) }, ic('plus'))), status(), rows.length ? h('ul.rows', null, rows.map((r) => r.el)) : state.ready && h('p.soft', null, t('todayNone')),
      able?.mcp && prefs().on && auto.remind().on === undefined && tasks.some(auto.ahead) && h('div.offer', null, h('p', null, t('rem_ask')), h('div.acts', null, h('button.pill.on', { type: 'button', onclick: async () => { if (await alerts({ on: true, lead: 10 })) toast(t('rem_ok')); } }, ic('bell'), t('rem_yes')), h('button.pill.bare', { type: 'button', onclick: () => setPref({ remind: { on: false } }) }, t('rem_nah'))))));
  };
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
const status = () => (state.lost ? h('p.warn', null, t('lost')) : state.slow ? h('p.warn', null, t('slow')) : !state.ready ? h('p.soft', null, t('loading')) : null);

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
  onClose = () => ctl?.abort();
  drawChips(); queueMicrotask(() => { label(); if (auto && !box.value) run(); });
  // An email opens with its draft ready, so the text comes first; a chat starts with what you want to say.
  const how = [field(t('rWant'), want), chips], text = field(t('rText'), box), redo = h('div', null, again);
  return { box, run, nodes: auto ? [text, st, err, ...how, redo] : [...how, redo, st, err, text], stop: halt, busy: () => !!ctl };
}

async function replyMail(m) {
  const body = sheet(t('rTitle', { who: m.from }), h('p.soft', { role: 'status' }, t('rLoad')));
  const still = () => $('sheet').contains(body);
  let x;
  try { x = await brain.openMail(m.id); } catch (e) { if (still()) body.replaceChildren(h('p.warn', { role: 'alert' }, brain.why(e, brain.GMAIL)), h('div.foot', null, h('button.go', { type: 'button', onclick: () => replyMail(m) }, t('rAgain')))); return; }
  if (!still()) return;
  const head = [h('div', null, h('b', null, x.subject), h('p.soft.small', { style: 'overflow-wrap:anywhere' }, t('rTo', { who: `${x.name} (${x.email})` }))), h('div.letter', { tabindex: 0 }, x.text || m.subject)];
  if (x.robot) { body.replaceChildren(...head, h('p', null, t('rNo')), h('div.foot', null, h('button.go', { type: 'button', onclick: () => mailTask(m) }, t('makeTask')))); return; }
  const w = writer({ key: m.id, app: 'email', auto: true, onBusy: (b) => { send.disabled = keep.disabled = b; }, info: () => ({ who: x.name, subject: x.subject, text: x.text, earlier: x.earlier }) });
  const note = h('p.warn', { role: 'alert', hidden: true });
  const send = h('button.go.red', { type: 'button' }, t('rSend', { who: x.name })), keep = h('button.go.quiet', { type: 'button' }, t('rDraft'));
  const act = async (btn, fn, st, ok) => {
    const text = w.box.value.trim(); if (!text) { w.box.focus(); return; }
    w.stop(); note.hidden = true; send.disabled = keep.disabled = true; const was = btn.textContent; btn.textContent = t('rSending');
    try { await fn(text); mem.set('r.' + m.id, ''); setMail(m.id, st); if (st === 'replied') brain.markRead(m.id); if (still()) shut(); toast(ok); }
    catch (e) {
      // These answers do not prove that nothing was sent, so say so instead of inviting a second send.
      const unsure = btn === send && ['server_unavailable', 'upstream_error', 'response_too_large', 'cancelled', undefined].includes(e?.code);
      note.textContent = unsure ? t('rMaybe') : brain.why(e, brain.GMAIL); note.hidden = false; btn.textContent = was; send.disabled = keep.disabled = false;
    }
  };
  send.onclick = () => act(send, (s) => brain.sendReply(x.messageId, s), 'replied', t('rSent', { who: x.name }));
  keep.onclick = () => act(keep, (s) => brain.saveDraft(x, s), 'drafted', t('rDraftOk'));
  body.replaceChildren(...head, ...w.nodes, note, h('div.foot', null, keep, send));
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
  onClose = () => w.stop();
  draw();
}

// ---------- capture ----------
async function capture() {
  let live = false, offs = [];
  const box = h('textarea.field', { id: 'cap-text', placeholder: t('capEx'), 'aria-label': t('capTitle'), value: mem.get('cap'), style: 'min-height:170px', oninput: () => mem.set('cap', box.value) });
  const err = h('p.warn', { role: 'alert', hidden: true }), guess = h('p.soft.mid', { 'aria-live': 'polite' });
  const go = h('button.go.red', { type: 'button' }, t('capGo'));
  const plain = link(null, t('capPlain'), () => { const s = box.value.trim(); if (!s) return box.focus(); newNote({ text: s }); mem.set('cap', ''); shut(); toast(t('saved')); });
  const dict = able?.dictation;
  const mic = dict && h('button.mic', { type: 'button', 'aria-label': t('mic') }, ic('mic'));
  if (dict) {
    guess.textContent = t('mic');
    offs = [dict.onFinal(({ text }) => { box.value = (box.value + text).replace(/^\s+/, ''); mem.set('cap', box.value); guess.textContent = t('micOn'); }), dict.onPartial(({ text }) => { if (text) guess.textContent = text; }),
      dict.onState(({ state: s, reason }) => { live = s === 'listening' || s === 'starting'; mic.classList.toggle('live', live); mic.setAttribute('aria-label', t(live ? 'micOn' : 'mic')); if (s === 'listening') guess.textContent = t('micOn'); if (s === 'idle') { guess.textContent = t('mic'); if (reason === 'unavailable' && lang() === 'ms') mem.set('nomsdict', '1'); else if (['not_granted', 'unavailable'].includes(reason)) { mic.hidden = true; guess.textContent = t('micPhone'); } } })];
    mic.onclick = () => { if (live) dict.stop(); else dict.start(lang() === 'ms' && !mem.get('nomsdict') ? { language: 'ms' } : {}).catch(() => {}); };
  }
  const first = () => [h('p.soft', null, t('capHint')), mic, dict && guess, box, !dict && matchMedia('(pointer:coarse)').matches && h('p.soft.small', null, t('micPhone')), err, h('div.foot', null, plain, go)];
  const body = sheet(t('capTitle'), ...first());
  onClose = () => { offs.forEach((f) => f()); if (live) dict.stop(); };
  if (!dict) box.focus();
  go.onclick = async () => {
    if (live) await dict.stop();
    const text = box.value.trim(); if (!text) return box.focus();
    err.hidden = true; go.disabled = true; go.textContent = t('capWait');
    let items;
    try {
      if (able?.claude) items = await brain.sort(text);
      else items = text.split(/\n+|[,;]\s+/).map((s) => s.trim()).filter(Boolean).map((s) => ({ type: 'task', area: 'me', note: '', steps: [], ...parse(s) }));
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
    const grp = (k, xs) => xs.length > 0 && h('div.group', { class: k === 'late' ? 'hot' : '' }, h('h2', null, t('g_' + k), h('span.count', null, xs.length)), h('ul.rows', null, xs.map((x) => taskRow(x, { date: k !== 'today' }))));
    const L = [grp('late', G.late), grp('today', G.today), grp('week', G.week)], R = [grp('later', G.later), grp('none', G.none), grp('done', done)];
    const st = status();
    out.replaceChildren(...[st, all.length ? h('div.cols', null, L.some(Boolean) && h('div', null, L), R.some(Boolean) && h('div', null, R)) : !st && h('p.soft', { style: 'margin-top:20px;max-width:52ch' }, t('tasksNone'))].filter(Boolean));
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
  let q = '';
  const out = h('div');
  root.append(h('div.quick', null, h('input', { id: 'find', type: 'search', placeholder: t('searchNotes'), 'aria-label': t('searchNotes'), oninput: (e) => { q = e.target.value.toLowerCase().trim(); paint(); } }), h('button.go.red', { type: 'button', 'aria-label': t('newNote'), onclick: () => editNote() }, ic('plus'))), out);
  return () => {
    const all = list('notes').sort((a, b) => b.pinned - a.pinned || b.updated - a.updated), hit = all.filter((n) => !q || n.text.toLowerCase().includes(q));
    const st = status();
    out.replaceChildren(...[st, hit.length ? h('ul.notes', null, hit.map((n) => { const [a, ...rest] = n.text.split('\n'), long = a.length > 70; return h('li', { class: n.area }, h('button.paper', { type: 'button', onclick: () => editNote(n.id) }, !long && h('b', null, a), h('span.body', null, long ? n.text : rest.join('\n').trim()), h('span.small', null, h('span', null, near(day(new Date(n.updated)))), n.pinned && h('span', null, t('pinned'))))); })) : !st && h('p.soft', { style: 'margin-top:14px;max-width:52ch' }, t(all.length ? 'notesNoHit' : 'notesNone'))].filter(Boolean));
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
        n ? h('ul.rows', null, g.steps.map((s) => h('li', { class: `${g.area} ${s.done ? 'done' : ''}` }, h('button.tick', { type: 'button', role: 'checkbox', 'aria-checked': String(s.done), 'aria-label': s.text, onclick: () => patch('goals', g.id, { steps: get('goals', g.id).steps.map((y) => (y.id === s.id ? { ...y, done: !y.done } : y)) }) }, h('i')), h('span.row', null, h('b', null, s.text))))) : h('p.soft.small', { style: 'margin-top:8px' }, t('noSteps'))));
    })) : !st && h('p.soft', { style: 'max-width:52ch' }, t('goalsNone'))].filter(Boolean));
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
      c?.on && dawn(c.at, (at) => change({ at })), c?.on && h('p.soft.small', null, [d?.by === 'auto' && d.say && d.at && t('a_done', { time: clock(d.at) }), t('a_ping')].filter(Boolean).join(' ')), warn,
      able?.mcp && state.mode === 'cloud' && [swi('st-ring', !!r.on, t('rem_on'), async (e) => { const go = alerts({ on: e.target.checked }); draw(); await go; draw(); }),
        r.on && seg(auto.LEADS.map((k) => [k, t('rem_' + k)]), r.lead ?? 10, async (v) => { await alerts({ lead: v }); draw(); }, t('rem_lead')),
        h('p.soft.small', null, r.on && !auto.job.err ? [auto.job.busy ? t('rem_busy') : n === 1 ? t('rem_n1') : n ? t('rem_n', { n }) : t('rem_n0'), ' '] : null, t('rem_hint')), r.on && auto.job.err && h('p.warn', { role: 'alert' }, auto.job.err)]].flat(9).filter(Boolean));
    if (had >= 0) ((id && $(id)) || all()[had])?.focus();
  }
  draw(); auto.job.show = () => (box.isConnected ? draw() : (auto.job.show = null));
  return box;
}
function settings() {
  const p = prefs(), name = h('input.field', { id: 'st-name', value: p.name || '', maxlength: 40, autocomplete: 'given-name', onchange: () => { setPref({ name: name.value.trim() }); } });
  const conn = h('ul.conn'), row = (l, v) => h('li', null, h('span', null, l), h('span', { class: v === 'ok' ? 'ok' : v && v !== '…' ? 'no' : 'soft' }, v === 'ok' ? t('c_ok') : v === '…' ? t('c_wait') : v || t('c_unk')));
  const draw = (r = {}) => conn.replaceChildren(row('Gmail', r.mail), row('Google Calendar', r.cal), row(t('c_brain'), r.brain), h('li', null, h('span', null, t('c_store')), h('span', { class: state.mode === 'cloud' ? 'ok' : 'soft' }, t(state.mode === 'cloud' ? 'c_cloud' : 'c_device'))));
  draw();
  sheet(t('settings'), automatic(), field(t('sName'), name), h('div.f', null, h('b', null, t('sLang')), h('div', { style: 'margin-top:5px' }, seg([['ms', 'Bahasa Melayu'], ['en', 'English']], lang(), (v) => { flip(v); settings(); }, t('sLang')))),
    h('div', null, h('b', null, t('sTone')), h('div', { style: 'margin-top:5px' }, seg(['warm', 'polite', 'short'].map((k) => [k, t('tone_' + k)]), p.tone || 'warm', (v) => setPref({ tone: v }), t('sTone')))),
    h('div', null, h('b', null, t('sConn')), conn), h('button.go.quiet', { type: 'button', onclick: async () => { draw({ mail: '…', cal: '…', brain: '…' }); draw(await brain.check()); } }, t('sCheck')));
}

// ---------- frame ----------
const VIEWS = { today: mountToday, tasks: mountTasks, notes: mountNotes, goals: mountGoals };
let view = '', update = () => {}, queued = false;
const paint = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); update(); }); } };

function frame() {
  const now = new Date(), sky = $('sky'), today = view === 'today', H = now.getHours() + now.getMinutes() / 60;
  sky.classList.toggle('slim', !today);
  const name = prefs().name;
  $('hi').textContent = today ? t('hi_' + part(H)) + (name ? `, ${name}` : '') : t(view);
  $('hi').classList.toggle('long', $('hi').textContent.length > 20);
  $('date').textContent = longDay(now);
  const hm = nowHM(now), hour = hours(hm);
  const items = [...list('tasks').filter((x) => !x.done && x.due === day() && x.time).map((x) => ({ id: x.id, time: x.time, title: x.title, kind: isLate(x) ? 'late' : x.area, go: () => editTask(x.id) })),
    ...todays().filter((e) => e.time && hours(e.time) + 1 > hour).map((e) => ({ id: e.id, time: e.time, title: e.title, kind: 'cal', go: () => sheet(e.title, h('p', null, clock(e.time)), e.place && h('p.soft', null, e.place), e.url && h('a.go', { href: e.url, target: '_blank', rel: 'noopener' }, t('cOpen', { app: 'Google Calendar' }))) }))];
  const nx = items.filter((x) => x.time >= hm).sort((a, b) => a.time.localeCompare(b.time))[0];
  $('nextup').textContent = !state.ready ? '' : nx ? t('next', { time: clock(nx.time), what: nx.title.length > 46 ? nx.title.slice(0, 45) + '…' : nx.title }) : items.length ? '' : t(list('tasks').some((x) => x.done && x.due === day() && x.time) ? 'skyDone' : 'skyEmpty');
  // A longer greeting makes the sky taller, so the kites keep their room.
  sky.style.height = today && sky.clientWidth < 900 ? Math.max(430, $('hi').parentNode.offsetTop + $('hi').parentNode.offsetHeight + 268) + 'px' : '';
  const key = [view, sky.clientWidth, sky.clientHeight, Math.floor(hour * 12), lang(), JSON.stringify(items)].join();
  if (key !== frame.key) { frame.key = key; drawSky(sky, items, { slim: !today, now, onPick: (x) => x.go() }); }
}
function chrome() {
  document.documentElement.lang = lang();
  const a = (v) => h('a', { href: '#' + v, 'aria-current': v === view && 'page' }, ic(v), h('span', null, t(v)));
  $('tabs').replaceChildren(a('today'), a('tasks'), h('button.catch', { type: 'button', onclick: capture }, h('span', null, ic('mic')), h('em', null, t('capture'))), a('notes'), a('goals'));
  $('topnav').replaceChildren(...Object.keys(VIEWS).map((v) => h('a', { href: '#' + v, 'aria-current': v === view && 'page' }, t(v))), h('button.go.red', { type: 'button', onclick: capture }, ic('mic'), t('capture')));
  $('langbtn').textContent = lang() === 'ms' ? 'EN' : 'BM'; $('langbtn').setAttribute('aria-label', `${$('langbtn').textContent}: ${t('switchTo')}`);
  $('setbtn').replaceChildren(ic('gear')); $('setbtn').setAttribute('aria-label', t('settings'));
}
function show(force) {
  const v = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'today';
  if (v === view && !force) return;
  if (v !== view) scrollTo(0, 0);
  view = v; chrome();
  $('view').replaceChildren(); update = VIEWS[v]($('view'));
  frame(); update();
}
function flip(l) { setLang(l); if (prefs().on) setPref({ lang: l }); show(true); }

let tried = false, rung = false;
async function settle() {
  // Once your data and the services are both known: refresh the calendar, or prepare the day's first briefing.
  if (!able || !state.ready || state.mode !== 'cloud') return;
  if (!rung) { rung = true; runAlerts(true); }
  if (tried) return;
  if (!dayDoc()?.say && auto.stillComing()) return; // the morning run is on its way; asked again every minute
  tried = true;
  if (!prefs().on || !able.mcp) return;
  if (!dayDoc()?.say && prefs().auto !== false && new Date().getHours() >= 4) return makeBrief();
  try { const e = await brain.agenda(); events = e; const d = dayDoc(); if (d && JSON.stringify(d.events) !== JSON.stringify(e)) put('days', day(), { ...d, events: e }); else paint(); } catch { /* the saved copy stays on screen */ }
}

$('mark').append(wau('late', 28));
$('langbtn').onclick = () => flip(lang() === 'ms' ? 'en' : 'ms');
$('setbtn').onclick = settings;
addEventListener('hashchange', () => show());
new ResizeObserver(() => paint()).observe($('sky'));
document.fonts?.ready.then(() => { frame.key = ''; paint(); });
setInterval(() => { if (!document.hidden) { paint(); settle(); } }, 60000);
let seenDay = day();
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (alertT) runAlerts(true); } else { if (day() !== seenDay) { seenDay = day(); events = null; tried = false; settle(); } paint(); } });
setLang(lang()); show();
open(() => { paint(); settle(); }, () => toast(t('notSaved')));
Promise.all([brain.claude(), brain.mcp(), brain.voice(), brain.dictation()]).then(([claude, mcp, tts, dictation]) => { able = { claude, mcp, tts, dictation }; paint(); settle(); });
