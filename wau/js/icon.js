// The app's own picture: a wau bulan of folded paper in front of the morning sun.
// Drawn here once, then used everywhere: the Windows app, the small picture beside the clock, and the one for an iPhone's Home Screen.
const n1 = (n) => +n.toFixed(1), rad = (d) => (d * Math.PI) / 180;
const petal = (x, y, len, wide, deg) => `<path d="M0 0C${n1(len * 0.26)} ${n1(-wide)} ${n1(len * 0.7)} ${n1(-wide * 0.82)} ${n1(len)} 0C${n1(len * 0.7)} ${n1(wide * 0.82)} ${n1(len * 0.26)} ${n1(wide)} 0 0Z" transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(deg)})"/>`;
const WING = 'M-476 -150C-396 -262 -176 -300 0 -212C176 -300 396 -262 476 -150C404 -4 184 52 0 -30C-184 52 -404 -4 -476 -150Z', HEAD = 'M0 -404C74 -346 80 -268 0 -184C-80 -268 -74 -346 0 -404Z', WAIST = 'M0 -60C46 50 44 170 0 296C-44 170 -46 50 0 -60Z';
// The moon: what is left of one circle when a higher one is cut out of it. Its horns end where the two meet, behind the wing.
const R = 312, OY = 136;
function moonOf(r, iy) { const d = OY - iy, y = OY - (R * R - r * r + d * d) / (2 * d), x = Math.sqrt(R * R - (y - OY) ** 2); return `M${n1(-x)} ${n1(y)}A${R} ${R} 0 1 0 ${n1(x)} ${n1(y)}A${r} ${r} 0 ${y > iy ? 0 : 1} 1 ${n1(-x)} ${n1(y)}Z`; }

// tiny: fewer, larger petals, for the places where the picture is smaller than a fingernail. round: its own corners, where the system does not cut them.
// bare: the sun and the kite alone, to lay on a sky of its own.
export function iconSvg({ size = 1024, tiny = false, round = false, bare = false } = {}) {
  const r = tiny ? 224 : 254, iy = tiny ? 42 : 28, MOON = moonOf(r, iy), d = OY - iy, at = `translate(${tiny ? 518 : 530} ${tiny ? 524 : 516}) rotate(-14) scale(${tiny ? 0.97 : 0.9})`;
  const P = (...q) => q.map((z) => `<path d="${z}"/>`).join(''), all = P(MOON, WAIST, WING, HEAD), fold = (...q) => `<g fill="#e02836">${P(...q)}</g><g fill="#bd1a2c" clip-path="url(#right)">${P(...q)}</g>`;
  let cut = ''; const pair = (x, y, len, wide, deg) => { cut += petal(x, y, len, wide, deg) + petal(-x, y, len, wide, 180 - deg); };
  if (tiny) pair(96, -122, 306, 78, -2); else { pair(92, -142, 172, 50, -20); pair(92, -98, 172, 48, 14); pair(276, -134, 146, 40, -4); }
  for (const a of tiny ? [] : [17, 41, 65]) { const s = Math.sin(rad(a)), k = Math.cos(rad(a)), deep = d * k + Math.sqrt((d * k) ** 2 - d * d + R * R) - r, len = deep * 0.72, from = r + deep * 0.14; pair(s * from, iy + k * from, len, Math.max(19, len * 0.31), 90 - a); }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="${size}" height="${size}"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0868ab"/><stop offset=".55" stop-color="#1f9fd1"/><stop offset="1" stop-color="#4bc0dc"/></linearGradient>
<clipPath id="tile"><rect width="1024" height="1024" rx="${round ? 230 : 0}"/></clipPath><clipPath id="sun"><circle cx="512" cy="590" r="396"/></clipPath><clipPath id="right"><rect y="-600" width="700" height="1300"/></clipPath><clipPath id="under">${P(MOON, WAIST)}</clipPath></defs>
<g${bare ? '' : ' clip-path="url(#tile)"'}>${bare ? '' : '<rect width="1024" height="1024" fill="url(#sky)"/>'}<g transform="translate(20 48)"><g transform="${at}" fill="#003a66" opacity=".3">${all}</g></g>
<circle cx="512" cy="590" r="396" fill="#ffcb45"/><g clip-path="url(#sun)"><g transform="translate(20 48)"><g transform="${at}" fill="#a85400" opacity=".34">${all}</g></g></g>
<g transform="${at}">${fold(MOON, WAIST)}<g clip-path="url(#under)"><path d="${WING}" fill="#3c0014" opacity=".42" transform="translate(12 30)"/></g>${fold(WING, HEAD)}<g fill="#fff1cf">${cut}${tiny ? '' : '<circle cy="-120" r="56"/>'}</g>${tiny ? '' : '<circle cy="-120" r="26" fill="#e02836"/>'}</g></g></svg>`;
}
export const iconUrl = (o) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvg(o));
// The same picture as a PNG, which is what Windows and a phone's photo album want.
export function iconPng(size, o = {}) {
  return new Promise((ok) => { const im = new Image(), c = document.createElement('canvas'); c.width = c.height = size; im.onload = () => { try { c.getContext('2d').drawImage(im, 0, 0, size, size); ok(c.toDataURL('image/png')); } catch { ok(null); } }; im.onerror = () => ok(null); im.src = iconUrl({ ...o, size }); });
}
