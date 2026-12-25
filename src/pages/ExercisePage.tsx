// One exercise before you start it: what it is for, what to know before, why it can help, earlier times, your notes.
// The open tab and the path I came from are in the address, so Back keeps them. On a bad day there is only the start: hardly anything to read.
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { T } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { MAIN_PATH, pathById } from '../content/paths';
import { setExerciseNote, startExercise, startSecondPart, takeOut } from '../data/actions';
import { appDay } from '../data/dates';
import { badDayNow } from '../engine/badDay';
import { eveningMemory, openMemory } from '../engine/memories';
import { openSecondParts } from '../engine/questions';
import { useApp } from '../state/app';
import { useNow } from '../ui/hooks';
import { Btn, Page } from '../ui/kit';
import { Offers, aboutExercise, withExercise } from '../ui/Offers';
import { ReadLinks } from '../ui/ReadLinks';
import { Tabs } from '../ui/Tabs';
import { EntryRow } from './Entries';

const TABS = ['start', 'why', 'notes'];

export function ExercisePage() {
  const { id = '' } = useParams(), ex = exerciseById(id);
  const [q, setQ] = useSearchParams(), { store, update } = useApp(), nav = useNavigate(), now = useNow();
  if (!ex) return <Navigate to="/exercises" replace />;
  const bad = badDayNow(store, now), path = bad ? undefined : pathById(q.get('on')), today = appDay(now);
  const tab = TABS.includes(q.get('tab') ?? '') ? q.get('tab')! : 'start', isOpen = store.open?.exerciseId === ex.id && !store.open.partOf;
  const mine = store.entries.filter((e) => e.exerciseId === ex.id).reverse();
  const memory = !bad && ex.memory && ex.memory !== 'known' && (ex.memory !== 'ask' || path?.memory) ? (path?.id === MAIN_PATH ? openMemory(store, today) : eveningMemory(store, today)) : undefined;
  // The second part, "How did it go?": the last one that is still open. A short answer can be used again and again.
  const second = ex.steps.some((s) => s.later) ? openSecondParts(store, ex.id).at(-1) ?? (ex.experiment ? mine.find((e) => !e.partOf && e.finished) : undefined) : undefined;
  const out = store.off[ex.id]?.off === true;
  const start = () => { nav('/do'); if (!isOpen) update((s, t) => startExercise(s, ex, t, { path: path?.id })); };
  const go = (t: string) => setQ((old) => { const x = new URLSearchParams(old); if (t === 'start') x.delete('tab'); else x.set('tab', t); return x; }, { replace: true });
  const begin = (
    <div className="flex flex-col gap-6">
      {memory ? <p className="read font-semibold" data-testid="exercise-memory">{memory.title}</p> : null}
      <div className="stack"><h2>{T.exercise.aim}</h2><p>{ex.aim}</p></div>
      {ex.before ? <div className="stack" data-testid="before"><h2>{T.exercise.before}</h2><p>{ex.before}</p></div> : null}
      {isOpen && !bad ? <p className="muted">{T.exercise.openText}</p> : null}
      <div className="stack">
        <Btn look="main" onClick={start} id="start">{isOpen ? T.exercise.goOn : T.exercise.start}</Btn>
        {second && !bad ? <Btn onClick={() => { nav('/do'); update((s, t) => startSecondPart(s, second.id, t)); }} id="how-did-it-go">{T.exercise.howDidItGo}</Btn> : null}
      </div>
      {ex.ifHard ? <div className="stack"><h2>{T.exercise.hard}</h2><p>{ex.ifHard}</p></div> : null}
    </div>
  );
  const back = bad ? { to: '/bad-day', label: T.badDay.title } : path ? { to: `/path/${path.id}`, label: path.title } : { to: `/exercises${q.get('fold') ? `?open=${q.get('fold')}` : ''}`, label: T.exercises.title };
  return (
    <Page title={ex.title} back={back} name="exercise">
      <p className="muted -mt-3">{aboutExercise(ex)}</p>
      {bad ? begin : (
        <Tabs label={T.exercise.parts} value={tab} onChange={go} tabs={[
          { id: 'start', label: T.exercise.tabStart, panel: (
            <div className="flex flex-col gap-7">
              {begin}
              {path ? null : <div className="stack"><h2>{T.exercise.after}</h2><Offers list={withExercise((memory ? ex.nextMemory : undefined) ?? ex.next)} label={T.exercise.after} /></div>}
            </div>
          ) },
          { id: 'why', label: T.exercise.tabWhy, panel: <div className="flex flex-col gap-6"><div className="stack">{ex.why.map((p, i) => <p key={i}>{p}</p>)}</div><ReadLinks ids={ex.read ?? []} /></div> },
          { id: 'notes', label: T.exercise.tabNotes, panel: (
            <div className="flex flex-col gap-7">
              <div className="stack">
                <label htmlFor="ex-note" className="font-semibold">{T.exercise.notesLabel}</label>
                <p id="ex-note-h" className="muted">{T.exercise.notesHint}</p>
                <textarea id="ex-note" className="field !min-h-[5rem]" aria-describedby="ex-note-h" value={store.exerciseNotes[ex.id]?.text ?? ''}
                  onChange={(e) => update((s, t) => setExerciseNote(s, ex.id, e.target.value, t))} data-testid="exercise-note" />
              </div>
              <div className="stack">
                <h2>{T.exercise.earlier}</h2>
                {mine.length ? <ul>{mine.map((e) => <EntryRow key={e.id} entry={e} />)}</ul> : <p className="muted">{T.exercise.earlierNone}</p>}
              </div>
              <div className="stack">
                {out ? <p>{T.exercise.isOut}</p> : <p className="muted">{T.exercise.takeOutHint}</p>}
                <Btn onClick={() => update((s, t) => takeOut(s, ex.id, !out, t))} id={out ? 'bring-back' : 'take-out'}>{out ? T.exercises.bringBack : T.exercise.takeOut}</Btn>
              </div>
            </div>
          ) },
        ]} />
      )}
    </Page>
  );
}

export const ExerciseLink = ({ id, words }: { id: string; words: string }) => <Link className="btn btn-line self-start" to={`/exercise/${id}`}>{words}</Link>;
