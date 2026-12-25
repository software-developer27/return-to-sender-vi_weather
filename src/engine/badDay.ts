// A BAD DAY. It begins with a tap, or with a number of 7 or more, and it ends with "It is better now" or at four in the morning.
import type { Exercise } from '../content/types';
import { appDay } from '../data/dates';
import type { BadDay, Store } from '../data/schema';

/** From this number up it is a bad day. */
export const BAD_FROM = 7;
/** Harsh words for practice only with this number or a lower one. */
export const WORDS_UP_TO = 4;

/** The bad day, if today is one. */
export const badDayNow = (s: Store, now: Date): BadDay | null => (s.badDay && !s.badDay.over && s.badDay.day === appDay(now) ? s.badDay : null);

/** One of the eight quiet exercises that are open on a bad day. */
export const isQuiet = (e: Exercise | undefined): boolean => !!e?.badDay;
