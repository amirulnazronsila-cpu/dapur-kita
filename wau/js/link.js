// When Wau cannot reach Claude: say so plainly, connect again, and keep a short note of what answered, so the cause can be found without guessing.
// The note holds only which services answered, how fast, and what mended it. No names, no words, nothing of the person's own.
import { state, asked, hooks, put } from './store.js';
import { pc } from './desk.js';
import { t } from './i18n.js';
import { h, ic, link, mem, toast } from './ui.js';
import { wau } from './sky.js';

const kept = { get(k) { try { return JSON.parse(localStorage.getItem('wau.' + k) || 'null'); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem('wau.' + k) : localStorage.setItem('wau.' + k, JSON.stringify(v)); } catch { /* fine */ } } };
export const inside = () => !!window.claude?.use;
const spot = () => t(pc.here ? 'j_pc' : 'j_dev');
let going = false, joined = false, met = false, redraw = () => {};
const rest = () => { if (joined && met) mem.set('again', ''); }; // everything answers: the next trouble starts afresh

const NAMES = ['db', 'user', 'sample', 'mcp', 'desktop'];
const seen = () => ({ app: pc.here, asked: Object.fromEntries(NAMES.filter((k) => asked[k]).map((k) => [k, asked[k]])) }), note = () => { if (state.cut) kept.set('cut', { ...kept.get('cut'), ...seen() }); };
// Told each time Claude and the connectors have been asked for. The second time without an answer is worth writing down.
export const heard = (ok, times) => { met = ok; note(); rest(); if (!ok && times === 2 && inside() && state.mode === 'cloud') put('prefs', 'link', { ...seen(), how: 'half', at: Date.now() }); };

// A window that was cut off stays cut off until its page is opened anew, so connecting again means opening the page again.
function again(how) {
  going = true; note(); mem.set('again', how); redraw();
  setTimeout(() => location.reload(), how === 'press' ? 500 : 0);
  setTimeout(() => { going = false; redraw(); }, 8000); // still here: the window did not let the page open again
}
export function start(paint, meet) {
  redraw = paint;
  let touched = false; for (const k of ['pointerdown', 'keydown']) addEventListener(k, () => { touched = true; }, { once: true, capture: true });
  hooks.cut = () => {
    const was = kept.get('cut'); kept.set('cut', { n: (was?.n || 0) + 1, at: Date.now() }); note();
    if (!kept.get('heals')) return;
    // Opening the page again mended it before on this computer, so do it once without asking. Never twice in a row.
    if (mem.get('again') || performance.getEntriesByType('navigation')[0]?.type === 'reload') return kept.set('heals', null);
    setTimeout(() => { if (touched || !state.cut) return; mem.set('again', 'self'); if (mem.get('again') === 'self') again('self'); }, 1200);
  };
  hooks.back = (n, same) => {
    const was = kept.get('cut'), how = same ? 'wait' : mem.get('again') || 'open'; joined = true; rest(); going = false;
    if (was) { put('prefs', 'link', { ...was, app: pc.here, how, back: Date.now() }); kept.set('cut', null); if (how === 'press' || how === 'self') kept.set('heals', 1); }
    if (n) toast(t(n === 1 ? 'j_moved1' : 'j_moved', { n, d: spot() })); else if (was && how !== 'open') toast(t('j_back'));
    if (same) meet(); paint();
  };
}

const press = () => again('press');
const button = () => h('button.go.red', { type: 'button', onclick: press, disabled: going }, ic('again'), t(going ? 'j_going' : 'j_go'));
// A kite whose string has come off its peg. Pressing the button ties it again.
const STRING = '<path class="line" d="M83 62C86 82 64 84 62 101"/><path class="line" d="M25 119C24 109 34 108 36 98"/><path class="tie" pathLength="1" d="M62 101C59 118 40 84 36 98"/><path class="peg" d="M25 113v17"/>';
function loose() {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 128 132'); s.innerHTML = STRING;
  return h('div.loose', { 'aria-hidden': 'true' }, h('div.rig', null, s, wau('me', 58)));
}
const word = (k) => { const a = asked[k]; return !a ? ['soft', 'j_wait'] : a.ok ? ['ok', 'j_yes'] : a.ms > 8000 ? ['no', 'j_quiet'] : ['no', 'j_none']; };
const answers = () => h('ul.conn', null, [['db', 'c_store'], ['user', 'j_acc'], ['sample', 'c_brain'], ['mcp', 'j_mail'], pc.here && ['desktop', 'j_app']].filter(Boolean).map(([k, l]) => { const [c, w] = word(k); return h('li', null, h('span', null, t(l)), h('span', { class: c === 'no' ? 'nil' : c }, t(w))); }));

// The whole story, on the first screen.
export function apart() {
  if (!inside()) return h('p.soft', null, t('deviceOnly'));
  const hard = !!mem.get('again') && !going, steps = pc.here ? ['j_a1', 'j_a2', 'j_a3'] : ['j_w1', 'j_w2'];
  return h('section.apart', { class: going ? 'going' : '', 'aria-label': t('j_T') }, loose(), h('div.why', null, h('h2', null, t('j_T')), h('p', null, t(state.mode === 'cloud' ? 'j_brain' : 'j_alone', { d: spot() })), !hard && button()),
    hard && h('div.hard', null, h('h3', null, t('j_still')), h('ol.steps', null, steps.map((k, i) => h('li', null, h('i', { 'aria-hidden': 'true' }, i + 1), h('p', null, t(k))))), button(), h('h3', null, t('j_what')), answers(), h('p.soft', null, t('j_show'))));
}
// One line and the button, everywhere else.
const line = (text, bad) => h('div.apart.slim', { class: bad ? 'bad' : '' }, h('p', null, text), link('again', t(going ? 'j_going' : 'j_go'), press));
export const strip = (k) => line(k ? t(k) : t('j_short', { d: spot() }), !!k);
export const stand = () => (inside() ? line(t('j_err')) : h('p.warn', null, t('deviceOnly')));
