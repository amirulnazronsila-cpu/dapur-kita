// Menjana ikon aplikasi (PNG) daripada SVG.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public/icons', { recursive: true });

const mark = (pad) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <pattern id="k" width="64" height="64" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#F7F0E1" stroke-width="2" opacity="0.14">
        <ellipse cx="32" cy="16" rx="9" ry="15"/><ellipse cx="32" cy="48" rx="9" ry="15"/>
        <ellipse cx="16" cy="32" rx="15" ry="9"/><ellipse cx="48" cy="32" rx="15" ry="9"/>
      </g>
    </pattern>
  </defs>
  <rect width="512" height="512" fill="#2F5D3A"/>
  <rect width="512" height="512" fill="url(#k)"/>
  <g transform="translate(256 270) scale(${1 - pad})">
    <circle r="150" fill="#E3A21A"/>
    <path d="M-110 10h220c0 70-50 112-110 112s-110-42-110-112z" fill="#F7F0E1"/>
    <path d="M-120 4h240" stroke="#1F2A1E" stroke-width="14" stroke-linecap="round"/>
    <g fill="none" stroke="#1F2A1E" stroke-width="12" stroke-linecap="round">
      <path d="M-45 -30c-16-20 16-34 0-58"/>
      <path d="M0 -30c-16-20 16-34 0-58"/>
      <path d="M45 -30c-16-20 16-34 0-58"/>
    </g>
  </g>
</svg>`;

const out = [
  ['icon-192.png', 192, 0],
  ['icon-512.png', 512, 0],
  ['apple-touch-icon.png', 180, 0],
  ['icon-maskable-512.png', 512, 0.22]
];
for (const [name, size, pad] of out) {
  await sharp(Buffer.from(mark(pad))).resize(size, size).png().toFile(`public/icons/${name}`);
  console.log('ikon', name);
}
