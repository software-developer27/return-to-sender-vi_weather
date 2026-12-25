// Doing an exercise: which screens come, which version of a question, what goes along from earlier exercises, timers, breathing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISES, exerciseById } from '../src/content/exercises';
import { MAIN } from '../src/content/measures';
import { T } from '../src/content/texts';
import * as act from '../src/data/actions';
import { asText, askFor, askOf, endWords, filledIn, find, hintOf, isEmpty, isNothing, linesOf, secondsOf } from '../src/engine/exercise';
import { breathAt, clock, goOn, isRunning, leftMs, newTimer, pause } from '../src/engine/timer';
import { NOTHING, answer, at, choice, fresh, go, last, plus, question, sorted } from './samples';

const step = (id: string, s: string) => exerciseById(id)!.steps.find((x) => x.id === s)!;

test('every exercise can be done from start to end, also without answering anything', () => {
  for (const e of EXERCISES) {
    const d = go(fresh(), e.id, '2027-01-04 19:00');
    if (e.id === 'wait-an-hour') { assert.ok(d.s.hour, 'the hour runs'); continue; }
    assert.equal(d.s.open, null, `${e.id} comes to an end`);
    assert.equal(last(d.s).exerciseId, e.id);
    assert.equal(last(d.s).finished, true);
    assert.ok(d.seen.length >= 2 || e.id === 'walk-in-my-mind', `${e.id}: ${d.seen.join(', ')}`);
  }
});

test('the number comes before and after, except where the plan says so', () => {
  const screens = (id: string) => go(fresh(), id, '2027-01-04 19:00', { before: 3, after: 2 }).seen;
  assert.deepEqual(screens('slow-breathing'), ['before', 'breathe', 'after']);
  assert.deepEqual(screens('walk-in-my-mind'), ['which-route']);
  assert.deepEqual(screens('list-for-tomorrow'), ['before', 'writing', 'put-away']);
  assert.deepEqual(screens('put-aside'), ['before', 'drawer', 'title', 'instead']);
});

test('each time you do an exercise, it asks the next version; some versions are only for an old memory', () => {
  assert.equal(askFor('one', 5), 'one');
  assert.deepEqual([0, 1, 2, 3].map((n) => askFor(['a', 'b', 'c'], n)), ['a', 'b', 'c', 'a']);
  const stays = step('my-part', 'stays');
  assert.ok('ask' in stays);
  assert.deepEqual([askFor(stays.ask, 1, true), askFor(stays.ask, 1, false)], [question('my-part', 'stays', 1), question('my-part', 'stays', 0)]);
  let s = fresh();
  const asked: string[] = [];
  for (const day of ['04', '05', '06']) {
    s = go(s, 'what-i-managed', `2027-01-${day} 19:00`, { memory: s.memories[0]?.id, until: 'kept' }).s;
    const c = act.contextOf(s, at(`2027-01-${day} 19:00`))!;
    asked.push(`${askOf(step('what-i-managed', 'kept'), c)}${hintOf(step('what-i-managed', 'kept'), c) ? ' +hint' : ''}`);
    s = act.closeOpen(act.setAnswer(s, 'kept', 'x', at(`2027-01-${day} 19:01`)), true, at(`2027-01-${day} 19:02`));
  }
  assert.deepEqual(asked, [`${question('what-i-managed', 'kept', 0)} +hint`, question('what-i-managed', 'kept', 1), question('what-i-managed', 'kept', 2)]);
});

test('empty answers and "Nothing" are recognised, and any answer can be shown as text', () => {
  for (const v of [undefined, '', '  ', [], ['', ' '], [{ label: 'Me', text: '' }]]) assert.equal(isEmpty(v), true);
  for (const v of [0, 'x', ['', 'x'], [{ label: 'Me', text: 'x' }]]) assert.equal(isEmpty(v), false);
  assert.deepEqual([isEmpty('It says that I ', 'It says that I'), isEmpty('It says that I ...', 'It says that I'), isEmpty('It says that I am late', 'It says that I')], [true, true, false]);
  assert.deepEqual([isNothing(NOTHING), isNothing(`${NOTHING.toLowerCase()}.`), isNothing(`${NOTHING} new`)], [true, true, false]);
  assert.equal(asText([{ label: 'When?', text: 'today' }, { label: 'Where?', text: 'here' }]), 'When? today\nWhere? here');
});

test('steps that come only after an answer: my part, and the envelope', () => {
  const seen = (answers: Record<string, string>) => go(fresh(), 'my-part', '2027-01-04 19:00', { answers }).seen;
  assert.ok(!seen({ theirs: NOTHING, 'made-up': NOTHING }).includes('stamp'), 'nothing goes back, so there is no envelope');
  assert.ok(!seen({}).includes('stamp'));
  assert.ok(seen({ theirs: 'Perhaps envy', 'made-up': NOTHING }).includes('stamp'));
  assert.ok(seen({ 'still-to-do': choice('my-part', 'still-to-do', 1) }).includes('small-thing'));
  assert.ok(!seen({ 'still-to-do': choice('my-part', 'still-to-do', 0) }).includes('small-thing'));
});

test('the harsh voice: the last step depends on what it talks about, and on whether I have sentences', () => {
  const seen = (about: string, s = fresh()) => go(s, 'harsh-voice-fair', '2027-01-04 19:00', { answers: { about } }).seen;
  assert.ok(seen(choice('harsh-voice-fair', 'about', 0)).includes('small-step'));
  assert.ok(seen(choice('harsh-voice-fair', 'about', 1)).includes('no-answer'));
  const withCards = go(fresh(), 'answer-harsh-voice', '2027-01-03 19:00', { answers: { sentences: ['You have no proof.'] } }).s;
  assert.ok(seen(choice('harsh-voice-fair', 'about', 1), withCards).includes('answer-once'));
  assert.ok(!seen(choice('harsh-voice-fair', 'about', 1), withCards).includes('no-answer'));
});

test('answer the harsh voice: long the first time, short later, and after a week the app offers a new letter', () => {
  const first = go(fresh(), 'answer-harsh-voice', '2027-01-04 19:00', { answers: { letter: 'You have no proof. I got up again.', sentences: ['You have no proof.', ' ', 'I got up again.'] } });
  assert.deepEqual(first.seen, ['before', 'voice', 'true-before', 'strong', 'letter', 'sentences', 'read-aloud', 'true-after', 'during-the-day', 'after']);
  assert.deepEqual([first.s.sentences?.list, first.s.sentences?.day], [['You have no proof.', 'I got up again.'], '2027-01-04']);
  assert.equal(last(first.s).answers.find((a) => a.step === 'letter')?.covered, true);
  const second = go(first.s, 'answer-harsh-voice', '2027-01-06 19:00');
  assert.deepEqual(second.seen, ['before', 'strong', 'read-aloud', 'after']);
  const week = go(second.s, 'answer-harsh-voice', '2027-01-11 19:00', { answers: { keep: choice('answer-harsh-voice', 'keep', 1) }, until: 'letter' });
  assert.deepEqual(week.seen, ['before', 'strong', 'read-aloud', 'keep', 'voice', 'true-before', 'strong'], 'from step 1, and the number is not asked again');
  assert.equal(askOf(step('answer-harsh-voice', 'letter'), act.contextOf(week.s, week.now)!), question('answer-harsh-voice', 'letter', 1), 'a new letter has a new question');
  assert.deepEqual(go(second.s, 'answer-harsh-voice', '2027-01-11 19:00', { answers: { keep: choice('answer-harsh-voice', 'keep', 0) } }).seen, ['before', 'strong', 'read-aloud', 'keep', 'after']);
});

test('without a single sentence there are no cards to read', () => {
  const d = go(fresh(), 'answer-harsh-voice', '2027-01-04 19:00');
  assert.ok(!d.seen.includes('read-aloud'));
  assert.equal(d.s.sentences, null);
  assert.ok(go(d.s, 'answer-harsh-voice', '2027-01-05 19:00').seen.includes('letter'), 'so the next time it is long again');
});

test('one short answer: the choice fills the next field, and another choice changes it, but never what I wrote myself', () => {
  const harsh = (n: number) => choice('short-answer', 'which', n, 2), bare = (n: number) => harsh(n).replaceAll('"', '');
  let s = go(fresh(), 'short-answer', '2027-01-04 19:00', { before: 3, answers: { 'for-what': choice('short-answer', 'for-what', 2), which: harsh(0) }, until: 'answer' }).s;
  const now = at('2027-01-04 19:02'), field = () => filledIn(step('short-answer', 'answer'), act.contextOf(s, now)!)?.text ?? null;
  assert.equal(field(), bare(0));
  s = act.goBack(act.goOn(s, now), now);
  assert.equal(s.open?.answers.answer, bare(0), 'left as it was, it counts as my answer');
  s = act.setAnswer(act.goBack(s, now), 'which', harsh(1), now);
  assert.equal(s.open?.answers.answer, undefined);
  assert.equal(field(), bare(1));
  s = act.setAnswer(s, 'answer', 'Is that so?', now);
  s = act.setAnswer(s, 'which', harsh(2), now);
  assert.equal(s.open?.answers.answer, 'Is that so?');
  s = act.setAnswer(s, 'for-what', choice('short-answer', 'for-what', 1), now);
  assert.equal(s.open?.answers.which, undefined, 'the old choice does not belong to the new question');
});

test('answers go along with an old memory: what was said, my sentence, and what I found out', () => {
  const { s, id } = sorted();
  assert.equal(last(s).memory, id);
  const d = go(s, 'another-ending', '2027-01-05 19:00', { path: 'old-memory', before: 4, until: 'know-now' });
  assert.equal(d.s.open?.answers.sentence, 'It says that I am too loud', 'the sentence stands in the field already');
  const c = act.contextOf(d.s, d.now)!, show = (from: string) => find(from, c);
  assert.deepEqual([show('my-part/mine')?.value, show('my-part/theirs')?.value, show('my-part/made-up'), show('my-part/stays')?.value], ['I was late', 'Perhaps they were tired', null, 'What stays with me is a good evening'], '"Nothing" is not shown');
  assert.deepEqual(show('memory/said'), { value: 'Said: a harsh sentence', covered: true, here: false });
});

test('a question about "this sentence" shows the sentence; if it comes from an earlier exercise, it stays covered until I tap', () => {
  for (const e of EXERCISES) for (const x of e.steps) if (x.do === 'rate' && typeof x.ask === 'string' && /this sentence|the sentence/.test(x.ask)) assert.ok(x.shows?.length, `${e.id}/${x.id}`);
  const { s } = sorted(), on = (id: string, answers: Record<string, string>, st = s) => { const d = go(st, id, '2027-01-05 19:00', { path: id === 'another-ending' ? 'old-memory' : undefined, before: 4, answers, until: 'true-after' }); return act.contextOf(d.s, d.now)!; };
  assert.deepEqual(find('sentence', on('another-ending', {})), { value: 'It says that I am too loud', covered: true, here: false }, 'taken over, not changed');
  assert.deepEqual(find('sentence', on('another-ending', { sentence: 'It says that I am small' })), { value: 'It says that I am small', covered: true, here: true }, 'written just now');
});

test('answers go along in the same row of exercises, and not from another evening', () => {
  const heard = go(fresh(), 'who-really-knows', '2027-01-04 19:00', { path: 'just-heard', before: 5, after: 5, answers: { what: 'They say I left early' } });
  const soon = go(heard.s, 'my-part', plus(heard.now, 5), { path: 'just-heard', until: 'sentence' });
  assert.deepEqual(find('who-really-knows/what', act.contextOf(soon.s, soon.now)!), { value: 'They say I left early', covered: true, here: false });
  const nextDay = go(heard.s, 'my-part', '2027-01-05 19:00', { path: 'just-heard', until: 'sentence' });
  assert.equal(find('who-really-knows/what', act.contextOf(nextDay.s, nextDay.now)!), null);
});

test('three rounds: my own sentences are read in the third one, and one question changes each time', () => {
  const { s } = sorted(), rounds = step('another-ending', 'rounds');
  assert.ok(rounds.do === 'timer');
  const lines = (when: string, know: string[]) => { const d = go(s, 'another-ending', when, { path: 'old-memory', before: 4, answers: { 'know-now': know }, until: 'rounds' }); return linesOf(rounds, act.contextOf(d.s, d.now)!); };
  const two = lines('2027-01-05 19:00', ['I am not alone now.', '', 'I know who said it.']), listen = two.findIndex((l) => l.text.endsWith('Listen.'));
  assert.deepEqual(two.slice(listen + 1, listen + 3).map((l) => l.text), ['I am not alone now.', 'I know who said it.']);
  assert.equal(lines('2027-01-05 19:00', []).some((l) => l.text.includes('{')), false, 'without sentences this line is left out');
  assert.equal(secondsOf(lines('2027-01-05 19:00', ['a', 'b', 'c'])), 18 * 60);
  assert.deepEqual([1, 2, 3].map((r) => two.find((l) => l.round === r)?.at), [0, 240, 480]);
});

test('"Not yet. Two more minutes": two minutes, and the same question again', () => {
  const { s } = sorted();
  let d = go(s, 'another-ending', '2027-01-05 19:00', { path: 'old-memory', before: 4, answers: {}, until: 'calm' });
  let x = act.goOn(act.setAnswer(d.s, 'calm', choice('another-ending', 'calm', 1), d.now), d.now);
  assert.equal(x.open?.at, 'two-more');
  x = act.goOn(x, d.now);
  assert.deepEqual([x.open?.at, x.open?.answers.calm], ['calm', undefined]);
  x = act.goOn(act.setAnswer(x, 'calm', choice('another-ending', 'calm', 0), d.now), d.now);
  assert.equal(x.open?.at, 'feels-now');
});

test('small doses: my remarks have their own place, and the entry shows only how it went', () => {
  const answers = { remarks: ['mild', 'harsher', ''], practice: [{ label: 'Remarks you answered', text: '4' }, { label: 'How far you went', text: 'Remark 2 of 2' }] };
  const d = go(fresh(), 'small-doses', '2027-01-04 19:00', { before: 3, after: 3, answers });
  assert.deepEqual(d.seen, ['before', 'remarks', 'answers', 'sit-up', 'practice', 'end', 'after']);
  assert.deepEqual(d.s.remarks?.list.map((r) => r.text), ['mild', 'harsher']);
  assert.deepEqual(last(d.s).answers.map((a) => a.step), ['practice'], 'no harsh words in the entry');
  const again = go(d.s, 'small-doses', '2027-01-06 19:00', { before: 3 });
  assert.deepEqual(again.seen.slice(0, 3), ['before', 'start: remarks', 'sit-up']);
  const change = go(d.s, 'small-doses', '2027-01-06 19:00', { before: 3, gate: (g, s, now) => (g.kind === 'remarks' ? act.changeRemarks(s, now) : act.passGate(s, g.kind, now)), until: 'sit-up' });
  assert.deepEqual(change.seen, ['before', 'start: remarks', 'remarks', 'answers']);
  assert.ok(!go(fresh(), 'small-doses', '2027-01-04 19:00', { before: 3 }).seen.includes('practice'), 'without remarks there is nothing to practise');
});

test('jobs for a bad day: asked until there are three, and never on a bad day', () => {
  const first = go(fresh(), 'work-with-hands', '2027-01-04 19:00', { answers: { jobs: ['Oil the chain', 'Sort the nails', 'Clean a window'] } });
  assert.ok(first.seen.includes('jobs'));
  assert.equal(first.s.jobs?.list.length, 3);
  assert.ok(!go(first.s, 'work-with-hands', '2027-01-05 19:00').seen.includes('jobs'));
  const bad = act.beginBadDay(fresh(), at('2027-01-04 19:00'));
  assert.ok(!go(bad, 'work-with-hands', '2027-01-04 19:01').seen.includes('jobs'));
  assert.deepEqual(go(bad, 'good-moment', '2027-01-04 19:01', { before: 5, after: 4 }).seen, ['before', 'moment', 'inside', 'after'], 'two of its questions are left out');
  assert.ok(!go(bad, 'easy-walk', '2027-01-04 19:01').seen.includes('on-the-way'));
});

test('something in real life: the exercise ends before it, and "How did it go?" opens the rest', () => {
  const plan = go(fresh(), 'place-i-avoid', '2027-01-04 15:00', { before: 4, after: 4, answers: { 'given-up': ['The library', 'The market'], easiest: 'The library', expect: 'They will look at me' } });
  assert.deepEqual(plan.seen, ['before', 'given-up', 'easiest', 'plan', 'expect', 'go', 'after']);
  const s = act.startSecondPart(plan.s, last(plan.s).id, at('2027-01-06 17:00')), c = act.contextOf(s, at('2027-01-06 17:00'))!;
  assert.deepEqual(find('expect', c)?.value, 'They will look at me');
  assert.equal(s.open?.at, 'happened');
  const x = act.goOn(act.goOn(act.setAnswer(s, 'happened', 'Nobody looked', c.now), c.now), c.now);
  assert.equal(x.open, null, 'no number the second time');
  assert.deepEqual([last(x).partOf, last(x).answers.map((a) => a.step)], [last(plan.s).id, ['happened']]);
  const atOnce = go(fresh(), 'place-i-avoid', '2027-01-04 15:00', { answers: { 'given-up': ['The library'], go: T.steps.outsideAnswer } });
  assert.ok(atOnce.seen.includes('happened') && atOnce.seen.includes('back'), 'it can also be done at once');
});

test('words at the end: only if the last step has an answer', () => {
  const end = (how: object) => { const d = go(fresh(), 'too-late-answer', '2027-01-04 19:00', { ...how, until: 'after' }); return endWords(act.contextOf(d.s, d.now)!); };
  assert.equal(end({ answers: { keep: 'So people say.' } }), exerciseById('too-late-answer')!.steps.at(-1)!.end);
  assert.equal(end({}), null);
});

test('an exercise: saved as you go, finished as one entry, with the question next to each answer', () => {
  const d = go(fresh(), 'what-exactly', '2027-01-04 19:00', { before: 6, after: 4, answers: { moment: ' At the door ', exactly: '   ', said: 'You again', steps: ['I came in', '', ' She turned '], next: NOTHING, practical: choice('what-exactly', 'practical', 0) } });
  const ask = (x: string) => question('what-exactly', x);
  assert.deepEqual(last(d.s).answers, [
    { step: 'moment', ask: ask('moment'), value: 'At the door' },
    { step: 'said', ask: ask('said'), value: 'You again', covered: true },
    { step: 'steps', ask: ask('steps'), value: ['I came in', 'She turned'] },
    { step: 'next', ask: ask('next'), value: NOTHING, tap: true },
    { step: 'practical', ask: ask('practical'), value: choice('what-exactly', 'practical', 0), tap: true },
  ]);
  assert.deepEqual([last(d.s).before, last(d.s).after], [{ [MAIN.id]: 6 }, { [MAIN.id]: 4 }]);
  assert.equal(answer(d.s, 'moment'), 'At the door');
});

test('timers: pause and go on, and right again after the phone slept', () => {
  const t0 = 1_000_000;
  let t = newTimer('x', 180_000);
  assert.equal(isRunning(t), false);
  t = goOn(t, t0);
  assert.equal(leftMs(t, t0 + 60_000), 120_000);
  t = pause(t, t0 + 60_000);
  assert.equal(leftMs(t, t0 + 999_999), 120_000);
  t = goOn(t, t0 + 1_000_000);
  assert.equal(leftMs(t, t0 + 1_500_000), 0, 'slept past the end');
  assert.deepEqual([clock(0), clock(59_001), clock(245_000)], ['0:00', '1:00', '4:05']);
});

test('breathing: in, hold, out, and from the start again', () => {
  const part = (s: number) => breathAt(s * 1000, 4, 2, 6);
  assert.deepEqual([0, 3.9, 4, 5.9, 6, 11.9, 12].map((s) => part(s).part), ['in', 'in', 'hold', 'hold', 'out', 'out', 'in']);
  assert.ok(part(0).size < 0.01 && part(5).size === 1 && part(11.99).size < 0.01);
  assert.equal(breathAt(4000, 4, 0, 6).part, 'out');
});
