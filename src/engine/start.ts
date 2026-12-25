// BEFORE THE FIRST STEP: which old memory, and what the app has to say first. The number always comes before this, so that I never
// write about a memory on a bad day. The app advises, it never locks: every question here has a way past.
import { MAIN } from '../content/measures';
import { pathById } from '../content/paths';
import { appDay, daysBetween, type LocalDate } from '../data/dates';
import type { Memory } from '../data/schema';
import { WORDS_UP_TO } from './badDay';
import { find, measuresFor, type Ctx } from './exercise';
import { deepOn, firstNumberOn, hasLines, lastDone, lastWorked, memoryById, sortedOn, stands } from './memories';

/** From ten in the evening to four in the morning, exercises that go deep with an old memory are better at another time. */
export const isLate = (now: Date): boolean => now.getHours() >= 22 || now.getHours() < 4;
/** From six in the evening to four in the morning. */
export const isEvening = (now: Date): boolean => now.getHours() >= 18 || now.getHours() < 4;

/** The same memory again after this many days. */
export const DAYS_BETWEEN = { 'another-ending': 7, 'whose-eyes': 7, 'weeks-later': 21 } as const;
/** Every third day with the same memory, the app looks at the number. */
export const EVERY_THIRD = 3;

export type Reason = 'restingWorse' | 'resting' | 'secondDeep' | 'secondMemory' | 'soonMemory' | 'soonEyes' | 'soonWeeks' | 'late';
export type Gate =
  | { kind: 'good day' }
  | { kind: 'above four'; onPath: boolean }
  | { kind: 'about' }
  | { kind: 'which' }
  | { kind: 'not today'; reason: Reason; day: LocalDate | null }
  | { kind: 'third day'; nth: number }
  | { kind: 'lines'; titleOnly: boolean }
  | { kind: 'saved' }
  | { kind: 'sorted'; day: LocalDate }
  | { kind: 'not sorted' }
  | { kind: 'own part first' }
  | { kind: 'remarks' };

/** What this exercise needs from an old memory, here on this path. */
export function needs(c: Ctx): 'lines' | 'title' | null {
  const path = pathById(c.open.path), part = path && c.open.part !== null ? path.parts[c.open.part] : undefined;
  if (c.ex.memory === 'lines' || part?.lines) return 'lines';
  if (c.ex.memory === 'title') return 'title';
  return c.ex.memory === 'ask' && (path?.memory || c.open.about === 'memory') ? 'lines' : null;
}

/** The first reason that is true: the memory rests, the second deep exercise, the second memory, too soon, too late. */
export function reasonNotToday(c: Ctx): { reason: Reason; day: LocalDate | null } | null {
  const { store: s, ex, open, now } = c, today = appDay(now), lines = needs(c) === 'lines', m = memoryById(s, open.memory);
  const goesLater = ex.steps.some((x) => x.id === 'go'); // planning does not go deep, only going there
  if (m && lines && stands(m, today) === 'resting') return { reason: m.restWorse ? 'restingWorse' : 'resting', day: m.restUntil };
  if (ex.deep && !goesLater && deepOn(s, today)) return { reason: 'secondDeep', day: null };
  if (lines && s.memories.some((x) => x.id !== open.memory && x.days.includes(today))) return { reason: 'secondMemory', day: null };
  const soon = (day: LocalDate | null, days: number) => day !== null && daysBetween(day, today) < days;
  if (ex.id === 'another-ending' && m) { const day = lastDone(s, ex.id, m.id); if (soon(day, DAYS_BETWEEN[ex.id])) return { reason: 'soonMemory', day }; }
  if (ex.id === 'whose-eyes') { const day = lastDone(s, ex.id); if (soon(day, DAYS_BETWEEN[ex.id])) return { reason: 'soonEyes', day }; }
  if (ex.id === 'weeks-later' && m) { const day = lastWorked(s, m); if (soon(day, DAYS_BETWEEN[ex.id])) return { reason: 'soonWeeks', day }; }
  return ex.deep && lines && isLate(now) ? { reason: 'late', day: null } : null;
}

/** The third, sixth, ninth day with this memory, and the first number of the day is not lower than on the first day. */
export function thirdDay(c: Ctx, m: Memory): number | null {
  const today = appDay(c.now), nth = m.days.length + 1;
  if (m.days.includes(today) || nth % EVERY_THIRD !== 0) return null;
  const first = firstNumberOn(c.store, m.days[0]), given = c.open.before[MAIN.id], now = firstNumberOn(c.store, today) ?? (typeof given === 'number' ? given : null);
  return first !== null && now !== null && now >= first ? nth : null;
}

/** The next thing that has to be settled before the first step. null = begin. */
export function gateOf(c: Ctx): Gate | null {
  const { store: s, ex, open } = c, past = (x: Gate['kind'] | 'lines written' | 'title only') => open.passed.includes(x), n = open.before[MAIN.id];
  const words = ex.steps.some((x) => x.do === 'practise'), path = pathById(open.path);
  if (measuresFor(ex).length && !open.partOf) {
    if (typeof n !== 'number' && (ex.deep || words) && !past('good day')) return { kind: 'good day' };
    const onPath = !!path && open.part !== null && path.parts[open.part].waits === 'four or lower';
    if (typeof n === 'number' && n > WORDS_UP_TO && (words || onPath)) return { kind: 'above four', onPath };
  }
  if (open.partOf) return null;
  if (ex.memory === 'ask' && !path && open.about === null) return { kind: 'about' };
  const need = needs(c);
  if (need && open.memory === null) return { kind: 'which' };
  if (!past('not today')) { const r = reasonNotToday(c); if (r) return { kind: 'not today', ...r }; }
  const m = memoryById(s, open.memory);
  if (m && need === 'lines' && !past('third day')) { const nth = thirdDay(c, m); if (nth) return { kind: 'third day', nth }; }
  if (need && !m) return { kind: 'lines', titleOnly: need === 'title' };
  if (m && need === 'lines' && !hasLines(m) && m.titleOnlyOn !== appDay(c.now)) return { kind: 'lines', titleOnly: false };
  if (past('lines written') && !past('saved')) return { kind: 'saved' };
  if (ex.id === 'my-part' && m && !past('sorted')) { const day = sortedOn(s, m.id); if (day) return { kind: 'sorted', day }; }
  if (ex.id === 'another-ending' && m && !past('not sorted') && !sortedOn(s, m.id)) return { kind: 'not sorted' };
  if (ex.id === 'why-they-said-it' && !past('own part first') && (m ? !sortedOn(s, m.id) : !find('my-part/sentence', c))) return { kind: 'own part first' };
  if (words && (s.remarks?.list.length ?? 0) > 0 && !past('remarks')) return { kind: 'remarks' };
  return null;
}
