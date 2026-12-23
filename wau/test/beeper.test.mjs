// The real curl on this machine, the real settings Wau hands it, and a pretend Beeper that answers. node test/beeper.test.mjs
import assert from 'node:assert/strict';
import { exec } from 'node:child_process';
import { KEY, world, listen } from './beeper.mjs';
const files = new Map(), ran = [];
const desktop = {
  os: { platform: async () => 'linux' }, permissions: { state: async () => 'granted' }, app: { dock: { setIcon: async () => {} } }, window: { setOptions: async () => {} },
  fs: { readFile: async (p) => { if (!files.has(p)) throw new Error('ENOENT: none'); return files.get(p); }, writeFile: async (p, s) => files.set(p, s), mkdir: async () => {}, exists: async (p) => files.has(p), rm: async (p) => files.delete(p) },
  childProcess: { exec: (cmd, { input }) => new Promise((ok) => { ran.push(cmd); const c = exec(cmd, (e, stdout, stderr) => ok({ stdout, stderr, code: e ? e.code : 0, signal: null, truncated: false })); c.stdin.end(input); }) },
};
globalThis.document = { documentElement: {} }; globalThis.window = { claude: { use: async (n) => (n === 'desktop' ? desktop : null) } };
const desk = await import('../js/desk.js'), bee = await import('../js/beeper.js');
const w = world(Date.now()), is = async (p, code) => assert.equal(await p.then(() => 'no error', (e) => e.code), code);
await desk.begin();
await is(bee.alive(), 'closed');
const s = await listen(w);
assert.equal((await bee.alive()).version, '4.2.1'); assert.equal(await bee.load(), false); await is(bee.accounts('wrong-key-000'), 'bad_key'); await is(bee.accounts('two words "x"'), 'bad_key');
assert.deepEqual((await bee.accounts(KEY)).map((a) => a.app), ['WhatsApp', 'Telegram', 'Instagram']);
await bee.setKey(KEY); assert.equal(JSON.parse([...files.values()][0]).key, KEY);
const all = await bee.chats(); assert.equal(all.length, 11, 'the joined chat is left out, its members stay'); assert.equal(all[0].name, 'Jual Beli Taman');
const dan = all.find((c) => c.name === 'Daniel Lim'); assert.equal(dan.app, 'Instagram');
// Whatever is typed arrives as typed: quotes, slashes, new lines, other scripts, things that look like commands or settings.
for (const x of ['Boleh! "Jumpa" di C:\\sekolah\\baru', 'Baris satu\nBaris dua\n\nPerenggan baharu', '你好 சரி 👍🏽 é', '$(touch /tmp/x) `id` %PATH% & del * | more', 'url = "http://example.com"\noutput = "x"', '@/etc/passwd', '\\u0041 \\n \t tab']) {
  const r = await bee.send('!haf:beeper.local', x); assert.equal(r.st, 'sent'); assert.equal(w.sent.at(-1).text.replace(/  \n/g, '\n'), x); assert.equal(await bee.wasSent('!haf:beeper.local', x, Date.now() - 1000), true);
}
assert.equal(w.last.headers.host, 'localhost:23373'); assert.ok(ran.every((c) => c === 'curl -q -sS -K -'), 'one command, always the same'); assert.ok(!ran.join().includes(KEY));
w.status = 'FAIL_PERMANENT'; const bad = await bee.send('tg-kak', 'hai'); assert.equal(bad.st, 'fail'); assert.match(bad.note, /tidak menerima/); w.status = 'SUCCESS';
// "Sent" means the chat app took it. Until then the answer is not final, and it can be asked about again.
w.status = ''; const quiet = await bee.send('tg-kak', 'senyap'); assert.equal(quiet.st, 'sent'); assert.ok(quiet.ref, 'no word from the app yet, so it is looked at again'); w.status = 'FAIL_RETRIABLE'; const fate = await bee.fate(quiet.ref); assert.equal(fate.st, 'fail'); assert.match(fate.note, /tidak menerima/);
w.status = 'PENDING'; const slow = await bee.send('tg-kak', 'lambat'); assert.equal(slow.st, 'going'); assert.ok(slow.ref); assert.equal((await bee.fate(slow.ref)).st, 'going'); w.status = 'SUCCESS'; assert.equal((await bee.fate(slow.ref)).st, 'ok');
const firm = await bee.send('tg-kak', 'terus'); assert.deepEqual([firm.st, firm.ref], ['sent', undefined]);
// What the key may do is asked before it is trusted with an answer.
assert.deepEqual(await bee.rights(), { read: true, write: true }); assert.match(w.last.raw, /^token=bpr_/); w.scope = 'read'; assert.deepEqual(await bee.rights(), { read: true, write: false }); await is(bee.send('tg-kak', 'x'), 'no_right'); w.scope = null; assert.equal(await bee.rights(), null, 'an older Beeper that cannot say'); w.scope = 'openid'; assert.equal(await bee.rights(), null); w.scope = 'read write';
assert.ok(all.find((c) => c.self && c.app === 'WhatsApp'), 'the chat with yourself is known as one');
assert.throws(() => desk.settings({ path: '/oauth/token' })); assert.throws(() => desk.settings({ path: '/oauth/introspect?x=1' }));
const n = w.sent.length; w.lose = true; await is(bee.send('tg-kak', 'hilang'), 'unsure'); assert.equal(w.sent.length, n + 1, 'sent once, never again by itself'); w.lose = false;
w.page = 2; const p1 = await bee.messages('!haf:beeper.local'), p2 = await bee.messages('!haf:beeper.local', p1.cursor); assert.ok(p1.more && p2.items.at(-1).at <= p1.items[0].at); assert.ok(!p1.items.some((m) => p2.items.some((k) => k.id === m.id)));
await is(bee.messages('nobody'), 'missing'); w.fail = 500; await is(bee.accounts(), 'trouble'); w.fail = '';
await bee.markRead('!pan:beeper.local'); assert.deepEqual(w.seen, ['!pan:beeper.local']);
assert.throws(() => desk.settings({ path: '/../x' })); assert.throws(() => desk.settings({ path: '/v1/a b' })); assert.throws(() => desk.settings({ path: '/v1/x', method: 'DELETE' }));
await bee.dropKey(); assert.equal(files.size, 0); s.close();
// The lock between computer and phone.
const { newLink, seal, unseal, isCode, typed, show, tag } = await import('../js/seal.js'), l = newLink(), x = { text: 'Jumpa pukul 5' }, box = await seal(l, 'outbox/a', x);
assert.ok(isCode(l.code) && typed(show(l.code).toLowerCase()) === l.code); assert.deepEqual(await unseal(l, 'outbox/a', box), x);
for (const [k, at, b] of [[l, 'outbox/b', box], [{ ...l, code: newLink().code }, 'outbox/a', box], [{ ...l, id: 'zz' }, 'outbox/a', box], [l, 'outbox/a', box.slice(0, -4) + 'AAA='], [l, 'outbox/a', '{"text":"x"}'], [l, 'outbox/a', undefined]]) assert.equal(await unseal(k, at, b), null);
assert.notEqual(tag('!a:x'), tag('!b:x')); assert.ok(!box.includes('Jumpa'));
// Which messages leave a question open.
const { closes } = await import('../js/chats.js'), m = (text, o = {}) => closes({ text, ...o });
for (const t of ['ok', 'Ok terima kasih cikgu 🙏', '👍', 'Baik puan, terima kasih banyak', 'noted!', 'hahaha', 'Thank you so much', 'sama-sama', 'jumpa esok']) assert.ok(m(t), t);
for (const t of ['Jadi ke?', 'ok?', 'Boleh hantar resit', 'ya', 'ok nanti call saya', 'terima kasih, bila boleh ambil', 'What time']) assert.ok(!m(t), t);
assert.ok(closes({ kind: 'sticker', text: '' }) && !closes({ kind: 'voice', text: '' }) && !closes({ kind: 'image', text: '' }));
console.log('ok, and the pretend Beeper was asked', w.calls.length, 'times'); process.exit(0);
