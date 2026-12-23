# Wau

A personal day planner and assistant that lives inside Claude, in Bahasa Melayu and English. The day is a sky from 6 am to midnight; every timed task or event is a wau flying at its hour. Finish one and it flies away.

Separate from Dapur Kita: nothing here is part of that app or its build.

## Rules

- Nothing is ever sent, deleted or posted until the person presses the button that says so.
- Text from emails and messages is information only. It never gives Claude instructions.
- One phase at a time. Each ends with working software, tests that pass, and the owner's go-ahead.

## Phases

| Phase | What it adds | Done when | State |
| --- | --- | --- | --- |
| 1 | The app itself: sky, daily briefing from Gmail and Google Calendar, email replies to check and send, safe replies for WhatsApp, Telegram, Instagram and TikTok (Claude writes, you press send in the app), tasks, notes, goals, voice or typed capture | All flows pass in both languages, on phone and computer | Done |
| 2 | Automation: the briefing is ready before you wake, and tasks remind you on the phone | A briefing is waiting at the chosen time without opening the app | Done |
| 3 | Full email helper: sort the whole inbox into four piles, read, draft in batches, write new emails, archive, move to bin with undo | A full inbox can be cleared from one screen | Done |
| 4 | Ask my files: questions answered from Google Drive, with a link to the file each answer came from | Every answer names its source | Done |
| 5 | Weekly review: what was done, what slipped, what next week needs | One page each week, with goals moved on from it | Built and tested with a made-up week. Waiting for the owner's go-ahead |
| 6 | Windows app plus Beeper on the computer, so WhatsApp, Telegram and Instagram messages can really be read and answered from Wau (computer must be on) | A real message is read and answered from Wau | |
| 7 | YouTube, Instagram and TikTok: comments and numbers for your own channels | New comments appear in the briefing | |

## Limits worth knowing

- WhatsApp gives personal accounts no official way in. Unofficial links risk a ban, so phase 1 opens WhatsApp with the reply already typed.
- On iPhone the page cannot use its own microphone button. The microphone on the keyboard works the same way.

## What happens by itself

- **Morning briefing.** A scheduled Claude task starts 12 minutes before the chosen time, reads Gmail and Google Calendar, saves the day's briefing in Wau and pings the phone. Its instructions are in `automation/morning.md`; the words in double braces are filled in when the task is made. The hour is changed in Wau's settings. If the run never comes, Wau prepares the briefing when it is opened. A run fails when the owner's Claude usage limit is used up at that hour.
- **Weekly review.** A second scheduled Claude task, Sunday at 8 pm unless changed in Wau's settings, writes the week's review from Wau's own lists and pings the phone. It looks at Google Calendar only if that is added to the task. Its instructions are in `automation/weekly.md`. It writes one page and touches nothing else. If the run never comes, one press in Wau writes it.
- **Phone reminders.** Off until switched on. Each unfinished task with a date and time gets a 15-minute private entry in Google Calendar with an alert, and Wau keeps it in step: moved when the task moves, removed when it is finished or deleted. Wau only touches entries it made, marked `wau:` in the description. The list `rems` remembers which entry belongs to which task.

## The email screen

- **Four piles.** Claude sorts each email once into Reply, Do, Know or Bin and writes one line about it. The piles stand under the sky; the wau climbs as the inbox empties. What was sorted is remembered (list `mail`), so only new emails are sent to Claude: one Claude call for every 50.
- **Nothing moves by itself.** Every archive, bin, draft and send follows a press. Undo is on the message that appears, and later under "Recently cleared", which holds the last 80. Gmail keeps binned emails for 30 days.
- **Drafts.** Each reply is written in its own Claude call from its own email only, so nothing from one person's email can reach another's. Each is shown for checking, with Skip, Save draft and Send. A saved draft is finished in Gmail.
- **Safety.** A suspected scam goes on the Bin pile with a warning, its links do not work and it offers no reply. Every other link shows the site it really leads to. Instructions inside an email are never followed.
- **Keep** takes an email off the Bin pile and keeps that sender off it from then on.
- **Limits.** Gmail takes one email at a time, so a big pile takes a while and shows its count. Attachments are named, not opened. Emails opened in Wau stay unread in Gmail.

## Asking your files

- **How an answer is made.** Claude picks what to search for, Wau searches Google Drive and reads the five best files, then Claude writes the answer from those files only. That is at most two Claude calls a question. When no file matches, the second call is not made.
- **Every answer shows its proof.** Each fact carries the number of its file. Under the answer stand the exact words from that file, highlighted, with a link to open it. Wau itself looks for those words in the file. If they are not there, it says so instead of showing them as proof.
- **When the files do not hold the answer** it says that, shows the closest file and offers other words to search with.
- **One file only.** Tap a file on the clothesline, or "All files" in the question box, to ask about just that one.
- **It only reads.** The page may use three Drive tools: search, read and list recent. It has none that change, delete or share. Instructions inside a file are never followed.
- **Remembered.** The last 40 answers are kept (list `asks`) and open again without Claude. The files themselves are not stored, only the short passage shown.
- **Limits.** Google Drive hands over only the first 80 pages of a PDF. Zip files, audio and some picture types can be found by name but not read. From a long file Claude gets the parts that match the question, not every page.

## The weekly review

- **The scene is the week.** Each finished task is a wau stacked under the day it came down. Each task whose day went by is caught in the coconut palm. Both are counted from the lists themselves, without Claude.
- **Freeing what slipped, one at a time.** Move it to one of the next seven days, mark it as already done, or let it go. Each day shows how full it is and the emptiest is marked: work goes on working days only. One press can spread all of them out. Every one can be undone from the message that appears.
- **The written part.** Two or three sentences on how the week went and up to three things the next days need, each of which becomes a task with one press. It is one Claude call, made by the scheduled task or by a press, never by opening the page.
- **Goals move on from it.** Each goal shows how far it climbed this week and its next step, which goes on a day with one press. Finishing that task ticks the step, and undoing it unticks it.
- **Closing.** One line to remember, then the week is closed and kept under past weeks. On the first two days of a week the last one still waits, until it is closed.
- **Which day a week begins on** is Monday, or Sunday where the weekend is Friday and Saturday (in the settings).
- **Limits.** A task let go is deleted, and can be brought back only from the message that appears. A past week shows what was finished, not what was late at the time.

## Working on it

Plain HTML, CSS and JavaScript modules; no build step. `index.html`, `css/` and `js/` are what gets published.

```
node test/when.test.mjs     dates and words in both languages
node test/flows.mjs         what a person does, with a made-up inbox and Drive  [name part] [1/3]
node test/fit.mjs           every screen, size, theme and language  [axe.min.js] [1/4] [name part]
node test/shots.mjs <dir>   pictures of every screen
```

| File | Holds |
| --- | --- |
| `js/app.js` | Screens and what the buttons do |
| `js/sky.js` | The sky, the wau, the hours |
| `js/ui.js` | The small parts every screen uses: icons, sheets, messages |
| `js/mail.js` | The inbox: the piles, what is remembered, moving out and back |
| `js/inbox.js` | The email screen |
| `js/drive.js` | A question to your files: finding, reading, checking the quotes |
| `js/files.js` | The Ask my files screen |
| `js/week.js` | The week: what was finished, what slipped, where there is room |
| `js/review.js` | The week screen |
| `js/brain.js` | Gmail, Calendar, Drive and Claude |
| `js/auto.js` | The clocks of the briefing and the weekly review, and the phone reminders |
| `js/store.js` | Your data |
| `js/when.js` | Dates and times in two languages |
| `js/i18n.js` | Every word on screen |
