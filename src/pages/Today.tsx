// The first page: "What brings you here today?" From top to bottom, and only what is there right now: one question, the hour,
// something from now (or where I stopped), my sentences, and the five names. Never a title of a memory, never a harsh word.
import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { APP } from '../config';
import { T, capital, count, fill } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import { LOOSE_PATH, MAIN_PATH, PATHS, SOMETHING_FROM_NOW, pathById } from '../content/paths';
import { answerOnceMore, answerQuestion, beginBadDay, carryOn, lookAgain, startSecondPart, type Reply } from '../data/actions';
import { appDay, appDayOf, daysBetween, fmtDate } from '../data/dates';
import { toDecide } from '../engine/experiments';
import { memoryOn } from '../engine/memories';
import { placeOn, waits, walkOf } from '../engine/next';
import { nameOf, questionNow, type Question } from '../engine/questions';
import { useApp } from '../state/app';
import { Hour } from '../ui/Hour';
import { useNow } from '../ui/hooks';
import { Btn, Page, Scale, ThemeButton, dayWords } from '../ui/kit';
import { Icon } from '../ui/icons';
import { exerciseLink } from '../ui/Offers';
import { Decide } from './Changes';

/** After my sentences were written, the button stands here for this many days, the first one included. */
const SENTENCES_DAYS = 14;

function QuestionBox({ q, now, tell }: { q: Question; now: Date; tell: (words: string | null) => void }) {
  const { update } = useApp(), nav = useNavigate(), Q = T.questions, today = appDay(now);
  const [n, setN] = useState<number | null>(null); // chosen with the keyboard, not saved yet
  const reply = (r: Reply) => { update((s, t) => answerQuestion(s, q, r, t)); };
  const give = (x: number | null) => {
    let words: string | null = null;
    update((s, t) => {
      if (q.kind !== 'once more') return s;
      const a = answerOnceMore(s, q, x, t);
      words = a.higher === 'memory' ? fill(Q.higherMemory, { date: fmtDate(a.until) }) : a.higher ? Q.higher : null;
      return a.store;
    });
    tell(words);
  };
  const box = (text: string, buttons: ReactNode, skip = true) => (
    <section className="panel-soft" data-testid="question" data-kind={q.kind}>
      <p className="read">{text}</p>
      <div className="row">{buttons}{skip ? <Btn look="text" onClick={() => reply('skip')} id="q-skip">{Q.skip}</Btn> : null}</div>
    </section>
  );
  const button = (words: string, id: string, f: () => void) => <Btn onClick={f} id={id}>{words}</Btn>;
  switch (q.kind) {
    case 'once more': return (
      <section className="panel-soft" data-testid="question" data-kind={q.kind}>
        <p>{fill(Q.onceMore, { day: capital(dayWords(q.day, today)) })}</p>
        <Scale id={MAIN.id} ask={MAIN.ask} low={MAIN.low} high={MAIN.high} value={n ?? undefined} canSkip={false} onPick={(x, tapped) => { if (tapped) give(x); else setN(x); }} />
        <div className="row">{n !== null ? <Btn look="main" onClick={() => give(n)} id="q-save">{Q.save}</Btn> : null}<Btn look="text" onClick={() => give(null)} id="q-skip">{Q.skip}</Btn></div>
      </section>
    );
    case 'slept': return box(Q.slept, <>{button(Q.yes, 'q-yes', () => reply('yes'))}{button(Q.no, 'q-no', () => reply('no'))}</>);
    case 'occasion': case 'used': return box(q.ask, <>
      {button(Q.yes, 'q-yes', () => { reply('yes'); update((s, t) => startSecondPart(s, q.entry, t)); nav('/do'); })}
      {button(Q.notYet, 'q-not-yet', () => reply('not yet'))}
      {button(Q.never, 'q-never', () => reply('never'))}
    </>);
    case 'aside': return box(Q.aside, <>
      {button(Q.asideChoose, 'q-choose', () => { reply('yes'); nav('/which-memory'); })}
      {button(Q.asideThrow, 'q-throw', () => { reply('yes'); nav('/which-memory?for=throw'); })}
      {button(Q.asideNo, 'q-no', () => reply('no'))}
    </>, false);
    case 'again': return box(Q.again, <>
      {button(Q.againYes, 'q-yes', () => { reply('yes'); update((s, t) => lookAgain(s, q.memory, t)); nav(`/path/${LOOSE_PATH}`); })}
      {button(Q.againNo, 'q-not-now', () => reply('no'))}
      {button(Q.never, 'q-never', () => reply('never'))}
    </>, false);
    case 'look back': return box(T.lookBack.ask, <Link className="btn btn-line" to="/look-back" data-testid="look-go">{T.today.lookGo}</Link>);
  }
}

/** Where I stopped: in the middle of an exercise, or between two parts of a path. */
function useStopped(now: Date): { small: string | null; to: string; go?: () => void; memory: boolean } | null {
  const { store, update } = useApp();
  const open = store.open, path = pathById(open ? open.path : store.pathNow);
  if (open) {
    const ex = exerciseById(open.exerciseId), small = path && open.part !== null ? fill(T.today.carryOnPath, { path: path.title, part: open.part + 1, parts: path.parts.length }) : ex?.title ?? null;
    return { small, to: '/do', memory: open.memory !== null || !!path?.memory };
  }
  const on = path && walkOf(store, path, now, true), place = path && placeOn(path, on);
  if (!path || !on || !place || place.next === null || (!place.count && !on.from)) return null;
  // A part that waits by itself is not where I stopped. Only "until you have been there" needs me.
  const wait = waits(store, path, place.next, on, now);
  if (wait && wait.why !== 'been there') return null;
  return { small: fill(T.today.carryOnPath, { path: path.title, part: place.next + 1, parts: path.parts.length }), to: `/path/${path.id}`, go: () => update((s, t) => carryOn(s, path.id, t)), memory: !!path.memory };
}

const Line = ({ to, when, words, small, onClick, id }: { to: string; when?: string; words: string; small?: string | null; onClick?: () => void; id: string }) => (
  <li><Link className="line" to={to} onClick={onClick} data-testid={id}>
    <span className="grid gap-0.5">{when ? <span className="offer-when">{when}:</span> : null}<span className="toc-title">{words}</span>{small ? <span className="muted">{small}</span> : null}</span>
    <Icon name="go" size={20} />
  </Link></li>
);

export function Today() {
  const { store, update } = useApp(), now = useNow(), nav = useNavigate(), today = appDay(now);
  const [words, setWords] = useState<string | null>(null);
  const q = questionNow(store, now), stopped = useStopped(now);
  const done = store.entries.filter((e) => e.exerciseId), last = done.at(-1), lastDay = last && appDayOf(last.at);
  const fromNow = !!lastDay && lastDay < today && memoryOn(store, lastDay); // the last evening was one with an old memory
  const sentences = store.sentences && daysBetween(store.sentences.day, today) < SENTENCES_DAYS ? store.sentences.list.length : 0;
  const decide = ['what-they-owe', 'short-answer'].find((id) => toDecide(store, id));
  const other = pathById(SOMETHING_FROM_NOW.path)!, exactly = exerciseById(SOMETHING_FROM_NOW.exercise)!;
  const memoryPath = store.pathNow === LOOSE_PATH ? LOOSE_PATH : MAIN_PATH;

  return (
    <Page title={T.today.heading} name="today"
      top={
        <>
          <div className="page-top letterhead"><p>{APP.name}</p><ThemeButton /></div>
          {words ? (
            <section className="panel-soft" role="status" data-testid="told"><p className="read">{words}</p><Btn look="main" onClick={() => setWords(null)} id="told-ok">{T.questions.allRight}</Btn></section>
          ) : decide ? <Decide id={decide} /> : q ? <QuestionBox key={nameOf(q)} q={q} now={now} tell={setWords} /> : null}
          <Hour now={now} />
          {fromNow ? (
            <section className="stack" aria-labelledby="now-h" data-testid="from-now">
              <h2 id="now-h">{T.today.fromNow}</h2>
              <ul className="sheet-lines">
                <Line to={exerciseLink(exactly.id)} when={T.today.ifSomething} words={exactly.title} id="from-now-exactly" />
                <Line to={`/path/${other.id}`} when={T.today.ifQuiet} words={other.title} id="from-now-ready" />
                <Line to={stopped?.memory ? stopped.to : `/path/${memoryPath}`} onClick={stopped?.memory ? stopped.go : undefined} words={T.today.carryOnMemory} id="carry-on-memory" />
              </ul>
            </section>
          ) : null}
          {stopped && !(fromNow && stopped.memory) ? <ul className="sheet-lines"><Line to={stopped.to} onClick={stopped.go} words={T.today.carryOn} small={stopped.small} id="carry-on" /></ul> : null}
          {sentences ? <Link className="btn btn-line" to="/my-sentences" data-testid="read-sentences">{count(T.today.readSentences, sentences)}</Link> : null}
        </>
      }
      end={<Btn onClick={() => { nav('/bad-day'); update(beginBadDay); }} id="bad-day">{T.today.badDay}</Btn>}>
      <div className="stack -mt-3">
        <ul className="sheet-lines" data-testid="five">
          {PATHS.map((p) => <Line key={p.id} to={`/path/${p.id}`} words={p.title} id={`path-${p.id}`} />)}
        </ul>
        {done.length ? null : <p className="muted" data-testid="not-sure">{T.today.notSure}</p>}
      </div>
    </Page>
  );
}
