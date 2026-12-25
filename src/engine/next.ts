// WHAT COMES NEXT. After every exercise the app offers two or three others, each with a reason, so that you can do several in a row.
// These are suggestions. Every exercise is always open, and stopping is always possible.
import { EXERCISES, exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import { FOR_THE_BODY, QUIET, STAGE_ORDER, USUAL_NEXT, pathById } from '../content/paths';
import { T } from '../content/texts';
import type { Exercise, Offer, Path, PathPart, StageId } from '../content/types';
import type { Entry, OnPath, Store } from '../data/schema';
import { addDays, appDay, appDayOf, daysBetween, ms, type LocalDate } from '../data/dates';
import { WORDS_UP_TO } from './badDay';
import { eveningMemory, deepDay, deepOn, firstNumberOn, lastDone, lastWorked, memoryById, openMemory, sortedOn } from './memories';
import { inARow } from './row';
import { DAYS_BETWEEN, isEvening, isLate } from './start';

/** Two or three offers are a choice. More would be a list. */
const MOST = 3;
/** The number went up by this much: only quiet things. */
export const A_LOT = 3;
/** The number went down by this much: a word about the bad day that may follow. */
export const DOWN = 2;
/** A second look at an old memory after this many days. */
export const LOOK_AGAIN_DAYS = 21;

// ---- did it do me good?

/** How an exercise changed the main number. Below 0 = worse. null = there are not two numbers to compare. */
export function changeOf(e: Pick<Entry, 'before' | 'after'>): number | null {
  const b = e.before[MAIN.id], a = e.after[MAIN.id];
  return typeof b === 'number' && typeof a === 'number' ? b - a : null;
}
/** After an exercise that goes deep, the number on another day says more than the one right after. */
export function lastingChange(e: Entry): number | null {
  const n = e.onceMore?.n;
  return typeof n === 'number' ? changeOf({ before: e.before, after: { [MAIN.id]: n } }) : changeOf(e);
}
/** You stopped because it was too much, or the number went up. */
export const leftWorse = (e: Entry): boolean => e.tooMuch || (changeOf(e) ?? 0) < 0;

// ---- paths

export interface Place {
  path: Path;
  /** for each part: the exercise you did there, or null */
  parts: { part: PathPart; done: string | null }[];
  /** the part that comes next; null when you have reached the end */
  next: number | null;
  count: number;
}

/** Where you are on a path. You may jump to a later part; what you left out stays open. */
export function placeOn(path: Path, on: OnPath | undefined): Place {
  const partOf = (id: string) => path.parts.findIndex((p) => p.choose.some((o) => o.id === id));
  const done = (on?.done ?? []).map((id) => ({ id, part: partOf(id) })).filter((x) => x.part >= 0);
  const parts = path.parts.map((part, i) => ({ part, done: done.find((x) => x.part === i)?.id ?? null }));
  const from = on?.from ?? 0, last = Math.max(done.length ? done[done.length - 1].part : -1, from - 1);
  // The end is reached when the last part is done after another one. If you begin with the last part, the others still wait.
  const over = done.findIndex((x) => x.part === parts.length - 1) > 0 || parts.every((p) => p.done !== null);
  const open = (i: number) => parts[i].done === null, all = parts.map((_, i) => i);
  const next = all.find((i) => i > last && open(i)) ?? all.find((i) => i >= from && open(i)) ?? all.find(open);
  return { path, parts, next: over ? null : next ?? null, count: parts.filter((p) => p.done !== null).length };
}

/**
 * The walk I am on now. Some paths begin again on another day, because something new has brought me here,
 * and so does every path that has come to its end. "goOn": I tapped on "Carry on where you stopped".
 */
export function walkOf(s: Store, path: Path, now: Date, goOn = false): OnPath | undefined {
  const on = s.paths[path.id], today = appDay(now);
  if (!on) return undefined;
  const sameDay = appDayOf(on.updatedAt) === today, over = placeOn(path, on).next === null;
  // On the main path the walk belongs to the open memory. If that one was put aside, or another one is open now, it begins again.
  if (path.memory === 'main' && on.memory && openMemory(s, today)?.id !== on.memory && !(sameDay && over)) return undefined;
  if (sameDay) return on;
  return over || (path.fresh && !goOn) ? undefined : on;
}

/** About how long the whole path takes, rounded to 5 minutes. */
export function pathMinutes(path: Path): number {
  const sum = path.parts.reduce((n, p) => n + p.choose.reduce((m, o) => m + (exerciseById(o.id)?.minutes ?? 0), 0) / p.choose.length, 0);
  return Math.max(5, Math.round(sum / 5) * 5);
}

/** The last main number of today. */
export const numberToday = (s: Store, now: Date): number | null => (s.number && appDayOf(s.number.at) === appDay(now) ? s.number.n : null);

export type Wait = { why: 'three weeks'; from: LocalDate } | { why: 'four or lower' | 'been there' | 'evening' };
/** Does this part have to wait? It stays open in the list all the same. */
export function waits(s: Store, path: Path, part: number, on: OnPath | undefined, now: Date): Wait | null {
  const today = appDay(now);
  switch (path.parts[part]?.waits) {
    case 'four or lower': return (numberToday(s, now) ?? 0) > WORDS_UP_TO ? { why: 'four or lower' } : null;
    case 'been there': return on?.been ? null : { why: 'been there' };
    case 'evening': return isEvening(now) ? null : { why: 'evening' };
    case 'three weeks': {
      const m = memoryById(s, on?.memory), from = addDays(m?.lookedOn ?? (m && lastWorked(s, m)) ?? today, LOOK_AGAIN_DAYS);
      return from > today ? { why: 'three weeks', from } : null;
    }
    default: return null;
  }
}

// ---- what comes next

export interface Suggestion { exercise: Exercise; when: string }

/** Everything that is needed to say whether an exercise makes sense now. */
interface Fit { store: Store; now: Date; done: ReadonlySet<string>; noDeep: boolean; path: Path | undefined }

/** Is this a good moment for this exercise? What the app would advise against is not offered. */
export function makesSense(e: Exercise, f: Fit): boolean {
  const { store: s, now } = f, today = appDay(now);
  if (s.off[e.id]?.off || f.done.has(e.id) || (e.evening && !isEvening(now))) return false;
  const m = f.path?.memory === 'main' ? openMemory(s, today) : eveningMemory(s, today) ?? memoryById(s, f.path?.memory ? s.paths[f.path.id]?.memory : null);
  if ((e.memory === 'lines' || e.memory === 'title') && !m && !f.path?.memory) return false; // only if I am working with a memory this evening
  if (e.deep && (f.noDeep || (e.memory === 'lines' && (deepOn(s, today) || isLate(now))))) return false;
  if (e.steps.some((x) => x.do === 'practise') && (numberToday(s, now) ?? 0) > WORDS_UP_TO) return false;
  const soon = (day: LocalDate | null, days: number) => day !== null && daysBetween(day, today) < days;
  if (e.id === 'another-ending' && m && soon(lastDone(s, e.id, m.id), DAYS_BETWEEN[e.id])) return false;
  if (e.id === 'whose-eyes' && soon(lastDone(s, e.id), DAYS_BETWEEN[e.id])) return false;
  if (e.id === 'weeks-later' && (!m || soon(lastWorked(s, m), DAYS_BETWEEN[e.id]))) return false;
  if (e.id === 'why-they-said-it') return m ? sortedOn(s, m.id) !== null && lastDone(s, e.id, m.id) === null : inARow(s.entries, now).some((x) => x.exerciseId === 'my-part');
  return true;
}

export interface WhatNext {
  /** the number went up by 3 or more: only these quiet things, and "Enough for now" */
  lot: Suggestion[] | null;
  /** something calm, offered first when the number went up a little, or when it was too much */
  calm: Suggestion | null;
  /** something for the body, first after an exercise that goes deep */
  body: Suggestion[];
  offers: Suggestion[];
  /** "For another day" */
  later: Suggestion[];
}

/** A walk, work with my hands, breathing, relaxing. */
export const isForBody = (e: Exercise): boolean => e.kind === 'body' || FOR_THE_BODY.some((o) => o.id === e.id);

const suggestions = (list: Offer[], ok: (e: Exercise) => boolean): Suggestion[] =>
  list.flatMap((o) => { const exercise = exerciseById(o.id); return exercise && ok(exercise) ? [{ exercise, when: o.when }] : []; });

/** What you have not done for longest comes first. */
function freshestFirst(list: Exercise[], entries: Entry[]): Exercise[] {
  const last = new Map<string, number>();
  for (const e of entries) if (e.exerciseId) last.set(e.exerciseId, ms(e.at));
  return [...list].sort((a, b) => (last.get(a.id) ?? 0) - (last.get(b.id) ?? 0));
}

/**
 * After the exercise "just". In this order: the next part of the path; what the exercise itself names; what usually follows.
 * part: the next part of the path, if I am on one and it is open now.
 */
export function whatNext(s: Store, just: Entry, now: Date, part: PathPart | null, path?: Path): WhatNext {
  const ex = exerciseById(just.exerciseId), row = inARow(s.entries, now).map((e) => e.exerciseId!);
  const none: WhatNext = { lot: null, calm: null, body: [], offers: [], later: [] };
  if (!ex) return none;
  const change = changeOf(just), off = (id: string) => !!s.off[id]?.off;
  if (change !== null && change <= -A_LOT) return { ...none, lot: suggestions(QUIET, (e) => !off(e.id)) };

  const worse = leftWorse(just), done = new Set([...row, ex.id]);
  const noDeep = worse || (row.length > 1 && row.slice(-2).every((id) => exerciseById(id)?.deep));
  const fit: Fit = { store: s, now, done, noDeep, path }, ok = (e: Exercise) => makesSense(e, fit);
  const taken = new Set<string>(), take = (x: Suggestion | undefined) => { if (x) taken.add(x.exercise.id); return x; };
  const ofStage = (stage: StageId): Suggestion | undefined => {
    const e = freshestFirst(EXERCISES.filter((x) => x.anytime && x.stage === stage && !x.deep && !taken.has(x.id) && ok(x)), s.entries)[0];
    return e && { exercise: e, when: T.stages[stage] };
  };

  // After going deep there is always something for the body, also if I have done it already today.
  const forBody = (e: Exercise) => !off(e.id) && e.id !== ex.id;
  const goesOn = part ? suggestions(part.choose, ok) : [];
  const deep = deepDay(just) !== null && !goesOn.some((x) => isForBody(x.exercise));
  const body = deep ? suggestions(FOR_THE_BODY, forBody) : [];
  if (deep && !body.length) body.push(...suggestions([QUIET[2]], () => true));
  body.forEach(take);

  const calm = !deep && worse && !goesOn.some((x) => x.exercise.stage === 'calm') ? take(ofStage('calm')) ?? null : null;
  const offers = goesOn.filter((x) => !taken.has(x.exercise.id));
  offers.forEach(take);
  // Some choices make sense only when I have been there.
  const been = just.partOf !== null || just.answers.some((a) => ex.steps.some((s) => s.id === a.step && s.do === 'outside' && s.later));
  const named = ((just.memory ? ex.nextMemory : undefined) ?? ex.next).filter((o) => been || !o.after);
  const later = suggestions(named.filter((o) => o.later), (e) => !off(e.id));
  if (!offers.length) for (const x of suggestions(named.filter((o) => !o.later), ok)) if (!taken.has(x.exercise.id) && offers.length < MOST) { take(x); offers.push(x); }
  // On a path its own choices are enough. Without one there are at least two.
  if (!part && !body.length) for (const stage of new Set([...USUAL_NEXT[ex.stage], ...STAGE_ORDER])) {
    if (offers.length + (calm ? 1 : 0) >= 2) break;
    const x = take(ofStage(stage));
    if (x) offers.push(x);
  }
  return { ...none, calm, body, offers, later };
}

/**
 * The number after this exercise is at least 2 lower than the first number of the evening. Only with an old memory,
 * and not if this exercise left the number as it was: the sentence would not fit to "4 before, 4 after".
 */
export function hasGoneDown(s: Store, e: Entry): boolean {
  const before = e.before[MAIN.id], after = e.after[MAIN.id], first = firstNumberOn(s, appDayOf(e.at));
  return e.memory !== null && typeof after === 'number' && !(typeof before === 'number' && after >= before) && first !== null && first - after >= DOWN;
}

/** Which part of the path an exercise belongs to. */
export const partOfPath = (pathId: string | null, exerciseId: string | null): number | null => {
  const i = pathById(pathId)?.parts.findIndex((p) => p.choose.some((o) => o.id === exerciseId)) ?? -1;
  return i >= 0 ? i : null;
};
