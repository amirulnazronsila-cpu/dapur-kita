// Wau on the Home Screen or the taskbar: a small guide that knows which device it is on, and says plainly what each way gives.
import { t } from './i18n.js';
import { h, ic, seg, link, toast, sheet } from './ui.js';
import { pc, install } from './desk.js';
import { iconUrl, iconPng } from './icon.js';
import { own } from './store.js';

const phone = () => /iPhone|iPad|iPod|Android/.test(navigator.userAgent) || (matchMedia('(pointer:coarse)').matches && (innerWidth < 700 || /Macintosh/.test(navigator.userAgent)));
const app = () => pc.here || !!navigator.standalone || ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'].some((m) => matchMedia(`(display-mode: ${m})`).matches);
const kept = (v) => { try { if (v) localStorage.setItem('wau.placed', v); return localStorage.getItem('wau.placed'); } catch { return 'x'; } };
// Wau's own address: this page is served under the number that also ends its link. '' where that cannot be told.
export function address(host = location.hostname) { if (own) return location.origin; const id = /^([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\./.exec(host)?.[1]; return id ? `https://claude.ai/artifact/${id}` : ''; }
export const icon = (size, cls = '') => h('img', { class: `appicon ${cls}`, src: iconUrl({ size, tiny: size < 40 }), width: size, height: size, alt: '' });

// What it will look like: Wau among the other apps, on a phone or on the taskbar.
const scene = (kind) => h('div.shelf', { class: kind, 'aria-hidden': 'true' }, kind === 'phone' ? h('div.grid', null, [0, 1, 2, 3, 4, 5, 6, 7].map((n) => (n === 5 ? h('span.me', null, icon(58), h('b', null, 'Wau')) : h('span', null, h('i'))))) : h('div.taskbar', null, h('i'), h('i'), icon(44), h('i'), h('i')));
const step = (n, ...body) => h('li', null, h('i', { 'aria-hidden': 'true' }, n), h('div', null, ...body));
const copy = () => { const a = address(); if (!a) return h('p.soft.small', null, t('h_linkNo')); const box = h('input.field.addr', { readonly: true, value: a, 'aria-label': t('h_link'), onclick: (e) => e.currentTarget.select() });
  return h('div.copyrow', null, box, h('button.go.quiet', { type: 'button', onclick: () => { const by = () => { box.focus(); box.select(); toast(t('h_linkHand')); }; navigator.clipboard?.writeText ? navigator.clipboard.writeText(a).then(() => toast(t('copied')), by) : by(); } }, ic('copy'), t('h_copy'))); };

// On its own website there is one way for each, and nothing of anybody else's stays on the screen.
function ownPhone() {
  const inside = app(), here = phone() && !inside;
  return [scene('phone'), inside && phone() ? h('section', null, h('h3', null, t('s_hIn')))
    : h('section', null, h('h3', null, t('s_hT')), h('p.soft', null, t('s_hB')), h('ol.steps', null, ...[!here && [t('s_h1'), copy()], [t('h_f2')], [t('s_h3')], [t('s_h4')]].filter(Boolean).map(([s, more], i) => step(i + 1, h('p', null, s), more))))];
}
function ownPc(again) {
  const get = async () => { const e = own.install; own.install = null; await e.prompt(); await e.userChoice.catch(() => {}); again(); };
  return [scene('pc'), app() && !phone() ? h('section', null, h('h3', null, t('s_hIn')), h('p.soft', null, t('s_pWa')))
    : h('section', null, h('h3', null, t('h_pcT')), h('p.soft', null, t('s_pB')), own.install ? h('button.go.red', { type: 'button', onclick: get }, t('d_go')) : h('ol.steps', null, step(1, h('p', null, t('s_p1')), copy()), step(2, h('p', null, t('s_p2')))), h('p.soft.small', null, t('s_pWa')))];
}
function onPhone() {
  const big = h('img', { class: 'appicon keep', width: 116, height: 116, alt: t('h_iconAlt'), src: iconUrl({ size: 512 }) }); iconPng(1024).then((u) => { if (u) big.src = u; }); // a real picture file, so a long press can save it
  return [scene('phone'),
    h('section', null, h('h3', null, t('h_full')), h('p.soft', null, t('h_fullB')), h('ol.steps', null, step(1, h('p', null, t('h_f1')), copy()), step(2, h('p', null, t('h_f2'))), step(3, h('p', null, t('h_f3'))))),
    h('section', null, h('h3', null, t('h_own')), h('p.soft', null, t('h_ownB')), h('ol.steps', null, step(1, h('p', null, t('h_o1')), big), step(2, h('p', null, t('h_o2')), copy()), step(3, h('p', null, t('h_o3'))), step(4, h('p', null, t('h_o4')))))];
}
function onPc(again) {
  const can = ['available', 'installed'].includes(pc.install), get = async () => { try { const r = await install(); if (['unavailable', 'failed'].includes(r?.state || r)) toast(t('d_no')); } catch { toast(t('d_no')); } again(); };
  return [scene('pc'), pc.here ? h('section', null, h('h3', null, t('h_inT')), h('p', null, t('h_inB')))
    : h('section', null, h('h3', null, t('h_pcT')), h('p.soft', null, t('h_pcB')), can ? h('button.go.red', { type: 'button', onclick: get }, t(pc.install === 'installed' ? 'd_open' : 'd_go')) : h('ol.steps', null, step(1, h('p', null, t('h_p1'))), step(2, h('p', null, t('h_p2'))), step(3, h('p', null, t('h_p3'))))),
    !pc.here && h('section', null, h('h3', null, t('h_webT')), h('p.soft', null, t('h_webB')), copy())];
}
export function openPlace(which = phone() ? 'phone' : 'pc') {
  const box = h('div.place'), draw = (k) => { const again = () => box.isConnected && draw(k); box.replaceChildren(...(k === 'phone' ? (own ? ownPhone() : onPhone()) : own ? ownPc(again) : onPc(again)).filter(Boolean)); };
  kept('seen'); draw(which); sheet(t('h_T'), seg([['phone', 'iPhone'], ['pc', 'Windows']], which, draw, t('h_T')), box);
}
// On the Today page, until it has been looked at or waved away. Never where Wau already runs as an app.
export function placeCard(done) {
  if (app() || !pc.known || kept()) return null;
  return h('div.placecard', null, icon(60), h('div', null, h('b', null, t('h_T')), h('p', null, t(phone() ? 'h_ask' : 'h_askPc'))), h('div.acts', null, h('button.pill.on', { type: 'button', onclick: () => { openPlace(); done(); } }, t('h_show')), h('button.pill.bare', { type: 'button', onclick: () => { kept('no'); done(); } }, t('h_no'))));
}
export const placeRow = () => h('button.placerow', { type: 'button', onclick: () => openPlace() }, icon(48), h('span', null, h('b', null, t('h_T')), h('small', null, t(pc.here ? 'h_rowPhone' : 'h_row'))));
