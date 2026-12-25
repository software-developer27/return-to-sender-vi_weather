Project: slander-immunisation | Step: 05 | App version: 1.0 | Made by: npm run texts

# Every text in Return to Sender, version 1.0

1685 texts, in the order people meet them. The first column says where the text is in the code (T = src/content/texts.ts; the others are files with the same name in src/content/). {Words in brackets} are filled in by the app; the third column shows the finished sentence.

## The name of the app, and what stands under it when you install it

| Where in the code | On screen | With real values |
|---|---|---|
| `app.config.json name` | Return to Sender |  |
| `app.config.json shortName` | Return to Sender |  |
| `app.config.json description` | My own exercises and notes. Everything stays on this device. |  |

## The menu (at the bottom on a phone, on the left on a wide screen; on a bad day only the last three)

| Where in the code | On screen | With real values |
|---|---|---|
| `T.nav.main` | Main menu |  |
| `T.nav.today` | Today |  |
| `T.nav.exercises` | Exercises |  |
| `T.nav.entries` | My entries |  |
| `T.nav.changes` | My changes |  |
| `T.nav.settings` | Settings |  |
| `T.nav.badDays` | For bad days |  |
| `T.nav.about` | About |  |

## The top of every page

| Where in the code | On screen | With real values |
|---|---|---|
| `T.top.skip` | Skip to the page |  |
| `T.top.toNight` | Switch to night colours |  |
| `T.top.toDay` | Switch to day colours |  |

## Messages above the page

| Where in the code | On screen | With real values |
|---|---|---|
| `T.notices.notSaving` | This browser is not saving right now. What you write is lost when you close the app. Save a backup in Settings to keep it. |  |
| `T.notices.otherCopy` | The app is open in another window too. This window now shows the newest entries. |  |
| `T.notices.leftOut.one` | One old entry could not be read and was left out. |  |
| `T.notices.leftOut.other` | {n} old entries could not be read and were left out. | 5 old entries could not be read and were left out. |
| `T.notices.saveOldCopy` | Save a copy of the old data |  |
| `T.notices.updated` | The app was updated to version {version}. | The app was updated to version 1.1. |
| `T.notices.seeNew` | See what's new |  |
| `T.notices.newVersion` | A new version of the app is ready. |  |
| `T.notices.updateNow` | Update now |  |
| `T.notices.ok` | OK |  |

## The first start (two pages, once)

| Where in the code | On screen | With real values |
|---|---|---|
| `T.welcome.title` | Return to Sender |  |
| `T.welcome.first[0]` | Harsh words are like a letter. |  |
| `T.welcome.first[1]` | You do not have to accept it. |  |
| `T.welcome.first[2]` | It may still sting. |  |
| `T.welcome.first[3]` | Then you come back to yourself. |  |
| `T.welcome.goOn` | Go on |  |
| `T.welcome.ask` | What helps you when it gets too much? |  |
| `T.welcome.hint` | One to three things. For example: go outside, do something with your hands, call someone. |  |
| `T.welcome.below` | On a bad day these words stand at the top of the page. |  |
| `T.welcome.save` | Save these words |  |
| `T.welcome.later` | Later |  |

## Today (the first page)

| Where in the code | On screen | With real values |
|---|---|---|
| `T.today.heading` | What brings you here today? |  |
| `T.today.notSure` | Not sure? Take the first one, with a memory that hurts only a little. |  |
| `T.today.badDay` | Today is a bad day |  |
| `T.today.carryOn` | Carry on where you stopped |  |
| `T.today.carryOnPath` | {path}, part {part} of {parts} | I want to work on an old memory, part 3 of 5 |
| `T.today.fromNow` | First, something from now: |  |
| `T.today.ifSomething` | If something from the last few days is still on your mind |  |
| `T.today.ifQuiet` | If the last few days were quiet |  |
| `T.today.carryOnMemory` | Carry on with the old memory |  |
| `T.today.readSentences.one` | Read your sentence aloud |  |
| `T.today.readSentences.other` | Read your sentences aloud |  |
| `T.today.hourRuns` | The hour ends at {time}. | The hour ends at 18:40. |
| `T.today.hourOver` | The hour is over. |  |
| `T.today.hourRead` | Read what you wrote |  |
| `T.today.lookGo` | Look back (2 minutes) |  |

## Today: a question when I open the app

| Where in the code | On screen | With real values |
|---|---|---|
| `T.questions.skip` | Skip |  |
| `T.questions.onceMore` | {day} you did an exercise that goes deep. Right after it, the number says little. So here it is once more: | Yesterday you did an exercise that goes deep. Right after it, the number says little. So here it is once more: |
| `T.questions.higherMemory` | That is higher than before the exercise. This can happen. The memory now rests for two weeks, until {date}. | That is higher than before the exercise. This can happen. The memory now rests for two weeks, until 8 January. |
| `T.questions.higher` | That is higher than before. This can happen after a good step. It does not mean that it was all for nothing. |  |
| `T.questions.allRight` | All right |  |
| `T.questions.save` | Save |  |
| `T.questions.slept` | Did you sleep as usual? |  |
| `T.questions.yes` | Yes |  |
| `T.questions.no` | No |  |
| `T.questions.notYet` | Not yet |  |
| `T.questions.never` | Do not ask again |  |
| `T.questions.aside` | You have put old memories aside five times now. Is today a good day to look at one? |  |
| `T.questions.asideChoose` | Choose one |  |
| `T.questions.asideThrow` | Throw one away |  |
| `T.questions.asideNo` | Not today |  |
| `T.questions.again` | Some weeks ago you looked at an old memory. Do you want to look at it again? |  |
| `T.questions.againYes` | Look at it again |  |
| `T.questions.againNo` | Not now |  |

## How a day is written inside a sentence

| Where in the code | On screen | With real values |
|---|---|---|
| `T.days.today` | today |  |
| `T.days.yesterday` | yesterday |  |
| `T.days.on` | on {day} | on Monday |

## Old memories: choosing one, a new one, and the page of one memory

| Where in the code | On screen | With real values |
|---|---|---|
| `T.memories.which` | Which memory? |  |
| `T.memories.whichBack` | Which memory came back? |  |
| `T.memories.mild` | Take one that hurts a little, not the worst one. On a scale from 0 to 10, that is about 3 to 5. |  |
| `T.memories.groupOpen` | The one you are working on |  |
| `T.memories.groupWaiting` | Waiting |  |
| `T.memories.groupAside` | Put aside |  |
| `T.memories.groupResting` | Resting |  |
| `T.memories.groupTold` | Told in three sentences |  |
| `T.memories.newOne` | A new one |  |
| `T.memories.about` | Is it about an old memory, or about something new? |  |
| `T.memories.aboutOld` | An old memory |  |
| `T.memories.aboutNew` | Something new |  |
| `T.memories.newTitle` | A new memory |  |
| `T.memories.few` | A few words are enough. You write them only once. |  |
| `T.memories.fewBack` | A few words are enough. If that is too much today, keep only the title. |  |
| `T.memories.title` | Title, two or three words |  |
| `T.memories.noTitle` | Memory {n} | Memory 5 |
| `T.memories.titleHint` | So that you recognise it. For example: The summer party |  |
| `T.memories.place` | Where and when was it? |  |
| `T.memories.who` | Who was there? |  |
| `T.memories.whoHint` | One letter is enough. |  |
| `T.memories.said` | What was said or done? |  |
| `T.memories.saidHint` | In the exact words, if you remember them. |  |
| `T.memories.worst` | What was the worst thing about it for you? |  |
| `T.memories.long` | That is enough. The rest of the story can stay outside. |  |
| `T.memories.save` | Save these lines |  |
| `T.memories.onlyTitle` | Only the title for now |  |
| `T.memories.saved` | That was hard. No wonder it hurt. |  |
| `T.memories.goOn` | Go on |  |
| `T.memories.show` | Show the four lines |  |
| `T.memories.another` | Take another one |  |
| `T.memories.still` | You are still working on "{title}". One at a time is enough. | You are still working on "The summer party". One at a time is enough. |
| `T.memories.stillGoOn` | Carry on with it |  |
| `T.memories.stillTake` | Let it wait, and take this one |  |
| `T.memories.sortedStart` | This memory is sorted. Today you start with part 3. |  |
| `T.memories.notSorted` | This memory is not sorted yet. It is easier when you know what to say. |  |
| `T.memories.sortFirst` | Sort it first |  |
| `T.memories.without` | Go on without it |  |
| `T.memories.ownPartFirst` | First your own part, then theirs. |  |
| `T.memories.sorted` | You sorted this {day}. | You sorted this on Monday. |
| `T.memories.readFound` | Read what you found out |  |
| `T.memories.sortAgain` | Sort it again, because there is something new |  |
| `T.memories.down` | Your number has gone down. A bad day may still follow. That does not mean that it was all for nothing. |  |
| `T.memories.thirdDay` | This is the {third} day with this memory, and it still hurts as much as on the first. That is not your fault. Perhaps it needs a rest. | This is the third day with this memory, and it still hurts as much as on the first. That is not your fault. Perhaps it needs a rest. |
| `T.memories.rest` | Let it rest for two weeks |  |
| `T.memories.goOnWith` | Go on with it |  |
| `T.memories.isOpen` | You are working on this one. |  |
| `T.memories.isWaiting` | It is waiting. |  |
| `T.memories.isTitle` | It is waiting. So far there is only a title. |  |
| `T.memories.isAside` | You have put it aside. |  |
| `T.memories.isResting` | It is resting until {date}. | It is resting until 8 January. |
| `T.memories.isTold` | You have told it in three sentences. |  |
| `T.memories.lines` | The four lines |  |
| `T.memories.found` | What you found out |  |
| `T.memories.three` | In three sentences |  |
| `T.memories.numbers` | How much worse you felt |  |
| `T.memories.dayBoth` | {date}: {before} before, {after} after | 8 January: 7 before, 4 after |
| `T.memories.dayOne` | {date}: {n} | 8 January: 5 |
| `T.memories.work` | Work on this memory |  |
| `T.memories.changeTitle` | Change the title |  |
| `T.memories.saveTitle` | Save the title |  |
| `T.memories.throwAway` | Throw it away |  |
| `T.memories.throwAsk` | Throw this memory away? Everything that you have written about it will be deleted. The dates and your numbers stay. |  |
| `T.memories.keep` | Keep it |  |
| `T.memories.gone` | It is gone. If you saved a backup earlier, the words are still in that file. |  |
| `T.memories.thrown` | A memory that you threw away |  |
| `T.memories.none` | There are no old memories here yet. |  |
| `T.memories.ordinals[0]` | third |  |
| `T.memories.ordinals[1]` | sixth |  |
| `T.memories.ordinals[2]` | ninth |  |
| `T.memories.ordinal` | {n}th | 5th |

## Old memories: what I found out

| Where in the code | On screen | With real values |
|---|---|---|
| `T.found.mine` | Your part: |  |
| `T.found.theirs` | Their part: |  |
| `T.found.madeUp` | Made up: |  |
| `T.found.stays` | What stays with you: |  |

## After a part of a path: "Does this remind you of something from long ago?"

| Where in the code | On screen | With real values |
|---|---|---|
| `T.longAgo.yes` | Yes |  |
| `T.longAgo.no` | No |  |
| `T.longAgo.title` | Give it a title of two or three words. It waits for another day. |  |
| `T.longAgo.save` | Save the title |  |
| `T.longAgo.leave` | Leave it |  |
| `T.longAgo.saved` | Saved. You find it when you choose "I want to work on an old memory". |  |

## Perhaps not today

| Where in the code | On screen | With real values |
|---|---|---|
| `T.notToday.title` | Perhaps not today |  |
| `T.notToday.restingWorse` | This memory is resting until {date}, because you felt worse on the day after. | This memory is resting until 8 January, because you felt worse on the day after. |
| `T.notToday.resting` | This memory is resting until {date}. | This memory is resting until 8 January. |
| `T.notToday.secondDeep` | You have already done an exercise today that goes deep. One a day is enough. |  |
| `T.notToday.secondMemory` | You have already worked on one old memory today. One is enough for an evening. |  |
| `T.notToday.soonMemory` | You did this exercise with the same memory {day}. Leave a week in between. | You did this exercise with the same memory on Monday. Leave a week in between. |
| `T.notToday.soonEyes` | You did this exercise {day}. Once a week is enough. | You did this exercise on Monday. Once a week is enough. |
| `T.notToday.soonWeeks` | You last worked on this memory {day}. After three weeks you will see more. | You last worked on this memory on Monday. After three weeks you will see more. |
| `T.notToday.late` | It is late. An exercise that goes deep is better earlier in the evening. |  |
| `T.notToday.quiet` | Take something quiet instead |  |
| `T.notToday.quietNow` | Something quiet now. |  |
| `T.notToday.anyway` | Start it anyway |  |
| `T.notToday.aboveFour` | Your number is above 4 today. Practise with harsh words on a day when it is 4 or lower. |  |
| `T.notToday.changeNumber` | Change my number |  |
| `T.notToday.goodDay` | Is today a good day for this? |  |
| `T.notToday.yes` | Yes |  |
| `T.notToday.no` | Not today |  |

## Exercises (the list)

| Where in the code | On screen | With real values |
|---|---|---|
| `T.exercises.title` | Exercises |  |
| `T.exercises.text` | Tap on a name to see its exercises. |  |
| `T.exercises.deep` | goes deep |  |
| `T.exercises.experiment` | experiment |  |
| `T.exercises.count.one` | One exercise |  |
| `T.exercises.count.other` | {n} exercises | 5 exercises |
| `T.exercises.minutes.one` | about 1 minute |  |
| `T.exercises.minutes.other` | about {n} minutes | about 5 minutes |
| `T.exercises.done.one` | Done once, on {date} | Done once, on 8 January |
| `T.exercises.done.other` | Done {n} times, last on {date} | Done 5 times, last on 8 January |
| `T.exercises.wholePath` | See the whole path |  |
| `T.exercises.out` | Exercises that you took out |  |
| `T.exercises.bringBack` | Bring it back |  |

## In front of an exercise that is offered when nothing else says what comes next

| Where in the code | On screen | With real values |
|---|---|---|
| `T.stages.calm` | If you want to calm down |  |
| `T.stages.look` | If you want to look at what happened |  |
| `T.stages.understand` | If you want to understand it better |  |
| `T.stages.change` | If you want to see it in a new way |  |
| `T.stages.do` | If you want to try something in real life |  |
| `T.stages.keep` | If you want to keep something good from today |  |

## The page of one path

| Where in the code | On screen | With real values |
|---|---|---|
| `T.path.length.one` | One part, {time} | One part, about 30 minutes |
| `T.path.length.other` | {n} parts, {time} in all | 5 parts, about 30 minutes in all |
| `T.path.done` | {done} of {n} done | 2 of 5 done |
| `T.path.chooseOne` | Choose one: |  |
| `T.path.partDone` | Done |  |
| `T.path.free` | The order is a suggestion. You can start with any part, and stop whenever you like. |  |
| `T.path.whole` | The whole path |  |
| `T.path.over` | You have reached the end of this path. |  |
| `T.path.again` | Start again from the beginning |  |
| `T.path.leave` | Stop following this path |  |
| `T.path.stopHere` | Stop here for today |  |
| `T.path.goOnPart` | Go on with part {part} | Go on with part 3 |
| `T.path.goThere` | Go there |  |
| `T.path.stayHere` | Stay here |  |
| `T.path.from` | From {date} on | From 8 January on |
| `T.path.aboveFour` | Your number is above 4 today. Part 2 is better on another day. |  |
| `T.path.beenThere` | I have been there |  |

## The page of one exercise

| Where in the code | On screen | With real values |
|---|---|---|
| `T.exercise.parts` | About this exercise |  |
| `T.exercise.tabStart` | Start |  |
| `T.exercise.tabWhy` | Why it can help |  |
| `T.exercise.tabNotes` | My notes |  |
| `T.exercise.aim` | What it is for |  |
| `T.exercise.before` | Before you start |  |
| `T.exercise.hard` | If it gets too much |  |
| `T.exercise.after` | What you could do next |  |
| `T.exercise.start` | Start |  |
| `T.exercise.goOn` | Carry on |  |
| `T.exercise.openText` | You stopped in the middle. Everything you wrote is saved. |  |
| `T.exercise.howDidItGo` | How did it go? |  |
| `T.exercise.earlier` | Earlier times |  |
| `T.exercise.earlierNone` | You have not done this exercise yet. |  |
| `T.exercise.notesLabel` | My notes on this exercise |  |
| `T.exercise.notesHint` | Saved as you type. |  |
| `T.exercise.takeOut` | Take it out |  |
| `T.exercise.takeOutHint` | Then it no longer comes up on the paths. You can bring it back at the bottom of the page Exercises. |  |
| `T.exercise.isOut` | You took this exercise out. |  |

## While doing an exercise

| Where in the code | On screen | With real values |
|---|---|---|
| `T.play.progress` | Part {part} of {parts} | Part 3 of 5 |
| `T.play.stop` | Stop for now |  |
| `T.play.back` | Back |  |
| `T.play.next` | Next |  |
| `T.play.finish` | Finish |  |
| `T.play.gone` | This exercise is no longer in the app. What you wrote is saved in My entries. |  |
| `T.play.after` | Now that you have done it |  |
| `T.play.tooMuch` | This is too much right now |  |
| `T.play.toToday` | Back to Today |  |

## After an exercise: what next?

| Where in the code | On screen | With real values |
|---|---|---|
| `T.next.title` | Done |  |
| `T.next.saved` | It is saved in My entries. |  |
| `T.next.read` | Read what you wrote |  |
| `T.next.row` | {n} exercises in a row, {time}. | 5 exercises in a row, about 30 minutes. |
| `T.next.lot` | That was a lot. Something quiet now. |  |
| `T.next.hard` | That one was hard. Do something calm first, and then decide how to go on. |  |
| `T.next.body` | First, something for the body: |  |
| `T.next.later` | For another day: |  |
| `T.next.pathOver` | You have reached the end of the path "{path}". | You have reached the end of the path "I want to work on an old memory". |
| `T.next.heading` | What next? |  |
| `T.next.other` | Choose another exercise |  |
| `T.next.enough` | Enough for now |  |

## When you stop for now

| Where in the code | On screen | With real values |
|---|---|---|
| `T.enough.title` | Enough for now |  |
| `T.enough.did.one` | You did one exercise. |  |
| `T.enough.did.other` | You did {n} exercises. That took {time}. | You did 5 exercises. That took about 30 minutes. |
| `T.enough.whole` | {measure}: {before} out of 10 at the beginning, {after} now. | How much worse you felt: 7 out of 10 at the beginning, 4 now. |
| `T.enough.comeBack` | Before you go, look around you. What will you do next? |  |
| `T.enough.keep` | Is there one thing you want to keep from this? |  |
| `T.enough.badDays` | Show it to me on bad days too |  |
| `T.enough.finish` | Finish |  |

## For bad days

| Where in the code | On screen | With real values |
|---|---|---|
| `T.badDay.title` | For bad days |  |
| `T.badDay.today` | Today is a bad day |  |
| `T.badDay.fromNumber` | That is a lot. Today there are only quiet things here. |  |
| `T.badDay.fromTap` | Today there are only quiet things here. |  |
| `T.badDay.stopped` | You stopped. What you wrote is saved in My entries. |  |
| `T.badDay.helps` | What helps you |  |
| `T.badDay.change` | Change these words |  |
| `T.badDay.ask` | What helps you when it gets too much? |  |
| `T.badDay.write` | Write it down |  |
| `T.badDay.note` | Your last note, from {date} | Your last note, from 8 January |
| `T.badDay.better` | It is better now |  |
| `T.badDay.tomorrow` | Or leave it. Tomorrow everything is back by itself. |  |
| `T.badDay.closed` | This page is closed on a bad day. |  |
| `T.badDay.back` | Back to the quiet things |  |

## Questions with numbers from 0 to 10

| Where in the code | On screen | With real values |
|---|---|---|
| `T.rating.skip` | Skip this question |  |
| `T.rating.skipped` | Skipped |  |
| `T.rating.beforeAfter` | {measure}: {before} out of 10 before, {after} after. | How much worse you felt: 7 out of 10 before, 4 after. |
| `T.rating.onlyBefore` | {measure}: {before} out of 10 before. | How much worse you felt: 7 out of 10 before. |
| `T.rating.onlyAfter` | {measure}: {after} out of 10 after. | How much worse you felt: 4 out of 10 after. |
| `T.rating.onceMore` | {measure} on another day: {n} out of 10. | How much worse you felt on another day: 5 out of 10. |
| `T.rating.line` | {measure}: {n} out of 10 | How much worse you felt: 5 out of 10 |

## Parts of an exercise

| Where in the code | On screen | With real values |
|---|---|---|
| `T.steps.lineNumber` | Line {n} | Line 5 |
| `T.steps.addLine` | Add a line |  |
| `T.steps.nothing` | Nothing |  |
| `T.steps.open` | You can leave this open. |  |
| `T.steps.earlier` | You wrote earlier: |  |
| `T.steps.today` | You wrote today: |  |
| `T.steps.covered` | Covered |  |
| `T.steps.show` | Show what you wrote |  |
| `T.steps.cover` | Cover it again |  |
| `T.steps.start` | Start |  |
| `T.steps.pause` | Pause |  |
| `T.steps.goOn` | Go on |  |
| `T.steps.startAgain` | Start again |  |
| `T.steps.over` | Time is up. |  |
| `T.steps.left` | {time} left | 4:05 left |
| `T.steps.readAloud` | Read it to me |  |
| `T.steps.round` | Round {n} of 3 | Round 5 of 3 |
| `T.steps.tapVoice` | Tap anywhere to stop the voice. |  |
| `T.steps.tapQuiet` | Tap anywhere to stop. |  |
| `T.steps.voiceStopped` | The voice has stopped. |  |
| `T.steps.stopped` | You stopped here. |  |
| `T.steps.straightToHelp` | Go straight to the part where help comes |  |
| `T.steps.noVoice` | This device has no voice of its own. The words stand here in large letters instead. |  |
| `T.steps.breatheIn` | Breathe in |  |
| `T.steps.breatheOut` | Breathe out |  |
| `T.steps.cardsCount` | Card {n} of {all} | Card 5 of 8 |
| `T.steps.cardsNext` | Next card |  |
| `T.steps.againEmpty` | You wrote nothing here today. You can go back, or go on. |  |
| `T.steps.outsideDid` | I did it |  |
| `T.steps.outsideLater` | Not yet, I will come back |  |
| `T.steps.outsideAnswer` | Yes |  |
| `T.steps.hourGoOn` | Go on now |  |
| `T.steps.hourGo` | Now: {title} | Now: The summer party |
| `T.steps.myAnswers` | My calm answers |  |
| `T.steps.remove` | Remove |  |
| `T.steps.fillSay` | say "{answer}" | say "I see it differently." |
| `T.steps.fillPlain` | "{answer}" | "I see it differently." |
| `T.steps.whenI` | When {when}, I {i} | When they ask me about it, I say "I see it differently" |
| `T.steps.remark` | Remark {n} | Remark 5 |
| `T.steps.throwAway` | Throw it away |  |
| `T.steps.keepIt` | Keep it |  |
| `T.steps.thrownAway` | It is gone. |  |

## Harsh words in small doses: practising

| Where in the code | On screen | With real values |
|---|---|---|
| `T.practise.begin` | What do you want to do? |  |
| `T.practise.start` | Start |  |
| `T.practise.change` | Change my remarks |  |
| `T.practise.near` | Is anyone near who should not hear this? Then use headphones, or read the remarks on the screen. |  |
| `T.practise.say` | Let the phone say them |  |
| `T.practise.show` | Show them on the screen |  |
| `T.practise.listen` | Listen. |  |
| `T.practise.yourTurn` | Your turn. Answer aloud, and take your time. |  |
| `T.practise.yourTurnQuiet` | Your turn. Say nothing. Look calmly, and breathe out. |  |
| `T.practise.notHear` | The phone does not hear you. Tap when you have answered. |  |
| `T.practise.answered` | I have answered |  |
| `T.practise.same` | The same one again |  |
| `T.practise.next` | The next one, a little harsher |  |
| `T.practise.finish` | Finish with a mild one |  |
| `T.practise.three` | That was three times. |  |
| `T.practise.ten` | Ten minutes are enough. One mild one to finish. |  |
| `T.practise.stop` | Stop |  |
| `T.practise.stopAsk` | Sit up. Breathe out. Do you want to finish with one mild one? |  |
| `T.practise.stopYes` | Yes, one mild one |  |
| `T.practise.stopNo` | No, stop now |  |
| `T.practise.done` | Remarks you answered |  |
| `T.practise.highest` | How far you went |  |
| `T.practise.of` | Remark {n} of {all} | Remark 5 of 8 |

## Texts to read

| Where in the code | On screen | With real values |
|---|---|---|
| `T.reading.title` | Texts to read |  |
| `T.reading.ifYouLike` | To read, if you like: |  |
| `T.reading.fewLines` | A few lines by {name} | A few lines by Seneca |
| `T.reading.short` | Short texts |  |
| `T.reading.others` | A few lines by others |  |
| `T.reading.back` | Texts to read |  |

## My entries

| Where in the code | On screen | With real values |
|---|---|---|
| `T.entries.title` | My entries |  |
| `T.entries.memories` | Old memories |  |
| `T.entries.all` | Exercises and notes |  |
| `T.entries.write` | Write a note |  |
| `T.entries.search` | Search in my entries |  |
| `T.entries.none` | Nothing here yet. When you finish an exercise or write a note, you find it here. |  |
| `T.entries.noMatch` | No entry has these words. |  |
| `T.entries.unfinished` | not finished |  |
| `T.entries.inCovered` | Found in a covered text |  |
| `T.entries.noteTitle` | Note |  |
| `T.entries.noteLabel` | Your note |  |
| `T.entries.saveNote` | Save the note |  |

## One entry

| Where in the code | On screen | With real values |
|---|---|---|
| `T.entry.back` | My entries |  |
| `T.entry.note` | My note |  |
| `T.entry.delete` | Delete this entry |  |
| `T.entry.deleteAsk` | Delete this entry? You cannot bring it back. |  |
| `T.entry.deleteYes` | Yes, delete it |  |
| `T.entry.cancel` | Cancel |  |
| `T.entry.again` | Do this exercise again |  |
| `T.entry.gone` | This entry does not exist any more. |  |
| `T.entry.memory` | Old memory: |  |
| `T.entry.earlierPart` | Read what you planned |  |

## My changes

| Where in the code | On screen | With real values |
|---|---|---|
| `T.changes.title` | My changes |  |
| `T.changes.signsHeading` | Signs that something is changing |  |
| `T.changes.signsText` | These are the changes that matter most to you. Look back every two weeks or so. |  |
| `T.changes.signsNone` | You have not looked back yet. |  |
| `T.changes.signsGo` | Look back now |  |
| `T.changes.signsEdit` | Write my own signs |  |
| `T.changes.noticed.one` | Noticed once, on {date} | Noticed once, on 8 January |
| `T.changes.noticed.other` | Noticed {n} times, last on {date} | Noticed 5 times, last on 8 January |
| `T.changes.helpsHeading` | Before and after each exercise |  |
| `T.changes.helpsText` | The empty circle is your average before the exercise, the filled circle your average after it. |  |
| `T.changes.helpsNone` | When you have finished an exercise, you see it here. |  |
| `T.changes.helpsAverage` | Average of {n} times: {before} before, {after} after. | Average of 5 times: 7 before, 4 after. |
| `T.changes.helpsLater` | On another day: {n}. | On another day: 5. |
| `T.changes.helpsWhich` | Which question? |  |
| `T.changes.doneTimes.one` | Done once |  |
| `T.changes.doneTimes.other` | Done {n} times | Done 5 times |
| `T.changes.effect` | Afterwards: {list}. | Afterwards: better 4 times, worse once. |
| `T.changes.better.one` | better once |  |
| `T.changes.better.other` | better {n} times | better 5 times |
| `T.changes.same.one` | the same once |  |
| `T.changes.same.other` | the same {n} times | the same 5 times |
| `T.changes.worse.one` | worse once |  |
| `T.changes.worse.other` | worse {n} times | worse 5 times |
| `T.changes.tooMuch.one` | too much once |  |
| `T.changes.tooMuch.other` | too much {n} times | too much 5 times |
| `T.changes.ask` | This exercise leaves you feeling worse too often. Do you want to keep it? |  |
| `T.changes.askDeep` | An exercise that goes deep can leave you feeling worse at first, and still help later. Has this one helped you in the last few weeks? |  |
| `T.changes.keepIt` | Keep it |  |
| `T.changes.takeOut` | Take it out |  |

## My changes: the three experiments

| Where in the code | On screen | With real values |
|---|---|---|
| `T.experiments.heading` | Experiments |  |
| `T.experiments.text` | Three exercises are experiments. After three times you decide whether they stay. |  |
| `T.experiments.tried[0]` | not tried yet |  |
| `T.experiments.tried[1]` | tried once |  |
| `T.experiments.tried[2]` | tried twice |  |
| `T.experiments.ask` | Keep it or take it out? |  |
| `T.experiments.threeTimes` | You have now done this three times. |  |
| `T.experiments.worse[0]` | You never felt worse afterwards. That speaks for keeping it. |  |
| `T.experiments.worse[1]` | Once you felt worse afterwards. You decide. |  |
| `T.experiments.worse[2]` | Twice you felt worse afterwards. That speaks for taking it out. |  |
| `T.experiments.worse[3]` | Each time you felt worse afterwards. That speaks for taking it out. |  |
| `T.experiments.usedThree` | You have now used your short answer three times. |  |
| `T.experiments.carriedOn[0]` | You never carried on afterwards. That speaks for taking it out. |  |
| `T.experiments.carriedOn[1]` | Only once you carried on afterwards. That speaks for taking it out. |  |
| `T.experiments.carriedOn[2]` | Twice you carried on afterwards. That speaks for keeping it. |  |
| `T.experiments.carriedOn[3]` | Each time you carried on afterwards. That speaks for keeping it. |  |
| `T.experiments.keep` | Keep it |  |
| `T.experiments.takeOut` | Take it out |  |
| `T.experiments.out` | It no longer comes up on the paths. You can bring it back at the bottom of the page Exercises. |  |

## Looking back

| Where in the code | On screen | With real values |
|---|---|---|
| `T.lookBack.title` | Looking back |  |
| `T.lookBack.ask` | What have you noticed lately? |  |
| `T.lookBack.below` | Tap what fits. If nothing fits, that is fine, too. Perhaps nothing like that has happened. |  |
| `T.lookBack.small` | Small signs that come earlier |  |
| `T.lookBack.save` | Save |  |
| `T.lookBack.back` | My changes |  |
| `T.lookBack.lessOften` | You opened the app less often. If you needed it less, that is a good sign. |  |
| `T.lookBack.nothing` | You have looked back four times now, and nothing fitted. That says something about the app, not about you. What is missing? |  |
| `T.lookBack.writeNote` | Write a note for the next version |  |
| `T.lookBack.later` | Later |  |

## Write my own signs

| Where in the code | On screen | With real values |
|---|---|---|
| `T.signs.title` | My signs of change |  |
| `T.signs.text` | Write down what would be different in your life. Use things you could notice yourself. |  |
| `T.signs.one` | Sign {n} | Sign 5 |
| `T.signs.add` | Add a sign |  |
| `T.signs.save` | Save |  |
| `T.signs.back` | My changes |  |

## Settings

| Where in the code | On screen | With real values |
|---|---|---|
| `T.settings.title` | Settings |  |
| `T.settings.colours` | Colours |  |
| `T.settings.asDevice` | Same as device |  |
| `T.settings.day` | Day |  |
| `T.settings.night` | Night |  |
| `T.settings.textSize` | Text size |  |
| `T.settings.normal` | Normal |  |
| `T.settings.large` | Large |  |
| `T.settings.larger` | Very large |  |
| `T.settings.sound` | Sound when the time is up |  |
| `T.settings.on` | On |  |
| `T.settings.off` | Off |  |
| `T.settings.voiceHeading` | The voice that reads aloud |  |
| `T.settings.voiceText` | Here you only find voices that work on this device itself. Your words are never sent over the internet. |  |
| `T.settings.noVoice` | No voice, show the words in large letters |  |
| `T.settings.tryVoice` | Try this voice |  |
| `T.settings.trySays` | This is the voice that reads to you. |  |
| `T.settings.voiceNone` | There is no such voice on this device. The app shows the words in large letters. You can add a voice in the settings of your device, under text-to-speech. |  |
| `T.settings.dataHeading` | My data |  |
| `T.settings.dataText` | Everything is saved only in this browser, on this device. A backup is a file you keep yourself. |  |
| `T.settings.backup` | Save a backup |  |
| `T.settings.lastBackup` | Last backup: {date}. | Last backup: Saturday 12 December. |
| `T.settings.noBackup` | No backup yet. |  |
| `T.settings.load` | Load a backup |  |
| `T.settings.tableHeading` | The table that you can save |  |
| `T.settings.table` | Save my entries as a table |  |
| `T.settings.tableHint` | A CSV file for LibreOffice, or for looking at your entries with Claude. |  |
| `T.settings.tableCovered` | Put covered texts into the table, too |  |
| `T.settings.tableBelow` | If this is off, the table only says "covered". |  |
| `T.settings.keep` | Ask the browser to keep my data |  |
| `T.settings.kept` | The browser keeps your data, even when space runs low. |  |
| `T.settings.notKept` | The browser did not agree. Save a backup now and then. |  |
| `T.settings.noteHeading` | Notes for the next version |  |
| `T.settings.noteText` | Is something unclear, wrong or missing? Write it down while you use the app. Later you save the notes as a file and use them to improve the app. |  |
| `T.settings.noteButton` | Show the notes button on every page |  |
| `T.settings.noteList.one` | See my note |  |
| `T.settings.noteList.other` | See my {n} notes | See my 5 notes |
| `T.settings.versionHeading` | Version |  |
| `T.settings.version` | Version {version}, {date} | Version 1.1, Saturday 12 December |
| `T.settings.whatsNew` | What's new |  |
| `T.settings.look` | Look for a new version |  |
| `T.settings.looking` | Looking for a new version. |  |
| `T.settings.newest` | You have the newest version. |  |
| `T.settings.found` | Version {version} is ready. | Version 1.1 is ready. |
| `T.settings.cannotLook` | Could not look right now. Are you online? |  |
| `T.settings.about` | About this app |  |
| `T.settings.deleteHeading` | Delete everything |  |
| `T.settings.delete` | Delete everything on this device |  |
| `T.settings.deleteAsk` | This deletes all entries, answers and notes on this device. Backups you saved stay where they are. |  |
| `T.settings.deleteYes` | Yes, delete everything |  |
| `T.settings.deleted` | Everything was deleted. |  |
| `T.settings.cancel` | Cancel |  |
| `T.settings.back` | Settings |  |

## Settings, after choosing a backup file

| Where in the code | On screen | With real values |
|---|---|---|
| `T.load.ask.one` | This backup has one entry. What should happen? |  |
| `T.load.ask.other` | This backup has {n} entries. What should happen? | This backup has 5 entries. What should happen? |
| `T.load.add` | Add it to what is here |  |
| `T.load.replace` | Replace everything with it |  |
| `T.load.added` | The backup was added. |  |
| `T.load.replaced` | Everything was replaced with the backup. |  |
| `T.load.notBackup` | This file is not a backup from {app}. Nothing was changed. | This file is not a backup from Return to Sender. Nothing was changed. |
| `T.load.newer` | This backup comes from a newer version of the app. Update the app first. Nothing was changed. |  |

## Notes for the next version

| Where in the code | On screen | With real values |
|---|---|---|
| `T.appNotes.title` | Notes for the next version |  |
| `T.appNotes.open` | Write a note for the next version |  |
| `T.appNotes.what` | What is your note about? |  |
| `T.appNotes.aText` | A text on this page |  |
| `T.appNotes.else` | Something else |  |
| `T.appNotes.tapText` | Now tap the text you mean. |  |
| `T.appNotes.stopTap` | Cancel |  |
| `T.appNotes.theText` | The text: |  |
| `T.appNotes.reason` | What is the problem? |  |
| `T.appNotes.r1` | I do not understand it |  |
| `T.appNotes.r2` | Nobody says it like that |  |
| `T.appNotes.r3` | It is wrong |  |
| `T.appNotes.r4` | Something else |  |
| `T.appNotes.comment` | Anything to add? (You can leave this empty.) |  |
| `T.appNotes.better` | What should it say? (You can leave this empty.) |  |
| `T.appNotes.idea` | What did you notice, or what is missing? |  |
| `T.appNotes.save` | Save the note |  |
| `T.appNotes.saved` | Saved. |  |
| `T.appNotes.cancel` | Cancel |  |
| `T.appNotes.none` | No notes yet. |  |
| `T.appNotes.file` | Save the notes as a file |  |
| `T.appNotes.fileHint` | Give this file to the pipeline helper. It belongs to step 07A. |  |
| `T.appNotes.clear` | Delete these notes |  |
| `T.appNotes.clearAsk` | Delete all these notes? Do this after you have saved the file. |  |
| `T.appNotes.clearYes` | Yes, delete them |  |
| `T.appNotes.remove` | Delete |  |

## What's new

| Where in the code | On screen | With real values |
|---|---|---|
| `T.news.title` | What's new |  |
| `T.news.version` | Version {version} | Version 1.1 |
| `T.news.now` | This is the version you have. |  |

## About this app

| Where in the code | On screen | With real values |
|---|---|---|
| `T.about.title` | About this app |  |

## When a page breaks

| Where in the code | On screen | With real values |
|---|---|---|
| `T.broken.title` | This page has a problem |  |
| `T.broken.text` | Your data is safe. Go back to Today, or load the app again. |  |
| `T.broken.today` | Go to Today |  |
| `T.broken.reload` | Load the app again |  |

## When saved data cannot be read

| Where in the code | On screen | With real values |
|---|---|---|
| `T.recover.title` | Your saved data could not be read |  |
| `T.recover.text` | Nothing was changed or deleted. First save a copy, then start again. You can give the copy to Claude and ask to repair it. |  |
| `T.recover.copy` | Save a copy |  |
| `T.recover.fresh` | Start again with no data |  |

## When an address does not exist

| Where in the code | On screen | With real values |
|---|---|---|
| `T.notFound.title` | This page does not exist |  |
| `T.notFound.go` | Go to Today |  |

## Questions with numbers

| Where in the code | On screen | With real values |
|---|---|---|
| `measures.how-much-worse.ask` | How much worse do you feel right now because of what was said? |  |
| `measures.how-much-worse.low` | 0 = Not worse at all |  |
| `measures.how-much-worse.high` | 10 = As bad as it can get |  |
| `measures.how-much-worse.name` | How much worse you felt | How much worse you felt: 7 out of 10 before, 4 after. |
| `measures.how-true.ask` | How true does this sentence about you feel right now? |  |
| `measures.how-true.low` | 0 = Not true at all |  |
| `measures.how-true.high` | 10 = Completely true |  |
| `measures.how-true.name` | How true it felt | How true it felt: 6 out of 10 |

## Signs of change

| Where in the code | On screen | With real values |
|---|---|---|
| `signs.not-worse` | I did not feel worse because of what was said. |  |
| `signs.not-worse.below` | A short sting is allowed. |  |
| `signs.carry-on` | I met someone or passed a place from back then, and carried on with what I was doing. |  |
| `signs.tell-it-short` | I told an old memory in two or three sentences, and then talked about something else. |  |
| `signs.sleep-as-usual` | I heard something new about me, and slept as usual that night. |  |
| `signs.calm-answer` | I answered a harsh remark with one calm sentence, or with none, and carried on. |  |
| `signs.over-sooner` | The sting was over sooner. |  |
| `signs.annoyed` | I was annoyed instead of ashamed. |  |
| `signs.what-before-why` | I asked "What exactly happened?" before I asked "Why me?" |  |

## For bad days: the eight quiet exercises

| Where in the code | On screen | With real values |
|---|---|---|
| `BAD_DAY.always[0].when` | If you can go out | If you can go out: An easy walk or bike ride |
| `BAD_DAY.always[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `BAD_DAY.always[2].when` | If your heart is beating fast | If your heart is beating fast: Slow breathing |
| `BAD_DAY.always[3].when` | If you are lying down | If you are lying down: Relax my muscles, one by one |
| `BAD_DAY.always[4].when` | If an old memory comes up | If an old memory comes up: Put it aside for today |
| `BAD_DAY.always[5].when` | If you want something good, however small | If you want something good, however small: Go back to a good moment |
| `BAD_DAY.moments[0].when` | If you have just heard something | If you have just heard something: Wait an hour first |
| `BAD_DAY.moments[1].when` | If you are lying awake | If you are lying awake: A walk in my mind |
| `QUIET[0].when` | If you can go out | If you can go out: An easy walk or bike ride |
| `QUIET[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `QUIET[2].when` | If your heart is beating fast | If your heart is beating fast: Slow breathing |

## Path: I want to work on an old memory

| Where in the code | On screen | With real values |
|---|---|---|
| `paths.old-memory.title` | I want to work on an old memory |  |
| `paths.old-memory.line` | For something from back then that still hurts. One memory, and a mild one first. |  |
| `paths.old-memory.top` | Two evenings are better than one. After part 2 is a good place to stop. |  |
| `paths.old-memory.parts[0].title` | Start gently |  |
| `paths.old-memory.parts[0].why` | You see more when you are calm and a little kind to yourself. |  |
| `paths.old-memory.parts[0].choose[0].when` | If your body is tense | If your body is tense: Slow breathing |
| `paths.old-memory.parts[0].choose[1].when` | If you feel small or ashamed | If you feel small or ashamed: What a kind person would say |
| `paths.old-memory.parts[0].choose[2].when` | If it already hurts a lot today | If it already hurts a lot today: Put it aside for today |
| `paths.old-memory.parts[1].title` | Sort what was said |  |
| `paths.old-memory.parts[1].why` | First you look at the words. When you go into the memory later, you will know what to say there. |  |
| `paths.old-memory.parts[1].choose[0].when` | If you are not sure how much of it is true | If you are not sure how much of it is true: What is my part, what is theirs? |
| `paths.old-memory.parts[1].choose[1].when` | If you blame yourself | If you blame yourself: Is the harsh voice in me fair? |
| `paths.old-memory.parts[1].choose[2].when` | If you keep asking yourself why they said it | If you keep asking yourself why they said it: Why they may have said it |
| `paths.old-memory.parts[1].after` | This is a good place to stop. A short walk would be good now. |  |
| `paths.old-memory.parts[2].title` | Change how it feels |  |
| `paths.old-memory.parts[2].why` | Knowing better is not enough. The feeling has to change, too. |  |
| `paths.old-memory.parts[2].choose[0].when` | If your head knows better, but it still hurts | If your head knows better, but it still hurts: Give the memory another ending |
| `paths.old-memory.parts[2].choose[1].when` | If the memory feels too close today | If the memory feels too close today: Watch the memory from across the street |
| `paths.old-memory.parts[2].choose[2].when` | If a voice in you still says that they were right | If a voice in you still says that they were right: Answer the harsh voice in me |
| `paths.old-memory.parts[3].title` | Go out, or use your hands |  |
| `paths.old-memory.parts[3].why` | Moving brings you back to today. |  |
| `paths.old-memory.parts[3].choose[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `paths.old-memory.parts[3].choose[1].when` | If it is late, or you have to stay in | If it is late, or you have to stay in: Work with my hands |
| `paths.old-memory.parts[4].title` | Keep one thing from today |  |
| `paths.old-memory.parts[4].why` | Put it into a few words, and then leave it alone. |  |
| `paths.old-memory.parts[4].choose[0].when` | If it hurts less now | If it hurts less now: Tell it in three sentences |
| `paths.old-memory.parts[4].choose[1].when` | If you are angry with yourself because it still hurts | If you are angry with yourself because it still hurts: What I managed in spite of it |
| `paths.old-memory.parts[4].choose[2].when` | If it hurts as much as before | If it hurts as much as before: Go back to a good moment |

## Path: An old memory came back

| Where in the code | On screen | With real values |
|---|---|---|
| `paths.memory-came-back.title` | An old memory came back |  |
| `paths.memory-came-back.line` | For a memory that came by itself and feels as it did then. |  |
| `paths.memory-came-back.top` | You do not go through the memory again here. You look at what brought it back. |  |
| `paths.memory-came-back.parts[0].title` | Start with what came just before |  |
| `paths.memory-came-back.parts[0].why` | What happened then was real. But often something from now has brought it back. |  |
| `paths.memory-came-back.parts[0].choose[0].when` | If you do not know why it came | If you do not know why it came: What brought the memory back? |
| `paths.memory-came-back.parts[0].choose[1].when` | If it feels as if it were happening right now | If it feels as if it were happening right now: Slow breathing |
| `paths.memory-came-back.parts[0].after` | Then this path can wait. "I keep thinking about what was said" fits better now. |  |
| `paths.memory-came-back.parts[1].title` | Look at what it does to you |  |
| `paths.memory-came-back.parts[1].why` | The feeling shows you where to look next. |  |
| `paths.memory-came-back.parts[1].choose[0].when` | If you feel ashamed | If you feel ashamed: Through whose eyes do I see myself? |
| `paths.memory-came-back.parts[1].choose[1].when` | If you blame yourself | If you blame yourself: Is the harsh voice in me fair? |
| `paths.memory-came-back.parts[1].choose[2].when` | If you are angry | If you are angry: What do they still owe me? |
| `paths.memory-came-back.parts[2].title` | Come back to today |  |
| `paths.memory-came-back.parts[2].why` | You have looked inside. Now you need something from here and now. |  |
| `paths.memory-came-back.parts[2].choose[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `paths.memory-came-back.parts[2].choose[1].when` | If you are tired | If you are tired: Go back to a good moment |
| `paths.memory-came-back.parts[2].after` | That is enough for now. Part 4 comes in about three weeks, if you want it. |  |
| `paths.memory-came-back.parts[3].title` | Look again, weeks later |  |
| `paths.memory-came-back.parts[3].why` | Some things you only see when you come back to them. |  |
| `paths.memory-came-back.parts[3].choose[0].when` | If it still bothers you | If it still bothers you: The same memory, weeks later |
| `paths.memory-came-back.parts[3].choose[1].when` | If it has become a little boring | If it has become a little boring: Tell it in three sentences |
| `paths.memory-came-back.parts[4].title` | Do one small thing |  |
| `paths.memory-came-back.parts[4].why` | What you have understood lasts longer when you do something real afterwards. |  |
| `paths.memory-came-back.parts[4].choose[0].when` | If it was hard to look at it again | If it was hard to look at it again: Work with my hands |
| `paths.memory-came-back.parts[4].choose[1].when` | If you have been alone with it | If you have been alone with it: Meet someone, talk about other things |
| `paths.memory-came-back.parts[4].choose[2].when` | If something has changed for the better | If something has changed for the better: A note for the next bad day |

## Path: I just heard something about me

| Where in the code | On screen | With real values |
|---|---|---|
| `paths.just-heard.title` | I just heard something about me |  |
| `paths.just-heard.line` | For the first hours and days, whether you heard it yourself or someone told you. |  |
| `paths.just-heard.top` | You can go to part 4 at any time. |  |
| `paths.just-heard.parts[0].title` | Do nothing yet |  |
| `paths.just-heard.parts[0].why` | In the first hour you want to ask, explain or hit back. All of that can wait. |  |
| `paths.just-heard.parts[0].choose[0].when` | If you want to call or ask someone at once | If you want to call or ask someone at once: Wait an hour first |
| `paths.just-heard.parts[0].choose[1].when` | If your heart is beating fast | If your heart is beating fast: Slow breathing |
| `paths.just-heard.parts[0].choose[2].when` | If you cannot sit still | If you cannot sit still: An easy walk or bike ride |
| `paths.just-heard.parts[1].title` | See what you really know |  |
| `paths.just-heard.parts[1].why` | After the first hour you see more clearly what was said, and what you added yourself. |  |
| `paths.just-heard.parts[1].choose[0].when` | If someone else told you | If someone else told you: Who says it, and who really knows? |
| `paths.just-heard.parts[1].choose[1].when` | If you heard it yourself | If you heard it yourself: What exactly happened, and what now? |
| `paths.just-heard.parts[2].title` | Answer it, only for yourself |  |
| `paths.just-heard.parts[2].why` | Now you know which sentence it is about. You can answer it without sending anything. |  |
| `paths.just-heard.parts[2].choose[0].when` | If the sentence hurts | If the sentence hurts: What is my part, what is theirs? |
| `paths.just-heard.parts[2].choose[1].when` | If it is so silly that it is almost funny | If it is so silly that it is almost funny: Make a joke about it |
| `paths.just-heard.parts[2].after` | Does this remind you of something from long ago? |  |
| `paths.just-heard.parts[3].title` | Go back to your own day |  |
| `paths.just-heard.parts[3].why` | What they say belongs to them. The rest of the day belongs to you. |  |
| `paths.just-heard.parts[3].choose[0].when` | If you have been alone with it | If you have been alone with it: Meet someone, talk about other things |
| `paths.just-heard.parts[3].choose[1].when` | If your head is still full | If your head is still full: Work with my hands |
| `paths.just-heard.parts[3].choose[2].when` | If it is late | If it is late: Write a list for tomorrow |

## Path: I want to be ready for next time

| Where in the code | On screen | With real values |
|---|---|---|
| `paths.ready-next-time.title` | I want to be ready for next time |  |
| `paths.ready-next-time.line` | For a harsh remark to your face, a room that goes quiet, or the question "Is it true that ...?" |  |
| `paths.ready-next-time.top` | Leaving soon? Take only parts 1 and 3. That is about ten minutes. |  |
| `paths.ready-next-time.parts[0].title` | Prepare your words |  |
| `paths.ready-next-time.parts[0].why` | With a sentence ready, you do not have to look for one. |  |
| `paths.ready-next-time.parts[0].choose[0].when` | If you never know what to say | If you never know what to say: Prepare one short answer |
| `paths.ready-next-time.parts[0].choose[1].when` | If you can laugh about it a little | If you can laugh about it a little: Make a joke about it |
| `paths.ready-next-time.parts[1].title` | Practise at home |  |
| `paths.ready-next-time.parts[1].why` | What you have said aloud before comes more easily when you need it. |  |
| `paths.ready-next-time.parts[1].choose[0].when` | If harsh words worry you most | If harsh words worry you most: Harsh words in small doses |
| `paths.ready-next-time.parts[1].choose[1].when` | If silence is worse for you than words | If silence is worse for you than words: When everyone goes quiet |
| `paths.ready-next-time.parts[1].after` | Does this remind you of something from long ago? |  |
| `paths.ready-next-time.parts[2].title` | Plan one real moment |  |
| `paths.ready-next-time.parts[2].why` | Now take it outside: one place, one moment. |  |
| `paths.ready-next-time.parts[2].choose[0].when` | If you know when you will see them | If you know when you will see them: What I will do when I see them |
| `paths.ready-next-time.parts[2].choose[1].when` | If there is a place you stay away from | If there is a place you stay away from: Go back to a place I avoid |
| `paths.ready-next-time.parts[2].after` | Part 4 waits until you have been there. |  |
| `paths.ready-next-time.parts[3].title` | When you are back |  |
| `paths.ready-next-time.parts[3].why` | After a good step, a bad day may follow. It helps to know that. |  |
| `paths.ready-next-time.parts[3].choose[0].when` | If it went well | If it went well: A note for the next bad day |
| `paths.ready-next-time.parts[3].choose[1].when` | If you are still tense | If you are still tense: An easy walk or bike ride |
| `paths.ready-next-time.parts[3].choose[2].when` | If something was said | If something was said: What exactly happened, and what now? |

## Path: I keep thinking about what was said

| Where in the code | On screen | With real values |
|---|---|---|
| `paths.keep-thinking.title` | I keep thinking about what was said |  |
| `paths.keep-thinking.line` | For the days after, when it goes round and round in your head, and for the nights. |  |
| `paths.keep-thinking.top` | Already in bed? Go straight to part 5. |  |
| `paths.keep-thinking.parts[0].title` | Give your head a rest |  |
| `paths.keep-thinking.parts[0].why` | As long as your body is tense, the thoughts go round in circles. |  |
| `paths.keep-thinking.parts[0].choose[0].when` | If your body is tense | If your body is tense: Relax my muscles, one by one |
| `paths.keep-thinking.parts[0].choose[1].when` | If you are restless | If you are restless: An easy walk or bike ride |
| `paths.keep-thinking.parts[1].title` | Look at one moment |  |
| `paths.keep-thinking.parts[1].why` | You can look at one moment. You cannot look at everything. |  |
| `paths.keep-thinking.parts[1].choose[0].when` | If the same moment comes back again and again | If the same moment comes back again and again: What exactly happened, and what now? |
| `paths.keep-thinking.parts[1].choose[1].when` | If you blame yourself | If you blame yourself: Is the harsh voice in me fair? |
| `paths.keep-thinking.parts[2].title` | Say what you could not say |  |
| `paths.keep-thinking.parts[2].why` | Something is not finished, with them or with yourself. |  |
| `paths.keep-thinking.parts[2].choose[0].when` | If you think of what you should have said | If you think of what you should have said: The answer I thought of too late |
| `paths.keep-thinking.parts[2].choose[1].when` | If the harshest voice is your own | If the harshest voice is your own: Answer the harsh voice in me |
| `paths.keep-thinking.parts[2].after` | Does this remind you of something from long ago? |  |
| `paths.keep-thinking.parts[3].title` | Do one small thing |  |
| `paths.keep-thinking.parts[3].why` | Now you have a sentence. Take it with you into the next days. |  |
| `paths.keep-thinking.parts[3].choose[0].when` | If you will see them again soon | If you will see them again soon: What I will do when I see them |
| `paths.keep-thinking.parts[3].choose[1].when` | If you have hardly talked to anyone this week | If you have hardly talked to anyone this week: Meet someone, talk about other things |
| `paths.keep-thinking.parts[3].after` | Part 5 is for the night. It waits for you. |  |
| `paths.keep-thinking.parts[4].title` | Get ready for the night |  |
| `paths.keep-thinking.parts[4].why` | At night, unfinished things get loud. |  |
| `paths.keep-thinking.parts[4].choose[0].when` | If you are not in bed yet | If you are not in bed yet: Write a list for tomorrow |
| `paths.keep-thinking.parts[4].choose[1].when` | If you are lying awake | If you are lying awake: A walk in my mind |

## Exercise: What a kind person would say (about 4 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.kind-person.title` | What a kind person would say |  |
| `exercises.kind-person.line` | One sentence from someone warm and wise, about how it was for you. |  |
| `exercises.kind-person.aim` | To be a little kinder to yourself before you look closer. |  |
| `exercises.kind-person.before` | It may feel strange, or make you a little sad. Both are normal. |  |
| `exercises.kind-person.why[0]` | When you are hard on yourself, looking closer only hurts more. Karen Horney, a psychoanalyst, wrote that nothing moves until you feel a little sympathy for yourself. In one study, people felt less ashamed after two weeks with a warm inner voice. |  |
| `exercises.kind-person.picture.say[0]` | Think of someone who is warm and wise, and who does not judge you. A real person, or one you make up. | after 0 seconds, for 20 |
| `exercises.kind-person.picture.say[1]` | What does the face look like? | after 20 seconds, for 10 |
| `exercises.kind-person.picture.say[2]` | How does the voice sound? | after 30 seconds, for 15 |
| `exercises.kind-person.sentence.ask[0]` | This person knows what happened. What do they say about how it was for you? | (the app shows a different one each time) |
| `exercises.kind-person.sentence.ask[1]` | What does this person see that nobody saw at the time? |  |
| `exercises.kind-person.sentence.ask[2]` | What would this person say to someone else who had gone through the same? |  |
| `exercises.kind-person.sentence.ask[3]` | What did you need to hear at that moment, before anything else? |  |
| `exercises.kind-person.sentence.hint` | One sentence, no praise. For example: That was hard, and no wonder it hurt. |  |
| `exercises.kind-person.sentence.below` | If it sounds false, make it smaller: That was a hard day. |  |
| `exercises.kind-person.aloud.ask` | Read it twice, half aloud. |  |
| `exercises.kind-person.next[0].when` | If one sentence still hurts | If one sentence still hurts: What is my part, what is theirs? |
| `exercises.kind-person.next[1].when` | If a voice in you says the opposite | If a voice in you says the opposite: Answer the harsh voice in me |
| `exercises.kind-person.next[2].when` | If you are tired of the subject | If you are tired of the subject: An easy walk or bike ride |

## Exercise: Put it aside for today (about 2 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.put-aside.title` | Put it aside for today |  |
| `exercises.put-aside.line` | The memory goes into a drawer, unopened, and you do something else. |  |
| `exercises.put-aside.aim` | To keep a bad day small. |  |
| `exercises.put-aside.why[0]` | You are not pushing the memory away. It is still there, for a better day. Seneca tells of Caesar, who burned a packet of letters, because he did not want to know who had been against him. |  |
| `exercises.put-aside.drawer.ask` | You do not have to open this memory today. It goes into a drawer, and it will still be there on a better day. |  |
| `exercises.put-aside.drawer.button` | Put it in the drawer |  |
| `exercises.put-aside.title.ask` | If you want to find it again later: two or three words, no details. |  |
| `exercises.put-aside.instead.ask` | What are you going to do instead? |  |
| `exercises.put-aside.instead.options[0]` | Go out |  |
| `exercises.put-aside.instead.options[1]` | Use my hands |  |
| `exercises.put-aside.instead.options[2]` | Breathe slowly |  |
| `exercises.put-aside.instead.options[3]` | Something else |  |
| `exercises.put-aside.next[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `exercises.put-aside.next[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `exercises.put-aside.next[2].when` | If your heart is beating fast | If your heart is beating fast: Slow breathing |

## Exercise: An easy walk or bike ride (about 20 to 50 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.easy-walk.title` | An easy walk or bike ride |  |
| `exercises.easy-walk.line` | Go out at an easy pace. The thoughts may come along, but you do not argue with them. |  |
| `exercises.easy-walk.time` | about 20 to 50 minutes |  |
| `exercises.easy-walk.aim` | To calm down, and to come back to today. |  |
| `exercises.easy-walk.why[0]` | In one study, people with depression thought about something painful, and then walked for about 50 minutes. Their mood got better, although most of them still thought about it on the way. It has to be easy: running can even keep anger going. |  |
| `exercises.easy-walk.pace.above` | Go slowly enough that you could still talk in whole sentences. If you can, take the path with trees. |  |
| `exercises.easy-walk.pace.ask[0]` | Look for something on the way that is older than all this talk. | (the app shows a different one each time) |
| `exercises.easy-walk.pace.ask[1]` | Look for three different kinds of green on the way. |  |
| `exercises.easy-walk.pace.ask[2]` | Listen for the sound that comes from furthest away. |  |
| `exercises.easy-walk.pace.ask[3]` | Look for something on the way that someone has repaired. |  |
| `exercises.easy-walk.pace.below` | If you are angry, breathe slowly for a minute first. And no racing. |  |
| `exercises.easy-walk.walk.ask` | Now go out. Twenty minutes are enough, fifty are better. Come back here when you are home. |  |
| `exercises.easy-walk.on-the-way.ask` | While you were out, did you think about what was said? |  |
| `exercises.easy-walk.on-the-way.options[0]` | No |  |
| `exercises.easy-walk.on-the-way.options[1]` | A little |  |
| `exercises.easy-walk.on-the-way.options[1].reply` | That is fine. A walk can still help. |  |
| `exercises.easy-walk.on-the-way.options[2]` | Yes |  |
| `exercises.easy-walk.on-the-way.options[2].reply` | That is fine. A walk can still help. |  |
| `exercises.easy-walk.nextMemory[0].when` | If the memory hurts less now | If the memory hurts less now: Tell it in three sentences |
| `exercises.easy-walk.nextMemory[1].when` | If it is evening | If it is evening: Write a list for tomorrow |
| `exercises.easy-walk.nextMemory[2].when` | If it felt good | If it felt good: Go back to a good moment |
| `exercises.easy-walk.next[0].when` | If something from today is still going round | If something from today is still going round: What exactly happened, and what now? |
| `exercises.easy-walk.next[1].when` | If it is evening | If it is evening: Write a list for tomorrow |
| `exercises.easy-walk.next[2].when` | If it felt good | If it felt good: Go back to a good moment |

## Exercise: Work with my hands (about 20 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.work-with-hands.title` | Work with my hands |  |
| `exercises.work-with-hands.line` | One job that has a beginning and an end. |  |
| `exercises.work-with-hands.aim` | To be busy with something real. |  |
| `exercises.work-with-hands.why[0]` | Your hands are busy, and at the end there is something you can look at. The studies on this are weak. But it costs nothing, and the job is done. |  |
| `exercises.work-with-hands.job.ask` | Which job do you want to do? |  |
| `exercises.work-with-hands.job.options[0]` | Wash the dishes |  |
| `exercises.work-with-hands.job.options[1]` | Tidy one drawer |  |
| `exercises.work-with-hands.job.options[2]` | Bake or cook something |  |
| `exercises.work-with-hands.job.options[3]` | Water the plants |  |
| `exercises.work-with-hands.job.options[4]` | Repair something small |  |
| `exercises.work-with-hands.job.options[5]` | Do something in the garden |  |
| `exercises.work-with-hands.job.options[6]` | Stack or chop wood |  |
| `exercises.work-with-hands.job.options[7]` | Something else |  |
| `exercises.work-with-hands.do-it.ask` | Put the phone away. Twenty minutes, or until the job is done. |  |
| `exercises.work-with-hands.look.ask` | Look at what you have done. |  |
| `exercises.work-with-hands.jobs.ask` | Which jobs would be good for a bad day? Write them down now, so that you do not have to think then. |  |
| `exercises.work-with-hands.jobs.hint` | Small jobs with a beginning and an end. |  |
| `exercises.work-with-hands.next[0].when` | If you are still restless | If you are still restless: An easy walk or bike ride |
| `exercises.work-with-hands.next[1].when` | If it felt good | If it felt good: Go back to a good moment |

## Exercise: Slow breathing (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.slow-breathing.title` | Slow breathing |  |
| `exercises.slow-breathing.line` | Breathe with the circle, out longer than in. |  |
| `exercises.slow-breathing.aim` | To calm your body down. |  |
| `exercises.slow-breathing.why[0]` | What calms the body makes anger smaller. 154 studies with more than 10,000 people show this when you take them together. Slow breathing is one way to do it. |  |
| `exercises.slow-breathing.breathe.ask` | Sit or stand. Your eyes can stay open. With every breath out, think: {words} |  |
| `exercises.slow-breathing.breathe.words[0]` | Not mine. | (the app shows a different one each time) |
| `exercises.slow-breathing.breathe.words[1]` | Back to sender. |  |
| `exercises.slow-breathing.breathe.words[2]` | Later. |  |
| `exercises.slow-breathing.breathe.words[3]` | I am here. |  |
| `exercises.slow-breathing.breathe.below` | No time? Ten breaths are enough. If it makes you nervous, stop counting, look around, and do something with your hands instead. |  |
| `exercises.slow-breathing.next[0].when` | If you have just heard something | If you have just heard something: Wait an hour first |
| `exercises.slow-breathing.next[1].when` | If you are angry | If you are angry: An easy walk or bike ride |
| `exercises.slow-breathing.next[2].when` | If you are lying awake | If you are lying awake: A walk in my mind |

## Exercise: Relax my muscles, one by one (about 10 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.relax-muscles.title` | Relax my muscles, one by one |  |
| `exercises.relax-muscles.line` | A voice leads you: make one part of your body tight, let go, then the next. |  |
| `exercises.relax-muscles.aim` | To get the tension out of your body, sitting or lying down. |  |
| `exercises.relax-muscles.before` | If letting go makes you nervous, stop, open your eyes, and do something with your hands instead. |  |
| `exercises.relax-muscles.why[0]` | In a study with 121 people who were depressed, some learned to relax like this. It helped their mood about as much as the main exercise of the study did. Against going round in circles it helped less. |  |
| `exercises.relax-muscles.muscles.say[0]` | Sit or lie down. You can close your eyes. | after 0 seconds, for 15 |
| `exercises.relax-muscles.muscles.say[1]` | Press or pull only a little. It must not hurt. | after 15 seconds, for 15 |
| `exercises.relax-muscles.muscles.say[2]` | Make a fist with your right hand. Hold it. | after 30 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[3]` | Let go. Feel the difference. | after 38 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[4]` | Make a fist with your left hand. Hold it. | after 58 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[5]` | Let go. | after 66 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[6]` | Bend both arms and make them hard. | after 86 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[7]` | Let go. Your arms are heavy now. | after 94 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[8]` | Pull your eyebrows up as high as you can. | after 114 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[9]` | Let go. Your forehead becomes smooth. | after 122 seconds, for 18 |
| `exercises.relax-muscles.muscles.say[10]` | Close your eyes tightly. | after 140 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[11]` | Let go. Leave them closed if you like. | after 148 seconds, for 18 |
| `exercises.relax-muscles.muscles.say[12]` | Press your teeth together, but not too hard. | after 166 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[13]` | Let go. Your mouth may open a little. | after 174 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[14]` | Pull your shoulders up to your ears. | after 194 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[15]` | Let them fall. | after 202 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[16]` | Pull your shoulders back. | after 227 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[17]` | Let go. | after 235 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[18]` | Make your belly hard. | after 255 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[19]` | Let go. Breathe into your belly. | after 263 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[20]` | Press your knees together. | after 288 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[21]` | Let go. Your legs are heavy now. | after 296 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[22]` | Pull your toes up, towards your knees. | after 316 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[23]` | Let go. | after 324 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[24]` | Bend your toes down a little. | after 344 seconds, for 8 |
| `exercises.relax-muscles.muscles.say[25]` | Let go. | after 352 seconds, for 20 |
| `exercises.relax-muscles.muscles.say[26]` | Now go through your body once more, without pressing or pulling anything. Your hands and your arms. | after 372 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[27]` | Your forehead, your eyes, your mouth. | after 397 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[28]` | Your shoulders and your back. | after 422 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[29]` | Your belly. It moves when you breathe. | after 447 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[30]` | Your legs and your feet. | after 472 seconds, for 25 |
| `exercises.relax-muscles.muscles.say[31]` | If you find a place that is still tight, breathe out, and let it get softer. | after 497 seconds, for 30 |
| `exercises.relax-muscles.muscles.say[32]` | Stay like this for a while. There is nothing to do. | after 527 seconds, for 30 |
| `exercises.relax-muscles.muscles.say[33]` | If you are in bed, just stay there. If not, stretch, and get up slowly. | after 557 seconds, for 20 |
| `exercises.relax-muscles.next[0].when` | If you are lying in bed | If you are lying in bed: A walk in my mind |
| `exercises.relax-muscles.next[1].when` | If something from today is still going round | If something from today is still going round: What exactly happened, and what now? |
| `exercises.relax-muscles.next[2].when` | If you feel better | If you feel better: Go back to a good moment |

## Exercise: Wait an hour first (about 2 minutes, then an hour)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.wait-an-hour.title` | Wait an hour first |  |
| `exercises.wait-an-hour.line` | You have just heard something. For one hour you do nothing about it. |  |
| `exercises.wait-an-hour.time` | about 2 minutes, then an hour |  |
| `exercises.wait-an-hour.aim` | To keep you from doing something now that makes it worse. |  |
| `exercises.wait-an-hour.why[0]` | In the first hour most people want to ask, explain or hit back. Seneca already said that the best remedy for anger is to wait. After an hour you can still do it, if you still want to. |  |
| `exercises.wait-an-hour.want.ask[0]` | What would you most like to do right now? | (the app shows a different one each time) |
| `exercises.wait-an-hour.want.ask[1]` | Whom would you most like to tell? |  |
| `exercises.wait-an-hour.want.ask[2]` | What would you most like to ask, and whom? |  |
| `exercises.wait-an-hour.want.ask[3]` | What would you like to say to them right now? |  |
| `exercises.wait-an-hour.want.hint` | One line. It stays here. |  |
| `exercises.wait-an-hour.hour.above` | For one hour: no message, no call, no question to anyone. If something really cannot wait, do only that one thing. |  |
| `exercises.wait-an-hour.hour.ask` | What are you going to do in this hour? |  |
| `exercises.wait-an-hour.hour.options[0]` | Go out |  |
| `exercises.wait-an-hour.hour.options[1]` | Use my hands |  |
| `exercises.wait-an-hour.hour.options[2]` | Something that I have to do anyway |  |
| `exercises.wait-an-hour.one-hour.ask` | The hour ends at {time}. The app does not ring. Come back when you like. |  |
| `exercises.wait-an-hour.still.ask` | Do you still want to do it? |  |
| `exercises.wait-an-hour.still.options[0]` | Yes, just like that |  |
| `exercises.wait-an-hour.still.options[1]` | Yes, but differently |  |
| `exercises.wait-an-hour.still.options[2]` | No, not any more |  |
| `exercises.wait-an-hour.next[0].when` | If it is still going round | If it is still going round: What exactly happened, and what now? |
| `exercises.wait-an-hour.next[1].when` | If you do not know whether they really said it | If you do not know whether they really said it: Who says it, and who really knows? |
| `exercises.wait-an-hour.next[2].when` | If you have been sitting all this time | If you have been sitting all this time: An easy walk or bike ride |

## Exercise: A walk in my mind (about 10 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.walk-in-my-mind.title` | A walk in my mind |  |
| `exercises.walk-in-my-mind.line` | You are lying awake. Walk or ride a route that you know well, corner by corner. |  |
| `exercises.walk-in-my-mind.aim` | To give your head something else to do, until you fall asleep. |  |
| `exercises.walk-in-my-mind.why[0]` | In a study with 41 people who slept badly, those who imagined something interesting in detail fell asleep sooner, and had fewer unwanted thoughts. |  |
| `exercises.walk-in-my-mind.which-route.ask[0]` | Choose a route that you know well, on foot or by bike, without houses from back then. Start at your front door. At every corner: what is on the left, what is on the right? How does the ground feel? | (the app shows a different one each time) |
| `exercises.walk-in-my-mind.which-route.ask[1]` | Choose something that you know how to repair. Do it in your mind, one step after the other. Where are the tools? What do your hands do first? |  |
| `exercises.walk-in-my-mind.which-route.ask[2]` | Choose a dish that you know by heart. Cook it in your mind, with every movement. What do you take out first? How does it smell? |  |
| `exercises.walk-in-my-mind.which-route.ask[3]` | Choose a house that you liked. Go through it, room by room. What stands next to the door? Where does the light come from? |  |
| `exercises.walk-in-my-mind.which-route.below` | If the harsh words come along, go back a little, and start again from there. You do not have to arrive anywhere. |  |
| `exercises.walk-in-my-mind.which-route.button` | Put the phone away now |  |
| `exercises.walk-in-my-mind.next[0].when` | If you are still awake | If you are still awake: Relax my muscles, one by one |
| `exercises.walk-in-my-mind.next[1].when` | If something for tomorrow keeps coming up | If something for tomorrow keeps coming up: Write a list for tomorrow |

## Exercise: Who says it, and who really knows? (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.who-really-knows.title` | Who says it, and who really knows? |  |
| `exercises.who-really-knows.line` | Sort what you already know: who was there, who only passes it on, and what stays open. |  |
| `exercises.who-really-knows.aim` | To see how little of it is certain. |  |
| `exercises.who-really-knows.before` | Only what you already know. No asking around: every answer would be a new letter. |  |
| `exercises.who-really-knows.why[0]` | Ten people can have it from one and the same person. In experiments, people believed a story much more when several others knew it on their own, and hardly more when they only had it from each other. So count the ones who were there, and not the ones who talk. |  |
| `exercises.who-really-knows.what.ask` | What exactly is being said? One sentence. |  |
| `exercises.who-really-knows.who-told.ask` | Who told you? |  |
| `exercises.who-really-knows.who-told.hint` | One letter is enough. |  |
| `exercises.who-really-knows.how-they-know.ask` | How does this person know it? |  |
| `exercises.who-really-knows.how-they-know.options[0]` | They were there |  |
| `exercises.who-really-knows.how-they-know.options[1]` | They heard it from someone |  |
| `exercises.who-really-knows.how-they-know.options[2]` | They did not say |  |
| `exercises.who-really-knows.were-there.ask` | How many people were there themselves, as far as you know? |  |
| `exercises.who-really-knows.were-there.options[0]` | Nobody |  |
| `exercises.who-really-knows.were-there.options[1]` | One |  |
| `exercises.who-really-knows.were-there.options[2]` | Two or three |  |
| `exercises.who-really-knows.were-there.options[3]` | More |  |
| `exercises.who-really-knows.were-there.options[4]` | I do not know |  |
| `exercises.who-really-knows.pass-it-on.ask` | How many only pass it on? |  |
| `exercises.who-really-knows.pass-it-on.options[0]` | Nobody |  |
| `exercises.who-really-knows.pass-it-on.options[1]` | One |  |
| `exercises.who-really-knows.pass-it-on.options[2]` | Two or three |  |
| `exercises.who-really-knows.pass-it-on.options[3]` | More |  |
| `exercises.who-really-knows.pass-it-on.options[4]` | I do not know |  |
| `exercises.who-really-knows.certain.ask[0]` | What do you know for certain now? | (the app shows a different one each time) |
| `exercises.who-really-knows.certain.ask[1]` | What would a stranger say is certain? |  |
| `exercises.who-really-knows.certain.ask[2]` | What is left when you take away what you added yourself? |  |
| `exercises.who-really-knows.stays-open.ask` | What stays open? |  |
| `exercises.who-really-knows.stays-open.below` | It can stay open. You do not have to find out. |  |
| `exercises.who-really-knows.next[0].when` | If the sentence itself hurts | If the sentence itself hurts: What is my part, what is theirs? |
| `exercises.who-really-knows.next[1].when` | If people will ask you about it | If people will ask you about it: Prepare one short answer |
| `exercises.who-really-knows.next[2].when` | If you have been alone with it for days | If you have been alone with it for days: Meet someone, talk about other things |

## Exercise: What exactly happened, and what now? (about 7 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.what-exactly.title` | What exactly happened, and what now? |  |
| `exercises.what-exactly.line` | One moment from the last few days: what happened, how it came about, and what you do next. |  |
| `exercises.what-exactly.aim` | To get from "Why me?" to one moment and one next step. |  |
| `exercises.what-exactly.before` | If your head asks "Why me?", go back to: "What came first?" |  |
| `exercises.what-exactly.why[0]` | "Why me?" turns one event into a rule about you. "What exactly happened?" keeps it one event. In a study with 121 people who were depressed, practising this helped more than the usual care. And their thoughts went round in circles less than in people who only learned to relax. It works best when it becomes a habit. |  |
| `exercises.what-exactly.moment.ask` | Which moment is it? Take one from the last few days, not one from long ago. |  |
| `exercises.what-exactly.moment.hint` | A few words are enough. |  |
| `exercises.what-exactly.exactly.ask[0]` | What exactly happened? Where were you, what did you see and hear? | (the app shows a different one each time) |
| `exercises.what-exactly.exactly.ask[1]` | If a camera had been running, what would be on the film? |  |
| `exercises.what-exactly.exactly.ask[2]` | What was the first thing you saw or heard? And then? |  |
| `exercises.what-exactly.exactly.ask[3]` | What was different this time from other times? |  |
| `exercises.what-exactly.said.ask` | What was said, word for word? |  |
| `exercises.what-exactly.steps.ask` | How did it come about? One step after the other. |  |
| `exercises.what-exactly.steps.hint` | What was the first sign? Where could it have gone another way? |  |
| `exercises.what-exactly.next.ask` | What is your next small step, and when? |  |
| `exercises.what-exactly.practical.ask` | Is there something practical that you have to do? |  |
| `exercises.what-exactly.practical.hint` | For example, if what is said harms your work, your money or your family. |  |
| `exercises.what-exactly.practical.options[0]` | No |  |
| `exercises.what-exactly.practical.options[1]` | Yes |  |
| `exercises.what-exactly.practical-step.ask` | What is it, and by when? |  |
| `exercises.what-exactly.next[0].when` | If you only know it from others | If you only know it from others: Who says it, and who really knows? |
| `exercises.what-exactly.next[1].when` | If you will see them again soon | If you will see them again soon: What I will do when I see them |
| `exercises.what-exactly.next[2].when` | If it is enough now | If it is enough now: An easy walk or bike ride |

## Exercise: What is my part, what is theirs? (about 12 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.my-part.title` | What is my part, what is theirs? |  |
| `exercises.my-part.line` | Take one harsh remark apart: what is yours, what is theirs, and what was made up. |  |
| `exercises.my-part.aim` | To keep what is true in it, at its real size, and to send the rest back. |  |
| `exercises.my-part.before` | You sort each remark only once. This is not an argument that you have to win. |  |
| `exercises.my-part.why[0]` | One thing you did is not all of you. A harsh remark can mix something small and true with a lot that is not. When you have taken it apart, you know what is yours, and you do not have to carry the rest. The steps come from a treatment for old memories and from Karen Horney. In this form the exercise is new, and nobody has tested it. |  |
| `exercises.my-part.sentence.ask` | What does the remark say about you? Put it in plain words. |  |
| `exercises.my-part.sentence.begins` | It says that I ... | (already in the field) |
| `exercises.my-part.true-before.ask` | How true does this sentence about you feel right now? |  |
| `exercises.my-part.true-before.low` | 0 = Not true at all |  |
| `exercises.my-part.true-before.high` | 10 = Completely true |  |
| `exercises.my-part.mine.above` | Your part |  |
| `exercises.my-part.mine.ask[0]` | What in it is really yours? | (the app shows a different one each time) |
| `exercises.my-part.mine.ask[1]` | If a fair judge looked at this, what would be your part? |  |
| `exercises.my-part.mine.ask[2]` | If a good friend had done what you did, what would you call it? |  |
| `exercises.my-part.mine.hint` | What you did, once, at its real size. |  |
| `exercises.my-part.theirs.above` | Their part |  |
| `exercises.my-part.theirs.ask` | What does it say about the one who said it? |  |
| `exercises.my-part.theirs.hint` | You cannot know for sure. |  |
| `exercises.my-part.theirs.begins` | Perhaps ... | (already in the field) |
| `exercises.my-part.made-up.ask` | What in it was made up, made bigger, or only passed on? |  |
| `exercises.my-part.still-to-do.ask` | Is there something you still want to do about your part? |  |
| `exercises.my-part.still-to-do.options[0]` | No, that is over |  |
| `exercises.my-part.still-to-do.options[1]` | Yes, one small thing |  |
| `exercises.my-part.still-to-do.options[2]` | None of it was mine |  |
| `exercises.my-part.small-thing.ask` | What is it, and when will you do it? |  |
| `exercises.my-part.stamp.ask` | Their part and the made-up part go back into the envelope. Which stamp do you want to put on it? |  |
| `exercises.my-part.stamp.options[0]` | Return to sender |  |
| `exercises.my-part.stamp.options[1]` | Not known here |  |
| `exercises.my-part.stamp.options[2]` | Not accepted |  |
| `exercises.my-part.stamp.reply` | Nothing is really sent. But it does not have to stay with you. |  |
| `exercises.my-part.stays.ask[0]` | What stays with you? One sentence about your life now that you can believe today. | (the app shows a different one each time) |
| `exercises.my-part.stays.ask[1]` | What has happened in your life since then that this sentence knows nothing about? | (only with an old memory) |
| `exercises.my-part.stays.begins` | What stays with me is ... | (already in the field) |
| `exercises.my-part.true-after.ask` | How true does this sentence about you feel now? |  |
| `exercises.my-part.true-after.low` | 0 = Not true at all |  |
| `exercises.my-part.true-after.high` | 10 = Completely true |  |
| `exercises.my-part.true-after.reply` | It may still feel true, although you know better. That is normal. The feeling often needs longer than the head. |  |
| `exercises.my-part.nextMemory[0].when` | If all of it seems to be your fault | If all of it seems to be your fault: Is the harsh voice in me fair? |
| `exercises.my-part.nextMemory[1].when` | If your head knows better, but it still hurts | If your head knows better, but it still hurts: Watch the memory from across the street |
| `exercises.my-part.nextMemory[2].when` | If it hurts less now | If it hurts less now: Tell it in three sentences |
| `exercises.my-part.next[0].when` | If all of it seems to be your fault | If all of it seems to be your fault: Is the harsh voice in me fair? |
| `exercises.my-part.next[1].when` | If people may ask you about it | If people may ask you about it: Prepare one short answer |
| `exercises.my-part.next[2].when` | If your head is still full | If your head is still full: Work with my hands |

## Exercise: Why they may have said it (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.why-they-said-it.title` | Why they may have said it |  |
| `exercises.why-they-said-it.line` | What the one who said it may have wanted. Always with "perhaps". |  |
| `exercises.why-they-said-it.aim` | To see that the words may have more to do with them than with you. |  |
| `exercises.why-they-said-it.before` | You have looked at your own part. Now you may look at theirs, once and not for long. |  |
| `exercises.why-they-said-it.why[0]` | Envy wants to spoil what it cannot have, says the psychoanalyst Melanie Klein. Karen Horney saw that people attack when their pride is hurt. And some people see in others what they cannot stand in themselves. You cannot look inside anyone. But the words can weigh less when you see what they may have been good for. |  |
| `exercises.why-they-said-it.perhaps.ask` | Think of the one who said it, or who passed it on. What could it have been? |  |
| `exercises.why-they-said-it.perhaps.options[0]` | Perhaps they wanted something that you have, and made it small. |  |
| `exercises.why-they-said-it.perhaps.options[1]` | Perhaps it began as praise, with a "but" at the end. |  |
| `exercises.why-they-said-it.perhaps.options[2]` | Perhaps their pride was hurt. |  |
| `exercises.why-they-said-it.perhaps.options[3]` | Perhaps they felt left out of life, and your good mood was too much for them. |  |
| `exercises.why-they-said-it.perhaps.options[4]` | Perhaps they saw in you what they cannot stand in themselves. |  |
| `exercises.why-they-said-it.perhaps.options[5]` | Perhaps they only went along with the others. |  |
| `exercises.why-they-said-it.perhaps.options[6]` | Perhaps they wanted to see a reaction, and enjoyed it. |  |
| `exercises.why-they-said-it.perhaps.options[7]` | Perhaps they knew almost nothing about you, and made up the rest. |  |
| `exercises.why-they-said-it.perhaps.options[8]` | I cannot know. |  |
| `exercises.why-they-said-it.with-you.ask[0]` | If that is how it was, what did the words have to do with you? | (the app shows a different one each time) |
| `exercises.why-they-said-it.with-you.ask[1]` | What did they get out of saying it? |  |
| `exercises.why-they-said-it.with-you.ask[2]` | Would you like to be praised by this person? |  |
| `exercises.why-they-said-it.with-you.ask[3]` | How would the sentence sound if it were about the one who said it? |  |
| `exercises.why-they-said-it.end.ask` | You cannot know. It is their letter. |  |
| `exercises.why-they-said-it.next[0].when` | If the memory itself still hurts | If the memory itself still hurts: Watch the memory from across the street |
| `exercises.why-they-said-it.next[1].when` | If you are beginning to look down on them | If you are beginning to look down on them: Go back to a good moment |
| `exercises.why-they-said-it.next[2].when` | If you have had enough of them | If you have had enough of them: An easy walk or bike ride |

## Exercise: Is the harsh voice in me fair? (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.harsh-voice-fair.title` | Is the harsh voice in me fair? |  |
| `exercises.harsh-voice-fair.line` | Four quick questions to the voice in you that says: "They are right." |  |
| `exercises.harsh-voice-fair.aim` | To find out whether this voice wants to help you, or only makes you feel small. |  |
| `exercises.harsh-voice-fair.before` | You do not have to defend yourself here. You only listen, and tap. |  |
| `exercises.harsh-voice-fair.why[0]` | Karen Horney found a simple difference. A fair conscience looks at one thing you did, sees how big it really was, and thinks about what you can do now. The harsh voice says that you are no good at all, and there it stops. |  |
| `exercises.harsh-voice-fair.voice.ask` | What does the voice say? One sentence, in its own words. |  |
| `exercises.harsh-voice-fair.about.ask` | What does it talk about? |  |
| `exercises.harsh-voice-fair.about.options[0]` | One thing that I did |  |
| `exercises.harsh-voice-fair.about.options[1]` | All of me |  |
| `exercises.harsh-voice-fair.size.ask` | Does it see things at their real size? |  |
| `exercises.harsh-voice-fair.size.options[0]` | Yes |  |
| `exercises.harsh-voice-fair.size.options[1]` | No, much bigger |  |
| `exercises.harsh-voice-fair.size.options[2]` | I am not sure |  |
| `exercises.harsh-voice-fair.what-now.ask` | Does it say what you could do now? |  |
| `exercises.harsh-voice-fair.what-now.options[0]` | Yes |  |
| `exercises.harsh-voice-fair.what-now.options[1]` | No, it only says how bad I am |  |
| `exercises.harsh-voice-fair.opposite.ask` | If you had done the opposite, would it blame you for that, too? |  |
| `exercises.harsh-voice-fair.opposite.options[0]` | Yes |  |
| `exercises.harsh-voice-fair.opposite.options[1]` | No |  |
| `exercises.harsh-voice-fair.opposite.options[2]` | I am not sure |  |
| `exercises.harsh-voice-fair.who.shows[0].label` | It talks about: |  |
| `exercises.harsh-voice-fair.who.shows[1].label` | It sees things at their real size: |  |
| `exercises.harsh-voice-fair.who.shows[2].label` | It says what I could do now: |  |
| `exercises.harsh-voice-fair.who.shows[3].label` | It would blame me for the opposite, too: |  |
| `exercises.harsh-voice-fair.who.ask` | Who was speaking? |  |
| `exercises.harsh-voice-fair.who.options[0]` | Someone who wants me to do better |  |
| `exercises.harsh-voice-fair.who.options[1]` | Someone who only makes me feel small |  |
| `exercises.harsh-voice-fair.who.options[2]` | I am not sure |  |
| `exercises.harsh-voice-fair.one-more.ask[0]` | Whose tone is it? | (the app shows a different one each time) |
| `exercises.harsh-voice-fair.one-more.ask[1]` | How long has it talked to you like this? |  |
| `exercises.harsh-voice-fair.one-more.ask[2]` | What is it afraid will happen if it keeps quiet? |  |
| `exercises.harsh-voice-fair.small-step.ask` | What is one small thing you can do about it? |  |
| `exercises.harsh-voice-fair.answer-once.ask` | Answer it once, with this sentence. Then do something else. |  |
| `exercises.harsh-voice-fair.no-answer.ask` | You do not have to answer it. Do something else now. |  |
| `exercises.harsh-voice-fair.next[0].when` | If it goes on talking | If it goes on talking: Answer the harsh voice in me |
| `exercises.harsh-voice-fair.next[1].when` | If you feel hurt now | If you feel hurt now: What a kind person would say |
| `exercises.harsh-voice-fair.next[2].when` | If you have had enough of thinking | If you have had enough of thinking: Work with my hands |

## Exercise: Through whose eyes do I see myself? (about 8 minutes, goes deep)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.whose-eyes.title` | Through whose eyes do I see myself? |  |
| `exercises.whose-eyes.line` | You look at yourself in an old memory, first through their eyes, then through your own. |  |
| `exercises.whose-eyes.aim` | To see that moment with your own eyes again. |  |
| `exercises.whose-eyes.before` | One memory, about eight minutes, and not late in the evening. Sometimes the answer only comes days later. A question may stay open. |  |
| `exercises.whose-eyes.ifHard` | Look up from the screen. Say today's date and where you are. Then go outside, or do something with your hands. | (shown before you start, and when you stop because it is too much) |
| `exercises.whose-eyes.why[0]` | People who feel helpless often begin to see themselves the way the stronger ones see them. The psychoanalyst Sándor Ferenczi described this, and Jay Frankel writes that it happens to grown-ups, too, for example when a group shuts them out. When you notice whose eyes they are, you can look again with your own. |  |
| `exercises.whose-eyes.whose.ask` | When you look at yourself in this memory, whose eyes are you looking through? |  |
| `exercises.whose-eyes.whose.hint` | One letter is enough. Or: all of them. Or: my own. |  |
| `exercises.whose-eyes.they-see.ask` | What do these eyes see? |  |
| `exercises.whose-eyes.own-place.ask` | Now stand in your own place. What do you see, hear and feel there? |  |
| `exercises.whose-eyes.right.ask` | What did you see correctly, even then? |  |
| `exercises.whose-eyes.one-more.ask[0]` | Was there something they needed you to be? | (the app shows a different one each time) |
| `exercises.whose-eyes.one-more.ask[1]` | Was there something you had to stop seeing, so that you could go on living with them? |  |
| `exercises.whose-eyes.one-more.ask[2]` | What do your own eyes say when nobody else is in the room? |  |
| `exercises.whose-eyes.back.say[0]` | Say today's date and where you are. Aloud, if you can. | after 0 seconds, for 15 |
| `exercises.whose-eyes.back.say[1]` | Look around. Find three things that you did not have back then. | after 15 seconds, for 25 |
| `exercises.whose-eyes.back.say[2]` | What are you going to do next? Say it aloud. | after 40 seconds, for 20 |
| `exercises.whose-eyes.next[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `exercises.whose-eyes.next[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `exercises.whose-eyes.next[2].when` | If you were right about something back then | For another day: If you were right about something back then: What I managed in spite of it |

## Exercise: What brought the memory back? (about 6 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.what-brought-it-back.title` | What brought the memory back? |  |
| `exercises.what-brought-it-back.line` | Look at the half hour before the memory came. |  |
| `exercises.what-brought-it-back.aim` | To find out what today has to do with it. |  |
| `exercises.what-brought-it-back.before` | What happened then was real. These questions are about today. |  |
| `exercises.what-brought-it-back.why[0]` | Karen Horney noticed that old hurts often come back at the very moment when we feel guilty or small about something today. What happened was real. But something from today has brought it back. If you find out what it was, there is something you can do. |  |
| `exercises.what-brought-it-back.half-hour.ask` | Go back to the half hour before the memory came. Where were you, who was there, what were you doing? |  |
| `exercises.what-brought-it-back.unpleasant.ask` | Was there something in that half hour that was a little unpleasant, or that you did not like about yourself? |  |
| `exercises.what-brought-it-back.feeling.ask` | What did you feel just before the memory came? |  |
| `exercises.what-brought-it-back.feeling.options[0]` | Left out |  |
| `exercises.what-brought-it-back.feeling.options[1]` | Ashamed |  |
| `exercises.what-brought-it-back.feeling.options[2]` | Guilty |  |
| `exercises.what-brought-it-back.feeling.options[3]` | Angry |  |
| `exercises.what-brought-it-back.feeling.options[4]` | Envious |  |
| `exercises.what-brought-it-back.feeling.options[5]` | Tired |  |
| `exercises.what-brought-it-back.feeling.options[6]` | Hungry |  |
| `exercises.what-brought-it-back.feeling.options[7]` | Nothing special |  |
| `exercises.what-brought-it-back.one-more.ask[0]` | What do that half hour and the old memory have in common? | (the app shows a different one each time) |
| `exercises.what-brought-it-back.one-more.ask[1]` | If the old memory were an answer to that half hour, what would it be saying? |  |
| `exercises.what-brought-it-back.one-more.ask[2]` | Did someone from today remind you of someone from back then? |  |
| `exercises.what-brought-it-back.about.ask` | Is it more about today, or more about back then? |  |
| `exercises.what-brought-it-back.about.options[0]` | More about today |  |
| `exercises.what-brought-it-back.about.options[1]` | More about back then |  |
| `exercises.what-brought-it-back.about.options[2]` | I do not know |  |
| `exercises.what-brought-it-back.needs.ask` | Is there something small that you want to do about it today? |  |
| `exercises.what-brought-it-back.next[0].when` | If it is about today | If it is about today: What exactly happened, and what now? |
| `exercises.what-brought-it-back.next[1].when` | If you are ashamed of something you did today | If you are ashamed of something you did today: Is the harsh voice in me fair? |
| `exercises.what-brought-it-back.next[2].when` | If you are tired | If you are tired: Go back to a good moment |

## Exercise: What do they still owe me? (about 10 minutes, goes deep, experiment)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.what-they-owe.title` | What do they still owe me? |  |
| `exercises.what-they-owe.line` | Write down what they still owe you, and what it costs you to wait for it. |  |
| `exercises.what-they-owe.aim` | To decide for yourself how long you want to wait. |  |
| `exercises.what-they-owe.before` | You do not have to cross out anything here. It can make you angry for a while. |  |
| `exercises.what-they-owe.ifHard` | Leave it open. You do not have to decide anything today. Look up, say today's date, and go outside or use your hands. | (shown before you start, and when you stop because it is too much) |
| `exercises.what-they-owe.why[0]` | Karen Horney describes people who keep an old injustice alive, like a bill that the world still has to pay. She was writing about one kind of person, so it may not fit you. This exercise is an experiment: after three times you decide whether it stays. |  |
| `exercises.what-they-owe.owed.ask[0]` | What do they still owe you? | (the app shows a different one each time) |
| `exercises.what-they-owe.owed.ask[1]` | What are you still waiting for? |  |
| `exercises.what-they-owe.owed.ask[2]` | What did they take from you that you never got back? |  |
| `exercises.what-they-owe.owed.hint` | For example: the truth, an apology, lost years, someone who says that it was wrong. |  |
| `exercises.what-they-owe.who-pays.ask` | Who should give it to you? |  |
| `exercises.what-they-owe.who-pays.hint` | One letter is enough. |  |
| `exercises.what-they-owe.will-it.ask` | Do you think that you will get it? |  |
| `exercises.what-they-owe.will-it.options[0]` | Yes |  |
| `exercises.what-they-owe.will-it.options[1]` | No |  |
| `exercises.what-they-owe.will-it.options[2]` | I do not know |  |
| `exercises.what-they-owe.cost.ask` | What does it cost you to wait for it? |  |
| `exercises.what-they-owe.one-more.ask[0]` | Who knows that you are still waiting? | (the app shows a different one each time) |
| `exercises.what-they-owe.one-more.ask[1]` | What would you do on the day after you got it? |  |
| `exercises.what-they-owe.one-more.ask[2]` | How long have you been waiting already? |  |
| `exercises.what-they-owe.decide.ask` | What do you want to do with it today? |  |
| `exercises.what-they-owe.decide.options[0]` | Leave it as it is |  |
| `exercises.what-they-owe.decide.options[1]` | Cross out one thing |  |
| `exercises.what-they-owe.decide.options[2]` | Give one of these things to myself |  |
| `exercises.what-they-owe.crossed-out.ask` | Which one? |  |
| `exercises.what-they-owe.to-myself.ask` | Which one, and how could you give it to yourself? |  |
| `exercises.what-they-owe.back.say[0]` | Say today's date and where you are. Aloud, if you can. | after 0 seconds, for 15 |
| `exercises.what-they-owe.back.say[1]` | Look around. Find three things that you did not have back then. | after 15 seconds, for 25 |
| `exercises.what-they-owe.back.say[2]` | What are you going to do next? Say it aloud. | after 40 seconds, for 20 |
| `exercises.what-they-owe.next[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `exercises.what-they-owe.next[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `exercises.what-they-owe.next[2].when` | If you gave yourself something | For another day: If you gave yourself something: What I managed in spite of it |

## Exercise: Give the memory another ending (about 30 minutes, goes deep)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.another-ending.title` | Give the memory another ending |  |
| `exercises.another-ending.line` | With your eyes closed you go through one memory three times. The third time you come in as you are today, and help. |  |
| `exercises.another-ending.aim` | To change how the memory feels, and not only what you think about it. |  |
| `exercises.another-ending.before` | You need half an hour without being disturbed. Sit up, not in bed. Take a mild memory that you have already sorted. The first round is the hardest, and your number may go up for a while. That is normal. Put the phone next to you: a voice leads you, and one tap anywhere on the screen stops it. |  |
| `exercises.another-ending.ifHard` | Open your eyes. Look around the room and say today's date. If you want to go on, go straight to the part where help comes. | (shown before you start, and when you stop because it is too much) |
| `exercises.another-ending.why[0]` | An old memory keeps the meaning it had then. What you have learned since has never got in. Here you take it with you. In two small studies with people who were very afraid of being judged, such memories hurt less a week after one session with a therapist. Alone with a phone, nobody has tested it yet. |  |
| `exercises.another-ending.sentence.ask` | What does this memory seem to say about you? |  |
| `exercises.another-ending.sentence.begins` | It says that I ... | (already in the field) |
| `exercises.another-ending.true-before.ask` | How true does this sentence about you feel right now? |  |
| `exercises.another-ending.true-before.low` | 0 = Not true at all |  |
| `exercises.another-ending.true-before.high` | 10 = Completely true |  |
| `exercises.another-ending.know-now.shows[0].label` | Your part: |  |
| `exercises.another-ending.know-now.shows[1].label` | Their part: |  |
| `exercises.another-ending.know-now.shows[2].label` | Made up: |  |
| `exercises.another-ending.know-now.shows[3].label` | What stays with you: |  |
| `exercises.another-ending.know-now.ask` | What do you know today that you did not know then? |  |
| `exercises.another-ending.know-now.hint` | Short sentences. The voice will read them to you in the third round. |  |
| `exercises.another-ending.rounds.say[0].round` | Round 1 of 3 |  |
| `exercises.another-ending.rounds.say[0]` | Sit comfortably. Close your eyes. You can open them at any time. | after 0 seconds, for 15 |
| `exercises.another-ending.rounds.say[1]` | Go back to this memory, to the moment just before it begins. | after 15 seconds, for 15 |
| `exercises.another-ending.rounds.say[2]` | You are as old as you were then. It is happening now. Where are you? | after 30 seconds, for 20 |
| `exercises.another-ending.rounds.say[3]` | Who is there? | after 50 seconds, for 20 |
| `exercises.another-ending.rounds.say[4]` | What do you see? What do you hear? | after 70 seconds, for 20 |
| `exercises.another-ending.rounds.say[5]` | Let it go on, just as it was. What happens? | after 90 seconds, for 30 |
| `exercises.another-ending.rounds.say[6]` | What do the others do? | after 120 seconds, for 30 |
| `exercises.another-ending.rounds.say[7]` | What do you feel? Where in your body do you feel it? | after 150 seconds, for 30 |
| `exercises.another-ending.rounds.say[8]` | And what happens next? | after 180 seconds, for 30 |
| `exercises.another-ending.rounds.say[9]` | Go on until the worst is over. | after 210 seconds, for 20 |
| `exercises.another-ending.rounds.say[10]` | Stop there. Keep your eyes closed. | after 230 seconds, for 10 |
| `exercises.another-ending.rounds.say[11].round` | Round 2 of 3 |  |
| `exercises.another-ending.rounds.say[11]` | The same moment once more. This time you are there as you are today, and nobody can see you. | after 240 seconds, for 20 |
| `exercises.another-ending.rounds.say[12]` | You see your younger self, just before it begins. How does your younger self look? | after 260 seconds, for 25 |
| `exercises.another-ending.rounds.say[13]` | Now it begins. What happens to your younger self? | after 285 seconds, for 30 |
| `exercises.another-ending.rounds.say[14]` | Look at the others. What do you notice about them? | after 315 seconds, for 30 |
| `exercises.another-ending.rounds.say[15]` | Look at their faces. What do you see there? | after 345 seconds, for 30 |
| `exercises.another-ending.rounds.say[16]` | What do you feel while you watch? | after 375 seconds, for 30 |
| `exercises.another-ending.rounds.say[17]` | What would you like to do, or to say? You do not have to do it yet. | after 405 seconds, for 30 |
| `exercises.another-ending.rounds.say[18]` | Watch until the worst is over. | after 435 seconds, for 30 |
| `exercises.another-ending.rounds.say[19]` | Stop there. Keep your eyes closed. | after 465 seconds, for 15 |
| `exercises.another-ending.rounds.say[20].round` | Round 3 of 3 |  |
| `exercises.another-ending.rounds.say[20]` | One last time. You are as old as you were then, and it begins again. Where are you? | after 480 seconds, for 20 |
| `exercises.another-ending.rounds.say[21]` | But now someone comes in and stands next to you. It is your older self: you, as you are today. | after 500 seconds, for 20 |
| `exercises.another-ending.rounds.say[22]` | Your older self knows things that you do not know yet. Listen. | after 520 seconds, for 15 |
| `exercises.another-ending.rounds.say[23]` | {know-now} | after 535 seconds, for 15 |
| `exercises.another-ending.rounds.say[24]` | It goes on. What happens? | after 550 seconds, for 30 |
| `exercises.another-ending.rounds.say[25]` | What should your older self do now? Let it happen. | after 580 seconds, for 50 |
| `exercises.another-ending.rounds.say[26]` | Your older self can speak to the others, or step in between. What do you hear? | after 630 seconds, for 40 |
| `exercises.another-ending.rounds.say[27]` | The others may do what they like. They do not have to understand, and they do not have to say sorry. | after 670 seconds, for 30 |
| `exercises.another-ending.rounds.say[28][0]` | What do you need most right now? | (the app shows a different one each time) |
| `exercises.another-ending.rounds.say[28][1]` | What do you want to say to the others? Your older self helps you to say it. |  |
| `exercises.another-ending.rounds.say[28][2]` | Who else may come in? Let someone come who is good for you. |  |
| `exercises.another-ending.rounds.say[28][3]` | What does your older self see in you that nobody saw at the time? |  |
| `exercises.another-ending.rounds.say[29]` | What do you need to hear? Your older self says it to you. | after 740 seconds, for 40 |
| `exercises.another-ending.rounds.say[30]` | Is there anything else you need? If there is, let it happen. | after 780 seconds, for 40 |
| `exercises.another-ending.rounds.say[31]` | Is there anything else? Take your time. | after 820 seconds, for 45 |
| `exercises.another-ending.rounds.say[32]` | Stay like this until it is calm. | after 865 seconds, for 35 |
| `exercises.another-ending.rounds.say[33]` | Now the two of you leave together. You do not have to say goodbye to anyone. | after 900 seconds, for 30 |
| `exercises.another-ending.rounds.say[34]` | Where do you go? What do you do there? | after 930 seconds, for 55 |
| `exercises.another-ending.rounds.say[35]` | How does it feel to be there? | after 985 seconds, for 30 |
| `exercises.another-ending.rounds.say[36]` | Come back slowly. Feel the chair under you, and the floor under your feet. | after 1015 seconds, for 20 |
| `exercises.another-ending.rounds.say[37]` | Open your eyes when you are ready. | after 1035 seconds, for 15 |
| `exercises.another-ending.calm.ask` | Is it calm now? |  |
| `exercises.another-ending.calm.options[0]` | Yes |  |
| `exercises.another-ending.calm.options[1]` | Not yet. Two more minutes |  |
| `exercises.another-ending.calm.options[2]` | No, but I want to stop here |  |
| `exercises.another-ending.two-more.say[0]` | Close your eyes again. Your older self is still with you. | after 0 seconds, for 15 |
| `exercises.another-ending.two-more.say[1]` | What do you need now? Let it happen. | after 15 seconds, for 40 |
| `exercises.another-ending.two-more.say[2]` | What do you want to say, or to hear? | after 55 seconds, for 30 |
| `exercises.another-ending.two-more.say[3]` | Stay like this until it is calm. | after 85 seconds, for 20 |
| `exercises.another-ending.two-more.say[4]` | Open your eyes slowly. | after 105 seconds, for 15 |
| `exercises.another-ending.feels-now.ask` | How does the memory feel now? |  |
| `exercises.another-ending.true-after.ask` | How true does this sentence about you feel now? |  |
| `exercises.another-ending.true-after.low` | 0 = Not true at all |  |
| `exercises.another-ending.true-after.high` | 10 = Completely true |  |
| `exercises.another-ending.back.say[0]` | Say today's date and where you are. Aloud, if you can. | after 0 seconds, for 15 |
| `exercises.another-ending.back.say[1]` | Look around. Find three things that you did not have back then. | after 15 seconds, for 25 |
| `exercises.another-ending.back.say[2]` | What are you going to do next? Say it aloud. | after 40 seconds, for 20 |
| `exercises.another-ending.back.end` | The number right after this exercise says little. The app asks you once more on another day. You may be tired now. Something for the body would be good. | (at the end, above the number) |
| `exercises.another-ending.next[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `exercises.another-ending.next[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `exercises.another-ending.next[2].when` | If it hurts less | For another day: If it hurts less: Tell it in three sentences |

## Exercise: Watch the memory from across the street (about 8 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.across-the-street.title` | Watch the memory from across the street |  |
| `exercises.across-the-street.line` | You stand on the other side of the street, as you are today, watch for a while, and walk on. |  |
| `exercises.across-the-street.aim` | To look at the memory from further away. |  |
| `exercises.across-the-street.before` | It works best with a mild memory. If it gets too close, make the street wider, turn off the sound, or turn round and walk on. |  |
| `exercises.across-the-street.why[0]` | From inside, you mostly see yourself. From the other side of the street you see the others, too. This is the second round of "Give the memory another ending", but shorter and milder. By itself, nobody has tested it. |  |
| `exercises.across-the-street.street.say[0]` | Sit down. Your eyes can be open or closed. | after 0 seconds, for 15 |
| `exercises.across-the-street.street.say[1]` | Imagine a street. You are standing on one side of it, as you are today. | after 15 seconds, for 20 |
| `exercises.across-the-street.street.say[2]` | On the other side is the old memory. It is small and far away, like a short film. | after 35 seconds, for 25 |
| `exercises.across-the-street.street.say[3]` | Look across. What is your younger self doing there? | after 60 seconds, for 25 |
| `exercises.across-the-street.street.say[4]` | What are the others doing? | after 85 seconds, for 25 |
| `exercises.across-the-street.street.say[5]` | Look at the others for a while. What do you notice about them from here? | after 110 seconds, for 35 |
| `exercises.across-the-street.street.say[6]` | If it gets too close, make the street wider. Or turn off the sound. | after 145 seconds, for 20 |
| `exercises.across-the-street.street.say[7]` | Someone happens to walk past over there. What would this person say about it? | after 165 seconds, for 30 |
| `exercises.across-the-street.street.say[8]` | And you, here on your side: what do you feel? | after 195 seconds, for 25 |
| `exercises.across-the-street.street.say[9]` | If you like, give your younger self a sign. A wave, a nod, a word. | after 220 seconds, for 25 |
| `exercises.across-the-street.street.say[10]` | Now turn round. | after 245 seconds, for 15 |
| `exercises.across-the-street.street.say[11]` | Walk on, to where you were going today. | after 260 seconds, for 25 |
| `exercises.across-the-street.street.say[12]` | Look around the room you are in. | after 285 seconds, for 15 |
| `exercises.across-the-street.noticed.ask[0]` | What did you notice about the others from there? | (the app shows a different one each time) |
| `exercises.across-the-street.noticed.ask[1]` | What would someone say who happened to walk past? |  |
| `exercises.across-the-street.noticed.ask[2]` | What happens on that street an hour later? |  |
| `exercises.across-the-street.noticed.ask[3]` | What sign did you give, or what sign would you give now? |  |
| `exercises.across-the-street.next[0].when` | If you want to go over there and help, and today is a good day | If you want to go over there and help, and today is a good day: Give the memory another ending |
| `exercises.across-the-street.next[1].when` | If it hurts less now | If it hurts less now: Tell it in three sentences |
| `exercises.across-the-street.next[2].when` | If you are restless | If you are restless: An easy walk or bike ride |

## Exercise: Answer the harsh voice in me (about 15 minutes the first time, then 5)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.answer-harsh-voice.title` | Answer the harsh voice in me |  |
| `exercises.answer-harsh-voice.line` | Someone strong answers the harsh voice for you. Up to five short sentences from it become your cards. |  |
| `exercises.answer-harsh-voice.time` | about 15 minutes the first time, then 5 |  |
| `exercises.answer-harsh-voice.aim` | To have an answer ready when the harsh voice starts. |  |
| `exercises.answer-harsh-voice.before` | At first it feels like acting. That is normal. |  |
| `exercises.answer-harsh-voice.why[0]` | In one study people did this alone, with instructions on a screen, for two weeks. Their mood got better and they felt less ashamed. It helped most when people were hard on themselves. The answers have to be short and firm. Arguing with this voice never ends. |  |
| `exercises.answer-harsh-voice.voice.ask` | What does the harsh voice say most often? One sentence, in its own words. |  |
| `exercises.answer-harsh-voice.true-before.ask` | How true does this sentence about you feel right now? |  |
| `exercises.answer-harsh-voice.true-before.low` | 0 = Not true at all |  |
| `exercises.answer-harsh-voice.true-before.high` | 10 = Completely true |  |
| `exercises.answer-harsh-voice.strong.say[0]` | Think of someone who is strong and calm, and who does not give up. A real person, or one you make up. | after 0 seconds, for 20 |
| `exercises.answer-harsh-voice.strong.say[1]` | How big are they? How do they stand? | after 20 seconds, for 10 |
| `exercises.answer-harsh-voice.strong.say[2]` | How does the voice sound? | after 30 seconds, for 10 |
| `exercises.answer-harsh-voice.strong.say[3]` | This person is on your side. | after 40 seconds, for 10 |
| `exercises.answer-harsh-voice.letter.ask[0]` | This person writes a short letter to the harsh voice, to defend you. What do they write? | (the app shows a different one each time) |
| `exercises.answer-harsh-voice.letter.ask[1]` | This person writes to the harsh voice: what has it never managed to break in you? |  |
| `exercises.answer-harsh-voice.letter.ask[2]` | This person writes to the harsh voice: what does it say without any proof? |  |
| `exercises.answer-harsh-voice.letter.ask[3]` | This person writes to the harsh voice: what do you no longer accept? |  |
| `exercises.answer-harsh-voice.letter.ask[4]` | This person writes to the harsh voice: what did you do although it was talking? |  |
| `exercises.answer-harsh-voice.letter.hint` | Five to seven minutes, about ten sentences. They write to the voice, not to the people who talk. For example: You are harsher than you need to be. You have no proof. I have got up again every time. |  |
| `exercises.answer-harsh-voice.sentences.ask` | Take up to five short sentences from it that you can believe today. They become your cards. |  |
| `exercises.answer-harsh-voice.sentences.hint` | One is enough to begin with. |  |
| `exercises.answer-harsh-voice.read-aloud.ask` | Read it aloud, slowly, as if you meant it. |  |
| `exercises.answer-harsh-voice.true-after.ask` | How true does the sentence of the harsh voice feel now? |  |
| `exercises.answer-harsh-voice.true-after.low` | 0 = Not true at all |  |
| `exercises.answer-harsh-voice.true-after.high` | 10 = Completely true |  |
| `exercises.answer-harsh-voice.during-the-day.ask` | When the voice starts during the day: one sentence, once. Then do something else. If it gets louder, do not answer at all. Get up and move. |  |
| `exercises.answer-harsh-voice.keep.ask` | Do you want to keep these sentences? |  |
| `exercises.answer-harsh-voice.keep.options[0]` | Yes |  |
| `exercises.answer-harsh-voice.keep.options[1]` | I want to write a new letter |  |
| `exercises.answer-harsh-voice.next[0].when` | If you were shouting at yourself | If you were shouting at yourself: What a kind person would say |
| `exercises.answer-harsh-voice.next[1].when` | If the voice is louder now | If the voice is louder now: An easy walk or bike ride |
| `exercises.answer-harsh-voice.next[2].when` | If you want to practise an answer to other people | If you want to practise an answer to other people: Harsh words in small doses |

## Exercise: What I managed in spite of it (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.what-i-managed.title` | What I managed in spite of it |  |
| `exercises.what-i-managed.line` | What you had to deal with, and what you kept in spite of it. |  |
| `exercises.what-i-managed.aim` | To see what you did, and not only what hurt you. |  |
| `exercises.what-i-managed.before` | A voice may say: "That was nothing special." That is the harsh voice. You do not have to answer it. |  |
| `exercises.what-i-managed.why[0]` | "It should not have hurt me" is an order that nobody can follow. Karen Horney saw it as a sign of progress when people stopped saying it, and began to see what they had come through. |  |
| `exercises.what-i-managed.should.ask` | Finish the sentence, even if you know that it is not fair. |  |
| `exercises.what-i-managed.should.begins` | It should not have hurt me, because ... | (already in the field) |
| `exercises.what-i-managed.dealing-with.ask` | What did you have to deal with at that time? |  |
| `exercises.what-i-managed.dealing-with.hint` | Three words are enough. |  |
| `exercises.what-i-managed.kept.ask[0]` | What did you keep in spite of it? | (the app shows a different one each time) |
| `exercises.what-i-managed.kept.ask[1]` | What did you not become, although it would have been easy? |  |
| `exercises.what-i-managed.kept.ask[2]` | Whom can you understand today because of it? |  |
| `exercises.what-i-managed.kept.ask[3]` | What did you do the next morning? |  |
| `exercises.what-i-managed.kept.hint` | For example: something you went on doing, someone you stayed kind to, something you did not believe. |  |
| `exercises.what-i-managed.and-still.ask` | Now finish this one. |  |
| `exercises.what-i-managed.and-still.begins` | It was hard, and still I ... | (already in the field) |
| `exercises.what-i-managed.and-still.below` | One word is enough. |  |
| `exercises.what-i-managed.aloud.ask` | Read it aloud once. |  |
| `exercises.what-i-managed.next[0].when` | If you can tell it calmly now | If you can tell it calmly now: Tell it in three sentences |
| `exercises.what-i-managed.next[1].when` | If a voice in you disagrees | If a voice in you disagrees: Answer the harsh voice in me |
| `exercises.what-i-managed.next[2].when` | If there is a place you stay away from | If there is a place you stay away from: Go back to a place I avoid |

## Exercise: Make a joke about it (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.make-a-joke.title` | Make a joke about it |  |
| `exercises.make-a-joke.line` | Write the driest joke you can think of. It stays in the drawer. |  |
| `exercises.make-a-joke.aim` | To get a little distance, and to have a little fun. |  |
| `exercises.make-a-joke.before` | Only if you feel like it. Not every joke is good, and nobody will see it. |  |
| `exercises.make-a-joke.why[0]` | Seneca says that nobody can laugh at you if you laugh first. Freud thought that in a joke like this, the strict voice in us is kind for once. Karen Horney was more careful: a joke can also hide shame. That is why there is one question at the end. |  |
| `exercises.make-a-joke.remark.ask` | Which remark or silly question is it? Take a mild one. |  |
| `exercises.make-a-joke.joke.ask[0]` | Write one dry joke about it, like a note on an envelope that goes back. | (the app shows a different one each time) |
| `exercises.make-a-joke.joke.ask[1]` | Write one dry joke about it, like a weather report. |  |
| `exercises.make-a-joke.joke.ask[2]` | Write one dry joke about it, like a small ad in the local paper. |  |
| `exercises.make-a-joke.joke.ask[3]` | Write one dry joke about it, the way a cat would tell it. |  |
| `exercises.make-a-joke.joke.ask[4]` | Write one dry joke about it, like a form that has to be filled in. |  |
| `exercises.make-a-joke.joke.hint` | For example: Returned. The person you are looking for is out cycling. |  |
| `exercises.make-a-joke.bigger-or-smaller.ask` | Do you feel bigger or smaller now? |  |
| `exercises.make-a-joke.bigger-or-smaller.options[0]` | Bigger |  |
| `exercises.make-a-joke.bigger-or-smaller.options[1]` | The same |  |
| `exercises.make-a-joke.bigger-or-smaller.options[2]` | Smaller |  |
| `exercises.make-a-joke.bigger-or-smaller.options[2].reply` | Then throw it away. |  |
| `exercises.make-a-joke.next[0].when` | If you would rather say something serious | If you would rather say something serious: Prepare one short answer |
| `exercises.make-a-joke.next[1].when` | If you feel smaller now | If you feel smaller now: Go back to a good moment |

## Exercise: The answer I thought of too late (about 8 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.too-late-answer.title` | The answer I thought of too late |  |
| `exercises.too-late-answer.line` | Say now what you wanted to say then, and keep one calm sentence for next time. |  |
| `exercises.too-late-answer.aim` | To be finished with "I should have said ..." |  |
| `exercises.too-late-answer.before` | Not in bed, please. Later you will think of even better answers. You do not have to write them down. |  |
| `exercises.too-late-answer.why[0]` | Blaming yourself for saying nothing makes it even harder to say something next time. Karen Horney wrote that seeing what held you back is to your credit, and a first step. One good sentence for next time is worth more than twenty clever ones about last time. |  |
| `exercises.too-late-answer.what-was-it.ask` | What was it? |  |
| `exercises.too-late-answer.what-was-it.options[0]` | I said nothing |  |
| `exercises.too-late-answer.what-was-it.options[1]` | I said too much |  |
| `exercises.too-late-answer.what-was-it.options[2]` | I said the wrong thing |  |
| `exercises.too-late-answer.wanted.ask` | What would you have liked to say? One sentence, as sharp as you like. |  |
| `exercises.too-late-answer.in-that-moment.ask` | What was going on in you at that moment? |  |
| `exercises.too-late-answer.in-that-moment.options[0]` | I was surprised |  |
| `exercises.too-late-answer.in-that-moment.options[1]` | I was afraid |  |
| `exercises.too-late-answer.in-that-moment.options[2]` | I was angry |  |
| `exercises.too-late-answer.in-that-moment.options[3]` | I wanted to be kind |  |
| `exercises.too-late-answer.in-that-moment.options[4]` | Other people were there |  |
| `exercises.too-late-answer.in-that-moment.options[5]` | I was tired |  |
| `exercises.too-late-answer.in-that-moment.options[6]` | I thought it would not help |  |
| `exercises.too-late-answer.one-more.ask[0]` | What were you protecting? | (the app shows a different one each time) |
| `exercises.too-late-answer.one-more.ask[1]` | What did you notice before all the others did? |  |
| `exercises.too-late-answer.one-more.ask[2]` | What would have helped you to say it? |  |
| `exercises.too-late-answer.pardon.ask` | Perhaps that was the best you could do that day. Every evening Seneca said to himself: "I pardon you this time." Say it once, or say it in your own words. |  |
| `exercises.too-late-answer.keep.ask` | What do you want to keep for next time? One short, calm sentence. |  |
| `exercises.too-late-answer.keep.end` | Done. This moment gets no second answer. | (at the end, above the number) |
| `exercises.too-late-answer.next[0].when` | If you want to practise it | If you want to practise it: Harsh words in small doses |
| `exercises.too-late-answer.next[1].when` | If you will see them again soon | If you will see them again soon: What I will do when I see them |
| `exercises.too-late-answer.next[2].when` | If you are still angry with yourself | If you are still angry with yourself: Is the harsh voice in me fair? |

## Exercise: Meet someone, talk about other things (about 5 minutes and a meeting)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.meet-someone.title` | Meet someone, talk about other things |  |
| `exercises.meet-someone.line` | See someone, do something together, and leave this subject out. |  |
| `exercises.meet-someone.time` | about 5 minutes and a meeting |  |
| `exercises.meet-someone.aim` | To be with people without going over it again. |  |
| `exercises.meet-someone.before` | One good friend may hear your three sentences. After that you talk about other things. |  |
| `exercises.meet-someone.why[0]` | Going over it with friends often makes it bigger. Being alone with it does not help either. This is the third way: people, and another subject. |  |
| `exercises.meet-someone.who.ask` | Who is good company when nobody talks about it? |  |
| `exercises.meet-someone.who.hint` | Someone calm. One letter is enough. |  |
| `exercises.meet-someone.what.ask` | What could the two of you do? |  |
| `exercises.meet-someone.what.options[0]` | Go for a walk |  |
| `exercises.meet-someone.what.options[1]` | Cook something |  |
| `exercises.meet-someone.what.options[2]` | Repair something |  |
| `exercises.meet-someone.what.options[3]` | Look at something that is new for both of you |  |
| `exercises.meet-someone.what.options[4]` | Something else |  |
| `exercises.meet-someone.ask-them.ask` | Write to this person now, or call. The app sends nothing, so do it in your messages. For example: "Do you feel like a walk on Sunday? I would like to talk about other things for once." |  |
| `exercises.meet-someone.if-it-comes-up.ask` | If the other person starts to talk about it, one sentence is enough: "Thank you, not today. Tell me about your week." |  |
| `exercises.meet-someone.meeting.ask` | You wanted to meet someone. Did you? |  |
| `exercises.meet-someone.talked-about.ask` | What did you talk about? |  |
| `exercises.meet-someone.next[0].when` | If it was good | If it was good: Go back to a good moment |
| `exercises.meet-someone.next[1].when` | If the two of you could go to a place that you avoid | If the two of you could go to a place that you avoid: Go back to a place I avoid |

## Exercise: Prepare one short answer (about 6 minutes, experiment)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.short-answer.title` | Prepare one short answer |  |
| `exercises.short-answer.line` | One sentence for a harsh remark, or for the question "Is it true that ...?" |  |
| `exercises.short-answer.aim` | To have something to say when you would otherwise explain too much, or say nothing. |  |
| `exercises.short-answer.before` | One sentence is enough for months. |  |
| `exercises.short-answer.why[0]` | Long explanations help little: in one experiment, people believed a bad story only a little less when there was a harmless explanation. In a school meeting that was filmed, one calm question was enough, and a mean remark was taken back. Nobody has tested what helps the person they talk about. So this exercise is an experiment: after three times you decide whether it stays. |  |
| `exercises.short-answer.for-what.ask` | What do you want to have an answer for? |  |
| `exercises.short-answer.for-what.options[0]` | A remark that sounds friendly, but hurts |  |
| `exercises.short-answer.for-what.options[1]` | The question "Is it true that ...?" |  |
| `exercises.short-answer.for-what.options[2]` | A harsh remark to my face |  |
| `exercises.short-answer.which.ask` | Which one sounds most like you? |  |
| `exercises.short-answer.which.options[0]` | "What do you mean by that?" |  |
| `exercises.short-answer.which.options[1]` | "How did you mean that?" |  |
| `exercises.short-answer.which.options[2]` | My own sentence |  |
| `exercises.short-answer.which.below` | Ask once, calmly. Then say nothing, and wait. |  |
| `exercises.short-answer.which.ask` | Which one sounds most like you? |  |
| `exercises.short-answer.which.options[0]` | "No." |  |
| `exercises.short-answer.which.options[1]` | "I do not talk about that." |  |
| `exercises.short-answer.which.options[2]` | "Ask the one who says so." |  |
| `exercises.short-answer.which.options[3]` | My own sentence |  |
| `exercises.short-answer.which.below` | If there is something true in it, do not lie. Then "I do not talk about that" is the right one. |  |
| `exercises.short-answer.which.ask` | Which one sounds most like you? |  |
| `exercises.short-answer.which.options[0]` | "So people say." |  |
| `exercises.short-answer.which.options[1]` | "I see it differently." |  |
| `exercises.short-answer.which.options[2]` | "That is your opinion." |  |
| `exercises.short-answer.which.options[3]` | My own sentence |  |
| `exercises.short-answer.which.below` | No attack, no long explanation. |  |
| `exercises.short-answer.answer.ask` | Write it the way you would say it. Ten words at most. |  |
| `exercises.short-answer.say-it.say[0]` | Say it aloud once, the way you usually talk. | after 0 seconds, for 15 |
| `exercises.short-answer.say-it.say[1]` | Now with a calm face. | after 15 seconds, for 15 |
| `exercises.short-answer.say-it.say[2]` | Now with a softer voice. | after 30 seconds, for 15 |
| `exercises.short-answer.say-it.say[3]` | Now slowly, and walk a few steps while you say it. | after 45 seconds, for 15 |
| `exercises.short-answer.after-it.ask` | And what do you do after it? |  |
| `exercises.short-answer.after-it.options[0]` | Say nothing more |  |
| `exercises.short-answer.after-it.options[1]` | Talk about something else |  |
| `exercises.short-answer.after-it.options[2]` | Go on with what I was doing |  |
| `exercises.short-answer.no-answer.ask` | If someone likes to see that it hurts, no answer is the best answer. Go on with what you were doing. |  |
| `exercises.short-answer.used.ask` | Have you used your short answer yet? |  |
| `exercises.short-answer.carried-on.ask` | Did you carry on with what you were doing? |  |
| `exercises.short-answer.carried-on.options[0]` | Yes |  |
| `exercises.short-answer.carried-on.options[1]` | No |  |
| `exercises.short-answer.next[0].when` | If you want to practise it | If you want to practise it: Harsh words in small doses |
| `exercises.short-answer.next[1].when` | If you know where you will need it | If you know where you will need it: What I will do when I see them |
| `exercises.short-answer.next[2].when` | If you have used it already, and it worked | If you have used it already, and it worked: A note for the next bad day |

## Exercise: Harsh words in small doses (about 10 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.small-doses.title` | Harsh words in small doses |  |
| `exercises.small-doses.line` | The phone says a harsh remark that you have written down, and you answer aloud and calmly. Mild ones first. |  |
| `exercises.small-doses.aim` | To practise your calm answer before you need it. |  |
| `exercises.small-doses.before` | Only on a good day, and not when you are tired or hungry. Once or twice a week is enough. Stop while it is going well. A good sign: you are annoyed instead of ashamed. |  |
| `exercises.small-doses.why[0]` | The first sting always comes. In one study it did not get weaker, however often people read the same insults. But the answer gets easier. The therapist Christine Padesky practises like this with people who are afraid of criticism, until they can answer calmly for several minutes. |  |
| `exercises.small-doses.remarks.ask` | Which remarks are you afraid of? The mildest one first. |  |
| `exercises.small-doses.remarks.hint` | In your own words. The app never makes one up. |  |
| `exercises.small-doses.answers.ask` | What is your calm answer to this remark? |  |
| `exercises.small-doses.answers.hint` | No attack, no long explanation. For example: So people say. I see it differently. That is your opinion. |  |
| `exercises.small-doses.sit-up.ask[0]` | Sit or stand up straight, and look ahead. A calm face, a soft voice, and take your time. | (the app shows a different one each time) |
| `exercises.small-doses.sit-up.ask[1]` | Sit up straight, and look ahead. Today you give the same answer every time, word for word. |  |
| `exercises.small-doses.sit-up.ask[2]` | Sit up straight, and look ahead. Imagine that you are standing in a shop, and other people are listening. |  |
| `exercises.small-doses.sit-up.ask[3]` | Sit up straight, and look ahead. Today you say nothing. You only look, calmly, and breathe out. |  |
| `exercises.small-doses.practice.ask` | Practising with harsh words |  |
| `exercises.small-doses.end.ask` | These words were for practice. They are covered again. |  |
| `exercises.small-doses.next[0].when` | If your voice was shaking | If your voice was shaking: Slow breathing |
| `exercises.small-doses.next[1].when` | If you know when you will see them | If you know when you will see them: What I will do when I see them |
| `exercises.small-doses.next[2].when` | If it went well | If it went well: Go back to a place I avoid |

## Exercise: When everyone goes quiet (about 6 minutes, experiment)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.everyone-goes-quiet.title` | When everyone goes quiet |  |
| `exercises.everyone-goes-quiet.line` | Imagine a room that goes quiet when you come in, and choose what you do in the next ten seconds. |  |
| `exercises.everyone-goes-quiet.aim` | To know what to do in that moment. |  |
| `exercises.everyone-goes-quiet.before` | The silence in your head is longer than a real one. Here it takes ten seconds. |  |
| `exercises.everyone-goes-quiet.why[0]` | Silence can mean many things, and you cannot know which. When you have something to do, you do not have to stand there and guess. No study says what helps in this moment. So this exercise is an experiment: after three times you decide whether it stays. |  |
| `exercises.everyone-goes-quiet.quiet.say[0][0]` | Close your eyes. You come into a shop. People are talking. | (the app shows a different one each time) |
| `exercises.everyone-goes-quiet.quiet.say[0][1]` | Close your eyes. You come to a party. People are talking. |  |
| `exercises.everyone-goes-quiet.quiet.say[0][2]` | Close your eyes. You come into a meeting. People are talking. |  |
| `exercises.everyone-goes-quiet.quiet.say[0][3]` | Close your eyes. You come to the family table. People are talking. |  |
| `exercises.everyone-goes-quiet.quiet.say[1]` | They see you, and it goes quiet. | after 10 seconds, for 10 |
| `exercises.everyone-goes-quiet.quiet.say[2]` | Nobody says anything. | after 20 seconds, for 10 |
| `exercises.everyone-goes-quiet.quiet.say[3]` | Stop. Open your eyes. | after 30 seconds, for 10 |
| `exercises.everyone-goes-quiet.body.ask` | What does your body want to do? |  |
| `exercises.everyone-goes-quiet.body.options[0]` | Leave |  |
| `exercises.everyone-goes-quiet.body.options[1]` | Explain |  |
| `exercises.everyone-goes-quiet.body.options[2]` | Make a joke |  |
| `exercises.everyone-goes-quiet.body.options[3]` | Stand still |  |
| `exercises.everyone-goes-quiet.body.options[4]` | Be extra friendly |  |
| `exercises.everyone-goes-quiet.could-mean.ask` | What else could the silence mean? Three quick guesses. |  |
| `exercises.everyone-goes-quiet.could-mean.hint` | One of them may be: They were talking about me. You do not have to decide. |  |
| `exercises.everyone-goes-quiet.ten-seconds.ask` | What do you do in the next ten seconds? |  |
| `exercises.everyone-goes-quiet.ten-seconds.options[0]` | Greet one person by name |  |
| `exercises.everyone-goes-quiet.ten-seconds.options[1]` | Ask an everyday question |  |
| `exercises.everyone-goes-quiet.ten-seconds.options[2]` | Get something |  |
| `exercises.everyone-goes-quiet.ten-seconds.options[3]` | Sit down |  |
| `exercises.everyone-goes-quiet.ten-seconds.options[4]` | Leave again, calmly |  |
| `exercises.everyone-goes-quiet.again.say[0]` | Close your eyes once more. You come in, and it goes quiet. | after 0 seconds, for 10 |
| `exercises.everyone-goes-quiet.again.say[1]` | Now do what you have chosen. | after 10 seconds, for 20 |
| `exercises.everyone-goes-quiet.again.say[2]` | Someone starts to talk again. What are you doing now? | after 30 seconds, for 20 |
| `exercises.everyone-goes-quiet.again.say[3]` | The room is loud again, and you are busy with something. | after 50 seconds, for 20 |
| `exercises.everyone-goes-quiet.again.say[4]` | Open your eyes. | after 70 seconds, for 10 |
| `exercises.everyone-goes-quiet.next[0].when` | If you know where it could happen | If you know where it could happen: What I will do when I see them |
| `exercises.everyone-goes-quiet.next[1].when` | If you would like to have something to say | If you would like to have something to say: Prepare one short answer |
| `exercises.everyone-goes-quiet.next[2].when` | If it hurt more than you thought | If it hurt more than you thought: An easy walk or bike ride |

## Exercise: What I will do when I see them (about 3 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.when-i-see-them.title` | What I will do when I see them |  |
| `exercises.when-i-see-them.line` | One sentence for the most likely difficult moment: "When they ..., I ..." |  |
| `exercises.when-i-see-them.aim` | To decide now, so that you do not have to decide then. |  |
| `exercises.when-i-see-them.why[0]` | A plan like "When this happens, I do that" helps people to do what they want to do. Many studies show this. Take the most likely moment, not the worst one. Mostly, nothing happens at all. |  |
| `exercises.when-i-see-them.plan.where.label` | Where and when will you see them? |  |
| `exercises.when-i-see-them.plan.when.label` | What is the most likely difficult moment? |  |
| `exercises.when-i-see-them.plan.when.begins` | When ... | (in front of the field) |
| `exercises.when-i-see-them.plan.when.example[0]` | they ask me about it | (the app shows a different one each time) |
| `exercises.when-i-see-them.plan.when.example[1]` | it goes quiet |  |
| `exercises.when-i-see-them.plan.when.example[2]` | someone says something harsh |  |
| `exercises.when-i-see-them.plan.when.example[3]` | I am on my way home |  |
| `exercises.when-i-see-them.plan.i.label` | What do you do then? |  |
| `exercises.when-i-see-them.plan.i.begins` | I ... | (in front of the field) |
| `exercises.when-i-see-them.plan.afterwards.label` | What small good thing do you do right afterwards? |  |
| `exercises.when-i-see-them.aloud.ask` | Read it aloud once. |  |
| `exercises.when-i-see-them.there.ask` | Have you seen them yet? |  |
| `exercises.when-i-see-them.happened.ask` | What happened? |  |
| `exercises.when-i-see-them.happened.options[0]` | About what I expected |  |
| `exercises.when-i-see-them.happened.options[1]` | Something else |  |
| `exercises.when-i-see-them.happened.options[2]` | Nothing at all |  |
| `exercises.when-i-see-them.next[0].when` | If you still have some time | If you still have some time: Prepare one short answer |
| `exercises.when-i-see-them.next[1].when` | If you are nervous now | If you are nervous now: Slow breathing |
| `exercises.when-i-see-them.next[2].when` | If it went well | For another day: If it went well: A note for the next bad day |

## Exercise: Go back to a place I avoid (about 10 minutes and a trip, goes deep)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.place-i-avoid.title` | Go back to a place I avoid |  |
| `exercises.place-i-avoid.line` | Choose the easiest thing that you gave up because of what people say, and do it again for a short time. |  |
| `exercises.place-i-avoid.time` | about 10 minutes and a trip |  |
| `exercises.place-i-avoid.aim` | To get back a piece of your life. |  |
| `exercises.place-i-avoid.before` | Where someone does you real harm, staying away is not a weakness. This exercise is not for such places. A bad day may follow, even if it goes well. |  |
| `exercises.place-i-avoid.ifHard` | Turn round. Halfway counts, too. Walk on slowly, and breathe out longer than in. | (shown before you start, and when you stop because it is too much) |
| `exercises.place-i-avoid.why[0]` | Staying away feels safe, but each time life gets a little smaller. Karen Horney describes this, and Christine Padesky sees it in people who are afraid of criticism. Ten minutes in an easy place are enough to begin. |  |
| `exercises.place-i-avoid.given-up.ask[0]` | Which places have you given up because of what people say? | (the app shows a different one each time) |
| `exercises.place-i-avoid.given-up.ask[1]` | Which people have you stopped seeing because of what is said? |  |
| `exercises.place-i-avoid.given-up.ask[2]` | What do you like doing, and no longer do because of what people say? |  |
| `exercises.place-i-avoid.given-up.ask[3]` | What can you do well, and no longer show because of what people say? |  |
| `exercises.place-i-avoid.easiest.ask` | Which one is the easiest? |  |
| `exercises.place-i-avoid.plan.when.label` | When will you do it? |  |
| `exercises.place-i-avoid.plan.what.label` | What do you want to do there? |  |
| `exercises.place-i-avoid.plan.long.label` | How long? |  |
| `exercises.place-i-avoid.plan.long.example` | Ten minutes are enough |  |
| `exercises.place-i-avoid.plan.if.label` | What do you say or do if something happens? |  |
| `exercises.place-i-avoid.expect.ask` | What do you think will happen? |  |
| `exercises.place-i-avoid.go.ask` | Now go and do it. Stay until you have done what you came for. |  |
| `exercises.place-i-avoid.go.question` | You had a plan for something that you gave up. Have you done it? | (on another day) |
| `exercises.place-i-avoid.happened.shows[0].label` | You expected: |  |
| `exercises.place-i-avoid.happened.ask` | And what really happened? |  |
| `exercises.place-i-avoid.back.ask` | You are back. Say today's date and what you are going to do next. Aloud, if you can. |  |
| `exercises.place-i-avoid.next[0].when` | If something was said there | If something was said there: Wait an hour first |
| `exercises.place-i-avoid.next[1].when` | If you are still tense | If you are still tense: An easy walk or bike ride |
| `exercises.place-i-avoid.next[2].when` | If it went well | If it went well: A note for the next bad day |

## Exercise: Tell it in three sentences (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.three-sentences.title` | Tell it in three sentences |  |
| `exercises.three-sentences.line` | What happened, how it was, and how your life went on. |  |
| `exercises.three-sentences.aim` | To have a short version that you can tell, and then talk about something else. |  |
| `exercises.three-sentences.before` | Take a memory that hurts less than before. It will feel too short. That is the idea. |  |
| `exercises.three-sentences.why[0]` | Telling an old story in full, again and again, can make it bigger. In one study, long writing about a separation even made it worse for people who go over things again and again. Three sentences are enough to be understood, and the last one leads back to your life. The exercise is new, and nobody has tested it. |  |
| `exercises.three-sentences.what-happened.ask` | What happened? One sentence. |  |
| `exercises.three-sentences.how-it-was.ask` | How was it for you? One sentence. |  |
| `exercises.three-sentences.went-on.ask[0]` | How did your life go on? One sentence. | (the app shows a different one each time) |
| `exercises.three-sentences.went-on.ask[1]` | What came into your life later that has nothing to do with it? |  |
| `exercises.three-sentences.went-on.ask[2]` | What have you learned to do since then? |  |
| `exercises.three-sentences.went-on.ask[3]` | Who has come into your life since then? |  |
| `exercises.three-sentences.went-on.ask[4]` | What did you do today that the people from back then know nothing about? |  |
| `exercises.three-sentences.aloud.ask` | Say it aloud, the way you would tell it on a walk. |  |
| `exercises.three-sentences.then.ask` | What do you talk about after that? |  |
| `exercises.three-sentences.then.begins` | And then I talk about ... | (already in the field) |
| `exercises.three-sentences.then.end` | It does not have to be perfect. Leave it like this. | (at the end, above the number) |
| `exercises.three-sentences.next[0].when` | If you have been alone with it | If you have been alone with it: Meet someone, talk about other things |
| `exercises.three-sentences.next[1].when` | If a place belongs to this memory | If a place belongs to this memory: Go back to a place I avoid |
| `exercises.three-sentences.next[2].when` | If it is enough now | If it is enough now: Go back to a good moment |

## Exercise: The same memory, weeks later (about 10 minutes, goes deep)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.weeks-later.title` | The same memory, weeks later |  |
| `exercises.weeks-later.line` | Tell an old memory again, from another side, and see what has changed. |  |
| `exercises.weeks-later.aim` | To see what has become smaller, and what still bothers you. |  |
| `exercises.weeks-later.before` | Only if you want to. Do not look at what you wrote the first time. |  |
| `exercises.weeks-later.ifHard` | Stop after one sentence. Look up, say today's date, and go outside or use your hands. | (shown before you start, and when you stop because it is too much) |
| `exercises.weeks-later.why[0]` | Freud called it working through. You come back to the same point, but each time from another side, until it loses its power. That is slow, and it is not the same as going over it again and again. |  |
| `exercises.weeks-later.again.ask[0]` | Tell it in three sentences, as the part of you that was hurt. | (the app shows a different one each time) |
| `exercises.weeks-later.again.ask[1]` | Tell it in three sentences, as the part of you that kept quiet. |  |
| `exercises.weeks-later.again.ask[2]` | Tell it in three sentences, as the part of you that wanted to hit back. |  |
| `exercises.weeks-later.again.ask[3]` | Tell it in three sentences, as the part of you that went home afterwards. |  |
| `exercises.weeks-later.again.ask[4]` | Tell it in three sentences, as someone who saw it and said nothing. |  |
| `exercises.weeks-later.changed.ask` | What has changed? What has become smaller? |  |
| `exercises.weeks-later.still.ask` | What still bothers you about it? |  |
| `exercises.weeks-later.today.ask` | Where do you meet the same thing in your life today? |  |
| `exercises.weeks-later.back.say[0]` | Say today's date and where you are. Aloud, if you can. | after 0 seconds, for 15 |
| `exercises.weeks-later.back.say[1]` | Look around. Find three things that you did not have back then. | after 15 seconds, for 25 |
| `exercises.weeks-later.back.say[2]` | What are you going to do next? Say it aloud. | after 40 seconds, for 20 |
| `exercises.weeks-later.next[0].when` | If you can go out now | If you can go out now: An easy walk or bike ride |
| `exercises.weeks-later.next[1].when` | If you have to stay in | If you have to stay in: Work with my hands |
| `exercises.weeks-later.next[2].when` | If it bothers you less than before | For another day: If it bothers you less than before: A note for the next bad day |

## Exercise: Go back to a good moment (about 7 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.good-moment.title` | Go back to a good moment |  |
| `exercises.good-moment.line` | One good moment, in detail: what you saw, how it came about, how you get another one. |  |
| `exercises.good-moment.aim` | To give something good as much room as something bad. |  |
| `exercises.good-moment.before` | It can be something very small. The first coffee counts. |  |
| `exercises.good-moment.why[0]` | Looking at a good moment in detail was part of a training that helped people whose thoughts go round in circles. For Melanie Klein, enjoying things and being grateful belong to people who find their peace again. |  |
| `exercises.good-moment.moment.ask[0]` | Which small good moment do you remember from the last few days? | (the app shows a different one each time) |
| `exercises.good-moment.moment.ask[1]` | When was someone kind to you, for no reason? |  |
| `exercises.good-moment.moment.ask[2]` | What did your hands do well lately? |  |
| `exercises.good-moment.moment.ask[3]` | When were you last in a place where nobody talks about anybody? |  |
| `exercises.good-moment.moment.ask[4]` | When did you last forget the whole thing for an hour? |  |
| `exercises.good-moment.inside.say[0]` | Close your eyes if you like. Go back into this moment. | after 0 seconds, for 15 |
| `exercises.good-moment.inside.say[1]` | What do you see? | after 15 seconds, for 25 |
| `exercises.good-moment.inside.say[2]` | What do you hear? | after 40 seconds, for 25 |
| `exercises.good-moment.inside.say[3]` | What do you smell, or taste? | after 65 seconds, for 20 |
| `exercises.good-moment.inside.say[4]` | What do your hands feel? | after 85 seconds, for 20 |
| `exercises.good-moment.inside.say[5]` | Stay there a little longer. | after 105 seconds, for 20 |
| `exercises.good-moment.how.ask` | How did it come about, and what did you do for it? |  |
| `exercises.good-moment.one-more-time.ask` | How could you have another moment like this in the next few days? |  |
| `exercises.good-moment.next[0].when` | If it is evening | If it is evening: Write a list for tomorrow |
| `exercises.good-moment.next[1].when` | If this moment was with someone | If this moment was with someone: Meet someone, talk about other things |
| `exercises.good-moment.next[2].when` | If you want to do something now | If you want to do something now: Work with my hands |

## Exercise: Write a list for tomorrow (about 5 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.list-for-tomorrow.title` | Write a list for tomorrow |  |
| `exercises.list-for-tomorrow.line` | Five minutes with pen and paper: what there is to do tomorrow and after that. |  |
| `exercises.list-for-tomorrow.aim` | To fall asleep sooner. |  |
| `exercises.list-for-tomorrow.before` | Take pen and paper. The best time is five minutes before you turn off the light. |  |
| `exercises.list-for-tomorrow.why[0]` | In a sleep laboratory, people who wrote such a list for five minutes fell asleep about nine minutes sooner than people who wrote down what they had already done. The longer the list, the sooner they slept. It was one night, with 57 healthy young people. |  |
| `exercises.list-for-tomorrow.writing.say[0]` | Write down everything you have to do tomorrow. Small things count, too. | after 0 seconds, for 60 |
| `exercises.list-for-tomorrow.writing.say[1]` | Now the days after tomorrow. Write it as exactly as you can: not "car", but "call the garage about the brakes". | after 60 seconds, for 60 |
| `exercises.list-for-tomorrow.writing.say[2]` | If the harsh words come up, turn them into a task with a day. For example: "Thursday: call M." Everything else can wait. | after 120 seconds, for 60 |
| `exercises.list-for-tomorrow.writing.say[3]` | Keep going. There is always one more thing. | after 180 seconds, for 60 |
| `exercises.list-for-tomorrow.writing.say[4]` | The last minute. Is there anything else? | after 240 seconds, for 60 |
| `exercises.list-for-tomorrow.put-away.ask` | Put the list away. Turn off the light. |  |
| `exercises.list-for-tomorrow.next[0].when` | If you cannot sleep | If you cannot sleep: A walk in my mind |
| `exercises.list-for-tomorrow.next[1].when` | If your shoulders are still tight | If your shoulders are still tight: Relax my muscles, one by one |

## Exercise: A note for the next bad day (about 3 minutes)

| Where in the code | On screen | With real values |
|---|---|---|
| `exercises.note-bad-day.title` | A note for the next bad day |  |
| `exercises.note-bad-day.line` | After a good step: two lines for the bad day that may follow. |  |
| `exercises.note-bad-day.aim` | So that a bad day does not feel as if it had all been for nothing. |  |
| `exercises.note-bad-day.before` | Only after a real step. A small one counts. |  |
| `exercises.note-bad-day.why[0]` | After a real step forward, the old feeling often comes back for a while. Karen Horney told her patients so beforehand. Each time it gets a little shorter and weaker. |  |
| `exercises.note-bad-day.did.ask` | What did you do? |  |
| `exercises.note-bad-day.did.hint` | For example: I stayed calm. I went there. I told it in three sentences. |  |
| `exercises.note-bad-day.tell-myself.ask[0]` | If tomorrow is a bad day, what would you like to tell yourself? | (the app shows a different one each time) |
| `exercises.note-bad-day.tell-myself.ask[1]` | How will you know that it is only a bad day? |  |
| `exercises.note-bad-day.tell-myself.ask[2]` | What can you do now that you could not do a year ago? |  |
| `exercises.note-bad-day.tell-myself.end` | The app keeps this. On your next bad day it stands at the top of the page "For bad days". | (at the end, above the number) |
| `exercises.note-bad-day.next[0].when` | If you want to end with something good | If you want to end with something good: Go back to a good moment |
| `exercises.note-bad-day.next[1].when` | If it is evening | If it is evening: Write a list for tomorrow |
| `exercises.note-bad-day.next[2].when` | If you can go out now | If you can go out now: An easy walk or bike ride |

## Texts to read

| Where in the code | On screen | With real values |
|---|---|---|
| `reading.two-ways-to-be-immune.title` | Two ways to be immune |  |
| `reading.two-ways-to-be-immune.text[0]` | There are two ways to be immune. One is to feel nothing. Karen Horney describes people who are proud that nobody can hurt them. Often these are people who hurt others. And for Melanie Klein, hardening your feelings is a step back, not a strength. |  |
| `reading.two-ways-to-be-immune.text[1]` | The other way is to be hit, to feel it, and to come back to yourself. For Klein this coming back is the sign of a strong person. |  |
| `reading.two-ways-to-be-immune.text[2]` | Seneca wrote: "The invulnerable is not that which is never struck, but that which is never wounded." This app asks for a little less: struck, stung, and soon back on your way. |  |
| `reading.hurt-twice.title` | Hurt twice |  |
| `reading.hurt-twice.text[0]` | Harsh words can hurt twice. First come the words. Then comes the shame that they could hurt you at all: "It should not have touched me." |  |
| `reading.hurt-twice.text[1]` | Karen Horney calls such sentences the tyranny of the should. They are orders that nobody can follow, because they never ask what was possible at the time. |  |
| `reading.hurt-twice.text[2]` | You do not have to win against the first hurt. But you can leave out the second one. |  |
| `reading.why-it-gets-in.title` | Why some words get in |  |
| `reading.why-it-gets-in.text[0]` | Some words are gone by the evening. Others stay for years. That depends less on how harsh they are than on what they meet in you. |  |
| `reading.why-it-gets-in.text[1]` | Karen Horney writes: if people already look down on themselves, one remark is enough, and they believe that others look down on them, too. Melanie Klein says that we take in something of the people around us, even of those we hate. And Jay Frankel, after Sándor Ferenczi, writes that people who feel helpless begin to see themselves through the eyes of the one who attacks them. |  |
| `reading.why-it-gets-in.text[2]` | So a new harsh word is often an old letter in a new envelope. That is why there are exercises for the letter, and others for the voice in you that accepts it. |  |
| `reading.where-the-voice-comes-from.title` | Where does the harsh voice come from? Five answers |  |
| `reading.where-the-voice-comes-from.text[0]` | Psychoanalysts do not agree about this. |  |
| `reading.where-the-voice-comes-from.text[1]` | Karen Horney: It is not your conscience. It is your own pride, and it gives you orders that nobody can follow. You can learn to tell the two apart. |  |
| `reading.where-the-voice-comes-from.text[2]` | Melanie Klein: It is a harsh figure inside you, made of a part of yourself and of your parents, as you took them in when you were small. It loses power when your trust in something good grows. |  |
| `reading.where-the-voice-comes-from.text[3]` | Sándor Ferenczi and Jay Frankel: It is the view of someone who attacked you. You took it over so that you would not be left alone. |  |
| `reading.where-the-voice-comes-from.text[4]` | Sigmund Freud, in 1927: The same strict voice can also comfort you. It does that in humour. Not everyone has this gift, he says. |  |
| `reading.where-the-voice-comes-from.text[5]` | Edna O'Shaughnessy: In some people it is a voice that only destroys. Then it does not help to work on it. It helps to turn away. |  |
| `reading.where-the-voice-comes-from.text[6]` | The app does not decide who is right. The exercises start from different answers, and you will notice which one fits you. |  |
| `reading.envy-and-projection.title` | Envy, jealousy and projection |  |
| `reading.envy-and-projection.text[0]` | Envy needs two people. One has something, and the other cannot bear it, and wants to take it away or to spoil it. Jealousy needs three: someone could take away the love that is mine. Melanie Klein makes this difference. And what you have made small, you do not have to envy any more. |  |
| `reading.envy-and-projection.text[1]` | Projection means that I see in someone else what I do not want to see in myself. Freud adds that it does not land just anywhere. It lands where there is something a little like it, and makes it very big. |  |
| `reading.envy-and-projection.text[2]` | So both can be true at once: something small in the sentence is yours, and most of it comes from somewhere else. From outside, nobody can know for sure. That is why the app always says "perhaps". |  |
| `reading.how-talk-spreads.title` | How talk spreads, and what turns it |  |
| `reading.how-talk-spreads.text[0]` | Most of this talk is about someone who is not there. One person says something harsh, a second one agrees, and then it becomes hard for the others to object. |  |
| `reading.how-talk-spreads.text[1]` | But listeners do not believe everything. In experiments they believed a story much more when several people knew it on their own, and hardly more when they only had it from each other. Talk that came from a rival counted for less. |  |
| `reading.how-talk-spreads.text[2]` | In school meetings that were filmed, three things turned the talk. Someone said something good before anyone had said something bad. Someone began to talk about another person. Or someone changed the subject. Then the talk mostly moved on. It did not stop. |  |
| `reading.how-talk-spreads.text[3]` | None of these studies asks what the person they talk about can do. What they show is how much of it happens without you. |  |
| `reading.repeating.title` | Remembering, repeating, working through |  |
| `reading.repeating.text[0]` | In 1914 Freud wrote: what has not been worked through does not come back as a memory. It comes back as something that is happening now. |  |
| `reading.repeating.text[1]` | To remember means: it was then. To repeat means: it is happening again, and I do not notice that it is old. |  |
| `reading.repeating.text[2]` | Working through is not the same as going over it again and again. You come back to the same point, but each time from another side, and something changes. It is slow. For Freud it is the part of the work that changes people most. Melanie Klein, too, comes back to the same point "over and over again", with other people and other moments, from today and from back then. |  |
| `reading.why-me.title` | "Why me?" and "What exactly?" |  |
| `reading.why-me.text[0]` | "Why me?" sounds like a question. But it usually ends in a rule: "I am like that", or "People are like that". Such rules keep a low mood going. |  |
| `reading.why-me.text[1]` | "What exactly happened?" leads to one moment. A moment has a beginning and an end, and after it there is a next step. |  |
| `reading.why-me.text[2]` | In a study with 121 people who were depressed, some were asked to practise this for at least six weeks, 15 to 30 minutes a day, with a trainer on the phone. After eight weeks they were less depressed than people with the usual care, and their thoughts went round in circles less than in people who had learned to relax. It helped more than relaxing only when it had become a habit. |  |
| `reading.changing-a-memory.title` | How an old memory can change |  |
| `reading.changing-a-memory.text[0]` | You do not have to forget an old memory, and what happened stays as it was. What can change is what it means. |  |
| `reading.changing-a-memory.text[1]` | The memory has kept the meaning it had then. What you have learned since has never got in. That is why people in this treatment first think it through, and then go back into the memory as the person they are today, and help. |  |
| `reading.changing-a-memory.text[2]` | In two small studies with people who were very afraid of being judged, old memories hurt less a week after one such session with a therapist. Done alone with a long booklet, it helped people who were depressed. With a short booklet there was no clear difference. |  |
| `reading.day-after.title` | The bad day after a good step |  |
| `reading.day-after.text[0]` | After a real step forward the old feeling often comes back, sometimes the very next day. It can feel as if everything had only been an illusion. |  |
| `reading.day-after.text[1]` | Karen Horney told her patients about such days beforehand, and called them growing pains. When people understand what is happening, she writes, they come out of it stronger, and each time it gets a little shorter and weaker. |  |
| `reading.day-after.text[2]` | So a bad day after a good one does not mean that you were wrong. |  |
| `reading.what-calms-anger.title` | What calms anger, and what does not |  |
| `reading.what-calms-anger.text[0]` | Hitting a pillow, shouting, running it off: on average, letting anger out does not make it smaller. Jogging even made it bigger. That is the result of 154 studies with more than 10,000 people. What helped was calming the body. |  |
| `reading.what-calms-anger.text[1]` | An easy walk is not the same as a run. In another study, 19 people with depression thought about something painful, and then walked for about 50 minutes. Their mood got better, in the town and even more in a park, although most of them still thought about it on the way. |  |
| `reading.first-sting.title` | Do harsh words get weaker? |  |
| `reading.first-sting.text[0]` | Not the first sting. In a laboratory, 79 women read the same insults again and again. The first answer of the brain did not get weaker. |  |
| `reading.first-sting.text[1]` | But the answer that you give can change. The therapist Christine Padesky practises harsh criticism with people, mild at first, until they can answer calmly for several minutes. She sees that shame often turns into annoyance. |  |
| `reading.first-sting.text[2]` | So this practice does not make you numb. It trains your answer. |  |
| `reading.thrown-back.quote` | So injuries of all kinds may by certain circumstances be thrown back and intercepted in mid-course, so that they may be done and yet not received. |  |
| `reading.thrown-back.from` | Seneca, On the Firmness of the Wise Person, chapter 7 |  |
| `reading.thrown-back.by` | Seneca | A few lines by Seneca |
| `reading.deservedly.quote` | Do these things befall me deservedly or undeservedly? If deservedly, it is not an insult, but a judicial sentence; if undeservedly, then he who does injustice ought to blush, not I. |  |
| `reading.deservedly.words` | befall: happen to |  |
| `reading.deservedly.from` | Seneca, On the Firmness of the Wise Person, chapter 16 |  |
| `reading.deservedly.by` | Seneca | A few lines by Seneca |
| `reading.envious.quote` | The envious man sickens at the sight of enjoyment. He is easy only in the misery of others. All endeavours therefore to satisfy an envious man are fruitless. |  |
| `reading.envious.from` | Crabb's English Synonyms, quoted by Melanie Klein, Envy and Gratitude, page 182 |  |
| `reading.envious.by` | George Crabb | A few lines by George Crabb |
| `reading.backbiter.quote` | for he always put “but” at the end, and follows it with another of greater blame than is the worth of the person. |  |
| `reading.backbiter.from` | Chaucer on people who praise in order to hurt, quoted by Melanie Klein, Envy and Gratitude, page 203 |  |
| `reading.backbiter.by` | Geoffrey Chaucer | A few lines by Geoffrey Chaucer |
| `reading.verdict.quote` | Self-accusations, by contrast, issue a condemnatory verdict by declaring the whole personality to be no good. And with this verdict they stop. |  |
| `reading.verdict.from` | Karen Horney, Neurosis and Human Growth, page 131 |  |
| `reading.verdict.by` | Karen Horney | A few lines by Karen Horney |
| `reading.longer-than-the-hurt.quote` | We all retain our anger longer than we feel our hurt. |  |
| `reading.longer-than-the-hurt.from` | Seneca, On Anger, book 3, chapter 27 |  |
| `reading.longer-than-the-hurt.by` | Seneca | A few lines by Seneca |
| `reading.self-esteem.quote` | It is a long and hard lesson for anybody to learn that others can neither hurt nor establish self-esteem. |  |
| `reading.self-esteem.from` | Karen Horney, Neurosis and Human Growth, page 136 |  |
| `reading.self-esteem.by` | Karen Horney | A few lines by Karen Horney |
| `reading.progress.quote` | It is a sign of progress when the same patient at a later period reverses his position and rather gives himself credit for not having been entirely crushed by the early circumstances. |  |
| `reading.progress.from` | Karen Horney, Neurosis and Human Growth, page 69 |  |
| `reading.progress.by` | Karen Horney | A few lines by Karen Horney |
| `reading.not-to-know.quote` | he thought that the kindest way to pardon each of them was not to know what his offence had been. |  |
| `reading.not-to-know.from` | Seneca about Caesar, who burned the letters, On Anger, book 2, chapter 23 |  |
| `reading.not-to-know.by` | Seneca | A few lines by Seneca |
| `reading.goodness.quote` | Hope and trust in the existence of goodness, as can be observed in everyday life, helps people through great adversity, and effectively counteracts persecution. |  |
| `reading.goodness.from` | Melanie Klein, Envy and Gratitude, page 194 |  |
| `reading.goodness.by` | Melanie Klein | A few lines by Melanie Klein |
| `reading.delay.quote` | The greatest remedy for anger is delay. |  |
| `reading.delay.from` | Seneca, On Anger, book 2, chapter 29 |  |
| `reading.delay.by` | Seneca | A few lines by Seneca |
| `reading.spiteful-tales.quote` | He who seeks to know what is said about him, who digs up spiteful tales even if they were told in secret, is himself the destroyer of his own peace of mind. |  |
| `reading.spiteful-tales.from` | Seneca, On Anger, book 3, chapter 11 |  |
| `reading.spiteful-tales.by` | Seneca | A few lines by Seneca |
| `reading.in-secret.quote` | The man who will tell you nothing save in secret hardly tells you anything at all. |  |
| `reading.in-secret.words` | save: except |  |
| `reading.in-secret.from` | Seneca, On Anger, book 2, chapter 29 |  |
| `reading.in-secret.by` | Seneca | A few lines by Seneca |
| `reading.laugh-first.quote` | no one is laughed at who begins by laughing at himself. |  |
| `reading.laugh-first.from` | Seneca, On the Firmness of the Wise Person, chapter 17 |  |
| `reading.laugh-first.by` | Seneca | A few lines by Seneca |
| `reading.childs-play.quote` | Look, this is the world that seems so dangerous. Child's play, just right for making a joke about it! |  |
| `reading.childs-play.from` | Sigmund Freud, Der Humor, 1927: this is what humour says to us |  |
| `reading.childs-play.by` | Sigmund Freud | A few lines by Sigmund Freud |
| `reading.spoil-the-fun.quote` | it is a sort of revenge to spoil a man's enjoyment of the insult he has offered to us. |  |
| `reading.spoil-the-fun.from` | Seneca, On the Firmness of the Wise Person, chapter 17 |  |
| `reading.spoil-the-fun.by` | Seneca | A few lines by Seneca |
| `reading.calm-face.quote` | let us make our countenance more composed than usual, our voice milder, our step slower. |  |
| `reading.calm-face.words` | countenance: face |  |
| `reading.calm-face.from` | Seneca, On Anger, book 3, chapter 13 |  |
| `reading.calm-face.by` | Seneca | A few lines by Seneca |
| `reading.prepared.quote` | The mind is strong enough to bear those evils for which it is prepared. |  |
| `reading.prepared.from` | Seneca, On Anger, book 3, chapter 37 |  |
| `reading.prepared.by` | Seneca | A few lines by Seneca |
| `reading.first-step.quote` | To have observed this squarely is not only actually all to his credit but could be a first step toward a gradual recognition of the forces compelling him to appease rather than to assert himself. |  |
| `reading.first-step.from` | Karen Horney about someone who gave in when he wanted to speak up, Neurosis and Human Growth, page 124 |  |
| `reading.first-step.by` | Karen Horney | A few lines by Karen Horney |
| `reading.shorter-each-time.quote` | Each time the meaning of a repercussion is understood by the patient he comes out of it stronger than before. The repercussions gradually become shorter and less intense. |  |
| `reading.shorter-each-time.words` | repercussion: here, the bad days after a step forward |  |
| `reading.shorter-each-time.from` | Karen Horney, Neurosis and Human Growth, page 362 |  |
| `reading.shorter-each-time.by` | Karen Horney | A few lines by Karen Horney |
| `reading.inner-security.quote` | However, the capacity to emerge from such depressive states, and to regain one's feeling of inner security, is in my view the criterion of a well developed personality. |  |
| `reading.inner-security.from` | Melanie Klein, Envy and Gratitude, page 196 |  |
| `reading.inner-security.by` | Melanie Klein | A few lines by Melanie Klein |

## About this app

| Where in the code | On screen | With real values |
|---|---|---|
| `about[0].heading` | Return to Sender |  |
| `about[0].text[0]` | Harsh words are like a letter. A letter that was sent has not yet been accepted. This app helps you to look at what was said, to keep what is yours, to send back what is not, and to go on with your own life. A short sting is allowed. |  |
| `about[1].heading` | What it does not do |  |
| `about[1].list[0]` | It never says that you only imagine it, or that you are too sensitive. |  |
| `about[1].list[1]` | It never says what something means. It asks, and a question may stay open. |  |
| `about[1].list[2]` | It never says what kind of person someone is. It keeps no list of people and does not count what they did. |  |
| `about[1].list[3]` | No exercise needs the others to understand you, to say sorry, or to stop. |  |
| `about[1].list[4]` | It sends nothing to anyone. What you write stays on this device. |  |
| `about[1].list[5]` | It does not remind you, and it does not count days. |  |
| `about[2].heading` | Where the exercises come from |  |
| `about[2].list[0]` | Psychoanalysis: Sigmund Freud, Sándor Ferenczi and Jay Frankel, Melanie Klein, Karen Horney |  |
| `about[2].list[1]` | Social psychology: Nicole Hess and Edward Hagen; Tim Hallett, Brent Harger and Donna Eder; David Chester and others |  |
| `about[2].list[2]` | Cognitive behavioural therapy: Jennifer Wild and David Clark; Edward Watkins and others; Christine Padesky |  |
| `about[2].list[3]` | The body: Marc Berman and others; Sophie Kjærvik and Brad Bushman |  |
| `about[2].list[4]` | Kindness to yourself, sleep, writing, philosophy: Allison Kelly and others; Michael Scullin and others; David Sbarra and others; Seneca |  |
| `about[2].list[5]` | Some exercises are new. They were made for this app out of these texts. |  |

## What's new

| Where in the code | On screen | With real values |
|---|---|---|
| `versions[0].title` | 1.0: The first version |  |
| `versions[0].points[0]` | Five paths, one for each moment, and a page for bad days. |  |
| `versions[0].points[1]` | 33 exercises. About half of them are for old memories. |  |
| `versions[0].points[2]` | You write an old memory down only once, in four short lines. |  |
| `versions[0].points[3]` | Harsh words that you write down are covered until you tap on them. |  |
| `versions[0].points[4]` | Everything stays on this device. Save a backup now and then. |  |

## Words that were already decided

These are the owner's choices (src/content/word-list.json). A test stops the words in the last column from coming back. The others in "Not" have their place somewhere, for example in the texts to read.

| Use | Not | Why | Stopped by the test |
|---|---|---|---|
| harsh words, what was said, a remark | slander, defamation, abuse | "Slander" is a word from the law, and it tells others what the app is about | slander, defamation, abuse |
| what people say | the talk, gossip, rumours | Clear at first reading. "Gossip" sounds harmless | the talk, gossip, rumours |
| an old memory | scene, event, trauma, wound | One thing has one name. "Trauma" decides something that the app cannot know | scene, trauma, wound |
| the harsh voice in me | inner critic, superego, old voice | The names of the approaches stand only in the short texts | inner critic, superego, old voice |
| your part, their part | guilt, fault, blame | "Fault" already contains a verdict. It only stands where I notice it in myself: "If all of it seems to be your fault" | guilt |
| the others, they, the one who said it | bullies, enemies, psychopaths, narcissists | No label for anybody, ever | bullies, enemies, psychopaths, narcissists |
| your younger self, your older self | your inner child, your adult self | People understand them at once | your inner child, your adult self |
| goes deep | intense, heavy, difficult | It says what the exercise does, not how bad it is | intense |
| something quiet | crisis, emergency, first aid | A bad day is a bad day, not an emergency | crisis, emergency, first aid |
| Perhaps not today | not allowed, locked, blocked | The app advises, and I decide | not allowed, locked, blocked |
| covered | hidden, locked, private | "Hidden" sounds as if I had something to hide | hidden, locked, private |
| it rests, resting | blocked, paused | The memory rests, and so do I | blocked, paused |
| put aside | archived, postponed | What I would do with a letter | archived, postponed |
| short answer | comeback, assertive defence | I do not want to win | comeback, assertive defence |
| a sting | trigger, attack, shock | A small word for something that passes | trigger, shock |
| the number | score, level, value | It is not an exam | score, level, value |
| signs | goals, results, progress | Signs are noticed, not reached | goals, results |
| practise | train, exercise (as a verb) | "Exercise" is already the name of something else here | train |
| take out, bring back | delete, deactivate, restore | For exercises. "Throw away" is for memories, and for a joke that makes me smaller | deactivate, restore |
| remember, notice | track, monitor, log | I live, I do not measure | track, monitor, log |
