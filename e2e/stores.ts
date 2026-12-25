// Made-up data for the browser checks, in the shape in which the app saves it. app.spec.ts runs this file once and reads what it prints.
// All words here are neutral. They are the words that the checks look for.
import * as act from '../src/data/actions';
import type { Store } from '../src/data/schema';
import { dueQuestions } from '../src/engine/questions';
import { at, choice, fresh, go, last, plus } from '../tests/samples';

export const MINE = { title: 'The summer party', place: 'In the garden', who: 'M and two others', said: 'My covered line one', worst: 'My covered line two' };
const LINES = { sentence: 'It says that I am in the way', mine: 'I came late', theirs: 'Perhaps they were tired', 'made-up': 'That everyone waited', 'still-to-do': choice('my-part', 'still-to-do', 0), stamp: choice('my-part', 'stamp', 0), stays: 'What stays with me is a good evening', 'true-before': 7, 'true-after': 4 };
const START = '2027-01-04 09:00';

/** Monday evening: one memory, sorted. */
function monday(): Store {
  const d = go(fresh(START), 'my-part', '2027-01-04 19:00', { path: 'old-memory', before: 5, after: 4, minutes: 12, newMemory: MINE.title, answers: LINES });
  return act.changeMemory(d.s, d.s.memories[0].id, () => MINE, d.now);
}
/** Tuesday evening: the exercise that goes deepest, and nothing after it. */
function tuesday(): Store {
  return go(monday(), 'another-ending', '2027-01-05 19:00', { path: 'old-memory', before: 5, after: 4, minutes: 32, answers: { 'know-now': ['I have friends today.'], 'feels-now': 'Further away', calm: choice('another-ending', 'calm', 0) } }).s;
}
/** Something in every corner of the app, on Tuesday evening, in the middle of an exercise. */
function everything(): Store {
  let s = go(monday(), 'answer-harsh-voice', '2027-01-05 10:00', { before: 4, after: 3, answers: { voice: 'My harsh voice line', letter: 'My letter line', sentences: ['You have no proof.', 'I got up again.'] } }).s;
  s = go(s, 'small-doses', '2027-01-05 11:00', { before: 3, after: 3, answers: { remarks: ['My mild remark', 'My harsher remark', 'My harshest remark'], answers: ['So people say.', 'I see it differently.', 'That is your opinion.'], practice: [{ label: 'Remarks you answered', text: '4' }, { label: 'How far you went', text: 'Remark 2 of 3' }] } }).s;
  s = go(s, 'note-bad-day', '2027-01-05 12:00', { before: 3, after: 3, answers: { did: 'I went there', 'tell-myself': 'It passes, as always' } }).s;
  s = act.setHelps(s, ['Go to the river', 'Music'], at('2027-01-05 13:00'));
  s = go(s, 'three-sentences', '2027-01-05 18:00', { memory: s.memories[0].id, before: 3, after: 3, answers: { 'what-happened': 'Someone said something.', 'how-it-was': 'It was hard.', 'went-on': 'I moved on.' } }).s;
  s = go(s, 'meet-someone', '2027-01-05 18:10', { before: 3, after: 3, answers: { who: 'A' } }).s;
  s = act.newMemory(s, { title: 'The bus stop' }, 'waiting', at('2027-01-05 18:30')).store;
  return go(s, 'what-exactly', '2027-01-05 18:40', { before: 4, answers: { moment: 'My moment line' }, until: 'said' }).s;
}
/** Two uses of an experiment, one of them left me worse. */
function twice(): Store {
  const one = go(fresh(START), 'everyone-goes-quiet', '2027-01-04 17:00', { before: 3, after: 4 }).s;
  return go(one, 'everyone-goes-quiet', '2027-01-05 17:00', { before: 3, after: 4 }).s;
}
/** A short answer that was used twice in real life. */
function used(): Store {
  let s = go(fresh(START), 'short-answer', '2027-01-04 19:00', { before: 3, after: 3, answers: { answer: 'So people say.' } }).s;
  for (const day of ['05', '12']) {
    const when = at(`2027-01-${day} 10:00`), q = dueQuestions(s, when).find((x) => x.kind === 'used')!;
    s = act.startSecondPart(act.answerQuestion(s, q, 'yes', when), last(s).partOf ?? last(s).id, when);
    s = act.closeOpen(act.setAnswer(s, 'carried-on', choice('short-answer', 'carried-on', 0), when), true, plus(when, 1));
  }
  return s;
}

console.log(JSON.stringify({ empty: fresh(START), monday: monday(), tuesday: tuesday(), everything: everything(), twice: twice(), used: used() }));
