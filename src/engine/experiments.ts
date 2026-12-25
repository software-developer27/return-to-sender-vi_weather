// THE THREE EXPERIMENTS. After three times the app shows how it went, and I decide whether the exercise stays.
import { EXERCISES, exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import { T } from '../content/texts';
import type { Exercise } from '../content/types';
import type { Entry, Store } from '../data/schema';
import { lastingChange } from './next';

export const EXPERIMENTS: Exercise[] = EXERCISES.filter((e) => e.experiment);
export const TIMES = 3;

/** Judged by what happens in real life ("Did you carry on?"), and not by a number. */
export const byRealLife = (ex: Exercise): boolean => ex.steps.some((s) => s.id === 'carried-on');

/**
 * The times that count. For an exercise that goes deep the number on another day counts; until it is there, this time does not count yet.
 * If I skipped it, the one right after counts.
 */
export function timesThatCount(s: Store, ex: Exercise): Entry[] {
  const mine = s.entries.filter((e) => e.exerciseId === ex.id && e.finished);
  if (byRealLife(ex)) return mine.filter((e) => e.partOf !== null && e.answers.some((a) => a.step === 'carried-on'));
  return mine.filter((e) => typeof e.before[MAIN.id] === 'number' && (!ex.deep || e.onceMore !== null) && lastingChange(e) !== null);
}

/** How it went in the last three times: how often I felt worse, or how often I carried on. */
export function howItWent(s: Store, ex: Exercise): { lines: [string, string]; speaksFor: 'keep' | 'out' | null } {
  const last = timesThatCount(s, ex).slice(-TIMES);
  if (byRealLife(ex)) {
    const n = last.filter((e) => e.answers.some((a) => a.step === 'carried-on' && a.value === T.questions.yes)).length;
    return { lines: [T.experiments.usedThree, T.experiments.carriedOn[n]], speaksFor: n >= 2 ? 'keep' : 'out' };
  }
  const n = last.filter((e) => (lastingChange(e) ?? 0) < 0).length;
  return { lines: [T.experiments.threeTimes, T.experiments.worse[n]], speaksFor: n === 0 ? 'keep' : n === 1 ? null : 'out' };
}

/** Is it time to decide? */
export const toDecide = (s: Store, id: string | null): boolean => {
  const ex = exerciseById(id);
  return !!ex?.experiment && !s.decided[ex.id] && !s.off[ex.id]?.off && timesThatCount(s, ex).length >= TIMES;
};
