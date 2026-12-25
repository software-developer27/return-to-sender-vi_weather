// My entries: my old memories, then every finished exercise and every note, newest first, with a search. And one entry on its own page.
// Harsh words are covered. The search finds them, but does not show them.
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { T, fill } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { INSIDE } from '../content/measures';
import { addNote, changeEntry, deleteEntry } from '../data/actions';
import { appDay, dayHere, fmtClock, fmtLong, ms } from '../data/dates';
import type { Answer, Entry, Pair } from '../data/schema';
import { asText } from '../engine/exercise';
import { memoryById } from '../engine/memories';
import { useApp } from '../state/app';
import { AutoText } from '../ui/AutoText';
import { Covered } from '../ui/Covered';
import { useNow } from '../ui/hooks';
import { Btn, Page, Section, ratingLines } from '../ui/kit';
import { whereItStands } from '../ui/Memories';
import { ExerciseLink } from './ExercisePage';

const when = (e: Entry) => `${fmtLong(dayHere(e.at))}, ${fmtClock(new Date(ms(e.at)))}`;

/** The title of the memory an entry belongs to; also if it was thrown away. */
function useMemoryTitle(): (id: string | null) => string | null {
  const { store } = useApp();
  return (id) => (id ? memoryById(store, id)?.title ?? T.memories.thrown : null);
}

/** "found": a word I am looking for stands in a covered text. */
export function EntryRow({ entry, found }: { entry: Entry; found?: string }) {
  const title = useMemoryTitle()(entry.memory), first = entry.answers.find((a) => !a.covered && !a.tap && typeof a.value !== 'number') ?? entry.answers.find((a) => !a.covered && typeof a.value !== 'number');
  return (
    <li className="entry-row">
      <Link to={`/entry/${entry.id}`} data-testid="entry-row">
        <span className="toc-title two-lines">{entry.exerciseId ? entry.title : entry.note}</span>
        {title ? <span>{title}</span> : null}
        {first ? <span className="two-lines">{asText(first.value)}</span> : null}
        <span className="muted">{when(entry)}{entry.finished ? '' : `, ${T.entries.unfinished}`}</span>
      </Link>
      {found ? <div className="stack !gap-1"><span className="muted">{T.entries.inCovered}</span><Covered text={found} /></div> : null}
    </li>
  );
}

export function Entries() {
  const { store, update } = useApp(), now = useNow(), today = appDay(now), titleOf = useMemoryTitle();
  const [search, setSearch] = useState(''), [writing, setWriting] = useState(false), [text, setText] = useState('');
  const s = search.trim().toLowerCase(), has = (t: string) => t.toLowerCase().includes(s);
  const rows = [...store.entries].reverse().flatMap((entry) => {
    if (!s) return [{ entry, found: undefined }];
    const open = [entry.title, entry.note, titleOf(entry.memory) ?? '', ...entry.answers.filter((a) => !a.covered).map((a) => asText(a.value))].some(has);
    const covered = entry.answers.find((a) => a.covered && has(asText(a.value)));
    return open || covered ? [{ entry, found: open ? undefined : asText(covered!.value) }] : [];
  });
  const memories = [...store.memories].sort((a, b) => b.number - a.number).flatMap((m) => {
    if (!s) return [{ m, found: undefined }];
    const open = [m.title, m.place, m.who].some(has), covered = [m.said, m.worst].find(has);
    return open || covered ? [{ m, found: open ? undefined : covered }] : [];
  });
  return (
    <Page title={T.entries.title} name="entries">
      {store.entries.length + store.memories.length > 3 ? <input className="field" type="search" value={search} aria-label={T.entries.search} placeholder={T.entries.search} onChange={(e) => setSearch(e.target.value)} data-testid="search" /> : null}
      {s && !memories.length ? null : (
        <Section id="memories-h" title={T.entries.memories}>
          {memories.length ? (
            <ul data-testid="memories">{memories.map(({ m, found }) => (
              <li key={m.id} className="entry-row">
                <Link to={`/memory/${m.id}`} data-testid="memory-row"><span className="toc-title">{m.title}</span><span className="muted">{whereItStands(m, today)}</span></Link>
                {found ? <div className="stack !gap-1"><span className="muted">{T.entries.inCovered}</span><Covered text={found} /></div> : null}
              </li>
            ))}</ul>
          ) : <p className="muted">{T.memories.none}</p>}
        </Section>
      )}
      <Section id="all-h" title={T.entries.all}>
        {writing ? (
          <div className="panel-soft">
            <label htmlFor="new-note" className="font-semibold">{T.entries.noteLabel}</label>
            <AutoText id="new-note" most={6} autoFocus value={text} onChange={(e) => setText(e.target.value)} data-testid="new-note" />
            <div className="row">
              <Btn look="main" disabled={!text.trim()} onClick={() => { update((x, t) => addNote(x, T.entries.noteTitle, text, t)); setText(''); setWriting(false); }} id="note-save">{T.entries.saveNote}</Btn>
              <Btn look="text" onClick={() => setWriting(false)}>{T.entry.cancel}</Btn>
            </div>
          </div>
        ) : <Btn onClick={() => setWriting(true)} id="note-new">{T.entries.write}</Btn>}
        {rows.length ? <ul>{rows.map(({ entry, found }) => <EntryRow key={entry.id} entry={entry} found={found} />)}</ul> : <p className="muted" data-testid="entries-none">{store.entries.length ? T.entries.noMatch : T.entries.none}</p>}
      </Section>
    </Page>
  );
}

function AnswerPart({ a }: { a: Answer }) {
  return (
    <section className="stack !gap-1">
      {a.ask ? <h2 className="!text-base muted">{a.ask}</h2> : null}
      {a.covered ? <Covered text={asText(a.value)} />
        : typeof a.value === 'number' ? <p>{fill(T.rating.line, { measure: INSIDE.name, n: a.value })}</p>
        : Array.isArray(a.value) && typeof a.value[0] === 'object'
          ? <dl className="stack">{(a.value as Pair[]).map((p, i) => <div key={i}><dt className="font-semibold">{p.label}</dt><dd className="pre">{p.text}</dd></div>)}</dl>
          : Array.isArray(a.value) ? <ul className="list-disc pl-6">{(a.value as string[]).map((v, i) => <li key={i}>{v}</li>)}</ul>
          : <p className="pre">{String(a.value)}</p>}
    </section>
  );
}

export function EntryPage() {
  const { id = '' } = useParams(), { store, update } = useApp(), nav = useNavigate(), titleOf = useMemoryTitle();
  const [sure, setSure] = useState(false);
  const e = store.entries.find((x) => x.id === id), back = { to: '/entries', label: T.entry.back };
  if (!e) return <Page title={T.entries.title} back={back} name="entry"><p>{T.entry.gone}</p></Page>;
  const title = titleOf(e.memory), first = e.partOf ? store.entries.find((x) => x.id === e.partOf) : undefined;
  return (
    <Page title={e.title} back={back} name="entry">
      <div className="stack">
        <p className="muted">{when(e)}{e.finished ? '' : `, ${T.entries.unfinished}`}</p>
        {title ? <p>{T.entry.memory} {memoryById(store, e.memory) ? <Link className="link" to={`/memory/${e.memory}`}>{title}</Link> : title}</p> : null}
        {ratingLines(e).map((l) => <p key={l}>{l}</p>)}
      </div>
      {e.answers.map((a, i) => <AnswerPart key={`${a.step}-${i}`} a={a} />)}
      {first ? <Link className="btn btn-text self-start" to={`/entry/${first.id}`}>{T.entry.earlierPart}</Link> : null}
      <div className="stack">
        <label htmlFor="entry-note" className="font-semibold">{T.entry.note}</label>
        <AutoText id="entry-note" most={8} value={e.note} onChange={(x) => update((s, now) => changeEntry(s, e.id, { note: x.target.value }, now))} data-testid="entry-note" />
      </div>
      {e.exerciseId && exerciseById(e.exerciseId) ? <ExerciseLink id={e.exerciseId} words={T.entry.again} /> : null}
      {sure ? (
        <div className="panel-soft" role="alert">
          <p>{T.entry.deleteAsk}</p>
          <div className="row"><Btn look="main" onClick={() => { nav('/entries', { replace: true }); update((s) => deleteEntry(s, e.id)); }} id="entry-delete-yes">{T.entry.deleteYes}</Btn><Btn look="text" onClick={() => setSure(false)}>{T.entry.cancel}</Btn></div>
        </div>
      ) : <Btn look="text" onClick={() => setSure(true)} id="entry-delete">{T.entry.delete}</Btn>}
    </Page>
  );
}
