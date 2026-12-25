// FOR BAD DAYS. My own words first, then eight quiet exercises, then the way back. No old memories, no harsh words, hardly anything to read.
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { T, fill } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { BAD_DAY } from '../content/paths';
import { beginBadDay, endBadDay } from '../data/actions';
import { appDayOf, fmtDate } from '../data/dates';
import { badDayNow } from '../engine/badDay';
import { asText } from '../engine/exercise';
import { useApp } from '../state/app';
import { Hour } from '../ui/Hour';
import { useNow } from '../ui/hooks';
import { Btn, Page } from '../ui/kit';
import { Offers, withExercise } from '../ui/Offers';

export function BadDay() {
  const { store, update } = useApp(), nav = useNavigate(), now = useNow(), [q] = useSearchParams(), B = T.badDay;
  const bad = badDayNow(store, now);
  // I came here from an exercise that was too much: first what helps right now.
  const last = q.get('from') === 'exercise' ? store.entries.at(-1) : undefined;
  const hard = last?.tooMuch ? exerciseById(last.exerciseId)?.ifHard : undefined;
  const note = store.entries.findLast((e) => e.exerciseId === 'note-bad-day' && e.finished && e.answers.length > 0);
  return (
    <Page title={B.title} name="bad-day">
      {hard ? <div className="panel-soft" role="status" data-testid="stopped"><p className="read">{hard}</p><p>{B.stopped}</p></div> : null}
      {bad ? <p className="read -mt-3" data-testid="why">{bad.because === 'number' ? B.fromNumber : B.fromTap}</p>
        : <Btn onClick={() => update(beginBadDay)} id="bad-day">{B.today}</Btn>}
      <Hour now={now} />
      {store.helps.length ? (
        <section className="stack" aria-labelledby="helps-h">
          <h2 id="helps-h">{B.helps}</h2>
          <ul className="helps">{store.helps.map((h) => <li key={h.id} data-testid="help">{h.text}</li>)}</ul>
          {bad ? null : <Link className="btn btn-text self-start" to="/helps" data-testid="helps-change">{B.change}</Link>}
        </section>
      ) : bad ? null : (
        <section className="stack"><h2>{B.ask}</h2><Link className="btn btn-line self-start" to="/helps" data-testid="helps-write">{B.write}</Link></section>
      )}
      {note ? (
        <section className="stack" aria-labelledby="note-h" data-testid="last-note">
          <h2 id="note-h">{fill(B.note, { date: fmtDate(appDayOf(note.at)) })}</h2>
          {note.answers.map((a) => <p key={a.step} className="quote">{asText(a.value)}</p>)}
        </section>
      ) : null}
      <div className="stack">
        <Offers list={withExercise(BAD_DAY.always)} label={B.title} />
        <hr className="rule" />
        <Offers list={withExercise(BAD_DAY.moments)} label={B.title} />
      </div>
      {bad ? (
        <div className="stack">
          <Btn onClick={() => { nav('/'); update(endBadDay); }} id="better">{B.better}</Btn>
          <p className="muted">{B.tomorrow}</p>
        </div>
      ) : null}
    </Page>
  );
}

/** These pages stay open on a bad day, and doing one of the eight quiet exercises. */
const OPEN = /^\/(bad-day|settings|about|news|do|hour)$/;
const QUIET_ONES = new Set([...BAD_DAY.always, ...BAD_DAY.moments].map((o) => o.id));

/** On a bad day every other page is closed, also with the back button or by its address. So nothing I have written can come up by chance. */
export function BadDayGuard({ children }: { children: ReactNode }) {
  const { store, update } = useApp(), nav = useNavigate(), now = useNow(), { pathname } = useLocation(), B = T.badDay;
  const exercise = /^\/exercise\/([\w-]+)$/.exec(pathname)?.[1];
  if (!badDayNow(store, now) || OPEN.test(pathname) || (exercise && QUIET_ONES.has(exercise))) return children;
  if (pathname === '/') return <BadDay />;
  return (
    <Page title={B.closed} name="closed">
      <Btn look="main" onClick={() => nav('/bad-day')} id="to-quiet">{B.back}</Btn>
      <Btn onClick={() => update(endBadDay)} id="better">{B.better}</Btn>
    </Page>
  );
}
