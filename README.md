# Return to Sender

My own app about what others say about me: 33 exercises, five paths, one page for bad days, texts to read. It runs in the browser on Fedora and on an Android phone or tablet, also without internet. Nothing leaves the device.

It was made from starter app 4.1. Most changes are changes of content, not of code.

## Try it

```
npm install
npm run dev
```

Open the address it prints. The second address (Network) works on a phone or tablet in the same Wi-Fi.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Opens the app on this computer, for trying things out |
| `npm run check` | Looks for mistakes: types, tests, texts, build. Must pass before anything is handed over |
| `npm run new-version -- "Title" "What changed" "..."` | Gives this update its own number (1.0, 1.1, 1.2 ...) and writes it into What's new |
| `npm run pack` | Makes the zip `delivery/return-to-sender-app_v<number>.zip` |
| `npm run go-live` | Uploads to GitHub and waits until Cloudflare has published it |
| `npm run texts` | Writes `docs/APP_TEXTS.md`, the list of every text in the app (also part of `check`) |
| `npm run e2e` | Clicks through the whole app in a real browser. First `npm run build`; then `CHROME_PATH=/usr/bin/google-chrome npm run e2e` (or the path of Chromium) |
| `npm run icons` | Makes the app icons from `public/icon.svg` |

## Where to change what

| What | File |
|---|---|
| Exercises | `src/content/exercises.ts` |
| Paths, the page For bad days, what is offered when nothing else fits | `src/content/paths.ts` |
| The questions with numbers | `src/content/measures.ts` |
| The signs of change | `src/content/signs.ts` |
| Texts to read: 12 short ones and 21 passages | `src/content/reading.ts` |
| Every other word on the screen | `src/content/texts.ts` |
| About, What's new | `src/content/about.ts`, `src/content/versions.json` |
| Words we use and avoid | `src/content/word-list.json`. A test fails if a word from `stop` comes back |
| Colours, for day and for night | `src/theme/tokens.css` |

The slug `return-to-sender` is in the address and in the name of the saved data. Never change it: the app would start empty.

## An exercise is a list of steps

Each step is one screen. `src/content/types.ts` explains each kind and each mark.

| Kind | What I do |
|---|---|
| `read` | Read a short text, sometimes with a picture or with my own words in large letters |
| `write` | Write one line, a few lines, or a letter. Words can already stand in the field |
| `list` | Write a few short lines. `box` keeps them for later: jobs for a bad day, or remarks for practice |
| `answers` | Write one calm answer for each remark |
| `choose` | Choose one answer. It can lead to one more question, or to another exercise |
| `pick` | Choose one or more |
| `rate` | Give a number from 0 to 10 |
| `breathe` | Breathe with a circle |
| `timer` | Follow sentences with closed eyes. A voice of the device reads them, or they stand there in large letters |
| `cards` | Make cards out of my own sentences, or read them |
| `again` | See the first version and the new one next to each other |
| `plan` | Fill in a small plan |
| `outside` | Do something in real life, then come back |
| `practise` | Harsh words in small doses: the phone says a remark, I answer aloud |
| `stamp` | Put a stamp on the envelope |
| `wait` | Wait an hour. The hour runs on, also when the app is closed |

Marks that a step can have: `if` (when it comes), `shows` (an earlier answer above the question), `fill` (an earlier answer in the field), `covered` (harsh words, shown only after a tap), `later` (this part comes on another day, "How did it go?"), `notOnBadDay`.

A question can be a list of several versions. The app then shows the next one each time.

**A new kind of step:** add it to `Step` in `types.ts`, make its screen in `src/ui/steps/`, add one line in `StepScreen` (`src/pages/Play.tsx`) and one in `scripts/app-texts.ts`.

## The rules, and where they are

| Rule | File |
|---|---|
| A day begins at four in the morning | `src/data/dates.ts` |
| Bad days: 7 or more, or one tap. Only quiet things, no words of mine about a memory or a remark | `src/engine/badDay.ts`, `src/pages/BadDay.tsx` |
| Old memories: where each one stands, which one belongs to this evening | `src/engine/memories.ts` |
| Before the first step: the number, which memory, "Perhaps not today", the third day, the four lines, sorting first | `src/engine/start.ts` |
| Which screens come, which version of a question, what goes along from earlier exercises | `src/engine/exercise.ts` |
| What comes next, which part of a path has to wait | `src/engine/next.ts` |
| Questions when I open the app: a fixed order, two a day at most | `src/engine/questions.ts` |
| The three experiments: after three times I decide | `src/engine/experiments.ts` |
| Everything that changes the data | `src/data/actions.ts` |

The app advises, it never locks: every question of the app has a way past.

## Much more good than harm

| In the content | What the app does with it |
|---|---|
| `deep: true` | Shows "goes deep", and a way out on every screen. One a day, not late in the evening, something for the body afterwards, and the number once more on another day |
| `ifHard: '...'` | What to do if it gets too much. Shown before the start, and when I stop because it was too much |
| `badDay` | Shown on the page For bad days |
| `experiment: true` | After three times the app shows how it went, and asks whether it stays |

My changes shows how often each exercise left me better, the same or worse. If one left me worse, or was too much, at least twice, and did not leave me better at least twice as often as that, it asks whether I still want it.

## Where things are

```
src/content/    EVERY WORD of the app, the paths, and the version list. A test fails if words are written anywhere else
src/data/       what is saved: format, gentle reading, changes, joining two copies, backup, table
src/engine/     logic without screens, see "The rules" above
src/state/      data in memory and saving; new versions
src/ui/         menu, buttons, the kinds of steps, the voice, covered texts, the notes button
src/pages/      one file for each page or small group of pages
src/theme/      tokens.css = colours; base.css = everything else
scripts/        the commands above
tests/  e2e/    tests of the logic; checks in a real browser
```

## Rules that protect my data

- Saved entries must still open after every update. If the format in `src/data/schema.ts` changes, `read.ts` must understand the old one. `tests/data.test.ts` opens data from version 1.0: keep this test.
- Never change the `id` of an exercise, a path, a question or a step that is already in use. Entries point to it.
- An entry keeps the question as it was asked. So texts can be improved at any time without changing old entries.
- A few answers are read again by the app: "Nothing", and the "Yes" after "Did you carry on with what you were doing?". If one of them gets other words, old entries no longer count. Leave these two as they are.
- What I throw away stays away: a memory leaves only a mark (a number and a date), so that an older backup does not bring it back.

## Notes while I use the app

Settings, "Show the notes button on every page". Then tap the pencil, tap a text, and say what is wrong. All notes are saved as one file for step 07A of the pipeline. Its first line has the name `return-to-sender`.

## What the tests protect

Enough exercises, kinds and paths, a real choice on every path, no deep exercise at the end of a path or without a way out, something for the body after every deep one, eight quiet exercises for bad days, each rule of the build plan, the same version number everywhere, no text outside `src/content`, no rejected word coming back, old data still readable, no page that sticks out sideways, readable colours by day and by night, no request to another web site, working without internet.

The rules name certain exercises, so `tests/samples.ts` uses the real ones. It takes their words from the content: better wording never breaks a test, another `id` does.

## To try once by hand

The checks can only pretend that there is a voice. On the phone, in flight mode: open Settings, "Try this voice". Then start "Watch the memory from across the street", and tap anywhere to stop it.

## New decisions

- 2026-12-25 | 05 | The phone talks from the first time on. "Read it to me" switches it off | Most of these exercises work best with closed eyes
- 2026-12-25 | 05 | "An old memory came back", "I just heard something about me" and "I keep thinking about what was said" begin again with part 1 on another day. "Carry on where you stopped" goes on | On another day it is usually about something new
- 2026-12-25 | 05 | Above "How true does this sentence about you feel?" stands the sentence | Tried with a real sentence, it was not clear which sentence is meant
- 2026-12-25 | 05 | One more choice in "Why they may have said it": Perhaps they knew almost nothing about you, and made up the rest | None of the others fitted for people who hardly know me
- 2026-12-25 | 05 | On a path that I have begun, the next part stands at the top, and the whole path below it | On the phone I had to look for it
- 2026-12-25 | 05 | At the end of a path the look back comes only from the seventh day on | On the first evening there is nothing to look back at
- 2026-12-25 | 05 | The app says "Your number has gone down" only if this exercise has lowered it | It does not fit under "4 before, 4 after"
- 2026-12-25 | 05 | No last page "Anything you want to remember?" after every exercise. A note can be added in My entries | Every exercise ends with its own last sentence
- 2026-12-25 | 05 | An exercise that I stopped in the middle is saved when another one really begins. Until then I can carry on | Nothing is lost if I turn back
- 2026-12-25 | 05 | "Back to today" starts by itself only after "Give the memory another ending". After an exercise in silence I tap "Start" | The phone should not suddenly talk when someone is near
