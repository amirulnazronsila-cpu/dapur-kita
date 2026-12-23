// Small tools every screen uses: making elements, icons, the message at the bottom, the sheet.
import { t, lang } from './i18n.js';

export const $ = (id) => document.getElementById(id);
export function h(tag, props, ...kids) {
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
  week: '<path d="M3.5 5.5h17v15h-17zM3.5 10h17M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2M7.5 17.3h2M11 17.3h2"/>',
  check: '<path d="M4.5 12.8l4.8 4.7L19.5 7"/>', bell: '<path d="M6 16.8V11a6 6 0 0 1 12 0v5.8l1.6 1.7H4.4zM10 21h4M12 5V3"/>', chat: '<path d="M4 5h16v11.5h-8.4L7 20.5v-4H4z"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>', out: '<path d="M9 5H5v14h14v-4M13 5h6v6M19 5l-9 9"/>',
  pen: '<path d="M4.6 19.4l1.1-4.3L16.2 4.6a1.7 1.7 0 0 1 2.4 0l.8.8a1.7 1.7 0 0 1 0 2.4L8.9 18.3zM14.2 6.6l3.2 3.2"/>', mail: '<path d="M3.5 5.8h17v12.8h-17zM4 6.6l8 6.4 8-6.4"/>', box: '<path d="M3.5 4.8h17V9h-17zM5.2 9v10.2h13.6V9M9.8 12.8h4.4"/>', files: '<path d="M18.5 10V7.2L14.8 3.5H5v17h5.2M8.3 8.3h5.4M8.3 12h2.4"/><circle cx="15.6" cy="15.8" r="3.7"/><path d="M18.4 18.6l2.6 2.6"/>', search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="M15.6 15.6l4.9 4.9"/>', copy: '<path d="M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4"/>', bin: '<path d="M4.5 7h15M9.5 7V4.3h5V7M6.4 7l1 12.7h9.2l1-12.7M10.3 10.8v5.4M13.7 10.8v5.4"/>',
};
export const ic = (n) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = IC[n]; return s; };
export const link = (icon, text, onclick) => h('button.link', { type: 'button', onclick }, icon && ic(icon), text);
export const seg = (opts, val, on, label) => { const el = h('div.seg', { role: 'group', 'aria-label': label }); const draw = (v) => el.replaceChildren(...opts.map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(k === v), onclick: () => { draw(k); on(k); } }, l))); draw(val); return el; };
// Draw a part of a screen again only when what it shows has changed, so nothing moves under a finger or a reader.
export const painter = () => { const keys = new Map(); return (el, key, make) => { const k = JSON.stringify([key, lang()]); if (keys.get(el) === k) return false; keys.set(el, k); el.replaceChildren(...[make()].flat(3).filter(Boolean)); return true; }; };
export const field = (label, input) => h('label.f', null, label, input);
export const mem = { get(k) { try { return sessionStorage.getItem('wau.' + k) || ''; } catch { return ''; } }, set(k, v) { try { v ? sessionStorage.setItem('wau.' + k, v) : sessionStorage.removeItem('wau.' + k); } catch { /* fine */ } } };

// Voice typing, where Claude allows it. One box listens at a time.
let ear = null;
export function dictate(dict, btn, { add, say, gone }) {
  let live = false, offs = [];
  const me = { off() { offs.forEach((f) => f()); offs = []; if (live) dict.stop(); live = false; }, stop: () => live && dict.stop() };
  const show = (on) => { live = on; btn.classList.toggle('live', on); btn.setAttribute('aria-label', t(on ? 'micOn' : 'mic')); };
  btn.onclick = () => {
    if (live) return dict.stop();
    if (ear !== me) ear?.off(); ear = me; offs.forEach((f) => f());
    offs = [dict.onFinal(({ text }) => { add(text); say(t('micOn')); }), dict.onPartial(({ text }) => text && say(text)), dict.onState(({ state: s, reason }) => {
      show(s === 'listening' || s === 'starting'); if (s === 'listening') say(t('micOn'));
      if (s === 'idle') { say(''); if (reason === 'unavailable' && lang() === 'ms') mem.set('nomsdict', '1'); else if (['not_granted', 'unavailable'].includes(reason)) { btn.hidden = true; gone?.(); } }
    })];
    dict.start(lang() === 'ms' && !mem.get('nomsdict') ? { language: 'ms' } : {}).catch(() => {});
  };
  return me;
}

let toastT;
export function toast(text, act, onAct) {
  clearTimeout(toastT);
  const host = $('sheet').open ? $('sheet') : document.body;
  const box = $('toast'); if (box.parentNode !== host) host.append(box);
  const off = () => box.replaceChildren();
  box.replaceChildren(h('div', null, h('span', null, text), act && h('button', { type: 'button', onclick: () => { off(); onAct(); } }, act)));
  toastT = setTimeout(off, act ? 6000 : 3200);
}

// ---------- sheets ----------
let onClose = null;
export const whenShut = (f) => { onClose = f; }; // tidy up when the sheet closes
export function sheet(title, ...body) {
  const d = $('sheet'); onClose?.(); onClose = null;
  if ($('toast').parentNode === d) document.body.append($('toast'));
  d.replaceChildren(h('div.shead', null, h('h2', { id: 'sht' }, title), h('button.round', { type: 'button', 'aria-label': t('close'), onclick: () => d.close() }, ic('x'))), h('div.sbody', { tabindex: -1 }, ...body));
  d.setAttribute('aria-labelledby', 'sht');
  if (!d.open) d.showModal();
  return d.querySelector('.sbody');
}
export const shut = () => $('sheet').close();
$('sheet').addEventListener('close', () => { onClose?.(); onClose = null; if ($('toast').parentNode !== document.body) document.body.append($('toast')); $('sheet').replaceChildren(); });
$('sheet').addEventListener('click', (e) => { if (e.target === $('sheet')) shut(); });
