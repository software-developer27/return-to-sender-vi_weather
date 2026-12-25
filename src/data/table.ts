// All entries as a table (CSV): one line per entry or look back. Opens in LibreOffice, and step 09 reads it.
// Covered texts are left out and memories have numbers instead of titles, unless I switch it on in Settings: I may show this table to an AI.
import { APP } from '../config';
import { MAIN } from '../content/measures';
import { asText } from '../engine/exercise';
import { placesInARow } from '../engine/row';
import { dayHere, fmtClock, localDate, ms } from './dates';
import type { Ratings, Store } from './schema';

export const tableName = (now: Date) => `${APP.slug}-data_${localDate(now)}.csv`;

const cell = (v: string | number) => { const s = String(v); return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; };
const clock = (t: string) => fmtClock(new Date(ms(t))).padStart(5, '0');
/** A skipped question is written as "skipped", so it is not mixed up with a question that was never asked. */
const rating = (r: Ratings, id: string) => (!(id in r) ? '' : r[id] === null ? 'skipped' : (r[id] as number));

export function makeTable(s: Store): string {
  const all = s.settings.coveredInTable, places = placesInARow(s.entries), name = MAIN.id.replaceAll('-', '_');
  const memory = (id: string | null): string => {
    const m = s.memories.find((x) => x.id === id), gone = s.thrown.find((x) => x.id === id);
    return m ? (all ? `memory ${m.number}: ${m.title}` : `memory ${m.number}`) : gone ? `memory ${gone.number} (thrown away)` : '';
  };
  const head = ['date', 'time', 'type', 'title', 'exercise_id', 'finished', 'too_much', 'minutes', 'in_a_row', 'path', 'memory',
    `${name}_before`, `${name}_after`, `${name}_another_day`, 'signs', 'note', 'answers', 'app_version'];
  const rows: { sort: number; cells: (string | number)[] }[] = [];
  for (const e of s.entries) rows.push({
    sort: ms(e.at),
    cells: [dayHere(e.at), clock(e.at), e.exerciseId ? (e.partOf ? 'how it went' : 'exercise') : 'note', e.title, e.exerciseId ?? '', e.finished ? 'yes' : 'no',
      e.tooMuch ? 'yes' : '', e.exerciseId ? Math.max(1, Math.round((ms(e.at) - ms(e.startedAt)) / 60_000)) : '', places.get(e.id) ?? '', e.path ?? '', memory(e.memory),
      rating(e.before, MAIN.id), rating(e.after, MAIN.id), e.onceMore ? e.onceMore.n ?? 'skipped' : '',
      '', e.note, e.answers.map((a) => `${a.ask}\n${a.covered && !all ? 'covered' : asText(a.value)}`.trim()).join('\n\n'), e.version],
  });
  for (const l of s.lookBacks) rows.push({
    sort: ms(l.at),
    cells: [dayHere(l.at), clock(l.at), 'look back', ...Array<string>(11).fill(''), l.signs.map((x) => x.text).join('; ') || 'nothing ticked', '', '', ''],
  });
  rows.sort((a, b) => a.sort - b.sort);
  return [head, ...rows.map((r) => r.cells)].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}
