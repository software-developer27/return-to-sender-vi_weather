// Every change to the data is a small function: old data in, new data out. Pages call them through update().
import { exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import { LOOSE_PATH, MAIN_PATH, pathById } from '../content/paths';
import { T, fill } from '../content/texts';
import type { Exercise } from '../content/types';
import { BAD_FROM, badDayNow, isQuiet } from '../engine/badDay';
import { answersFor, answersOf, filledIn, hasAnything, isEmpty, measuresFor, nextKey, screensOf, backKey, type Ctx } from '../engine/exercise';
import { REST_DAYS, TITLE_LENGTH, eveningMemory, memoryById, openMemory, sortedOn } from '../engine/memories';
import { partOfPath, placeOn, walkOf } from '../engine/next';
import { AGAIN_DAYS, NOT_YET_DAYS, USED_DAYS, nameOf, type Question } from '../engine/questions';
import { MINUTE, SAME_NUMBER_MINUTES } from '../engine/row';
import { gateOf, needs, type Gate } from '../engine/start';
import { VERSION } from '../config';
import { addDays, appDay, appDayOf, isoLocal, ms, type LocalDate } from './dates';
import type { Answer, Entry, LookBack, Memory, OnPath, OpenExercise, Ratings, Store, Value } from './schema';

let counter = 0;
/** Unique on this device, even within the same millisecond. */
export function newId(now: Date): string {
  counter = (counter + 1) % 1_000_000;
  return `${now.getTime().toString(36)}-${counter.toString(36)}-${Math.floor(Math.random() * 36 ** 4).toString(36)}`;
}
const without = <X>(list: X[], x: X): X[] => list.filter((y) => y !== x);
const withDay = (list: LocalDate[], day: LocalDate): LocalDate[] => (list.includes(day) ? list : [...list, day].sort());
/** Entries stay in the order of time, also if one is saved later than it ended. */
const withEntry = (list: Entry[], e: Entry): Entry[] => {
  const i = list.findLastIndex((x) => ms(x.at) <= ms(e.at));
  return [...list.slice(0, i + 1), e, ...list.slice(i + 1)];
};

/** What the logic of an exercise has to know. null = nothing is open, or the exercise is no longer in the app. */
export function contextOf(s: Store, now: Date, open = s.open): Ctx | null {
  const ex = exerciseById(open?.exerciseId);
  return open && ex ? { store: s, open, ex, now } : null;
}

// ---- the number, and a bad day

/** Every main number, whenever it is asked. From 7 up it is a bad day. On a bad day, skipping it once is enough. */
export function giveNumber(s: Store, n: number | null | undefined, now: Date): Store {
  const at = isoLocal(now), bad = badDayNow(s, now);
  if (typeof n !== 'number') {
    const x = s.number ? { ...s, number: { ...s.number, spent: true } } : s;
    return bad ? { ...x, badDay: { ...bad, skipped: true } } : x;
  }
  const x = { ...s, number: { n, at, spent: false } };
  return n >= BAD_FROM && !bad ? { ...x, badDay: { day: appDay(now), because: 'number', skipped: false, over: false, at } } : x;
}
export const beginBadDay = (s: Store, now: Date): Store => (badDayNow(s, now) ? s : { ...s, badDay: { day: appDay(now), because: 'tap', skipped: false, over: false, at: isoLocal(now) } });
/** "It is better now". The last number no longer counts, otherwise the page would come back at once. */
export function endBadDay(s: Store, now: Date): Store {
  const bad = badDayNow(s, now);
  return bad ? takeUp({ ...s, badDay: { ...bad, over: true, at: isoLocal(now) }, number: null }, now) : s;
}

// ---- one exercise is open at a time; another one can be parked

/** Takes up the parked exercise again, if nothing else is open and it is not a bad day. */
const takeUp = (s: Store, now: Date): Store => (s.parked && !s.open && !badDayNow(s, now) ? { ...s, open: s.parked, parked: null } : s);

/** Puts the open exercise down for a moment. If one is parked already, that one is saved as it is. */
function park(s: Store, now: Date): Store {
  const c = contextOf(s, now);
  if (!s.open) return s;
  if (!c || !hasAnything(c)) return { ...s, open: null };
  const parked = s.parked ? closeOpen({ ...s, open: s.parked, parked: null }, false, now) : s;
  return { ...parked, open: null, parked: s.open };
}

function closeParked(s: Store, now: Date): Store {
  return s.parked ? { ...closeOpen({ ...s, open: s.parked, parked: null }, false, now), open: s.open } : s;
}

export function changeOpen(s: Store, change: Partial<OpenExercise>, now: Date): Store {
  return s.open ? { ...s, open: { ...s.open, ...change, updatedAt: isoLocal(now) } } : s;
}
const pass = (s: Store, now: Date, ...what: string[]): Store => (s.open ? changeOpen(s, { passed: [...new Set([...s.open.passed, ...what])] }, now) : s);

/** The number you gave a few minutes ago. It is also the number before the next exercise. */
function justGiven(s: Store, ex: Exercise, now: Date): Ratings {
  const age = s.number ? (now.getTime() - ms(s.number.at)) / MINUTE : NaN; // below 0: the clock of the device was put back
  return measuresFor(ex).length && s.number && !s.number.spent && age >= 0 && age <= SAME_NUMBER_MINUTES ? { [MAIN.id]: s.number.n } : {};
}

/** The old memory that is clear already, without asking. */
function knownMemory(s: Store, ex: Exercise, path: string | null, part: number | null, today: LocalDate): string | null {
  const lines = path && part !== null && pathById(path)?.parts[part].lines;
  if (!ex.memory && !lines) return null;
  if (path === MAIN_PATH) return openMemory(s, today)?.id ?? null;
  const evening = eveningMemory(s, today)?.id ?? null;
  if (path === LOOSE_PATH) return evening ?? memoryById(s, s.paths[LOOSE_PATH]?.memory)?.id ?? null;
  return ex.memory === 'ask' ? null : evening;
}

/**
 * Starts an exercise. If I am in the middle of another one, that one waits until the new one really begins, and is saved then.
 * So nothing is lost if I turn back at the number or at "Which memory?". On a bad day it waits for a better one.
 */
export function startExercise(s: Store, ex: Exercise, now: Date, { path = null }: { path?: string | null } = {}): Store {
  const bad = badDayNow(s, now), t = isoLocal(now);
  let x = park(s, now);
  const on = bad ? null : path, part = partOfPath(on, ex.id);
  if (on && part !== null) x = followPath(x, on, now);
  const before = justGiven(x, ex, now), carried = Object.keys(before).length > 0;
  const passed = [
    ...(ex.steps.some((y) => y.if?.includes('new letter')) && !x.sentences ? ['new letter'] : []),
    ...(ex.steps.some((y) => y.if?.includes('new remarks')) && !x.remarks?.list.length ? ['new remarks'] : []),
  ];
  const open: OpenExercise = {
    exerciseId: ex.id, startedAt: t, round: x.entries.filter((e) => e.exerciseId === ex.id && !e.partOf).length, at: 'start',
    path: part === null ? null : on, part, memory: knownMemory(x, ex, on, part, appDay(now)), about: null, passed,
    before, after: {}, carried, answers: {}, partOf: null, timer: null, updatedAt: t,
  };
  x = { ...x, open };
  const asks = screensOf(contextOf(x, now)!)[0]?.kind === 'before';
  return asks ? { ...x, open: { ...open, at: 'before' } } : settle(x, now);
}

/** "How did it go?": opens the last steps of an exercise that has a second part. */
export function startSecondPart(s: Store, entryId: string, now: Date): Store {
  const first = s.entries.find((e) => e.id === entryId), ex = exerciseById(first?.exerciseId);
  if (!first || !ex) return s;
  const x = s.open ? closeOpen(s, false, now) : s, t = isoLocal(now);
  const open: OpenExercise = {
    exerciseId: ex.id, startedAt: t, round: x.entries.filter((e) => e.partOf && e.exerciseId === ex.id).length, at: 'start', path: first.path, part: partOfPath(first.path, ex.id),
    memory: first.memory, about: null, passed: [], before: {}, after: {}, carried: false, answers: {}, partOf: first.id, timer: null, updatedAt: t,
  };
  const y: Store = { ...x, open }, key = nextKey(contextOf(y, now)!);
  return key ? { ...y, open: { ...open, at: key } } : closeOpen(y, true, now);
}

export function setAnswer(s: Store, step: string, value: Value, now: Date): Store {
  const c = contextOf(s, now);
  if (!s.open || !c) return s;
  const answers = { ...s.open.answers, [step]: value };
  for (const x of c.ex.steps) {
    // Another choice brings other answers: what was filled in from the old one goes away, but never what I wrote myself.
    if (x.do === 'write' && x.fill?.includes(step) && answers[x.id] !== undefined && answers[x.id] === filledIn(x, c)?.text) delete answers[x.id];
    if (x.if?.some((y) => typeof y === 'object' && y.step === step) && c.ex.steps.filter((y) => y.id === x.id).length > 1 && s.open.answers[step] !== value) delete answers[x.id];
  }
  return changeOpen(s, { answers }, now);
}

export function setRating(s: Store, when: 'before' | 'after', measure: string, n: number | null, now: Date): Store {
  return s.open ? changeOpen(s, { [when]: { ...s.open[when], [measure]: n } }, now) : s;
}

const moveTo = (s: Store, at: string, now: Date): Store => changeOpen(s, { at, timer: null }, now);

/** If nothing has to be settled any more, the first step begins. Working with the four lines of a memory makes this a day with this memory. */
function settle(s: Store, now: Date): Store {
  const c = contextOf(s, now);
  if (!c || c.open.at !== 'start' || gateOf(c)) return s;
  const today = appDay(now), need = needs(c), id = c.open.memory;
  let x = s;
  if (need && id) {
    x = { ...x, evening: { day: today, memory: id } };
    if (need === 'lines') x = changeMemory(x, id, (m) => ({ days: withDay(m.days, today) }), now);
    if (c.open.path === LOOSE_PATH) x = changeWalk(x, LOOSE_PATH, { memory: id }, now);
  }
  if (!badDayNow(x, now)) x = closeParked(x, now); // now it begins
  const key = nextKey(contextOf(x, now)!);
  return key ? moveTo(x, key, now) : closeOpen(x, true, now);
}

/** What a step leaves behind when I go on: cards, remarks and jobs have their own places. */
function leaveStep(s: Store, now: Date): Store {
  const c = contextOf(s, now);
  if (!c) return s;
  const step = screensOf(c).find((x) => x.key === c.open.at), t = isoLocal(now);
  if (step?.kind !== 'step') return s;
  const x = step.step, v = c.open.answers[x.id], lines = Array.isArray(v) ? (v as string[]).map((y) => (typeof y === 'string' ? y.trim() : '')) : [];
  if (x.do === 'write' && v === undefined) {
    const f = filledIn(x, c); // it stood in the field and I left it as it was
    return f ? setAnswer(s, x.id, f.text, now) : s;
  }
  if (x.do === 'cards' && x.write && lines.some(Boolean)) return { ...s, sentences: { list: lines.filter(Boolean), day: appDay(now), read: [], updatedAt: t } };
  if (x.do === 'list' && x.box === 'jobs' && v !== undefined) return { ...s, jobs: { list: lines.filter(Boolean), updatedAt: t } };
  if (x.do === 'list' && x.box === 'remarks' && v !== undefined) {
    const old = new Map(s.remarks?.list.map((r) => [r.text, r.answer]));
    return { ...s, remarks: { list: lines.filter(Boolean).map((text) => ({ text, answer: old.get(text) ?? '' })), updatedAt: t } };
  }
  if (x.do === 'answers' && s.remarks) {
    const given = v === undefined ? answersFor(s) : lines;
    return { ...s, remarks: { list: s.remarks.list.map((r, i) => ({ ...r, answer: given[i] ?? r.answer })), updatedAt: t } };
  }
  return s;
}

/** On to the next screen. After the last one the exercise is saved, and nothing is open any more. */
export function goOn(s: Store, now: Date): Store {
  const c = contextOf(s, now);
  if (!c) return s;
  const { open, ex } = c;
  if (open.at === 'before') {
    const x = giveNumber(s, open.before[MAIN.id], now);
    if (badDayNow(x, now) && !isQuiet(ex)) return { ...x, open: null }; // it does not start: today is a bad day
    return settle(moveTo(x, 'start', now), now);
  }
  if (open.at === 'after') return closeOpen(giveNumber(s, open.after[MAIN.id], now), true, now);
  if (open.at === 'start') return settle(s, now);

  const x = leaveStep(s, now), after = contextOf(x, now)!, step = ex.steps.find((y) => y.id === open.at);
  if (step?.do === 'timer' && step.again) { // the same question again
    const answers = { ...after.open.answers };
    delete answers[step.again];
    return changeOpen(x, { at: step.again, answers, timer: null }, now);
  }
  if (step?.do === 'choose' && step.options.find((y) => y.label === open.answers[open.at])?.fromStart) { // from step 1, without the number
    const first = pass(changeOpen(x, { answers: {} }, now), now, 'new letter');
    return moveTo(first, ex.steps[0].id, now);
  }
  const key = nextKey(after);
  if (key === null) return closeOpen(x, true, now);
  return ex.steps.find((y) => y.id === key)?.do === 'wait' ? startHour(moveTo(x, key, now), now) : moveTo(x, key, now);
}

export function goBack(s: Store, now: Date): Store {
  const c = contextOf(s, now), key = c && backKey(c);
  return key ? moveTo(s, key, now) : s;
}

/** Closes an exercise that never really began. Nothing is saved; the number still counts for ten minutes. */
export const dropOpen = (s: Store, now: Date): Store => (s.open ? takeUp({ ...s, open: null }, now) : s);

/**
 * Saves the open exercise as an entry. Nothing is saved if nothing was written, unless you stopped because it was too much: the app should remember that.
 */
export function closeOpen(s: Store, finished: boolean, now: Date, { tooMuch = false, at }: { tooMuch?: boolean; at?: Date } = {}): Store {
  const o = s.open;
  if (!o) return s;
  const c = contextOf(s, now), ex = c?.ex;
  const something = c ? hasAnything(c) : Object.values(o.answers).some((v) => !isEmpty(v));
  if (!finished && !tooMuch && !something) return takeUp({ ...s, open: null }, now);
  const t = isoLocal(at ?? now), memory = o.memory === 'new' || !ex?.memory ? null : o.memory;
  const e: Entry = {
    id: newId(now), exerciseId: o.exerciseId, title: ex?.title ?? o.exerciseId, startedAt: o.startedAt, at: t, finished,
    before: o.before, after: o.after, onceMore: null,
    // If a new version of the app no longer has this exercise, keep what was written anyway.
    answers: c ? answersOf(c) : Object.entries(o.answers).map(([step, value]) => ({ step, ask: '', value })),
    note: '', path: o.path, memory, partOf: o.partOf, tooMuch, version: VERSION, updatedAt: t,
  };
  let x: Store = { ...s, open: null, entries: withEntry(s.entries, e) };
  if (finished) x = afterwards(x, o, e, now);
  return takeUp(x, now);
}

/** What a finished exercise changes elsewhere: the path, where a memory stands, my calm answers. */
function afterwards(s: Store, o: OpenExercise, e: Entry, now: Date): Store {
  let x = s;
  const today = appDay(now), path = pathById(o.path), on = path && x.paths[path.id];
  const answer = (step: string) => { const v = e.answers.find((a) => a.step === step)?.value; return typeof v === 'string' ? v : ''; };
  if (path && on) {
    const done = o.partOf ? on.done : [...without(on.done, o.exerciseId), o.exerciseId];
    x = changeWalk(x, path.id, { done, ...(o.partOf || e.answers.some((a) => a.step === 'go') ? { been: true } : {}) }, now);
    if (placeOn(path, x.paths[path.id]).next === null) x = { ...x, pathEnded: today };
    // Three weeks later the app asks whether I want to look at this memory again.
    if (path.id === LOOSE_PATH && o.part === 1 && on.memory) x = changeMemory(x, on.memory, () => ({ lookedOn: today }), now);
  }
  if (o.exerciseId === 'weeks-later' && e.memory) x = changeMemory(x, e.memory, () => ({ lookedOn: null }), now);
  if (o.exerciseId === 'three-sentences' && e.memory) x = changeMemory(x, e.memory, () => ({ state: 'told', lookedOn: null }), now);
  if (o.exerciseId === 'short-answer' && !o.partOf) x = addCalm(x, answer('answer'), o.exerciseId, now);
  if (o.exerciseId === 'too-late-answer') x = addCalm(x, answer('keep'), o.exerciseId, now);
  if (o.exerciseId === 'put-aside') {
    const title = typeof o.answers.title === 'string' ? o.answers.title.trim() : '';
    if (o.memory) x = changeMemory(x, o.memory, () => ({ state: 'aside', asideOn: today }), now);
    else if (title) x = newMemory(x, { title }, 'aside', now).store;
    if (path?.memory) x = leavePath(x);
  }
  return x;
}

// ---- before the first step

/** A question of the app is settled: "Start it anyway", "Go on with it" ... */
export const passGate = (s: Store, gate: Gate['kind'], now: Date): Store => settle(pass(s, now, gate), now);
export const changeRemarks = (s: Store, now: Date): Store => settle(pass(s, now, 'remarks', 'new remarks'), now);
/** "Change my number": the question before the exercise comes once more. */
export const askNumberAgain = (s: Store, now: Date): Store => changeOpen(s, { at: 'before', before: {}, carried: false }, now);

export function setAbout(s: Store, about: 'memory' | 'new', now: Date): Store {
  return settle(changeOpen(s, { about, memory: about === 'memory' ? eveningMemory(s, appDay(now))?.id ?? null : null }, now), now);
}
/** Which memory? 'new' = a new one, which gets its title and its lines on the next page. */
export function chooseMemory(s: Store, id: string, now: Date): Store {
  const x = s.open?.path === MAIN_PATH && id !== 'new' ? openThis(s, id, now) : s;
  return settle(changeOpen(x, { memory: id }, now), now);
}

/** "Sort it first": the same memory, or the same new remark, with "What is my part, what is theirs?" */
export function sortFirst(s: Store, now: Date): Store {
  const o = s.open, ex = exerciseById('my-part');
  if (!o || !ex) return s;
  const x = startExercise({ ...s, open: null }, ex, now, { path: o.path });
  if (!x.open || x.open.path) return x;
  return settle(changeOpen(x, o.memory ? { about: 'memory', memory: o.memory } : { about: 'new', memory: null }, now), now);
}
/** "Go on with part 3": this part waits for another day. */
export const skipPart = (s: Store, now: Date): Store => (s.open?.path && s.open.part !== null ? changeWalk(dropOpen(s, now), s.open.path, { from: s.open.part + 1 }, now) : s);

export interface Lines { title: string; place: string; who: string; said: string; worst: string }
/** Saves the title and the four lines of the memory for the open exercise. */
export function saveLines(s: Store, lines: Partial<Lines>, titleOnly: boolean, now: Date): Store {
  if (!s.open) return s;
  const today = appDay(now), clean = tidyLines(titleOnly ? { title: lines.title ?? '' } : lines), c = contextOf(s, now);
  const written = !titleOnly && [clean.place, clean.who, clean.said, clean.worst].some(Boolean);
  // Where a title is enough, the four lines come later. "Only the title for now" is another thing: then the app asks on another day.
  const later = !!c && needs(c) === 'title';
  let x = s, id = s.open.memory;
  if (!id || id === 'new') {
    const made = newMemory(s, clean, 'waiting', now);
    x = made.store; id = made.id;
    if (s.open.path === MAIN_PATH) x = openThis(x, id, now);
  } else x = changeMemory(x, id, (m) => ({ ...clean, title: clean.title || m.title }), now);
  x = changeMemory(x, id, (m) => ({ titleOnlyOn: written || later ? null : today, days: written ? withDay(m.days, today) : m.days }), now);
  x = { ...x, evening: { day: today, memory: id } };
  return settle(pass(changeOpen(x, { memory: id }, now), now, ...(written ? ['lines written'] : [])), now);
}

// ---- old memories

const tidyLines = (l: Partial<Lines>): Partial<Lines> => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, k === 'title' ? v.trim().slice(0, TITLE_LENGTH).trim() : v.trim()]));

export function newMemory(s: Store, lines: Partial<Lines>, state: Memory['state'], now: Date): { store: Store; id: string } {
  const id = newId(now), t = isoLocal(now), clean = tidyLines(lines);
  const number = Math.max(0, ...s.memories.map((m) => m.number), ...s.thrown.map((m) => m.number)) + 1;
  const m: Memory = {
    id, number, place: '', who: '', said: '', worst: '', ...clean, title: clean.title || fill(T.memories.noTitle, { n: number }), state, asideOn: state === 'aside' ? appDay(now) : null,
    restUntil: null, restWorse: false, days: [], titleOnlyOn: null, lookedOn: null, createdAt: t, updatedAt: t,
  };
  return { store: { ...s, memories: [...s.memories, m] }, id };
}

export function changeMemory(s: Store, id: string, change: (m: Memory) => Partial<Memory>, now: Date): Store {
  return { ...s, memories: s.memories.map((m) => (m.id === id ? { ...m, ...change(m), updatedAt: isoLocal(now) } : m)) };
}

/** On the main path only one memory is open at a time; the one before waits. A new walk begins, with part 3 if this memory is sorted already. */
function openThis(s: Store, id: string, now: Date): Store {
  const t = isoLocal(now);
  const memories = s.memories.map((m): Memory => (m.id === id ? { ...m, state: 'open', asideOn: null, restUntil: null, restWorse: false, updatedAt: t } : m.state === 'open' ? { ...m, state: 'waiting', updatedAt: t } : m));
  const old = s.paths[MAIN_PATH], from = sortedOn(s, id) ? 2 : 0, path = pathById(MAIN_PATH)!;
  // What I did just before I chose the memory belongs to this walk.
  const same = old && (old.memory === id || (old.memory === null && appDayOf(old.updatedAt) === appDay(now))) && placeOn(path, old).next !== null;
  const walk: OnPath = same ? { ...old, memory: id, from: Math.max(old.from, from), updatedAt: t } : { ...newWalk(now), memory: id, from };
  return { ...s, memories, pathNow: MAIN_PATH, paths: { ...s.paths, [MAIN_PATH]: walk } };
}
/** "Work on this memory", "Take another one": this one is now the open one on the main path. */
export const workOn = (s: Store, id: string, now: Date): Store => openThis(s, id, now);
/** "Take another one", and it is a new one: so far there is only a title. */
export function workOnNew(s: Store, title: string, now: Date): Store {
  const made = newMemory(s, { title }, 'waiting', now);
  return openThis(made.store, made.id, now);
}

/** It rests for two weeks: the app does not offer it, and shows until when. */
export function letRest(s: Store, id: string, now: Date, worse = false): Store {
  const until = addDays(appDay(now), REST_DAYS);
  const x = changeMemory(s, id, () => ({ state: 'resting', restUntil: until, restWorse: worse }), now);
  return x.paths[MAIN_PATH]?.memory === id && x.pathNow === MAIN_PATH ? leavePath(x) : x;
}
export const changeTitle = (s: Store, id: string, title: string, now: Date): Store => changeMemory(s, id, (m) => ({ title: title.trim().slice(0, TITLE_LENGTH).trim() || m.title }), now);

/** An entry about a memory that was thrown away: dates, numbers and taps stay, every word of mine goes. */
export const withoutWords = (e: Entry): Entry => ({ ...e, answers: e.answers.filter((a: Answer) => a.tap || typeof a.value === 'number'), note: '' });

/** Gone means gone: the title, the four lines, and everything I have written about it. Only a mark stays, so that an older backup does not bring it back. */
export function throwAway(s: Store, id: string, now: Date): Store {
  const m = memoryById(s, id), t = isoLocal(now);
  if (!m) return s;
  const mine = (o: OpenExercise | null) => (o?.memory === id ? null : o);
  const asks = { ...s.asks };
  delete asks[`again/${id}`];
  const x: Store = {
    ...s, memories: without(s.memories, m), thrown: [...s.thrown, { id, number: m.number, at: t }],
    entries: s.entries.map((e) => (e.memory === id ? { ...withoutWords(e), updatedAt: t } : e)),
    evening: s.evening?.memory === id ? null : s.evening, open: mine(s.open), parked: mine(s.parked), asks,
    paths: Object.fromEntries(Object.entries(s.paths).filter(([, p]) => p.memory !== id)),
  };
  return x.pathNow && !x.paths[x.pathNow] ? { ...x, pathNow: null } : x;
}

// ---- paths

const newWalk = (now: Date): OnPath => { const t = isoLocal(now); return { startedAt: t, done: [], memory: null, from: 0, asked: false, been: false, updatedAt: t }; };

/** Follows a path from now on. What you have done on it before stays, unless you begin again, or this path begins again every day. */
export function followPath(s: Store, id: string, now: Date, again = false): Store {
  const path = pathById(id);
  if (!path) return s;
  const open = path.memory === 'main' ? openMemory(s, appDay(now)) : undefined;
  const walk = (again ? undefined : walkOf(s, path, now)) ?? { ...newWalk(now), memory: open?.id ?? null, from: open && sortedOn(s, open.id) ? 2 : 0 };
  return { ...s, pathNow: id, paths: { ...s.paths, [id]: { ...walk, updatedAt: isoLocal(now) } } };
}
export const leavePath = (s: Store): Store => (s.pathNow === null ? s : { ...s, pathNow: null });
export function changeWalk(s: Store, id: string, change: Partial<OnPath>, now: Date): Store {
  const on = s.paths[id];
  return on ? { ...s, paths: { ...s.paths, [id]: { ...on, ...change, updatedAt: isoLocal(now) } } } : s;
}
/** "Carry on where you stopped": the old walk goes on today. */
export const carryOn = (s: Store, id: string, now: Date): Store => changeWalk({ ...s, pathNow: id }, id, {}, now);
/** "Look at it again": part 4 of the loose path, with this memory. */
export function lookAgain(s: Store, memory: string, now: Date): Store {
  return { ...s, pathNow: LOOSE_PATH, evening: { day: appDay(now), memory }, paths: { ...s.paths, [LOOSE_PATH]: { ...newWalk(now), memory, from: 3 } } };
}

// ---- Wait an hour first

function startHour(s: Store, now: Date): Store {
  const c = contextOf(s, now), step = c?.ex.steps.find((x) => x.do === 'wait');
  if (!s.open || step?.do !== 'wait') return s;
  const x = s.hour ? closeHour(s, now) : s; // only one hour at a time; the line of the old one stays in My entries
  return { ...x, open: null, hour: { endsAt: now.getTime() + step.minutes * MINUTE, open: s.open } };
}
/** The hour is over, or "Go on now": the last question, with my line above it. */
export function resumeHour(s: Store, now: Date, shown = false): Store {
  if (!s.hour) return s;
  const x = park(s, now), open = s.hour.open, y: Store = { ...x, hour: null, open: { ...open, passed: shown ? [...open.passed, 'shown'] : open.passed } };
  const key = nextKey(contextOf(y, now)!);
  return key ? moveTo(y, key, now) : closeOpen(y, true, now);
}
/** After a day the box goes away; what I wrote stays in My entries. */
function closeHour(s: Store, now: Date): Store {
  if (!s.hour) return s;
  const { open, endsAt } = s.hour, x = closeOpen({ ...s, open, parked: null, hour: null }, true, now, { at: new Date(Math.min(endsAt, now.getTime())) });
  return { ...x, open: s.open, parked: s.parked };
}

// ---- entries

export function addNote(s: Store, title: string, text: string, now: Date): Store {
  if (!text.trim()) return s;
  const t = isoLocal(now);
  return { ...s, entries: [...s.entries, { id: newId(now), exerciseId: null, title, startedAt: t, at: t, finished: true, before: {}, after: {}, onceMore: null, answers: [], note: text.trim(), path: null, memory: null, partOf: null, tooMuch: false, version: VERSION, updatedAt: t }] };
}
export function changeEntry(s: Store, id: string, change: Partial<Pick<Entry, 'note' | 'onceMore' | 'answers'>>, now: Date): Store {
  return { ...s, entries: s.entries.map((e) => (e.id === id ? { ...e, ...change, updatedAt: isoLocal(now) } : e)) };
}
export function deleteEntry(s: Store, id: string): Store {
  return { ...s, entries: s.entries.filter((e) => e.id !== id), deleted: [...s.deleted, id] };
}
export function setExerciseNote(s: Store, exerciseId: string, text: string, now: Date): Store {
  return { ...s, exerciseNotes: { ...s.exerciseNotes, [exerciseId]: { text, updatedAt: isoLocal(now) } } };
}

// ---- what does me good

/** "Take it out" and "Bring it back". */
export function takeOut(s: Store, exerciseId: string, out: boolean, now: Date): Store {
  return { ...s, off: { ...s.off, [exerciseId]: { off: out, updatedAt: isoLocal(now) } } };
}
/** An experiment after three times: keep it, or take it out. */
export function decide(s: Store, exerciseId: string, keep: boolean, now: Date): Store {
  return takeOut({ ...s, decided: { ...s.decided, [exerciseId]: { keep, updatedAt: isoLocal(now) } } }, exerciseId, !keep, now);
}

/** What helps me on a bad day: up to three lines. Lines that did not change keep their id. */
export function setHelps(s: Store, lines: string[], now: Date): Store {
  const clean = [...new Set(lines.map((x) => x.trim()).filter(Boolean))], old = new Map(s.helps.map((h) => [h.text, h]));
  const helps = clean.map((text) => old.get(text) ?? { id: newId(now), text, at: isoLocal(now) });
  return { ...s, helps, deleted: [...s.deleted, ...s.helps.filter((h) => !helps.includes(h)).map((h) => h.id)] };
}
export const welcome = (s: Store): Store => (s.welcomed ? s : { ...s, welcomed: true });

export function addCalm(s: Store, text: string, from: string, now: Date): Store {
  const t = text.trim();
  return !t || s.calm.some((c) => c.text === t) ? s : { ...s, calm: [...s.calm, { id: newId(now), text: t, from, at: isoLocal(now) }] };
}
export const changeCalm = (s: Store, id: string, text: string): Store => ({ ...s, calm: s.calm.map((c) => (c.id === id ? { ...c, text } : c)) });
export const removeCalm = (s: Store, id: string): Store => ({ ...s, calm: s.calm.filter((c) => c.id !== id), deleted: [...s.deleted, id] });

/** "Read your sentences aloud" from the first page: only the date is noted. */
export const readSentences = (s: Store, now: Date): Store => (s.sentences ? { ...s, sentences: { ...s.sentences, read: withDay(s.sentences.read, appDay(now)), updatedAt: isoLocal(now) } } : s);

// ---- questions when I open the app

/** One more question was answered or skipped today. */
const counted = (s: Store, now: Date): Store => { const day = appDay(now); return { ...s, askedToday: { day, n: s.askedToday?.day === day ? s.askedToday.n + 1 : 1 } }; };
function askLater(s: Store, q: Question, days: number, now: Date, off = false): Store {
  const name = nameOf(q), times = (s.asks[name]?.times ?? 0) + 1;
  return { ...s, asks: { ...s.asks, [name]: { times, next: addDays(appDay(now), days), off, updatedAt: isoLocal(now) } } };
}

export type OnceMore = { store: Store; higher: 'memory' | 'other' | null; until: LocalDate };
/** The number once more. If it is higher than before the exercise, the memory rests for two weeks. */
export function answerOnceMore(s: Store, q: Extract<Question, { kind: 'once more' }>, n: number | null, now: Date): OnceMore {
  let x = counted(s, now), higher: OnceMore['higher'] = null;
  const at = isoLocal(now);
  for (const id of q.entries) {
    const e = s.entries.find((y) => y.id === id);
    if (!e) continue;
    x = changeEntry(x, id, { onceMore: { at, n } }, now);
    const first = e.partOf ? s.entries.find((y) => y.id === e.partOf) : e, before = first?.before[MAIN.id];
    if (n === null || typeof before !== 'number' || n <= before) continue;
    if (e.memory && memoryById(x, e.memory)) { x = letRest(x, e.memory, now, true); higher = 'memory'; } else higher ??= 'other';
  }
  return { store: n === null ? x : giveNumber(x, n, now), higher, until: addDays(appDay(now), REST_DAYS) };
}

export type Reply = 'yes' | 'no' | 'not yet' | 'never' | 'skip';
/** Every other question on Today. What "yes" opens is up to the page. */
export function answerQuestion(s: Store, q: Question, reply: Reply, now: Date): Store {
  const x = counted(s, now);
  switch (q.kind) {
    case 'slept': {
      const e = s.entries.find((y) => y.id === q.entry);
      if (!e || reply === 'skip') return askLater(x, q, 1, now, true);
      return changeEntry(x, e.id, { answers: [...e.answers, { step: 'slept', ask: T.questions.slept, value: reply === 'yes' ? T.questions.yes : T.questions.no, tap: true }] }, now);
    }
    case 'occasion': return reply === 'yes' ? x : askLater(x, q, NOT_YET_DAYS, now, reply === 'never');
    case 'used': return askLater(x, q, USED_DAYS, now, reply === 'never');
    case 'aside': return askLater(x, q, 0, now); // it counts from 0 again
    case 'again': return reply === 'yes' ? changeMemory(askLater(x, q, AGAIN_DAYS, now), q.memory, () => ({}), now) : askLater(x, q, AGAIN_DAYS, now, reply === 'never');
    case 'look back': return reply === 'yes' ? x : askLater(x, q, AGAIN_DAYS, now);
    case 'once more': return answerOnceMore(s, q, null, now).store;
  }
}

// ---- looking back

export function addLookBack(s: Store, signs: LookBack['signs'], now: Date): Store {
  return { ...s, lookBacks: [...s.lookBacks, { id: newId(now), at: isoLocal(now), signs }], pathEnded: null };
}
export const setSigns = (s: Store, signs: { id: string; text: string }[]): Store => ({ ...s, signs: signs.map((x) => ({ ...x, text: x.text.trim() })).filter((x) => x.text) });

// ---- what happens by itself

/** So long after the end the app takes it that I fell asleep over an exercise. */
const ASLEEP_MINUTES = 30;
const HOUR_BOX = 24 * 60 * MINUTE;

/** Looks after what the clock changes: a new day, an hour that is long over, an exercise over which I fell asleep. The same data comes back if nothing changed. */
export function lookAfter(s: Store, now: Date): Store {
  let x = s;
  const today = appDay(now);
  if (!x.opened.includes(today)) x = { ...x, opened: withDay(x.opened, today).slice(-90) };
  if (x.hour && now.getTime() > x.hour.endsAt - 60 * MINUTE + HOUR_BOX) x = closeHour(x, now);
  const c = contextOf(x, now), asleep = c?.ex.steps.find((y) => y.do === 'timer' && y.asleep);
  if (c && asleep) {
    const quiet = (now.getTime() - ms(c.open.updatedAt)) / MINUTE, timer = c.open.at === asleep.id ? c.open.timer : null;
    if (c.open.at === 'after' && quiet > ASLEEP_MINUTES) x = closeOpen(x, true, now, { at: new Date(ms(c.open.updatedAt)) });
    // The phone locked itself on the way. More than half of it is enough.
    else if (timer && quiet > 6 * ASLEEP_MINUTES) x = timer.endsAt !== null || timer.left < timer.total / 2 ? closeOpen(x, true, now, { at: new Date(ms(c.open.updatedAt)) }) : dropOpen(x, now);
  }
  return takeUp(x, now);
}

// ---- settings

export const setSettings = (s: Store, change: Partial<Store['settings']>): Store => ({ ...s, settings: { ...s.settings, ...change } });
export const markBackup = (s: Store, now: Date): Store => ({ ...s, lastBackupAt: isoLocal(now) });
export const markSeen = (s: Store, version: string): Store => (s.seenVersion === version ? s : { ...s, seenVersion: version });
