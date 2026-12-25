// Joins two copies of the data: a backup from another device, or the app open in two windows.
// Nothing is lost: entries and memories are joined by id, the newer change wins, and what you deleted or threw away stays gone.
import { closeOpen, withoutWords } from './actions';
import type { Memory, OpenExercise, Store, Thrown } from './schema';
import { ms, type Time } from './dates';

const newer = <X extends { updatedAt: Time }>(a: X, b: X): X => (ms(b.updatedAt) > ms(a.updatedAt) ? b : a);
const newerOrNull = <X extends { updatedAt: Time }>(a: X | null, b: X | null): X | null => (a && b ? newer(a, b) : a ?? b);
const latest = <X extends { at: Time }>(a: X | null, b: X | null): X | null => (a && b ? (ms(b.at) > ms(a.at) ? b : a) : a ?? b);
const byTime = <X extends { at: Time; id: string }>(a: X, b: X): number => ms(a.at) - ms(b.at) || (a.id < b.id ? -1 : 1);

/** Joins two lists by id. Of two parts with the same id, the newer one stays. */
function joinById<X extends { updatedAt: Time }>(a: Record<string, X>, b: Record<string, X>): Record<string, X> {
  const out = { ...a };
  for (const [k, x] of Object.entries(b)) out[k] = out[k] ? newer(out[k], x) : x;
  return out;
}
/** Both lists, each part once. */
function union<X extends { id: string }>(a: X[], b: X[], choose: (x: X, y: X) => X = (x) => x): X[] {
  const out = new Map(a.map((x) => [x.id, x]));
  for (const y of b) { const x = out.get(y.id); out.set(y.id, x ? choose(x, y) : y); }
  return [...out.values()];
}

/** Leaves out everything that belongs to a memory that was thrown away. The marks stay, so gone means gone. */
export function forget(s: Store, marks: Thrown[]): Store {
  const thrown = union(s.thrown, marks).sort(byTime), gone = new Set(thrown.map((t) => t.id));
  if (!gone.size) return s;
  const mine = (o: OpenExercise | null) => (o?.memory && gone.has(o.memory) ? null : o);
  const paths = Object.fromEntries(Object.entries(s.paths).filter(([, p]) => !p.memory || !gone.has(p.memory)));
  return {
    ...s, thrown, memories: s.memories.filter((m) => !gone.has(m.id)),
    entries: s.entries.map((e) => (e.memory && gone.has(e.memory) ? withoutWords(e) : e)),
    evening: s.evening && gone.has(s.evening.memory) ? null : s.evening, open: mine(s.open), parked: mine(s.parked),
    paths, pathNow: s.pathNow && s.pathNow in paths ? s.pathNow : null,
  };
}

/** Two devices can both have a memory 3. The older one keeps its number. And only one memory is open at a time: the one I used last. */
function inOrder(memories: Memory[], thrown: Thrown[]): Memory[] {
  const list = [...memories].sort((a, b) => ms(a.createdAt) - ms(b.createdAt) || (a.id < b.id ? -1 : 1));
  const used = new Set<number>(), open = list.filter((m) => m.state === 'open').sort((a, b) => ms(b.updatedAt) - ms(a.updatedAt) || (a.id < b.id ? -1 : 1))[0];
  let highest = Math.max(0, ...memories.map((m) => m.number), ...thrown.map((t) => t.number));
  return list.map((m) => {
    const number = used.has(m.number) ? ++highest : m.number;
    used.add(number);
    return { ...m, number, state: m.state === 'open' && m !== open ? 'waiting' : m.state };
  });
}

/**
 * What I am in the middle of, on both devices. One that was finished on either of them is over. Of the others the newest stays open,
 * the next one waits behind it, and if there are still more, they become entries: nothing that I have written is lost.
 */
function inTheMiddle(s: Store, all: (OpenExercise | null)[]): Store {
  const over = (o: OpenExercise) => s.entries.some((e) => e.exerciseId === o.exerciseId && e.startedAt === o.startedAt);
  const one = new Map<string, OpenExercise>();
  for (const o of all) if (o && !over(o)) { const key = `${o.exerciseId} ${o.startedAt}`, x = one.get(key); one.set(key, x ? newer(x, o) : o); }
  const [open = null, parked = null, ...rest] = [...one.values()].sort((a, b) => ms(b.updatedAt) - ms(a.updatedAt));
  let x: Store = { ...s, open: null, parked: null, hour: s.hour && !over(s.hour.open) ? s.hour : null };
  for (const o of rest) x = closeOpen({ ...x, open: o }, false, new Date(ms(o.updatedAt)));
  return { ...x, open, parked };
}

export function mergeStores(base: Store, other: Store): Store {
  const deleted = [...new Set([...base.deleted, ...other.deleted])], gone = new Set(deleted), kept = <X extends { id: string }>(x: X) => !gone.has(x.id);
  const thrown = union(base.thrown, other.thrown).sort(byTime);
  const asked = [base.askedToday, other.askedToday].filter((x) => x !== null).sort((a, b) => (a.day === b.day ? b.n - a.n : a.day < b.day ? 1 : -1));
  return forget(inTheMiddle({
    ...base,
    createdAt: ms(other.createdAt) < ms(base.createdAt) ? other.createdAt : base.createdAt,
    welcomed: base.welcomed || other.welcomed,
    entries: union(base.entries, other.entries, newer).filter(kept).sort(byTime),
    memories: inOrder(union(base.memories, other.memories, newer).filter((m) => !thrown.some((t) => t.id === m.id)), thrown),
    evening: base.evening ?? other.evening,
    lookBacks: union(base.lookBacks, other.lookBacks).filter(kept).sort(byTime),
    signs: base.signs ?? other.signs,
    exerciseNotes: joinById(base.exerciseNotes, other.exerciseNotes),
    hour: base.hour && other.hour ? (other.hour.endsAt > base.hour.endsAt ? other.hour : base.hour) : base.hour ?? other.hour,
    paths: joinById(base.paths, other.paths),
    pathNow: base.pathNow ?? other.pathNow,
    pathEnded: base.pathEnded ?? other.pathEnded,
    off: joinById(base.off, other.off),
    decided: joinById(base.decided, other.decided),
    badDay: latest(base.badDay, other.badDay),
    number: latest(base.number, other.number),
    helps: union(base.helps, other.helps).filter(kept).sort(byTime),
    sentences: newerOrNull(base.sentences, other.sentences),
    calm: union(base.calm, other.calm).filter(kept).sort(byTime),
    remarks: newerOrNull(base.remarks, other.remarks),
    jobs: newerOrNull(base.jobs, other.jobs),
    asks: joinById(base.asks, other.asks),
    askedToday: asked[0] ?? null,
    opened: [...new Set([...base.opened, ...other.opened])].sort(),
    deleted,
    lastBackupAt: base.lastBackupAt && other.lastBackupAt ? (ms(other.lastBackupAt) > ms(base.lastBackupAt) ? other.lastBackupAt : base.lastBackupAt) : base.lastBackupAt ?? other.lastBackupAt,
  }, [base.open, other.open, base.parked, other.parked]), thrown);
}
