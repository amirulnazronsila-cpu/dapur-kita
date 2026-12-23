// Beeper, on the owner's own computer: which chat apps are joined, their chats, their messages, and sending one.
// Everything that comes back was written by other people. It is tidied into plain text here and shown as text only.
import { talk, recall, remember, forget } from './desk.js';
import { t } from './i18n.js';

let keep = {}; // {key, link, done}: the key Beeper gave, the lock shared with the phone, the phone's replies already dealt with. None of it leaves this computer through Wau.
export const load = async () => { keep = (await recall()) || keep; return !!keep.key; };
export const hasKey = () => !!keep.key;
export const setKey = async (key) => { keep = { ...keep, key }; await remember(keep); };
export const link = () => keep.link || null;
export const setLink = async (link) => { keep = { ...keep, link, done: [] }; if (!link) { delete keep.link; delete keep.done; } await remember(keep); };
// Written down before anything is sent, so a reply from the phone can never go out twice, even after a power cut.
export const isDone = (id) => (keep.done || []).includes(id);
export const setDone = async (id) => { keep = { ...keep, done: [...(keep.done || []), id].slice(-200) }; await remember(keep); };
export const dropKey = async () => { keep = {}; await forget(); };

const enc = encodeURIComponent, nap = (ms) => new Promise((r) => setTimeout(r, ms));
const api = (method, path, { query = {}, body, key = keep.key, wait } = {}) => {
  const q = Object.entries(query).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}=${enc(v)}`).join('&');
  return talk({ method, path: `/v1${path}${q ? '?' + q : ''}`, key, body, wait });
};
// One sentence for the person, for any failure.
export const why = (e) => { const c = e?.code; return t({ closed: 'b_e_closed', bad_key: 'b_e_key', no_right: 'b_e_right', not_allowed: 'b_e_access', turned_off: 'b_e_access', hidden: 'b_e_hidden', no_curl: 'b_e_curl', busy: 'b_e_busy' }[c] || 'b_e_other'); };

// ---------- tidying ----------
const strip = (s) => s.replace(/[\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff\u00ad\u034f]/g, ''), one = (s, n) => strip(String(s ?? '')).replace(/\s+/g, ' ').trim().slice(0, n);
const TAGS = /<\/?(p|br|a|b|i|u|s|em|strong|del|code|pre|span|div|ul|ol|li|blockquote|h[1-6]|mx-reply)(\s[^<>]*)?\/?>/i;
// Bold words and links may arrive as page code. Only the words are kept: it is read in a page that never runs or loads anything.
export function words(s) {
  let x = strip(String(s ?? '')).replace(/\r/g, '');
  if (TAGS.test(x) && typeof DOMParser !== 'undefined') { const p = new DOMParser().parseFromString(x.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|blockquote|h[1-6])>/gi, '\n$&'), 'text/html'); p.querySelectorAll('script,style,mx-reply').forEach((e) => e.remove()); x = p.body.textContent; }
  return x.replace(/\n{3,}/g, '\n\n').trim().slice(0, 6000);
}
const APPS = [[/whatsapp/i, 'WhatsApp'], [/telegram/i, 'Telegram'], [/instagram/i, 'Instagram'], [/facebook|messenger/i, 'Messenger'], [/signal/i, 'Signal'], [/twitter/i, 'X'], [/linkedin/i, 'LinkedIn'], [/discord/i, 'Discord'], [/slack/i, 'Slack'], [/line/i, 'LINE'], [/gmessages|google ?messages|sms/i, 'SMS'], [/googlechat|google ?chat/i, 'Google Chat'], [/imessage/i, 'iMessage'], [/hungry|beeper|matrix/i, 'Beeper']];
const appOf = (...names) => { const s = names.filter(Boolean).join(' '); return APPS.find(([re]) => re.test(s))?.[1] || one(names.find(Boolean), 24) || 'Chat'; };
const KIND = { IMAGE: 'image', VIDEO: 'video', VOICE: 'voice', AUDIO: 'audio', FILE: 'file', STICKER: 'sticker', LOCATION: 'location' };
const when = (x) => (Number.isNaN(Date.parse(x)) ? null : new Date(x).toISOString());
export function tidyMsg(m) {
  if (!m?.id || m.isHidden || m.type === 'REACTION') return null;
  const a = (Array.isArray(m.attachments) ? m.attachments : [])[0], text = m.isDeleted ? '' : words(m.text), heard = m.isDeleted ? '' : words(a?.transcription?.transcription);
  const kind = m.isDeleted ? 'gone' : a?.isVoiceNote ? 'voice' : a?.isSticker ? 'sticker' : a?.isGif ? 'gif' : KIND[m.type] || (a ? { img: 'image', video: 'video', audio: 'audio' }[a.type] || 'file' : text ? '' : 'other');
  return { id: String(m.id), key: String(m.sortKey ?? ''), me: !!m.isSender, who: one(m.senderName, 60), at: when(m.timestamp), text: text || heard, ...(kind && { kind }), ...(heard && !text && { heard: true }), ...(a?.fileName && kind === 'file' && { file: one(a.fileName, 80) }), ...(+a?.duration > 0 && { secs: Math.round(+a.duration) }), ...(/^FAIL/.test(m.sendStatus?.status) && { bad: true }), ...(m.sendStatus?.status === 'PENDING' && Date.now() - Date.parse(m.timestamp) < 6e5 && { going: true }), ...(m.type === 'NOTICE' && { notice: true }) };
}
const byTime = (a, b) => String(a.at).localeCompare(String(b.at)) || (+a.key || 0) - (+b.key || 0);
export function tidyChat(c, apps = new Map()) {
  const people = c.participants?.items || [], others = people.filter((p) => !p.isSelf), self = c.type !== 'group' && people.length > 0 && !others.length; // the chat with yourself
  return { id: String(c.id), app: apps.get(c.accountID) || appOf(c.network, c.accountID), group: c.type === 'group', name: one(c.title, 80) || one(others[0]?.fullName, 80) || (self ? t('t_self') : '…'), unread: Math.max(0, +c.unreadCount || 0), at: when(c.lastActivity), last: c.preview ? tidyMsg(c.preview) : null, ...(self && { self }),
    ...(c.isMuted && { muted: true }), ...((c.isLowPriority || c.isArchived || c.snooze) && { low: true }), ...(c.isReadOnly && { ro: true }), ...(+c.unreadMentionsCount > 0 && { named: true }), ...(c.type !== 'group' && others.length === 1 && others[0].isNetworkBot && { bot: true }) };
}

// ---------- asking ----------
export const alive = async () => { const i = await api('GET', '/info', { key: '', wait: 6 }); return { version: one(i.app?.version, 20) }; };
// What a key may do: {read, write}, or null when this Beeper does not say. Asked before the key is trusted with an answer.
export async function rights(key = keep.key) {
  for (const o of [{ method: 'POST', path: '/oauth/introspect', form: { token: key } }, { path: '/oauth/userinfo' }]) {
    try { const w = String((await talk({ ...o, key, wait: 6 }))?.scope ?? '').toLowerCase().split(/[\s,]+/), r = { read: w.includes('read'), write: w.includes('write') }; if (r.read || r.write) return r; } catch { /* the next way */ }
  }
  return null;
}
let apps = new Map();
export async function accounts(key) {
  const list = await api('GET', '/accounts', { key }), a = (Array.isArray(list) ? list : list?.items || []).filter((x) => x?.accountID && x.status !== 'disabled');
  apps = new Map(a.map((x) => [x.accountID, appOf(x.bridge?.type, x.network, x.accountID)]));
  return a.map((x) => ({ app: apps.get(x.accountID), who: one(x.user?.fullName || x.user?.username || x.user?.phoneNumber, 60), ok: !x.status || ['connected', 'connecting', 'backfilling'].includes(x.status) })).filter((x) => x.app !== 'Beeper');
}
// Newest first. One person joined across several apps stays one chat for each app, so a reply always goes back the way it came.
export async function chats(want = 80) {
  const out = new Map(); let cursor, size = 40;
  for (let pages = 0; out.size < want && pages < 8; pages++) {
    let p; try { p = await api('GET', '/chats', { query: { limit: size, cursor, direction: cursor && 'before' }, wait: 30 }); } catch (e) { if (e.code !== 'too_big' || size < 6) throw e; size = Math.floor(size / 3); continue; }
    for (const c of p.items || []) if (c?.id && !c.merge) out.set(String(c.id), tidyChat(c, apps));
    if (!p.hasMore || !p.oldestCursor || p.oldestCursor === cursor) break; cursor = p.oldestCursor;
  }
  return [...out.values()].sort((a, b) => String(b.at || b.last?.at).localeCompare(String(a.at || a.last?.at)));
}
export async function messages(id, cursor) {
  const p = await api('GET', `/chats/${enc(id)}/messages`, { query: { cursor, direction: cursor && 'before' }, wait: 30 });
  const items = (p.items || []).map(tidyMsg).filter(Boolean).sort(byTime), from = p.oldestCursor || items[0]?.key || null;
  return { items, more: !!p.hasMore && !!from && from !== cursor, cursor: from };
}
export const markRead = (id) => api('POST', `/chats/${enc(id)}/read`, { body: {} });
export const showIn = (id) => api('POST', '/focus', { body: { chatID: id } });

// Sending. Beeper answers at once with a waiting number; the chat app's own yes or no comes a moment later, sometimes much later.
// Resolves to {st: 'sent'} once the app has it. With a ref the last word is not in yet: ask fate(ref) again.
const flat = (s) => String(s).replace(/[\s*_~`\\]+/g, '').toLowerCase();
export async function wasSent(id, text, since) { const { items } = await messages(id); return items.some((m) => m.me && !m.bad && Date.parse(m.at) >= since - 90000 && flat(m.text) === flat(text)); }
export async function send(id, text) {
  const since = Date.now(); let r;
  // Two spaces keep a new line a new line when Beeper tidies the text.
  try { r = await api('POST', `/chats/${enc(id)}/messages`, { body: { text: text.replace(/(\S)[ \t]*\n(?=\S)/g, '$1  \n') }, wait: 40 }); } catch (e) {
    if (!['timeout', 'broken', 'trouble', 'too_big'].includes(e.code)) throw e; // a clear no: nothing went out
    await nap(1500); if (await wasSent(id, text, since).catch(() => false)) return { st: 'sent' }; throw { code: 'unsure' };
  }
  const n = r?.pendingMessageID;
  if (!n) return { st: 'going' }; const ref = { chat: r.chatID || id, n }; let quiet = 0;
  for (const ms of [500, 900, 1600, 2600, 4400]) {
    await nap(ms); let f; try { f = await fate(ref); } catch { continue; }
    if (f.st === 'ok') return { st: 'sent' }; if (f.st === 'fail') return { ...f, ref }; if (f.st === 'taken' && ++quiet > 1) return { st: 'sent', ref };
  }
  return { st: 'going', ref };
}
// ok: the chat app has it. taken: Beeper has it, the app has said nothing yet. going: Beeper is still at it. fail: it did not go out.
export async function fate({ chat, n }) {
  const m = await api('GET', `/chats/${enc(chat)}/messages/${enc(n)}`), s = m?.sendStatus, st = s?.status;
  if (st === 'SUCCESS') return { st: 'ok' }; if (/^FAIL/.test(st)) return { st: 'fail', note: one(s.message, 160), why: `${st} ${one(s.reason, 60)}`.trim() };
  return { st: !st && m?.id && m.id !== n ? 'taken' : 'going' };
}
