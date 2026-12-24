// The door: one password, under the same sky as the rest of Wau. Come in, and the kite goes up ahead of you.
import { t, lang, setLang } from '../js/i18n.js';
import { $, h, field } from '../js/ui.js';
import { drawSky, letGo, wau } from '../js/sky.js';
import { call } from './home.js';

const said = (e) => (e.code === 'wait' ? (e.s > 60 ? t('s_e_wait', { n: Math.ceil(e.s / 60) }) : t('s_e_wait1')) : t('s_e_' + (['wrong', 'short', 'long', 'easy', 'link', 'used', 'unset'].includes(e.code) ? e.code : 'off')));
// A password box with a button to look at what was typed.
export function secret(id, label, fresh, hint) {
  const box = h('input.field', { id, type: 'password', autocomplete: fresh ? 'new-password' : 'current-password', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', maxlength: 200, enterkeyhint: 'go', 'aria-describedby': hint && id + '-h' });
  const eye = h('button.link', { type: 'button', 'aria-pressed': 'false', onclick: () => { const on = box.type === 'password'; box.type = on ? 'text' : 'password'; eye.textContent = t(on ? 's_hide' : 's_show'); eye.setAttribute('aria-pressed', String(on)); box.focus(); } }, t('s_show'));
  return { box, row: h('div.secret', null, field(label, box), eye, hint && h('p.soft.small', { id: id + '-h' }, hint)) };
}
export const trouble = said;

// kind: new (a one-time link was opened), back (there is a password), shut (neither).
export const door = (kind, token) => new Promise((come) => {
  const body = document.body, sky = $('sky'); let first = kind === 'new', busy = false;
  body.classList.add('atdoor'); $('mark').replaceChildren(wau('late', 28));
  // As tall as the screen allows with the password still in view, and never too short for the kite.
  const scene = () => { const words = sky.querySelector('.hello'); sky.style.height = sky.clientWidth >= 900 ? '' : Math.max(innerHeight * 0.56, words.offsetTop + words.offsetHeight + 232) + 'px'; drawSky(sky, [], { door: true }); };
  const see = new ResizeObserver(scene), clock = setInterval(scene, 60000);
  function draw(error) {
    document.documentElement.lang = lang();
    $('langbtn').textContent = lang() === 'ms' ? 'EN' : 'BM'; $('langbtn').setAttribute('aria-label', `${$('langbtn').textContent}: ${t('switchTo')}`);
    $('langbtn').onclick = () => { setLang(lang() === 'ms' ? 'en' : 'ms'); draw(); };
    const k = kind === 'shut' ? 'shut' : first ? 'new' : 'back';
    $('hi').textContent = t('s_' + k); $('date').textContent = t(`s_${k}B`); $('nextup').textContent = '';
    const err = h('p.warn', { role: 'alert', hidden: !error }, error || '');
    if (kind === 'shut') { $('view').replaceChildren(h('div.gate', null, err, h('p.soft', null, t('s_lost')))); return scene(); }
    const { box, row } = secret('door-pass', t(first ? 's_passN' : 's_pass'), first, first && t('s_hint')), go = h('button.go.red.wide', { type: 'submit' }, t(first ? 's_start' : 's_in'));
    const form = h('form.gate', { onsubmit: async (e) => {
      e.preventDefault(); if (busy) return; if (!box.value) return box.focus();
      busy = true; err.hidden = true; go.disabled = true; go.textContent = t('s_wait');
      try {
        await call('POST', first ? '/claim' : '/enter', first ? { token, pass: box.value } : { pass: box.value });
        box.blur(); await letGo(sky, 'door'); clearInterval(clock); see.disconnect(); body.classList.remove('atdoor'); sky.style.height = ''; $('view').replaceChildren(); $('hi').textContent = $('date').textContent = ''; come();
      } catch (x) {
        busy = false;
        if (first && x.code === 'used') { first = false; return draw(said(x)); }
        go.disabled = false; go.textContent = t(first ? 's_start' : 's_in'); err.textContent = said(x); err.hidden = false; box.focus(); box.select();
        const kite = sky.querySelector('.kite[data-id=door]');
        if (kite && !matchMedia('(prefers-reduced-motion: reduce)').matches) kite.animate([{ transform: 'none' }, { transform: 'translate(-10px,16px) rotate(-9deg)' }, { transform: 'translate(8px,10px) rotate(7deg)' }, { transform: 'translate(-4px,4px) rotate(-3deg)' }, { transform: 'none' }], { duration: 620, easing: 'ease-out' });
      }
    } }, h('input', { type: 'text', name: 'username', autocomplete: 'username', value: 'wau', hidden: true, tabindex: -1 }), row, err, go, !first && h('p.soft.small', null, t('s_lost')));
    $('view').replaceChildren(form); scene(); if (matchMedia('(pointer:fine)').matches) box.focus();
  }
  draw(); see.observe(sky); document.fonts?.ready.then(scene);
});
