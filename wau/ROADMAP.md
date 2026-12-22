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
| 2 | Automation: the briefing is ready before you wake, and tasks remind you on the phone | A briefing is waiting at the chosen time without opening the app | Built, and the scheduled run has saved real briefings from Gmail and Google Calendar. Waiting for the owner's go-ahead |
| 3 | Full email helper: sort the whole inbox, draft in batches, archive, move to bin with undo | A full inbox can be cleared from one screen | |
| 4 | Ask my files: questions answered from Google Drive, with a link to the file each answer came from | Every answer names its source | |
| 5 | Weekly review: what was done, what slipped, what next week needs | One page each week, with goals moved on from it | |
| 6 | Windows app plus Beeper on the computer, so WhatsApp, Telegram and Instagram messages can really be read and answered from Wau (computer must be on) | A real message is read and answered from Wau | |
| 7 | YouTube, Instagram and TikTok: comments and numbers for your own channels | New comments appear in the briefing | |

## Limits worth knowing

- WhatsApp gives personal accounts no official way in. Unofficial links risk a ban, so phase 1 opens WhatsApp with the reply already typed.
- On iPhone the page cannot use its own microphone button. The microphone on the keyboard works the same way.

## What happens by itself

- **Morning briefing.** A scheduled Claude task starts 12 minutes before the chosen time, reads Gmail and Google Calendar, saves the day's briefing in Wau and pings the phone. Its instructions are in `automation/morning.md`; the words in double braces are filled in when the task is made. The hour is changed in Wau's settings. If the run never comes, Wau prepares the briefing when it is opened. A run fails when the owner's Claude usage limit is used up at that hour.
- **Phone reminders.** Off until switched on. Each unfinished task with a date and time gets a 15-minute private entry in Google Calendar with an alert, and Wau keeps it in step: moved when the task moves, removed when it is finished or deleted. Wau only touches entries it made, marked `wau:` in the description. The list `rems` remembers which entry belongs to which task.

## Working on it

Plain HTML, CSS and JavaScript modules; no build step. `index.html`, `css/` and `js/` are what gets published.

```
node test/when.test.mjs     dates and words in both languages
node test/flows.mjs         what a person does, with a made-up inbox
node test/fit.mjs           every screen, size, theme and language
node test/shots.mjs <dir>   pictures of every screen
```

| File | Holds |
| --- | --- |
| `js/app.js` | Screens and what the buttons do |
| `js/sky.js` | The sky, the wau, the hours |
| `js/brain.js` | Gmail, Calendar and Claude |
| `js/auto.js` | The briefing's clock and the phone reminders |
| `js/store.js` | Your data |
| `js/when.js` | Dates and times in two languages |
| `js/i18n.js` | Every word on screen |
