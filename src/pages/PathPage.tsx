// One path from start to end: what each part is for, why it comes now, and what you can choose there. The next part is open, the others are short.
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { T, count, fill } from '../content/texts';
import { pathById } from '../content/paths';
import { changeWalk, followPath, leavePath, startSecondPart } from '../data/actions';
import { appDay, fmtDate } from '../data/dates';
import type { OnPath, Store } from '../data/schema';
import type { Path } from '../content/types';
import { deepOn, memoryById, openMemory, sortedOn } from '../engine/memories';
import { makesSense, pathMinutes, placeOn, waits, walkOf, type Wait } from '../engine/next';
import { atPathEnd, openSecondParts } from '../engine/questions';
import { useApp } from '../state/app';
import { useNow } from '../ui/hooks';
import { Btn, Page } from '../ui/kit';
import { Icon } from '../ui/icons';
import { Offers, Progress, aboutMinutes, exerciseLink, withExercise } from '../ui/Offers';

/** "From 22 January on", "Part 5 is for the night. It waits for you." */
export function waitWords(path: Path, wait: Wait): string {
  switch (wait.why) {
    case 'three weeks': return fill(T.path.from, { date: fmtDate(wait.from) });
    case 'four or lower': return T.path.aboveFour;
    case 'been there': return path.parts.find((p) => p.after?.kind === 'been there')?.after?.text ?? '';
    case 'evening': return path.parts.find((p) => p.after?.kind === 'night')?.after?.text ?? '';
  }
}

/** "I have been there": first "How did it go?", if something was planned on this walk. Then part 4 is open. */
export function useBeenThere(path: Path, on: OnPath | undefined) {
  const { store, update } = useApp(), nav = useNavigate();
  return () => {
    const plan = openSecondParts(store).findLast((e) => e.path === path.id && (!on || e.startedAt >= on.startedAt));
    update((s, now) => changeWalk(followPath(s, path.id, now), path.id, { been: true }, now));
    if (plan) { update((s, now) => startSecondPart(s, plan.id, now)); nav('/do'); }
  };
}

/** At the end of a path a look back is offered, but not on a day with an exercise that goes deep, and not every week. */
export const lookBackNow = (s: Store, now: Date): boolean => atPathEnd(s, now) && !deepOn(s, appDay(now));

export function PathPage() {
  const { id } = useParams(), { store, update } = useApp(), now = useNow(), path = pathById(id);
  const on = path && walkOf(store, path, now), been = useBeenThere(path!, on);
  if (!path) return <Navigate to="/exercises" replace />;
  const today = appDay(now), memory = path.memory === 'main' ? openMemory(store, today) : path.memory === 'loose' && on?.from ? memoryById(store, on.memory) : undefined;
  const sorted = path.memory === 'main' && memory && sortedOn(store, memory.id) ? 2 : 0;
  const place = placeOn(path, on ? { ...on, from: Math.max(on.from, sorted) } : sorted ? { startedAt: '', done: [], memory: null, from: sorted, asked: false, been: false, updatedAt: '' } : undefined);
  const next = place.next, wait = next === null ? null : waits(store, path, next, on, now);
  const fit = { store, now, done: new Set<string>(), noDeep: false, path };
  /** "Why they may have said it" comes only when I have looked at my own part. Everything else stays in the list. */
  const list = (i: number) => withExercise(path.parts[i].choose).filter(({ exercise }) => !store.off[exercise.id]?.off && (exercise.id !== 'why-they-said-it' || makesSense(exercise, fit)));
  // On the way, the part that is next comes first, so that I do not have to look for it. The whole path stands below.
  const ahead = next !== null && next > 0, Part = ahead ? 'h3' : 'h2';
  const about = <p className="muted">{count(T.path.length, path.parts.length, { time: aboutMinutes(pathMinutes(path)) })}. {T.path.free}</p>;
  const waitsHere = (i: number, waiting: Wait | null) => (waiting ? (
    <>
      {waiting.why !== 'four or lower' || i === next ? <p className="muted" data-testid={`waits-${i}`}>{waitWords(path, waiting)}</p> : null}
      {waiting.why === 'been there' && on && place.count ? <Btn onClick={been} id="been-there">{T.path.beenThere}</Btn> : null}
    </>
  ) : null);
  const choose = (i: number) => { const offers = list(i); return <>{offers.length > 1 ? <p className="font-semibold">{T.path.chooseOne}</p> : null}<Offers list={offers} label={path.parts[i].title} path={path.id} /></>; };
  const links = (i: number, done: string | null) => (
    <ul className="way-list">
      {list(i).map(({ exercise, when }) => (
        <li key={exercise.id}><span className="muted">{exercise.id === done ? T.path.partDone : when}:</span><Link className="link" to={exerciseLink(exercise.id, path.id)} data-testid={`way-${exercise.id}`}>{exercise.title}</Link></li>
      ))}
    </ul>
  );
  return (
    <Page title={path.title} back={{ to: '/', label: T.nav.today }} name="path">
      <div className="stack">
        {ahead ? null : <p>{path.line}</p>}
        <p>{path.top}</p>
        {ahead ? null : about}
        {place.count ? <><Progress parts={place.parts.map((p) => p.done !== null)} /><p className="muted" data-testid="path-count">{fill(T.path.done, { done: place.count, n: path.parts.length })}</p></> : null}
      </div>
      {memory ? (
        <div className="panel-soft !gap-0 !py-2" data-testid="path-memory">
          <div className="split items-center"><p className="font-semibold">{memory.title}</p>{path.memory === 'main' ? <Link className="btn btn-text" to="/which-memory" data-testid="another-memory">{T.memories.another}</Link> : null}</div>
          {sorted && !place.count ? <p className="pb-2">{T.memories.sortedStart}</p> : null}
        </div>
      ) : null}
      {next === null ? (
        <div className="panel-soft" data-testid="path-over">
          <p className="font-semibold">{T.path.over}</p>
          <div className="row">
            {lookBackNow(store, now) ? <Link className="btn btn-main" to="/look-back">{T.today.lookGo}</Link> : null}
            <Btn onClick={() => update((s, t) => followPath(s, path.id, t, true))} id="path-again">{T.path.again}</Btn>
          </div>
        </div>
      ) : null}
      {ahead ? (
        <section className="stack" aria-labelledby="next-h" data-testid="next-part">
          <h2 id="next-h">{path.parts[next].title}</h2>
          <p>{path.parts[next].why}</p>
          {wait ? <>{waitsHere(next, wait)}{links(next, null)}</> : choose(next)}
        </section>
      ) : null}
      <div className="stack">
        {ahead ? <><h2>{T.path.whole}</h2>{about}</> : null}
        <ol className="way">
          {place.parts.map(({ part, done }, i) => {
            const above = ahead && i === next, waiting = above ? null : i === next ? wait : done ? null : waits(store, path, i, on, now);
            return (
              <li key={part.title} className={done ? 'done' : i === next ? 'now' : undefined} aria-current={i === next ? 'step' : undefined} data-testid={`part-${i}`}>
                <span className="way-mark" aria-hidden="true">{done ? <Icon name="check" size={18} /> : i + 1}</span>
                <div className="stack">
                  <Part>{part.title}</Part>
                  {done || above ? null : <p>{part.why}</p>}
                  {waitsHere(i, waiting)}
                  {above ? null : i === next && !waiting ? choose(i) : links(i, done)}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      {store.pathNow === path.id && on ? (
        <div className="row">
          {place.count && next !== null ? <Btn look="text" onClick={() => update((s, t) => followPath(s, path.id, t, true))} id="path-again">{T.path.again}</Btn> : null}
          <Btn look="text" onClick={() => update(leavePath)} id="path-leave">{T.path.leave}</Btn>
        </div>
      ) : null}
    </Page>
  );
}
