// QUESTIONS WHEN I OPEN THE APP: one at a time, two a day at most, always in this order. Every one of them can be skipped.
import { exerciseById } from '../content/exercises';
import { LOOK_BACK_DAYS } from '../content/signs';
import { addDays, appDay, appDayOf, daysBetween, ms, type LocalDate } from '../data/dates';
import type { Entry, Store } from '../data/schema';
import { badDayNow } from './badDay';
import { deepDay, deepOn, memoryById, memoryOn } from './memories';
import { LOOK_AGAIN_DAYS } from './next';

export const A_DAY = 2;
/** The number once more: after this many days it is too late to ask. */
const ONCE_MORE_DAYS = 14;
/** Real occasions: again after "Not yet", and how often at most. */
export const NOT_YET_DAYS = 3;
const OCCASIONS_MOST = 5;
/** The short answer: again after this many days, how often at most, and until there are three occasions. */
export const USED_DAYS = 7;
const USED_MOST = 10;
const USED_ENOUGH = 3;
const ASIDE_TIMES = 5;
/** After "Not now" and after "Skip" */
export const AGAIN_DAYS = 7;
/** At the end of a path the app asks for a look back only if the last one is this long ago. */
export const LOOK_BACK_AT_END = 7;

export type Question =
  | { kind: 'once more'; day: LocalDate; entries: string[] }
  | { kind: 'slept'; entry: string }
  | { kind: 'occasion'; entry: string; exercise: string; ask: string }
  | { kind: 'used'; entry: string; ask: string }
  | { kind: 'aside' }
  | { kind: 'again'; memory: string }
  | { kind: 'look back' };

/** The name under which the app remembers when a question may come again. */
export const nameOf = (q: Question): string =>
  q.kind === 'occasion' || q.kind === 'slept' ? `${q.kind}/${q.entry}` : q.kind === 'again' ? `again/${q.memory}` : q.kind;

/** Entries with a second part ("How did it go?") that is still open. */
export function openSecondParts(s: Store, exerciseId?: string): Entry[] {
  const second = new Set(s.entries.flatMap((e) => (e.partOf ? [e.partOf] : [])));
  return s.entries.filter((e) => e.finished && e.partOf === null && (!exerciseId || e.exerciseId === exerciseId) && !second.has(e.id)
    && !!exerciseById(e.exerciseId)?.steps.some((x) => x.later) && !e.answers.some((a) => a.step === 'go') && e.answers.length > 0);
}

/** Days since the last look back, or since the first exercise. null = too early, or there is nothing yet. */
export function lookBackDue(s: Store, now: Date): boolean {
  const today = appDay(now), last = s.lookBacks.at(-1), first = s.entries.find((e) => e.exerciseId);
  if (!first || deepOn(s, today) || badDayNow(s, now)) return false;
  const since = daysBetween(last ? appDayOf(last.at) : appDayOf(first.at), today);
  return since >= LOOK_BACK_DAYS || (s.pathEnded !== null && atPathEnd(s, now) && (!last || appDayOf(last.at) < s.pathEnded));
}
/** Enough time since the last look back, or since my first exercise, so that the end of a path is a good moment for one. */
export const atPathEnd = (s: Store, now: Date): boolean => { const from = s.lookBacks.at(-1) ?? s.entries.find((e) => e.exerciseId); return !!from && daysBetween(appDayOf(from.at), appDay(now)) >= LOOK_BACK_AT_END; };

/** Everything that is due, in the fixed order. */
export function dueQuestions(s: Store, now: Date): Question[] {
  const today = appDay(now), yesterday = addDays(today, -1), out: Question[] = [];
  const mayCome = (q: Question) => { const a = s.asks[nameOf(q)]; return !a || (!a.off && a.next <= today); };
  const times = (q: Question) => s.asks[nameOf(q)]?.times ?? 0;

  // 1. the number once more, on another day after an exercise that goes deep
  const deep = s.entries.filter((e) => { const d = deepDay(e); return d !== null && d < today && daysBetween(d, today) <= ONCE_MORE_DAYS && e.onceMore === null; });
  if (deep.length) out.push({ kind: 'once more', day: deepDay(deep[deep.length - 1])!, entries: deep.map((e) => e.id) });

  // 2. the morning after an exercise for the night
  const night = s.entries.findLast((e) => e.finished && isForNight(e.exerciseId) && appDayOf(e.at) === yesterday);
  if (night && !night.answers.some((a) => a.step === 'slept')) { const q: Question = { kind: 'slept', entry: night.id }; if (mayCome(q)) out.push(q); }

  // 3. and 4. something in real life
  for (const e of openSecondParts(s)) {
    const ex = exerciseById(e.exerciseId)!, step = ex.steps.find((x) => x.later && x.do === 'outside');
    if (ex.id === 'short-answer' || step?.do !== 'outside' || appDayOf(e.at) >= today) continue;
    const q: Question = { kind: 'occasion', entry: e.id, exercise: ex.id, ask: step.question ?? step.ask };
    if (mayCome(q) && times(q) < OCCASIONS_MOST) out.push(q);
  }
  const answer = s.entries.findLast((e) => e.finished && e.partOf === null && e.exerciseId === 'short-answer' && e.answers.some((a) => a.step === 'answer'));
  const used = exerciseById('short-answer')?.steps.find((x) => x.id === 'used');
  if (answer && used?.do === 'outside' && appDayOf(answer.at) < today && !s.off['short-answer']?.off && s.entries.filter((e) => e.exerciseId === 'short-answer' && e.partOf).length < USED_ENOUGH) {
    const q: Question = { kind: 'used', entry: answer.id, ask: used.ask };
    if (mayCome(q) && times(q) < USED_MOST) out.push(q);
  }

  // 5. put aside five times, counted over all memories, since I was asked the last time
  const since = s.asks.aside?.updatedAt, aside = s.entries.filter((e) => e.exerciseId === 'put-aside' && e.finished && (!since || ms(e.at) > ms(since)));
  if (aside.length >= ASIDE_TIMES && appDayOf(aside[aside.length - 1].at) < today && s.memories.length > 0) out.push({ kind: 'aside' });

  // 6. a second look at an old memory. Not on the day after an old memory.
  if (!memoryOn(s, yesterday)) for (const m of s.memories) {
    if (!m.lookedOn || addDays(m.lookedOn, LOOK_AGAIN_DAYS) > today) continue;
    const q: Question = { kind: 'again', memory: m.id };
    if (mayCome(q)) { out.push(q); break; }
  }

  // 7. the look back
  if (lookBackDue(s, now) && mayCome({ kind: 'look back' })) out.push({ kind: 'look back' });
  return out;
}

const isForNight = (id: string | null): boolean => id === 'list-for-tomorrow' || id === 'walk-in-my-mind';

/** The question on Today now. Never on a bad day, and never more than two a day. */
export function questionNow(s: Store, now: Date): Question | null {
  if (badDayNow(s, now) || (s.askedToday?.day === appDay(now) && s.askedToday.n >= A_DAY)) return null;
  return dueQuestions(s, now).find((q) => q.kind !== 'again' || memoryById(s, q.memory)) ?? null;
}
