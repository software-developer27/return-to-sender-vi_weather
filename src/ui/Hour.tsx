// The box for "Wait an hour first": on Today, or on the page for bad days. Nothing rings.
import { Link, useNavigate } from 'react-router-dom';
import { T, fill } from '../content/texts';
import { resumeHour } from '../data/actions';
import { fmtClock } from '../data/dates';
import { useApp } from '../state/app';
import { Btn } from './kit';

export function Hour({ now }: { now: Date }) {
  const { store, update } = useApp(), nav = useNavigate();
  if (!store.hour) return null;
  const { endsAt } = store.hour;
  return now.getTime() < endsAt ? (
    <Link className="panel-soft no-underline" to="/hour" data-testid="hour-runs"><span className="read">{fill(T.today.hourRuns, { time: fmtClock(new Date(endsAt)) })}</span></Link>
  ) : (
    <section className="panel-soft" data-testid="hour-over">
      <p className="read">{T.today.hourOver}</p>
      <Btn look="main" onClick={() => { nav('/do'); update((s, t) => resumeHour(s, t, true)); }} id="hour-read">{T.today.hourRead}</Btn>
    </section>
  );
}
