// THE QUESTIONS WITH NUMBERS. One before and after an exercise, and one inside three exercises. About the day: no questions.
import type { Measure } from './types';

/** The average before and after an exercise shows only after this many times. */
export const ENOUGH_TIMES = 5;

export const MEASURES: Measure[] = [
  {
    id: 'how-much-worse', name: 'How much worse you felt', ask: 'How much worse do you feel right now because of what was said?',
    low: 'Not worse at all', high: 'As bad as it can get', better: 'lower', when: 'exercise',
  },
  {
    id: 'how-true', name: 'How true it felt', ask: 'How true does this sentence about you feel right now?',
    low: 'Not true at all', high: 'Completely true', better: 'lower', when: 'inside',
  },
];

/** The main number: from 7 up it is a bad day, and with 5 or more there are no harsh words for practice. */
export const MAIN = MEASURES[0];
/** The number inside three exercises. */
export const INSIDE = MEASURES[1];
