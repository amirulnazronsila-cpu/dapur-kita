// The "Ask my files" screen: a question, its answer, and the very words in the files it came from.
import { t, lang } from './i18n.js';
import { day, near } from './when.js';
import { $, h, ic, link, field, mem, dictate, toast, sheet, shut } from './ui.js';
import * as brain from './brain.js';
import * as drive from './drive.js';
import { get, put, del } from './store.js';
import { drawLine, wau } from './sky.js';
import { stand } from './link.js';

const { box } = drive, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let only = null; // the one file being asked about, or null for all of them

const whenOf = (iso) => { const d = iso && day(new Date(iso)); return !d ? '' : d === day() ? near(d).toLocaleLowerCase() : near(d); };
const about = (f) => (f.changed ? t('f_changed', { kind: t('fk_' + f.kind), when: whenOf(f.changed) }) : t('fk_' + f.kind));
const short = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const plain = (s) => s.replace(/\s*\[\d+\]/g, '');
// The voice and the page's language tag follow the answer, which may differ from the buttons.
const tongue = (s) => ((s.match(/\b(the|and|of|is|are|was|for|to)\b/gi) || []).length > (s.match(/\b(yang|dan|di|pada|untuk|dengan|ini|itu|tidak|dalam|ialah)\b/gi) || []).length ? 'en' : 'ms');

export function headline() {
  const d = !box.run && drive.shown();
  if (!d) return [t('f_sub')];
  return [d.found === 'no' ? t('f_no') : d.sources.length === 1 ? t('f_n1') : d.sources.length ? t('f_n', { n: d.sources.length }) : t('f_sub')];
}

export function mountFiles(root, app) {
  let speaking = false;
  const said = h('p.hush', { role: 'status' }), top = h('div.ftop'), src = h('div.fsrc'), low = h('div.flow'), old = h('div.fpast'), keys = new Map();
  const text = h('textarea', { id: 'ask', rows: 2, enterkeyhint: 'send', maxlength: 600, value: mem.get('ask'), oninput: () => mem.set('ask', text.value), onkeydown: (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } } });
  const mic = h('button.round', { type: 'button', 'aria-label': t('mic'), hidden: true }, ic('mic')), heard = h('span.soft.small', { 'aria-live': 'polite' }), chip = h('div.only'), go = h('button.go.red', { type: 'submit' }, t('f_go')), scope = h('button.pill.scope', { type: 'button', 'aria-haspopup': 'dialog', onclick: () => find() }, ic('files'), t('f_all')), stuck = h('p.soft.small');
  const form = h('form.askform', { onsubmit: (e) => { e.preventDefault(); send(); } }, chip, text, h('div.abar', null, mic, scope, heard, go));
  const grid = h('div.fgrid', null, top, src, h('div.fform', null, form, stuck), low, old);
  root.append(said, grid);
  let ear = null;

  // Draw a part again only when what it shows has changed, so nothing moves under a finger or a reader.
  const fill = (el, key, make) => { const k = JSON.stringify([key, lang()]); if (keys.get(el) === k) return; keys.set(el, k); el.replaceChildren(...[make()].flat(3).filter(Boolean)); };
  const up = () => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
  const from = (d) => d && { id: d.id, q: d.q, text: plain(d.text), sources: d.sources };
  const begin = (q, o) => { mem.set('ask', ''); text.value = ''; text.blur(); up(); drive.ask(q, { name: app.pref().name || '', ...o }); };
  async function send() {
    await ear?.stop();
    const q = text.value.trim(); if (!q || go.disabled) return text.focus();
    begin(q, { only, before: from(drive.shown() && { ...drive.shown(), id: box.show }) });
  }
  const pick = (f) => { only = f; if ($('sheet').open) shut(); update(); if (!matchMedia('(pointer:coarse)').matches || f) text.focus(); };
  const fresh = () => { box.show = ''; box.run = null; only = null; update(); up(); text.focus({ preventScroll: true }); };
  const see = (id) => { box.show = id; box.run = null; only = get('asks', id)?.only || null; update(); up(); };

  // ---------- one file ----------
  function file(f) {
    const src = drive.shown()?.sources.find((x) => x.id === f.id);
    sheet(f.title, h('p.soft', null, about(f)), src?.quote && passage(src), f.opens === false && h('p', null, t('f_cant')),
      h('div.foot', null, f.url && h('a.go.quiet', { href: f.url, target: '_blank', rel: 'noopener' }, ic('out'), t('f_open')), f.opens !== false && h('button.go.red', { type: 'button', onclick: () => { if (!box.run) box.show = ''; pick(f); } }, t('f_onlyGo'))));
  }
  function find() {
    const inp = h('input.field', { id: 'ff-name', type: 'search', enterkeyhint: 'search', autocomplete: 'off' }), out = h('div', { 'aria-live': 'polite' }, box.recent?.length > 0 && rows(box.recent));
    const look = async (e) => {
      e.preventDefault(); const w = inp.value.trim(); if (!w) return inp.focus();
      out.replaceChildren(h('p.soft', null, t('f_s_find', { words: w })));
      try { const fs = await brain.namedFiles(w); out.replaceChildren(fs.length ? rows(fs) : h('p', null, t('f_find0'))); } catch (x) { out.replaceChildren(h('p.warn', { role: 'alert' }, brain.why(x, brain.GDRIVE))); }
    };
    sheet(t('f_one'), h('form.finder', { onsubmit: look }, field(t('f_findT'), inp), h('button.go', { type: 'submit' }, ic('search'), t('f_look'))), out); inp.focus();
  }
  const rows = (fs) => h('ul.flist', null, fs.map((f) => h('li', null, h('button', { type: 'button', onclick: () => file(f) }, ic('files'), h('span', null, h('b', null, f.title), h('small', null, about(f)))))));

  // ---------- the answer ----------
  const cite = (n) => h('button.cite', { type: 'button', 'aria-label': t('f_cite', { n }), onclick: () => { const li = src.querySelector(`[data-n="${n}"]`); if (!li) return; li.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); li.classList.remove('lit'); void li.offsetWidth; li.classList.add('lit'); } }, n);
  function prose(s, big) {
    const out = [], cut = (x) => x.replace(/((?:\[\d+\])+)([.,;:]+)/g, '$2$1').split(/(\[\d+\])/).filter(Boolean).map((y) => (/^\[\d+\]$/.test(y) ? cite(+y.slice(1, -1)) : y));
    let ul = null;
    for (const l of s.split('\n').map((x) => x.trim())) {
      if (!l) continue;
      const li = l.match(/^(?:[-•*]|\d+[.)])\s+(.*)/);
      if (li) { if (!ul) out.push(ul = h('ul.points')); ul.append(h('li', null, cut(li[1]))); } else { ul = null; out.push(h(big && !out.length ? 'p.say' : 'p', null, cut(l))); }
    }
    return h('div.answer', { lang: tongue(s) }, out);
  }
  const passage = (s) => h('p.passage', null, s.a, h('mark', null, s.quote), s.b);
  function working(r) {
    const step = { words: () => t('f_s_words'), find: () => t('f_s_find', { words: r.words.join(', ') }), read: () => (r.files.length === 1 ? t('f_s_read1', { title: short(r.files[0].title, 44) }) : t('f_s_read', { n: r.files.length })), write: () => t('f_s_write') }[r.step]?.();
    const again = () => begin(r.q, { only: r.only, before: r.before });
    return [r.before && h('p.soft', null, t('f_after', { q: short(r.before.q, 70) })), h('h2.q', null, r.q), r.found === 'no' && r.text && h('p.say', null, t('f_no')), r.text && prose(r.text, r.found !== 'no'),
      step && h('div.busy', null, wau('late', 40), h('span', null, step)), r.step === 'stopped' && h('p.soft', null, t('f_stopped')), r.err && h('p.warn', { role: 'alert' }, r.err),
      h('div.tools', null, step ? link('stop', t('stop'), () => { const q = r.q; drive.halt(); if (!box.run && !text.value) { text.value = q; mem.set('ask', q); } }) : [link('again', t('f_again'), again), link('plus', t('f_new'), fresh)])];
  }
  function done(d, id) {
    const no = d.found === 'no', tts = app.able()?.tts, words = plain(d.text), before = d.after && get('asks', d.after), names = d.sources.map((s) => s.title);
    const task = (x) => app.task({ title: x?.title || '', due: x?.due || null, note: short(words, 600), ...(d.sources[0]?.url && { link: { kind: 'file', app: 'Google Drive', url: d.sources[0].url, who: short(names[0], 40) } }) });
    const talk = () => { if (speaking) return app.able().tts.stop(); speaking = true; update(); tts.speak(words, { language: tongue(words) }).catch(() => {}).finally(() => { speaking = false; update(); }); };
    return [before && h('button.link', { type: 'button', onclick: () => see(d.after) }, ic('reply'), t('f_after', { q: short(before.q, 60) })), h('h2.q', null, d.q), no && h('p.say', null, t('f_no')),
      d.text ? prose(d.text, !no) : h('p', null, t('f_none')), d.found === 'part' && h('p.soft', null, t('f_part')), !no && !d.sources.length && h('p.warn', null, t('f_loose')), d.cut && h('p.soft', null, t('f_cut')),
      no && d.words.length > 0 && !d.only && h('p.soft', null, t('f_looked', { words: d.words.join(', ') })), d.long && (no || d.found === 'part') && h('p.soft', null, t('f_long')),
      d.found !== 'yes' && (d.only ? h('button.go', { type: 'button', onclick: () => { only = null; begin(d.q, {}); } }, ic('files'), t('f_onlyOff')) : d.try.length > 0 && h('button.go', { type: 'button', onclick: () => begin(d.q, { search: d.try, before: from(before && { ...before, id: d.after }) }) }, ic('search'), t('f_try', { words: d.try.join(', ') }))),
      d.task && h('div.offer', null, h('p', null, d.task.due ? t('f_date', { title: d.task.title, when: near(d.task.due) }) : d.task.title), h('button.pill', { type: 'button', onclick: () => task(d.task) }, ic('check'), t('makeTask'))),
      h('div.tools', null, tts && !no && link(speaking ? 'stop' : 'sound', t(speaking ? 'hush' : 'listen'), talk), !no && link('copy', t('f_copy'), () => navigator.clipboard.writeText(words).then(() => toast(t('copied')), () => {})),
        !no && link('notes', t('f_note'), () => { app.note(`${d.q}\n${words}${names.length ? `\n\n${t('f_src', { files: names.join(', ') })}` : ''}`); toast(t('f_noted')); }), !no && !d.task && link('check', t('makeTask'), () => task()))];
  }
  const after = (id) => h('div.tools', null, link('plus', t('f_new'), fresh), link('bin', t('f_del'), () => { const was = get('asks', id); del('asks', id); fresh(); toast(t('f_gone'), t('undo'), () => { put('asks', id, was); see(id); }); }));
  function sources(d) {
    const also = d.also.length > 0 && h('details.also', null, h('summary', null, t(d.also.length === 1 ? 'f_also1' : 'f_also', { n: d.also.length })), rows(d.also));
    return [d.sources.length > 0 && [h('h2', null, t(d.found === 'no' ? 'f_near' : 'f_from')), h('ol.srcs', null, d.sources.map((s, i) => h('li', { 'data-n': i + 1 }, h('span.num', { 'aria-hidden': 'true' }, i + 1), h('div', null, h('b', null, s.title), h('p.soft.small', null, about(s)),
      s.quote ? passage(s) : s.ok === false && h('p.warn', null, t('f_unsure')), s.url && h('a.link', { href: s.url, target: '_blank', rel: 'noopener', 'aria-label': `${t('f_open')}: ${s.title}` }, ic('out'), t('f_open'))))))], also];
  }

  // ---------- before the first question ----------
  const setup = (able) => h('div.setup', null, h('h2', null, t('f_setT')), h('p', null, t('f_setB')), h('button.go.red', { type: 'button', disabled: !able?.mcp || !able.claude, onclick: () => { app.pref({ files: true }); drive.recent(true); } }, t('f_setGo')), able && (!able.mcp || !able.claude) && (able.mcp ? h('p.warn', null, t('e_brain')) : stand()));
  function starts() {
    const f = only || box.recent?.[0], eg = [f && [t('f_egFile', { title: short(f.title.replace(/\.\w{2,5}$/, ''), 48) }), f], ...(only ? [] : ['f_eg1', 'f_eg2', 'f_eg3'].map((k) => [t(k)]))].filter(Boolean);
    return [h('h2', null, t('f_eg')), h('ul.egs', null, eg.map(([q, f]) => h('li', null, h('button', { type: 'button', onclick: () => { if (f) return begin(q, { only: f }); text.value = q; mem.set('ask', q); text.focus(); text.select(); } }, q))))];
  }
  const history = (all) => [h('h2', null, t('f_past')), h('ul.pasts', null, all.map((d) => h('li', null, h('button', { type: 'button', onclick: () => see(d.id) }, h('b', null, d.q), h('span', null, d.found === 'no' ? t('f_no') : short(plain(d.text).split('\n')[0], 110)), h('small', null, whenOf(new Date(d.at).toISOString()))))))];

  function update() {
    const able = app.able(), on = app.pref().files, r = box.run, d = r ? null : drive.shown(), home = !r && !d, id = box.show;
    if (on && able?.mcp && app.ready() && !box.err) drive.recent();
    if (able?.dictation && !ear) { mic.hidden = false; ear = dictate(able.dictation, mic, { add: (x) => { text.value = (text.value + ' ' + x).trim(); mem.set('ask', text.value); }, say: (x) => { heard.textContent = x; scope.hidden = !!(x || only); }, gone: () => { heard.textContent = ''; scope.hidden = !!only; } }); }
    grid.classList.toggle('home', home); grid.classList.toggle('pair', home ? drive.past().length > 0 : !!d && d.sources.length + d.also.length > 0);
    const closed = home && (!on || (able && !able.mcp)); form.parentNode.hidden = closed || (r && r.step !== 'error' && r.step !== 'stopped');
    text.placeholder = t(d ? 'f_more' : 'f_box'); text.setAttribute('aria-label', text.placeholder);
    go.disabled = !able?.claude || !able.mcp; stuck.textContent = able && !able.claude ? t('e_brain') : '';
    scope.hidden = !!(only || heard.textContent);
    fill(chip, only && [only.id, only.title], () => only && [h('span', null, h('small', null, t('f_only')), h('b', null, only.title)), h('button.round', { type: 'button', 'aria-label': t('f_onlyOff'), onclick: () => pick(null) }, ic('x'))]);
    const words = r ? (r.err ? '' : r.step === 'write' ? t('f_s_write') : r.step === 'words' ? t('f_s_words') : '') : d ? headline()[0] : ''; if (said.textContent !== words) said.textContent = words;
    fill(top, r ? ['r', r.q, r.step, r.words, r.files.length, r.text, r.found, r.err] : d ? ['d', id, d, speaking, !!able] : closed ? ['s', on, !!able, !able?.mcp, !able?.claude, app.ready()] : ['h', box.err, box.recent?.length], () => (r ? working(r) : d ? done(d, id) : closed ? (able && !app.ready() ? h('p.soft', null, t('loading')) : setup(able))
      : box.err ? [h('p.warn', { role: 'alert' }, box.err), link('again', t('m_retry'), () => drive.recent(true))] : box.recent && !box.recent.length ? h('p.soft', null, t('f_nofiles')) : null));
    fill(src, d ? [id, d.sources, d.also] : 0, () => d && sources(d));
    fill(low, d ? ['a', id] : home && !closed ? ['e', only?.id, box.recent?.[0]?.id] : 0, () => (d ? after(id) : home && !closed && starts()));
    const all = home && !closed ? drive.past().slice(0, 20) : []; fill(old, all.map((x) => [x.id, day(new Date(x.at)) === day()]), () => all.length > 0 && history(all));
    line(on, r, d);
  }
  // The clothesline shows the files in play: your latest ones, then the ones being read, then the ones that answered.
  function line(on, r, d) {
    // On a computer as many as fit; the phone's line is pulled along with a finger.
    const own = (box.recent || []).slice(0, innerWidth < 900 ? 8 : Math.max(2, Math.floor(($('sky').clientWidth - 2 * Math.max(56, (innerWidth - 1240) / 2 + 56) - 470) / 128))), used = d ? [...d.sources.map((s, i) => ({ ...s, n: i + 1 })), ...d.also.map((f) => ({ ...f, dim: true }))] : [];
    const items = r ? (r.files.length ? r.files.map((f, i) => ({ ...f, dim: ['read', 'find'].includes(r.step) && !f.read, n: r.order.indexOf(i + 1) + 1 || 0 })) : own.map((f) => ({ ...f, dim: true }))) : used.length ? used : own.map((f) => ({ ...f, on: f.id === only?.id }));
    drawLine($('sky'), items, { blank: on && !box.err && !(box.recent && !own.length) ? 4 : 3, label: t(r || used.length ? 'f_line' : 'f_on_recent'), onPick: file });
  }
  return update;
}
export const leave = () => { $('sky').querySelector('.ampai')?.remove(); };
