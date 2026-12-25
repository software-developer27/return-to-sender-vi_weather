// Before the first step: which memory, and what the app has to say first ("Perhaps not today"). There is always a way past.
import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAIN_PATH, LOOSE_PATH } from '../content/paths';
import { T, fill } from '../content/texts';
import { askNumberAgain, changeRemarks, chooseMemory, dropOpen, letRest, passGate, saveLines, setAbout, skipPart, sortFirst } from '../data/actions';
import { addDays, appDay, fmtDate, type LocalDate } from '../data/dates';
import type { Store } from '../data/schema';
import type { Ctx } from '../engine/exercise';
import { REST_DAYS, groups, memoryById } from '../engine/memories';
import type { Gate, Reason } from '../engine/start';
import { useApp } from '../state/app';
import { Btn, dayWords } from './kit';
import { MemoryForm, MemoryList } from './Memories';
import { Quiet } from './Offers';

/** "This memory is resting until 8 January, because you felt worse on the day after." */
export function reasonWords(reason: Reason, day: LocalDate | null, today: LocalDate): string {
  const N = T.notToday, date = day ? fmtDate(day) : '', when = day ? dayWords(day, today) : '';
  switch (reason) {
    case 'restingWorse': return fill(N.restingWorse, { date });
    case 'resting': return fill(N.resting, { date });
    case 'secondDeep': return N.secondDeep;
    case 'secondMemory': return N.secondMemory;
    case 'soonMemory': return fill(N.soonMemory, { day: when });
    case 'soonEyes': return fill(N.soonEyes, { day: when });
    case 'soonWeeks': return fill(N.soonWeeks, { day: when });
    case 'late': return N.late;
  }
}
/** "third", "sixth", "ninth", "12th" */
export const ordinal = (n: number): string => T.memories.ordinals[n / 3 - 1] ?? fill(T.memories.ordinal, { n });

function Say({ title, text, children, id }: { title?: string; text: string; children: ReactNode; id: string }) {
  return (
    <div className="flex flex-col gap-5" data-testid={`gate-${id}`}>
      <div className="stack">{title ? <h2 className="ask">{title}</h2> : null}<p className={title ? 'read' : 'ask'}>{text}</p></div>
      <div className="stack">{children}</div>
    </div>
  );
}

export function StartGate({ gate, c }: { gate: Gate; c: Ctx }) {
  const { update } = useApp(), nav = useNavigate();
  const [quiet, setQuiet] = useState<string | null>(null);
  const today = appDay(c.now), m = memoryById(c.store, c.open.memory), M = T.memories, N = T.notToday, P = T.path;
  const past = () => update((s, now) => passGate(s, gate.kind, now)), drop = () => { update(dropOpen); };
  const leave = (f: (s: Store, now: Date) => Store, to: string) => () => { nav(to, { replace: true }); update(f); };

  if (quiet !== null) return <div className="flex flex-col gap-5" data-testid="quiet">{quiet ? <p className="read">{quiet}</p> : <h2 className="ask">{N.quietNow}</h2>}<Quiet onPick={drop} /></div>;
  const takeQuiet = <Btn look="main" onClick={() => setQuiet('')} id="take-quiet">{N.quiet}</Btn>;

  switch (gate.kind) {
    case 'good day': return <Say id="good-day" text={N.goodDay}><Btn onClick={past} id="good-day-yes">{N.yes}</Btn><Btn onClick={() => setQuiet('')} id="good-day-no">{N.no}</Btn></Say>;
    case 'above four': return gate.onPath
      ? <Say id="above-four" text={P.aboveFour}><Btn look="main" onClick={leave(skipPart, `/path/${c.open.path}`)} id="skip-part">{fill(P.goOnPart, { part: 3 })}</Btn><Btn onClick={() => update(askNumberAgain)} id="change-number">{N.changeNumber}</Btn></Say>
      : <Say id="above-four" title={N.title} text={N.aboveFour}>{takeQuiet}<Btn onClick={() => update(askNumberAgain)} id="change-number">{N.changeNumber}</Btn></Say>;
    case 'about': return <Say id="about" text={M.about}><Btn onClick={() => update((s, now) => setAbout(s, 'memory', now))} id="about-memory">{M.aboutOld}</Btn><Btn onClick={() => update((s, now) => setAbout(s, 'new', now))} id="about-new">{M.aboutNew}</Btn></Say>;
    case 'which': {
      const choose = (id: string) => update((s, now) => chooseMemory(s, id, now)), again = c.ex.id === 'weeks-later'; // this one needs a memory that is here already
      return (
        <div className="flex flex-col gap-6" data-testid="gate-which">
          <div className="stack"><h2 className="ask">{c.open.path === LOOSE_PATH ? M.whichBack : M.which}</h2>{c.open.path === MAIN_PATH ? <p>{M.mild}</p> : null}</div>
          <MemoryList today={today} onChoose={(x) => choose(x.id)} onNew={again ? undefined : () => choose('new')} />
          {again && !groups(c.store, today).length ? <Btn onClick={leave(dropOpen, '/exercises')} id="which-other">{T.next.other}</Btn> : null}
        </div>
      );
    }
    case 'not today': return <Say id="not-today" title={N.title} text={reasonWords(gate.reason, gate.day, today)}>{takeQuiet}<Btn onClick={past} id="start-anyway">{N.anyway}</Btn></Say>;
    case 'third day': {
      const rest = () => { if (!m) return; setQuiet(fill(M.isResting, { date: fmtDate(addDays(today, REST_DAYS)) })); update((s, now) => letRest(s, m.id, now)); };
      return <Say id="third-day" text={fill(M.thirdDay, { third: ordinal(gate.nth) })}><Btn look="main" onClick={rest} id="let-rest">{M.rest}</Btn><Btn onClick={past} id="go-on-with">{M.goOnWith}</Btn></Say>;
    }
    case 'lines': return <MemoryForm memory={m} back={c.open.path === LOOSE_PATH} titleOnly={gate.titleOnly} onSave={(lines, titleOnly) => update((s, now) => saveLines(s, lines, titleOnly, now))} />;
    case 'saved': return <Say id="saved" text={M.saved}><Btn look="main" onClick={past} id="saved-go">{M.goOn}</Btn></Say>;
    case 'sorted': return (
      <Say id="sorted" text={fill(M.sorted, { day: dayWords(gate.day, today) })}>
        <Btn look="main" onClick={leave(dropOpen, `/memory/${c.open.memory}`)} id="read-found">{M.readFound}</Btn><Btn onClick={past} id="sort-again">{M.sortAgain}</Btn>
      </Say>
    );
    case 'not sorted': case 'own part first': return (
      <Say id="not-sorted" text={gate.kind === 'not sorted' ? M.notSorted : M.ownPartFirst}>
        <Btn look="main" onClick={() => update(sortFirst)} id="sort-first">{M.sortFirst}</Btn><Btn onClick={past} id="without">{M.without}</Btn>
      </Say>
    );
    case 'remarks': return <Say id="remarks" text={T.practise.begin}><Btn look="main" onClick={past} id="remarks-start">{T.practise.start}</Btn><Btn onClick={() => update(changeRemarks)} id="remarks-change">{T.practise.change}</Btn></Say>;
  }
}
