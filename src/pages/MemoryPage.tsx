// One old memory: where it stands, the four lines behind a tap, what I found out, my three sentences, my numbers, and four buttons.
// And the page on which I choose one, outside of an exercise.
import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { MAIN_PATH, pathById } from '../content/paths';
import { T, fill } from '../content/texts';
import { changeTitle, letRest, throwAway, workOn, workOnNew } from '../data/actions';
import { appDay, fmtLong } from '../data/dates';
import type { Memory } from '../data/schema';
import { asText, isNothing } from '../engine/exercise';
import { TITLE_LENGTH, hasLines, lastEntry, memoryById, numbersOf, openMemory, stands } from '../engine/memories';
import { useApp } from '../state/app';
import { AutoText } from '../ui/AutoText';
import { Covered } from '../ui/Covered';
import { useNow } from '../ui/hooks';
import { Btn, Page, Section } from '../ui/kit';
import { FourLines, MemoryForm, MemoryList, whereItStands } from '../ui/Memories';

/** "You are still working on ... One at a time is enough." */
function Still({ other, onTake }: { other: Memory; onTake: () => void }) {
  const nav = useNavigate(), M = T.memories;
  return (
    <div className="panel-soft" role="alert" data-testid="still">
      <p className="read">{fill(M.still, { title: other.title })}</p>
      <Btn look="main" onClick={() => nav(`/path/${MAIN_PATH}`)} id="still-go-on">{M.stillGoOn}</Btn>
      <Btn onClick={onTake} id="still-take">{M.stillTake}</Btn>
    </div>
  );
}

export function MemoryPage() {
  const { id = '' } = useParams(), [q] = useSearchParams(), { store, update } = useApp(), nav = useNavigate(), now = useNow(), today = appDay(now);
  const m = memoryById(store, id), M = T.memories, back = { to: '/entries', label: T.entries.title };
  const [sure, setSure] = useState(q.get('throw') === '1'), [renaming, setRenaming] = useState(false), [title, setTitle] = useState(m?.title ?? ''), [other, setOther] = useState<Memory | null>(null);
  if (!m) return store.thrown.some((t) => t.id === id)
    ? <Page title={M.thrown} back={back} name="memory"><p data-testid="gone">{M.gone}</p></Page>
    : <Navigate to="/entries" replace />;
  const where = stands(m, today), take = () => { nav(`/path/${MAIN_PATH}`); update((s, t) => workOn(s, m.id, t)); };
  const work = () => { const open = openMemory(store, today); if (open && open.id !== m.id) setOther(open); else take(); };
  const answer = (exercise: string, step: string) => { const a = lastEntry(store, exercise, m.id)?.answers.find((x) => x.step === step); return a && !isNothing(a.value) ? a : undefined; };
  const found = ([[T.found.mine, 'mine'], [T.found.theirs, 'theirs'], [T.found.madeUp, 'made-up'], [T.found.stays, 'stays']] as const).flatMap(([label, step]) => { const a = answer('my-part', step); return a ? [{ label, text: asText(a.value) }] : []; });
  const three = ['what-happened', 'how-it-was', 'went-on'].flatMap((step) => answer('three-sentences', step) ?? []), numbers = numbersOf(store, m.id);
  return (
    <Page title={m.title} back={back} name="memory">
      <p className="-mt-3" data-testid="stands">{whereItStands(m, today)}</p>
      {other ? <Still other={other} onTake={take} /> : null}
      {hasLines(m) ? <Section id="lines-h" title={M.lines}><FourLines memory={m} /></Section> : null}
      {found.length ? <Section id="found-h" title={M.found}><dl className="stack" data-testid="found">{found.map((f) => <div key={f.label}><dt className="muted">{f.label}</dt><dd className="pre">{f.text}</dd></div>)}</dl></Section> : null}
      {three.length ? <Section id="three-h" title={M.three}>{three.map((a) => (a.covered ? <Covered key={a.step} text={asText(a.value)} /> : <p key={a.step} className="quote">{asText(a.value)}</p>))}</Section> : null}
      {numbers.length ? (
        <Section id="numbers-h" title={M.numbers}><ul className="stack !gap-1" data-testid="numbers">{numbers.map((n) => (
          <li key={n.day}>{n.before !== null && n.after !== null ? fill(M.dayBoth, { date: fmtLong(n.day), before: n.before, after: n.after }) : fill(M.dayOne, { date: fmtLong(n.day), n: n.before ?? n.after ?? '' })}</li>
        ))}</ul></Section>
      ) : null}
      {sure ? (
        <div className="panel-soft" role="alert" data-testid="throw-ask">
          <p className="read">{M.throwAsk}</p>
          <div className="row"><Btn look="main" onClick={() => update((s, t) => throwAway(s, m.id, t))} id="throw-yes">{M.throwAway}</Btn><Btn onClick={() => setSure(false)} id="throw-no">{M.keep}</Btn></div>
        </div>
      ) : renaming ? (
        <div className="panel-soft">
          <label htmlFor="m-title" className="font-semibold">{M.title}</label>
          <AutoText id="m-title" value={title} maxLength={TITLE_LENGTH} onChange={(e) => setTitle(e.target.value)} onEnter={() => undefined} data-testid="new-title" />
          <div className="row"><Btn look="main" disabled={!title.trim()} onClick={() => { update((s, t) => changeTitle(s, m.id, title, t)); setRenaming(false); }} id="title-save">{M.saveTitle}</Btn><Btn look="text" onClick={() => setRenaming(false)}>{T.entry.cancel}</Btn></div>
        </div>
      ) : (
        <div className="stack">
          <Btn look="main" onClick={work} id="work">{M.work}</Btn>
          {where === 'resting' ? null : <Btn onClick={() => update((s, t) => letRest(s, m.id, t))} id="rest">{M.rest}</Btn>}
          <Btn onClick={() => { setTitle(m.title); setRenaming(true); }} id="rename">{M.changeTitle}</Btn>
          <Btn onClick={() => setSure(true)} id="throw">{M.throwAway}</Btn>
        </div>
      )}
    </Page>
  );
}

/** Choosing a memory for the main path ("Take another one"), or one to throw away. */
export function WhichMemory() {
  const [q] = useSearchParams(), { store, update } = useApp(), nav = useNavigate(), today = appDay(useNow()), M = T.memories;
  const [fresh, setFresh] = useState(false), [wanted, setWanted] = useState<Memory | 'new' | null>(null);
  const away = q.get('for') === 'throw', open = openMemory(store, today);
  const take = (m: Memory) => { nav(`/path/${MAIN_PATH}`); update((s, t) => workOn(s, m.id, t)); };
  const choose = (m: Memory) => { if (away) nav(`/memory/${m.id}?throw=1`); else if (open && open.id !== m.id) setWanted(m); else take(m); };
  const back = away ? { to: '/', label: T.nav.today } : { to: `/path/${MAIN_PATH}`, label: pathById(MAIN_PATH)!.title };
  if (fresh) return <Page title={M.newTitle} back={back} name="which-memory"><MemoryForm back={false} titleOnly plain onSave={(l) => { nav(`/path/${MAIN_PATH}`); update((s, t) => workOnNew(s, l.title ?? '', t)); }} /></Page>;
  if (wanted && open) return <Page title={M.which} back={back} name="which-memory"><Still other={open} onTake={() => (wanted === 'new' ? setFresh(true) : take(wanted))} /></Page>;
  return (
    <Page title={M.which} back={back} name="which-memory">
      {away ? null : <p className="-mt-3">{M.mild}</p>}
      <MemoryList today={today} onChoose={choose} onNew={away ? undefined : () => (open ? setWanted('new') : setFresh(true))} />
      {away ? <Link className="btn btn-text self-start" to="/entries">{T.entries.title}</Link> : null}
    </Page>
  );
}
