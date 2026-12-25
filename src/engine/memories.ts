// OLD MEMORIES: where each one stands, what is known about it, and the numbers that belong to it. Changes are in data/actions.ts.
import { MAIN } from '../content/measures';
import { exerciseById } from '../content/exercises';
import { appDayOf, type LocalDate } from '../data/dates';
import type { Entry, Memory, Store } from '../data/schema';

export type Stands = Memory['state'];
/** So long a memory rests. */
export const REST_DAYS = 14;
/** The title is short, so that it never becomes the story. */
export const TITLE_LENGTH = 30;
/** Longer lines get a sentence of the app. */
export const LONG_LINE = 200;

/** A rest ends by itself. */
export const stands = (m: Memory, today: LocalDate): Stands => (m.state === 'resting' && (m.restUntil === null || m.restUntil <= today) ? 'waiting' : m.state);

export const memoryById = (s: Store, id: string | null | undefined): Memory | undefined => (id ? s.memories.find((m) => m.id === id) : undefined);
/** The one I am working on: only one at a time. */
export const openMemory = (s: Store, today: LocalDate): Memory | undefined => s.memories.find((m) => stands(m, today) === 'open');
export const hasLines = (m: Memory): boolean => [m.place, m.who, m.said, m.worst].some((x) => x.trim() !== '');

/** The old memory of this evening. */
export const eveningMemory = (s: Store, today: LocalDate): Memory | undefined => (s.evening?.day === today ? memoryById(s, s.evening.memory) : undefined);

const finishedWith = (s: Store, memory: string, exerciseId?: string): Entry[] =>
  s.entries.filter((e) => e.memory === memory && e.finished && (!exerciseId || e.exerciseId === exerciseId));
const lastDay = (list: Entry[]): LocalDate | null => (list.length ? appDayOf(list[list.length - 1].at) : null);

/** The day on which I sorted what was said in this memory; null = not yet. */
export const sortedOn = (s: Store, memory: string): LocalDate | null => lastDay(finishedWith(s, memory, 'my-part'));
export const lastDone = (s: Store, exerciseId: string, memory?: string): LocalDate | null =>
  lastDay(memory ? finishedWith(s, memory, exerciseId) : s.entries.filter((e) => e.exerciseId === exerciseId && e.finished && e.partOf === null));

/** The last day on which I worked with this memory. */
export function lastWorked(s: Store, m: Memory): LocalDate | null {
  const a = lastDay(finishedWith(s, m.id)), b = m.days[m.days.length - 1] ?? null;
  return a && b ? (a > b ? a : b) : a ?? b;
}

/** For "Which memory?": what was put aside today stays in the drawer until tomorrow. */
export function groups(s: Store, today: LocalDate): { stands: Stands; list: Memory[] }[] {
  const order: Stands[] = ['open', 'waiting', 'aside', 'resting', 'told'];
  return order.map((x) => ({
    stands: x,
    list: s.memories.filter((m) => stands(m, today) === x && !(x === 'aside' && m.asideOn === today)).sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1)),
  })).filter((g) => g.list.length > 0);
}

/** The last entry of an exercise with this memory. */
export const lastEntry = (s: Store, exerciseId: string, memory: string): Entry | undefined => finishedWith(s, memory, exerciseId).at(-1);

/** The numbers of one memory, day by day: the first and the last one, and the number once more on another day. */
export function numbersOf(s: Store, memory: string): { day: LocalDate; before: number | null; after: number | null }[] {
  const out = new Map<LocalDate, { before: number | null; after: number | null }>();
  const put = (day: LocalDate, before: number | null | undefined, after: number | null | undefined) => {
    const x = out.get(day) ?? { before: null, after: null };
    out.set(day, { before: x.before ?? before ?? null, after: after ?? x.after });
  };
  for (const e of s.entries) {
    if (e.memory !== memory) continue;
    if (typeof e.before[MAIN.id] === 'number' || typeof e.after[MAIN.id] === 'number') put(appDayOf(e.at), e.before[MAIN.id], e.after[MAIN.id]);
    if (typeof e.onceMore?.n === 'number') put(appDayOf(e.onceMore.at), e.onceMore.n, null);
  }
  return [...out].sort(([a], [b]) => (a < b ? -1 : 1)).map(([day, x]) => ({ day, ...x }));
}

/** The first number I gave on a day. */
export function firstNumberOn(s: Store, day: LocalDate): number | null {
  const e = s.entries.find((x) => x.exerciseId && appDayOf(x.startedAt) === day && typeof x.before[MAIN.id] === 'number');
  return e ? (e.before[MAIN.id] as number) : null;
}

// ---- exercises that go deep

/** The day on which this entry went deep. "Go back to a place I avoid" counts on the day when I go, not when I plan it. */
export function deepDay(e: Entry): LocalDate | null {
  const ex = exerciseById(e.exerciseId);
  if (!ex?.deep || !(e.finished || e.tooMuch)) return null;
  const goes = ex.steps.some((s) => s.do === 'outside');
  return !goes || e.partOf || e.answers.some((a) => a.step === 'go') ? appDayOf(e.at) : null;
}
export const deepOn = (s: Store, day: LocalDate): boolean => s.entries.some((e) => deepDay(e) === day);

/** Was this a day with an old memory? A memory that was only put aside does not count. */
export const memoryOn = (s: Store, day: LocalDate): boolean => s.memories.some((m) => m.days.includes(day))
  || s.entries.some((e) => e.memory !== null && ['lines', 'title', 'ask'].includes(exerciseById(e.exerciseId)?.memory ?? '') && appDayOf(e.at) === day);
