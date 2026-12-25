// Old memories on the screen: choosing one, writing the four lines, and showing them after a tap.
import { useId, useState } from 'react';
import { T, fill } from '../content/texts';
import type { Lines } from '../data/actions';
import { fmtDate, type LocalDate } from '../data/dates';
import type { Memory } from '../data/schema';
import { LONG_LINE, TITLE_LENGTH, groups, hasLines, stands, type Stands } from '../engine/memories';
import { useApp } from '../state/app';
import { AutoText } from './AutoText';
import { useWhenHidden } from './hooks';
import { Btn } from './kit';

const GROUP: Record<Stands, string> = { open: T.memories.groupOpen, waiting: T.memories.groupWaiting, aside: T.memories.groupAside, resting: T.memories.groupResting, told: T.memories.groupTold };

/** "It is resting until 8 January." */
export function whereItStands(m: Memory, today: LocalDate): string {
  switch (stands(m, today)) {
    case 'open': return T.memories.isOpen;
    case 'waiting': return hasLines(m) ? T.memories.isWaiting : T.memories.isTitle;
    case 'aside': return T.memories.isAside;
    case 'resting': return fill(T.memories.isResting, { date: fmtDate(m.restUntil!) });
    case 'told': return T.memories.isTold;
  }
}

/** All memories in their groups. Each one is a button with its title. */
export function MemoryList({ today, onChoose, onNew }: { today: LocalDate; onChoose: (m: Memory) => void; onNew?: () => void }) {
  const { store } = useApp(), list = groups(store, today);
  return (
    <>
      {list.length ? list.map((g) => (
        <section key={g.stands} className="stack" aria-labelledby={`g-${g.stands}`}>
          <h2 id={`g-${g.stands}`} className="!text-base">{GROUP[g.stands]}</h2>
          {g.list.map((m) => (
            <button key={m.id} type="button" className="choice" onClick={() => onChoose(m)} data-testid="memory">
              {m.title}{g.stands === 'resting' ? <span className="muted block">{fill(T.memories.isResting, { date: fmtDate(m.restUntil!) })}</span> : null}
            </button>
          ))}
        </section>
      )) : <p className="muted">{T.memories.none}</p>}
      {onNew ? <Btn onClick={onNew} id="memory-new">{T.memories.newOne}</Btn> : null}
    </>
  );
}

function Field({ label, hint, value, set, id, most }: { label: string; hint?: string; value: string; set: (v: string) => void; id: string; most?: number }) {
  const key = useId();
  return (
    <div className="stack !gap-1.5">
      <label htmlFor={key} className="font-semibold">{label}</label>
      {hint ? <p id={`${key}-h`} className="muted">{hint}</p> : null}
      <AutoText id={key} value={value} maxLength={most} most={6} aria-describedby={hint ? `${key}-h` : undefined} onChange={(e) => set(e.target.value)} onEnter={() => undefined} data-testid={id} />
      {value.length > LONG_LINE ? <p className="muted" role="status" data-testid="long">{T.memories.long}</p> : null}
    </div>
  );
}

/** A new memory: a title and four short lines, written once. "titleOnly": the title is enough here. */
export function MemoryForm({ memory, back, titleOnly, plain, onSave }: { memory?: Memory; back: boolean; titleOnly?: boolean; /** the page has this heading already */ plain?: boolean; onSave: (lines: Partial<Lines>, titleOnly: boolean) => void }) {
  const [v, setV] = useState<Lines>({ title: memory?.title ?? '', place: memory?.place ?? '', who: memory?.who ?? '', said: memory?.said ?? '', worst: memory?.worst ?? '' });
  const put = (k: keyof Lines) => (x: string) => setV((y) => ({ ...y, [k]: x }));
  const M = T.memories;
  return (
    <>
      <div className="stack">
        {plain ? null : <h2 className="ask">{memory ? memory.title : M.newTitle}</h2>}
        {titleOnly ? null : <p>{back ? M.fewBack : M.few}</p>}
      </div>
      {memory ? null : <Field label={M.title} hint={M.titleHint} value={v.title} set={put('title')} id="m-title" most={TITLE_LENGTH} />}
      {titleOnly ? <Btn look="main" onClick={() => onSave({ title: v.title }, true)} disabled={!v.title.trim()} id="m-save-title">{M.saveTitle}</Btn> : (
        <>
          <Field label={M.place} value={v.place} set={put('place')} id="m-place" />
          <Field label={M.who} hint={M.whoHint} value={v.who} set={put('who')} id="m-who" />
          <Field label={M.said} hint={M.saidHint} value={v.said} set={put('said')} id="m-said" />
          <Field label={M.worst} value={v.worst} set={put('worst')} id="m-worst" />
          <div className="stack">
            <Btn look="main" onClick={() => onSave(v, false)} disabled={!Object.values(v).some((x) => x.trim())} id="m-save">{M.save}</Btn>
            <Btn onClick={() => onSave({ title: v.title }, true)} disabled={!memory && !v.title.trim()} id="m-only-title">{M.onlyTitle}</Btn>
          </div>
        </>
      )}
    </>
  );
}

/** The four lines behind one tap. They are covered again when I leave the page or switch to another app. */
export function FourLines({ memory }: { memory: Memory }) {
  const [shown, setShown] = useState(false);
  useWhenHidden(() => setShown(false));
  if (!hasLines(memory)) return null;
  const lines: [string, string][] = [[T.memories.place, memory.place], [T.memories.who, memory.who], [T.memories.said, memory.said], [T.memories.worst, memory.worst]];
  return (
    <div className="stack !gap-1">
      <button type="button" className="btn btn-text self-start" aria-expanded={shown} onClick={() => setShown(!shown)} data-testid="show-four">{shown ? T.steps.cover : T.memories.show}</button>
      {shown ? <dl className="four" data-testid="four-lines">{lines.filter(([, x]) => x.trim()).map(([k, x]) => <div key={k}><dt className="muted">{k}</dt><dd className="pre">{x}</dd></div>)}</dl> : null}
    </div>
  );
}
