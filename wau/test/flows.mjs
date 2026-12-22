// What a person does in Wau, start to finish, with a made-up inbox. node test/flows.mjs
import assert from 'node:assert/strict';
import { visit, DAY, end } from './kit.mjs';
const ON = { ...DAY, prefs: { me: { name: 'Mira', on: true, auto: true } } };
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
  async 'both languages, everywhere'() {
    const p = await visit({ data: ON }); await p.click('#langbtn'); await nap(p, 200); assert.match(await text(p, 'h1'), /Good morning, Mira/); assert.match(await text(p, '.say'), /needs your workshop/); assert.equal(await p.getAttribute('html', 'lang'), 'en');
    await p.click('#setbtn'); await p.click('dialog .seg button >> nth=0'); await nap(p, 200); assert.match(await text(p, 'dialog'), /Tetapan/); await p.keyboard.press('Escape'); assert.match(await text(p, 'h1'), /Selamat pagi/); return p;
  },
  async 'outside Claude: works on this device'() {
    const p = await visit({ caps: [], hash: '#tasks' }); await p.fill('#quick', 'beli susu'); await p.keyboard.press('Enter'); await nap(p, 150); await p.reload(); await nap(p, 400); assert.match(await text(p, 'main'), /beli susu/i);
    await p.goto(p.url().replace('#tasks', '#today')); await nap(p, 200); assert.match(await text(p), /peranti ini sahaja/); await p.click('.catch'); await p.fill('#cap-text', 'bayar bil esok'); await p.click('.foot .go'); await nap(p, 200); assert.equal(await p.locator('.found li').count(), 1); return p;
  },
  async 'listen reads the briefing aloud'() {
    const p = await visit({ data: ON }); await p.click('text=Dengar'); await nap(p, 100); const s = (await log(p, 'speak'))[0]; assert.match(s[1], /Puan Rohani/); assert.deepEqual(s[2], { language: 'ms' }); return p;
  },
};
let bad = 0; const names = Object.keys(T).filter((n) => !process.argv[2] || n.includes(process.argv[2]));
const next = async () => { for (let n; (n = names.shift());) { try { const p = await T[n](); assert.deepEqual(p.errors, []); assert.ok(!/undefined|NaN|\[object|\bnull\b/.test(await text(p)), 'stray value on screen'); console.log('ok  ', n); await p.context().close(); } catch (e) { bad++; console.log('FAIL', n, '\n    ', String(e.message).split('\n').slice(0, 12).join('\n     ')); } } };
await Promise.all([next(), next(), next(), next()]); await end(); console.log(bad ? `${bad} failed` : 'all good'); process.exit(bad ? 1 : 0);
