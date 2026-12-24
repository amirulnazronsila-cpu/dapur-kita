// Wau's own website begins here: first who you are, then the app itself.
import './words.js';
import { home, restore, call, keepUp } from './home.js';
import { door } from './door.js';
import * as parts from './parts.js';
import { iconUrl } from '../js/icon.js';

home.parts = parts;
// Opened from the Home Screen: Wau has the whole screen, and the phone's clock lies over its sky.
if (navigator.standalone) document.documentElement.classList.add('app');
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); home.install = e; home.onChange(); });
addEventListener('appinstalled', () => { home.install = null; home.onChange(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => { /* works without, only not offline */ });

// The picture an iPhone shows while Wau opens from the Home Screen. It has to be exactly as large as the screen, so it is drawn here, on the phone itself.
function curtain() {
  if (!/iPhone|iPad|Macintosh/.test(navigator.userAgent) || !navigator.maxTouchPoints || navigator.standalone) return;
  const k = devicePixelRatio, w = Math.min(screen.width, screen.height) * k, H = Math.max(screen.width, screen.height) * k, c = document.createElement('canvas'), x = c.getContext('2d'), im = new Image(), s = Math.round(w * 0.62);
  c.width = w; c.height = H; const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0868ab'); g.addColorStop(0.55, '#1f9fd1'); g.addColorStop(1, '#4bc0dc'); x.fillStyle = g; x.fillRect(0, 0, w, H);
  im.onload = () => { x.drawImage(im, (w - s) / 2, (H - s) / 2 - s * 0.08, s, s); const l = document.createElement('link'); l.rel = 'apple-touch-startup-image'; l.href = c.toDataURL('image/png'); document.head.append(l); };
  im.src = iconUrl({ size: s, bare: true });
}

// Everywhere else the bar around Wau, if there is one, takes the colour of the sky it stands on.
const sky = document.getElementById('sky'), bar = document.querySelector('meta[name=theme-color]');
new MutationObserver(() => { bar.content = getComputedStyle(sky).getPropertyValue(document.documentElement.classList.contains('app') ? '--zen' : '--a').trim() || bar.content; }).observe(sky, { attributes: true, attributeFilter: ['data-phase'] });

// Behind the phone's clock: the sky while it is in view, a plain strip of the same colour once the page has moved under it.
addEventListener('scroll', () => document.body.classList.toggle('away', scrollY > document.getElementById('sky').offsetHeight - 120), { passive: true });

const token = /^#mula=([\w-]{10,100})$/.exec(location.hash)?.[1];
if (token) history.replaceState(null, '', '/'); // not left behind in the address or the history
const open = async () => {
  if (restore() && !token) return true;
  for (let i = 0; ; i++) try {
    const d = await call('GET', '/door'); if (d.in) return true;
    await door(token ? 'new' : d.set ? 'back' : 'shut', token); return true;
  } catch (e) { if (i > 40) throw e; await new Promise((r) => setTimeout(r, Math.min(8, 1 + i) * 1000)); }
};
home.onDoor = () => location.replace('/'); // signed out from somewhere else
open().then(() => import('../js/app.js')).then(() => { keepUp(); try { curtain(); } catch { /* only a picture */ } });
