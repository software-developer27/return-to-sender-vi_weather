// The rules of the build plan, one after the other: the day that begins at four, bad days, "Perhaps not today", rest, the hour,
// questions when I open the app, the experiments, the look back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exerciseById } from '../src/content/exercises';
import { MAIN } from '../src/content/measures';
import { T } from '../src/content/texts';
import * as act from '../src/data/actions';
import { appDay, isoLocal } from '../src/data/dates';
import type { Store } from '../src/data/schema';
import { nothingFitted, openedLessOften } from '../src/data/stats';
import { badDayNow } from '../src/engine/badDay';
import { howItWent, toDecide } from '../src/engine/experiments';
import { groups, memoryById, openMemory, sortedOn, stands } from '../src/engine/memories';
import { dueQuestions, questionNow, type Question } from '../src/engine/questions';
import { at, choice, fresh, go, last, plus, sorted, walk } from './samples';

const reason = (d: { gates: { kind: string }[] }) => d.gates.flatMap((g) => (g.kind === 'not today' ? [(g as unknown as { reason: string }).reason] : []));
const kinds = (s: Store, when: string) => dueQuestions(s, at(when)).map((q) => q.kind);
const question = <K extends Question['kind']>(s: Store, when: string, kind: K) => dueQuestions(s, at(when)).find((q) => q.kind === kind) as Extract<Question, { kind: K }>;
const onceMore = (s: Store, when: string, n: number | null) => act.answerOnceMore(s, question(s, when, 'once more'), n, at(when));

test('rule 1: a day begins at four in the morning', () => {
  assert.equal(appDay(at('2027-01-05 03:59')), '2027-01-04');
  assert.equal(appDay(at('2027-01-05 04:00')), '2027-01-05');
  assert.equal(appDay(at('2027-03-28 03:30')), '2027-03-27', 'also in the night of the clock change');
  assert.equal(appDay(at('2027-03-28 04:30')), '2027-03-28');
});

test('rules 2 to 4: a number of 7 or more makes it a bad day, before, after, and once more on another day', () => {
  const before = go(fresh(), 'my-part', '2027-01-04 19:00', { before: 8 });
  assert.deepEqual(before.seen, ['before'], 'the exercise does not start');
  assert.equal(before.s.entries.length, 0);
  assert.equal(badDayNow(before.s, before.now)?.because, 'number');
  const quiet = go(fresh(), 'slow-breathing', '2027-01-04 19:00', { before: 8, after: 6 });
  assert.deepEqual(quiet.seen, ['before', 'breathe', 'after'], 'a quiet exercise goes on first');
  assert.ok(badDayNow(quiet.s, quiet.now), 'and then it is a bad day, whatever the number after it is');
  const after = go(fresh(), 'what-exactly', '2027-01-04 19:00', { before: 5, after: 7, answers: { moment: 'x' } });
  assert.ok(badDayNow(after.s, after.now));
  assert.equal(after.s.entries.length, 1, 'the exercise is saved');
  assert.equal(badDayNow(go(fresh(), 'what-exactly', '2027-01-04 19:00', { before: 6, after: 6 }).s, at('2027-01-04 19:10')), null);
});

test('rule 3: on a bad day a skipped number is not asked again, and nothing that was open is lost', () => {
  let s = act.beginBadDay(fresh(), at('2027-01-04 18:00'));
  const first = go(s, 'slow-breathing', '2027-01-04 18:01');
  assert.deepEqual(first.seen, ['before', 'breathe'], 'skipped before: it does not come after it either');
  assert.deepEqual(go(first.s, 'easy-walk', '2027-01-04 18:10').seen, ['pace', 'walk']);
  s = go(fresh(), 'what-exactly', '2027-01-04 17:00', { before: 5, answers: { moment: 'At the door' }, until: 'said' }).s;
  s = act.beginBadDay(s, at('2027-01-04 18:00'));
  s = go(s, 'slow-breathing', '2027-01-04 18:01').s;
  assert.deepEqual([s.open, s.parked?.exerciseId, s.entries.length], [null, 'what-exactly', 1]);
  s = act.endBadDay(s, at('2027-01-04 19:00'));
  assert.deepEqual([s.open?.exerciseId, s.open?.at, s.open?.answers.moment, s.parked], ['what-exactly', 'said', 'At the door', null], '"It is better now" brings everything back');
});

test('another exercise saves the one I am in the middle of, but only when it really begins', () => {
  const now = at('2027-01-04 18:00'), half = go(fresh(), 'what-exactly', now, { before: 5, answers: { moment: 'At the door' }, until: 'said' }).s;
  const breathing = exerciseById('slow-breathing')!, later = plus(now, 30);
  const asked = act.startExercise(half, breathing, later);
  assert.deepEqual([asked.open?.at, asked.entries.length], ['before', 0]);
  assert.deepEqual([act.dropOpen(asked, later).open?.exerciseId, act.dropOpen(asked, later).open?.answers.moment], ['what-exactly', 'At the door'], 'I turned back at the number');
  const bad = act.goOn(act.setRating(act.startExercise(half, exerciseById('my-part')!, later), 'before', MAIN.id, 8, later), later);
  assert.deepEqual([bad.open, act.endBadDay(bad, plus(later, 5)).open?.exerciseId], [null, 'what-exactly'], 'it did not start, because today is a bad day');
  const begun = act.goOn(act.setRating(asked, 'before', MAIN.id, 4, later), later);
  assert.deepEqual([begun.open?.exerciseId, begun.open?.at, begun.parked, last(begun).exerciseId, last(begun).finished], ['slow-breathing', 'breathe', null, 'what-exactly', false]);
});

test('rule 4: a bad day ends with "It is better now" or at four; the last number then no longer counts', () => {
  const s = go(fresh(), 'my-part', '2027-01-04 23:00', { before: 9 }).s;
  assert.ok(badDayNow(s, at('2027-01-05 03:59')));
  assert.equal(badDayNow(s, at('2027-01-05 04:00')), null);
  const better = act.endBadDay(s, at('2027-01-04 23:02'));
  assert.equal(badDayNow(better, at('2027-01-04 23:03')), null);
  assert.deepEqual(go(better, 'slow-breathing', '2027-01-04 23:03').seen[0], 'before', 'the number is asked, the 9 is not taken over');
  assert.ok(badDayNow(go(better, 'slow-breathing', '2027-01-04 23:03', { before: 8 }).s, at('2027-01-04 23:10')), 'and a new 8 makes it a bad day again');
});

test('rule 5: one old memory in one evening', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  const other = act.newMemory(s, { title: 'The bus stop', said: 'x' }, 'waiting', at('2027-01-03 10:00'));
  assert.deepEqual(reason(go(other.store, 'across-the-street', '2027-01-05 19:00', { memory: other.id })), [], 'on another day it is fine');
  const today = act.changeMemory({ ...other.store, evening: null }, id, () => ({ state: 'waiting' }), at('2027-01-04 19:30'));
  assert.deepEqual(reason(go(today, 'across-the-street', '2027-01-04 20:00', { memory: other.id })), ['secondMemory']);
  assert.deepEqual(reason(go({ ...today }, 'across-the-street', '2027-01-04 20:00', { memory: id })), [], 'the same memory again is no problem');
  const asked = go(today, 'across-the-street', '2027-01-04 20:00', { newMemory: 'A third one' });
  assert.deepEqual(asked.gates.map((g) => g.kind), ['which', 'not today', 'lines', 'saved'], 'the app says so before I write the four lines');
});

test('rule 6: only one memory is open on the main path', () => {
  const { s, id } = sorted();
  const other = act.newMemory(s, { title: 'The bus stop' }, 'waiting', at('2027-01-05 10:00'));
  const x = act.workOn(other.store, other.id, at('2027-01-05 10:01'));
  assert.equal(openMemory(x, '2027-01-05')?.id, other.id);
  assert.equal(memoryById(x, id)?.state, 'waiting', 'the other one waits');
  assert.deepEqual(x.paths['old-memory'].done, [], 'a new walk begins');
  assert.equal(act.workOn(x, id, at('2027-01-06 10:00')).paths['old-memory'].from, 2, 'and a sorted memory starts with part 3');
});

test('rule 7: one exercise a day that goes deep; the trip counts on the day when I go, not when I plan it', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  const first = go(s, 'another-ending', '2027-01-05 19:00', { path: 'old-memory', before: 4, after: 4 }).s;
  assert.deepEqual(reason(go(first, 'whose-eyes', '2027-01-05 20:00', { memory: id })), ['secondDeep']);
  assert.deepEqual(reason(go(first, 'whose-eyes', '2027-01-06 20:00', { memory: id })), []);
  assert.deepEqual(reason(go(first, 'place-i-avoid', '2027-01-05 20:00')), [], 'planning does not go deep');
  const trip = go(fresh(), 'place-i-avoid', '2027-01-05 10:00', { answers: { 'given-up': ['x'] } }).s;
  const with1 = act.newMemory(trip, { title: 'T', said: 'x' }, 'waiting', at('2027-01-04 10:00'));
  assert.deepEqual(reason(go(with1.store, 'whose-eyes', '2027-01-05 20:00', { memory: with1.id })), [], 'only planned');
  const went = act.closeOpen(act.startSecondPart(with1.store, last(trip).id, at('2027-01-06 15:00')), true, at('2027-01-06 15:05'));
  assert.deepEqual(reason(go(went, 'whose-eyes', '2027-01-06 20:00', { memory: with1.id })), ['secondDeep']);
});

test('rule 8: not late, from ten in the evening to four in the morning', () => {
  const { s, id } = sorted('2027-01-01 19:00');
  const at22 = (t: string, ex = 'whose-eyes') => reason(go(s, ex, t, { memory: id }));
  assert.deepEqual([at22('2027-01-05 21:59'), at22('2027-01-05 22:00'), at22('2027-01-06 03:00'), at22('2027-01-06 04:00')], [[], ['late'], ['late'], []]);
  assert.deepEqual(at22('2027-01-05 23:00', 'across-the-street'), [], 'only exercises that go deep');
  assert.deepEqual(reason(go(s, 'place-i-avoid', '2027-01-05 23:00')), [], 'only with an old memory');
});

test('rule 9: time in between', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  const ending = go(s, 'another-ending', '2027-01-05 19:00', { path: 'old-memory', before: 4, after: 3 }).s;
  const again = (t: string) => reason(go(ending, 'another-ending', t, { path: 'old-memory', before: 4 }));
  assert.deepEqual([again('2027-01-11 19:00'), again('2027-01-12 19:00')], [['soonMemory'], []]);
  const eyes = go(s, 'whose-eyes', '2027-01-05 19:00', { memory: id }).s, other = act.newMemory(eyes, { title: 'Other', said: 'x' }, 'waiting', at('2027-01-06 10:00'));
  assert.deepEqual(reason(go(other.store, 'whose-eyes', '2027-01-10 19:00', { memory: other.id })), ['soonEyes'], 'once a week, with any memory');
  const later = (t: string) => reason(go(s, 'weeks-later', t, { memory: id }));
  assert.deepEqual([later('2027-01-24 19:00'), later('2027-01-25 19:00')], [['soonWeeks'], []]);
});

test('if several reasons are true, the app names only the first one', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  const x = act.letRest(go(s, 'another-ending', '2027-01-05 21:00', { path: 'old-memory', before: 4, after: 4 }).s, id, at('2027-01-05 21:40'));
  assert.deepEqual(reason(go(x, 'whose-eyes', '2027-01-05 22:30', { memory: id })), ['resting']);
});

test('rule 10: the number once more on another day; if it is higher, the memory rests for two weeks', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  const x = go(s, 'another-ending', '2027-01-05 19:00', { path: 'old-memory', before: 4, after: 6 }).s;
  assert.ok(!kinds(x, '2027-01-06 03:00').includes('once more'), 'the night still belongs to the evening');
  assert.equal(question(x, '2027-01-06 08:00', 'once more').day, '2027-01-05');
  assert.ok(kinds(x, '2027-01-19 08:00').includes('once more') && !kinds(x, '2027-01-20 08:00').includes('once more'), 'at the latest after 14 days');
  const higher = onceMore(x, '2027-01-06 08:00', 5);
  assert.deepEqual([higher.higher, higher.until, stands(memoryById(higher.store, id)!, '2027-01-06')], ['memory', '2027-01-20', 'resting']);
  assert.deepEqual([stands(memoryById(higher.store, id)!, '2027-01-19'), stands(memoryById(higher.store, id)!, '2027-01-20')], ['resting', 'waiting'], 'the rest ends by itself');
  assert.deepEqual(reason(go(higher.store, 'across-the-street', '2027-01-07 19:00', { memory: id })), ['restingWorse']);
  assert.equal(openMemory(act.workOn(higher.store, id, at('2027-01-07 19:00')), '2027-01-07')?.id, id, '"Work on this memory" on its page is the way past');
  assert.ok(!kinds(higher.store, '2027-01-07 08:00').includes('once more'), 'once is enough');
  const lower = onceMore(x, '2027-01-06 08:00', 4);
  assert.deepEqual([lower.higher, memoryById(lower.store, id)?.state], [null, 'open'], 'not higher than before the exercise');
  assert.equal(memoryById(onceMore(x, '2027-01-06 08:00', null).store, id)?.state, 'open', 'skipped');
  assert.ok(badDayNow(onceMore(x, '2027-01-06 08:00', 7).store, at('2027-01-06 08:01')), 'from 7 up it is a bad day');
});

test('rule 11: the third day with the same memory, and it still hurts as much', () => {
  const { s, id } = sorted('2027-01-04 19:00'); // first number of the first day: 5
  const two = go(s, 'across-the-street', '2027-01-05 19:00', { path: 'old-memory', before: 5, after: 4 }).s;
  assert.deepEqual(memoryById(two, id)?.days, ['2027-01-04', '2027-01-05']);
  const third = (n: number) => go(two, 'across-the-street', '2027-01-06 19:00', { path: 'old-memory', before: n }).gates;
  assert.deepEqual(third(5), [{ kind: 'third day', nth: 3 }]);
  assert.deepEqual(third(4), []);
  const calm = go(two, 'slow-breathing', '2027-01-06 18:50', { path: 'old-memory', before: 6, after: 4 });
  assert.deepEqual(go(calm.s, 'across-the-street', plus(calm.now, 2), { path: 'old-memory' }).gates, [{ kind: 'third day', nth: 3 }], 'the first number of the evening counts');
});

test('rules 14 and 15: harsh words only with 4 or lower; a skipped number is asked about once', () => {
  const five = go(fresh(), 'small-doses', '2027-01-04 19:00', { before: 5, gate: (_, s) => ({ ...s, open: null }) });
  assert.deepEqual(five.gates, [{ kind: 'above four', onPath: false }]);
  assert.deepEqual(go(fresh(), 'small-doses', '2027-01-04 19:00', { before: 4 }).gates, []);
  assert.deepEqual(go(fresh(), 'everyone-goes-quiet', '2027-01-04 19:00', { path: 'ready-next-time', before: 5, gate: (_, s) => ({ ...s, open: null }) }).gates, [{ kind: 'above four', onPath: true }], 'on the path the whole part waits');
  assert.deepEqual(go(fresh(), 'everyone-goes-quiet', '2027-01-04 19:00', { before: 5 }).gates, []);
  assert.deepEqual(go(fresh(), 'small-doses', '2027-01-04 19:00', {}).gates.map((g) => g.kind), ['good day']);
  const { s, id } = sorted('2027-01-01 19:00');
  assert.deepEqual(go(s, 'whose-eyes', '2027-01-04 19:00', { memory: id }).gates.map((g) => g.kind), ['good day', 'which']);
  assert.deepEqual(go(fresh(), 'what-exactly', '2027-01-04 19:00').gates, []);
});

test('rule 16: the hour. It runs on its own, one at a time, and after a day the box goes away', () => {
  const begin = go(fresh(), 'wait-an-hour', '2027-01-04 17:38', { before: 6, answers: { want: 'Call A.', hour: 'Go out' }, minutes: 2 });
  assert.equal(begin.s.open, null, 'it does not count as "where you stopped"');
  assert.equal(begin.s.hour?.endsAt, at('2027-01-04 18:40').getTime());
  const walked = go(begin.s, 'easy-walk', '2027-01-04 17:41', { minutes: 30 }).s;
  assert.ok(walked.hour, 'other exercises are possible in between');
  const over = act.resumeHour(walked, at('2027-01-04 18:45'), true);
  assert.deepEqual([over.open?.at, over.open?.answers.want, over.hour], ['still', 'Call A.', null]);
  const done = walk(over, at('2027-01-04 18:45'), at('2027-01-04 18:46'), { after: 3, answers: { still: 'No, not any more' } }).s;
  assert.deepEqual([last(done).exerciseId, last(done).after[MAIN.id], last(done).answers.map((a) => a.step)], ['wait-an-hour', 3, ['want', 'hour', 'still']], 'the number after it comes after the hour');
  const second = go(begin.s, 'wait-an-hour', '2027-01-04 18:00', { answers: { want: 'Write to B.' } }).s;
  assert.deepEqual([second.hour?.open.answers.want, second.entries.map((e) => e.answers[0].value)], ['Write to B.', ['Call A.']], 'the line of the old one stays in My entries');
  assert.ok(act.lookAfter(begin.s, at('2027-01-05 17:39')).hour);
  const later = act.lookAfter(begin.s, at('2027-01-05 17:41'));
  assert.deepEqual([later.hour, later.entries.length, later.entries[0].at], [null, 1, isoLocal(at('2027-01-04 18:40'))]);
});

test('resuming the hour does not lose the exercise I am in the middle of', () => {
  let s = go(fresh(), 'wait-an-hour', '2027-01-04 17:00', { answers: { want: 'Call A.' } }).s;
  s = go(s, 'what-exactly', '2027-01-04 17:30', { before: 4, answers: { moment: 'At the door' }, until: 'said' }).s;
  s = walk(act.resumeHour(s, at('2027-01-04 18:10')), at('2027-01-04 18:10'), at('2027-01-04 18:11')).s;
  assert.deepEqual([s.open?.exerciseId, s.open?.at, last(s).exerciseId], ['what-exactly', 'said', 'wait-an-hour']);
});

test('rule 17: put aside five times, counted over all memories, and only on the next day', () => {
  let s = act.newMemory(fresh(), { title: 'One' }, 'waiting', at('2027-01-01 10:00')).store;
  for (const h of [10, 11, 12, 13]) s = go(s, 'put-aside', `2027-01-04 ${h}:00`).s;
  assert.ok(!kinds(s, '2027-01-05 10:00').includes('aside'));
  s = go(s, 'put-aside', '2027-01-04 14:00', { answers: { title: 'Another one' } }).s;
  assert.equal(s.memories.length, 2, 'a title becomes a memory that is put aside');
  assert.ok(!kinds(s, '2027-01-04 15:00').includes('aside'));
  assert.ok(kinds(s, '2027-01-05 10:00').includes('aside'));
  s = act.answerQuestion(s, { kind: 'aside' }, 'no', at('2027-01-05 10:00'));
  assert.ok(!kinds(s, '2027-01-06 10:00').includes('aside'), 'then it counts from 0 again');
});

test('put aside: from the next day on I can choose it again', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  const x = go(s, 'put-aside', '2027-01-05 19:00', { path: 'old-memory' }).s;
  assert.equal(memoryById(x, id)?.state, 'aside', 'on the main path the app knows which memory it is');
  assert.equal(x.pathNow, null, 'and the path is over for today');
  assert.deepEqual([groups(x, '2027-01-05').length, groups(x, '2027-01-06')[0].stands], [0, 'aside']);
});

test('rule 18: the experiments are judged after three times', () => {
  const quiet = (list: [number, number][]) => list.reduce((s, [b, a], i) => go(s, 'everyone-goes-quiet', `2027-01-0${i + 4} 19:00`, { before: b, after: a }).s, fresh());
  const id = 'everyone-goes-quiet', ex = exerciseById(id)!;
  assert.equal(toDecide(quiet([[3, 3], [3, 4]]), id), false);
  const s = quiet([[3, 3], [3, 4], [2, 5]]);
  assert.equal(toDecide(s, id), true);
  assert.deepEqual([howItWent(s, ex).lines[1], howItWent(s, ex).speaksFor], [T.experiments.worse[2], 'out']);
  const out = act.decide(s, id, false, at('2027-01-06 20:00'));
  assert.deepEqual([out.off[id].off, toDecide(out, id)], [true, false]);
  assert.equal(act.takeOut(out, id, false, at('2027-01-07 20:00')).off[id].off, false, 'it can be brought back');
});

test('rule 18: "What do they still owe me?" is judged by the number on another day', () => {
  let s = act.newMemory(fresh('2026-12-01 09:00'), { title: 'T', said: 'x' }, 'waiting', at('2026-12-01 10:00')).store;
  const ex = exerciseById('what-they-owe')!, id = s.memories[0].id;
  for (const [day, next, n] of [['2026-12-05', '2026-12-06', 3], ['2026-12-07', '2026-12-08', 4], ['2026-12-09', '2026-12-10', null]] as const) {
    s = act.changeMemory(s, id, () => ({ state: 'waiting', restUntil: null }), at(`${day} 18:00`));
    s = go(s, 'what-they-owe', `${day} 19:00`, { memory: id, before: 3, after: 6 }).s;
    assert.equal(toDecide(s, ex.id), false);
    s = onceMore(s, `${next} 09:00`, n).store;
  }
  assert.equal(toDecide(s, ex.id), true, 'after the third number on another day');
  assert.equal(howItWent(s, ex).lines[1], T.experiments.worse[2], '3, then 4, and for the skipped one the 6 right after');
});

test('rule 18: "Prepare one short answer" is judged after three real occasions', () => {
  let s = go(fresh(), 'short-answer', '2027-01-04 19:00', { answers: { answer: 'So people say.' } }).s;
  const ex = exerciseById('short-answer')!;
  for (const [day, value] of [['05', 0], ['12', 1], ['19', 0]] as const) {
    const when = `2027-01-${day} 10:00`, q = question(s, when, 'used');
    assert.ok(q, `asked on ${day} January`);
    s = act.answerQuestion(s, q, 'yes', at(when));
    s = walk(act.startSecondPart(s, q.entry, at(when)), at(when), at(when), { answers: { 'carried-on': choice('short-answer', 'carried-on', value) } }).s;
  }
  assert.equal(toDecide(s, ex.id), true);
  assert.equal(howItWent(s, ex).lines[1], T.experiments.carriedOn[2]);
  assert.ok(!kinds(s, '2027-01-27 10:00').includes('used'), 'three are enough');
});

test('rule 20: questions in a fixed order, two a day at most, never on a bad day', () => {
  let s = act.newMemory(fresh(), { title: 'T', said: 'x' }, 'waiting', at('2027-01-01 10:00')).store;
  s = go(s, 'whose-eyes', '2027-01-04 18:00', { memory: s.memories[0].id, before: 4, after: 4 }).s;
  s = go(s, 'meet-someone', '2027-01-04 20:00', { answers: { who: 'A' } }).s;
  s = go(s, 'list-for-tomorrow', '2027-01-04 22:00').s;
  s = go(s, 'short-answer', '2027-01-04 21:00', { answers: { answer: 'No.' } }).s;
  const morning = '2027-01-05 09:00';
  assert.deepEqual(kinds(s, morning), ['once more', 'slept', 'occasion', 'used']);
  assert.equal(questionNow(act.beginBadDay(s, at(morning)), at(morning)), null);
  s = onceMore(s, morning, 3).store;
  assert.equal(questionNow(s, at(morning))?.kind, 'slept');
  s = act.answerQuestion(s, questionNow(s, at(morning))!, 'yes', at(morning));
  assert.equal(questionNow(s, at(morning)), null, 'two a day');
  assert.equal(s.entries.find((e) => e.exerciseId === 'list-for-tomorrow')?.answers.at(-1)?.value, T.questions.yes);
  assert.equal(questionNow(s, at('2027-01-06 09:00'))?.kind, 'occasion', 'the rest waits for another day');
  assert.ok(!kinds(s, '2027-01-06 09:00').includes('slept'), 'the night is only asked about on the day after');
});

test('real occasions: "Not yet" comes again after three days, five times at most, and "Do not ask again" ends it', () => {
  let s = go(fresh(), 'when-i-see-them', '2027-01-04 20:00', { answers: { plan: [{ label: 'Where and when will you see them?', text: 'Friday' }] } }).s;
  const never = act.answerQuestion(s, question(s, '2027-01-05 09:00', 'occasion'), 'never', at('2027-01-05 09:00'));
  assert.deepEqual(kinds(never, '2027-01-20 09:00').filter((k) => k === 'occasion'), []);
  for (const day of ['05', '08', '11', '14', '17']) { const when = `2027-01-${day} 09:00`; s = act.answerQuestion(s, question(s, when, 'occasion'), 'not yet', at(when)); }
  assert.ok(!kinds(s, '2027-01-20 09:00').includes('occasion'));
  assert.ok(!kinds(go(fresh(), 'when-i-see-them', '2027-01-04 20:00').s, '2027-01-05 09:00').includes('occasion'), 'nothing was planned, so nothing is asked');
});

test('a second look at an old memory: three weeks after part 2 of the loose path, not on the day after an old memory', () => {
  const back = go(fresh(), 'harsh-voice-fair', '2027-01-04 19:00', { path: 'memory-came-back', newMemory: 'The bus stop' });
  assert.deepEqual(back.gates.map((g) => g.kind), ['which', 'lines', 'saved'], 'the four lines come before part 2, whichever exercise I choose');
  const s = back.s, id = s.memories[0].id;
  assert.equal(last(s).memory, null, 'what I write about the harsh voice belongs to no memory');
  assert.deepEqual([kinds(s, '2027-01-24 09:00').includes('again'), kinds(s, '2027-01-25 09:00').includes('again')], [false, true]);
  const busy = go(s, 'across-the-street', '2027-01-24 19:00', { memory: id }).s;
  assert.deepEqual([kinds(busy, '2027-01-25 09:00').includes('again'), kinds(busy, '2027-01-26 09:00').includes('again')], [false, true]);
  const q = question(s, '2027-01-25 09:00', 'again');
  assert.ok(!kinds(act.answerQuestion(s, q, 'no', at('2027-01-25 09:00')), '2027-01-31 09:00').includes('again'));
  assert.ok(kinds(act.answerQuestion(s, q, 'no', at('2027-01-25 09:00')), '2027-02-01 09:00').includes('again'), '"Not now": again after seven days');
  const look = act.lookAgain(s, id, at('2027-01-25 09:00'));
  const later = go(look, 'weeks-later', '2027-01-25 19:00', { path: 'memory-came-back', before: 3, after: 3 });
  assert.deepEqual([later.gates, last(later.s).memory], [[], id], 'the app knows which memory it is');
  assert.ok(!kinds(later.s, '2027-02-20 09:00').includes('again'), 'done');
});

test('rules 19 and 23: the look back after two weeks, not on a day with a deep exercise; and what the app says when nothing fits', () => {
  let s = go(fresh(), 'slow-breathing', '2027-01-04 19:00', { before: 3, after: 2 }).s;
  assert.deepEqual([kinds(s, '2027-01-17 09:00').includes('look back'), kinds(s, '2027-01-18 09:00').includes('look back')], [false, true]);
  const m = act.newMemory(s, { title: 'T', said: 'x' }, 'waiting', at('2027-01-05 10:00'));
  assert.ok(!kinds(go(m.store, 'whose-eyes', '2027-01-18 08:00', { memory: m.id }).s, '2027-01-18 09:00').includes('look back'));
  const skipped = act.answerQuestion(s, { kind: 'look back' }, 'skip', at('2027-01-18 09:00'));
  assert.deepEqual([kinds(skipped, '2027-01-24 09:00').includes('look back'), kinds(skipped, '2027-01-25 09:00').includes('look back')], [false, true]);
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 3; k++) s = go(s, 'slow-breathing', plus(at('2027-01-05 10:00'), (i * 14 + k) * 1440)).s;
    s = act.addLookBack(s, i === 0 ? [] : [], plus(at('2027-01-18 10:00'), i * 14 * 1440));
    assert.equal(nothingFitted(s), i === 3, `after ${i + 1} look backs`);
  }
  assert.equal(nothingFitted(act.addLookBack(s, [{ id: 'annoyed', text: 'x' }], at('2027-03-20 10:00'))), false);
});

test('rule 19: at the end of a path a look back comes early, but not in the first seven days', () => {
  const end = (day: string) => { const d = go(fresh(), 'short-answer', '2027-01-04 19:00', { path: 'ready-next-time' }).s; return { ...d, pathEnded: day }; };
  assert.deepEqual([kinds(end('2027-01-04'), '2027-01-04 21:00').includes('look back'), kinds(end('2027-01-10'), '2027-01-10 21:00').includes('look back'), kinds(end('2027-01-11'), '2027-01-11 21:00').includes('look back')], [false, false, true]);
});

test('"You opened the app less often" only if there is something to compare', () => {
  const day = (n: number) => appDay(plus(at('2027-01-01 12:00'), n * 1440)), now = plus(at('2027-01-01 12:00'), 28 * 1440);
  assert.equal(openedLessOften({ opened: [0, 2, 4, 6, 8, 20, 28].map(day) }, now), true);
  assert.equal(openedLessOften({ opened: [0, 10, 20, 22, 24, 28].map(day) }, now), false);
  assert.equal(openedLessOften({ opened: [10, 12, 14, 28].map(day) }, now), false);
});

test('rule 22: every sentence is sorted once, and the app suggests the sorting first', () => {
  const { s, id } = sorted('2027-01-04 19:00');
  assert.equal(sortedOn(s, id), '2027-01-04');
  assert.deepEqual(go(s, 'my-part', '2027-01-06 19:00', { path: 'old-memory', before: 4 }).gates, [{ kind: 'sorted', day: '2027-01-04' }]);
  const m = act.newMemory(fresh(), { title: 'T', said: 'x' }, 'waiting', at('2027-01-04 10:00'));
  const ending = go(m.store, 'another-ending', '2027-01-05 19:00', { memory: m.id, before: 4, gate: (g, x, now) => (g.kind === 'not sorted' ? act.sortFirst(x, now) : act.passGate(x, g.kind, now)), until: 'sentence' });
  assert.deepEqual([ending.gates.map((g) => g.kind), ending.s.open?.exerciseId, ending.s.open?.memory], [['which', 'not sorted'], 'my-part', m.id], '"Sort it first" takes the same memory');
  assert.deepEqual(go(fresh(), 'why-they-said-it', '2027-01-05 19:00').gates.map((g) => g.kind), ['about', 'own part first']);
  const row = go(fresh(), 'my-part', '2027-01-05 19:00', { path: 'just-heard', before: 4, after: 4, answers: { sentence: 'It says that I am late' } });
  assert.deepEqual(go(row.s, 'why-they-said-it', plus(row.now, 2)).gates.map((g) => g.kind), ['about'], 'sorted just before');
});

test('the four lines are written only once; "Only the title for now" is not asked about again on the same evening', () => {
  const first = go(fresh(), 'my-part', '2027-01-04 19:00', { path: 'old-memory', before: 4, after: 4, newMemory: 'The summer party' });
  assert.deepEqual(first.gates.map((g) => g.kind), ['which', 'lines', 'saved']);
  assert.deepEqual(go(first.s, 'across-the-street', plus(first.now, 1), { path: 'old-memory' }).gates, []);
  const title = go(fresh(), 'what-brought-it-back', '2027-01-04 19:00', { path: 'memory-came-back', before: 4, after: 4, newMemory: 'The bus stop' });
  assert.deepEqual(title.gates, [{ kind: 'which' }, { kind: 'lines', titleOnly: true }], 'in part 1 a title is enough');
  const two = go(title.s, 'whose-eyes', plus(title.now, 1), { path: 'memory-came-back', titleOnly: true });
  assert.deepEqual(two.gates, [{ kind: 'lines', titleOnly: false }]);
  assert.deepEqual(go(two.s, 'harsh-voice-fair', plus(two.now, 1), { path: 'memory-came-back' }).gates, []);
  assert.deepEqual(go(two.s, 'across-the-street', '2027-01-06 19:00', { memory: two.s.memories[0].id }).gates.map((g) => g.kind), ['which', 'lines', 'saved'], 'on another day the app asks again');
});

test('if I fall asleep over an exercise, it counts as done, without a number', () => {
  const muscles = exerciseById('relax-muscles')!, night = at('2027-01-04 23:00');
  let s = act.setRating(act.startExercise(fresh(), muscles, night), 'before', MAIN.id, 4, night);
  s = act.goOn(act.goOn(s, night), plus(night, 10));
  assert.equal(s.open?.at, 'after');
  assert.ok(act.lookAfter(s, plus(night, 20)).open, 'not at once');
  const morning = act.lookAfter(s, at('2027-01-05 07:00'));
  assert.deepEqual([morning.open, last(morning).finished, last(morning).after], [null, true, {}]);
  const other = go(fresh(), 'what-exactly', night, { before: 4, after: 3, until: 'after' }).s;
  assert.ok(act.lookAfter(other, at('2027-01-05 07:00')).open, 'every other exercise waits for me');
});
