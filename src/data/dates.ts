// Local calendar dates and moments. Tested in two time zones.
// A LocalDate is 'YYYY-MM-DD'. A Time is an ISO string with the local offset, e.g. 2026-12-14T19:05:00.000+01:00.
export type LocalDate = string;
export type Time = string;

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

export function isoLocal(d: Date): Time {
  const off = -d.getTimezoneOffset();
  const a = Math.abs(off);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`
    + `${off >= 0 ? '+' : '-'}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}

/** The device's date for a JS Date, in the device's current time zone. */
export function localDate(d: Date): LocalDate {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** The date a stored moment falls on here and now (the device's current time zone). */
export const dayHere = (t: Time): LocalDate => localDate(new Date(Date.parse(t)));

export const ms = (t: Time): number => Date.parse(t);

export function isLocalDate(s: unknown): s is LocalDate {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** A real moment: the calendar date exists (no 30 February), and clock and offset are in range. */
export function isTime(s: unknown): s is Time {
  if (typeof s !== 'string') return false;
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d{1,3})?(Z|[+-](\d{2}):(\d{2}))$/.exec(s);
  if (!m || !isLocalDate(m[1])) return false;
  if (+m[2] > 23 || +m[3] > 59 || +m[4] > 59) return false;
  if (m[6] !== 'Z' && (+m[7] > 14 || +m[8] > 59)) return false;
  return !Number.isNaN(Date.parse(s));
}

/** Calendar arithmetic on date parts, so daylight-saving changes never shift a date. */
export function addDays(ld: LocalDate, n: number): LocalDate {
  const [y, m, d] = ld.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + n));
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
}

export const daysBetween = (a: LocalDate, b: LocalDate): number => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

// ---- a day in the app begins at four in the morning, so a night belongs to the evening before

export const DAY_BEGINS = 4;
/** The day in the app for a moment. "Today", "yesterday" and "another day" all mean this day. */
export function appDay(d: Date): LocalDate {
  const day = localDate(d);
  return d.getHours() < DAY_BEGINS ? addDays(day, -1) : day;
}
export const appDayOf = (t: Time): LocalDate => appDay(new Date(ms(t)));

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const parts = (ld: LocalDate) => { const [y, m, d] = ld.split('-').map(Number); return { y, m, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() }; };
/** "Saturday 12 December" */
export const fmtLong = (ld: LocalDate) => { const p = parts(ld); return `${WEEKDAYS[p.wd]} ${p.d} ${MONTHS[p.m - 1]}`; };
/** "12 December" */
export const fmtDate = (ld: LocalDate) => { const p = parts(ld); return `${p.d} ${MONTHS[p.m - 1]}`; };
/** "Monday" */
export const fmtWeekday = (ld: LocalDate) => WEEKDAYS[parts(ld).wd];
/** "18:40" */
export const fmtClock = (d: Date) => `${d.getHours()}:${pad(d.getMinutes())}`;
