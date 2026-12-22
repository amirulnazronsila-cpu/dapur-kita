// What a person does in Wau, start to finish, with a made-up inbox. node test/flows.mjs
import assert from 'node:assert/strict';
import { visit, DAY, end } from './kit.mjs';
const ON = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true } } };
const SCHED = { id: 'trig_x', at: '06:00', on: true };
// What a careless morning run might leave: a bad link, a missing field, an unknown kind.
const AUTO = { date: '2026-12-22', at: '05:52', by: 'auto', say: { ms: 'Puan Rohani menunggu jawapan.', en: 'Puan Rohani is waiting.' }, rest: '3', missing: [{ ms: 'Kalendar tidak dapat dibaca.', en: 'The calendar could not be read.' }], events: [{ id: 'e9', title: 'Taklimat', date: '2026-12-22', time: '10:00', url: 'javascript:alert(1)' }, { id: 'bad' }],
  mail: [{ id: 't1', from: 'Puan Rohani', subject: 'Bengkel', date: 'semalam', url: 'javascript:alert(1)', do: 'reply', gist: { ms: 'Sahkan kehadiran.' }, next: { ms: 'Sahkan' }, due: 'esok' }, { id: 't2', do: 'wave' }, null] };
const log = (p, kind) => p.evaluate((k) => window.LOG.filter((x) => !k || x[0] === k), kind);
const calls = async (p, tool) => (await log(p, 'mcp')).filter((x) => x[2] === tool);
const saved = async (p, l) => (await log(p, 'set')).filter((x) => x[1].endsWith('/' + l)).map((x) => x[3]);
const nap = (p, n = 300) => p.waitForTimeout(n);
const written = (p) => p.waitForFunction(() => document.querySelector('#rp-text')?.value.endsWith('Terima kasih.') && !document.querySelector('dialog .foot .go.red')?.disabled);
const text = (p, s = 'body') => p.locator(s).innerText();
const T = {
  async 'first visit asks before reading anything'() {
    const p = await visit({ data: {} });
    assert.equal((await log(p, 'mcp')).length, 0); assert.equal((await log(p, 'json')).length, 0);
    await p.click('text=Sediakan taklimat pertama'); await nap(p, 500);
    assert.match(await text(p, '.say'), /Puan Rohani/); assert.equal((await saved(p, 'prefs')).at(-1).on, true);
    const d = (await saved(p, 'days')).at(-1); assert.equal(d.mail.length, 3); assert.equal(d.rest, 2); assert.equal(d.events.length, 2);
    assert.equal(d.mail[2].do, 'act'); return p;
  },
  async 'same day does not prepare twice, next day does'() {
    const day = { date: '2026-12-22', at: '07:00', say: { ms: 'Lama', en: 'Old' }, mail: [], rest: 0, missing: [], events: [] };
    const [a, b] = await Promise.all([visit({ data: { ...ON, days: { '2026-12-22': day } } }), visit({ data: { ...ON, days: { '2026-12-21': { ...day, date: '2026-12-21' } } } })]);
    await nap(b, 400); assert.equal((await log(a, 'json')).length, 0); assert.match(await text(a, '.say'), /Lama/); assert.equal((await calls(a, 'list_events')).length, 3);
    assert.equal((await log(b, 'json')).length, 1); assert.match(await text(b, '.say'), /Puan Rohani/); await b.close(); return a;
  },
  async 'auto off waits for a press'() {
    const p = await visit({ data: { ...ON, prefs: { me: { on: true, auto: false } } } }); assert.equal((await log(p, 'json')).length, 0); assert.match(await text(p), /belum disediakan/); return p;
  },
  async 'reply: drafted, checked, sent once'() {
    const p = await visit({ data: ON }); await p.click('.mail .pill.on'); await written(p);
    assert.match(await p.inputValue('#rp-text'), /Waalaikumussalam/); assert.equal((await calls(p, 'reply')).length, 0);
    await p.click('.chips button >> nth=2'); await nap(p, 60); await written(p); assert.match((await log(p, 'sample')).at(-1)[1], /Minta masa/);
    await p.fill('#rp-text', 'Baik puan, saya hadir.'); await p.click('text=Hantar kepada Puan Rohani Salleh'); await nap(p, 500);
    const r = await calls(p, 'reply'); assert.equal(r.length, 1); assert.deepEqual(r[0][3], { messageId: 'm1', body: 'Baik puan, saya hadir.' });
    assert.equal((await calls(p, 'unlabel_thread')).length, 1); assert.equal((await saved(p, 'days')).at(-1).mail[0].state, 'replied'); assert.match(await text(p), /Balasan dihantar kepada Puan Rohani/);
    assert.equal(await p.locator('dialog[open]').count(), 0); return p;
  },
  async 'reply: typing takes over, and a half-written draft cannot be sent'() {
    const p = await visit({ data: ON, slow: 40 }); await p.click('.mail .pill.on'); await p.waitForFunction(() => document.querySelector('#rp-text')?.value.length > 20); const send = p.locator('dialog .foot .go.red');
    assert.ok(await send.isDisabled()); await p.click('#rp-text'); await p.keyboard.type('!'); assert.ok(await send.isEnabled()); const mine = await p.inputValue('#rp-text'); assert.ok(mine.endsWith('!') && mine.length < 200); await nap(p, 500); assert.equal(await p.inputValue('#rp-text'), mine); return p;
  },
  async 'chat: no link while the answer is still being written'() {
    const p = await visit({ data: ON, slow: 40 }); await p.click('text=Balas WhatsApp'); await p.fill('#ch-num', '0123456789'); await p.click('text=Tulis balasan'); await nap(p, 300); assert.equal(await p.locator('dialog a.go').count(), 0); await p.click('dialog >> text=Berhenti'); assert.equal(await p.locator('dialog a.go').count(), 1); return p;
  },
  async 'reply: unclear answer warns instead of inviting a second send'() {
    const p = await visit({ data: ON, fail: { reply: 'server_unavailable' } }); await p.click('.mail .pill.on'); await written(p); await p.click('text=Hantar kepada'); await nap(p, 300);
    assert.match(await text(p, 'dialog'), /Semak folder Sent/); assert.match(await p.inputValue('#rp-text'), /Waalaikumussalam/); return p;
  },
  async 'reply: save as draft'() {
    const p = await visit({ data: ON }); await p.click('.mail .pill.on'); await written(p); await p.click('text=Simpan draf'); await nap(p);
    const r = await calls(p, 'create_draft'); assert.equal(r[0][3].replyToMessageId, 'm1'); assert.equal(r[0][3].subject, 'Re: Jadual bengkel guru Januari'); assert.deepEqual(r[0][3].to, ['rohani@sekolah.example']); assert.equal((await calls(p, 'reply')).length, 0); return p;
  },
  async 'reply: closing keeps what was typed'() {
    const p = await visit({ data: ON }); await p.click('.mail .pill.on'); await written(p); await p.fill('#rp-text', 'Separuh siap'); await p.keyboard.press('Escape'); await p.click('.mail .pill.on'); await nap(p, 400); assert.equal(await p.inputValue('#rp-text'), 'Separuh siap'); return p;
  },
  async 'mail to task, and done with it'() {
    const p = await visit({ data: ON }); await p.click('.mail li:nth-child(3) .pill >> nth=0'); await nap(p, 150);
    const k = (await saved(p, 'tasks')).at(-1); assert.equal(k.title, 'Pulangkan dua buku perpustakaan'); assert.equal(k.due, '2026-12-23'); assert.equal(k.link.kind, 'mail');
    await p.click('.mail li:nth-child(2) .pill.bare'); await nap(p, 150); assert.equal(await p.locator('.mail li').count(), 2); assert.equal((await calls(p, 'unlabel_thread'))[0][3].threadId, 't2'); return p;
  },
  async 'Gmail down: the day still opens'() {
    const p = await visit({ data: ON, fail: { Gmail: 'needs_reauth' } }); await nap(p, 300); assert.match(await text(p), /Gmail belum bersambung/); assert.match(await text(p, '.say'), /mesyuarat/); return p;
  },
  async 'Claude not allowed: says how to fix it'() {
    const p = await visit({ data: ON, fail: { sample: 'not_granted' } }); await nap(p, 300); assert.match(await text(p, '[role=alert]'), /Permissions/); assert.ok(await p.locator('text=Sediakan taklimat hari ini').isEnabled()); return p;
  },
  async 'capture: sorted, trimmed, saved'() {
    const p = await visit({ data: ON }); await p.click('.catch'); await p.fill('#cap-text', 'esok hantar RPH sebelum 10, hadiah adik, idea lagu'); await p.click('.foot .go'); await nap(p, 300);
    assert.equal(await p.locator('.found li').count(), 3); await p.click('.found li:nth-child(2) .round'); await p.click('text=Simpan 2'); await nap(p, 200);
    assert.equal((await saved(p, 'tasks')).at(-1).time, '10:00'); assert.match((await saved(p, 'notes')).at(-1).text, /^Aktiviti kelas guna lagu\nIdea/); return p;
  },
  async 'capture: by voice'() {
    const p = await visit({ data: ON, width: 1280 }); await p.click('.top .go'); await p.click('.mic'); await nap(p, 300); assert.match(await p.inputValue('#cap-text'), /esok hantar RPH/); assert.deepEqual((await log(p, 'dictate'))[0][1], { language: 'ms' });
    await p.click('.mic'); await p.click('text=Simpan sebagai nota'); await nap(p, 150); assert.match((await saved(p, 'notes')).at(-1).text, /esok hantar RPH/); return p;
  },
  async 'phone without voice: keyboard hint'() {
    const p = await visit({ data: ON, caps: ['db', 'user', 'sample', 'mcp'] }); await p.click('.catch'); assert.match(await text(p, 'dialog'), /mikrofon pada papan kekunci/); assert.equal(await p.locator('.mic').count(), 0); return p;
  },
  async 'chat links open the right app with the text typed'() {
    const p = await visit({ data: ON }); await p.click('text=Balas WhatsApp'); await p.fill('#ch-who', 'Hafiz'); assert.equal(await p.inputValue('#ch-num'), '012-345 6789');
    await p.fill('#ch-msg', 'Jadi tak?'); await p.fill('#rp-text', 'Jadi! Jumpa 6.15 & bawa bola'); const href = () => p.getAttribute('dialog a.go', 'href');
    assert.equal(await href(), 'https://wa.me/60123456789?text=Jadi!%20Jumpa%206.15%20%26%20bawa%20bola');
    await p.click('dialog .seg button >> nth=1'); await p.fill('#ch-num', '@hafiz_88'); assert.match(await href(), /^https:\/\/t\.me\/hafiz_88\?text=Jadi!/);
    await p.click('dialog .seg button >> nth=2'); assert.equal(await href(), 'https://ig.me/m/hafiz_88'); await p.click('dialog .seg button >> nth=3'); assert.equal(await href(), 'https://www.tiktok.com/messages');
    await p.click('dialog .seg button >> nth=0'); await p.fill('#ch-num', '+60 12-345 6789'); assert.match(await href(), /wa\.me\/60123456789/);
    await p.click('text=Ingatkan saya nanti'); await nap(p, 150); const k = (await saved(p, 'tasks')).at(-1); assert.equal(k.title, 'Balas Hafiz di WhatsApp'); assert.equal(k.link.kind, 'chat'); return p;
  },
  async 'tasks: add, finish, undo, edit, delete'() {
    const p = await visit({ data: ON, hash: '#tasks' }); await p.fill('#quick', 'hantar borang esok 3 petang'); assert.match(await text(p, '.guess'), /Esok, 3 petang/i); await p.keyboard.press('Enter'); await nap(p, 100);
    let k = (await saved(p, 'tasks')).at(-1); assert.equal(k.due, '2026-12-23'); assert.equal(k.time, '15:00'); assert.match(k.title, /hantar borang/i);
    await p.click('.group.hot .tick'); await nap(p, 100); assert.equal(await p.locator('.group.hot').count(), 0); await p.click('text=Buat asal'); await nap(p, 100); assert.equal(await p.locator('.group.hot').count(), 1);
    await p.click('.group.hot .row'); await p.fill('#tk-title', 'Laporan baharu'); await p.fill('#tk-time', '09:45'); await p.click('dialog >> text=Simpan'); await nap(p, 100); k = (await saved(p, 'tasks')).at(-1); assert.equal(k.title, 'Laporan baharu'); assert.equal(k.time, '09:45');
    await p.click('.group.hot .row'); await p.click('dialog >> text=Padam'); await nap(p, 100); assert.equal((await log(p, 'delete')).length, 1); await p.click('text=Buat asal'); await nap(p, 100); assert.equal(await p.locator('.group.hot').count(), 1);
    await p.click('main .seg button >> nth=1'); await nap(p, 100); assert.ok(!(await text(p, 'main')).includes('Telefon klinik')); return p;
  },
  async 'a finished kite flies off'() {
    const p = await visit({ data: ON }); await p.waitForFunction(() => document.querySelectorAll('button.kite').length === 4 && !document.querySelector('.busy')); await p.click('.rows .tick[aria-label*="klinik"]'); await p.waitForFunction(() => document.querySelectorAll('button.kite').length === 3); assert.match(await text(p, '#nextup'), /2:30/); return p;
  },
  async 'goals climb'() {
    const p = await visit({ data: ON, hash: '#goals' }); const up = () => p.locator('.climb >> nth=0').locator('.air').evaluate((e) => +e.style.getPropertyValue('--up')); assert.ok(Math.abs(await up() - 2 / 3) < 0.01);
    await p.click('.climb >> nth=0 >> .tick >> nth=2'); await nap(p, 300); assert.match(await text(p, 'main'), /Sampai ke puncak/); assert.equal((await saved(p, 'goals')).at(-1).steps[2].done, true);
    await p.click('text=Matlamat baharu'); await p.fill('#gl-title', 'Baca 12 buku'); await p.fill('#gl-steps', 'Buku 1\nBuku 2'); await p.click('dialog >> text=Simpan'); await nap(p, 150); assert.equal((await saved(p, 'goals')).at(-1).steps.length, 2); return p;
  },
  async 'notes: write, find, pin'() {
    const p = await visit({ data: ON, hash: '#notes' }); await p.click('.quick .go'); await p.fill('#nt-text', 'Nombor lif\n42'); await p.keyboard.press('Escape'); await p.click('.quick .go'); assert.equal(await p.inputValue('#nt-text'), 'Nombor lif\n42'); await p.click('label.switch'); await p.click('dialog >> text=Simpan >> nth=-1'); await nap(p, 150); const n = (await saved(p, 'notes')).at(-1); assert.equal(n.pinned, true);
    await p.fill('#find', 'sambal'); await nap(p, 100); assert.equal(await p.locator('.paper').count(), 1); await p.fill('#find', 'zzz'); await nap(p, 100); assert.match(await text(p, 'main'), /Tiada nota dengan/); return p;
  },
  async 'an email that needs doing can be opened in Gmail'() {
    const d = { ...AUTO, missing: [], mail: [{ id: 't9', from: 'Google', subject: 'Amaran', date: '2026-12-21T08:06:23Z', url: 'https://mail.google.com/mail/#all/x', do: 'act', gist: { ms: 'Semak akses.', en: 'Check access.' }, next: { ms: 'Semak', en: 'Check' }, due: null, state: null }] };
    const p = await visit({ data: { days: { '2026-12-22': d }, prefs: { me: { sched: SCHED } } } }); const a = p.locator('.mail a'); assert.equal(await a.getAttribute('href'), 'https://mail.google.com/mail/#all/x'); assert.equal(await a.getAttribute('aria-label'), 'Buka di Gmail');
    const top = (n) => p.locator('.mail .acts > *').nth(n).evaluate((e) => e.getBoundingClientRect().top); assert.equal(await top(0), await top(2), 'the buttons do not fit on one line'); return p;
  },
  async 'both languages, everywhere'() {
    const p = await visit({ data: ON }); await p.click('#langbtn'); await nap(p, 200); assert.match(await text(p, 'h1'), /Good morning, Mira/); assert.match(await text(p, '.say'), /needs your workshop/); assert.equal(await p.getAttribute('html', 'lang'), 'en');
    await p.click('#setbtn'); await p.click('dialog .seg button >> nth=0'); await nap(p, 200); assert.match(await text(p, 'dialog'), /Tetapan/); await p.keyboard.press('Escape'); assert.match(await text(p, 'h1'), /Selamat pagi/); return p;
  },
  async 'outside Claude: works on this device'() {
    const p = await visit({ caps: [], hash: '#tasks' }); await p.fill('#quick', 'beli susu'); await p.keyboard.press('Enter'); await nap(p, 150); await p.reload(); await nap(p, 400); assert.match(await text(p, 'main'), /beli susu/i);
    await p.goto(p.url().replace('#tasks', '#today')); await nap(p, 200); assert.match(await text(p), /peranti ini sahaja/); await p.click('.catch'); await p.fill('#cap-text', 'bayar bil esok'); await p.click('.foot .go'); await nap(p, 200); assert.equal(await p.locator('.found li').count(), 1); return p;
  },
  async 'alerts: offered, set, moved, removed, brought back'() {
    const p = await visit({ data: ON }); await nap(p, 400); assert.equal((await calls(p, 'create_event')).length, 0); await p.click('text=Ya, hidupkan');
    await p.waitForFunction(() => window.LOG.filter((x) => x[2] === 'create_event').length === 4 && document.querySelectorAll('.bell').length === 3); await p.waitForFunction(() => /akan berbunyi/.test(document.querySelector('#toast').innerText)); assert.equal(await p.locator('.offer').count(), 0);
    const b = (await calls(p, 'create_event')).map((x) => x[3]).find((x) => x.summary === 'Telefon klinik gigi');
    assert.equal(b.startTime, '2026-12-22T11:30:00'); assert.equal(b.endTime, '2026-12-22T11:45:00'); assert.equal(b.timeZone, 'Asia/Kuala_Lumpur'); assert.deepEqual(b.overrideReminders, [{ method: 'popup', minutes: 10 }]); assert.match(b.description, /wau:b$/); assert.equal(b.visibility, 'private'); assert.ok(!('attendees' in b));
    await p.click('text=Kemas kini'); await nap(p, 700); assert.equal(await p.locator('.rows >> text=Telefon klinik gigi').count(), 1, 'its own calendar entry is shown twice');
    await p.click('.rows .row:has-text("klinik")'); await p.fill('#tk-time', '12:15'); await p.click('dialog >> text=Simpan'); await nap(p, 700); let u = await calls(p, 'update_event'); assert.equal(u.length, 1); assert.equal(u[0][3].startTime, '2026-12-22T12:15:00'); assert.equal((await calls(p, 'create_event')).length, 4);
    await p.click('.rows .tick[aria-label*="klinik"]'); await p.waitForFunction(() => window.LOG.some((x) => x[2] === 'delete_event')); assert.equal((await calls(p, 'delete_event'))[0][3].eventId, u[0][3].eventId);
    await p.click('text=Buat asal'); await p.waitForFunction(() => window.LOG.filter((x) => x[2] === 'create_event').length === 5); await nap(p, 200); assert.equal(await p.locator('.bell').count(), 3); return p;
  },
  async 'alerts: no answer from the calendar never makes a second one'() {
    const p = await visit({ data: { ...ON, tasks: { b: ON.tasks.b } }, mute: 1 }); await nap(p, 400); await p.click('text=Ya, hidupkan'); await nap(p, 500); assert.match(await text(p, '#toast'), /belum dibuat/); assert.equal(await p.locator('.bell').count(), 0);
    await p.click('.rows .row:has-text("klinik")'); await p.fill('#tk-note', 'x'); await p.click('dialog >> text=Simpan'); await nap(p, 900); assert.equal((await calls(p, 'create_event')).length, 1); assert.equal(await p.evaluate(() => window.CAL.c1.length), 2); assert.equal(await p.locator('.bell').count(), 1); return p;
  },
  async 'alerts: refused, says so and how to fix it'() {
    const p = await visit({ data: ON, fail: { create_event: 'not_granted' } }); await nap(p, 400); await p.click('text=Ya, hidupkan'); await nap(p, 500); assert.match(await text(p, '#toast'), /Google Calendar tidak dibenarkan/); assert.equal((await calls(p, 'create_event')).length, 1);
    await p.click('#setbtn'); assert.match(await text(p, '.auto .warn >> visible=true'), /Permissions/); return p;
  },
  async 'alerts: one task its own way, then all off'() {
    const p = await visit({ data: { ...ON, prefs: { me: { ...ON.prefs.me, remind: { on: true, lead: 30 } } } } }); await p.waitForFunction(() => window.LOG.filter((x) => x[2] === 'create_event').length === 4); await nap(p, 200);
    assert.equal((await calls(p, 'create_event'))[0][3].overrideReminders[0].minutes, 30); await p.click('.rows .row:has-text("Bola sepak")'); await p.selectOption('#tk-lead', '60'); await p.click('dialog >> text=Simpan'); await nap(p, 700); assert.equal((await calls(p, 'update_event')).at(-1)[3].overrideReminders[0].minutes, 60);
    await p.click('.rows .row:has-text("Bola sepak")'); assert.equal(await p.inputValue('#tk-lead'), '60'); await p.selectOption('#tk-lead', '-1'); await p.click('dialog >> text=Simpan'); await nap(p, 700); assert.equal((await calls(p, 'delete_event')).length, 1);
    await p.click('#setbtn'); assert.match(await text(p, '.auto'), /3 peringatan/); await p.click('label:has(#st-ring)'); await nap(p, 900); assert.equal((await calls(p, 'delete_event')).length, 4); assert.equal(await p.evaluate(() => window.CAL.c1.length), 1); assert.equal(await p.locator('.auto .seg').count(), 0); return p;
  },
  async 'alerts: a task that is minutes away rings on time'() {
    const p = await visit({ data: { ...ON, tasks: { b: { ...ON.tasks.b, time: '09:25' } }, prefs: { me: { ...ON.prefs.me, remind: { on: true, lead: 60 } } } } }); await nap(p, 500); assert.equal((await calls(p, 'create_event'))[0][3].overrideReminders[0].minutes, 0); assert.match(await p.getAttribute('.bell', 'aria-label'), /9:25 pagi/); return p;
  },
  async 'morning run: its briefing is shown, and Gmail is asked for only on a press'() {
    const p = await visit({ data: { days: { '2026-12-22': AUTO }, prefs: { me: { sched: SCHED } } } }); await nap(p, 300); assert.equal((await log(p, 'json')).length, 0); assert.equal((await log(p, 'mcp')).length, 0);
    assert.match(await text(p), /Siap sendiri 5:52 pagi/); assert.equal(await p.locator('.mail li').count(), 2); assert.match(await text(p, '.warn'), /Kalendar tidak dapat dibaca/); assert.equal(await p.locator('a[href^="javascript"]').count(), 0);
    await p.click('.offer button'); await nap(p, 300); assert.equal((await saved(p, 'prefs')).at(-1).on, true); assert.equal((await saved(p, 'prefs')).at(-1).sched.id, 'trig_x'); assert.equal(await p.locator('.offer').count(), 0); return p;
  },
  async 'morning run: Wau waits for it, then steps in if it never came'() {
    const p = await visit({ data: { ...ON, prefs: { me: { ...ON.prefs.me, sched: SCHED } } }, time: '2026-12-22T05:40:00+08:00' }); await nap(p, 300); assert.equal((await log(p, 'json')).length, 0); assert.match(await text(p, '.say'), /siap pada 6 pagi/);
    await p.clock.setFixedTime(new Date('2026-12-22T06:09:00+08:00')); await p.evaluate(() => { location.hash = '#tasks'; }); await nap(p); await p.fill('#quick', 'x'); await p.keyboard.press('Enter'); await nap(p, 600); assert.equal((await log(p, 'json')).length, 1); return p;
  },
  async 'morning run: a new hour, and off'() {
    const p = await visit({ data: { ...ON, prefs: { me: { ...ON.prefs.me, sched: SCHED } } } }); await p.click('#setbtn'); assert.match(await text(p, '.auto'), /Siap pada 6 pagi/); await p.focus('#st-at'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); assert.match(await text(p, '.auto'), /Siap pada 6:45 pagi/); await nap(p, 900);
    let c = await calls(p, 'update_trigger'); assert.equal(c.length, 1); assert.deepEqual(c[0][3], { trigger_id: 'trig_x', enabled: true, cron_expression: 'CRON_TZ=Asia/Kuala_Lumpur 33 6 * * *' }); assert.equal((await saved(p, 'prefs')).at(-1).sched.at, '06:45');
    await p.click('label:has(#st-auto)'); await nap(p, 400); c = await calls(p, 'update_trigger'); assert.deepEqual(c[1][3], { trigger_id: 'trig_x', enabled: false }); assert.equal((await saved(p, 'prefs')).at(-1).auto, false); assert.equal(await p.locator('.dawn').count(), 0); return p;
  },
  async 'morning run: a change that fails is put back'() {
    const p = await visit({ data: { ...ON, prefs: { me: { ...ON.prefs.me, sched: SCHED } } }, fail: { update_trigger: 'not_granted' } }); await p.click('#setbtn'); await p.focus('#st-at'); await p.keyboard.press('ArrowRight'); await nap(p, 900); assert.match(await text(p, '.auto'), /Siap pada 6 pagi/); assert.match(await text(p, '.auto .warn'), /Minta Claude/);
    await p.click('label:has(#st-auto)'); await nap(p, 400); assert.ok(await p.isChecked('#st-auto')); assert.equal((await saved(p, 'prefs')).at(-1).sched.on, true); return p;
  },
  async 'listen reads the briefing aloud'() {
    const p = await visit({ data: ON }); await p.click('text=Dengar'); await nap(p, 100); const s = (await log(p, 'speak'))[0]; assert.match(s[1], /Puan Rohani/); assert.deepEqual(s[2], { language: 'ms' }); return p;
  },
};
let bad = 0; const names = Object.keys(T).filter((n) => !process.argv[2] || n.includes(process.argv[2]));
const next = async () => { for (let n; (n = names.shift());) { try { const p = await T[n](); assert.deepEqual(p.errors, []); assert.ok(!/undefined|NaN|\[object|\bnull\b/.test(await text(p)), 'stray value on screen'); console.log('ok  ', n); await p.context().close(); } catch (e) { bad++; console.log('FAIL', n, '\n    ', String(e.message).split('\n').slice(0, 12).join('\n     ')); } } };
await Promise.all([next(), next(), next(), next()]); await end(); console.log(bad ? `${bad} failed` : 'all good'); process.exit(bad ? 1 : 0);
