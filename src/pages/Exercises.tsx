// All exercises under the names of the five paths, closed at first. An exercise stands in every group it belongs to, in the order of the path.
import { Link, useSearchParams } from 'react-router-dom';
import { exerciseById, EXERCISES } from '../content/exercises';
import { PATHS } from '../content/paths';
import { T, count } from '../content/texts';
import type { Exercise } from '../content/types';
import { takeOut } from '../data/actions';
import { appDayOf, fmtDate } from '../data/dates';
import { useApp } from '../state/app';
import { Btn, Page, Section } from '../ui/kit';
import { Icon } from '../ui/icons';
import { aboutExercise, exerciseLink } from '../ui/Offers';

/** From the list an exercise stands for itself, not for the path. "fold" brings me back to the open name. */
function Row({ ex, path }: { ex: Exercise; path: string }) {
  const { store } = useApp(), mine = store.entries.filter((e) => e.exerciseId === ex.id && !e.partOf);
  return (
    <li>
      <Link className="toc-row" to={`${exerciseLink(ex.id)}?fold=${path}`} data-testid={`exercise-${path}-${ex.id}`}>
        <span className="toc-title">{ex.title}</span>
        <span>{ex.line}</span>
        <span className="muted">{aboutExercise(ex)}</span>
        {mine.length ? <span className="muted">{count(T.exercises.done, mine.length, { date: fmtDate(appDayOf(mine[mine.length - 1].at)) })}</span> : null}
      </Link>
    </li>
  );
}

export function Exercises() {
  const { store, update } = useApp(), [q, setQ] = useSearchParams(), open = (q.get('open') ?? '').split('+').filter(Boolean);
  const out = EXERCISES.filter((e) => store.off[e.id]?.off);
  // Which names are open is in the address, so Back finds the list as it was.
  const toggle = (id: string) => { const now = open.includes(id) ? open.filter((x) => x !== id) : [...open, id]; setQ(now.length ? { open: now.join('+') } : {}, { replace: true }); };
  return (
    <Page title={T.exercises.title} name="exercises">
      <p>{T.exercises.text}</p>
      <div className="folds">
        {PATHS.map((p) => {
          const list = [...new Set(p.parts.flatMap((x) => x.choose.map((o) => o.id)))].flatMap((id) => exerciseById(id) ?? []).filter((e) => !store.off[e.id]?.off), is = open.includes(p.id);
          return (
            <section key={p.id} className="fold">
              <h2><button type="button" className="fold-top" aria-expanded={is} aria-controls={`list-${p.id}`} onClick={() => toggle(p.id)} data-testid={`fold-${p.id}`}>
                <span className="grid gap-0.5"><span className="toc-title">{p.title}</span><span className="font-normal">{p.line}</span><span className="muted font-normal">{count(T.exercises.count, list.length)}</span></span>
                <Icon name="go" size={20} />
              </button></h2>
              <div id={`list-${p.id}`} hidden={!is}>
                {is ? <><Link className="btn btn-text" to={`/path/${p.id}`}>{T.exercises.wholePath}</Link><ul className="toc">{list.map((e) => <Row key={e.id} ex={e} path={p.id} />)}</ul></> : null}
              </div>
            </section>
          );
        })}
      </div>
      <div className="row">
        <Link className="btn btn-line" to="/read" data-testid="reading">{T.reading.title}</Link>
        <Link className="btn btn-line" to="/bad-day" data-testid="to-bad-day">{T.badDay.title}</Link>
      </div>
      {out.length ? (
        <Section id="out-h" title={T.exercises.out}>
          <ul>{out.map((e) => <li key={e.id} className="help"><Link className="link" to={exerciseLink(e.id)}>{e.title}</Link>
            <Btn look="text" onClick={() => update((s, now) => takeOut(s, e.id, false, now))} id={`bring-back-${e.id}`}>{T.exercises.bringBack}</Btn></li>)}</ul>
        </Section>
      ) : null}
    </Page>
  );
}
