// A pretend Claude viewer for tests: a small database, a made-up inbox and calendar, and ready-made answers.
// Everyone and everything here is invented. Options come from window.PRETEND.
(() => {
  const P = Object.assign({ caps: ['db', 'user', 'sample', 'mcp', 'tts', 'dictation'], data: {}, fail: {}, delay: 30 }, window.PRETEND || {});
  const log = (window.LOG = []), wait = (n = P.delay) => new Promise((r) => setTimeout(r, n));
  const err = (code) => Object.assign(new Error(code), { code });
  const D = {}, subs = new Set();
  for (const [l, docs] of Object.entries(P.data)) D[`data/users/u1/lists/${l}`] = new Map(Object.entries(docs));
  const col = (path, ord, lim) => ({
    orderBy: (f, dir) => col(path, [f, dir], lim), limit: (n) => col(path, ord, n),
    doc: (id) => ({
      async set(v) { await wait(5); if (P.fail.db) throw err('unavailable'); (D[path] ||= new Map()).set(id, structuredClone(v)); log.push(['set', path, id, v]); fire(path); },
      async delete() { await wait(5); D[path]?.delete(id); log.push(['delete', path, id]); fire(path); },
    }),
    onSnapshot(ok) { const s = { path, ord, lim, ok }; subs.add(s); setTimeout(() => send(s), 20); return () => subs.delete(s); },
  });
  const send = ({ path, ord, lim, ok }) => {
    let docs = [...(D[path] || new Map())].map(([id, v]) => ({ id, exists: true, data: () => Object.freeze(structuredClone(v)) }));
    if (ord) docs.sort((a, b) => (a.data()[ord[0]] < b.data()[ord[0]] ? -1 : 1) * (ord[1] === 'desc' ? -1 : 1));
    if (lim) docs = docs.slice(0, lim);
    ok({ docs, empty: !docs.length, metadata: { fromCache: false } });
  };
  const fire = (path) => subs.forEach((s) => s.path === path && send(s));
  const iso = (d, t) => `${d}T${t}:00+08:00`, T = P.today || '2026-12-22', Y = P.yesterday || '2026-12-21';
  const msg = (id, from, email, subject, snippet, date, body) => ({ id: 't' + id, messageCount: 1, viewUrl: 'https://mail.google.com/mail/u/0/#inbox/t' + id, messages: [{ id: 'm' + id, sender: email, subject, snippet, date, labelIds: ['INBOX', 'UNREAD'], addressDisplayNames: [{ displayName: from, emailAddress: email }], toRecipients: ['me@example.com'], plaintextBody: body || snippet }] });
  const MAIL = [
    msg(1, 'Puan Rohani Salleh', 'rohani@sekolah.example', 'Jadual bengkel guru Januari', 'Assalamualaikum cikgu, boleh sahkan kehadiran sebelum esok?', iso(T, '06:42'), 'Assalamualaikum cikgu,\n\nBengkel guru akan diadakan pada 9 Januari, 8.30 pagi hingga 1 tengah hari di Dewan Seri Kenanga. Boleh cikgu sahkan kehadiran sebelum tengah hari esok supaya saya boleh tempah makanan?\n\nJika cikgu mahu bentang satu slot 20 minit, maklumkan sekali.\n\nTerima kasih,\nRohani'),
    msg(2, 'Daniel Lim', 'daniel@studio.example', 'Quote for the class banner', 'Hi, the banner is RM180. Shall I print it this week?', iso(Y, '18:05'), 'Hi,\n\nThe 6 x 3 ft banner comes to RM180 including delivery. If you confirm by Wednesday I can have it printed before the new term.\n\nWould you like matte or gloss?\n\nDaniel'),
    msg(3, 'Perpustakaan Awam', 'no-reply@pustaka.example', 'Peringatan pulangan buku', 'Dua buku perlu dipulangkan pada 23 Disember.', iso(Y, '09:00')),
    msg(4, 'Kedai Kopi Senja', 'hello@kopi.example', 'Menu baharu minggu ini', 'Cuba menu baharu kami.', iso(Y, '08:00')),
    msg(5, 'Resit Bayaran', 'no-reply@bayar.example', 'Resit anda', 'Terima kasih atas pembayaran.', iso(Y, '07:00')),
  ];
  // A fuller inbox: [name, address, subject, words, day, tab, pile, ms, en, due]
  const D2 = '2026-12-20', D3 = '2026-12-18', MORE = [
    ['Cikgu Farah Idris', 'farah@sekolah.example', 'Boleh tukar jadual bertugas?', 'Boleh kita tukar giliran Khamis ini? Saya ada temu janji.', Y, '', 'reply', 'Minta tukar giliran bertugas hari Khamis kerana ada temu janji.', 'Asks to swap Thursday duty because of an appointment.', '2026-12-24'],
    ['Aiman Zulkifli', 'aiman@keluarga.example', 'Kenduri hujung minggu', 'Jadi datang tak Sabtu ni? Mak nak tahu berapa orang.', D2, '', 'reply', 'Tanya sama ada anda datang kenduri Sabtu dan berapa orang.', 'Asks if you are coming to Saturday’s kenduri and how many of you.', '2026-12-26'],
    ['Pejabat Pendidikan Daerah', 'no-reply@ppd.example', 'Kemas kini profil guru', 'Sila kemas kini profil sebelum 31 Disember.', D2, 'UPDATES', 'act', 'Profil guru perlu dikemas kini sebelum 31 Disember.', 'Your teacher profile must be updated before 31 December.', '2026-12-31'],
    ['Syarikat Internet', 'bil@internet.example', 'Bil Disember', 'Jumlah RM129.00, bayar sebelum 28 Disember.', D2, 'UPDATES', 'act', 'Bil internet RM129 perlu dibayar sebelum 28 Disember.', 'The RM129 internet bill is due before 28 December.', '2026-12-28'],
    ['Pos Laju Rasmi', 'track@pos-1aju.example', 'Bungkusan anda ditahan', 'Bayar RM2.50 dan sahkan kad anda sekarang.', Y, '', 'scam', 'Mengaku Pos Laju tetapi alamatnya lain, dan meminta nombor kad.', 'Claims to be the courier from a different address, and asks for a card number.'],
    ['Kelab Robotik', 'kelab@robotik.example', 'Gambar pertandingan', 'Gambar sudah dimuat naik ke folder kelab.', D3, '', 'know', 'Gambar pertandingan sudah ada dalam folder kelab.', 'The competition photos are in the club folder.'],
    ['Kedai Buku Ilham', 'pesanan@ilham.example', 'Pesanan dihantar', 'Buku anda dalam perjalanan.', D3, 'UPDATES', 'know', 'Buku yang dipesan sudah dihantar dan sampai esok.', 'The books you ordered are on their way and arrive tomorrow.'],
    ...['Jualan 12.12 disambung', 'Baucar RM10 menunggu', 'Tawaran penghantaran percuma', 'Pilihan minggu ini untuk anda', 'Mata ganjaran hampir tamat', 'Koleksi raya awal', 'Ulasan baharu untuk senarai anda', 'Undangan webinar percuma', 'Surat berita Disember'].map((x, i) => [['Pasar Dalam Talian', 'Kedai Kopi Senja', 'Rangkaian Sosial', 'Akademi Digital'][i % 4], ['jualan@pasar.example', 'hello@kopi.example', 'notis@sosial.example', 'webinar@akademi.example'][i % 4], x, x + '. Lihat sekarang.', i < 4 ? D2 : D3, i % 4 === 2 ? 'SOCIAL' : 'PROMOTIONS', 'go']),
  ];
  MAIL.forEach((m, i) => { m.pile = [['reply', 'Mahu pengesahan kehadiran bengkel 9 Januari, dan slot jika mahu bentang.', 'Wants you to confirm the 9 January workshop, and a slot if you will present.', '2026-12-23'], ['reply', 'Sepanduk RM180 termasuk hantar; tanya matte atau gloss.', 'The banner is RM180 delivered; asks matte or gloss.', '2026-12-23'], ['act', 'Dua buku perpustakaan perlu dipulangkan esok.', 'Two library books are due back tomorrow.', '2026-12-23'], ['go'], ['know', 'Resit pembayaran semalam.', 'The receipt for yesterday’s payment.']][i]; });
  MORE.forEach(([from, email, subject, words, date, tab, p, ms, en, due], i) => { const m = msg(20 + i, from, email, subject, words, iso(date, `${String(17 - (i % 9)).padStart(2, '0')}:1${i % 10}`), P.bodies?.[email]); if (tab) m.messages[0].labelIds.push('CATEGORY_' + tab); if (i % 3 === 1) m.messages[0].labelIds.splice(1, 1); m.pile = [p, ms, en, due]; MAIL.push(m); });
  for (let i = 0; i < (P.extra || 0); i++) { const m = msg(100 + i, 'Pasar Dalam Talian', 'jualan@pasar.example', `Tawaran ${i + 1}`, 'Lihat sekarang.', iso('2026-12-10', '08:00')); m.pile = ['go']; MAIL.push(m); }
  if (P.sent) MAIL[1].messages.push({ ...MAIL[1].messages[0], id: 'm2b', sender: 'me@example.com', toRecipients: ['daniel@studio.example'], labelIds: ['INBOX', 'SENT'], snippet: 'Matte please.' });
  if (P.tidy !== undefined) MAIL.splice(P.tidy);
  const BIN = new Set(), IN = (m) => m.messages.at(-1).labelIds.includes('INBOX') && !BIN.has(m.id); window.MAIL = MAIL; window.BIN = BIN;
  const NEXT = { ms: 'Bayar bil internet', en: 'Pay the internet bill' };
  const SORTED = (input) => { const rows = input.split('<data>\n')[1].split('\n').filter((l) => l[0] === '{').map((l) => JSON.parse(l)), of = (r) => MAIL.find((m) => m.messages[0].subject === r.subject).pile; const go = rows.filter((r) => of(r)[0] === 'go').map((r) => r.n); return [JSON.stringify({ go }), ...rows.filter((r) => of(r)[0] !== 'go').map((r) => { const [p, ms, en, due] = of(r); return JSON.stringify({ n: r.n, p: p === 'scam' ? 'know' : p, ms, en, due: due || null, ...(p === 'scam' && { scam: true }), ...(['reply', 'act'].includes(p) && { next: p === 'act' ? NEXT : { ms: 'Jawab ' + r.from, en: 'Answer ' + r.from } }) }); }), 'ini bukan JSON', '{"n":999,"p":"go"}'].join('\n'); };
  const BRIEF = { say: { ms: 'Puan Rohani perlukan pengesahan bengkel sebelum tengah hari esok. Anda ada mesyuarat panitia pukul 2.30 petang, dan laporan kokurikulum sudah lewat sehari.', en: 'Puan Rohani needs your workshop confirmation before noon tomorrow. You have the panel meeting at 2.30 pm, and the co-curriculum report is a day late.' },
    mail: [{ id: 't1', do: 'reply', gist: { ms: 'Mahu anda sahkan kehadiran bengkel 9 Januari, dan sama ada mahu bentang satu slot.', en: 'Wants you to confirm the 9 January workshop, and whether you will present a slot.' }, next: { ms: 'Sahkan kehadiran bengkel guru', en: 'Confirm the teachers’ workshop' }, due: '2026-12-23' },
      { id: 't2', do: 'reply', gist: { ms: 'Sepanduk kelas RM180; tanya sama ada mahu matte atau gloss.', en: 'The class banner is RM180; asks whether you want matte or gloss.' }, next: { ms: 'Sahkan cetakan sepanduk', en: 'Confirm the banner print' }, due: '2026-12-23' },
      { id: 't3', do: 'act', gist: { ms: 'Dua buku perlu dipulangkan esok.', en: 'Two library books are due back tomorrow.' }, next: { ms: 'Pulangkan dua buku perpustakaan', en: 'Return two library books' }, due: '2026-12-23' }] };
  const SORT = { items: [{ type: 'task', title: 'Hantar RPH', area: 'work', due: '2026-12-23', time: '10:00', note: '', steps: [] }, { type: 'task', title: 'Beli hadiah hari jadi Adik', area: 'me', due: '2026-12-26', time: null, note: '', steps: [] }, { type: 'note', title: 'Aktiviti kelas guna lagu', area: 'work', due: null, time: null, note: 'Idea: ajar kata kerja guna lagu rakyat, setiap kumpulan reka gerak tangan sendiri.', steps: [] }] };
  const DRAFT = 'Waalaikumussalam Puan Rohani,\n\nTerima kasih atas jemputan. Saya sahkan kehadiran untuk bengkel pada 9 Januari, 8.30 pagi di Dewan Seri Kenanga.\n\nSaya juga berminat untuk bentang satu slot 20 minit. Tajuknya akan saya maklumkan kemudian.\n\nTerima kasih.';
  const NEWMAIL = 'Subject: Pinjam dewan petang Jumaat\n\nAssalamualaikum Encik Razak,\n\nBoleh kami pinjam dewan pada petang Jumaat ini, dari pukul 2 hingga 4?\n\nTerima kasih,\nMira';
  const sample = async (input, o = {}) => {
    log.push(['sample', input]); if (P.fail.sample) { await wait(); throw err(P.fail.sample); }
    const say = /^Sort the inbox/.test(input) ? (P.cut && !window.UNCUT ? SORTED(input).split('\n').slice(0, P.cut).join('\n') : SORTED(input)) : /^Write a new email/.test(input) ? NEWMAIL : DRAFT;
    let out = ''; for (const w of say === DRAFT ? DRAFT.split(/(?<= )/) : say.split(/(?<=\n)/)) { if (o.signal?.aborted) throw err('cancelled'); out += w; o.onText?.({ text: out }); await wait(P.slow || 4); }
    return { text: out };
  };
  sample.json = async (input) => { log.push(['json', input]); await wait(P.think || P.delay); if (P.fail.sample) throw err(P.fail.sample); return structuredClone(/daily briefing/.test(input) ? BRIEF : SORT); };
  const EV = { c1: [{ id: 'e1', summary: 'Mesyuarat panitia', start: { dateTime: iso(T, '14:30') }, end: { dateTime: iso(T, '15:30') }, location: 'Bilik gerakan', htmlLink: 'https://calendar.google.com/x', status: 'confirmed' }], c2: [{ id: 'e2', summary: 'Cuti sekolah', start: { date: Y }, end: { date: '2026-12-30' }, htmlLink: 'https://calendar.google.com/y', status: 'confirmed' }], c3: null };
  let made = 0; window.CAL = EV; P.mute ||= 0;
  const mcp = { async callTool(server, tool, input) {
    log.push(['mcp', server, tool, input]); await wait();
    if (P.fail[server]) throw err(P.fail[server]); if (P.fail[tool]) throw err(P.fail[tool]);
    const ok = (payload) => ({ payload });
    if (P.deaf && ['trash_thread', 'unlabel_thread'].includes(tool) && P.deaf.includes(input.threadId)) throw Object.assign(err('server_unavailable'), { retryable: true, retryAfterMs: 20 });
    if (tool === 'search_threads') {
      if (/is:unread/.test(input.query)) return ok({ threads: MAIL.slice(0, 5).filter(IN) });
      const all = MAIL.filter(IN), at = +(input.pageToken || 0), size = input.pageSize || 20; return ok({ threads: all.slice(at, at + size).map((m) => ({ ...m, messages: m.messages.slice(-1) })), ...(at + size < all.length && { nextPageToken: String(at + size) }) });
    }
    if (tool === 'trash_thread') { BIN.add(input.threadId); const m = MAIL.find((x) => x.id === input.threadId); m?.messages.forEach((x) => { x.labelIds = x.labelIds.filter((l) => l !== 'INBOX'); }); return ok({}); }
    if (tool === 'untrash_thread') { BIN.delete(input.threadId); return ok({}); }
    if (tool === 'label_thread' || tool === 'unlabel_thread') { const m = MAIL.find((x) => x.id === input.threadId); m?.messages.forEach((x) => { x.labelIds = x.labelIds.filter((l) => !input.labelIds.includes(l)).concat(tool === 'label_thread' ? input.labelIds : []); }); return ok({}); }
    if (tool === 'get_thread') return ok(MAIL.find((m) => m.id === input.threadId));
    if (tool === 'list_calendars') return ok({ calendars: Object.keys(EV).map((id) => ({ id, summary: id, timeZone: 'Asia/Kuala_Lumpur' })) });
    if (tool === 'list_events' && !input.calendarId) return ok({ events: EV.c1 });
    if (tool === 'list_events') return ok(EV[input.calendarId] ? { events: EV[input.calendarId], timeZone: 'Asia/Kuala_Lumpur' } : { timeZone: 'Asia/Kuala_Lumpur' });
    if (tool === 'create_event') {
      const e = { id: 'w' + ++made, summary: input.summary, description: input.description, status: 'confirmed', start: { dateTime: input.startTime + '+08:00' }, htmlLink: 'https://calendar.google.com/w' }; EV.c1.push(e);
      if (P.mute-- > 0) throw err('server_unavailable'); return ok(e);
    }
    if (tool === 'update_event' || tool === 'delete_event') {
      const n = EV.c1.findIndex((e) => e.id === input.eventId); if (n < 0) throw Object.assign(err('tool_error'), { message: 'Not Found' });
      if (tool === 'delete_event') EV.c1.splice(n, 1); else Object.assign(EV.c1[n], { summary: input.summary, start: { dateTime: input.startTime + '+08:00' } }); return ok({ id: input.eventId });
    }
    return ok({ id: 'done' });
  } };
  const H = { final: [], partial: [], state: [] }, on = (k) => (f) => { H[k].push(f); return () => (H[k] = H[k].filter((x) => x !== f)); };
  const dictation = { onFinal: on('final'), onPartial: on('partial'), onState: on('state'), async start(o) { log.push(['dictate', o]); H.state.forEach((f) => f({ state: 'listening' })); await wait(60); H.partial.forEach((f) => f({ text: 'esok hantar' })); await wait(60); H.final.forEach((f) => f({ text: 'esok hantar RPH pukul 10 pagi' })); }, async stop() { H.state.forEach((f) => f({ state: 'idle', reason: 'stopped' })); } };
  const tts = { speak: async (x, o) => { log.push(['speak', x, o]); await wait(400); }, stop() {} };
  const all = { db: { collection: (p) => col(p) }, user: { id: async () => 'u1' }, sample, mcp, dictation, tts };
  if (P.caps.length) window.claude = { use: async (n) => { await wait(10); return P.caps.includes(n) ? all[n] : null; } };
})();
