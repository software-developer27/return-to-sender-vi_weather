// Small shared pieces: the page frame with the day and night button, buttons, choices, the 0 to 10 scale, days in words, saving a file.
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MAIN } from '../content/measures';
import { T, fill } from '../content/texts';
import { daysBetween, fmtDate, fmtWeekday, type LocalDate } from '../data/dates';
import type { Entry } from '../data/schema';
import { setSettings } from '../data/actions';
import { useApp } from '../state/app';
import { Icon } from './icons';

// ---- day and night

const deviceDark = () => matchMedia('(prefers-color-scheme: dark)').matches;

/** True when the app is dark now, whether by choice or because the device is. */
export function useIsDark(): boolean {
  const theme = useApp().store.settings.theme;
  const [device, setDevice] = useState(deviceDark);
  useEffect(() => {
    const m = matchMedia('(prefers-color-scheme: dark)');
    const on = () => setDevice(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return theme === 'system' ? device : theme === 'dark';
}

/** One tap switches between day and night, on every page. Back at the colours of the device, the app follows the device again. */
export function ThemeButton() {
  const { update } = useApp();
  const dark = useIsDark();
  const flip = () => update((s) => setSettings(s, { theme: !dark === deviceDark() ? 'system' : dark ? 'light' : 'dark' }));
  const words = dark ? T.top.toDay : T.top.toNight;
  return (
    <button type="button" className="icon-btn" onClick={flip} aria-label={words} title={words} data-testid="theme-button">
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}

// ---- pages

/**
 * Every page has one heading, which gets the focus when the page opens, so screen readers say where you are.
 * The title of the window is always the name of the app: it, and the history of the browser, tell others nothing.
 */
export function Page({ title, children, back, name, top, end }: { title: string; children: ReactNode; back?: { to: string; label: string }; name: string; top?: ReactNode; end?: ReactNode }) {
  const h1 = useRef<HTMLHeadingElement>(null);
  useEffect(() => { scrollTo(0, 0); h1.current?.focus({ preventScroll: true }); }, [title]);
  return (
    <main id="main" tabIndex={-1} className="page outline-none" data-page={name}>
      {back || !top ? <div className="stack">
        {back ? <Link to={back.to} className="btn btn-text self-start -ml-1"><Icon name="back" size={20} />{back.label}</Link> : null}
        {top ? null : <div className="page-top"><h1 ref={h1} tabIndex={-1}>{title}</h1><ThemeButton /></div>}
      </div> : null}
      {top ? <>{top}<h1 ref={h1} tabIndex={-1}>{title}</h1></> : null}
      {children}
      {end ? <div className="edge-bar">{end}</div> : null}
    </main>
  );
}

export function Section({ title, children, id }: { title: string; children: ReactNode; id: string }) {
  return <section className="stack" aria-labelledby={id}><h2 id={id}>{title}</h2>{children}</section>;
}

type Look = 'main' | 'line' | 'text';
export function Btn({ look = 'line', children, onClick, disabled, id }: { look?: Look; children: ReactNode; onClick?: () => void; disabled?: boolean; id?: string }) {
  return <button type="button" className={`btn btn-${look}`} onClick={onClick} disabled={disabled} data-testid={id}>{children}</button>;
}

// ---- choices

/** Arrow keys move between the choices and choose; this is how radio buttons work everywhere. */
export function arrowKeys(e: KeyboardEvent<HTMLElement>) {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'));
  const i = items.indexOf(document.activeElement as HTMLElement);
  if (i < 0) return;
  e.preventDefault();
  const next = items[(i + step + items.length) % items.length];
  next.focus();
  next.click();
}

/** A short row with one choice, for example Day / Night. */
export function Choice<V extends string>({ label, value, options, onPick, id, chips }: { label: string; value: V; options: [V, string][]; onPick: (v: V) => void; id: string; chips?: boolean }) {
  const labelId = `choice-${id}`;
  const some = options.some(([v]) => v === value);
  return (
    <div className="stack">
      <p id={labelId} className="font-semibold">{label}</p>
      <div className="row" role="radiogroup" aria-labelledby={labelId} onKeyDown={arrowKeys}>
        {options.map(([v, words], i) => (
          <button key={v} type="button" role="radio" aria-checked={value === v} tabIndex={value === v || (!some && i === 0) ? 0 : -1}
            className={chips ? 'chip' : 'choice !w-auto flex-auto text-center'} onClick={() => onPick(v)} data-testid={`${id}-${v}`}>{words}</button>
        ))}
      </div>
    </div>
  );
}

// ---- numbers from 0 to 10

const NUMBERS = Array.from({ length: 11 }, (_, i) => i);

/** onPick also says whether the number was tapped. With the arrow keys (tapped = false) people go through several numbers before they decide. */
export function Scale({ ask, low, high, value, onPick, canSkip = true, id, big }: { ask: string; low: string; high: string; value: number | null | undefined; onPick: (n: number | null, tapped: boolean) => void; canSkip?: boolean; id: string; big?: boolean }) {
  const askId = `scale-${id}`;
  return (
    <div className="stack" data-testid={`scale-${id}`}>
      <p id={askId} className={big ? 'ask' : 'font-semibold'}>{ask}</p>
      <div className="scale" role="radiogroup" aria-labelledby={askId} onKeyDown={arrowKeys}>
        {NUMBERS.map((n) => (
          <button key={n} type="button" role="radio" aria-checked={value === n} tabIndex={value === n || (typeof value !== 'number' && n === 0) ? 0 : -1}
            aria-label={n === 0 ? `0, ${low}` : n === 10 ? `10, ${high}` : undefined} onClick={(e) => onPick(n, e.detail > 0)} data-testid={`${id}-${n}`}>{n}</button>
        ))}
      </div>
      <div className="scale-ends"><span>0 = {low}</span><span>10 = {high}</span></div>
      {canSkip ? (
        <button type="button" className="btn btn-text self-start" aria-pressed={value === null} onClick={(e) => onPick(null, e.detail > 0)} data-testid={`${id}-skip`}>
          {value === null ? T.rating.skipped : T.rating.skip}
        </button>
      ) : null}
    </div>
  );
}

/** "How much worse you felt: 7 out of 10 before, 4 after." And after an exercise that goes deep, once more on another day. */
export function ratingLines(e: Pick<Entry, 'before' | 'after' | 'onceMore'>): string[] {
  const measure = MAIN.name, before = e.before[MAIN.id], after = e.after[MAIN.id], hasB = typeof before === 'number', hasA = typeof after === 'number';
  const first = hasB && hasA ? fill(T.rating.beforeAfter, { measure, before, after })
    : hasB ? fill(T.rating.onlyBefore, { measure, before })
    : hasA ? fill(T.rating.onlyAfter, { measure, after }) : null;
  return [...(first ? [first] : []), ...(typeof e.onceMore?.n === 'number' ? [fill(T.rating.onceMore, { measure, n: e.onceMore.n })] : [])];
}

// ---- days in words

/** "yesterday", "on Monday" (two to six days ago), "on 3 January" (longer ago) */
export function dayWords(day: LocalDate, today: LocalDate): string {
  const ago = daysBetween(day, today);
  return ago <= 0 ? T.days.today : ago === 1 ? T.days.yesterday : fill(T.days.on, { day: ago <= 6 ? fmtWeekday(day) : fmtDate(day) });
}

// ---- files

export function saveFile(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
