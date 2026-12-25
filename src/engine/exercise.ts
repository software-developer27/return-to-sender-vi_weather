// The logic of doing an exercise, without any screen: which screens there are, which version of a question to show,
// which earlier answers go along, and what gets saved.
import { MEASURES } from '../content/measures';
import { pathById } from '../content/paths';
import { T, fill } from '../content/texts';
import type { Ask, Cond, Exercise, From, Measure, Say, Step } from '../content/types';
import { appDay, daysBetween, ms } from '../data/dates';
import type { Answer, Entry, OpenExercise, Pair, Store, Value } from '../data/schema';
import { inARow } from './row';
import { badDayNow } from './badDay';

/** Everything a step has to know. */
export interface Ctx { store: Store; open: OpenExercise; ex: Exercise; now: Date }

/** The questions asked before and after this exercise. */
export const measuresFor = (ex: Exercise, all: Measure[] = MEASURES): Measure[] =>
  all.filter((m) => m.when === 'exercise' && (!ex.measures || ex.measures.includes(m.id)));

export const timesDone = (s: Store, exerciseId: string): number => s.entries.filter((e) => e.exerciseId === exerciseId && e.partOf === null).length;

// ---- answers: empty, "Nothing", as text

/** "begins": the words that already stood in the field do not count. */
export function isEmpty(v: Value | undefined, begins?: string): boolean {
  if (v === undefined) return true;
  if (typeof v === 'number') return false;
  if (typeof v === 'string') return v.trim() === '' || (!!begins && v.trim().replace(/[.…\s]+$/, '') === begins);
  return v.length === 0 || (v as (string | { text: string })[]).every((x) => (typeof x === 'string' ? x.trim() === '' : x.text.trim() === ''));
}
/** The small button "Nothing", or the same word typed by hand. */
export const isNothing = (v: Value | undefined): boolean => typeof v === 'string' && v.trim().replace(/\.$/, '').toLowerCase() === T.steps.nothing.toLowerCase();

const begins = (s: Step | undefined): string | undefined => (s?.do === 'write' ? s.begins : undefined);

/** Empty lines are dropped when an exercise is saved. */
export function tidy(v: Value): Value {
  if (typeof v === 'number') return v;
  if (typeof v === 'string') return v.trim();
  if (v.every((x) => typeof x === 'string')) return (v as string[]).map((x) => x.trim()).filter(Boolean);
  return (v as Pair[]).filter((p) => p.text.trim() !== '').map((p) => ({ label: p.label, text: p.text.trim() }));
}

/** Any answer as plain text, for showing it again or searching in it. */
export function asText(v: Value): string {
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  return (v as (string | Pair)[]).map((x) => (typeof x === 'string' ? x : `${x.label} ${x.text}`)).join('\n');
}

// ---- which version of a question

/** Takes the next version of a question each time the exercise is done. Some versions are only for an old memory. */
export function askFor(ask: Ask, round: number, memory = true): string {
  if (typeof ask === 'string') return ask;
  const list = ask.flatMap((v) => (typeof v === 'string' ? [v] : memory ? [v.text] : []));
  return list[round % list.length];
}

/** A letter gets its next question with the next letter, everything else with the next time. */
export function roundOf(step: Step, c: Ctx): number {
  if (!step.if?.includes('new letter')) return c.open.round;
  return c.store.entries.filter((e) => e.exerciseId === c.ex.id && e.answers.some((a) => a.step === step.id)).length;
}
export const askOf = (step: Step, c: Ctx): string => ('ask' in step ? askFor(step.ask, roundOf(step, c), c.open.memory !== null) : '');

export function hintOf(step: Step, c: Ctx): string | undefined {
  if (!('hint' in step) || !step.hint) return undefined;
  if (typeof step.hint === 'string') return step.hint;
  const n = 'ask' in step && Array.isArray(step.ask) ? step.ask.length : 1;
  return roundOf(step, c) % n === 0 ? step.hint.one : undefined;
}

// ---- earlier answers that go along

export interface Found { value: Value; covered: boolean; /** written in this exercise, just now */ here: boolean }

const stepOf = (ex: Exercise, id: string): Step | undefined => ex.steps.find((s) => s.id === id);
const firstPart = (c: Ctx): Entry | undefined => (c.open.partOf ? c.store.entries.find((e) => e.id === c.open.partOf) : undefined);

/** One field of a plan, by its id. */
function field(c: Ctx, id: string): string {
  const plan = c.ex.steps.find((s) => s.do === 'plan');
  const label = plan?.do === 'plan' ? plan.fields.find((f) => f.id === id)?.label : undefined;
  const value = c.open.answers.plan ?? firstPart(c)?.answers.find((a) => a.step === 'plan')?.value;
  return Array.isArray(value) ? ((value as Pair[]).find((p) => p.label === label)?.text.trim() ?? '') : '';
}

const FIELDS = 'plan/';
/** An answer in this exercise. In the second part of an exercise also one from the first part. */
function here(step: string, c: Ctx): Value | undefined {
  if (step.startsWith(FIELDS)) return step === 'plan/both' ? fill(T.steps.whenI, { when: field(c, 'when'), i: noStop(field(c, 'i')) + '.' }) : field(c, step.slice(FIELDS.length));
  return c.open.answers[step] ?? firstPart(c)?.answers.find((a) => a.step === step)?.value;
}
const noStop = (s: string) => s.replace(/[.\s]+$/, '');

/** Was this entry made in the same row of exercises, or (with an old memory) since this path began? */
function goesAlong(e: Entry, c: Ctx): boolean {
  const path = pathById(c.open.path), on = path?.memory ? c.store.paths[path.id] : undefined;
  if (on && e.path === path!.id && ms(e.at) >= ms(on.startedAt)) return true;
  return inARow(c.store.entries, new Date(ms(c.open.startedAt))).includes(e);
}

export function find(from: From, c: Ctx): Found | null {
  const [a, b] = from.split('/');
  if (!b || a === 'plan') {
    const v = here(from, c), s = stepOf(c.ex, a);
    if (isEmpty(v, begins(s)) || isNothing(v)) return null;
    // Taken over from an earlier exercise and left as it was: it stays covered here, too.
    const old = s ? filledIn(s, c) : null, taken = !!old?.covered && old.text.trim() === asText(tidy(v!));
    return { value: tidy(v!), covered: !!s && 'covered' in s && s.covered === true, here: !taken };
  }
  if (a === 'memory') {
    const m = c.store.memories.find((x) => x.id === c.open.memory);
    const text = m && b === 'said' ? m.said.trim() : '';
    return text ? { value: text, covered: true, here: false } : null;
  }
  if (a === 'my-sentences') {
    const list = c.store.sentences?.list ?? [];
    return list.length ? { value: list[c.open.round % list.length], covered: false, here: false } : null;
  }
  const memory = c.open.memory === 'new' ? null : c.open.memory;
  for (let i = c.store.entries.length - 1; i >= 0; i--) {
    const e = c.store.entries[i];
    if (e.exerciseId !== a || e.memory !== memory || (memory === null && !goesAlong(e, c))) continue;
    const answer = e.answers.find((x) => x.step === b);
    if (answer && !isEmpty(answer.value) && !isNothing(answer.value)) return { value: answer.value, covered: answer.covered === true, here: false };
  }
  return null;
}

/** What already stands in the field: the words it begins with, or an earlier answer. */
export function filledIn(step: Step, c: Ctx): { text: string; covered: boolean } | null {
  if (step.do !== 'write') return null;
  for (const from of step.fill ?? []) {
    const other = stepOf(c.ex, from), v = here(from, c);
    if (other?.do === 'choose') {
      const text = other.options.length || other.own ? choices(from, c).find((o) => o.label === v)?.fills : undefined;
      if (text !== undefined) return text ? { text, covered: false } : null;
      continue;
    }
    const found = find(from, c);
    if (found) return { text: asText(found.value), covered: found.covered };
  }
  return null;
}
/** My own lines as answers to choose from: my jobs, or the lines of an earlier step. */
export function ownOptions(step: Step, c: Ctx): string[] {
  if (step.do !== 'choose' || !step.own) return [];
  const list = step.own === 'my-jobs' ? c.store.jobs?.list ?? [] : here(step.own, c);
  return Array.isArray(list) ? [...new Set((list as string[]).map((x) => x.trim()).filter(Boolean))] : [];
}

/** My calm answers, the newest first. */
export const calmAnswers = (s: Store): string[] => [...s.calm].reverse().map((x) => x.text);
/** One calm answer for each remark: the one I gave it, or the newest one from "Prepare one short answer". */
export function answersFor(s: Store): string[] {
  const newest = s.calm.findLast((x) => x.from === 'short-answer') ?? s.calm.at(-1);
  return (s.remarks?.list ?? []).map((r) => r.answer || newest?.text || '');
}

/** The options of a choice. The same step can exist several times, each after another answer. */
const choices = (id: string, c: Ctx) => c.ex.steps.flatMap((s) => (s.id === id && s.do === 'choose' && comes(s, c) ? s.options : []));

// ---- which steps come

function holds(x: Cond, c: Ctx): boolean {
  if (typeof x === 'object') {
    const v = here(x.step, c);
    return 'is' in x ? v === x.is : !isEmpty(v, begins(stepOf(c.ex, x.step))) && !isNothing(v);
  }
  const { store, open, now } = c, sentences = store.sentences?.list.length ?? 0;
  switch (x) {
    case 'my sentences': return sentences > 0;
    case 'no sentences yet': return sentences === 0;
    case 'new letter': return open.passed.includes('new letter');
    case 'a week after the letter': return !open.passed.includes('new letter') && !!store.sentences && daysBetween(store.sentences.day, appDay(now)) >= 7;
    case 'new remarks': return open.passed.includes('new remarks');
    case 'there are remarks': return (store.remarks?.list.length ?? 0) > 0;
    case 'fewer than three jobs': return (store.jobs?.list.length ?? 0) < 3;
    case 'the app does not know which memory': return open.memory === null;
    case 'something goes back': return find('theirs', c) !== null || find('made-up', c) !== null;
  }
}

export function comes(s: Step, c: Ctx): boolean {
  if (c.open.partOf ? !s.later || s.do === 'outside' : s.later === true) return false; // "How did it go?" has its own steps
  if (!c.open.partOf && s.later === 'or now' && s.do !== 'outside' && !isDone(c.open.answers.go)) return false;
  if (s.notOnBadDay && badDayNow(c.store, c.now)) return false;
  return (s.if ?? []).every((x) => holds(x, c));
}
export const isDone = (v: Value | undefined): boolean => v === T.steps.outsideAnswer;

export type Screen = { key: string; kind: 'before' | 'after' } | { key: string; kind: 'step'; step: Step };

/** On a bad day a number that was skipped once is not asked again. */
const asksNumber = (c: Ctx): boolean => measuresFor(c.ex).length > 0 && !c.open.partOf && !badDayNow(c.store, c.now)?.skipped;

/** Every screen of an exercise, in order: the number before, the steps, the number after. The step you are on is always there. */
export function screensOf(c: Ctx): Screen[] {
  const number = asksNumber(c), at = c.open.at;
  return [
    ...((number && !c.open.carried) || at === 'before' ? [{ key: 'before', kind: 'before' } as const] : []),
    ...c.ex.steps.filter((s) => comes(s, c) || (s.id === at && !c.ex.steps.some((x) => x.id === at && comes(x, c)))).map((step) => ({ key: step.id, kind: 'step', step }) as const),
    ...((number && !c.ex.noAfter) || at === 'after' ? [{ key: 'after', kind: 'after' } as const] : []),
  ];
}

/** The screen after this one; null = the exercise is over. */
export function nextKey(c: Ctx): string | null {
  const list = screensOf(c), i = list.findIndex((x) => x.key === c.open.at);
  if (i < 0) return list.find((x) => x.kind === 'step')?.key ?? list.find((x) => x.kind === 'after')?.key ?? null; // from 'start'
  return list[i + 1]?.key ?? null;
}
export function backKey(c: Ctx): string | null {
  const list = screensOf(c), i = list.findIndex((x) => x.key === c.open.at);
  return i > 0 ? list[i - 1].key : null;
}

/** Said at the end, above the number: only if the last step has an answer, or cannot have one. */
export function endWords(c: Ctx): string | null {
  const steps = c.ex.steps.filter((s) => comes(s, c)), last = steps[steps.length - 1];
  return last?.end && (last.do !== 'write' || !isEmpty(c.open.answers[last.id], last.begins)) ? last.end : null;
}

// ---- guided times

export interface Line { s: number; at: number; text: string; round: 1 | 2 | 3 | null }

/** The sentences of a guided time, each with the second at which it begins. My own sentences take the place of {know-now}. */
export function linesOf(step: Extract<Step, { do: 'timer' }>, c: Ctx): Line[] {
  const out: Line[] = [];
  let at = 0, round: Line['round'] = null;
  const add = (x: Say, text: string) => { out.push({ s: x.s, at, text, round }); at += x.s; };
  for (const x of step.say) {
    round = x.round ?? round;
    const text = askFor(x.text, c.open.round), own = /^\{([\w-]+)\}$/.exec(text);
    if (!own) { add(x, text); continue; }
    const mine = c.open.answers[own[1]];
    if (Array.isArray(mine)) for (const m of mine as string[]) if (m.trim()) add(x, m.trim());
  }
  return out;
}
export const secondsOf = (lines: Line[]): number => lines.reduce((n, l) => n + l.s, 0);

// ---- saving

const TAPS = new Set<Step['do']>(['pick', 'rate', 'stamp', 'practise', 'outside']);
/** My own words, or a tap? Taps stay when a memory is thrown away. */
const isTap = (s: Step): boolean => TAPS.has(s.do) || (s.do === 'choose' && !s.own);

/** The answers with their questions, ready to be saved as an entry. */
export function answersOf(c: Ctx): Answer[] {
  const out: Answer[] = [];
  for (const s of c.ex.steps) {
    const v = c.open.answers[s.id];
    // Remarks for practice and the title of a memory have their own places.
    if (!comes(s, c) || isEmpty(v, begins(s)) || (s.do === 'list' && s.box === 'remarks') || s.do === 'answers' || s.if?.includes('the app does not know which memory')) continue;
    out.push({
      step: s.id, ask: askOf(s, c), value: tidy(v),
      ...('covered' in s && s.covered && !isNothing(v) ? { covered: true as const } : {}),
      ...(isTap(s) || isNothing(v) ? { tap: true as const } : {}),
    });
  }
  return out;
}

/** Is there anything of yours in it? A number alone is not enough. */
export const hasAnything = (c: Ctx): boolean => answersOf(c).length > 0;
