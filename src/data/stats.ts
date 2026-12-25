// The numbers on the My changes page. No screen code here, so they are easy to test.
import { exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import { changeOf, lastingChange } from '../engine/next';
import type { Entry, Store } from './schema';
import { addDays, appDay, appDayOf, daysBetween, ms, type LocalDate } from './dates';

export interface BeforeAfter { exerciseId: string; title: string; times: number; pairs: number; before: number; after: number; /** average on another day, after an exercise that goes deep */ later: number | null }

/** How often an exercise left you better, the same or worse, and how often it was too much. One point is enough to count. */
export interface Effect { better: number; same: number; worse: number; tooMuch: number }

const change = (e: Entry): number | null => (exerciseById(e.exerciseId)?.deep ? lastingChange(e) : changeOf(e));

export function effects(s: Pick<Store, 'entries'>): Map<string, Effect> {
  const out = new Map<string, Effect>();
  for (const e of s.entries) {
    if (!e.exerciseId || e.partOf) continue;
    const x = out.get(e.exerciseId) ?? { better: 0, same: 0, worse: 0, tooMuch: 0 };
    const c = e.finished ? change(e) : null;
    if (e.tooMuch) x.tooMuch++;
    else if (c !== null) x[c >= 1 ? 'better' : c <= -1 ? 'worse' : 'same']++;
    out.set(e.exerciseId, x);
  }
  return out;
}

/** Worse or too much at least twice, and not at least twice as often better: a little more good than harm is not enough. */
export const tooLittleGood = (x: Effect): boolean => {
  const bad = x.worse + x.tooMuch;
  return bad >= 2 && x.better < 2 * bad;
};

/** The exercises about which the app asks whether you still want them. If you said "keep it", only what came after that counts. */
export function askAbout(s: Pick<Store, 'entries' | 'off'>): Set<string> {
  const answered = (e: Entry): boolean => { const said = e.exerciseId ? s.off[e.exerciseId] : undefined; return !!said && ms(e.at) <= ms(said.updatedAt); };
  const since = effects({ entries: s.entries.filter((e) => !answered(e)) });
  return new Set([...since].filter(([id, x]) => tooLittleGood(x) && !exerciseById(id)?.experiment).map(([id]) => id));
}

const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;

/** The two numbers of one entry: around the exercise, or inside it ("How true does this sentence about you feel?"). */
function pairOf(e: Entry, measure: string): [number, number] | null {
  const inside = (step: string) => e.answers.find((a) => a.step === step)?.value;
  const [b, a] = measure === MAIN.id ? [e.before[measure], e.after[measure]] : [inside('true-before'), inside('true-after')];
  return typeof b === 'number' && typeof a === 'number' ? [b, a] : null;
}

/** For each exercise: how often it was finished, and the averages for one question where both numbers were given. Also the ones that were only ever too much. */
export function beforeAfter(s: Pick<Store, 'entries'>, measure: string): BeforeAfter[] {
  const by = new Map<string, Entry[]>();
  for (const e of s.entries) if (e.exerciseId && !e.partOf && (e.finished || e.tooMuch)) by.set(e.exerciseId, [...(by.get(e.exerciseId) ?? []), e]);
  return [...by].map(([exerciseId, list]) => {
    const pairs = list.flatMap((e) => { const p = e.finished ? pairOf(e, measure) : null; return p ? [p] : []; });
    const later = measure === MAIN.id ? list.flatMap((e) => (typeof e.onceMore?.n === 'number' ? [e.onceMore.n] : [])) : [];
    return {
      exerciseId, title: exerciseById(exerciseId)?.title ?? list[list.length - 1].title, times: list.filter((e) => e.finished).length, pairs: pairs.length,
      before: pairs.length ? average(pairs.map((p) => p[0])) : 0, after: pairs.length ? average(pairs.map((p) => p[1])) : 0,
      later: later.length ? average(later) : null,
    };
  }).filter((r) => measure === MAIN.id || r.pairs > 0).sort((a, b) => b.times - a.times || a.title.localeCompare(b.title));
}

/** On which days a sign was ticked, oldest first. */
export const noticedOn = (s: Pick<Store, 'lookBacks'>, sign: string): LocalDate[] => s.lookBacks.filter((l) => l.signs.some((x) => x.id === sign)).map((l) => appDayOf(l.at));

/** I opened the app on fewer days than in the two weeks before. Only if I had it four weeks ago already. */
export function openedLessOften(s: Pick<Store, 'opened'>, now: Date): boolean {
  const today = appDay(now), days = [...s.opened].sort(), from = (n: number) => addDays(today, -n);
  if (!days.length || daysBetween(days[0], today) < 28) return false;
  const lately = days.filter((d) => d > from(14)).length, before = days.filter((d) => d > from(28) && d <= from(14)).length;
  return lately < before;
}

/** Four look backs in a row without a tick, and at least twelve exercises in this time. */
export function nothingFitted(s: Pick<Store, 'lookBacks' | 'entries'>): boolean {
  const last = s.lookBacks.slice(-4);
  if (last.length < 4 || last.some((l) => l.signs.length > 0)) return false;
  const from = s.lookBacks.length > 4 ? ms(s.lookBacks[s.lookBacks.length - 5].at) : 0;
  return s.entries.filter((e) => e.exerciseId && e.finished && ms(e.at) > from).length >= 12;
}

/** 4 stays 4, and 4.25 becomes 4.3 */
export const oneDecimal = (n: number): string => String(Math.round(n * 10) / 10);
