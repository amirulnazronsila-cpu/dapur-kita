// Every word on screen, in Bahasa Melayu and English. t('key', {n: 3}) fills {n}.
const D = {
  today: ['Hari ini', 'Today'], tasks: ['Tugasan', 'Tasks'], notes: ['Nota', 'Notes'], goals: ['Matlamat', 'Goals'],
  capture: ['Catat', 'Capture'], settings: ['Tetapan', 'Settings'], close: ['Tutup', 'Close'], save: ['Simpan', 'Save'],
  cancel: ['Batal', 'Cancel'], del: ['Padam', 'Delete'], undo: ['Buat asal', 'Undo'], edit: ['Ubah', 'Edit'], copy: ['Salin', 'Copy'],
  copied: ['Sudah disalin', 'Copied'], work: ['Kerja', 'Work'], me: ['Peribadi', 'Personal'], all: ['Semua', 'All'], stop: ['Berhenti', 'Stop'],
  switchTo: ['Switch to English', 'Tukar ke Bahasa Melayu'],

  hi_dawn: ['Selamat pagi', 'Good morning'], hi_morning: ['Selamat pagi', 'Good morning'], hi_noon: ['Selamat tengah hari', 'Good afternoon'],
  hi_evening: ['Selamat petang', 'Good afternoon'], hi_night: ['Selamat malam', 'Good evening'],
  next: ['Seterusnya {time}, {what}', 'Next at {time}, {what}'],
  skyEmpty: ['Langit lapang. Beri masa pada satu tugasan dan waunya naik di sini.', 'Open sky. Give a task a time and its kite goes up here.'],
  skyDone: ['Semua wau hari ini sudah mendarat.', 'Every kite for today has landed.'],
  skyLabel: ['Langit hari ini, dari 6 pagi hingga tengah malam', 'Today’s sky, from 6 am to midnight'],
  moreKites: ['+{n} lagi', '+{n} more'], late: ['Lewat', 'Late'],

  briefing: ['Taklimat', 'Briefing'],
  setupTitle: ['Biar Wau baca peti masuk dan kalendar anda', 'Let Wau read your inbox and calendar'],
  setupBody: ['Setiap pagi anda dapat ringkasan pendek: apa yang penting, siapa menunggu jawapan, dan apa yang boleh ditangguh. Tiada apa dihantar tanpa anda tekan hantar.',
    'Each morning you get a short summary: what matters, who is waiting for an answer, and what can wait. Nothing is ever sent until you press send.'],
  setupGo: ['Sediakan taklimat pertama', 'Prepare my first briefing'],
  briefGo: ['Sediakan taklimat hari ini', 'Prepare today’s briefing'],
  briefNone: ['Taklimat hari ini belum disediakan.', 'Today’s briefing is not ready yet.'],
  briefAgain: ['Kemas kini', 'Update'], briefAt: ['Disediakan {time}', 'Prepared at {time}'],
  listen: ['Dengar', 'Listen'], hush: ['Diam', 'Stop reading'],
  st_mail: ['Membaca peti masuk…', 'Reading your inbox…'], st_cal: ['Membuka kalendar…', 'Opening your calendar…'],
  st_think: ['Memilih apa yang penting…', 'Picking out what matters…'],
  noMail: ['Gmail tidak dapat dibaca', 'Gmail could not be read'], noCal: ['Kalendar tidak dapat dibaca', 'The calendar could not be read'],
  waiting: ['Menunggu anda', 'Waiting for you'], waitingNone: ['Tiada e-mel yang perlukan anda sekarang.', 'No email needs you right now.'],
  skipped: ['{n} e-mel lain boleh tunggu.', '{n} other emails can wait.'], skipped1: ['1 e-mel lain boleh tunggu.', '1 other email can wait.'],
  reply: ['Balas', 'Reply'], makeTask: ['Jadikan tugasan', 'Make a task'], gotIt: ['Selesai', 'Done with it'], openGmail: ['Buka di Gmail', 'Open in Gmail'], openIt: ['Buka', 'Open'],
  replied: ['Sudah dibalas', 'Replied'], tasked: ['Jadi tugasan', 'Now a task'], drafted: ['Draf disimpan', 'Draft saved'],
  answerChat: ['Balas WhatsApp, Telegram atau DM', 'Answer a WhatsApp, Telegram or DM'],
  todayList: ['Senarai hari ini', 'Today’s list'], todayNone: ['Tiada tugasan untuk hari ini. Tekan Catat dan sebut apa sahaja.', 'Nothing on today’s list. Press Capture and say anything.'],
  allDay: ['Sepanjang hari', 'All day'], fromCal: ['Kalendar', 'Calendar'], tomorrow: ['Esok', 'Tomorrow'],

  addTask: ['Hantar laporan esok 3 petang', 'Send the report tomorrow 3pm'],
  add: ['Tambah', 'Add'], g_late: ['Lewat', 'Late'], g_today: ['Hari ini', 'Today'], g_week: ['7 hari akan datang', 'Next 7 days'], g_later: ['Kemudian', 'Later'],
  g_none: ['Tanpa tarikh', 'No date'], g_done: ['Baru selesai', 'Just done'],
  tasksNone: ['Belum ada tugasan. Taip satu di atas; tarikh dan masa difahami dalam BM dan Inggeris.', 'No tasks yet. Type one above; dates and times are understood in Malay and English.'],
  title: ['Tajuk', 'Title'], area: ['Bahagian', 'Area'], date: ['Tarikh', 'Date'], time: ['Masa', 'Time'], note: ['Nota', 'Note'], goal: ['Matlamat', 'Goal'], noGoal: ['Tiada', 'None'],
  newTask: ['Tugasan baharu', 'New task'], editTask: ['Ubah tugasan', 'Edit task'], doneT: ['Selesai: {what}', 'Done: {what}'], deleted: ['Sudah dipadam', 'Deleted'], saved: ['Sudah disimpan', 'Saved'],
  finish: ['Tandakan selesai', 'Mark as done'], unfinish: ['Tandakan belum selesai', 'Mark as not done'], needTitle: ['Beri tajuk dahulu.', 'Give it a title first.'],

  newNote: ['Nota baharu', 'New note'], editNote: ['Ubah nota', 'Edit note'], searchNotes: ['Cari nota', 'Search notes'], notesNone: ['Belum ada nota. Tulis idea, nombor, apa sahaja yang tidak mahu dilupakan.', 'No notes yet. Write an idea, a number, anything you do not want to forget.'],
  notesNoHit: ['Tiada nota dengan perkataan itu.', 'No note has those words.'], pin: ['Sematkan di atas', 'Pin to the top'], pinned: ['Disemat', 'Pinned'], noteText: ['Teks nota', 'Note text'], needText: ['Tulis sesuatu dahulu.', 'Write something first.'],

  newGoal: ['Matlamat baharu', 'New goal'], editGoal: ['Ubah matlamat', 'Edit goal'], goalsNone: ['Belum ada matlamat. Setiap satu dapat wau sendiri yang naik setiap kali satu langkah selesai.', 'No goals yet. Each one gets its own kite that climbs with every step you finish.'],
  by: ['Sasaran {date}', 'By {date}'], target: ['Tarikh sasaran', 'Target date'], steps: ['Langkah', 'Steps'], stepsHint: ['Satu langkah setiap baris', 'One step per line'], stepsOf: ['{a} daripada {b} langkah', '{a} of {b} steps'], noSteps: ['Tambah langkah untuk mula menaikkan wau.', 'Add steps to start the climb.'], goalTop: ['Sampai ke puncak', 'All the way up'],

  capTitle: ['Apa dalam fikiran anda?', 'What is on your mind?'],
  capHint: ['Sebut atau taip semuanya sekali gus. Wau asingkan jadi tugasan, tarikh, nota dan matlamat.', 'Say or type it all in one go. Wau splits it into tasks, dates, notes and goals.'],
  capEx: ['Contoh: esok hantar RPH sebelum 10 pagi, beli hadiah hari jadi Adik hujung minggu ni, idea aktiviti kelas guna lagu', 'Example: send the lesson plan before 10 tomorrow, buy a birthday present this weekend, idea: use songs in class'],
  capGo: ['Asingkan', 'Sort it out'], capPlain: ['Simpan sebagai nota', 'Keep as a note'], capWait: ['Sedang mengasingkan…', 'Sorting it out…'], capSave: ['Simpan {n}', 'Save {n}'], capBack: ['Ubah teks', 'Change the text'],
  capFound: ['Ini yang saya faham', 'This is what I understood'], capSaved: ['{n} perkara disimpan', '{n} things saved'], capSaved1: ['1 perkara disimpan', '1 thing saved'], capNone: ['Tiada apa untuk disimpan dalam teks itu.', 'There was nothing to save in that text.'],
  mic: ['Tekan dan cakap', 'Press and talk'], micOn: ['Mendengar. Tekan untuk berhenti', 'Listening. Press to stop'], micPhone: ['Di telefon, tekan mikrofon pada papan kekunci dan terus bercakap.', 'On your phone, press the microphone on the keyboard and just talk.'],
  k_task: ['Tugasan', 'Task'], k_note: ['Nota', 'Note'], k_goal: ['Matlamat', 'Goal'], drop: ['Buang', 'Leave out'],

  rTitle: ['Balas {who}', 'Reply to {who}'], rTo: ['Kepada {who}', 'To {who}'], rLoad: ['Membuka e-mel…', 'Opening the email…'], rWriting: ['Menulis draf…', 'Writing a draft…'],
  rWant: ['Apa yang anda mahu katakan? (pilihan)', 'What do you want to say? (optional)'], rWantEx: ['Contoh: setuju, tapi minta tukar ke Khamis', 'Like: yes, but ask to move it to Thursday'],
  rText: ['Balasan anda', 'Your reply'], rAgain: ['Tulis semula', 'Write again'], rWrite: ['Tulis balasan', 'Write a reply'], rSend: ['Hantar kepada {who}', 'Send to {who}'], rSending: ['Menghantar…', 'Sending…'], rSent: ['Balasan dihantar kepada {who}', 'Reply sent to {who}'],
  rDraft: ['Simpan draf', 'Save draft'], rDraftOk: ['Draf disimpan di Gmail', 'Draft saved in Gmail'],
  rMaybe: ['Tidak pasti sama ada ia sudah dihantar. Semak folder Sent di Gmail sebelum cuba lagi.', 'It is not clear whether that was sent. Check Sent in Gmail before you try again.'],
  rNo: ['Alamat ini tidak menerima balasan. Jadikan tugasan supaya anda tidak lupa.', 'This address does not take replies. Make it a task so you do not forget.'],
  i_yes: ['Setuju', 'Say yes'], i_no: ['Tolak dengan baik', 'Politely decline'], i_time: ['Minta masa', 'Ask for more time'], i_ask: ['Tanya lanjut', 'Ask for details'], i_thanks: ['Ucap terima kasih', 'Say thanks'],

  mail: ['E-mel', 'Email'], m_open: ['E-mel yang dibuka', 'Open email'], m_piles: ['Timbunan e-mel', 'Piles of email'],
  m_reading: ['Membaca peti masuk…', 'Reading your inbox…'], m_sorting: ['Menyusun {a} daripada {b}…', 'Sorting {a} of {b}…'], m_closed: ['Kosongkan peti masuk, satu timbunan demi satu.', 'Clear your inbox, one pile at a time.'],
  m_left: ['{n} e-mel dalam peti masuk', '{n} emails in your inbox'], m_left1: ['1 e-mel dalam peti masuk', '1 email in your inbox'], m_empty: ['Peti masuk kosong', 'Your inbox is empty'], m_out: ['{n} sudah dikemas hari ini', '{n} cleared today'], m_out1: ['1 sudah dikemas hari ini', '1 cleared today'],
  mp_reply: ['Jawab', 'Reply'], mp_act: ['Buat', 'Do'], mp_know: ['Tahu', 'Know'], mp_go: ['Buang', 'Bin'],
  m_reply: ['Perlu jawapan', 'Needs a reply'], m_act: ['Perlu dibuat', 'Needs doing'], m_know: ['Elok tahu', 'Good to know'], m_go: ['Boleh pergi', 'Can go'], m_new: ['Belum disusun', 'Not sorted yet'],
  mh_reply: ['Ada orang menunggu anda.', 'Someone is waiting for you.'], mh_act: ['Jadikan tugasan, dan ia masuk senarai anda dengan tarikhnya.', 'Make it a task, and it joins your list with its date.'], mh_know: ['Tiada apa perlu dibuat. Baca sekilas, kemudian arkibkan.', 'Nothing to do. Glance through, then archive.'], mh_go: ['Iklan, surat berita dan notis lama. Tekan Kekalkan pada yang anda mahu.', 'Adverts, newsletters and old notices. Press Keep on any you want.'], mh_new: ['Anda masih boleh membuka, mengarkib dan membuangnya.', 'You can still open, archive and bin these.'],
  m_draftAll: ['Tulis {n} draf untuk disemak', 'Write {n} drafts to check'], m_taskAll: ['Jadikan {n} tugasan', 'Make {n} tasks'], m_archN: ['Arkib {n}', 'Archive {n}'], m_binN: ['Buang {n} ke tong', 'Move {n} to the bin'], m_30: ['Gmail menyimpan isi tong sampah selama 30 hari.', 'Gmail keeps what is in the bin for 30 days.'],
  m_sortN: ['Susun {n} ini', 'Sort these {n}'], m_archive: ['Arkib', 'Archive'], m_bin: ['Buang', 'Bin'], m_keep: ['Kekalkan', 'Keep'], m_task: ['Tugasan', 'Make a task'], m_kept: ['E-mel daripada {who} tidak lagi masuk timbunan ini', 'Email from {who} no longer goes on this pile'],
  m_write: ['Tulis e-mel baharu', 'Write a new email'], n_to: ['Kepada (alamat e-mel)', 'To (email address)'], n_want: ['Apa yang anda mahu sampaikan?', 'What do you want to say?'], n_wantEx: ['Contoh: minta Encik Razak pinjamkan dewan Jumaat ini, 2 hingga 4 petang', 'Like: ask Mr Razak to lend us the hall this Friday, 2 to 4 pm'], n_go: ['Tulis draf', 'Write a draft'], n_subj: ['Tajuk', 'Subject'], n_text: ['E-mel anda', 'Your email'], n_send: ['Hantar', 'Send'], n_badTo: ['Semak alamat e-mel itu.', 'Check that email address.'], n_sent: ['E-mel dihantar kepada {who}', 'Email sent to {who}'],
  m_due: ['Sebelum {when}', 'Due {when}'], m_unread: ['Belum dibaca', 'Unread'], m_to: ['Kepada {who}', 'To {who}'], m_scam: ['Mungkin penipuan. Jangan tekan pautannya.', 'This may be a scam. Do not open its links.'], m_files: ['Lampiran: {files}', 'Attached: {files}'],
  m_did_archive1: ['E-mel {who} diarkibkan', 'Archived the email from {who}'], m_did_bin1: ['E-mel {who} dibuang ke tong', 'Moved the email from {who} to the bin'], m_did_archive: ['{n} e-mel diarkibkan', '{n} emails archived'], m_did_bin: ['{n} e-mel dibuang ke tong', '{n} emails moved to the bin'], m_back: ['Kembali dalam peti masuk', 'Back in your inbox'],
  m_run_archive: ['Mengarkib {a} daripada {b}…', 'Archiving {a} of {b}…'], m_run_bin: ['Membuang {a} daripada {b}…', 'Moving {a} of {b} to the bin…'], m_run_back: ['Mengembalikan {a} daripada {b}…', 'Bringing back {a} of {b}…'],
  m_fail: ['{n} e-mel belum dapat dialihkan dan kembali ke sini.', '{n} emails could not be moved and are back here.'], m_fail1: ['1 e-mel belum dapat dialihkan dan kembali ke sini.', '1 email could not be moved and is back here.'], m_stuck: ['{n} belum dapat dikembalikan.', '{n} could not be brought back.'], m_retry: ['Cuba lagi', 'Try again'],
  m_nextPile: ['Seterusnya: {name}, {n}', 'Next: {name}, {n}'], m_more: ['Baca 50 lagi', 'Read 50 more'], m_again: ['Semak peti masuk', 'Check the inbox'], m_next50: ['Susun 50 seterusnya', 'Sort the next 50'],
  m_hist: ['Baru dikemas', 'Recently cleared'], m_histT: ['Boleh dikembalikan bila-bila masa. Yang di dalam tong kekal selama 30 hari.', 'Bring any of these back. The ones in the bin stay for 30 days.'], m_histNone: ['Belum ada apa-apa di sini.', 'Nothing here yet.'], m_inbin: ['Dalam tong sampah', 'In the bin'], m_inarch: ['Dalam arkib', 'In the archive'], m_restore: ['Kembalikan', 'Bring back'],
  m_setT: ['Satu peti masuk, empat timbunan', 'One inbox, four piles'], m_setB: ['Wau membaca 50 e-mel terbaru dan mengasingkannya: perlu jawapan, perlu dibuat, elok tahu, boleh pergi. Tiada apa dihantar atau dibuang tanpa anda tekan.', 'Wau reads your newest 50 emails and sorts them: needs a reply, needs doing, good to know, can go. Nothing is sent or thrown away until you press.'], m_setGo: ['Susun peti masuk saya', 'Sort my inbox'],
  m_done: ['Langit lapang', 'Clear skies'], m_doneT: ['Peti masuk anda kosong.', 'Your inbox is empty.'], m_doneMore: ['Yang ini sudah habis', 'That is all of these'], m_doneMoreT: ['Masih ada e-mel lebih lama di bawahnya.', 'There are older emails underneath.'],
  m_pick: ['Pilih satu e-mel untuk dibaca di sini.', 'Pick an email to read it here.'], m_keys: ['Papan kekunci: ↑ ↓ pilih, E arkib, Delete buang, R balas', 'Keyboard: ↑ ↓ to choose, E archive, Delete bin, R reply'],
  m_all: ['Kemas seluruh peti masuk', 'Clear the whole inbox'], m_tasks: ['{n} tugasan dibuat', '{n} tasks made'], m_of: ['{a} daripada {b}', '{a} of {b}'], m_skip: ['Langkau', 'Skip'], m_ran: ['{a} dihantar, {b} disimpan sebagai draf', '{a} sent, {b} saved as drafts'], m_ran0: ['Draf anda masih ada di sini', 'Your drafts are still here'],

  files: ['Fail', 'Files'], f_title: ['Tanya fail saya', 'Ask my files'], f_sub: ['Jawapan datang dari Google Drive anda, bersama failnya.', 'Answers come from your Google Drive, with the file.'],
  f_box: ['Apa yang anda mahu tahu?', 'What do you want to know?'], f_go: ['Tanya', 'Ask'], f_more: ['Tanya lanjut tentang ini', 'Ask more about this'], f_new: ['Soalan baharu', 'New question'],
  f_eg: ['Contoh soalan', 'Questions to try'], f_eg1: ['Bila tarikh akhir hantar borang?', 'When is the form due?'], f_eg2: ['Siapa dalam jawatankuasa tahun ini?', 'Who is on the committee this year?'], f_eg3: ['Fail mana yang saya ubah minggu ini?', 'Which files did I change this week?'], f_egFile: ['Ringkaskan {title}', 'Sum up {title}'],
  f_past: ['Soalan lepas', 'Past questions'], f_after: ['Selepas: {q}', 'After: {q}'], f_gone: ['Soalan dipadam', 'Question deleted'], f_del: ['Padam soalan ini', 'Delete this question'], f_open: ['Buka di Google Drive', 'Open in Google Drive'],
  f_setT: ['Tanya, dan fail anda menjawab', 'Ask, and your files answer'], f_setB: ['Wau mencari dalam Google Drive anda, membaca fail yang sesuai, dan menunjukkan ayat tepat di mana jawapan itu tertulis. Wau hanya membaca. Tiada fail diubah, dipadam atau dikongsi.', 'Wau searches your Google Drive, reads the files that fit, and shows the exact words where the answer is written. It only reads. No file is changed, deleted or shared.'], f_setGo: ['Buka fail saya', 'Open my files'],
  f_s_words: ['Memilih perkataan carian…', 'Choosing what to search for…'], f_s_find: ['Mencari {words}…', 'Searching for {words}…'], f_s_read: ['Membaca {n} fail…', 'Reading {n} files…'], f_s_read1: ['Membaca {title}…', 'Reading {title}…'], f_s_write: ['Menulis jawapan…', 'Writing the answer…'],
  f_n: ['Dijawab daripada {n} fail', 'Answered from {n} files'], f_n1: ['Dijawab daripada satu fail', 'Answered from one file'], f_from: ['Di mana ia tertulis', 'Where it is written'], f_near: ['Fail yang paling hampir', 'The closest files'],
  f_no: ['Tiada dalam fail anda', 'Not in your files'], f_part: ['Fail anda menjawab sebahagian sahaja.', 'Your files answer only part of this.'], f_none: ['Tiada fail yang sepadan. Cuba perkataan yang mungkin tertulis dalam fail itu sendiri.', 'No file matched. Try words that may be written in the file itself.'],
  f_looked: ['Wau mencari: {words}', 'Wau searched for: {words}'], f_try: ['Cari lagi: {words}', 'Search again: {words}'], f_long: ['Google Drive hanya memberi Wau 80 muka surat pertama sebuah PDF. Jika fail itu lebih panjang, lihat juga bahagian akhirnya.', 'Google Drive gives Wau only the first 80 pages of a PDF. If the file is longer, look at its last part too.'],
  f_unsure: ['Ayat ini tidak dijumpai sebiji-sebiji dalam fail. Buka dan semak dahulu.', 'These words were not found exactly in the file. Open it and check first.'], f_loose: ['Wau tidak dapat mengaitkan jawapan ini dengan mana-mana fail. Semak sebelum digunakan.', 'Wau could not tie this answer to any file. Check it before you use it.'], f_cut: ['Jawapan ini terpotong kerana terlalu panjang. Cuba tanya satu perkara sahaja.', 'This answer was cut short because it is too long. Try asking one thing at a time.'],
  f_also: ['{n} fail lain turut dibaca', '{n} other files were read too'], f_also1: ['1 fail lain turut dibaca', '1 other file was read too'], f_changed: ['{kind}, diubah {when}', '{kind}, changed {when}'], f_cite: ['Lihat sumber {n}', 'See source {n}'], f_src: ['Sumber: {files}', 'Source: {files}'],
  f_only: ['Fail ini sahaja', 'This file only'], f_onlyGo: ['Tanya tentang fail ini sahaja', 'Ask about this file only'], f_onlyOff: ['Tanya semua fail semula', 'Ask all files again'], f_all: ['Semua fail', 'All files'], f_one: ['Tanya satu fail sahaja', 'Ask just one file'], f_findT: ['Nama fail', 'File name'], f_find0: ['Tiada fail dengan nama itu.', 'No file has that name.'], f_look: ['Cari', 'Search'],
  f_cant: ['Isi fail jenis ini tidak dapat dibaca. Wau boleh menemuinya dengan nama sahaja.', 'What is inside this type of file cannot be read. Wau can only find it by name.'], f_line: ['Fail pada ampaian', 'Files on the line'], f_on_recent: ['Fail terbaru anda', 'Your latest files'],
  f_note: ['Simpan nota', 'Save as a note'], f_noted: ['Disimpan dalam Nota', 'Saved in Notes'], f_date: ['Ada tarikh untuk anda: {title}, {when}.', 'There is a date for you: {title}, {when}.'], f_copy: ['Salin', 'Copy'], f_stopped: ['Dihentikan sebelum siap.', 'Stopped before it was finished.'], f_again: ['Tanya semula', 'Ask again'],
  f_ask: ['Tanya fail saya: {q}', 'Ask my files: {q}'], f_nofiles: ['Google Drive ini belum ada fail yang boleh dibaca.', 'This Google Drive has no files that can be read yet.'],
  fk_doc: ['Dokumen', 'Document'], fk_sheet: ['Hamparan', 'Spreadsheet'], fk_slides: ['Slaid', 'Slides'], fk_pdf: ['PDF', 'PDF'], fk_image: ['Gambar', 'Image'], fk_video: ['Video', 'Video'], fk_other: ['Fail', 'File'],

  week: ['Minggu', 'Week'], to: ['hingga', 'to'], w_this: ['Minggu ini', 'This week'], w_last: ['Minggu lalu', 'Last week'], w_on: ['Minggu {date}', 'Week of {date}'],
  w_line: ['{a} selesai, {b} tersangkut', '{a} done, {b} slipped'], w_line0: ['{a} selesai, tiada yang tersangkut', '{a} done, nothing slipped'], w_lineF: ['{a} selesai, pokok sudah kosong', '{a} done, and the tree is clear'], w_new: ['Belum ada yang selesai', 'Nothing finished yet'], w_n: ['{n} selesai', '{n} done'],
  w_write: ['Tulis ulasan minggu', 'Write my weekly review'], w_writeB: ['Claude membaca apa yang selesai, apa yang tersangkut dan apa yang menanti, kemudian menulis ulasan pendek.', 'Claude reads what was finished, what slipped and what is coming, then writes a short review.'], w_busy: ['Membaca minggu anda…', 'Reading your week…'],
  w_blank: ['Minggu anda terbina daripada tugasan. Tambah satu, dan apabila siap, waunya turun ke harinya di atas.', 'Your week is built from your tasks. Add one, and when it is done its kite comes down on its day above.'], w_blankB: ['Tambah tugasan', 'Add a task'], w_none0: ['Tiada yang tersangkut.', 'Nothing slipped.'],
  w_at: ['Ditulis {when}', 'Written {when}'], w_soon: ['Ulasan bertulis siap {when}.', 'Your written review will be ready {when}.'], w_now: ['Tulis sekarang', 'Write it now'], w_cantwrite: ['Ulasan bertulis perlukan Claude. Yang lain di sini tetap berfungsi.', 'The written review needs Claude. Everything else here still works.'],
  w_done: ['Selesai', 'Finished'], w_done0: ['Belum ada yang ditanda selesai minggu ini.', 'Nothing was marked as done this week.'], w_more: ['Tunjuk {n} lagi', 'Show {n} more'],
  w_stuck: ['Tersangkut', 'Slipped'], w_was: ['Sepatutnya {when}', 'Was due {when}'], w_times: ['Sudah {n} kali dialih. Pecahkan jadi langkah kecil, atau lepaskan.', 'Moved {n} times already. Break it into smaller steps, or let it go.'], w_where: ['Alih ke hari yang mana?', 'Move it to which day?'], w_room: ['paling lapang', 'most room'], w_load: ['{n} perkara', '{n} things'], w_load1: ['1 perkara', '1 thing'], w_clear: ['Lapang', 'Clear'],
  w_did: ['Sudah siap', 'Already done'], w_drop: ['Lepaskan dan padam', 'Let go and delete'], w_spread: ['Alih kesemua {n} ke hari paling lapang', 'Move all {n} to the emptiest days'], w_none: ['Tiada yang tersangkut. Semuanya siap pada harinya.', 'Nothing slipped. Everything was done on its day.'], w_tree: ['Wau tersangkut di pokok', 'Kites caught in the tree'], w_racks: ['Selesai mengikut hari', 'Finished, by day'],
  w_t_move: ['{what}: dialih ke {day}', '{what}: moved to {day}'], w_t_drop: ['Dilepaskan: {what}', 'Let go: {what}'], w_t_all: ['{n} tugasan dialih', '{n} tasks moved'], w_freed: ['Sudah dibebaskan', 'Set free'], w_f_move: ['Dialih ke {day}', 'Moved to {day}'], w_f_done: ['Sudah siap', 'Was already done'], w_f_drop: ['Dilepaskan', 'Let go'],
  w_ahead: ['Yang minggu depan perlukan', 'What next week needs'], w_ahead7: ['7 hari akan datang', 'The next 7 days'], w_add: ['Tambah pada {day}', 'Add to {day}'], w_until: ['hingga {when}', 'until {when}'], w_cal: ['Masukkan Google Calendar', 'Include Google Calendar'], w_put: ['Letak pada {day}', 'Put it on {day}'], w_in: ['Dalam senarai, {day}', 'On your list, {day}'], w_in0: ['Dalam senarai', 'On your list'], w_isdone: ['Sudah siap', 'Done'],
  w_step0: ['Belum bergerak minggu ini', 'Has not moved this week'], w_step1: ['Naik 1 langkah minggu ini', 'Up 1 step this week'], w_steps: ['Naik {n} langkah minggu ini', 'Up {n} steps this week'], w_first: ['Tambah langkah pertama', 'Add the first step'], w_nogoal: ['Belum ada matlamat. Satu pun cukup untuk mula.', 'No goals yet. One is enough to start.'],
  w_keep: ['Apa yang mahu diingat daripada minggu ini?', 'What do you want to remember from this week?'], w_keepEx: ['Satu baris pun cukup', 'One line is enough'], w_close: ['Tutup minggu', 'Close the week'], w_closed: ['Ditutup {when}', 'Closed {when}'], w_open: ['Buka semula', 'Open it again'], w_left: ['{n} masih tersangkut. Ia kekal di bawah Lewat dalam Tugasan.', '{n} still caught. They stay under Late in Tasks.'], w_closedT: ['Minggu sudah ditutup', 'The week is closed'],
  w_past: ['Minggu yang lepas', 'Past weeks'], w_back: ['Kembali ke minggu ini', 'Back to this week'], w_ripe: ['Masa untuk menoleh ke belakang: {line}.', 'Time to look back: {line}.'], w_go: ['Semak minggu', 'Review the week'], w_sofar: ['Minggu ini: {line}', 'This week: {line}'], w_one: ['Bebaskan satu demi satu', 'Free them one at a time'],
  a_week: ['Tulis ulasan setiap minggu', 'Write a review every week'], a_wday: ['Hari ulasan', 'Review day'], a_wtime: ['Siap pada', 'Ready at'], a_wnew: ['Ulasan kini siap {when}', 'The review will now be ready {when}'], a_woff: ['Ulasan mingguan dimatikan', 'The weekly review is off'], a_wstart: ['Minggu bermula pada', 'The week starts on'],

  cTitle: ['Balas mesej', 'Answer a message'], cHint: ['Tampal mesej mereka. Wau tulis jawapan, anda buka aplikasi dan tekan hantar.', 'Paste their message. Wau writes the answer, you open the app and press send.'],
  cApp: ['Aplikasi', 'App'], cWho: ['Nama', 'Name'], cPhone: ['Nombor telefon', 'Phone number'], cUser: ['Nama pengguna', 'Username'], cMsg: ['Mesej mereka', 'Their message'],
  cOpen: ['Buka {app}', 'Open {app}'], cOpenCopy: ['Salin dan buka {app}', 'Copy and open {app}'], cLater: ['Ingatkan saya nanti', 'Remind me later'], cLaterTask: ['Balas {who} di {app}', 'Answer {who} on {app}'], cLaterOk: ['Masuk senarai hari ini', 'Added to today’s list'], cNeed: ['Tampal mesej mereka atau tulis apa yang anda mahu katakan.', 'Paste their message or write what you want to say.'], cPaste: ['Teks sudah disalin. Tampal dalam perbualan.', 'The text is copied. Paste it in the chat.'],

  sName: ['Nama panggilan', 'What should Wau call you?'], sLang: ['Bahasa', 'Language'], sTone: ['Gaya balasan', 'How replies should sound'], tone_warm: ['Mesra', 'Friendly'], tone_polite: ['Formal', 'Formal'], tone_short: ['Ringkas', 'Short'],
  autoT: ['Automatik', 'Automatic'], a_brief: ['Siapkan taklimat setiap pagi', 'Prepare the briefing every morning'], a_ready: ['Siap pada {time}', 'Ready at {time}'], a_when: ['Waktu taklimat siap', 'When the briefing is ready'],
  a_done: ['Hari ini siap sendiri {time}.', 'Today’s was ready by itself at {time}.'], a_ping: ['Telefon anda berbunyi apabila ia siap.', 'Your phone pings when it is ready.'], a_new: ['Taklimat kini siap pada {time}', 'The briefing will now be ready at {time}'], a_off: ['Taklimat pagi dimatikan', 'The morning briefing is off'],
  a_fail: ['Waktu tidak dapat ditukar dari sini. Minta Claude dalam chat: tukar waktu taklimat Wau.', 'The time could not be changed from here. Ask Claude in a chat: change the Wau briefing time.'],
  briefAuto: ['Siap sendiri {time}', 'Ready by itself at {time}'], briefSoon: ['Taklimat pagi ini siap pada {time}.', 'This morning’s briefing will be ready at {time}.'], briefNow: ['Sediakan sekarang', 'Prepare it now'],
  allowT: ['Taklimat ini siap sendiri. Benarkan Gmail dan Google Calendar supaya anda boleh membalas dari sini.', 'This briefing prepared itself. Allow Gmail and Google Calendar so you can reply from here.'], allow: ['Benarkan', 'Allow'],
  rem_on: ['Telefon berbunyi sebelum tugasan bermasa', 'Ring my phone before tasks with a time'], rem_hint: ['Wau meletakkan tugasan itu dalam Google Calendar anda, dengan peringatan. Pasang aplikasi Google Calendar pada telefon dan benarkan pemberitahuannya.', 'Wau puts those tasks in your Google Calendar with an alert. Install the Google Calendar app on your phone and allow its notifications.'],
  rem_lead: ['Berapa awal', 'How early'], rem_0: ['Tepat masa', 'On time'], rem_10: ['10 min', '10 min'], rem_30: ['30 min', '30 min'], rem_60: ['1 jam', '1 hour'], rem_1440: ['Sehari', '1 day'],
  rem_n: ['{n} peringatan sedang menunggu.', '{n} alerts are waiting.'], rem_n1: ['1 peringatan sedang menunggu.', '1 alert is waiting.'], rem_n0: ['Belum ada tugasan bermasa yang akan datang.', 'No upcoming task has a time yet.'], rem_busy: ['Menyusun peringatan…', 'Setting your alerts…'],
  rem_ask: ['Mahu telefon anda berbunyi 10 minit sebelum tugasan bermasa?', 'Want your phone to ring 10 minutes before tasks with a time?'], rem_yes: ['Ya, hidupkan', 'Yes, turn it on'], rem_nah: ['Tak perlu', 'No thanks'], rem_ok: ['Telefon anda akan berbunyi', 'Your phone will ring'],
  rem_t: ['Peringatan telefon', 'Phone alert'], rem_def: ['Seperti biasa: {lead}', 'As usual: {lead}'], rem_none: ['Tiada', 'None'], rem_at: ['Telefon berbunyi {time}', 'Phone rings at {time}'], rem_err: ['Peringatan telefon belum dibuat. {why}', 'The phone alert is not set yet. {why}'],
  rem_desc: ['Peringatan daripada Wau. Ubah tugasan ini dalam Wau, bukan di sini.', 'An alert from Wau. Change this task in Wau, not here.'],
  sAuto: ['Sediakan taklimat sendiri apabila Wau dibuka buat kali pertama setiap hari', 'Prepare the briefing by itself the first time Wau is opened each day'],
  sConn: ['Sambungan', 'Connections'], sCheck: ['Semak sambungan', 'Check connections'], c_ok: ['Bersambung', 'Connected'], c_no: ['Tidak bersambung', 'Not connected'], c_wait: ['Menyemak…', 'Checking…'], c_unk: ['Belum disemak', 'Not checked yet'],
  c_brain: ['Claude (otak Wau)', 'Claude (Wau’s brain)'], c_store: ['Simpanan', 'Storage'], c_cloud: ['Akaun Claude anda, semua peranti', 'Your Claude account, on every device'], c_device: ['Peranti ini sahaja', 'This device only'],

  loading: ['Membuka…', 'Opening…'], slow: ['Data anda belum dapat dicapai. Wau terus mencuba.', 'Your data cannot be reached yet. Wau keeps trying.'], lost: ['Sambungan ke data anda terputus. Tutup dan buka semula Wau.', 'The connection to your data was lost. Close Wau and open it again.'],
  deviceOnly: ['Dibuka di luar Claude: semuanya disimpan pada peranti ini sahaja.', 'Opened outside Claude: everything is kept on this device only.'], notSaved: ['Tidak dapat disimpan. Cuba sekali lagi.', 'That could not be saved. Try once more.'],
  e_brain: ['Claude tidak dibenarkan untuk halaman ini. Benarkan dalam menu Permissions.', 'Claude is not allowed on this page. Turn it on in the Permissions menu.'], e_limit: ['Had penggunaan Claude anda dicapai. Cuba lagi sebentar nanti.', 'Your Claude usage limit is reached. Try again a little later.'],
  e_fail: ['Claude tidak menjawab kali ini. Cuba sekali lagi.', 'Claude did not answer this time. Try once more.'], e_conn: ['{s} belum bersambung. Buka Settings → Connectors di claude.ai.', '{s} is not connected. Open Settings, then Connectors, on claude.ai.'],
  e_perm: ['{s} tidak dibenarkan untuk halaman ini. Benarkan dalam menu Permissions.', '{s} is not allowed on this page. Turn it on in the Permissions menu.'], e_down: ['{s} tidak menjawab. Cuba sebentar lagi.', '{s} is not answering. Try again shortly.'],
  h_am: ['pg', 'am'], h_noon: ['tgh', 'noon'], h_pm: ['ptg', 'pm'], h_nt: ['mlm', 'pm'],
};

let i = 0;
try { i = localStorage.getItem('wau.lang') === 'en' ? 1 : 0; } catch { /* private mode */ }
export const lang = () => (i ? 'en' : 'ms');
export const locale = () => (i ? 'en-GB' : 'ms-MY');
export function setLang(l) {
  i = l === 'en' ? 1 : 0;
  try { localStorage.setItem('wau.lang', l); } catch { /* fine without */ }
  document.documentElement.lang = l;
}
export const has = (k) => k in D;
export const t = (k, v) => {
  const s = D[k] ? D[k][i] : k;
  return v ? s.replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '') : s;
};
// Text that Claude wrote in both languages: {ms, en}.
export const both = (o) => (o && typeof o === 'object' ? String(o[lang()] || o.ms || o.en || '') : String(o || ''));
export const DICT = D;
