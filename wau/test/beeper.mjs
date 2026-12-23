// A pretend Beeper: made-up people and chats behind the same addresses the real one answers on. Nothing here is real.
import http from 'node:http';
export const KEY = 'bpr_pretend-key_12345';
export function world(now = Date.UTC(2026, 11, 22, 1, 20)) {
  const ago = (min) => new Date(now - min * 60000).toISOString(), who = (id, fullName, o = {}) => ({ id, fullName, ...o }), ME = who('@me:beeper.local', 'Mira', { isSelf: true });
  let n = 100; const msg = (chatID, from, min, text, o = {}) => ({ id: 'm' + ++n, chatID, accountID: 'x', senderID: from?.id || ME.id, senderName: from?.fullName || 'Mira', isSender: !from, timestamp: ago(min), sortKey: String(1e6 - min * 10 + (n % 10)), type: 'TEXT', ...(text !== null && { text }), ...o });
  const C = [], M = new Map(), chat = (id, accountID, network, title, people, lines, o = {}) => { const list = lines.map(([f, min, text, x]) => msg(id, f, min, text, x)); M.set(id, list); C.push({ id, accountID, network, title, type: people.length > 1 ? 'group' : 'single', participants: { items: [ME, ...people], hasMore: false, total: people.length + 1 }, unreadCount: 0, lastActivity: list.at(-1)?.timestamp || ago(99999), isArchived: false, isMuted: false, isPinned: false, ...o }); };
  const hafiz = who('@h', 'Hafiz'), mei = who('@m', 'Puan Mei Ling'), kak = who('@k', 'Kak Long'), daniel = who('@d', 'Daniel Lim'), farah = who('@f', 'Cikgu Farah'), siti = who('@s', 'Siti'), raj = who('@r', 'Encik Raj'), W = 'whatsapp', T = 'telegram', I = 'instagram';
  chat('!haf:beeper.local', W, 'WhatsApp', 'Hafiz', [hafiz], [[null, 1500, 'Khamis ni free tak?'], [hafiz, 1490, 'Free lepas Asar'], [hafiz, 14, 'Jadi ke bola petang ni?'], [hafiz, 12, 'Kalau jadi aku bawa bola, kau bawa air boleh?']], { unreadCount: 2 });
  chat('!mei:beeper.local', W, 'WhatsApp', 'Puan Mei Ling', [mei], [[mei, 1330, 'Cikgu, anak saya Jia demam sejak semalam. Boleh dia hantar kerja rumah lambat sedikit?']], { unreadCount: 1 });
  chat('tg-kak', T, 'Telegram', 'Kak Long', [kak], [[null, 300, 'Kak, resipi tu ada lagi?'], [kak, 190, null, { type: 'VOICE', attachments: [{ type: 'audio', isVoiceNote: true, duration: 34 }] }]], { unreadCount: 1 });
  chat('ig-dan', I, 'Instagram', 'Daniel Lim', [daniel], [[daniel, 95, 'Is the <b>banner</b> colour okay? <a href="https://studio.example/p">See the proof</a><img src=x onerror="window.HACKED=1">']], { unreadCount: 1 });
  chat('!far:beeper.local', W, 'WhatsApp', 'Cikgu Farah', [farah], [[null, 70, 'Giliran Khamis saya ambil ya'], [farah, 65, 'Ok terima kasih cikgu 🙏']], { unreadCount: 1 });
  chat('!raj:beeper.local', W, 'WhatsApp', 'Encik Raj', [raj], [[raj, 3000, 'Boleh hantar resit?'], [null, 2990, 'Sudah saya emel tadi']]);
  chat('!old:beeper.local', W, 'WhatsApp', 'Siti', [siti], [[siti, 60000, 'Bila nak jumpa?']], { unreadCount: 1 });
  chat('!pan:beeper.local', W, 'WhatsApp', 'Panitia Bahasa Melayu', [farah, raj, siti], [[farah, 50, 'Bahan bengkel sudah dalam folder'], [raj, 44, 'Siapa boleh jaga meja pendaftaran?'], [siti, 41, 'Saya boleh pagi'], [raj, 40, '@Mira boleh ambil slot petang?']], { unreadCount: 4, unreadMentionsCount: 1 });
  chat('tg-fam', T, 'Telegram', 'Keluarga Besar', [kak, siti, hafiz], [[kak, 30, 'Sabtu ni kenduri pukul 12'], [siti, 28, null, { type: 'IMAGE', attachments: [{ type: 'img' }] }], [hafiz, 25, 'Aku bawa kuih']], { unreadCount: 3 });
  chat('!mut:beeper.local', W, 'WhatsApp', 'Jual Beli Taman', [siti, raj], [[siti, 5, 'Meja lipat RM40']], { unreadCount: 88, isMuted: true });
  chat('!me:beeper.local', W, 'WhatsApp', '', [], [[null, 4000, 'Beli susu']]);
  const accounts = [[W, 'whatsapp', 'WhatsApp', '+60 12-345 6789'], [T, 'telegram', 'Telegram', 'mira'], [I, 'instagram', 'Instagram', 'mira.cikgu']].map(([accountID, type, network, username]) => ({ accountID, bridge: { id: type + 'go', provider: 'cloud', type }, network, status: 'connected', user: { id: '@' + type, username, isSelf: true } }));
  accounts.unshift({ accountID: 'hungryserv', bridge: { id: 'hungryserv', type: 'hungryserv' }, network: 'Beeper', status: 'connected', user: { id: ME.id } });
  C.push({ id: 'joined', accountID: W, network: 'WhatsApp', title: 'Hafiz', type: 'single', merge: { chatIDs: ['!haf:beeper.local'], defaultChatID: '!haf:beeper.local' }, participants: { items: [hafiz] }, unreadCount: 2, lastActivity: ago(12) });
  return { C, M, accounts, msg, key: KEY, sent: [], seen: [], focus: [], status: 'SUCCESS', scope: 'read write', fail: '', calls: [] };
}
// One request in, [status, answer] out.
export function reply(w, method, path, auth, body, clock = Date.now) {
  const u = new URL(path, 'http://localhost:23373'), p = u.pathname.split('/').slice(2).map(decodeURIComponent), q = u.searchParams; w.calls.push(method + ' ' + path);
  // What a key may do. Older Beepers do not say (scope: null).
  if (/^\/oauth\//.test(u.pathname)) { const known = (typeof body === 'string' ? new URLSearchParams(body).get('token') : auth?.slice(7)) === w.key; return w.scope === null ? [404, { message: 'nope' }] : u.pathname === '/oauth/introspect' ? [200, known ? { active: true, scope: w.scope } : { active: false }] : known ? [200, { sub: 'x', scope: w.scope }] : [401, { message: 'Invalid token' }]; }
  if (p[0] === 'info') return [200, { app: { name: 'Beeper', version: '4.2.1' }, server: { status: 'running' } }];
  if (auth !== 'Bearer ' + w.key) return [401, { message: 'Invalid token', code: 'UNAUTHORIZED' }];
  if (w.fail) return [w.fail, { message: 'pretend trouble', code: 'X' }];
  if (p[0] === 'accounts') return [200, w.accounts]; if (p[0] === 'focus') { w.focus.push(body); return [200, { success: true }]; }
  const last = (c) => w.M.get(c.id)?.at(-1), page = (all, size, cursor, key) => { const from = cursor ? all.findIndex((x) => key(x) === cursor) + 1 : 0, items = all.slice(from, from + size); return { items, hasMore: from + size < all.length, oldestCursor: items.length ? key(items.at(-1)) : null, newestCursor: items.length ? key(items[0]) : null }; };
  if (p[0] !== 'chats') return [404, { message: 'nope' }];
  if (p.length === 1) return [200, page([...w.C].sort((a, b) => b.lastActivity.localeCompare(a.lastActivity)).map((c) => ({ ...c, ...(last(c) && { preview: last(c) }) })), +q.get('limit') || 25, q.get('cursor'), (c) => c.id)];
  const c = w.C.find((x) => x.id === p[1]); if (!c) return [404, { message: 'Chat not found', code: 'NOT_FOUND' }];
  if (method === 'POST' && !/write/.test(w.scope ?? 'write')) return [403, { message: 'Access token does not have the required scope', code: 'FORBIDDEN' }];
  if (p[2] === 'read') { c.unreadCount = 0; c.unreadMentionsCount = 0; w.seen.push(c.id); return [200, {}]; }
  if (p[2] === 'messages' && method === 'POST') {
    const id = 'wait-' + (w.sent.length + 1); w.sent.push({ chat: c.id, text: body.text }); if (w.lose) return [502, { message: 'lost' }];
    const m = { ...w.msg(c.id, null, 0, body.text), id: w.sent.length + 'done', timestamp: new Date(clock()).toISOString(), sortKey: String(2e6 + w.sent.length), pending: id }; if (!w.vanish) { w.M.get(c.id).push(m); c.lastActivity = m.timestamp; } return [200, { chatID: c.id, pendingMessageID: id }];
  }
  if (p[2] === 'messages' && p[3]) { const m = w.M.get(c.id).find((x) => x.id === p[3] || x.pending === p[3]), st = Array.isArray(w.status) ? (w.status.length > 1 ? w.status.shift() : w.status[0]) : w.status; return m ? [200, { ...m, ...(st === 'PENDING' && { id: p[3] }), ...(st && { sendStatus: { status: st, timestamp: m.timestamp, ...(/^FAIL/.test(st) && { message: 'Nombor ini tidak menerima mesej' }) } }) }] : [404, { message: 'no message' }]; }
  if (p[2] === 'messages') return [200, page([...w.M.get(c.id)].reverse(), w.page || 20, q.get('cursor'), (m) => m.sortKey)];
  return [404, { message: 'nope' }];
}
export const listen = (w, port = 23373) => new Promise((ok) => { const s = http.createServer((q, r) => { let b = ''; q.on('data', (x) => (b += x)); q.on('end', () => { const [st, out] = reply(w, q.method, q.url, q.headers.authorization, b ? (/json/.test(q.headers['content-type']) ? JSON.parse(b) : b) : null); w.last = { headers: q.headers, raw: b }; r.writeHead(st, { 'content-type': 'application/json' }); r.end(JSON.stringify(out)); }); }); s.listen(port, 'localhost', () => ok(s)); });
