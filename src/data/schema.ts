// What the app saves. Reading it back, gently, is in read.ts.
// To save something new: add it here and to emptyStore, read it in read.ts (older data will not have it), join it in merge.ts, and add a test.
import type { LocalDate, Time } from './dates';

/** Raise this only when older data has to be changed before it can be used. Then change it in read.ts, and keep the test with old data. */
export const SCHEMA_VERSION = 1;

export type Theme = 'system' | 'light' | 'dark';
export type TextSize = 'normal' | 'large' | 'larger';

export interface Pair { label: string; text: string }
/** An answer: a text or one choice, a number, several lines, or lines that each have a name. */
export type Value = string | number | string[] | Pair[];
/** Numbers from 0 to 10 by question; null means skipped. */
export type Ratings = Record<string, number | null>;

/** The question is saved with the answer, so old entries stay right when the wording in the app changes. */
export interface Answer {
  step: string;
  ask: string;
  value: Value;
  /** harsh words: shown only after a tap */
  covered?: true;
  /** a tap or a number, not my own words. It stays when a memory is thrown away. */
  tap?: true;
}

export interface Entry {
  id: string;
  /** null for a free note */
  exerciseId: string | null;
  title: string;
  startedAt: Time;
  at: Time;
  finished: boolean;
  before: Ratings;
  after: Ratings;
  /** the main number once more, on another day after an exercise that goes deep; null inside = skipped */
  onceMore: { at: Time; n: number | null } | null;
  answers: Answer[];
  note: string;
  /** the path you were on; null = none */
  path: string | null;
  /** the old memory it belongs to; null = none */
  memory: string | null;
  /** "How did it go?": the entry with the first part of this exercise; null = this is the first part */
  partOf: string | null;
  /** you stopped because it was too much */
  tooMuch: boolean;
  /** the version of the app it was written in */
  version: string;
  updatedAt: Time;
}

/** One old memory: a title and four short lines, written once. */
export interface Memory {
  id: string;
  /** memory 1, memory 2 ... The table shows this number instead of the title. */
  number: number;
  title: string;
  place: string;
  who: string;
  said: string;
  worst: string;
  state: 'waiting' | 'open' | 'aside' | 'resting' | 'told';
  /** the day it was put aside: from the next day on it can be chosen again */
  asideOn: LocalDate | null;
  /** the first day on which it no longer rests */
  restUntil: LocalDate | null;
  /** it rests because I felt worse on the day after */
  restWorse: boolean;
  /** the days on which I worked with its lines */
  days: LocalDate[];
  /** "Only the title for now": on this day the app does not ask for the lines again */
  titleOnlyOn: LocalDate | null;
  /** part 2 of the path "An old memory came back" was on this day: three weeks later the app asks whether I want to look again */
  lookedOn: LocalDate | null;
  createdAt: Time;
  updatedAt: Time;
}

/** What is left of a memory that was thrown away, so that an older backup does not bring it back. No words. */
export interface Thrown { id: string; number: number; at: Time }

/** A look back: the signs that I ticked. What is not ticked is not saved, and not counted against me. */
export interface LookBack { id: string; at: Time; signs: { id: string; text: string }[] }

export interface Timer { step: string; total: number; endsAt: number | null; left: number }

/** The exercise you are in the middle of. */
export interface OpenExercise {
  exerciseId: string;
  startedAt: Time;
  /** how often it was done before: picks the next version of a question */
  round: number;
  /** where you are: 'before' (the number), 'start' (which memory, and questions of the app), the id of a step, or 'after' (the number) */
  at: string;
  path: string | null;
  /** which part of the path, counted from 0 */
  part: number | null;
  /** the old memory: its id, or 'new' as long as it has no title */
  memory: string | null;
  /** "Is it about an old memory, or about something new?" */
  about: 'memory' | 'new' | null;
  /** questions of the app that are settled, for example "Start it anyway" */
  passed: string[];
  before: Ratings;
  after: Ratings;
  /** the numbers before were given a few minutes ago, so they are not asked again */
  carried: boolean;
  answers: Record<string, Value>;
  /** "How did it go?": the entry with the first part */
  partOf: string | null;
  timer: Timer | null;
  updatedAt: Time;
}

/** How far you are on one path: the exercises you did on it, in this order. */
export interface OnPath {
  startedAt: Time;
  done: string[];
  /** the old memory it is about */
  memory: string | null;
  /** the part it starts with: 2 for a memory that is sorted already, 3 for a look three weeks later */
  from: number;
  /** "Does this remind you of something from long ago?" was asked */
  asked: boolean;
  /** "I have been there" */
  been: boolean;
  updatedAt: Time;
}

/** Something that helps you on a bad day, in your own words. */
export interface Help { id: string; text: string; at: Time }

export interface BadDay {
  day: LocalDate;
  because: 'number' | 'tap';
  /** the number was skipped once, so it is not asked again on this day */
  skipped: boolean;
  /** "It is better now" */
  over: boolean;
  at: Time;
}

/** A question that comes back: how often it was asked, and from when on it may come again. */
export interface Ask { times: number; next: LocalDate; off: boolean; updatedAt: Time }

export interface Store {
  schemaVersion: number;
  createdAt: Time;
  settings: {
    theme: Theme; textSize: TextSize; sound: boolean; noteButton: boolean;
    /** a voice reads the guided times */
    readAloud: boolean;
    /** which voice; null = the first one that fits */
    voice: string | null;
    /** covered texts and titles of memories go into the table, too */
    coveredInTable: boolean;
  };
  /** the two pages of the first start were shown */
  welcomed: boolean;
  entries: Entry[];
  memories: Memory[];
  thrown: Thrown[];
  /** the old memory of this evening */
  evening: { day: LocalDate; memory: string } | null;
  lookBacks: LookBack[];
  /** your own signs of change; null means the ones that came with the app */
  signs: { id: string; text: string }[] | null;
  /** notes on an exercise, by exercise id */
  exerciseNotes: Record<string, { text: string; updatedAt: Time }>;
  open: OpenExercise | null;
  /** an exercise that was put down because a quiet one had to come first */
  parked: OpenExercise | null;
  /** "Wait an hour first": the exercise that waits, and when its hour ends */
  hour: { endsAt: number; open: OpenExercise } | null;
  /** your paths, by path id */
  paths: Record<string, OnPath>;
  /** the path you are on now; null = none */
  pathNow: string | null;
  /** the day on which a path came to its end: a look back may follow */
  pathEnded: LocalDate | null;
  /** exercises that you took out, by exercise id */
  off: Record<string, { off: boolean; updatedAt: Time }>;
  /** the three experiments: when you decided to keep them or take them out */
  decided: Record<string, { keep: boolean; updatedAt: Time }>;
  badDay: BadDay | null;
  /** the main number you gave last. For ten minutes it is also the number before the next exercise, unless it is spent: I skipped the one after it. */
  number: { n: number; at: Time; spent: boolean } | null;
  /** what helps you on a bad day */
  helps: Help[];
  /** up to five sentences against the harsh voice. day = when I wrote them, read = the days on which I read them aloud */
  sentences: { list: string[]; day: LocalDate; read: LocalDate[]; updatedAt: Time } | null;
  /** my calm answers */
  calm: { id: string; text: string; from: string; at: Time }[];
  /** harsh remarks for practice, the mildest first, each with a calm answer */
  remarks: { list: { text: string; answer: string }[]; updatedAt: Time } | null;
  /** jobs for a bad day */
  jobs: { list: string[]; updatedAt: Time } | null;
  /** questions that come back, by name */
  asks: Record<string, Ask>;
  /** how many questions were answered or skipped today */
  askedToday: { day: LocalDate; n: number } | null;
  /** the days on which the app was open */
  opened: LocalDate[];
  /** ids of deleted entries, so that loading an old backup does not bring them back */
  deleted: string[];
  /** the version you last used; the app tells you when it has changed */
  seenVersion: string | null;
  lastBackupAt: Time | null;
}

export const emptyStore = (now: Time): Store => ({
  schemaVersion: SCHEMA_VERSION,
  createdAt: now,
  settings: { theme: 'system', textSize: 'normal', sound: false, noteButton: false, readAloud: true, voice: null, coveredInTable: false },
  welcomed: false,
  entries: [], memories: [], thrown: [], evening: null, lookBacks: [], signs: null, exerciseNotes: {},
  open: null, parked: null, hour: null, paths: {}, pathNow: null, pathEnded: null, off: {}, decided: {},
  badDay: null, number: null, helps: [], sentences: null, calm: [], remarks: null, jobs: null,
  asks: {}, askedToday: null, opened: [], deleted: [], seenVersion: null, lastBackupAt: null,
});
