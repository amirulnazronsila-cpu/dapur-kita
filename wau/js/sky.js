// The day as a sky. Left is 6 am, right is midnight. The sun (or moon) and the person holding the strings stand at now;
// every timed thing is a wau at its hour.
import { t } from './i18n.js';
import { hours, part } from './when.js';

const NS = 'http://www.w3.org/2000/svg';
const S = (n, a = {}, ...kids) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); e.append(...kids); return e; };
const FROM = 6, SPAN = 18;
const dial = (hm) => `${+hm.slice(0, 2) % 12 || 12}:${hm.slice(3)}`;

// Paper colours: [wing, cut-out, ink line]
const PAPER = { work: ['#0f8096', '#8fe0e2', '#07404e'], me: ['#f0a11f', '#fff0b8', '#7c4300'], cal: ['#c93a86', '#ffc4e2', '#5f0f3c'], late: ['#d0213f', '#ffb9b0', '#5c0718'] };

// A wau bulan: humming bow on top, one broad leaf-shaped wing, and the crescent moon it is named for.
// Small ones carry fewer paper-cut petals so they stay clear.
export function wau(kind, size) {
  const [a, b, c] = PAPER[kind] || PAPER.me, fine = size > 34;
  const s = S('svg', { viewBox: '0 0 100 112', width: size, height: size * 1.12, class: 'wau', 'aria-hidden': 'true' });
  const body = S('g', { fill: a, stroke: '#fff', 'stroke-width': fine ? 3.2 : 0, 'stroke-linejoin': 'round', 'paint-order': 'stroke' });
  body.append(
    S('path', { d: 'M16.2 56 A37 37 0 1 0 83.8 56 A33.9 33.9 0 0 1 16.2 56Z' }),
    S('path', { d: 'M50 52 C54.5 66 54.5 78 50 90 C45.5 78 45.5 66 50 52Z' }),
    S('path', { d: 'M1.5 41 C12 20 35 14 50 21.5 C65 14 88 20 98.5 41 C88 61 66 64 50 57 C34 64 12 61 1.5 41Z' }),
    S('path', { d: 'M50 3 C58 10 58 18 50 27 C42 18 42 10 50 3Z' }));
  const cut = S('g', { fill: b });
  const leaf = (x, y, len, wide, deg) => cut.append(S('path', { d: `M0 0 C${len * 0.3} ${-wide} ${len * 0.75} ${-wide * 0.8} ${len} 0 C${len * 0.75} ${wide * 0.8} ${len * 0.3} ${wide} 0 0Z`, transform: `translate(${x} ${y}) rotate(${deg})` }));
  for (const m of [1, -1]) {
    // Wing: petals run out from the flower at its heart to the tips.
    const at = (x) => 50 + m * x, turn = (d) => (m > 0 ? d : 180 - d);
    leaf(at(9), 37.5, 17, 5.4, turn(-30)); leaf(at(9), 43, 17, 5.4, turn(26));
    leaf(at(23), 36.5, 14.5, 4.6, turn(-17)); leaf(at(23), 45, 14.5, 4.6, turn(15)); leaf(at(35.5), 41, 9.5, 3, turn(0));
    // Moon: petals fan around the curve.
    for (const deg of fine ? [20, 40, 59] : [32]) {
      const r = (deg * Math.PI) / 180, inn = -17.9 * Math.cos(r) + Math.sqrt((17.9 * Math.cos(r)) ** 2 + 828), k = inn + 2.6;
      leaf(at(Math.sin(r) * k), 71 + Math.cos(r) * k, 34.6 - k, fine ? 3.7 : 5, turn(90 - deg));
    }
  }
  cut.append(S('circle', { cx: 50, cy: 40, r: 6 }));
  s.append(S('path', { d: 'M13 20 Q50 -14 87 20', fill: 'none', class: 'bow', style: `--bw:${c}`, 'stroke-width': 2.8, 'stroke-linecap': 'round' }), S('path', { d: 'M13 20 H87', class: 'bow', style: `--bw:${c}`, 'stroke-width': 1, opacity: 0.6 }), body, cut,
    S('path', { d: 'M50 6 V106', stroke: c, 'stroke-width': fine ? 1.9 : 2.6, 'stroke-linecap': 'round' }), S('circle', { cx: 50, cy: 40, r: 2.6, fill: c }));
  return s;
}

// Limestone hills: steep, round-shouldered, overlapping.
function karst(w, base, list) {
  let d = `M0 ${base + 60} V${base}`;
  for (const [x, half, h] of list) {
    const X = x * w, H = half;
    d += ` L${X - H} ${base} C${X - H * 0.72} ${base - h * 0.55} ${X - H * 0.62} ${base - h * 0.98} ${X - H * 0.12} ${base - h} C${X + H * 0.42} ${base - h * 1.03} ${X + H * 0.62} ${base - h * 0.5} ${X + H} ${base}`;
  }
  return d + ` L${w} ${base} V${base + 60} Z`;
}
function palm(x, y, h, lean, fill) {
  const g = S('g', { fill, stroke: fill });
  const tx = x + lean, ty = y - h;
  g.append(S('path', { d: `M${x} ${y} Q${x + lean * 0.15} ${y - h * 0.6} ${tx} ${ty}`, fill: 'none', 'stroke-width': Math.max(2.4, h / 22), 'stroke-linecap': 'round' }));
  for (const [dx, dy, s] of [[-30, 6, 12], [-26, -9, 13], [-11, -20, 9], [12, -20, 9], [27, -8, 13], [30, 8, 12], [-19, 19, 7], [19, 20, 7]]) {
    const k = h / 76, X = tx + dx * k, Y = ty + dy * k;
    g.append(S('path', { d: `M${tx} ${ty} Q${tx + dx * k * 0.5} ${ty + dy * k * 0.5 - s * k} ${X} ${Y} Q${tx + dx * k * 0.5} ${ty + dy * k * 0.5 - s * k * 0.25} ${tx} ${ty}Z`, 'stroke-width': 0.8 }));
  }
  for (const [a, b] of [[-3, 3], [3, 4], [0, 6]]) g.append(S('circle', { cx: tx + a, cy: ty + b, r: 2.3, stroke: 'none' }));
  return g;
}
// A kampung house on stilts, one lit window after dark.
function house(x, y, k) {
  const g = S('g', { transform: `translate(${x} ${y}) scale(${k})` });
  g.append(
    S('path', { d: 'M8 0 V-15 M26 0 V-15 M46 0 V-15 M66 0 V-15', stroke: 'var(--wood)', 'stroke-width': 3 }),
    S('path', { d: 'M3 -14 H71 V-34 H3Z', fill: 'var(--wall)' }), S('path', { d: 'M-5 -33 L16 -60 H58 L79 -33Z', fill: 'var(--roof)' }), S('path', { d: 'M13 -60 L10 -65 H64 L61 -60Z', fill: 'var(--roof)' }),
    S('path', { d: 'M12 -30 H24 V-19 H12Z M50 -30 H62 V-19 H50Z', fill: 'var(--lamp)' }), S('path', { d: 'M32 -30 H42 V-14 H32Z', fill: 'var(--wood)' }),
    S('path', { d: 'M30 0 L34 -14 M44 0 L41 -14 M31 -4 H43.4 M32.3 -9 H42.2', stroke: 'var(--wood)', 'stroke-width': 2 }));
  return g;
}

// The person on the ground, about 36 high, arms as given.
const person = (arms, a = {}) => S('g', { ...a, 'stroke-linecap': 'round', fill: 'none' },
  S('path', { d: 'M-2.4 -11 L-3 0 M2.4 -11 L3 0', stroke: 'var(--legs)', 'stroke-width': 3.6 }), S('path', { d: arms, stroke: '#b9794d', 'stroke-width': 2.5 }),
  S('path', { d: 'M-4.6 -24 Q0 -26 4.6 -24 L5 -10.5 H-5Z', fill: '#d0213f', stroke: '#d0213f', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }), S('circle', { cx: 0, cy: -30, r: 4.5, fill: '#b9794d' }), S('path', { d: 'M-4.9 -29.5 A4.9 4.9 0 0 1 4.4 -32.2 Q0 -32.5 -2.4 -28 Q-3.6 -26.6 -4.9 -29.5Z', fill: 'var(--hair)' }));

const sideOf = (host) => parseFloat(getComputedStyle(host.querySelector('.hello')).paddingLeft) || 20;
export function drawSky(host, items, { slim = false, yard = false, onPick, now = new Date() } = {}) {
  const w = host.clientWidth || 390, H = host.clientHeight || 380, hour = now.getHours() + now.getMinutes() / 60, phase = part(hour);
  host.dataset.phase = phase;
  const wide = w >= 900, pad = wide ? 56 : 24, rule = yard ? 62 : slim ? 0 : 34, base = H - rule - (slim ? 8 : 26); // the yard is a small sky with room on the ground for the letters
  const X = (h) => pad + ((Math.min(24, Math.max(FROM, h)) - FROM) / SPAN) * (w - pad * 2);
  const old = host.querySelector('.scene'); const scene = document.createElement('div'); scene.className = 'scene';
  const svg = S('svg', { viewBox: `0 0 ${w} ${H}`, width: w, height: H, 'aria-hidden': 'true' });
  // Kites keep clear of the words: these are the boxes the greeting takes up.
  const words = slim ? [] : [...host.querySelectorAll('.hello > *')].filter((e) => e.textContent).map((e) => { const g = document.createRange(); g.selectNodeContents(e); const a = g.getBoundingClientRect(), o = host.getBoundingClientRect(); return { r: a.right - o.left + 14, b: a.bottom - o.top + 4 }; });
  const topY = slim ? 26 : wide ? 82 : Math.max(168, ...words.map((x) => x.b));

  if (phase === 'night' || phase === 'dawn') {
    const stars = S('g', { fill: '#fff' });
    for (let i = 0; i < w / 14; i++) { const a = (i * 137.5) % 360, x = ((i * 0.6180339) % 1) * w, y = ((i * 0.7548776) % 1) * (base - 40); stars.append(S('circle', { cx: x, cy: y, r: 0.6 + (a % 10) / 10, opacity: (phase === 'dawn' ? 0.25 : 0.4) + (a % 7) / 14 })); }
    svg.append(stars);
  }
  // Sun from 7.00 to 19.15, moon for the rest.
  const nx = X(hour), dayFrac = (hour - 7) / 12.25, sun = dayFrac > 0 && dayFrac < 1;
  const lift = sun ? Math.sin(Math.PI * dayFrac) : 0.8;
  const R = slim ? 20 : wide ? 34 : 28, sunTop = yard === 'week' && !wide ? 178 : yard ? (wide ? 74 : 122) : slim ? 44 : wide ? 190 : topY + R * 1.75 - 8, cy = base - 26 - lift * (base - 26 - sunTop - 8), cx = yard === 'week' ? Math.max(wide ? sideOf(host) + 390 : pad + 24, Math.min(nx, wide ? w - sideOf(host) - 380 : w * 0.5)) : slim ? w * (0.56 + 0.3 * Math.max(0, Math.min(1, (hour - FROM) / SPAN))) : Math.min(w - pad - 20, Math.max(pad + 24, nx)); // on the week, clear of the words and the coconut palm
  if (sun) svg.append(S('circle', { cx, cy, r: R * 1.75, fill: 'var(--glow)', opacity: 0.35 }), S('circle', { cx, cy, r: R, fill: 'var(--sun)' }));
  else svg.append(S('circle', { cx, cy, r: R * 1.6, fill: 'var(--glow)', opacity: 0.18 }), S('path', { d: `M${cx + R * 0.3} ${cy - R} A${R} ${R} 0 1 0 ${cx + R} ${cy + R * 0.3} A${R * 0.8} ${R * 0.8} 0 1 1 ${cx + R * 0.3} ${cy - R}Z`, fill: 'var(--sun)' }));

  const k = yard ? (wide ? 1 : 0.8) : slim ? (wide ? 0.54 : 0.62) : wide ? 1.15 : 0.8;
  svg.append(
    S('path', { d: karst(w, base, [[0.05, 70 * k, 74 * k], [0.2, 54 * k, 100 * k], [0.33, 60 * k, 62 * k], [0.62, 72 * k, 88 * k], [0.75, 50 * k, 116 * k], [0.93, 80 * k, 78 * k]]), fill: 'var(--far)' }),
    S('path', { d: karst(w, base - 5, [[-0.01, 60 * k, 60 * k], [0.13, 52 * k, 44 * k], [0.45, 90 * k, 34 * k], [0.69, 56 * k, 58 * k], [0.86, 60 * k, 40 * k], [1.02, 70 * k, 66 * k]]), fill: 'var(--mid)' }));
  const gy = base + (slim ? 2 : 6);
  svg.append(S('path', { d: `M0 ${gy + 2} Q${w * 0.2} ${gy - 9} ${w * 0.46} ${gy + 1} T${w} ${gy - 3} V${H} H0Z`, fill: 'var(--land)' }));
  if (!slim) {
    // The house stands on whichever side the person is not.
    const hx = w * (hour < 12.5 ? (wide ? 0.79 : 0.6) : wide ? 0.115 : 0.075);
    svg.append(palm(hx - (wide ? 16 : 10), gy, wide ? 84 : 58, -12, 'var(--leaf)'), house(hx, gy + 3, wide ? 1 : 0.72), palm(w * 0.9, gy, wide ? 104 : 74, 14, 'var(--leaf)'), palm(w * 0.955, gy + 2, wide ? 72 : 50, -9, 'var(--leaf)'));
    if (wide) svg.append(palm(w * 0.565, gy + 1, 58, 8, 'var(--leaf)'));
  } else if (yard) { if (wide && !(yard === 'week' && w < 1180)) svg.append(yard === 'chats' ? '' : palm(w * 0.075, gy, 84, -12, 'var(--leaf)'), house(w * 0.095, gy + 3, 0.95), yard === 'week' ? '' : palm(w * 0.355, gy + 1, 62, 9, 'var(--leaf)')); } else svg.append(palm(w * 0.93, gy + 2, 46, 10, 'var(--leaf)'), palm(w * 0.9, gy + 2, 32, -7, 'var(--leaf)'));

  if (slim) { scene.append(svg); old ? old.replaceWith(scene) : host.prepend(scene); return; }

  // Hours along the ground
  for (const h of [6, 9, 12, 15, 18, 21]) {
    svg.append(S('path', { d: `M${X(h)} ${H - rule + 1} v5`, stroke: '#fff', 'stroke-width': 1.5, opacity: 0.7 }));
    const tx = S('text', { x: X(h), y: H - 11, 'text-anchor': 'middle', class: 'hr' });
    tx.textContent = `${h % 12 || 12} ${t(h < 12 ? 'h_am' : h < 14 ? 'h_noon' : h < 19 ? 'h_pm' : 'h_nt')}`; svg.append(tx);
  }

  // Place the wau: each in the first row with room, nudged right only when every row is full.
  const size = wide ? 68 : 50, unit = wide ? 150 : 54, rowH = size * 1.12 + (wide ? 66 : 31), rows = Math.max(1, Math.floor((base - (wide ? 40 : 22) - topY) / rowH)), ends = Array(rows).fill(-99);
  for (let q = 0; q < rows; q++) for (const x of words) if (wide && x.b > topY + q * rowH) ends[q] = Math.max(ends[q], x.r);
  const kites = document.createElement('div'); kites.className = 'kites';
  const strings = S('g', { fill: 'none', stroke: 'var(--string)', 'stroke-width': 1.1 });
  const hand = [Math.min(w - pad, Math.max(pad + 4, nx)) + 7, gy + 3 - 33.5 * (wide ? 1.2 : 1.05)];
  let extra = 0;
  const tie = (x, y) => strings.append(S('path', { d: `M${hand[0]} ${hand[1]} Q${hand[0] * 0.55 + x * 0.45} ${Math.max(hand[1] - 6, y + (hand[1] - y) * 0.8)} ${x} ${y}` }));
  const timed = items.filter((x) => x.time).sort((a, b) => a.time.localeCompare(b.time));
  timed.forEach((it, i) => {
    const want = X(hours(it.time)) - unit / 2;
    const order = Array.from({ length: rows }, (_, r) => (r + i) % rows);
    let r = order.find((q) => ends[q] <= want);
    if (r === undefined) r = order.reduce((m, q) => (ends[q] < ends[m] ? q : m), order[0]);
    const left = Math.max(want, ends[r], 4);
    if (left + unit > w - 2) { extra++; return; }
    ends[r] = left + unit;
    const top = topY + r * rowH + ((i * 7) % 3) * 4 - 2, mid = left + unit / 2;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'kite'; b.dataset.id = it.id; b.style.cssText = `left:${left}px;top:${top}px;width:${unit}px;--d:${(i % 5) * -0.9}s`;
    if (!wide) b.setAttribute('aria-label', `${dial(it.time)} ${it.title}`);
    const tag = document.createElement('span'), tm = document.createElement('b'); tm.textContent = dial(it.time); tag.append(tm);
    if (wide) { const n = document.createElement('i'); n.textContent = it.title; tag.append(n); }
    b.append(wau(it.kind, size), tag);
    b.onclick = () => onPick?.(it);
    kites.append(b);
    tie(mid, top + size * 0.46);
  });
  // Nothing timed today: one wau is up anyway.
  if (!timed.length) {
    const z = wide ? 104 : 78, left = wide ? w * 0.52 : w * 0.56, top = wide ? 128 : topY + 6, k = document.createElement('div');
    k.className = 'kite'; k.style.cssText = `left:${left}px;top:${top}px;width:${z}px;--d:0s`; k.append(wau('late', z)); kites.append(k); tie(left + z / 2, top + z * 0.46);
  }
  svg.append(strings);
  // You
  const px = hand[0] - 7;
  svg.append(person('M3.4 -22 L6.6 -33.5 M-3.6 -22 L4.8 -29.5', { transform: `translate(${px} ${gy + 3}) scale(${wide ? 1.2 : 1.05})` }));
  scene.append(svg, kites);
  if (extra) { const m = document.createElement('span'); m.className = 'extra'; m.style.top = (wide ? topY : topY - 18) + 'px'; m.textContent = t('moreKites', { n: extra }); scene.append(m); }
  old ? old.replaceWith(scene) : host.prepend(scene);
}

// ---------- the yard: letters in four piles, held down by a wau that climbs as they go ----------
const STAMP = { reply: '#d0213f', act: '#0f8096', know: '#f0a11f', go: '#8b97ab' };
// The edges of a pile of envelopes, with one lying open to view on top.
const layers = (n) => Math.min(15, Math.ceil(n <= 6 ? n : 6 + (n - 6) * 0.42));
const wob = (i, k) => (((i * 7 + k * 5) % 9) - 4) * 0.7;
export function envelope(kind, size = 46) {
  const s = S('svg', { viewBox: '0 0 46 32', width: size, height: (size * 32) / 46, class: 'env', 'aria-hidden': 'true' });
  s.append(S('rect', { x: 1, y: 1, width: 44, height: 30, rx: 3, fill: '#fffaf0', stroke: '#13203b', 'stroke-opacity': 0.28, 'stroke-width': 1 }), S('path', { d: 'M2 3 L23 18 L44 3', fill: 'none', stroke: '#13203b', 'stroke-opacity': 0.36, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }), S('circle', { cx: 23, cy: 17.4, r: 5, fill: STAMP[kind] || STAMP.go }));
  return s;
}
export function drawYard(host, piles, { picked, up, onPick }) {
  let y = host.querySelector('.yard');
  if (!y) {
    y = document.createElement('div'); y.className = 'yard';
    const lift = document.createElement('div'), cord = document.createElement('u'), row = document.createElement('div');
    lift.className = 'lift'; lift.setAttribute('aria-hidden', 'true'); row.className = 'piles'; row.setAttribute('role', 'group');
    const you = S('svg', { viewBox: '-9 -36 18 37', class: 'you' });
    you.append(person('M3.4 -22 L5.5 -33 M-3.6 -22 L4.4 -29.5'));
    const k = document.createElement('div'); k.className = 'kite'; k.append(wau('late', 62));
    lift.append(cord, k, you); y.append(row, lift); host.append(y);
  }
  const row = y.lastChild.previousSibling, lift = y.lastChild;
  requestAnimationFrame(() => lift.style.setProperty('--up', up));
  row.setAttribute('aria-label', t('m_piles')); y.classList.toggle('idle', !piles.length);
  for (const [i, p] of piles.entries()) {
    let b = row.children[i];
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'pile'; b.append(...['stack', 'cap'].map((c) => { const e = document.createElement('span'); e.className = c; return e; })); row.append(b); }
    b.dataset.pile = p.id; b.onclick = () => onPick(p.id); b.setAttribute('aria-pressed', String(p.id === picked));
    const [stack, cap] = b.children, n = layers(p.n);
    if (stack.dataset.n !== String(n)) {
      stack.dataset.n = n; while (stack.children.length > n) stack.lastChild.remove();
      while (stack.children.length < n) { const j = stack.children.length, e = document.createElement('i'); e.style.cssText = `--x:${wob(j, i)}px;--r:${wob(j + 3, i) * 0.5}deg`; stack.append(e); }
      stack.querySelector('.env')?.remove(); const last = stack.lastChild; if (last) last.append(envelope(p.id));
      for (const e of stack.children) if (e !== last) e.replaceChildren();
    }
    const num = document.createElement('b'); num.textContent = p.n; cap.replaceChildren(num, ' ', p.name);
  }
  while (row.children.length > piles.length) row.lastChild.remove();
}
// Letters leaving a pile: up and away into the archive, or down into the bin.
export function sendOff(host, id, n, how) {
  const from = host.querySelector(`.pile[data-pile="${id}"] .stack`);
  if (!from || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const a = from.getBoundingClientRect(), o = host.getBoundingClientRect(), top = a.bottom - o.top - from.children.length * 5 - 16;
  for (let i = 0; i < Math.min(n, 7); i++) {
    const e = envelope(id, 40); e.classList.add('off'); e.style.cssText = `left:${a.left - o.left + a.width / 2 - 20}px;top:${top}px`; host.append(e);
    const end = how === 'bin' ? [{ transform: 'none', opacity: 1 }, { transform: `translate(${-14 - i * 3}px,-34px) rotate(-24deg)`, opacity: 1, offset: 0.35 }, { transform: `translate(${-34 - i * 5}px,96px) rotate(-150deg)`, opacity: 0 }] : [{ transform: 'none', opacity: 1 }, { transform: `translate(${60 + i * 12}px,-${host.clientHeight * 0.9}px) rotate(${14 + i * 6}deg) scale(.6)`, opacity: 0.1 }];
    e.animate(end, { duration: how === 'bin' ? 620 : 900, delay: i * 70, easing: how === 'bin' ? 'cubic-bezier(.4,.1,.7,1)' : 'cubic-bezier(.5,0,.7,.4)', fill: 'both' }).finished.catch(() => {}).then(() => e.remove());
  }
}

// ---------- the week: finished waus stacked under their day, slipped ones caught in the coconut palm ----------
// A palm seen close: ringed trunk, and fronds whose leaflets hang from a curved rib.
function coconut(x, y, h, lean, L) {
  const g = S('g', {}), cx = x + lean, cy = y - h, r = L / 72;
  const at = (t) => [(1 - t) ** 2 * x + 2 * t * (1 - t) * (x + lean * 0.1) + t * t * cx, (1 - t) ** 2 * y + 2 * t * (1 - t) * (y - h * 0.62) + t * t * cy];
  let rings = ''; for (let t = 0.07; t < 0.97; t += 0.052) { const [a, b] = at(t), k = (5.6 - 2.4 * t) * r; rings += `M${(a - k).toFixed(1)} ${b.toFixed(1)} q${k.toFixed(1)} ${(2.4 * r).toFixed(1)} ${(2 * k).toFixed(1)} 0`; }
  g.append(S('path', { d: `M${x - 8 * r} ${y + 2} Q${x + lean * 0.1 - 5 * r} ${y - h * 0.62} ${cx - 3 * r} ${cy} L${cx + 3 * r} ${cy} Q${x + lean * 0.1 + 5 * r} ${y - h * 0.62} ${x + 8 * r} ${y + 2}Z`, class: 'wtrunk' }), S('path', { d: rings, class: 'wrings' }));
  const frond = (deg, len, cls) => {
    const a = (deg * Math.PI) / 180, l = len * L, ex = cx + Math.cos(a) * l, ey = cy - Math.sin(a) * l * 0.62 + l * 0.34, mx = cx + Math.cos(a) * l * 0.56, my = cy - Math.sin(a) * l * 0.9 - l * 0.2;
    const p = (t) => [(1 - t) ** 2 * cx + 2 * t * (1 - t) * mx + t * t * ex, (1 - t) ** 2 * cy + 2 * t * (1 - t) * my + t * t * ey];
    let d = `M${cx} ${cy} Q${mx} ${my} ${ex} ${ey}`;
    for (let t = 0.14; t <= 1.001; t += 0.062) {
      const [px, py] = p(t), [qx, qy] = p(Math.min(1, t + 0.02)), [ox, oy] = p(t - 0.02), th = Math.atan2(qy - oy, qx - ox), n = l * 0.3 * Math.sin(Math.PI * Math.min(1, 0.16 + t * 0.8));
      for (const m of [1, -1]) { const w = th + m * 0.95, vx = Math.cos(w) * n, vy = Math.sin(w) * n + n * 0.42; d += `M${px.toFixed(1)} ${py.toFixed(1)} q${(vx * 0.6).toFixed(1)} ${(vy * 0.4).toFixed(1)} ${vx.toFixed(1)} ${vy.toFixed(1)}`; }
    }
    g.append(S('path', { d, class: cls, 'stroke-width': 2.1 * r }));
  };
  for (const [a, l] of [[152, 0.96], [58, 0.8], [116, 0.84], [22, 0.98]]) frond(a, l, 'wfar');
  for (const [a, l] of [[186, 0.92], [-8, 0.92], [88, 0.74], [214, 0.78], [-36, 0.78], [134, 0.94], [40, 0.94]]) frond(a, l, 'wnear');
  for (const [a, b] of [[-5, 5], [4, 6], [0, 10]]) g.append(S('circle', { cx: cx + a * r, cy: cy + b * r, r: 4.2 * r, class: 'wnut' }));
  return g;
}
export const TREE = (w) => (w >= 900 ? 5 : 3); // how many it can hold and still be told apart
export function drawWeek(host, { days, stuck, picked, onPick, words }) {
  let el = host.querySelector('.wscene');
  if (!el) { el = document.createElement('div'); el.className = 'wscene'; el.append(...['wland', 'wrack', 'wpole', 'wkites'].map((c) => { const e = document.createElement(c === 'wrack' ? 'ul' : c === 'wpole' ? 'u' : 'div'); e.className = c; return e; })); el.children[3].setAttribute('role', 'group'); host.append(el); }
  const [land, rack, pole, kites] = el.children, w = host.clientWidth, H = host.clientHeight, wide = w >= 900, side = sideOf(host);
  const floor = H - (wide ? 66 : 58), L = wide ? 112 : 74, foot = wide ? w - side - 104 : w - 66, tall = wide ? 208 : 170, lean = wide ? -26 : -18, cx = foot + lean, cy = floor - tall, me = [wide ? foot - 150 : foot - 58, wide ? 1.35 : 1.12];
  const size = wide ? 60 : 46, spots = wide ? [[-88, 20], [-22, -30], [52, -2], [-28, 66], [80, 65]] : [[-46, 6], [6, -28], [38, 30]], shown = stuck.slice(0, spots.length), tilt = [-32, 14, 34, -12, 40];
  const box = [w, H].join();
  if (land.dataset.key !== box) { land.dataset.key = box; land.replaceChildren(S('svg', { viewBox: `0 0 ${w} ${H}`, width: w, height: H, 'aria-hidden': 'true' }, coconut(foot, floor + 3, tall, lean, L), person('M3.4 -22 L6.6 -30.5 M-3.6 -22 L5.2 -27.5', { transform: `translate(${me[0]} ${floor + 3}) scale(${me[1]})` }))); }

  // Under each day, the waus that came down on it.
  const right = me[0] - (wide ? 60 : 14), far = wide ? (w < 1180 ? side : Math.max(side + 360, w * 0.36)) : side - 6, col = Math.min(wide ? 74 : 60, (right - far) / 7), left = wide ? right - col * 7 : far, small = Math.min(wide ? 42 : 30, col - 3), cap = 7;
  const key = JSON.stringify([box, days]);
  if (rack.dataset.key !== key) {
    rack.dataset.key = key; rack.setAttribute('aria-label', words.racks); rack.style.cssText = `left:${left}px;width:${col * 7}px`;
    rack.replaceChildren(...days.map((d, i) => {
      const li = document.createElement('li'), pile = document.createElement('span'), name = document.createElement('b'), n = document.createElement('i'), step = small * 0.42; li.className = `${d.today ? 'now' : ''}${d.future ? ' yet' : ''}`; pile.className = 'wpile'; pile.setAttribute('aria-hidden', 'true');
      d.areas.slice(-cap).forEach((a, j) => { const k = wau(a, small); k.style.cssText = `bottom:${(j * step).toFixed(1)}px;z-index:${9 - j};rotate:${((i * 5 + j * 7) % 9) - 4}deg`; pile.append(k); });
      name.textContent = col < 32 ? d.letter : d.name; n.textContent = d.areas.length || ''; li.append(pile, name, ' ', n); return li;
    }));
  }

  // The ones still caught. Each is a button; the pole reaches for the one being decided.
  const kk = JSON.stringify([box, shown.map((x) => [x.id, x.title]), stuck.length]), had = kites.contains(document.activeElement) && document.activeElement.dataset.id;
  if (kites.dataset.key !== kk) {
    kites.dataset.key = kk; kites.setAttribute('aria-label', words.tree);
    kites.replaceChildren(...shown.map((x, i) => {
      const b = document.createElement('button'), k = wau('late', size), [dx, dy] = spots[i]; b.type = 'button'; b.className = 'kite'; b.dataset.id = x.id; b.setAttribute('aria-label', x.title); b.title = x.title;
      b.style.cssText = `left:${cx + dx - size / 2}px;top:${cy + dy - size / 2}px;width:${size}px;height:${size * 1.12}px;--d:${i * -1.3}s;--tilt:${tilt[i]}deg`;
      b.append(k); b.onclick = () => onPick(x.id); return b;
    }));
    if (stuck.length > shown.length) { const m = document.createElement('span'); m.className = 'wmore'; m.textContent = '+' + (stuck.length - shown.length); m.style.cssText = `left:${foot}px;top:${floor + (wide ? 26 : 23)}px`; kites.append(m); } // on the ground, at the foot of the tree
    if (had) (kites.querySelector(`[data-id="${CSS.escape(had)}"]`) || kites.querySelector('button'))?.focus({ preventScroll: true });
  }
  for (const b of kites.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.id === picked));
  const i = Math.max(0, shown.findIndex((x) => x.id === picked)), hx = me[0] + 6.6 * me[1], hy = floor + 3 - 29.5 * me[1], to = shown.length ? [cx + spots[i][0] - size * 0.12, cy + spots[i][1] + size * 0.3] : [hx + 5, hy - 64], len = Math.hypot(to[0] - hx, to[1] - hy);
  pole.style.cssText = `left:${hx}px;top:${hy}px;width:${len + 16}px;rotate:${Math.atan2(to[1] - hy, to[0] - hx)}rad`;
}
// Out of the tree: over the hills to its new day, down onto today's stack, or away on the wind.
// With the sky scrolled out of view, the kite beside the words does it instead.
export function fly(host, id, how, beside) {
  const k = host.querySelector(`.wkites .kite[data-id="${CSS.escape(id)}"]`), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (beside && !still && host.getBoundingClientRect().bottom < 150) {
    const to = { move: 'translate(70px,-64px) rotate(26deg) scale(.7)', done: 'translate(0,46px) scale(.7)', drop: 'translate(34px,-58px) rotate(150deg) scale(.4)' }[how];
    return beside.animate([{ transform: 'none', opacity: 1 }, { transform: to, opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.45,0,.6,1)', fill: 'forwards' }).finished.catch(() => {});
  }
  if (!k || still) return Promise.resolve();
  const a = k.getBoundingClientRect(), now = host.querySelector('.wrack .now') || host.querySelector('.wrack li:last-child'), b = now.getBoundingClientRect(), y = b.bottom - 62 - (now.querySelector('.wpile').childElementCount * 13);
  const end = { done: [{ transform: 'translate(-14px,-12px) rotate(10deg)', offset: 0.25 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${y - a.top}px) scale(.62) rotate(-4deg)` }], move: [{ transform: 'translate(-10px,-14px) rotate(-12deg)', offset: 0.22 }, { transform: `translate(-150px,${-a.top - 90}px) scale(.8) rotate(-22deg)`, opacity: 0.3 }], drop: [{ transform: 'translate(8px,-20px) rotate(24deg)', offset: 0.25 }, { transform: 'translate(90px,-190px) scale(.5) rotate(200deg)', opacity: 0 }] }[how];
  k.style.zIndex = 5;
  return k.animate([{ transform: 'none', opacity: 1 }, ...end], { duration: how === 'done' ? 620 : 700, easing: 'cubic-bezier(.45,0,.6,1)', fill: 'forwards' }).finished.catch(() => {});
}

// ---------- the clothesline: your files, pegged up like paper ----------
export function drawLine(host, items, { blank = 0, label, onPick }) {
  let l = host.querySelector('.ampai');
  if (!l) { l = document.createElement('ul'); l.className = 'ampai'; host.append(l); }
  const show = items.length ? items : Array.from({ length: blank }, (_, i) => ({ id: 'blank' + i, blank: true })), key = JSON.stringify([label, show.map((f) => [f.id, f.title, f.n, f.dim, f.on])]);
  l.setAttribute('aria-label', label); if (l.dataset.key === key) return;
  const had = new Set([...l.querySelectorAll('[data-id]')].map((e) => e.dataset.id)), focus = l.contains(document.activeElement) && document.activeElement.dataset.id, same = show.filter((f) => had.has(f.id)).length > show.length / 2, x = l.scrollLeft;
  l.dataset.key = key;
  const N = show.length, sag = (k) => 5 + 13 * (1 - ((k / N) * 2 - 1) ** 2), el = (t, c, ...kids) => { const e = document.createElement(t); if (c) e.className = c; e.append(...kids); return e; };
  const rope = (a, b) => S('svg', { viewBox: '0 0 100 24', preserveAspectRatio: 'none', class: 'rope', 'aria-hidden': 'true' }, S('path', { d: `M0 ${a} L100 ${b}`, 'vector-effect': 'non-scaling-stroke' }));
  const hang = (f, i) => {
    const b = el(f.blank ? 'span' : 'button', `cloth k-${f.kind || 'none'}${f.dim ? ' dim' : ''}${f.on ? ' on' : ''}`, el('i'), el('i'));
    if (!f.blank) {
      b.type = 'button'; b.dataset.id = f.id; b.title = f.title; b.append(el('b', '', f.title.replace(/\.(pdf|docx?|xlsx?|pptx?|csv|txt)$/i, '').replace(/_/g, ' ')), paper(f.kind)); if (f.n) b.append(el('em', 'num', String(f.n)));
      if (f.on) b.setAttribute('aria-pressed', 'true'); b.onclick = () => onPick(f);
    }
    b.style.setProperty('--d', `${(i % 5) * -1.1}s`);
    const li = el('li', had.has(f.id) || f.blank ? '' : 'in', rope(sag(i), sag(i + 1)), b); li.style.cssText = `--y:${((sag(i) + sag(i + 1)) / 2).toFixed(1)}px;--i:${i}`; if (f.blank) li.setAttribute('aria-hidden', 'true'); return li;
  };
  l.replaceChildren(...show.map(hang));
  l.scrollLeft = same ? x : 0;
  if (focus) (l.querySelector(`[data-id="${CSS.escape(focus)}"]`) || l.querySelector('button'))?.focus({ preventScroll: true });
}
const small = (...d) => S('svg', { viewBox: '0 0 30 22', width: 30, height: 22, class: 'fkind', 'aria-hidden': 'true' }, ...d.map((x) => S('path', { d: x })));
// What kind of file it is, drawn the way its page looks.
const paper = (k) => ({
  doc: () => small('M3 4h22M3 9h24M3 14h20M3 19h13'), sheet: () => small('M3 3h24v16H3zM3 8.3h24M3 13.6h24M11 3v16M19 3v16'), slides: () => small('M3 3h24v14H3zM15 17v3M8 13v-3M13 13V7M18 13v-4M23 13V8'),
  image: () => small('M3 3h24v16H3zM3 17l8-8 6 6 4-4 6 6M20.5 7.2h.1'), video: () => small('M3 3h24v16H3zM12.5 7.5v7l6-3.5z'), other: () => small('M4 6h8l2.5 3H26v10H4z'),
}[k] || (() => { const s = small(); const t = S('text', { x: 0, y: 17 }); t.textContent = 'PDF'; s.append(t); return s; }))();


// ---------- the messages: everyone who is waiting sits at one long table under the awning of a warung ----------
// Each has a glass of teh tarik. It steams while the message is fresh and goes cold the longer they wait.
const SHIRT = ['#0f8096', '#f0a11f', '#c93a86', '#3d63b8', '#d0213f', '#4b8f4a'], SKIN = ['#b9794d', '#a5683f', '#c98f63'], pickOf = (s, n) => [...String(s)].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7) % n;
export const seats = (host) => { const w = host.clientWidth || 390; return w >= 900 ? Math.max(3, Math.min(7, Math.floor((w - 2 * sideOf(host) - 400) / 98))) : w >= 640 ? 7 : w >= 350 ? 5 : 4; };
// Four ordinary heads of hair, given by name so the same person always looks the same.
const HAIR = ['M17 34 Q15.5 19 30 18.5 Q44.5 19 43 34 Q41.6 27 37 25.4 Q27 28.4 21.5 25.6 Q18 28 17 34Z', 'M17 33 Q15 17 31 17.4 Q46 18 43 33 Q42 28 39.4 26.6 Q31 28 24.6 23.6 Q22 28.6 17 33Z',
  'M16.6 34 Q13.6 30 16.4 26.6 Q15.6 21.4 20.4 20.4 Q22.6 15.8 27.6 17.6 Q31.8 14.4 35.4 17.8 Q41 17.6 41.8 22.4 Q45.8 25 43.6 29.4 Q45 32 43.2 34 Q41.4 28.8 37.6 27.4 Q34.6 25 31 27 Q27 24.8 23.4 27.4 Q19 28.6 16.6 34Z', 'M17 34 Q15 20 27 18.6 L25.6 15 L31.4 18 L34.6 15.4 L35.4 19.2 Q44.6 21 43 34 Q41.8 28 38.6 26.2 L33 27.6 L29.6 25.6 L25 27.6 L21.4 26 Q18.4 28.4 17 34Z'];
const glass = (warm) => S('g', { class: 'teh' }, ...(warm ? [S('path', { d: warm > 1 ? 'M47 55 q-4 -5 0 -10 t0 -10 M53 53 q-4 -5 0 -10 t0 -9' : 'M50 55 q-3 -4 0 -8 t0 -7', class: 'steam' })] : []),
  S('path', { d: 'M42.5 60 H57.5 L55.6 79 H44.4Z', fill: '#fff', opacity: 0.55 }), S('path', { d: 'M43.4 65 H56.6 L55.2 78 H44.8Z', fill: '#c9793a' }), S('path', { d: 'M43 61.5 Q46 58.4 50 60 Q54 58.4 57 61.5 L56.6 66 H43.4Z', fill: '#f6dfbd' }), S('path', { d: 'M57.4 64 q5.4 0.6 4.4 5.4 q-1 3.6 -5.6 3', fill: 'none', stroke: '#fff', 'stroke-width': 1.7, opacity: 0.8 }));
// A person keeps the look they were first given. Whoever sits next to somebody alike gets the next head of hair or shirt instead.
const looks = new Map();
function lookOf(p, beside) {
  if (!looks.has(p.id)) { const o = beside && looks.get(beside.id), next = (n, of, k) => (o && o[k] === n ? (n + 1) % of : n); looks.set(p.id, { hair: next(pickOf(p.name + 'h', 4), 4, 'hair'), shirt: next(pickOf(p.name, 6), 6, 'shirt'), skin: pickOf(p.name + 'k', 3) }); }
  return looks.get(p.id);
}
function guest(p) {
  const l = looks.get(p.id), c = SHIRT[l.shirt], k = SKIN[l.skin];
  const s = S('svg', { viewBox: '0 0 64 82', class: 'guest', 'aria-hidden': 'true' });
  s.append(S('g', { class: 'body' }, S('path', { d: 'M9 82 Q8 55 22 51 Q30 48.5 38 51 Q52 55 51 82Z', fill: c }), S('path', { d: 'M25 50 Q30 57 35 50 L34 43 H26Z', fill: k }), S('path', { d: 'M22.5 51 Q30 61 37.5 51', fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: 0.7 }),
    S('circle', { cx: 30, cy: 33, r: 12.5, fill: k }), S('path', { d: HAIR[l.hair], fill: 'var(--hair)' }), pickOf(p.name + 'g', 4) === 0 ? S('path', { d: 'M21.4 34 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M30.6 34 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M29.4 33.4 h1.2', fill: 'none', stroke: '#22120e', 'stroke-width': 1.5 }) : S('g'),
    S('circle', { cx: 25.6, cy: 34, r: 1.5, fill: '#22120e' }), S('circle', { cx: 34.4, cy: 34, r: 1.5, fill: '#22120e' }), S('path', { d: p.warm > 1 ? 'M26 40 Q30 43.2 34 40' : p.warm ? 'M26.4 40.6 Q30 41.8 33.6 40.6' : 'M27 41 H33', fill: 'none', stroke: '#22120e', 'stroke-width': 1.7, 'stroke-linecap': 'round' })), glass(p.warm));
  return s;
}
const cat = () => S('svg', { viewBox: '0 0 104 46', class: 'cat', 'aria-hidden': 'true' }, S('path', { d: 'M20 45 Q8 45 9 34 Q12 16 40 13 Q70 9 80 27 Q87 45 66 45Z', fill: '#f0a11f', class: 'breath' }), S('path', { d: 'M34 13.6 q5 8 1 14 M46 11.6 q5 8 1 15 M58 12 q5 8 1 14', stroke: '#b5651b', 'stroke-width': 3.4, fill: 'none', 'stroke-linecap': 'round', class: 'breath' }),
  S('path', { d: 'M12 41 Q-2 46 14 46 H52 Q61 45 57 41 Q40 42 12 41Z', fill: '#e08e14' }), S('path', { d: 'M62 27 L64 14.5 L73 21 Q79 19.6 85 21 L94 14.5 L96 27 Q100 45 79 45 Q58 45 62 27Z', fill: '#f0a11f' }), S('path', { d: 'M76 20.6 V26 M79.4 20 V27 M82.8 20.6 V26', stroke: '#b5651b', 'stroke-width': 2, 'stroke-linecap': 'round' }),
  S('path', { d: 'M68 33 Q71 36 74 33 M84 33 Q87 36 90 33 M77 38 L79 39.6 L81 38 M79 39.6 V41', stroke: '#22120e', 'stroke-width': 1.7, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
function frontage(w, h, lit) {
  const top = h - 62, s = S('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, 'aria-hidden': 'true' }), n = Math.round(w / 26 / 2) * 2 + 1, a = w / n, b = (w - 20) / n;
  s.append(S('path', { d: `M12 26 H${w - 12} V${top + 4} H12Z`, class: 'wall' }));
  let planks = ''; for (let y = 58; y < top - 6; y += 22) planks += `M12 ${y} H${w - 12} `; s.append(S('path', { d: planks, class: 'plank' }));
  s.append(S('path', { d: `M8 20 h7 V${h - 6} h-7Z M${w - 15} 20 h7 V${h - 6} h-7Z`, class: 'post' }));
  if (lit) for (let i = 0; i < 3; i++) { const x = w * (0.2 + i * 0.3); s.append(S('path', { d: `M${x} 34 V50`, stroke: '#22120e', 'stroke-width': 1.4 }), S('circle', { cx: x, cy: 55, r: 24, fill: '#ffdf8a', opacity: 0.28 }), S('circle', { cx: x, cy: 55, r: 5.5, fill: '#fff1c4' })); }
  for (let i = 0; i < n; i++) { const x = i * a, u = 10 + i * b; s.append(S('path', { d: `M${u} 0 H${u + b + 0.4} L${x + a + 0.4} 30 V34 A${a / 2} ${a / 2.3} 0 0 1 ${x} 34 V30Z`, class: i % 2 ? 'aw' : 'ar' })); }
  s.append(S('path', { d: `M0 31 H${w}`, stroke: '#0003', 'stroke-width': 2 }));
  const f = S('svg', { viewBox: `0 0 ${w} 66`, width: w, height: 66, class: 'front', 'aria-hidden': 'true' }, S('path', { d: `M14 9 H${w - 14} V60 H14Z`, class: 'cloth1' }));
  let dots = ''; for (let x = 24; x < w - 20; x += 15) dots += `M${x} 50 l4 4 l-4 4 l-4 -4Z `; f.append(S('path', { d: dots, class: 'motif' }), S('path', { d: `M3 0 H${w - 3} Q${w} 0 ${w} 3 V7 Q${w} 10 ${w - 3} 10 H3 Q0 10 0 7 V3 Q0 0 3 0Z`, class: 'top1' }));
  return [s, f];
}
// guests: [{id, name, short, n, warm, label, state}]
export function drawStall(host, guests, { picked, more = 0, onPick, label }) {
  let y = host.querySelector('.stall'); if (!y) { y = document.createElement('div'); y.className = 'stall'; const back = document.createElement('div'), row = document.createElement('div'), front = document.createElement('div'); back.className = 'back'; row.className = 'seats'; row.setAttribute('role', 'group'); front.className = 'fore'; y.append(back, row, front); host.append(y); }
  const [back, row, front] = y.children, w = y.clientWidth, h = y.clientHeight, lit = ['evening', 'night', 'dawn'].includes(host.dataset.phase), size = [w, h, lit].join();
  if (y.dataset.size !== size) { y.dataset.size = size; const [a, b] = frontage(w, h, lit); back.replaceChildren(a); front.replaceChildren(b); }
  row.setAttribute('aria-label', label); row.style.setProperty('--n', Math.max(guests.length, 1));
  const had = new Map([...row.querySelectorAll('.seat')].map((e) => [e.dataset.id, e])), first = !row.dataset.drawn; row.dataset.drawn = 1;
  const now = guests.map((p, i) => {
    lookOf(p, guests[i - 1]); let b = had.get(p.id); const look = [p.name, p.n, p.warm, p.state].join('|');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'seat' + (first ? '' : ' in'); b.dataset.id = p.id; }
    if (b.dataset.look !== look) {
      b.dataset.look = look; const bub = document.createElement('span'), nm = document.createElement('span'); bub.className = 'bub' + (p.state ? ' ok' : ''); bub.setAttribute('aria-hidden', 'true'); nm.className = 'nm'; nm.textContent = p.short;
      if (p.state) bub.append(S('svg', { viewBox: '0 0 24 24', class: 'ic' }, S('path', { d: 'M4.5 12.8l4.8 4.7L19.5 7' }))); else if (p.n > 0) bub.dataset.n = p.n > 99 ? '99+' : p.n; else bub.append(S('svg', { viewBox: '0 0 22 8', width: 22, height: 8 }, ...[3, 11, 19].map((cx) => S('circle', { cx, cy: 4, r: 2.4, fill: 'currentColor' }))));
      b.replaceChildren(bub, guest(p), nm);
    }
    b.setAttribute('aria-label', p.label); b.setAttribute('aria-pressed', String(p.id === picked)); b.style.setProperty('--i', i); b.onclick = () => onPick(p.id); return b;
  });
  if (now.length !== row.children.length || now.some((b, i) => row.children[i] !== b)) row.replaceChildren(...now);
  y.querySelector('.more')?.remove(); if (more > 0) { const e = document.createElement('span'); e.className = 'more'; e.textContent = '+' + more; e.setAttribute('aria-hidden', 'true'); y.append(e); }
  const asleep = y.querySelector('.cat'); if (!guests.length && !asleep) { const sign = document.createElement('span'); sign.className = 'sign'; sign.textContent = 'Warung Wau'; sign.setAttribute('aria-hidden', 'true'); y.append(sign, cat()); } else if (guests.length && asleep) { asleep.remove(); y.querySelector('.sign').remove(); }
}
// Answered: they get up, happy, and leave the table.
export function leaveTable(host, id) {
  const b = host.querySelector(`.seat[data-id="${CSS.escape(id)}"]`); if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
  const bub = b.querySelector('.bub'); bub.classList.add('ok'); bub.replaceChildren(S('svg', { viewBox: '0 0 24 24', class: 'ic' }, S('path', { d: 'M4.5 12.8l4.8 4.7L19.5 7' })));
  return b.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-9px)', opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1, offset: 0.6 }, { transform: 'translateX(-26px)', opacity: 0 }], { duration: 900, easing: 'ease-in-out' }).finished.catch(() => {});
}

// Let one go: it climbs out of the sky.
export function letGo(host, id) {
  const k = host.querySelector(`.kite[data-id="${CSS.escape(id)}"]`);
  if (!k || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
  k.style.zIndex = 5;
  return k.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(14px,16px) rotate(-7deg)', opacity: 1, offset: 0.22 }, { transform: 'translate(70px,-420px) rotate(16deg)', opacity: 0.2 }], { duration: 950, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' }).finished.catch(() => {});
}

// The app's own picture: a wau in a morning sky, as an image the computer can show.
export function picture(size) {
  const k = wau('late', 100), box = S('svg', { xmlns: NS, viewBox: '0 0 128 128', width: size, height: size }, S('defs', {}, S('linearGradient', { id: 'g', x1: 0, y1: 0, x2: 0, y2: 1 }, S('stop', { offset: 0, 'stop-color': '#3fa8e4' }), S('stop', { offset: 1, 'stop-color': '#fdeccb' }))), S('rect', { width: 128, height: 128, rx: size > 100 ? 0 : 26, fill: 'url(#g)' }), S('path', { d: 'M0 108 Q40 94 74 106 T128 100 V128 H0Z', fill: '#1d6652' }), S('g', { transform: 'translate(15 8) scale(.98)' }, ...k.childNodes));
  box.querySelectorAll('.bow').forEach((e) => e.setAttribute('stroke', '#7c4300'));
  return new Promise((ok) => { const im = new Image(), c = document.createElement('canvas'); c.width = c.height = size; im.onload = () => { try { c.getContext('2d').drawImage(im, 0, 0, size, size); ok(c.toDataURL('image/png')); } catch { ok(null); } }; im.onerror = () => ok(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(box)); });
}
