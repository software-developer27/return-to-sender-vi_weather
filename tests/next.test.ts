// What comes next: several exercises in a row, paths, what is offered after an exercise, and whether it did you good.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISES, exerciseById } from '../src/content/exercises';
import { MAIN } from '../src/content/measures';
import { PATHS, pathById } from '../src/content/paths';
import { T } from '../src/content/texts';
import * as act from '../src/data/actions';
import type { Entry, Store } from '../src/data/schema';
import { askAbout, beforeAfter, effects, tooLittleGood } from '../src/data/stats';
import { changeOf, hasGoneDown, isForBody, leftWorse, pathMinutes, placeOn, waits, walkOf, whatNext, type WhatNext } from '../src/engine/next';
import { inARow, minutesOf, placesInARow } from '../src/engine/row';
import { dueQuestions, type Question } from '../src/engine/questions';
import { NOTHING, at, fresh, go, last, plus, sorted, type Done } from './samples';

const ids = (w: WhatNext) => w.offers.map((x) => x.exercise.id), bodies = (w: WhatNext) => w.body.map((x) => x.exercise.id);
/** What the page "What next?" offers after this exercise. */
function next(d: Done, pathId?: string): WhatNext {
  const path = pathById(pathId), walk = path && walkOf(d.s, path, d.now), place = path && placeOn(path, walk);
  const n = place?.next ?? null;
  return whatNext(d.s, last(d.s), d.now, path && n !== null && !waits(d.s, path, n, walk, d.now) ? path.parts[n] : null, path);
}
const onceMore = (s: Store, when: string, n: number) => act.answerOnceMore(s, dueQuestions(s, at(when)).find((q): q is Extract<Question, { kind: 'once more' }> => q.kind === 'once more')!, n, at(when)).store;
const D = '2027-01-04 19:00';

test('in a row: exercises without a long pause belong together; a note in between does not matter', () => {
  let s = go(fresh(), 'slow-breathing', '2027-01-04 08:00', { minutes: 5 }).s;
  s = go(s, 'slow-breathing', '2027-01-04 10:00', { minutes: 5 }).s;
  s = act.addNote(s, 'Note', 'something', at('2027-01-04 10:06'));
  s = go(s, 'what-exactly', '2027-01-04 10:20', { minutes: 10 }).s;
  assert.deepEqual(inARow(s.entries, at('2027-01-04 10:31')).map((e) => e.exerciseId), ['slow-breathing', 'what-exactly']);
  assert.equal(minutesOf(inARow(s.entries, at('2027-01-04 10:31'))), 30);
  assert.deepEqual(inARow(s.entries, at('2027-01-04 11:30')), [], 'an hour later the row is over');
  assert.deepEqual([...placesInARow(s.entries).values()], [1, 1, 2]);
});

test('an exercise that stayed open for days counts only when it is finished', () => {
  let s = go(fresh(), 'slow-breathing', '2027-01-04 08:00').s;
  s = go(s, 'what-exactly', '2027-01-04 08:06', { answers: { moment: 'x' }, until: 'said' }).s;
  const thursday = at('2027-01-07 19:00');
  s = act.closeOpen(s, true, thursday);
  assert.deepEqual(inARow(s.entries, thursday).map((e) => e.exerciseId), ['what-exactly']);
  assert.equal(minutesOf(inARow(s.entries, thursday)), 1, 'not three days');
});

test('the number after one exercise is the number before the next, for ten minutes', () => {
  const d = go(fresh(), 'slow-breathing', D, { before: 6, after: 4, minutes: 5 });
  const start = (s: Store, minutes: number) => act.startExercise(s, exerciseById('what-exactly')!, plus(d.now, minutes)).open!;
  assert.deepEqual([start(d.s, 7).before, start(d.s, 7).carried, start(d.s, 7).at], [{ [MAIN.id]: 4 }, true, 'moment'], 'not asked again');
  assert.deepEqual([start(d.s, 15).before, start(d.s, 15).carried, start(d.s, 15).at], [{}, false, 'before']);
  assert.equal(act.startExercise(d.s, exerciseById('walk-in-my-mind')!, plus(d.now, 1)).open!.carried, false, 'this exercise asks for no number');
  assert.equal(start(go(fresh(), 'slow-breathing', D, { minutes: 5 }).s, 1).at, 'before', 'nothing was answered, so it is asked');
  const early = act.closeOpen({ ...d.s, open: start(d.s, 7) }, false, plus(d.now, 8));
  assert.equal(early.entries.length, 1, 'a number that was only taken over is nothing to save');
});

test('a path: choosing in each part, jumping ahead, and what is left out stays open', () => {
  const path = pathById('keep-thinking')!, on = 'keep-thinking', place = (s: Store) => placeOn(path, s.paths[on]);
  let d = go(fresh(), 'easy-walk', D, { path: on });
  assert.deepEqual([place(d.s).next, place(d.s).count, place(d.s).parts[0].done, last(d.s).path], [1, 1, 'easy-walk', on]);
  d = go(d.s, 'too-late-answer', plus(d.now, 1), { path: on }); // jumps over part 2
  assert.deepEqual([place(d.s).next, place(d.s).count], [3, 2]);
  d = go(d.s, 'make-a-joke', plus(d.now, 1)); // not on this path
  assert.deepEqual([place(d.s).next, last(d.s).path], [3, null]);
  d = go(d.s, 'list-for-tomorrow', plus(d.now, 1), { path: on });
  assert.deepEqual([place(d.s).next, place(d.s).parts[1].done], [null, null], 'the last part is done: this path is over');
  assert.equal(d.s.pathEnded, '2027-01-04');
  assert.equal(act.leavePath(d.s).pathNow, null);
  assert.equal(placeOn(path, { startedAt: d.s.createdAt, done: ['an-exercise-that-is-gone'], memory: null, from: 0, asked: false, been: false, updatedAt: d.s.createdAt }).next, 0);
  for (const p of PATHS) assert.ok(pathMinutes(p) >= 20 && pathMinutes(p) <= 75, `${p.id}: ${pathMinutes(p)} minutes`);
});

test('a path: if you begin with the last part, the others still wait; and stopping in the middle is no part done', () => {
  const path = pathById('keep-thinking')!, on = 'keep-thinking';
  let d = go(fresh(), 'walk-in-my-mind', D, { path: on });
  assert.deepEqual([placeOn(path, d.s.paths[on]).next, placeOn(path, d.s.paths[on]).count], [0, 1]);
  d = go(d.s, 'easy-walk', plus(d.now, 1), { path: on });
  assert.equal(placeOn(path, d.s.paths[on]).next, 1);
  const half = go(fresh(), 'what-exactly', D, { path: 'just-heard', answers: { moment: 'x' }, until: 'said' });
  const s = act.closeOpen(half.s, false, half.now);
  assert.equal(placeOn(pathById('just-heard')!, s.paths['just-heard']).count, 0);
  assert.equal(last(s).path, 'just-heard');
});

test('some paths begin again on another day, others go on; and "Carry on where you stopped" always goes on', () => {
  const heard = pathById('just-heard')!, ready = pathById('ready-next-time')!, tomorrow = at('2027-01-05 09:00');
  const a = go(fresh(), 'slow-breathing', D, { path: heard.id }).s, b = go(fresh(), 'short-answer', D, { path: ready.id }).s;
  assert.deepEqual([walkOf(a, heard, tomorrow), walkOf(a, heard, tomorrow, true)?.done, walkOf(a, heard, at('2027-01-04 23:00'))?.done], [undefined, ['slow-breathing'], ['slow-breathing']]);
  assert.deepEqual(walkOf(b, ready, tomorrow)?.done, ['short-answer']);
});

test('the main path belongs to one memory: another memory, or one that I put aside, begins it again', () => {
  const { s, id } = sorted(D), main = pathById('old-memory')!;
  assert.deepEqual(walkOf(s, main, at('2027-01-05 19:00'))?.done, ['my-part']);
  const aside = act.changeMemory(s, id, () => ({ state: 'aside', asideOn: '2027-01-05' }), at('2027-01-05 10:00'));
  assert.equal(walkOf(aside, main, at('2027-01-06 19:00')), undefined);
});

test('what comes next: the path first; then what the exercise names; then what usually follows', () => {
  const first = go(fresh(), 'easy-walk', D, { path: 'keep-thinking', before: 4, after: 4 });
  assert.deepEqual([ids(next(first, 'keep-thinking')), next(first, 'keep-thinking').offers[0].when], [['what-exactly', 'harsh-voice-fair'], PATHS[4].parts[1].choose[0].when]);
  const alone = go(fresh(), 'who-really-knows', D, { before: 4, after: 4 });
  assert.deepEqual(ids(next(alone)), exerciseById('who-really-knows')!.next.filter((o) => !o.later).map((o) => o.id));
});

test('after every exercise there is a choice: two to four, never the same again, never one that I took out, never a second deep one', () => {
  for (const e of EXERCISES) for (const n of [undefined, 3]) {
    const d = go(act.takeOut(fresh(), 'good-moment', true, at('2027-01-04 08:00')), e.id, D, { before: n, after: n });
    if (e.id === 'wait-an-hour') continue;
    const w = next(d), all = [...bodies(w), ...ids(w), ...(w.calm ? [w.calm.exercise.id] : [])];
    assert.ok(all.length >= 2 && all.length <= 5, `${e.id}: ${all.join(', ')}`);
    assert.equal(new Set(all).size, all.length, `${e.id}: ${all.join(', ')}`);
    assert.ok(!all.includes(e.id) && !all.includes('good-moment'), `${e.id}: ${all.join(', ')}`);
    // Planning a trip does not go deep, going there does.
    if (e.deep && e.id !== 'place-i-avoid') assert.ok(isForBody((w.body[0] ?? w.offers[0]).exercise), `${e.id}: something for the body comes first`);
    if (e.deep) assert.ok(!all.some((x) => exerciseById(x)?.deep && x !== 'place-i-avoid'), `${e.id}: ${all.join(', ')}`);
  }
});

test('back from a place that I avoided: something for the body first, and then what the exercise names', () => {
  const planned = go(fresh(), 'place-i-avoid', D, { before: 3, after: 3, answers: { 'given-up': ['The library'] } });
  assert.deepEqual([bodies(next(planned)), ids(next(planned)).length, ids(next(planned))[0]], [[], 2, 'easy-walk'], 'planned, but not been there');
  const back = go(fresh(), 'place-i-avoid', D, { before: 3, after: 3, answers: { 'given-up': ['The library'], go: T.steps.outsideAnswer } });
  assert.deepEqual([bodies(next(back)), ids(next(back))], [['easy-walk', 'work-with-hands'], ['wait-an-hour', 'note-bad-day']], 'been there at once');
  const x = act.closeOpen(act.startSecondPart(planned.s, last(planned.s).id, at('2027-01-06 15:00')), true, at('2027-01-06 15:05'));
  const w = next({ ...planned, s: x, now: at('2027-01-06 15:06') });
  assert.deepEqual([bodies(w), ids(w)], [['easy-walk', 'work-with-hands'], ['wait-an-hour', 'note-bad-day']]);
});

test('on every path the next part is always there, whichever exercise I choose', () => {
  for (const p of PATHS) {
    const start = fresh('2026-12-20 09:00');
    p.parts.forEach((part, i) => part.choose.forEach((o) => {
      if (o.id === 'wait-an-hour' || o.id === 'put-aside' || i === p.parts.length - 1) return;
      const d = go(start, o.id, D, { path: p.id, before: 3, after: 3, newMemory: 'The bus stop' }), walk = walkOf(d.s, p, d.now), place = placeOn(p, walk);
      assert.equal(place.next, i + 1, `${p.id}, after ${o.id}`);
      const w = waits(d.s, p, i + 1, walk, d.now);
      if (!w) assert.ok([...bodies(next(d, p.id)), ...ids(next(d, p.id))].length >= 1, `${p.id}, after ${o.id}: nothing to choose`);
    }));
  }
});

test('rule 21: the number goes up. By three or more: only quiet things. By one or two: something calm first', () => {
  const lot = next(go(fresh(), 'what-exactly', D, { before: 3, after: 6, path: 'keep-thinking' }), 'keep-thinking');
  assert.deepEqual([lot.lot?.map((x) => x.exercise.id), lot.offers, lot.calm], [['easy-walk', 'work-with-hands', 'slow-breathing'], [], null]);
  const little = next(go(fresh(), 'what-exactly', D, { before: 3, after: 4, path: 'keep-thinking' }), 'keep-thinking');
  assert.equal(little.lot, null);
  assert.equal(little.calm?.exercise.stage, 'calm');
  assert.ok(ids(little).length > 0, 'and the path still goes on');
  assert.equal(next(go(fresh(), 'what-exactly', D, { before: 3, after: 3 })).calm, null);
});

test('parts of a path that have to wait', () => {
  const ready = pathById('ready-next-time')!, on = ready.id;
  const five = go(fresh(), 'short-answer', D, { path: on, before: 5, after: 5 });
  assert.deepEqual(waits(five.s, ready, 1, five.s.paths[on], five.now), { why: 'four or lower' });
  assert.equal(waits(go(fresh(), 'short-answer', D, { path: on, before: 5, after: 4 }).s, ready, 1, undefined, at(D)), null);
  const plan = go(fresh(), 'when-i-see-them', D, { path: on, before: 3, after: 3, answers: { plan: [{ label: 'Where and when will you see them?', text: 'Friday' }] } });
  assert.deepEqual(waits(plan.s, ready, 3, plan.s.paths[on], plan.now), { why: 'been there' });
  const back = act.closeOpen(act.startSecondPart(plan.s, last(plan.s).id, at('2027-01-08 18:00')), true, at('2027-01-08 18:05'));
  assert.equal(waits(back, ready, 3, back.paths[on], at('2027-01-08 18:06')), null);
  const night = pathById('keep-thinking')!;
  assert.deepEqual([waits(fresh(), night, 4, undefined, at('2027-01-04 17:59')), waits(fresh(), night, 4, undefined, at('2027-01-04 18:00'))], [{ why: 'evening' }, null]);
  const loose = pathById('memory-came-back')!, two = go(fresh(), 'harsh-voice-fair', D, { path: loose.id, newMemory: 'The bus stop' });
  assert.deepEqual(waits(two.s, loose, 3, two.s.paths[loose.id], two.now), { why: 'three weeks', from: '2027-01-25' });
  assert.equal(waits(two.s, loose, 3, two.s.paths[loose.id], at('2027-01-25 09:00')), null);
});

test('an old memory hurts less: at least two lower than the first number of the evening', () => {
  const { s } = sorted('2027-01-01 19:00');
  const evening = (before: number, after: number) => { const d = go(s, 'across-the-street', D, { path: 'old-memory', before, after }); return hasGoneDown(d.s, last(d.s)); };
  assert.deepEqual([evening(5, 3), evening(5, 4)], [true, false]);
  const calm = go(s, 'slow-breathing', D, { path: 'old-memory', before: 6, after: 4 });
  assert.equal(hasGoneDown(calm.s, last(calm.s)), false, 'breathing is not the memory');
  const then = (after: number) => { const d = go(calm.s, 'across-the-street', plus(calm.now, 1), { path: 'old-memory', after }); return hasGoneDown(d.s, last(d.s)); };
  assert.deepEqual([then(3), then(4)], [true, false], '6 at the beginning of the evening, 4 before this exercise');
});

test('did it do me good? "too much" counts as worse, and after a deep exercise the number on another day counts', () => {
  assert.equal(changeOf({ before: { [MAIN.id]: 6 }, after: { [MAIN.id]: 4 } }), 2);
  assert.equal(changeOf({ before: { [MAIN.id]: 6 }, after: {} }), null);
  let s = go(fresh(), 'what-exactly', '2027-01-04 10:00', { before: 4, after: 5 }).s;
  assert.equal(leftWorse(last(s)), true);
  s = go(s, 'what-exactly', '2027-01-04 12:00', { before: 4, after: 4 }).s;
  assert.equal(leftWorse(last(s)), false);
  const half = go(s, 'what-exactly', '2027-01-04 14:00', { until: 'said' });
  s = act.closeOpen(half.s, false, half.now, { tooMuch: true });
  assert.deepEqual([last(s).tooMuch, last(s).finished, leftWorse(last(s))], [true, false, true], 'remembered, even if nothing was written');
  const x = effects(s).get('what-exactly')!;
  assert.deepEqual(x, { better: 0, same: 1, worse: 1, tooMuch: 1 });
  assert.equal(tooLittleGood(x), true);
  assert.ok(askAbout(s).has('what-exactly'));
  assert.ok(!askAbout(act.takeOut(s, 'what-exactly', false, at('2027-01-04 15:00'))).has('what-exactly'), 'I said: keep it');
  const d = go(sorted('2027-01-01 19:00').s, 'another-ending', D, { path: 'old-memory', before: 5, after: 6 });
  const better = onceMore(d.s, '2027-01-05 09:00', 2);
  const sum = (x: Store) => effects(x).get('another-ending');
  assert.deepEqual([sum(d.s)?.worse, sum(better)?.better, sum(better)?.worse], [1, 1, 0]);
});

test('the averages: the main number, the number on another day, and how true a sentence feels', () => {
  const d = go(sorted('2027-01-01 19:00').s, 'another-ending', D, { path: 'old-memory', before: 5, after: 4, answers: { 'true-before': 8, 'true-after': 3 } });
  const x = onceMore(d.s, '2027-01-05 09:00', 2);
  const main = beforeAfter(x, MAIN.id).find((r) => r.exerciseId === 'another-ending')!;
  assert.deepEqual([main.times, main.pairs, main.before, main.after, main.later], [1, 1, 5, 4, 2]);
  assert.deepEqual(beforeAfter(x, 'how-true').map((r) => [r.exerciseId, r.before, r.after]).sort(), [['another-ending', 8, 3], ['my-part', 7, 4]]);
});

test('what I found out in one exercise is not asked for again in the next', () => {
  const needed = (e: Entry) => e.answers.map((a) => a.step);
  let d = go(fresh(), 'slow-breathing', D, { path: 'old-memory', before: 5, after: 4 });
  d = go(d.s, 'my-part', plus(d.now, 1), { path: 'old-memory', newMemory: 'The summer party', after: 4, answers: { sentence: 'It says that I am too loud', theirs: 'Perhaps envy', 'made-up': NOTHING } });
  assert.deepEqual(d.gates.map((g) => g.kind), ['which', 'lines', 'saved'], 'the four lines once');
  d = go(d.s, 'another-ending', plus(d.now, 1), { path: 'old-memory', after: 3 });
  assert.deepEqual(d.gates, []);
  assert.ok(needed(last(d.s)).includes('sentence') && !d.seen.includes('before'), 'the sentence stands there already, and the number was given just before');
  d = go(d.s, 'work-with-hands', plus(d.now, 1), { path: 'old-memory', after: 3 });
  d = go(d.s, 'three-sentences', plus(d.now, 1), { path: 'old-memory', after: 2 });
  assert.deepEqual([d.gates, placeOn(pathById('old-memory')!, d.s.paths['old-memory']).next, d.s.memories[0].state], [[], null, 'told']);
});
