// Several exercises in a row: what belongs together, and how long it took.
import { ms } from '../data/dates';
import type { Entry } from '../data/schema';

/** After a pause of this many minutes, a new row of exercises begins. */
export const PAUSE_MINUTES = 30;
/** For this many minutes, the number you gave last also counts as the number before the next exercise. You are not asked twice. */
export const SAME_NUMBER_MINUTES = 10;
export const MINUTE = 60_000;

/** Some exercises stay open for hours, because you do something in real life in between. Then only the end counts as time in the app. */
const begin = (e: Entry): number => (ms(e.at) - ms(e.startedAt) > 120 * MINUTE ? ms(e.at) : ms(e.startedAt));

/** The exercises you have done one after the other, up to now, without a long pause. Oldest first. Notes do not count. */
export function inARow(entries: Entry[], now: Date): Entry[] {
  const row: Entry[] = [];
  let until = now.getTime();
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i];
    if (!e.exerciseId || ms(e.at) > now.getTime()) continue;
    if (until - ms(e.at) > PAUSE_MINUTES * MINUTE) break;
    row.unshift(e);
    until = begin(e);
  }
  return row;
}

export const minutesOf = (row: Entry[]): number => (row.length ? Math.max(1, Math.round((ms(row[row.length - 1].at) - begin(row[0])) / MINUTE)) : 0);

/** For the table: which place each entry had in its row. 1 = the first exercise after a pause. */
export function placesInARow(entries: Entry[]): Map<string, number> {
  const out = new Map<string, number>();
  let last: Entry | null = null, n = 0;
  for (const e of [...entries].filter((x) => x.exerciseId).sort((a, b) => ms(a.at) - ms(b.at))) {
    n = last && begin(e) - ms(last.at) <= PAUSE_MINUTES * MINUTE ? n + 1 : 1;
    out.set(e.id, n);
    last = e;
  }
  return out;
}
