// The messages screen: everyone who is waiting for an answer, at one table. Read, answer, move on.
import { t, both, lang } from './i18n.js';
import { day, plus, near, clock, nowHM } from './when.js';
import { $, h, ic, link, field, mem, painter, toast, sheet, shut, whenShut } from './ui.js';
import * as brain from './brain.js';
import * as ch from './chats.js';
import { pc, install } from './desk.js';
import { why } from './beeper.js';
import { show, typed, isCode } from './seal.js';
import { drawStall, leaveTable, seats, wau } from './sky.js';
import { state } from './store.js';
import { stand } from './link.js';

const { box } = ch, wide = () => innerWidth >= 900, dayOf = (at) => day(new Date(at)), one = (s) => String(s).replace(/\s+/g, ' ').trim(), big = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const whenOf = (at) => (!at ? '' : dayOf(at) === day() ? clock(nowHM(new Date(at))) : dayOf(at) === plus(day(), -1) ? t('t_yest') : near(dayOf(at)));
const long = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, kindOf = (m) => m.kind && `${t('tk_' + m.kind)}${m.file ? ` ${m.file}` : ''}${m.secs ? `, ${long(m.secs)}` : ''}`;
export const says = (c) => { const m = c.last; if (!m) return t('tk_other'); const s = one([kindOf(m), m.text].filter(Boolean).join(': ')); return m.me ? t('t_you', { x: s }) : c.group && m.who ? `${m.who}: ${s}` : s; };
const TITLE = /^(encik|en|puan|pn|cik|tuan|cikgu|ustaz|ustazah|kak|abang|bang|pak|mak|dr|datuk|dato|datin|tan|prof|mr|mrs|ms|miss)\.?$/i;
const short = (n) => { const w = n.split(/\s+/); return TITLE.test(w[0]) && w[1] ? `${w[0]} ${w[1]}` : w[0]; };
const warm = (c) => { const h = (Date.now() - Date.parse(c.last?.at || c.at)) / 36e5; return h < 1 ? 2 : h < 8 ? 1 : 0; };

export function headline() {
  if (!ch.ready()) return [t(!pc.known || (pc.here && !box.step) ? 't_opening' : 't_closed')];
  const w = ch.waiting(); if (!w.length) return [t('t_clear')];
  return [t(w.length === 1 ? 't_wait1' : 't_wait', { n: w.length }), w.length > 1 && t('t_oldest', { who: w[0].name, when: whenOf(w[0].last?.at || w[0].at) })];
}

// ---------- one conversation ----------
// Whatever they wrote is only ever shown as words. A web address can be pressed, and shows where it leads.
function wordsOf(text) {
  const out = []; let at = 0;
  for (const m of text.matchAll(/https:\/\/[^\s<>"'`]+[^\s<>"'`.,;:!?)\]}]/g)) { const site = brain.siteOf(m[0]); if (!site) continue; out.push(text.slice(at, m.index), h('a.site', { href: m[0], target: '_blank', rel: 'noopener noreferrer' }, m[0].length > 46 || m[0].includes('@') ? `${site}/…` : m[0].replace(/^https:\/\/(www\.)?/, ''))); at = m.index + m[0].length; }
  out.push(text.slice(at)); return out;
}
const KIND = { voice: 'sound', audio: 'sound', file: 'files', gone: 'x' };
function bubble(m, c, join, act) {
  const st = m.going && !m.bad ? t('o_going') : m.st && t(m.st === 'fail' && m.why === 'gone' ? 'o_gone' : 'o_' + m.st);
  return h('li', { class: `${m.me ? 'mine' : ''} ${join ? 'join' : ''} ${m.notice ? 'notice' : ''}` }, c.group && !m.me && !join && !m.notice && h('b.from', null, m.who),
    h('div.said', { dir: 'auto' }, m.kind && h('span.kind', null, KIND[m.kind] && ic(KIND[m.kind]), kindOf(m)), m.text && h('p', null, wordsOf(m.text))),
    m.lone && h('small', null, t('t_onlyin')), h('small', null, clock(nowHM(new Date(m.at))), (st || m.bad) && h('span', { class: m.bad || ['fail', 'unsure', 'old'].includes(m.st) ? 'no' : '' }, `, ${st || t('o_fail')}`)),
    m.st === 'wait' && h('button.pill.bare', { type: 'button', onclick: () => ch.cancel(m.id) }, t('o_cancel')), ['fail', 'old'].includes(m.st) && h('button.pill.bare', { type: 'button', onclick: () => { act(m.text); ch.cancel(m.id); } }, t('o_again')));
}
let conv = null; // the conversation on show, beside the list or in a sheet
function converse(c0, app, act) {
  let c = c0, ctl = null, busy = false, drawn = false, gist = '';
  const id = c.id, key = 'k.' + id, paint = painter(), log = h('div.log', { role: 'log', tabindex: 0, 'aria-label': t('t_talk', { who: c.name }) }), tools = h('div.tools.ttools'), sum = h('div', { role: 'status' });
  const box = h('textarea.field', { id: 'tk-say', 'aria-label': t('t_say'), placeholder: t('t_say'), rows: 1, value: mem.get(key), oninput: () => { halt(); mem.set(key, box.value); label(); } }), sugs = h('div.sugs', { role: 'status' }), note = h('p.warn', { role: 'alert', hidden: true });
  const help = h('button.go.quiet', { type: 'button' }), send = h('button.go.red', { type: 'button' });
  const label = () => { help.hidden = !app.able()?.claude; help.replaceChildren(ic(ctl ? 'stop' : 'pen'), t(ctl ? 'stop' : box.value.trim() ? 't_fix' : 't_sug')); help.setAttribute('aria-label', t(ctl ? 'stop' : box.value.trim() ? 't_fixL' : 't_sugL')); send.textContent = t(busy ? 'rSending' : 't_send', { app: c.app }); send.setAttribute('aria-label', `${send.textContent}, ${c.name}`); send.disabled = busy || !box.value.trim(); help.disabled = box.readOnly = busy; };
  const halt = () => { ctl?.abort(); ctl = null; sugs.replaceChildren(); }, say = (s) => { note.textContent = s || ''; note.hidden = !s; };
  const down = () => { log.scrollTop = log.scrollHeight; }, fill = (s) => { box.value = s; mem.set(key, s); halt(); label(); box.focus(); };
  help.onclick = async () => {
    if (ctl) { halt(); return label(); }
    const words = box.value.trim(), my = ctl = new AbortController(); say(); label(); sugs.replaceChildren(h('p.soft.thinking', null, t('t_think')));
    try {
      const r = await brain.suggest({ app: c.app, who: c.name, group: c.group, msgs: (ch.talk(id).items || []).slice(-24), words, tone: app.pref().tone, name: app.pref().name }, { signal: my.signal }); if (my !== ctl) return;
      ctl = null; sugs.replaceChildren(h('p.soft.small', null, t('t_sugT')), ...r.map((s) => h('button.sug', { type: 'button', onclick: () => fill(s) }, s))); down();
    } catch (e) { if (my !== ctl) return; ctl = null; sugs.replaceChildren(); say(brain.why(e)); }
    label();
  };
  send.onclick = async () => {
    const text = box.value.trim(); if (!text || busy) return; halt(); busy = true; say(); label();
    try { const st = await ch.send(id, text); mem.set(key, ''); busy = false; box.value = ''; label(); act.sent(c, st); } catch (e) {
      busy = false; label(); const s = e?.code === 'unsure' ? t('t_unsure') : `${t('t_fail')} ${e?.note || (e?.code === 'fail' ? '' : why(e))}`.trim();
      if (box.isConnected) say(s); else toast(`${c.name}: ${s}`);
    }
  };
  box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send.click(); } });
  const summing = async (b) => { b.disabled = true; sum.replaceChildren(h('p.soft.thinking', null, t('t_think'))); try { gist = await brain.gistChat({ app: c.app, who: c.name, msgs: ch.talk(id).items || [], name: app.pref().name }); sum.replaceChildren(h('p.gist', null, both(gist))); } catch (e) { sum.replaceChildren(h('p.warn', { role: 'alert' }, brain.why(e))); } b.disabled = false; };
  const me = {
    id, stop: halt, nodes: [tools, sum, log, h('div.say2', null, sugs, note, c.ro ? h('p.soft', null, t('t_ro')) : [box, h('div.tight', null, help, send)])],
    draw() {
      c = ch.find(id) || c; const k = ch.talk(id), items = k.items || [], open = ch.waiting().concat(ch.groups()).some((x) => x.id === id), end = log.scrollHeight - log.scrollTop - log.clientHeight < 70, was = log.scrollHeight, first = items[0]?.id;
      paint(tools, [open, c.unread, items.length > 5, !!app.able()?.claude], () => [c.group && items.length > 5 && app.able()?.claude && link('notes', t('t_sum'), (e) => summing(e.currentTarget)), link('bell', t('t_remind'), () => { app.task({ title: t('cLaterTask', { who: c.name, app: c.app }), due: day(), link: { kind: 'wau', who: c.name, app: c.app } }); }),
        c.unread > 0 && (c.group || !open) && link('check', t('t_read'), () => ch.seen(id).then(() => toast(t('t_readOk', { who: c.name })), (e) => toast(why(e)))), open && !c.group && link('x', t('t_skip'), () => act.skip(c)), pc.here && link('out', t('t_beeper'), () => ch.openIn(id))]);
      let last = '', prev = null; const lone = pc.here && items.filter((m) => m.kind && !m.text && !m.me && !['gone', 'sticker'].includes(m.kind)).at(-1);
      if (paint(log, [items, k.busy && !items.length, k.err, k.more, day()], () => [k.more && link('again', t('t_early'), () => ch.earlier(id)), k.err && h('p.warn', { role: 'alert' }, k.err, ' ', link('', t('m_retry'), () => ch.read(id, true))), !items.length && !k.err && h('p.soft', null, t(k.busy || !k.items ? 't_reading' : 't_nothing')),
        items.length > 0 && h('ul', null, items.map((m) => { const d = dayOf(m.at), sep = d !== last && h('li.dsep', null, d === day() ? t('today') : d === plus(day(), -1) ? big(t('t_yest')) : near(d)), join = !sep && prev && prev.me === m.me && prev.who === m.who && Date.parse(m.at) - Date.parse(prev.at) < 6e5; last = d; prev = m; return [sep, bubble(m === lone ? { ...m, lone: true } : m, c, join, fill)]; }))])) {
        if (!drawn || end) { requestAnimationFrame(down); drawn = items.length > 0; } else if (first !== me.first) log.scrollTop += log.scrollHeight - was; // older ones came in above: stay where you were
      }
      me.first = first; if (!busy) label();
    },
  };
  label(); ch.read(id); return me;
}

// ---------- the screen ----------
let sel = null, go = null, all = false;
export const openChat = (id) => { go = id; location.hash = '#chats'; };
export function mountTalk(root, app) {
  const list = h('div.mlist'), pane = h('aside.pane.tpane', { 'aria-label': t('t_open') }), paint = painter(); let stop = false, paneOf = null;
  root.append(h('div.msplit.tsplit', null, list, pane)); all = false;
  const leaves = async (c) => { stop = true; await leaveTable($('sky'), c.id); stop = false; update(); };
  const act = {
    open(c) {
      if (wide()) { sel = c.id; update(); const low = list.getBoundingClientRect().top - Math.max(20, innerHeight - 440); if (low > 0) scrollBy({ top: low, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; } // in a low window, bring the box to write in into sight
      conv?.stop(); const it = converse(c, app, act), body = sheet(c.name, h('p.soft.small.tapp', null, c.app), ...it.nodes); body.classList.add('talking'); conv = it; whenShut(() => { it.stop(); if (conv === it) conv = null; }); it.draw();
    },
    sent(c, st) { if (!wide() && conv?.id === c.id) shut(); toast(t({ going: 't_going', queued: 'o_queued' }[st] || 't_sent', { who: c.name })); leaves(c); },
    skip(c) { if (!wide() && $('sheet').open) shut(); ch.skip(c.id); leaves(c); toast(t('t_skipped', { who: c.name }), t('undo'), () => ch.skip(c.id, true)); },
  };
  const row = (c, k) => h('li.mrow.chat', { class: sel === c.id && wide() ? 'sel' : '', 'data-id': c.id }, h('div.card', null,
    h('button.mopen', { type: 'button', 'aria-current': sel === c.id && wide() && 'true', onclick: () => act.open(c) }, h('b.who', null, c.unread > 0 && k !== 'rest' && h('i.new', { role: 'img', 'aria-label': t('t_unread') }), h('span', null, c.name)), h('time', null, whenOf(c.last?.at || c.at)),
      h('span.what', { dir: 'auto' }, says(c)), h('span.from2', null, c.app, c.named && h('b', null, t('t_named')), k === 'group' && !c.named && h('span', null, t(c.unread === 1 ? 't_new1' : 't_new', { n: c.unread })))),
    k === 'one' && h('div.acts', null, h('button.pill', { type: 'button', 'aria-label': `${t('reply')}: ${c.name}`, onclick: () => act.open(c) }, ic('reply'), t('reply')), h('button.pill.bare', { type: 'button', 'aria-label': `${t('t_skip')}: ${c.name}`, onclick: () => act.skip(c) }, t('t_skip')))));
  const part = (key, cs, k, cut = 99) => cs.length > 0 && h('section', { 'aria-label': t(key) }, h('div.mhead', null, h('h2', null, t(key), ' ', k !== 'rest' && h('span.count', null, cs.length))), h('ul.mails', null, cs.slice(0, cut).map((c) => row(c, k))), cs.length > cut && link('plus', t('t_showRest', { n: cs.length - cut }), () => { all = true; update(); }));
  const err = () => box.err && h('p.warn', { role: 'alert' }, box.err);

  // On the computer, until Beeper is joined: three steps that tick themselves.
  let trying = false, keyErr = '', testing = false;
  function steps() {
    const ok2 = pc.access === 'granted', ok1 = box.alive, again = pc.access === 'prompt' && localStorage.getItem('wau.pc');
    const allow = h('button.go.red', { type: 'button', onclick: () => ch.allow() }, t('b_2go'));
    if (again) return h('div.setup', null, h('h2', null, t('b_2')), h('p', null, t('b_updated')), allow, err());
    if (box.step === 'apps') return h('div.setup', null, h('h2', null, t('b_1')), h('p', null, t('b_apps')), h('button.go', { type: 'button', onclick: () => ch.connect() }, ic('again'), t('m_retry')));
    const step = (n, done, body) => h('li', { class: done ? 'done' : '' }, h('i', { 'aria-hidden': 'true' }, done ? ic('check') : n), h('div', null, h('h3', null, t('b_' + n), done && h('span.soft.small', null, ` ${t('b_done')}`)), !done && body));
    const key = h('input.field', { id: 'bk-key', type: 'password', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    const save = async () => { const k = key.value.replace(/^\s*bearer\s+/i, '').trim(); if (!k || trying) return key.focus(); trying = true; keyErr = ''; update(); try { await ch.giveKey(k); } catch (e) { keyErr = why(e); } trying = false; update(); };
    key.addEventListener('keydown', (e) => e.key === 'Enter' && save());
    return h('div.setup.wide2', null, h('h2', null, t('b_T')), h('p', null, t('b_B')), h('ol.steps', null,
      step(1, ok1, [h('p', null, t('b_1B')), h('a.go.quiet', { href: 'https://www.beeper.com/download', target: '_blank', rel: 'noopener' }, ic('out'), t('b_1go')), ok2 && h('p.soft.small.look', { role: 'status' }, wau('late', 26), t('b_look')), ok2 && err()]),
      step(2, ok2, [h('p', null, t('b_2B')), pc.access === 'denied' ? [h('p.warn', null, t('b_2no')), h('button.go.quiet', { type: 'button', onclick: () => ch.reallow() }, t('b_2set'))] : pc.access === 'unavailable' ? h('p.warn', null, t('b_2un')) : allow, !ok2 && err()]),
      step(3, false, [h('p', null, t('b_3B')), trying ? h('p.soft', { role: 'status' }, t('b_trying')) : ok1 && ok2 && [field(t('b_key'), key), h('p.soft.small', null, t('b_keyB')), (keyErr || err()) && h('p.warn', { role: 'alert' }, keyErr || box.err), h('button.go.red', { type: 'button', onclick: save }, t('b_3go'))]])),
      h('div.narrow', null, facts()));
  }
  // One real message, to a chat the person picks, with each step ticked as it happens.
  function trial() {
    const words = t('x_text'), all = [...ch.waiting(), ...ch.rest()].filter((c) => !c.group && !c.ro && !c.bot), selves = all.filter((c) => c.self), picks = [...selves, ...all.filter((c) => !c.self).slice(0, selves.length ? 4 : 6)]; let to = selves[0]?.id || '';
    const go = h('button.go.red', { type: 'button', disabled: !to }, t('x_go')), out = h('div', { role: 'status' }), pick = h('fieldset.picks', null, h('legend', null, t('x_who')), picks.map((c) => h('label', null, h('input', { type: 'radio', name: 'x-to', checked: c.id === to, onchange: () => { to = c.id; go.disabled = false; } }), h('span', null, h('b', null, c.self ? t('x_self', { app: c.app }) : c.name), h('small', null, c.self ? t('x_selfB') : c.app)))));
    const STEPS = ['open', 'key', 'app', 'send', 'taken'];
    go.onclick = async () => {
      if (testing) return; const c = ch.find(to); if (!c) return; testing = true; [intro, pick, hint, go].forEach((e) => { if (e) e.hidden = true; });
      const rows = Object.fromEntries(STEPS.map((k) => [k, h('li', null, h('i'), h('span', null, t('x_' + k, { app: c.app })))])), mark = (now, st) => { const at = STEPS.indexOf(now); STEPS.forEach((k, n) => { const v = n < at || st === 'ok' ? 'ok' : n === at ? st || 'now' : ''; rows[k].className = v; rows[k].firstChild.replaceChildren(...(v === 'ok' ? [ic('check')] : v === 'no' ? [ic('x')] : [])); }); };
      const tail = h('div.tail'); out.replaceChildren(h('p.soft', null, `“${words}”, ${c.self ? t('x_self', { app: c.app }) : `${c.name}, ${c.app}`}`), h('ol.ticks', null, STEPS.map((k) => rows[k])), tail);
      const r = await ch.trial(to, words, (k) => mark(k)); testing = false; mark(r.step, r.st === 'ok' ? 'ok' : r.st === 'fail' ? 'no' : 'now');
      const who = c.name, app = c.app, say = r.st === 'ok' ? [h('h3', null, t('x_ok', { app })), h('p', null, t(c.self ? 'x_okSelf' : 'x_okOther', { app, who }))] : r.st === 'slow' ? [h('h3', null, t('x_slow', { app })), h('p', null, t('x_slowB', { app }))]
        : [h('h3', null, t('x_bad')), h('p.warn', null, r.code === 'app_off' ? t('x_off', { app }) : r.code === 'fail' ? `${t('x_no', { app })} ${r.note || ''}`.trim() : r.code === 'unsure' ? t('t_unsure') : r.why)];
      tail.replaceChildren(...say, h('div.tight', null, r.st === 'slow' && h('button.go.red', { type: 'button', onclick: () => { ch.arrived(); shut(); toast(t('x_gotOk')); } }, t('x_got')), r.code === 'no_right' && h('button.go.red', { type: 'button', onclick: newKey }, t('b_swap')), h('button.go.quiet', { type: 'button', onclick: () => ch.openIn(to) }, ic('out'), t('t_beeper')), h('button.go.quiet', { type: 'button', onclick: trial }, t('x_again'))), h('p.soft.small', null, t(state.mode === 'cloud' ? 'x_kept' : 'x_here'))); tail.scrollIntoView({ block: 'nearest' });
    };
    const intro = h('p', null, t('x_B', { text: words })), hint = !selves.length && h('p.soft.small', null, t('x_noself')); sheet(t('x_T'), intro, picks.length ? pick : h('p.soft', null, t('t_noneB')), hint, go, out);
  }
  // A key that can only read cannot answer anyone. Another one can take its place without starting over.
  function newKey() {
    const key = h('input.field', { id: 'bk-new', type: 'password', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' }), e = h('p.warn', { role: 'alert', hidden: true }), go = h('button.go.red', { type: 'button' }, t('b_3go'));
    const save = async () => { const k = key.value.replace(/^\s*bearer\s+/i, '').trim(); if (!k || go.disabled) return key.focus(); go.disabled = true; e.hidden = true; try { await ch.giveKey(k); shut(); toast(t('b_swapped')); } catch (x) { e.textContent = why(x); e.hidden = false; go.disabled = false; } };
    go.onclick = save; key.addEventListener('keydown', (x) => x.key === 'Enter' && save()); sheet(t('b_swap'), h('p', null, t('b_3B')), field(t('b_key'), key), h('p.soft.small', null, t('b_keyB')), e, go);
  }
  const prove = () => ch.mode() === 'pc' && (box.rights && !box.rights.write ? h('div.offer.stop', null, h('p', null, t('b_ro')), h('button.pill.on', { type: 'button', onclick: newKey }, t('b_swap'))) : !ch.proven() && h('div.offer', null, h('p', null, t('x_ask')), h('button.pill.on', { type: 'button', onclick: trial }, t('x_T'))));
  const facts = () => [h('h3', null, t('b_know')), h('ul.facts', null, ['b_open', 'b_keyB', 'b_again', 'b_risk'].map((k) => h('li', null, t(k))))];
  // Anywhere else: where to go to set it up.
  function away() {
    const can = ['available', 'installed'].includes(pc.install), safe = h('div.offer', null, h('p', null, t('t_meanwhile')), h('button.pill.on', { type: 'button', onclick: app.safe }, ic('chat'), t('cTitle')));
    if (app.able() && !app.able().mcp) return [h('div.setup', null, h('h2', null, t('d_T')), stand()), safe];
    const get = async () => { try { const r = await install(); if (['unavailable', 'failed'].includes(r?.state || r)) toast(t('d_no')); } catch { toast(t('d_no')); } update(); };
    return [h('div.setup.wide2', null, h('h2', null, t('d_T')), h('p', null, t(can ? 'd_goB' : 'd_B')), can ? h('button.go.red', { type: 'button', onclick: get }, t(pc.install === 'installed' ? 'd_open' : 'd_go')) : h('ol.steps', null, [1, 2, 3].map((n) => h('li', null, h('i', { 'aria-hidden': 'true' }, n), h('p', null, t('d_' + n)))))), safe];
  }
  // This phone, before it has the code.
  function unlock() {
    const inp = h('input.field.code', { id: 'pk-code', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: 14, placeholder: 'ABCDE-23456' }), e = h('p.warn', { role: 'alert', hidden: true });
    const go = async () => { const c = typed(inp.value); if (!c) return inp.focus(); e.hidden = true; try { if (!isCode(c)) throw { code: 'no_match' }; await ch.enter(c); } catch (x) { e.textContent = t(x?.code === 'no_pc' ? 'p_nopc' : 'p_bad'); e.hidden = false; } };
    inp.addEventListener('keydown', (k) => k.key === 'Enter' && go());
    return h('div.setup', null, h('h2', null, t('p_enterT')), h('p', null, t('p_enterB')), h('div.unlock', null, field(t('p_field'), inp), e, h('button.go.red', { type: 'button', onclick: go }, t('p_go')), link('', t('p_offPhone'), off)));
  }
  const off = async () => { if ($('sheet').open) shut(); await ch.unlink(app.pref); toast(t('p_offOk')); };
  const status = () => ch.mode() === 'phone' && h('p.pcline', { class: ch.pcOn() ? 'on' : '' }, h('i'), ch.pcOn() ? t('p_on') : t('p_last', { when: ch.pcSeen() ? `${whenOf(ch.pcSeen())}${dayOf(ch.pcSeen()) === day() ? '' : `, ${clock(nowHM(new Date(ch.pcSeen())))}`}` : '…' }));
  const outbox = (os) => os.length > 0 && h('section.outs', { 'aria-label': t('o_T') }, h('div.mhead', null, h('h2', null, t(pc.here ? 'o_Tpc' : 'o_T'))), h('ul', null, os.map((o) => { const bad = ['fail', 'unsure', 'old'].includes(o.st); return h('li', null, h('div', null, h('b', null, o.who), h('p', null, o.text), h('span', { class: bad ? 'no' : 'soft' }, t(o.st === 'fail' && o.why === 'gone' ? 'o_gone' : 'o_' + o.st), o.st === 'fail' && o.why && o.why !== 'gone' && `: ${o.why}`)),
    o.st === 'wait' ? h('button.pill', { type: 'button', 'aria-label': `${t('o_cancel')}: ${o.who}`, onclick: () => ch.cancel(o.id) }, t('o_cancel')) : bad && h('button.pill', { type: 'button', onclick: () => { const c = ch.find(o.chat); ch.cancel(o.id); if (c && o.st !== 'unsure') { mem.set('k.' + c.id, o.text); act.open(c); } } }, t(ch.find(o.chat) && o.st !== 'unsure' ? 'o_again' : 'gotIt'))); })));

  // Connections, the phone, and taking the key away again.
  function connections() {
    const body = sheet(t('t_manage')), rows = h('ul.conn', null, box.apps.map((a) => h('li', null, h('span', null, h('b', null, a.app), a.who && ` ${a.who}`), h('span', { class: a.ok ? 'ok' : 'no' }, t(a.ok ? 'c_ok' : 'b_bad')))));
    const draw = () => {
      const code = ch.linkCode(), phone = ch.mode() === 'phone';
      if (phone) return body.replaceChildren(status(), h('p', null, t('p_noneB')), h('button.go.quiet', { type: 'button', onclick: off }, t('p_offPhone')));
      body.replaceChildren(h('section', null, h('h3', null, t('t_apps')), rows, h('button.go.quiet', { type: 'button', onclick: trial }, t('x_T'))), h('section.phone', null, h('h3', null, t('p_T')), h('p.soft', null, t('p_B')),
        code ? [h('p', null, t('p_code')), h('p.bigcode', { 'aria-label': [...code].join(' ') }, show(code)), h('button.go.quiet', { type: 'button', onclick: async (e) => { e.currentTarget.disabled = true; await ch.unlink(app.pref); toast(t('p_offOk')); draw(); } }, t('p_off'))]
          : h('button.go', { type: 'button', onclick: async (e) => { e.currentTarget.disabled = true; try { await ch.linkUp(app.pref); } catch (x) { toast(why(x)); } draw(); } }, t('p_start'))),
      h('section', null, h('h3', null, t('b_forget')), h('p.soft', null, t('b_forgetB')), h('button.go.quiet', { type: 'button', onclick: async () => { shut(); await ch.takeKey(app.pref); toast(t('b_forgot')); } }, t('b_forget'))), h('p.soft.small', null, t('b_risk')));
    };
    draw();
  }

  // The conversation fills what is left of the window, so the box to write in is always in sight.
  const fit = () => { if (!root.isConnected) return removeEventListener('scroll', fit); pane.style.height = pane.classList.contains('talking') && wide() ? Math.max(400, innerHeight - Math.max(20, list.getBoundingClientRect().top) - 20) + 'px' : ''; };
  addEventListener('scroll', fit, { passive: true });
  function update() {
    if (stop) return; fit(); const on = ch.ready(), w = ch.waiting(), g = ch.groups(), r = ch.rest(), os = ch.outs(), sky = $('sky'), n = seats(sky);
    if (go && on) { const c = ch.find(go); go = null; if (c) return act.open(c); }
    if (sel && !ch.find(sel) && !conv) sel = null;
    drawStall(sky, on ? w.slice(0, n).map((c) => ({ id: c.id, name: c.name, short: short(c.name), n: c.unread, warm: warm(c), label: `${c.name}, ${c.app}, ${c.unread > 1 ? `${t('t_new', { n: c.unread })}, ` : ''}${whenOf(c.last?.at || c.at)}: ${says(c)}` })) : [], { picked: wide() ? sel : '', more: w.length - n, onPick: (id) => { const c = ch.find(id); if (c) act.open(c); }, label: t('t_table') });
    if (box.step === 'on') try { localStorage.setItem('wau.pc', '1'); } catch { /* asked in full next time */ }
    const m = ch.mode(), state = !pc.known || !app.ready() ? 'wait' : m === 'pc' ? (box.step === '' ? 'wait' : on ? 'on' : 'steps') : m === 'phone' ? (ch.needsCode() ? 'code' : 'on') : 'away';
    const had = list.contains(document.activeElement) && document.activeElement, at = had && had.closest('.mrow')?.dataset.id, nth = had && at && [...had.closest('.mrow').querySelectorAll('button')].indexOf(had), slim = (c) => [c.id, c.name, c.unread, says(c), c.last?.at || c.at, c.named, c.app];
    const key = state === 'on' ? [w.map(slim), g.map(slim), r.map(slim), os, box.err, wide() && sel, all, day(), m === 'phone' && [ch.pcOn(), !ch.pcOn() && ch.pcSeen()], box.rights, ch.proven()] : state === 'steps' ? [box.step, pc.access, box.alive, box.err, trying, keyErr] : [pc.install, app.able()];
    const changed = paint(list, [state, key], () => (state === 'wait' ? h('p.soft', { role: 'status' }, t('t_opening')) : state === 'steps' ? steps() : state === 'code' ? unlock() : state === 'away' ? away() : [err(), status(), prove(), outbox(os),
      part('t_reply', w, 'one') || h('div.clear.left', null, h('h2', null, t('t_none')), h('p.soft', null, t('t_noneB'))), part('t_groups', g, 'group'), part('t_rest', r, 'rest', all ? 99 : 6),
      h('div.mfoot', null, m === 'pc' && link('again', t('t_check'), () => ch.check()), link('gear', t('t_manage'), connections))]));
    if (changed && at) (list.querySelector(`[data-id="${CSS.escape(at)}"]`)?.querySelectorAll('button')[nth] || list.querySelector('.mopen'))?.focus({ preventScroll: true });
    // The open conversation, beside the list on a computer.
    const c = wide() && on && sel && (ch.find(sel) || (conv?.id === sel && { id: sel })), k = [c ? c.id : on && w.length + g.length + r.length > 0 ? 'none' : state === 'steps' ? 'facts' : '', lang()].join();
    if (k !== paneOf) {
      paneOf = k; if (wide()) { conv?.stop(); conv = null; } pane.classList.toggle('talking', !!c);
      if (c) { conv = converse(c, app, act); pane.replaceChildren(h('div.thead', null, h('h2', null, c.name), h('p.soft', null, c.app)), ...conv.nodes); } else pane.replaceChildren(...(k.startsWith('none') ? [h('div.hollow', null, wau('me', 54), h('p', null, t('t_pick')))] : k.startsWith('facts') ? [h('div.hollow.know', null, facts())] : [])); fit();
    }
    conv?.draw();
  }
  return update;
}
export const leave = () => { conv?.stop(); conv = null; sel = null; $('sky').querySelector('.stall')?.remove(); };
