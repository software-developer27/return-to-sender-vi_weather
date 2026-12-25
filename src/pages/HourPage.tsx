// "Wait an hour first": the hour runs. It says when it ends, and what I wanted to do. Nothing rings.
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { T, fill } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { resumeHour } from '../data/actions';
import { fmtClock } from '../data/dates';
import { badDayNow } from '../engine/badDay';
import { partOfPath } from '../engine/next';
import { useApp } from '../state/app';
import { Hour } from '../ui/Hour';
import { useNow } from '../ui/hooks';
import { Btn, Page } from '../ui/kit';
import { exerciseLink } from '../ui/Offers';

export function HourPage() {
  const { store, update } = useApp(), nav = useNavigate(), now = useNow(5), hour = store.hour;
  const ex = exerciseById(hour?.open.exerciseId), step = ex?.steps.find((s) => s.do === 'wait');
  useEffect(() => { if (hour) return; const t = setTimeout(() => nav('/', { replace: true }), 250); return () => clearTimeout(t); }, [hour, nav]);
  if (!hour || !ex || step?.do !== 'wait') return null;
  const bad = badDayNow(store, now), over = now.getTime() >= hour.endsAt;
  // What I have chosen for this hour can begin right here.
  const wanted = ex.steps.flatMap((s) => (s.do === 'choose' ? s.options.filter((o) => o.label === hour.open.answers[s.id]) : [])).find((o) => o.start)?.start;
  const other = exerciseById(wanted), path = other && partOfPath(hour.open.path, other.id) !== null ? hour.open.path : null;
  return (
    <Page title={ex.title} back={{ to: bad ? '/bad-day' : '/', label: bad ? T.badDay.title : T.nav.today }} name="hour">
      {over ? <Hour now={now} /> : (
        <>
          <p className="ask" data-testid="hour-ends">{fill(step.ask, { time: fmtClock(new Date(hour.endsAt)) })}</p>
          <div className="stack">
            {other ? <Link className="btn btn-main" to={exerciseLink(other.id, bad ? null : path)} data-testid="hour-go">{fill(T.steps.hourGo, { title: other.title })}</Link> : null}
            <Btn look="text" onClick={() => { nav('/do'); update((s, t) => resumeHour(s, t)); }} id="hour-go-on">{T.steps.hourGoOn}</Btn>
          </div>
        </>
      )}
    </Page>
  );
}
