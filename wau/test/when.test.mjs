// node wau/test/when.test.mjs
globalThis.document = { documentElement: {} };
import assert from 'node:assert/strict';
const { parse } = await import('../js/when.js');
const { DICT } = await import('../js/i18n.js');
const now = new Date(2026, 11, 23, 9, 0); // Wednesday 23 Dec 2026, 9 am
const T = [
  ['hantar laporan esok 3 petang', 'hantar laporan', '2026-12-24', '15:00'],
  ['call Ali friday 8.30am', 'call Ali', '2026-12-25', '08:30'],
  ['Mesyuarat panitia pukul 2.30', 'Mesyuarat panitia', '2026-12-23', '14:30'],
  ['beli susu', 'beli susu', null, null],
  ['bayar bil api sebelum 5 Jan', 'bayar bil api', '2027-01-05', null],
  ['Isnin depan jumpa doktor 10 pagi', 'jumpa doktor', '2026-12-28', '10:00'],
  ['dinner with Mum tonight', 'dinner with Mum', '2026-12-23', '20:00'],
  ['lusa hantar kereta servis', 'hantar kereta servis', '2026-12-25', null],
  ['submit marks by 31/12', 'submit marks', '2026-12-31', null],
  ['gym 7am', 'gym', '2026-12-24', '07:00'],
  ['beli 3 buku', 'beli 3 buku', null, null],
  ['tanda 30 buku latihan', 'tanda 30 buku latihan', null, null],
  ['kelas 6B 15:30 hari ini', 'kelas 6B', '2026-12-23', '15:30'],
  ['rabu gotong-royong', 'gotong-royong', '2026-12-30', null],
  ['beli hadiah hujung minggu ni', 'beli hadiah', '2026-12-26', null],
  ['pay rent Jan 1st', 'pay rent', '2027-01-01', null],
  ['makan ubat 12 tengah hari', 'makan ubat', '2026-12-23', '12:00'],
  ['renew passport in 2 weeks', 'renew passport', '2027-01-06', null],
  ['call the monitor about Marvin', 'call the monitor about Marvin', null, null],
];
let bad = 0;
for (const [s, title, due, time] of T) {
  try { assert.deepEqual(parse(s, now), { title, due, time }); } catch { bad++; console.log('FAIL', s, '->', parse(s, now)); }
}
for (const [k, v] of Object.entries(DICT)) if (v.length !== 2 || !v[0] || !v[1]) { bad++; console.log('FAIL word', k); }
for (const [k, v] of Object.entries(DICT)) { const f = (s) => (s.match(/\{\w+\}/g) || []).sort().join(); if (f(v[0]) !== f(v[1])) { bad++; console.log('FAIL slots', k); } }
console.log(bad ? `${bad} failed` : `ok: ${T.length} phrases, ${Object.keys(DICT).length} words in both languages`);
process.exit(bad ? 1 : 0);
