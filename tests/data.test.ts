// The saved data: dates, gentle reading, saving, joining two copies, throwing a memory away, backup, table, notes for the next version.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAIN } from '../src/content/measures';
import { addDays, appDay, dayHere, fmtLong, isTime, isoLocal } from '../src/data/dates';
import { emptyStore, type Memory, type Store } from '../src/data/schema';
import { readStore } from '../src/data/read';
import { loadFrom, memoryKV, OLD_COPY_KEY, saveTo } from '../src/data/storage';
import * as act from '../src/data/actions';
import { mergeStores } from '../src/data/merge';
import { makeBackup, readBackup } from '../src/data/backup';
import { makeTable } from '../src/data/table';
import { notesFile, notesFileName } from '../src/data/appNotes';
import { APP, isNewer, shortVersion, STORAGE_KEY, VERSION } from '../src/config';
import { answer, at, choice, fresh, go, last, plus, sorted } from './samples';

const again = (s: Store) => { const r = readStore(JSON.parse(JSON.stringify(s)), isoLocal(new Date())); assert.ok(r.ok); return r; };

test('dates are real, and calendar days survive the clock change', () => {
  assert.equal(isTime('2026-02-28T12:00:00.000+01:00'), true);
  assert.equal(isTime('2026-02-30T12:00:00+01:00'), false);
  assert.equal(addDays('2026-03-28', 2), '2026-03-30');
  assert.equal(addDays('2026-10-31', 2), '2026-11-02');
  assert.equal(dayHere(isoLocal(at('2026-12-14 23:59'))), '2026-12-14');
  assert.equal(fmtLong('2026-12-19'), 'Saturday 19 December');
});

test('versions: 1.10 is newer than 1.9, and 1.2.0 is shown as 1.2', () => {
  assert.equal(isNewer('1.10', '1.9'), true);
  assert.equal(isNewer('1.2', '1.2.0'), false);
  assert.equal(isNewer('1.2.1', '1.2'), true);
  assert.equal(isNewer('2.0', '1.10'), true);
  assert.equal(shortVersion('1.2.0'), '1.2');
  assert.equal(shortVersion('1.2.1'), '1.2.1');
  assert.equal(shortVersion('1.10.0'), '1.10');
});

/** Something in every corner of the app. */
function everything(): { s: Store; id: string } {
  const { s, id } = sorted('2027-01-04 19:00');
  let x = go(s, 'answer-harsh-voice', '2027-01-05 10:00', { answers: { voice: 'You are nothing', letter: 'No proof', sentences: ['You have no proof.', 'I got up again.'] } }).s;
  x = go(x, 'small-doses', '2027-01-05 11:00', { before: 3, after: 3, answers: { remarks: ['mild', 'harsher', 'the harshest'], practice: [{ label: 'Remarks you answered', text: '3' }] } }).s;
  x = go(x, 'short-answer', '2027-01-05 12:00', { answers: { answer: 'So people say.' } }).s;
  x = go(x, 'work-with-hands', '2027-01-05 13:00', { answers: { jobs: ['Oil the chain'] } }).s;
  x = act.setHelps(x, ['Fresh air', 'Tea'], at('2027-01-05 13:30'));
  x = act.setExerciseNote(x, 'easy-walk', 'by the river', at('2027-01-05 13:31'));
  x = act.takeOut(x, 'make-a-joke', true, at('2027-01-05 13:32'));
  x = act.decide(x, 'short-answer', true, at('2027-01-05 13:33'));
  x = act.addLookBack(x, [{ id: 'annoyed', text: 'A remark annoys me.' }], at('2027-01-05 13:34'));
  x = act.setSettings(act.addNote(x, 'Note', 'a thought', at('2027-01-05 13:35')), { theme: 'dark', textSize: 'large', readAloud: false });
  x = go(x, 'wait-an-hour', '2027-01-05 14:00', { answers: { want: 'Call A.' } }).s;
  x = go(x, 'another-ending', '2027-01-05 14:10', { path: 'old-memory', before: 5, answers: { 'know-now': ['I am here.'] }, until: 'rounds' }).s;
  return { s: x, id };
}

test('saving and reading changes nothing, with something in every corner of the app', () => {
  const { s } = everything(), r = again(s);
  assert.equal(r.leftOut, 0);
  assert.deepEqual(r.store, s);
  const b = readBackup(makeBackup(s, at('2027-01-05 15:00')), at('2027-01-05 15:01'));
  assert.ok(b.ok);
  assert.deepEqual([b.store, b.leftOut], [JSON.parse(JSON.stringify(s)), 0]);
  assert.deepEqual([b.store.open?.at, b.store.open?.answers['know-now'], b.store.hour?.open.answers.want], ['rounds', ['I am here.'], 'Call A.']);
});

test('reading is gentle: missing parts get a default, a bad entry is left out, the rest is kept', () => {
  const s = go(fresh(), 'slow-breathing', '2027-01-04 10:00', { before: 6, after: 4 }).s, now = isoLocal(new Date());
  const r = readStore({ schemaVersion: 1, entries: [s.entries[0], { id: 'x' }, 'rubbish'], memories: [{ id: 'm', createdAt: now }, { title: 'no id' }], settings: { theme: 'dark' }, badDay: 'yes', number: { n: 55, at: now }, somethingNew: 5 }, now);
  assert.ok(r.ok);
  assert.deepEqual([r.store.entries.length, r.store.memories.length, r.leftOut], [1, 1, 3]);
  assert.deepEqual([r.store.settings.theme, r.store.settings.textSize, r.store.badDay, r.store.number], ['dark', 'normal', null, null]);
  assert.equal((r.store as unknown as { somethingNew: number }).somethingNew, 5, 'a part this version does not know is kept');
  assert.deepEqual(r.store.entries[0], s.entries[0]);
  assert.deepEqual([r.store.paths, r.store.pathNow, r.store.off, r.store.helps, r.store.sentences], [{}, null, {}, [], null]);
  assert.deepEqual(readStore({ schemaVersion: 99, entries: [] }, now), { ok: false, why: 'newer' });
  assert.deepEqual(readStore({ hello: 1 }, now), { ok: false, why: 'not data' });
});

test('data from version 1.0 opens and stays the same (keep this test when the data changes)', () => {
  const t = '2027-01-04T19:00:00.000+01:00';
  const old = {
    schemaVersion: 1, createdAt: t, settings: { theme: 'system', textSize: 'normal', sound: false, noteButton: false, readAloud: true, voice: null, coveredInTable: false }, welcomed: true,
    entries: [{ id: 'a', exerciseId: 'my-part', title: 'What is my part, what is theirs?', startedAt: t, at: t, finished: true, before: { 'how-much-worse': 5 }, after: { 'how-much-worse': 4 }, onceMore: null,
      answers: [{ step: 'sentence', ask: 'x', value: 'It says that I am late', covered: true }, { step: 'stamp', ask: 'y', value: 'Return to sender', tap: true }], note: '', path: 'old-memory', memory: 'm', partOf: null, tooMuch: false, version: '1.0.0', updatedAt: t }],
    memories: [{ id: 'm', number: 1, title: 'The summer party', place: 'p', who: 'w', said: 's', worst: 'z', state: 'open', asideOn: null, restUntil: null, restWorse: false, days: ['2027-01-04'], titleOnlyOn: null, lookedOn: null, createdAt: t, updatedAt: t }],
    thrown: [{ id: 'gone', number: 2, at: t }], evening: { day: '2027-01-04', memory: 'm' }, lookBacks: [{ id: 'l', at: t, signs: [{ id: 'annoyed', text: 'x' }] }], signs: null, exerciseNotes: { 'easy-walk': { text: 'river', updatedAt: t } },
    open: { exerciseId: 'another-ending', startedAt: t, round: 0, at: 'rounds', path: 'old-memory', part: 2, memory: 'm', about: null, passed: ['lines written'], before: { 'how-much-worse': 4 }, after: {}, carried: false, answers: { 'know-now': ['x'] }, partOf: null, timer: { step: 'rounds', total: 1000, endsAt: null, left: 500 }, updatedAt: t },
    parked: null, hour: { endsAt: 1, open: { exerciseId: 'wait-an-hour', startedAt: t, round: 0, at: 'one-hour', path: null, part: null, memory: null, about: null, passed: [], before: {}, after: {}, carried: false, answers: { want: 'x' }, partOf: null, timer: null, updatedAt: t } },
    paths: { 'old-memory': { startedAt: t, done: ['my-part'], memory: 'm', from: 0, asked: false, been: false, updatedAt: t } }, pathNow: 'old-memory', pathEnded: null, off: { 'make-a-joke': { off: true, updatedAt: t } }, decided: { 'short-answer': { keep: true, updatedAt: t } },
    badDay: { day: '2027-01-04', because: 'tap', skipped: false, over: true, at: t }, number: { n: 4, at: t, spent: false }, helps: [{ id: 'h', text: 'Tea', at: t }], sentences: { list: ['x'], day: '2027-01-04', read: ['2027-01-04'], updatedAt: t },
    calm: [{ id: 'c', text: 'So people say.', from: 'short-answer', at: t }], remarks: { list: [{ text: 'mild', answer: 'Aha.' }], updatedAt: t }, jobs: { list: ['Oil the chain'], updatedAt: t }, asks: { 'again/m': { times: 1, next: '2027-02-01', off: false, updatedAt: t } }, askedToday: { day: '2027-01-04', n: 1 },
    opened: ['2027-01-04'], deleted: ['b'], seenVersion: '1.0.0', lastBackupAt: null,
  };
  const r = readStore(JSON.parse(JSON.stringify(old)), t);
  assert.ok(r.ok);
  assert.equal(r.leftOut, 0);
  assert.deepEqual(r.store, old);
  assert.deepEqual(Object.keys(old).sort(), Object.keys(emptyStore(t)).sort(), 'nothing is missing in this example');
});

test('saving: unreadable data is never overwritten; a copy is kept when something was left out', () => {
  const now = isoLocal(new Date());
  assert.equal(loadFrom(memoryKV({ [STORAGE_KEY]: '{oops' }), now).status, 'unreadable');
  assert.equal(loadFrom(memoryKV({ [STORAGE_KEY]: '{"schemaVersion":99,"entries":[]}' }), now).status, 'unreadable');
  const raw = '{"schemaVersion":1,"entries":[{"bad":true}]}';
  const kv = memoryKV({ [STORAGE_KEY]: raw });
  const l = loadFrom(kv, now);
  assert.equal(l.status === 'ok' && l.leftOut, 1);
  assert.equal(kv.getItem(OLD_COPY_KEY), raw);
  assert.equal(saveTo({ ...memoryKV(), setItem: () => { throw new Error('full'); } }, fresh()), false);
});

test('an exercise that this version no longer has: nothing that was written is lost', () => {
  const s: Store = { ...fresh(), open: { ...go(fresh(), 'what-exactly', '2027-01-04 19:00', { until: 'said' }).s.open!, exerciseId: 'an-old-one', answers: { x: 'half' } } };
  const y = act.closeOpen(again(s).store, false, at('2027-01-04 19:10'));
  assert.deepEqual([last(y).exerciseId, last(y).answers], ['an-old-one', [{ step: 'x', ask: '', value: 'half' }]]);
});

test('throwing a memory away: every word of mine goes, dates and numbers and taps stay, and what belongs to no memory stays', () => {
  const { s, id } = everything(), t = at('2027-01-05 16:00');
  let x = go(act.closeOpen(s, true, t), 'harsh-voice-fair', plus(t, 1), { path: 'old-memory', answers: { voice: 'Harsh words about me' } }).s;
  x = act.changeEntry(x, x.entries[0].id, { note: 'my own note' }, plus(t, 5));
  const words = ['The summer party', 'a harsh sentence', 'too loud', 'I was late', 'they were tired', 'a good evening', 'I am here.', 'my own note'];
  for (const w of words) assert.ok(JSON.stringify(x).includes(w), `${w} is there before`);
  const gone = act.throwAway(x, id, plus(t, 10)), text = JSON.stringify(gone);
  for (const w of words) assert.ok(!text.includes(w), `"${w}" must be gone`);
  assert.ok(text.includes('Harsh words about me'), 'the harsh voice belongs to no memory');
  assert.equal(gone.entries.length, x.entries.length, 'the entries stay');
  const e = gone.entries[0];
  assert.deepEqual([e.before[MAIN.id], e.after[MAIN.id], answer({ ...gone, entries: [e] }, 'stamp'), answer({ ...gone, entries: [e] }, 'true-before')], [5, 4, choice('my-part', 'stamp', 0), 7]);
  assert.deepEqual([gone.memories, gone.thrown.map((y) => y.id), gone.paths['old-memory'], gone.pathNow, gone.evening], [[], [id], undefined, null, null]);
});

test('a memory that was thrown away does not come back from an older backup, on either device', () => {
  const { s, id } = everything(), before = again(s).store, gone = act.throwAway(s, id, at('2027-01-06 09:00'));
  for (const m of [mergeStores(gone, before), mergeStores(before, gone)]) {
    assert.deepEqual([m.memories, m.thrown.length], [[], 1]);
    for (const w of ['The summer party', 'a harsh sentence', 'too loud', 'I am here.']) assert.ok(!JSON.stringify(m).includes(w), w);
    assert.equal(m.open, null, 'also not as the exercise I was in the middle of');
  }
  assert.equal(act.newMemory(gone, { title: 'Another' }, 'waiting', at('2027-01-06 10:00')).store.memories[0].number, 2, 'its number is not used again');
});

test('joining two devices: entries, memories, sentences, remarks and settings; what I removed stays removed', () => {
  const start = everything().s, t = at('2027-01-06 09:00');
  let phone = go({ ...start, open: null }, 'slow-breathing', t, { before: 3, after: 2 }).s, laptop = go({ ...start, open: null }, 'easy-walk', plus(t, 60), { before: 4, after: 2 }).s;
  phone = act.setHelps(act.changeTitle(phone, phone.memories[0].id, 'The party', plus(t, 5)), ['Fresh air'], plus(t, 5));
  laptop = act.takeOut(act.newMemory(laptop, { title: 'The bus stop' }, 'waiting', plus(t, 65)).store, 'make-a-joke', false, plus(t, 66));
  phone = act.newMemory(phone, { title: 'The stairs' }, 'waiting', plus(t, 30)).store;
  laptop = go(laptop, 'answer-harsh-voice', plus(t, 90), { answers: { sentences: ['A newer one.'] }, gate: undefined }).s;
  for (const m of [mergeStores(phone, laptop), mergeStores(laptop, phone)]) {
    assert.equal(m.entries.length, start.entries.length + 3);
    assert.deepEqual(m.memories.map((x) => [x.number, x.title]).sort(), [[1, 'The party'], [2, 'The stairs'], [3, 'The bus stop']], 'two memories with the number 2: the older one keeps it');
    assert.deepEqual([m.helps.map((h) => h.text), m.off['make-a-joke'].off, m.remarks?.list.length], [['Fresh air'], false, 3]);
    assert.ok(new Set(m.entries.map((e) => e.id)).size === m.entries.length);
  }
  assert.deepEqual(mergeStores(phone, phone), mergeStores(phone, again(phone).store), 'joining the same twice changes nothing');
});

test('joining: an exercise that I finished on one device is not open again, and two that I am in the middle of are both kept', () => {
  const half = go(fresh(), 'what-exactly', '2027-01-04 19:00', { answers: { moment: 'At the door' }, until: 'said' }), done = act.closeOpen(half.s, true, plus(half.now, 5));
  for (const m of [mergeStores(half.s, done), mergeStores(done, half.s)]) assert.deepEqual([m.open, m.parked, m.entries.length], [null, null, 1]);
  const other = go(fresh(), 'make-a-joke', '2027-01-04 20:00', { answers: { remark: 'A silly one' }, until: 'joke' }).s, third = go(fresh(), 'my-part', '2027-01-04 18:00', { answers: { mine: 'My part' }, until: 'theirs' }).s;
  for (const m of [mergeStores(half.s, other), mergeStores(other, half.s)]) assert.deepEqual([m.open?.answers.remark, m.parked?.answers.moment], ['A silly one', 'At the door']);
  const all = mergeStores(mergeStores(half.s, other), third);
  assert.deepEqual([all.open?.exerciseId, all.parked?.exerciseId, last(all).exerciseId, last(all).finished, answer(all, 'mine')], ['make-a-joke', 'what-exactly', 'my-part', false, 'My part']);
  const hour = go(fresh(), 'wait-an-hour', '2027-01-04 19:00', { answers: { want: 'Call A.' } }).s, over = act.closeOpen(act.resumeHour(hour, at('2027-01-04 20:10')), true, at('2027-01-04 20:12'));
  assert.equal(mergeStores(over, hour).hour, null);
});

test('only one memory is open after joining: the one I used last', () => {
  const m = (id: string, t: string): Memory => ({ id, number: 1, title: id, place: '', who: '', said: '', worst: '', state: 'open', asideOn: null, restUntil: null, restWorse: false, days: [], titleOnlyOn: null, lookedOn: null, createdAt: t, updatedAt: t });
  const a = { ...fresh(), memories: [m('a', isoLocal(at('2027-01-04 10:00')))] }, b = { ...fresh(), memories: [m('b', isoLocal(at('2027-01-05 10:00')))] };
  for (const x of [mergeStores(a, b), mergeStores(b, a)]) assert.deepEqual(x.memories.map((y) => [y.id, y.number, y.state]), [['a', 1, 'waiting'], ['b', 2, 'open']]);
});

test('backup: a file of another app is refused, and so is a newer one', () => {
  const now = at('2027-01-05 15:00');
  assert.deepEqual(readBackup('hello', now), { ok: false, why: 'not a backup' });
  assert.deepEqual(readBackup(JSON.stringify({ app: 'another-app', kind: 'backup', data: fresh() }), now), { ok: false, why: 'not a backup' });
  assert.deepEqual(readBackup(JSON.stringify({ app: APP.slug, kind: 'backup', data: { ...fresh(), schemaVersion: 99 } }), now), { ok: false, why: 'newer' });
});

/** Reads a CSV text the way LibreOffice does. */
function cells(csv: string): Record<string, string>[] {
  const rows: string[][] = [[]];
  let cell = '', inside = false;
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i];
    if (inside) { if (c === '"' && csv[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') inside = false; else cell += c; continue; }
    if (c === '"') inside = true;
    else if (c === ',') { rows[rows.length - 1].push(cell); cell = ''; } else if (c === '\n') { rows[rows.length - 1].push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); } else cell += c;
  }
  const [head, ...rest] = rows.filter((r) => r.length > 1);
  return rest.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

test('the table: no covered text and no title of a memory, unless I switch it on; and a skipped number is not an empty one', () => {
  const { s, id } = everything();
  let x = act.closeOpen(s, true, at('2027-01-05 15:00'));
  x = go(x, 'easy-walk', '2027-01-05 17:00', { before: null, after: 3 }).s;
  const csv = makeTable(x), rows = cells(csv), all = makeTable(act.setSettings(x, { coveredInTable: true }));
  for (const w of ['The summer party', 'a harsh sentence', 'too loud', 'You are nothing', 'No proof', 'harsher']) assert.ok(!csv.includes(w), `"${w}" must not be in the table`);
  assert.ok(all.includes('memory 1: The summer party') && all.includes('too loud') && all.includes('You are nothing'));
  assert.equal(rows.length, x.entries.length + 1, 'one line for each entry and each look back');
  const row = (ex: string) => rows.find((r) => r.exercise_id === ex)!;
  assert.deepEqual([row('my-part').memory, row('my-part').how_much_worse_before, row('my-part').how_much_worse_after, row('my-part').path, row('my-part').date], ['memory 1', '5', '4', 'old-memory', '2027-01-04']);
  assert.ok(row('my-part').answers.includes('covered') && row('my-part').answers.includes('I was late'));
  assert.deepEqual([row('easy-walk').how_much_worse_before, row('easy-walk').how_much_worse_after], ['skipped', '3']);
  assert.deepEqual([row('answer-harsh-voice').how_much_worse_before, rows.filter((r) => r.type === 'look back')[0].signs], ['', 'A remark annoys me.']);
  const gone = cells(makeTable(act.throwAway(x, id, at('2027-01-06 10:00'))));
  assert.equal(gone.find((r) => r.exercise_id === 'my-part')!.memory, 'memory 1 (thrown away)');
});

test('notes for the next version become a file that the pipeline understands', () => {
  const now = at('2026-12-19 10:00');
  const f = notesFile([
    { id: '1', at: isoLocal(now), version: VERSION, page: 'Today', text: 'Thought | garage', reason: 'Nobody says it like that', comment: 'sounds like\na bus', better: 'Put a worry aside' },
    { id: '2', at: isoLocal(now), version: VERSION, page: 'Settings', text: '', reason: '', comment: 'I miss a timer', better: '' },
  ], now);
  assert.ok(f.startsWith(`Project: ${APP.slug} | Step: 07A | App version: ${VERSION} | Date: 2026-12-19`));
  assert.ok(f.includes('| 1 | Today | Thought / garage | Nobody says it like that. sounds like / a bus | Put a worry aside |'));
  assert.ok(f.includes('2. (Settings) I miss a timer'));
  assert.equal(notesFileName(now), `07A_MY_NOTES_ON_THE_APP__v${VERSION}__2026-12-19.md`);
});

test('deleting an entry, and the days on which the app was open', () => {
  const s = go(fresh(), 'slow-breathing', '2027-01-04 10:00').s, x = act.deleteEntry(s, s.entries[0].id);
  assert.equal(mergeStores(x, s).entries.length, 0);
  let y = act.lookAfter(s, at('2027-01-05 02:00'));
  y = act.lookAfter(y, at('2027-01-05 09:00'));
  assert.deepEqual(y.opened, ['2027-01-04', '2027-01-05'], 'two in the morning still belongs to the day before');
  assert.equal(act.lookAfter(y, at('2027-01-05 10:00')), y, 'nothing changed, so it is the same data');
  assert.equal(appDay(at('2027-01-05 02:00')), '2027-01-04');
});
