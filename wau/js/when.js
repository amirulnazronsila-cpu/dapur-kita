// Dates and times: local calendar days as 'YYYY-MM-DD', clock times as 'HH:MM'.
import { lang, locale, t } from './i18n.js';

const p2 = (n) => String(n).padStart(2, '0');
export const day = (d = new Date()) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const toDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const plus = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return day(d); };
export const gap = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);
export const hours = (hm) => { const [h, m] = hm.split(':').map(Number); return h + m / 60; };
export const nowHM = (d = new Date()) => `${p2(d.getHours())}:${p2(d.getMinutes())}`;
export const isDay = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(+toDate(s)) && day(toDate(s)) === s;
export const isTime = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

export function clock(hm) {
  const [h, m] = hm.split(':').map(Number);
  const s = `${h % 12 || 12}${m ? ':' + p2(m) : ''}`;
  if (lang() === 'en') return `${s} ${h < 12 ? 'am' : 'pm'}`;
  return `${s} ${h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'}`;
}
export const short = (hm) => { const [h, m] = hm.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + p2(m) : ''}`; };
export const longDay = (d) => new Intl.DateTimeFormat(locale(), { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
export function near(s, today = day()) {
  const n = gap(today, s);
  if (n === 0) return t('today');
  if (n === 1) return t('tomorrow');
  const o = n > 1 && n < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'short', ...(s.slice(0, 4) !== today.slice(0, 4) && { year: 'numeric' }) };
  return new Intl.DateTimeFormat(locale(), o).format(toDate(s));
}
export const weekday = (s, how = 'long') => new Intl.DateTimeFormat(locale(), { weekday: how }).format(toDate(s));
// "21 hingga 27 Disember", "28 December to 3 January"
export function span(a, b, today = day()) {
  const f = (s, o) => new Intl.DateTimeFormat(locale(), o).format(toDate(s)), year = b.slice(0, 4) !== today.slice(0, 4) && a.slice(0, 4) !== today.slice(0, 4) && { year: 'numeric' };
  return `${a.slice(0, 7) === b.slice(0, 7) ? +a.slice(8) : f(a, { day: 'numeric', month: 'long' })} ${t('to')} ${f(b, { day: 'numeric', month: 'long', ...year })}`;
}
export const part = (h) => (h < 4 ? 'night' : h < 7 ? 'dawn' : h < 11.5 ? 'morning' : h < 14 ? 'noon' : h < 19.25 ? 'evening' : 'night');

// "hantar laporan esok 3 petang" / "call Ali friday 8.30am" -> {title, due, time}
const WD = { ahad: 0, isnin: 1, selasa: 2, rabu: 3, khamis: 4, jumaat: 5, sabtu: 6, sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6, sun: 0, mon: 1, tue: 2, tues: 2, wed: 3, thu: 4, thurs: 4, fri: 5, sat: 6 };
const MO = ['jan', 'feb', 'mac|mar', 'apr', 'mei|may', 'jun', 'jul', 'ogos|ogo|aug', 'sep', 'okt|oct', 'nov', 'dis|dec'];
const MONTH = 'januari|january|jan|februari|february|feb|mac|march|mar|april|apr|mei|may|jun|june|julai|july|jul|ogos|ogo|august|aug|september|sept|sep|oktober|october|okt|oct|november|nov|disember|december|dis|dec';
const monthNo = (s) => MO.findIndex((m) => new RegExp(`^(${m})`).test(s.toLowerCase()));

export function parse(text, now = new Date()) {
  let s = ` ${text.trim()} `, due = null, time = null;
  const today = day(now);
  const take = (re, fn) => {
    const m = s.match(re);
    if (!m) return false;
    const r = fn(m);
    if (r === false) return false;
    s = s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length);
    return true;
  };
  const B = '(?<![\\p{L}\\d/])', E = '(?![\\p{L}\\d])';
  const re = (x) => new RegExp(B + x + E, 'iu');
  const setTime = (h, m, mer) => {
    h = +h; m = +(m || 0);
    if (h > 23 || m > 59) return false;
    mer = (mer || '').toLowerCase().replace(/\./g, '');
    if (/^(am|pagi)$/.test(mer)) h = h === 12 ? 0 : h;
    else if (/^tengah/.test(mer)) h = h < 6 ? h + 12 : h;
    else if (/^(pm|petang|ptg)$/.test(mer)) h = h < 12 ? h + 12 : h;
    else if (/^(malam|mlm)$/.test(mer)) { if (h === 12) { h = 23; m = 59; } else if (h < 12) h += 12; }
    else if (h >= 1 && h <= 6) h += 12;
    time = `${p2(h)}:${p2(m)}`;
    return true;
  };
  const lead = '(?:(?:pada|sebelum|before|by|at|jam|pukul|pkl|on)\\s+)*';
  const mer = '(a\\.?m\\.?|p\\.?m\\.?|pagi|tengah ?hari|petang|ptg|malam|mlm)';
  take(re(`${lead}(\\d{1,2})(?:[:.](\\d\\d))?\\s*${mer}`), (m) => setTime(m[1], m[2], m[3]))
    || take(re(`(?:(?:sebelum|before|by|at)\\s+)?(?:jam|pukul|pkl|at|@)\\s*(\\d{1,2})(?:[:.](\\d\\d))?`), (m) => setTime(m[1], m[2]))
    || take(re(`${lead}([01]?\\d|2[0-3]):([0-5]\\d)`), (m) => { time = `${p2(m[1])}:${m[2]}`; });

  const on = '(?:(?:pada|sebelum|before|by|on|hari|this|next)\\s+)*';
  take(re(`${on}(day after tomorrow|lusa)`), () => { due = plus(today, 2); })
    || take(re(`${on}(esok|besok|tomorrow|tmr|tmrw)(?:\\s+(pagi|morning|petang|malam|night))?`), () => { due = plus(today, 1); })
    || take(re('(hari ini|hari ni|today|tonight|malam ini|malam ni|petang ini|petang ni|pagi ini|pagi ni)'), (m) => { due = today; if (!time && /tonight|malam/i.test(m[1])) time = '20:00'; })
    || take(re('(?:dalam|in)\\s+(\\d{1,3})\\s+(hari|days?|minggu|weeks?)'), (m) => { due = plus(today, +m[1] * (/^(m|w)/i.test(m[2]) ? 7 : 1)); })
    || take(re(`${on}(\\d{1,2})\\s*(?:hb|haribulan|st|nd|rd|th)?\\s+(${MONTH})(?:\\s+(\\d{4}))?`), (m) => { due = fix(+m[1], monthNo(m[2]), m[3]); return !!due; })
    || take(re(`${on}(${MONTH})\\s+(\\d{1,2})(?:st|nd|rd|th)?`), (m) => { due = fix(+m[2], monthNo(m[1])); return !!due; })
    || take(re(`${on}(\\d{1,2})/(\\d{1,2})(?:/(\\d{2,4}))?`), (m) => { due = fix(+m[1], +m[2] - 1, m[3]); return !!due; })
    || take(re('(hujung minggu(?: ini| ni)?|this weekend|weekend)'), () => { due = plus(today, (6 - now.getDay() + 7) % 7); })
    || take(re('(minggu depan|next week)'), () => { due = plus(today, ((1 - now.getDay() + 7) % 7) || 7); })
    || take(re(`${on}(${Object.keys(WD).join('|')})(?:\\s+(?:depan|ini|ni))?`), (m) => { due = plus(today, ((WD[m[1].toLowerCase()] - now.getDay() + 7) % 7) || 7); });
  function fix(d, mo, y) {
    if (mo < 0 || mo > 11) return null;
    let yr = y ? (+y < 100 ? 2000 + +y : +y) : now.getFullYear();
    let r = `${yr}-${p2(mo + 1)}-${p2(d)}`;
    if (!isDay(r)) return null;
    if (!y && r < today) r = `${yr + 1}${r.slice(4)}`;
    return isDay(r) ? r : null;
  }
  if (time && !due) due = time > nowHM(now) ? today : plus(today, 1);
  const title = s.replace(/\s+/g, ' ').replace(/\s+([,.;!?])/g, '$1').replace(/^[\s,;.-]+|[\s,;-]+$/g, '').trim();
  return { title: title || text.trim(), due, time };
}
