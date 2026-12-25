// After an exercise. First what came out of it, then two or three exercises that make sense now, and always a way to stop.
// "Enough for now" looks back at the whole row, and asks for one thing to keep.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { T, count, fill } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import { ABOUT_TODAY_PATH, pathById } from '../content/paths';
import type { PathPart } from '../content/types';
import { addNote, changeWalk, giveNumber, newMemory, setHelps } from '../data/actions';
import type { Entry } from '../data/schema';
import { badDayNow } from '../engine/badDay';
import { toDecide } from '../engine/experiments';
import { TITLE_LENGTH } from '../engine/memories';
import { hasGoneDown, makesSense, numberToday, partOfPath, placeOn, waits, walkOf, whatNext, type Suggestion } from '../engine/next';
import { inARow, minutesOf } from '../engine/row';
import { useApp } from '../state/app';
import { AutoText } from '../ui/AutoText';
import { useNow } from '../ui/hooks';
import { Btn, Page, Scale, ratingLines } from '../ui/kit';
import { Offers, Progress, aboutMinutes, exerciseLink } from '../ui/Offers';
import { ReadLinks } from '../ui/ReadLinks';
import { Decide } from './Changes';
import { lookBackNow, useBeenThere, waitWords } from './PathPage';

/** "Does this remind you of something from long ago?" A yes becomes a memory that waits, with only a title. */
function LongAgo({ path, text }: { path: string; text: string }) {
  const { update } = useApp(), [state, setState] = useState<'ask' | 'title' | 'saved'>('ask'), [title, setTitle] = useState(''), L = T.longAgo;
  const asked = () => update((s, now) => changeWalk(s, path, { asked: true }, now));
  // Once for each walk. After saving, the answer of the app stays until I leave this page.
  const settled = useRef(false);
  settled.current = state === 'saved';
  useEffect(() => () => { if (settled.current) update((s, now) => changeWalk(s, path, { asked: true }, now)); }, [update, path]);
  if (state === 'saved') return <div className="panel-soft" role="status" data-testid="long-ago"><p>{L.saved}</p></div>;
  if (state === 'title') return (
    <div className="panel-soft" data-testid="long-ago">
      <label htmlFor="old-title" className="font-semibold">{L.title}</label>
      <AutoText id="old-title" value={title} maxLength={TITLE_LENGTH} onChange={(e) => setTitle(e.target.value)} onEnter={() => undefined} data-testid="long-ago-title" />
      <div className="row">
        <Btn look="main" disabled={!title.trim()} onClick={() => { setState('saved'); update((s, now) => newMemory(s, { title }, 'waiting', now).store); }} id="long-ago-save">{L.save}</Btn>
        <Btn look="text" onClick={asked} id="long-ago-leave">{L.leave}</Btn>
      </div>
    </div>
  );
  return <div className="panel-soft" data-testid="long-ago"><p>{text}</p><div className="row"><Btn onClick={() => setState('title')} id="long-ago-yes">{L.yes}</Btn><Btn onClick={asked} id="long-ago-no">{L.no}</Btn></div></div>;
}

/** "Your number is above 4 today. Part 2 is better on another day." */
function AboveFour({ path, onSkip }: { path: string; onSkip: () => void }) {
  const { store, update } = useApp(), now = new Date(), nav = useNavigate(), [ask, setAsk] = useState(false), P = T.path;
  const give = (n: number | null) => {
    if (n !== null && badDayNow(update((x, t) => giveNumber(x, n, t)), new Date())) nav('/bad-day');
    setAsk(false);
  };
  return (
    <div className="panel-soft" data-testid="above-four">
      {ask ? <Scale id={MAIN.id} ask={MAIN.ask} low={MAIN.low} high={MAIN.high} value={numberToday(store, now) ?? undefined} onPick={give} /> : (
        <><p>{P.aboveFour}</p><div className="row"><Btn look="main" onClick={() => { update((s, t) => changeWalk(s, path, { from: 2 }, t)); onSkip(); }} id="skip-part">{fill(P.goOnPart, { part: 3 })}</Btn><Btn onClick={() => setAsk(true)} id="change-number">{T.notToday.changeNumber}</Btn></div></>
      )}
    </div>
  );
}

const Group = ({ list, label, path }: { list: Suggestion[]; label: string; path?: string | null }) => (list.length ? <Offers list={list} label={label} path={path} /> : null);

export function Next() {
  const { store } = useApp(), now = useNow(), nav = useNavigate();
  const [goOnNow, setGoOnNow] = useState(false), [stay, setStay] = useState(false), [, again] = useState(0);
  const row = inARow(store.entries, now), last: Entry | undefined = row[row.length - 1], just = exerciseById(last?.exerciseId);
  const path = pathById(store.pathNow), on = path && walkOf(store, path, now), been = useBeenThere(path!, on);
  if (!last || !just) return <Navigate to="/" replace />;

  // The path you follow goes on, also after an exercise that is not on it.
  const place = path && on ? placeOn(path, on) : null, next = place?.next ?? null, onIt = !!path && last.path === path.id;
  const partJust = onIt ? partOfPath(path.id, last.exerciseId) : null, after = partJust !== null && partJust === (next ?? path!.parts.length) - 1 ? path!.parts[partJust].after : undefined;
  const wait = path && next !== null ? waits(store, path, next, on, now) : null;
  const elsewhere = after?.kind === 'more about today' && !stay && last.answers.some((a) => just.steps.some((s) => s.do === 'choose' && s.id === a.step && s.options.some((o) => o.elsewhere && o.label === a.value)));
  const stopHere = after?.kind === 'stop' && !goOnNow;
  const longAgo = !!on && !on.asked && after?.kind === 'long ago' ? after.text : null;

  let part: PathPart | null = path && next !== null && !wait && !elsewhere && !stopHere ? path.parts[next] : null;
  // Everything in this part is taken out, done or better on another day: then what the exercise itself names.
  if (part && !part.choose.some((o) => { const e = exerciseById(o.id); return e && makesSense(e, { store, now, done: new Set(row.map((x) => x.exerciseId!)), noDeep: false, path }); })) part = null;
  const { lot, calm, body, offers, later } = whatNext(store, last, now, part, path);
  const only = !!path && onIt && !part && (elsewhere || stopHere || !!wait); // a message of the path stands here instead of a choice
  const lines = ratingLines(last), N = T.next;

  const message = ((): ReactNode => {
    if (!path || !onIt) return null;
    if (elsewhere) { const to = pathById(ABOUT_TODAY_PATH)!; return (
      <div className="panel-soft" data-testid="elsewhere"><p>{after!.text}</p><div className="row"><Btn look="main" onClick={() => { nav(`/path/${to.id}`); }} id="go-there">{T.path.goThere}</Btn><Btn onClick={() => setStay(true)} id="stay-here">{T.path.stayHere}</Btn></div></div>); }
    if (stopHere) return (
      <div className="panel-soft" data-testid="good-place"><p>{after!.text}</p><div className="row"><Link className="btn btn-main" to="/enough" data-testid="stop-here">{T.path.stopHere}</Link><Btn onClick={() => setGoOnNow(true)} id="go-on-part">{fill(T.path.goOnPart, { part: next! + 1 })}</Btn></div></div>);
    if (wait?.why === 'four or lower') return <AboveFour path={path.id} onSkip={() => again((n) => n + 1)} />;
    if (wait?.why === 'been there') return <div className="panel-soft" data-testid="wait-been"><p>{waitWords(path, wait)}</p><Btn onClick={been} id="been-there">{T.path.beenThere}</Btn></div>;
    if (wait?.why === 'three weeks') return <p className="panel-soft" data-testid="wait-weeks">{path.parts.find((p) => p.after?.kind === 'enough')?.after?.text}</p>;
    if (wait) return <p className="panel-soft" data-testid="wait-evening">{waitWords(path, wait)}</p>;
    return null;
  })();
  const words = hasGoneDown(store, last) && last.id === row.at(-1)?.id;
  const nothing = !offers.length && !part && !later.length;

  return (
    <Page title={N.title} name="done">
      <div className="stack" data-testid="done-ratings">
        {lines.map((l) => <p key={l} className="read">{l}</p>)}
        {words ? <p data-testid="gone-down">{T.memories.down}</p> : null}
        <p className="muted">{N.saved}{last.answers.some((a) => !a.tap) ? <> <Link className="link" to={`/entry/${last.id}`} data-testid="done-read">{N.read}</Link></> : null}</p>
        {row.length > 1 ? <p className="muted" data-testid="row">{fill(N.row, { n: row.length, time: aboutMinutes(minutesOf(row)) })}</p> : null}
      </div>
      {toDecide(store, last.exerciseId) ? <Decide id={last.exerciseId!} /> : null}
      {lot ? (
        <section className="stack" aria-labelledby="lot-h" data-testid="lot"><h2 id="lot-h">{N.lot}</h2><Group list={lot} label={N.lot} /></section>
      ) : (
        <>
          {calm ? <section className="panel-soft" data-testid="calm"><p>{N.hard}</p><Group list={[calm]} label={N.hard} /></section> : null}
          {place && next === null && onIt ? (
            <div className="panel-soft" data-testid="path-over"><p>{fill(N.pathOver, { path: path!.title })}</p>{lookBackNow(store, now) ? <Link className="btn btn-line self-start" to="/look-back">{T.today.lookGo}</Link> : null}</div>
          ) : null}
          {longAgo ? <LongAgo path={path!.id} text={longAgo} /> : null}
          {message}
          {body.length ? <section className="stack" aria-labelledby="body-h" data-testid="for-the-body"><h2 id="body-h">{N.body}</h2><Group list={body} label={N.body} /></section> : null}
          {only && !body.length ? null : (
            <section className="stack" aria-labelledby="next-h" data-testid="next-choices">
              {nothing ? null : <h2 id="next-h">{N.heading}</h2>}
              {place && part ? (
                <>
                  <Progress parts={place.parts.map((p) => p.done !== null)} />
                  <p className="muted">{path!.title}, {fill(T.path.done, { done: place.count, n: place.parts.length })}</p>
                  <h3>{part.title}</h3>
                  <p>{part.why}</p>
                </>
              ) : null}
              {only ? null : <>{offers.length > 1 ? <p className="font-semibold">{T.path.chooseOne}</p> : null}<Group list={offers} label={N.heading} path={part ? path!.id : null} /></>}
              {later.length && !part ? (
                <div className="stack !gap-1" data-testid="for-another-day"><p className="muted">{N.later}</p>
                  <ul className="way-list">{later.map((x) => <li key={x.exercise.id}><span className="muted">{x.when}:</span><Link className="link" to={exerciseLink(x.exercise.id)}>{x.exercise.title}</Link></li>)}</ul></div>
              ) : null}
            </section>
          )}
          <ReadLinks ids={just.read ?? []} />
          <Link className="btn btn-text self-start" to="/exercises" data-testid="next-other">{N.other}</Link>
        </>
      )}
      {stopHere ? null : <Link className="btn btn-line" to="/enough" data-testid="enough">{N.enough}</Link>}
    </Page>
  );
}

export function Enough() {
  const { store, update } = useApp(), nav = useNavigate(), E = T.enough;
  const [text, setText] = useState(''), [keep, setKeep] = useState(false);
  const row = inARow(store.entries, new Date());
  if (!row.length) return <Navigate to="/" replace />;
  // The first number of this row and the last one.
  const numbers = row.flatMap((e) => [e.before[MAIN.id], e.after[MAIN.id]]).filter((n): n is number => typeof n === 'number');
  const finish = () => {
    nav('/');
    if (text.trim()) update((s, now) => { const x = addNote(s, T.entries.noteTitle, text, now); return keep ? setHelps(x, [...x.helps.map((h) => h.text), text], now) : x; });
  };
  return (
    <Page title={E.title} back={{ to: '/next', label: T.next.heading }} name="enough">
      <div className="stack">
        <p>{count(E.did, row.length, { time: aboutMinutes(minutesOf(row)) })}</p>
        <ul className="list-disc pl-6">{row.map((e) => <li key={e.id}><Link className="link" to={`/entry/${e.id}`}>{e.title}</Link></li>)}</ul>
        {numbers.length > 1 ? <p className="read" data-testid="whole">{fill(E.whole, { measure: MAIN.name, before: numbers[0], after: numbers[numbers.length - 1] })}</p> : null}
      </div>
      {row.some((e) => exerciseById(e.exerciseId)?.deep) ? <p className="panel-soft">{E.comeBack}</p> : null}
      <div className="stack">
        <label htmlFor="keep" className="font-semibold">{E.keep}</label>
        <AutoText id="keep" value={text} onChange={(e) => setText(e.target.value)} data-testid="keep" />
        {text.trim() ? <button type="button" className="chip self-start" aria-pressed={keep} onClick={() => setKeep(!keep)} data-testid="keep-bad-days">{E.badDays}</button> : null}
      </div>
      <Btn look="main" onClick={finish} id="enough-finish">{E.finish}</Btn>
    </Page>
  );
}
