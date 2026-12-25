// Reads saved data and backups GENTLY: everything that can be understood is used, missing parts get a default,
// and an entry that cannot be read is left out and counted. One bad entry never locks you out of the app.
import { emptyStore, SCHEMA_VERSION, type Answer, type Ask, type BadDay, type Entry, type Help, type LookBack, type Memory, type OnPath, type OpenExercise, type Pair, type Ratings, type Store, type Thrown, type Value } from './schema';
import { isLocalDate, isTime, type LocalDate, type Time } from './dates';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v: unknown, or = ''): string => (typeof v === 'string' ? v : or);
const textOrNull = (v: unknown): string | null => (typeof v === 'string' && v !== '' ? v : null);
const time = (v: unknown, or: Time): Time => (isTime(v) ? v : or);
const texts = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const days = (v: unknown): LocalDate[] => texts(v).filter(isLocalDate);
const dayOrNull = (v: unknown): LocalDate | null => (isLocalDate(v) ? v : null);
const oneOf = <V extends string>(v: unknown, allowed: readonly V[], or: V): V => (allowed.includes(v as V) ? (v as V) : or);
const num = (v: unknown, or: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : or);
const yes = (v: unknown, or: boolean): boolean => (typeof v === 'boolean' ? v : or);
const upTo10 = (n: unknown): n is number => typeof n === 'number' && n >= 0 && n <= 10;

function ratings(v: unknown): Ratings {
  const out: Ratings = {};
  if (isObj(v)) for (const [k, n] of Object.entries(v)) if (n === null || upTo10(n)) out[k] = n;
  return out;
}

function value(v: unknown): Value | null {
  if (typeof v === 'string' || (typeof v === 'number' && Number.isFinite(v))) return v;
  if (!Array.isArray(v)) return null;
  if (v.every((x) => typeof x === 'string')) return v as string[];
  const pairs = v.filter((x): x is Pair => isObj(x) && typeof x.label === 'string' && typeof x.text === 'string');
  return pairs.length === v.length ? pairs.map((p) => ({ label: p.label, text: p.text })) : null;
}

function entry(v: unknown): Entry | null {
  if (!isObj(v) || !text(v.id) || !isTime(v.at)) return null;
  const answers: Answer[] = [];
  if (Array.isArray(v.answers)) for (const a of v.answers) {
    const val = isObj(a) ? value(a.value) : null;
    if (isObj(a) && val !== null) answers.push({ step: text(a.step), ask: text(a.ask), value: val, ...(a.covered === true ? { covered: true as const } : {}), ...(a.tap === true ? { tap: true as const } : {}) });
  }
  const more = v.onceMore;
  return {
    ...v,
    id: text(v.id), exerciseId: typeof v.exerciseId === 'string' ? v.exerciseId : null, title: text(v.title),
    startedAt: time(v.startedAt, v.at), at: v.at, finished: v.finished !== false,
    before: ratings(v.before), after: ratings(v.after),
    onceMore: isObj(more) && isTime(more.at) && (more.n === null || upTo10(more.n)) ? { at: more.at, n: more.n } : null,
    answers, note: text(v.note), path: textOrNull(v.path), memory: textOrNull(v.memory), partOf: textOrNull(v.partOf),
    tooMuch: v.tooMuch === true, version: text(v.version), updatedAt: time(v.updatedAt, v.at),
  };
}

function memory(v: unknown): Memory | null {
  if (!isObj(v) || !text(v.id) || !isTime(v.createdAt)) return null;
  return {
    ...v,
    id: text(v.id), number: Math.max(1, Math.floor(num(v.number, 1))), title: text(v.title),
    place: text(v.place), who: text(v.who), said: text(v.said), worst: text(v.worst),
    state: oneOf(v.state, ['waiting', 'open', 'aside', 'resting', 'told'] as const, 'waiting'),
    asideOn: dayOrNull(v.asideOn), restUntil: dayOrNull(v.restUntil), restWorse: v.restWorse === true,
    days: days(v.days), titleOnlyOn: dayOrNull(v.titleOnlyOn), lookedOn: dayOrNull(v.lookedOn),
    createdAt: v.createdAt, updatedAt: time(v.updatedAt, v.createdAt),
  };
}

const thrown = (v: unknown): Thrown | null => (isObj(v) && text(v.id) && isTime(v.at) ? { id: text(v.id), number: num(v.number, 1), at: v.at } : null);

function lookBack(v: unknown): LookBack | null {
  if (!isObj(v) || !text(v.id) || !isTime(v.at)) return null;
  const signs = Array.isArray(v.signs) ? v.signs.filter(isObj).filter((s) => text(s.id)).map((s) => ({ id: text(s.id), text: text(s.text) })) : [];
  return { id: text(v.id), at: v.at, signs };
}

function open(v: unknown): OpenExercise | null {
  if (!isObj(v) || !text(v.exerciseId) || !isTime(v.startedAt)) return null;
  const answers: Record<string, Value> = {};
  if (isObj(v.answers)) for (const [k, a] of Object.entries(v.answers)) { const val = value(a); if (val !== null) answers[k] = val; }
  const t = v.timer;
  return {
    exerciseId: text(v.exerciseId), startedAt: v.startedAt, round: num(v.round, 0), at: text(v.at, 'before') || 'before',
    path: textOrNull(v.path), part: typeof v.part === 'number' ? v.part : null,
    memory: textOrNull(v.memory), about: v.about === 'memory' || v.about === 'new' ? v.about : null, passed: texts(v.passed),
    before: ratings(v.before), after: ratings(v.after), carried: v.carried === true, answers, partOf: textOrNull(v.partOf),
    timer: isObj(t) && text(t.step) ? { step: text(t.step), total: num(t.total, 0), endsAt: typeof t.endsAt === 'number' ? t.endsAt : null, left: num(t.left, 0) } : null,
    updatedAt: time(v.updatedAt, v.startedAt),
  };
}

const help = (v: unknown): Help | null => (isObj(v) && text(v.id) && text(v.text) && isTime(v.at) ? { id: text(v.id), text: text(v.text), at: v.at } : null);
const onPath = (p: Obj): OnPath | null => (isTime(p.startedAt) ? {
  startedAt: p.startedAt, done: texts(p.done), memory: textOrNull(p.memory), from: Math.max(0, Math.floor(num(p.from, 0))),
  asked: p.asked === true, been: p.been === true, updatedAt: time(p.updatedAt, p.startedAt),
} : null);
const badDay = (v: unknown): BadDay | null => (isObj(v) && isLocalDate(v.day) && isTime(v.at)
  ? { day: v.day, because: oneOf(v.because, ['number', 'tap'] as const, 'tap'), skipped: v.skipped === true, over: v.over === true, at: v.at } : null);

/** An object with one part for each id. A part that cannot be read is left out. */
function byId<X>(v: unknown, readOne: (x: Obj) => X | null): Record<string, X> {
  const out: Record<string, X> = {};
  if (isObj(v)) for (const [k, x] of Object.entries(v)) { const one = isObj(x) ? readOne(x) : null; if (one !== null) out[k] = one; }
  return out;
}

export type ReadResult = { ok: true; store: Store; leftOut: number } | { ok: false; why: 'not data' | 'newer' };

export function readStore(v: unknown, now: Time): ReadResult {
  if (!isObj(v) || typeof v.schemaVersion !== 'number' || !Array.isArray(v.entries)) return { ok: false, why: 'not data' };
  if (v.schemaVersion > SCHEMA_VERSION) return { ok: false, why: 'newer' };
  // When SCHEMA_VERSION goes up: change older data here, step by step, before it is read below.
  const empty = emptyStore(now);
  let leftOut = 0;
  const list = <X>(raw: unknown, readOne: (x: unknown) => X | null, key: (x: X) => string): X[] => {
    const out: X[] = [], seen = new Set<string>();
    if (Array.isArray(raw)) for (const r of raw) {
      const x = readOne(r);
      if (x === null) { leftOut++; continue; }
      if (seen.has(key(x))) continue;
      seen.add(key(x)); out.push(x);
    }
    return out;
  };
  const s = isObj(v.settings) ? v.settings : {};
  const paths = byId<OnPath>(v.paths, onPath);
  const e = v.evening, n = v.number, h = v.hour, k = v.askedToday, sen = v.sentences, rem = v.remarks, jobs = v.jobs;
  const hourOpen = isObj(h) ? open(h.open) : null;
  const store: Store = {
    ...(v as Partial<Store>), // keep parts this version does not know
    schemaVersion: SCHEMA_VERSION,
    createdAt: time(v.createdAt, now),
    settings: {
      theme: oneOf(s.theme, ['system', 'light', 'dark'] as const, empty.settings.theme),
      textSize: oneOf(s.textSize, ['normal', 'large', 'larger'] as const, empty.settings.textSize),
      sound: yes(s.sound, empty.settings.sound),
      noteButton: yes(s.noteButton, empty.settings.noteButton),
      readAloud: yes(s.readAloud, empty.settings.readAloud),
      voice: textOrNull(s.voice),
      coveredInTable: yes(s.coveredInTable, empty.settings.coveredInTable),
    },
    welcomed: v.welcomed !== false,
    entries: list(v.entries, entry, (x) => x.id),
    memories: list(v.memories, memory, (x) => x.id),
    thrown: list(v.thrown, thrown, (x) => x.id),
    evening: isObj(e) && isLocalDate(e.day) && text(e.memory) ? { day: e.day, memory: text(e.memory) } : null,
    lookBacks: list(v.lookBacks, lookBack, (l) => l.id),
    signs: Array.isArray(v.signs) ? v.signs.filter(isObj).filter((x) => text(x.id) && text(x.text)).map((x) => ({ id: text(x.id), text: text(x.text) })) : null,
    exerciseNotes: byId(v.exerciseNotes, (x) => (typeof x.text === 'string' ? { text: x.text, updatedAt: time(x.updatedAt, now) } : null)),
    open: open(v.open),
    parked: open(v.parked),
    hour: isObj(h) && hourOpen && typeof h.endsAt === 'number' ? { endsAt: h.endsAt, open: hourOpen } : null,
    paths,
    pathNow: typeof v.pathNow === 'string' && v.pathNow in paths ? v.pathNow : null,
    pathEnded: dayOrNull(v.pathEnded),
    off: byId(v.off, (x) => ({ off: x.off === true, updatedAt: time(x.updatedAt, now) })),
    decided: byId(v.decided, (x) => ({ keep: x.keep === true, updatedAt: time(x.updatedAt, now) })),
    badDay: badDay(v.badDay),
    number: isObj(n) && upTo10(n.n) && isTime(n.at) ? { n: n.n, at: n.at, spent: n.spent === true } : null,
    helps: list(v.helps, help, (x) => x.id),
    sentences: isObj(sen) && texts(sen.list).length && isLocalDate(sen.day) ? { list: texts(sen.list), day: sen.day, read: days(sen.read), updatedAt: time(sen.updatedAt, now) } : null,
    calm: list(v.calm, (x) => { const c = help(x); return c && isObj(x) ? { ...c, from: text(x.from) } : null; }, (x) => x.id),
    remarks: isObj(rem) && Array.isArray(rem.list) ? { list: rem.list.filter(isObj).filter((x) => text(x.text)).map((x) => ({ text: text(x.text), answer: text(x.answer) })), updatedAt: time(rem.updatedAt, now) } : null,
    jobs: isObj(jobs) ? { list: texts(jobs.list), updatedAt: time(jobs.updatedAt, now) } : null,
    asks: byId<Ask>(v.asks, (x) => (isLocalDate(x.next) ? { times: num(x.times, 0), next: x.next, off: x.off === true, updatedAt: time(x.updatedAt, now) } : null)),
    askedToday: isObj(k) && isLocalDate(k.day) ? { day: k.day, n: num(k.n, 0) } : null,
    opened: days(v.opened),
    deleted: texts(v.deleted),
    seenVersion: typeof v.seenVersion === 'string' ? v.seenVersion : null,
    lastBackupAt: isTime(v.lastBackupAt) ? v.lastBackupAt : null,
  };
  return { ok: true, store, leftOut };
}
