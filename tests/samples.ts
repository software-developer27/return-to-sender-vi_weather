// Helpers for the tests: they do a whole exercise the way a person does it, screen by screen, and answer what the app asks.
// The rules are about the real exercises of this app, so the tests use those.
import { exerciseById } from '../src/content/exercises';
import { MAIN } from '../src/content/measures';
import { T } from '../src/content/texts';
import * as act from '../src/data/actions';
import { isoLocal } from '../src/data/dates';
import { emptyStore, type Store, type Value } from '../src/data/schema';
import { screensOf } from '../src/engine/exercise';
import { gateOf, type Gate } from '../src/engine/start';

/** A moment in the time zone of the test: "2027-01-04 20:00" */
export const at = (s: string) => new Date(`${s.replace(' ', 'T')}:00`);
export const plus = (d: Date, minutes: number) => new Date(d.getTime() + minutes * 60_000);
export const fresh = (when = '2027-01-04 09:00'): Store => ({ ...emptyStore(isoLocal(at(when))), welcomed: true });

export interface How {
  before?: number | null; after?: number | null;
  path?: string;
  /** how long it takes */
  minutes?: number;
  answers?: Record<string, Value>;
  /** which memory: an id, or the title of a new one */
  memory?: string; newMemory?: string; titleOnly?: boolean;
  /** what I tap when the app asks something before the first step. Without it: go on. */
  gate?: (g: Gate, s: Store, now: Date) => Store;
  /** stop at this screen */
  until?: string;
}
export interface Done { s: Store; seen: string[]; gates: Gate[]; now: Date }

/** Does an exercise from start to finish (or until a screen), and remembers what came up. */
export function go(s: Store, id: string, when: string | Date, how: How = {}): Done {
  const ex = exerciseById(id)!, begin = typeof when === 'string' ? at(when) : when, end = plus(begin, how.minutes ?? 3);
  let x = act.startExercise(s, ex, begin, { path: how.path });
  return walk(x, begin, end, how);
}
export function walk(s: Store, begin: Date, end: Date, how: How = {}): Done {
  let x = s;
  const seen: string[] = [], gates: Gate[] = [], started = x.open?.startedAt;
  for (let i = 0; i < 80 && x.open && x.open.startedAt === started; i++) {
    const c = act.contextOf(x, begin)!, place = x.open.at;
    if (place === how.until) break;
    if (place === 'start') {
      const g = gateOf(c);
      if (!g) throw new Error('at the start, but nothing to settle');
      gates.push(g); seen.push(`start: ${g.kind}`);
      if (how.gate && g.kind !== 'which' && g.kind !== 'lines') { x = how.gate(g, x, begin); continue; }
      if (g.kind === 'which') x = act.chooseMemory(x, how.memory ?? 'new', begin);
      else if (g.kind === 'about') x = act.setAbout(x, how.memory || how.newMemory ? 'memory' : 'new', begin);
      else if (g.kind === 'lines') x = act.saveLines(x, { title: how.newMemory ?? 'The summer party', said: 'Said: a harsh sentence', who: 'M' }, g.titleOnly || !!how.titleOnly, begin);
      else if (g.kind === 'above four') x = act.setRating(act.askNumberAgain(x, begin), 'before', MAIN.id, 4, begin);
      else x = act.passGate(x, g.kind, begin);
      continue;
    }
    seen.push(place);
    if (place === 'before') { if (how.before !== undefined) x = act.setRating(x, 'before', MAIN.id, how.before, begin); x = act.goOn(x, begin); continue; }
    if (place === 'after') { if (how.after !== undefined) x = act.setRating(x, 'after', MAIN.id, how.after, end); x = act.goOn(x, end); continue; }
    if (!screensOf(c).some((y) => y.key === place)) throw new Error(`no screen "${place}"`);
    if (how.answers && place in how.answers) x = act.setAnswer(x, place, how.answers[place], begin);
    x = act.goOn(x, end);
  }
  return { s: x, seen, gates, now: end };
}
// The words come from the content, so that a better wording never breaks a test.
type Said = string | { text: string };
/** The n-th answer to choose from. "which": the same step can stand there several times, each after another answer. */
export function choice(id: string, step: string, n: number, which = 0): string {
  const s = exerciseById(id)!.steps.filter((x) => x.id === step)[which];
  const list: (string | { label: string })[] = s.do === 'choose' || s.do === 'pick' || s.do === 'stamp' ? s.options : [], o = list[n];
  if (!o) throw new Error(`${id}/${step} has no answer number ${n}`);
  return typeof o === 'string' ? o : o.label;
}
/** The n-th version of a question. */
export function question(id: string, step: string, n = 0): string {
  const s = exerciseById(id)!.steps.find((x) => x.id === step)!, list: Said[] = 'ask' in s ? (Array.isArray(s.ask) ? s.ask : [s.ask]) as Said[] : [], v = list[n];
  return typeof v === 'string' ? v : v.text;
}
export const NOTHING = T.steps.nothing;

/** Several exercises, one after the other. */
export const last = (s: Store) => s.entries[s.entries.length - 1];
export const answer = (s: Store, step: string) => last(s).answers.find((a) => a.step === step)?.value;
/** A sorted memory with four lines, some days ago. */
export function sorted(when = '2027-01-04 19:00', title = 'The summer party'): { s: Store; id: string } {
  const d = go(fresh(), 'my-part', when, { before: 5, after: 4, path: 'old-memory', newMemory: title, answers: { sentence: 'It says that I am too loud', mine: 'I was late', theirs: 'Perhaps they were tired', 'made-up': NOTHING, 'still-to-do': choice('my-part', 'still-to-do', 0), stamp: choice('my-part', 'stamp', 0), stays: 'What stays with me is a good evening', 'true-before': 7, 'true-after': 4 } });
  return { s: d.s, id: d.s.memories[0].id };
}
