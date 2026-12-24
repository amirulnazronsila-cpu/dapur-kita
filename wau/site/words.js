// Words that only Wau's own website needs, and the few that mean something else there. [Bahasa Melayu, English]
import { DICT } from '../js/i18n.js';

export const WORDS = {
  // the door
  s_new: ['Ini Wau anda', 'This is your Wau'], s_newB: ['Pilih satu kata laluan. Selepas ini, hanya anda boleh masuk.', 'Choose a password. From then on, only you can come in.'],
  s_back: ['Selamat kembali', 'Welcome back'], s_backB: ['Wau menunggu di sini.', 'Your Wau is right here.'],
  s_shut: ['Wau ini belum dibuka', 'This Wau is not open yet'], s_shutB: ['Buka pautan yang Claude berikan dalam chat. Pautan itu untuk sekali guna sahaja.', 'Open the link that Claude gave you in the chat. It works once.'],
  s_pass: ['Kata laluan', 'Password'], s_passN: ['Kata laluan baharu', 'New password'], s_passO: ['Kata laluan sekarang', 'Current password'], s_hint: ['Sekurang-kurangnya 8 aksara. Biar telefon anda menyimpannya apabila ditanya.', 'At least 8 characters. Let your phone save it when it asks.'],
  s_show: ['Tunjuk', 'Show'], s_hide: ['Sorok', 'Hide'], s_start: ['Mula guna Wau', 'Start using Wau'], s_in: ['Masuk', 'Sign in'], s_wait: ['Sebentar…', 'One moment…'],
  s_lost: ['Lupa? Dalam chat, minta Claude pautan baharu untuk Wau.', 'Forgot it? In the chat, ask Claude for a new link to Wau.'],
  s_e_wrong: ['Kata laluan itu tidak betul. Cuba lagi.', 'That password is not right. Try again.'], s_e_short: ['Terlalu pendek. Guna sekurang-kurangnya 8 aksara.', 'Too short. Use at least 8 characters.'], s_e_long: ['Terlalu panjang. Guna kurang daripada 200 aksara.', 'Too long. Use fewer than 200 characters.'], s_e_easy: ['Terlalu mudah diteka. Cuba dua atau tiga perkataan bersama.', 'Too easy to guess. Try two or three words together.'],
  s_e_link: ['Pautan ini tidak sah. Dalam chat, minta Claude pautan baharu.', 'This link is not valid. In the chat, ask Claude for a new one.'], s_e_used: ['Pautan ini sudah digunakan. Masuk dengan kata laluan anda.', 'This link has been used. Sign in with your password.'], s_e_unset: ['Wau ini belum ada kata laluan. Buka pautan yang Claude berikan.', 'This Wau has no password yet. Open the link that Claude gave you.'],
  s_e_wait: ['Terlalu banyak cubaan. Cuba lagi dalam {n} minit.', 'Too many tries. Try again in {n} minutes.'], s_e_wait1: ['Terlalu banyak cubaan. Cuba lagi dalam satu minit.', 'Too many tries. Try again in a minute.'], s_e_off: ['Tiada sambungan. Semak internet anda dan cuba lagi.', 'No connection. Check your internet and try again.'],

  // today, from your own lists
  s_hello: ['Apa yang ada dalam fikiran anda?', 'What is on your mind?'], s_helloB: ['Taip atau sebut semuanya sekali gus. Wau faham tarikh dan masa, dan menaikkan wau untuk setiap satu.', 'Type or say it all in one go. Wau understands dates and times, and puts up a kite for each one.'], s_helloGo: ['Catat yang pertama', 'Capture the first one'],
  s_late1: ['{what} sudah lewat.', '{what} is late.'], s_late: ['{n} tugasan sudah lewat, yang paling lama {what}.', '{n} tasks are late, the oldest being {what}.'],
  s_one: ['Satu tugasan hari ini: {what}.', 'One task today: {what}.'], s_oneAt: ['Satu tugasan hari ini: {what}, {time}.', 'One task today: {what}, {time}.'], s_many: ['{n} tugasan hari ini, bermula dengan {what}.', '{n} tasks today, starting with {what}.'], s_manyAt: ['{n} tugasan hari ini. Seterusnya {what}, {time}.', '{n} tasks today. Next is {what}, {time}.'],
  s_done: ['Semua yang dirancang untuk hari ini sudah selesai.', 'Everything planned for today is done.'], s_free: ['Hari ini lapang.', 'Today is clear.'], s_soon: ['Yang terdekat ialah {what}, {when}.', 'The nearest is {what}, {when}.'],
  s_own: ['Daripada senarai anda', 'From your own lists'], s_feedAsk: ['Sambungkan taklimat pagi', 'Join the morning briefing'],
  s_reply: ['Balas di Gmail', 'Reply in Gmail'],

  // the morning task
  s_fT: ['Taklimat pagi daripada Claude', 'Morning briefing from Claude'], s_fB: ['Setiap pagi Claude membaca e-mel dan kalendar anda, kemudian menghantar taklimat ke sini. Ia menggunakan langganan Claude anda, tanpa bayaran tambahan.', 'Each morning Claude reads your email and calendar, then sends the briefing here. It uses your Claude plan, with nothing extra to pay.'],
  s_f0: ['Belum disambung', 'Not joined yet'], s_f1: ['Kunci sudah dibuat. Menunggu taklimat pertama.', 'The key is made. Waiting for the first briefing.'], s_f2: ['Kali terakhir diterima: {when}', 'Last received: {when}'],
  s_f_1: ['Buat kunci di bawah, kemudian salin.', 'Make the key below, then copy it.'], s_f_2: ['Dalam chat Claude, tulis: "Buka borang kunci Wau". Jangan tampal kunci dalam chat.', 'In your Claude chat, write: “Open the Wau key form”. Do not paste the key in the chat.'], s_f_3: ['Claude membuka borang selamat. Tampal kunci di situ, kemudian simpan.', 'Claude opens a safe form. Paste the key there, then save.'],
  s_fGo: ['Buat kunci', 'Make the key'], s_fNew: ['Buat kunci baharu', 'Make a new key'], s_fNo: ['Cabut kunci', 'Remove the key'], s_fKey: ['Kunci untuk Claude', 'Key for Claude'], s_fOnce: ['Kunci ini ditunjukkan sekali sahaja. Jika terlepas, buat yang baharu.', 'This key is shown once. If you miss it, make a new one.'], s_fCan: ['Kunci ini hanya boleh membaca tugasan dan matlamat, dan menulis taklimat. Nota anda tidak dibuka.', 'This key can only read tasks and goals, and write the briefing. Your notes stay closed.'], s_fCopy: ['Salin kunci', 'Copy key'], s_fOut: ['Kunci dicabut. Claude tidak boleh menghantar taklimat lagi.', 'Key removed. Claude can no longer send briefings.'], s_fSet: ['Sambungkan', 'Join it'], s_fSee: ['Lihat', 'View'],

  // settings
  s_acc: ['Akaun dan peranti', 'Account and devices'], s_n1: ['Hanya peranti ini yang sudah masuk.', 'Only this device is signed in.'], s_n: ['{n} peranti sudah masuk: {list}.', '{n} devices are signed in: {list}.'], s_change: ['Tukar kata laluan', 'Change password'], s_changed: ['Kata laluan ditukar. Peranti lain perlu masuk semula.', 'Password changed. Other devices have to sign in again.'], s_others: ['Keluarkan peranti lain', 'Sign out other devices'], s_othersOk: ['Peranti lain sudah dikeluarkan', 'Other devices are signed out'], s_out: ['Log keluar dari peranti ini', 'Sign out of this device'], s_copy: ['Simpan satu salinan semua data', 'Save a copy of everything'],
  s_soonT: ['Belum ada di sini', 'Not here yet'], s_soonB: ['Kotak e-mel penuh, Tanya fail saya, Google Calendar dan mesej WhatsApp masih dalam Wau di Claude.', 'The full email screen, Ask my files, Google Calendar and WhatsApp messages are still in Wau inside Claude.'], s_old: ['Buka Wau dalam Claude', 'Open Wau inside Claude'],

  // no signal
  s_off: ['Tiada talian. Apa yang anda ubah disimpan di sini dan dihantar kemudian.', 'No signal. What you change is kept here and sent later.'], s_try: ['Cuba sekarang', 'Try now'], s_need: ['Ini perlukan internet. Cuba lagi sebentar nanti.', 'This needs the internet. Try again in a moment.'],

  // putting it on the Home Screen
  s_h1: ['Buka alamat ini dalam Safari di iPhone.', 'Open this address in Safari on your iPhone.'], s_h3: ['Tekan Add. Jika ada pilihan Open as Web App, biarkan ia hidup.', 'Tap Add. If you see Open as Web App, leave it on.'], s_h4: ['Buka Wau dari ikon baharu itu. Jika diminta, masukkan kata laluan sekali lagi.', 'Open Wau from its new icon. If it asks, type your password once more.'],
  s_hT: ['Letak Wau di skrin utama', 'Put Wau on your Home Screen'], s_hB: ['Penuh satu skrin, tanpa sebarang bar, dengan ikon ini.', 'The full screen, no bars at all, and this icon.'], s_hIn: ['Wau sudah dibuka sebagai aplikasi di sini.', 'Wau is already open as an app here.'],
  s_p1: ['Buka alamat ini dalam Edge atau Chrome.', 'Open this address in Edge or Chrome.'], s_p2: ['Tekan ikon pasang di hujung bar alamat, kemudian Install.', 'Press the install icon at the end of the address bar, then Install.'], s_pB: ['Wau dapat tetingkap sendiri dan ikon ini di bar tugas.', 'Wau gets its own window and this icon on the taskbar.'], s_pWa: ['Mesej WhatsApp masih dibaca oleh aplikasi Wau dalam Claude.', 'WhatsApp messages are still read by the Wau app inside Claude.'],

  // the same words as inside Claude, but true here
  h_ask: ['Skrin penuh tanpa bar, dengan ikonnya sendiri.', 'The whole screen, no bars, with its own icon.'], h_link: ['Alamat Wau', 'Wau’s address'], h_copy: ['Salin alamat', 'Copy address'],
  capHint: ['Taip atau sebut, satu perkara setiap baris. Mula dengan "nota" atau "matlamat" jika bukan tugasan.', 'Type or say it, one thing per line. Start with “note” or “goal” when it is not a task.'], capEx: ['Esok 10 pagi hantar RPH\nBayar bil Jumaat\nNota: saiz kasut Adik 37', 'Tomorrow 10am hand in lesson plans\nPay the bill Friday\nNote: my brother’s shoe size is 37'],
  w_cantwrite: ['Claude menulis ulasan ini setiap Ahad malam, sebaik sahaja taklimatnya disambung. Yang lain di sini tetap berfungsi.', 'Claude writes this review every Sunday evening, once its briefing is joined. Everything else here works.'],
  slow: ['Wau sedang mengambil data anda.', 'Wau is fetching your data.'],
};
Object.assign(DICT, WORDS);
