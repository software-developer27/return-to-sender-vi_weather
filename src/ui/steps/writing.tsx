// Steps in which you read, write or choose: read, write, list, answers, choose, pick, rate, cards, again, plan, outside, stamp.
import { useId, useRef, useState, type ReactNode } from 'react';
import { T, fill } from '../../content/texts';
import type { Ask, Step, StepKind } from '../../content/types';
import type { Pair, Value } from '../../data/schema';
import { changeCalm, removeCalm } from '../../data/actions';
import { answersFor, asText, askFor, askOf, calmAnswers, filledIn, find, hintOf, isNothing, ownOptions, type Ctx } from '../../engine/exercise';
import { memoryById } from '../../engine/memories';
import { useApp } from '../../state/app';
import { AutoText } from '../AutoText';
import { Covered } from '../Covered';
import { useWhenHidden } from '../hooks';
import { Icon } from '../icons';
import { Scale, arrowKeys } from '../kit';
import { Drawer, StampedEnvelope } from '../pictures';

type Of<K extends StepKind> = Extract<Step, { do: K }>;
export interface StepProps<K extends StepKind> {
  step: Of<K>;
  c: Ctx;
  value: Value | undefined;
  set: (v: Value) => void;
  /** on to the next screen */
  next: () => void;
  /** stop here, and come back later */
  later: () => void;
}

const asString = (v: Value | undefined) => (typeof v === 'string' ? v : '');
const asLines = (v: Value | undefined): string[] => (Array.isArray(v) && v.every((x) => typeof x === 'string') ? (v as string[]) : []);
const asPairs = (v: Value | undefined): Pair[] => (Array.isArray(v) && v.every((x) => typeof x === 'object') ? (v as Pair[]) : []);

/** Earlier answers above a question. Harsh words from an earlier exercise are covered. */
export function ShownAnswers({ step, c }: { step: Step; c: Ctx }) {
  const list = (step.shows ?? []).flatMap((x, key) => { const found = x.from.map((f) => find(f, c)).find((f) => f !== null); return found ? [{ x, found, key }] : []; });
  if (!list.length) return null;
  return (
    <div className="stack" data-testid="shown">
      {list.map(({ x, found, key }) => {
        const label = x.label ?? (found.here ? null : T.steps.earlier), text = asText(found.value);
        const covered = found.covered && (x.tap ? !c.open.passed.includes('shown') : !found.here);
        if (x.inline) return <p key={key}>{label} <strong>{text}</strong></p>;
        return (
          <div key={key} className="stack !gap-1">
            {label ? <p className="muted">{label}</p> : null}
            {covered ? <Covered text={text} /> : <p className={x.large ? 'aloud pre' : 'quote'}>{text}</p>}
          </div>
        );
      })}
    </div>
  );
}

/** Everything around the field: small words above, earlier answers, the question, a hint, and small words below. */
function Around({ step, c, id, as = 'p', children }: { step: Step; c: Ctx; id: string; as?: 'p' | 'label'; children: ReactNode }) {
  const ask = askOf(step, c), hint = hintOf(step, c);
  return (
    <>
      {step.above && step.do !== 'read' ? <p className={step.above.length < 20 ? 'above' : ''}>{step.above}</p> : null}
      <ShownAnswers step={step} c={c} />
      <div className="stack">
        {as === 'label' ? <label htmlFor={id} className="ask">{ask}</label> : <p id={id} className="ask">{ask}</p>}
        {hint ? <p id={`${id}-hint`} className="muted">{hint}</p> : null}
      </div>
      {children}
      {step.below ? <p className="muted">{step.below}</p> : null}
    </>
  );
}

export function ReadStep({ step, c }: StepProps<'read'>) {
  const text = askOf(step, c);
  return (
    <>
      {step.picture ? <Drawer /> : null}
      {step.above ? <p>{step.above}</p> : null}
      <ShownAnswers step={step} c={c} />
      <p className={step.shows || text.length > 110 ? 'read' : 'ask'} data-testid="read">{text}</p>
      {step.below ? <p className={step.shows ? 'muted' : ''}>{step.below}</p> : null}
    </>
  );
}

const MOST_ROWS = { line: 3, lines: 6, large: 16 };
export function WriteStep({ step, c, value, set, next }: StepProps<'write'>) {
  const id = useId();
  const filled = value === undefined ? filledIn(step, c) : null, begins = step.begins ? `${step.begins} ` : '';
  const [shown, setShown] = useState(false);
  useWhenHidden(() => setShown(false));
  const nothing = isNothing(value), before = useRef('');
  const text = nothing ? '' : value !== undefined ? asString(value) : filled?.text ?? begins;
  const tapNothing = () => { if (nothing) { set(before.current); return; } before.current = text === begins ? '' : text; set(T.steps.nothing); };
  // The words that already stand in the field: the cursor goes behind them.
  const toEnd = (el: HTMLTextAreaElement) => { if (begins && el.value === begins) el.setSelectionRange(begins.length, begins.length); };
  return (
    <Around step={step} c={c} id={id} as={filled?.covered && !shown ? 'p' : 'label'}>
      {filled?.covered && !shown ? (
        <div className="covered" data-testid="covered-field"><p className="covered-word">{T.steps.covered}</p>
          <button type="button" className="btn btn-text" onClick={() => setShown(true)} aria-describedby={id}>{T.steps.show}</button></div>
      ) : (
        <div className="stack">
          <AutoText id={id} most={MOST_ROWS[step.size]} className={step.size} value={text} aria-describedby={hintOf(step, c) ? `${id}-hint` : undefined}
            onChange={(e) => set(e.target.value)} onFocus={(e) => toEnd(e.target)} onEnter={step.size === 'line' ? next : undefined} data-testid="write" />
          {step.nothing ? <button type="button" className="chip self-start" aria-pressed={nothing} onClick={tapNothing} data-testid="nothing">{T.steps.nothing}</button> : null}
          {step.open ? <p className="muted">{T.steps.open}</p> : null}
        </div>
      )}
    </Around>
  );
}

/** A few short fields under each other. "Enter" goes to the next one. */
function Lines({ lines, most, shown, set, labelledBy, next }: { lines: string[]; most: number; shown: number; set: (v: string[]) => void; labelledBy: string; next?: () => void }) {
  const box = useRef<HTMLOListElement>(null), n = Math.min(most, Math.max(shown, lines.length));
  const put = (i: number, text: string) => { const all = Array.from({ length: Math.max(n, i + 1) }, (_, k) => lines[k] ?? ''); all[i] = text; set(all); };
  const enter = (i: number) => { const f = box.current?.querySelectorAll('textarea')[i + 1]; if (f) f.focus(); else next?.(); };
  return (
    <>
      <ol ref={box} className="stack" aria-labelledby={labelledBy}>
        {Array.from({ length: n }, (_, i) => (
          <li key={i}><AutoText value={lines[i] ?? ''} aria-label={fill(T.steps.lineNumber, { n: i + 1 })} onChange={(e) => put(i, e.target.value)} onEnter={() => enter(i)} data-testid={`line-${i}`} /></li>
        ))}
      </ol>
      {n < most ? <button type="button" className="btn btn-text self-start" onClick={() => put(n, '')} data-testid="add-line"><Icon name="plus" size={20} />{T.steps.addLine}</button> : null}
    </>
  );
}

export function ListStep({ step, c, value, set, next }: StepProps<'list'>) {
  const id = useId(), [shown, setShown] = useState(false);
  useWhenHidden(() => setShown(false));
  const kept = step.box === 'jobs' ? c.store.jobs?.list : step.box === 'remarks' ? c.store.remarks?.list.map((r) => r.text) : undefined;
  const lines = value === undefined ? kept ?? [] : asLines(value);
  const covered = step.covered && value === undefined && lines.length > 0 && !shown;
  return (
    <Around step={step} c={c} id={id}>
      {covered ? (
        <div className="covered"><p className="covered-word">{T.steps.covered}</p><button type="button" className="btn btn-text" onClick={() => setShown(true)} data-testid="show-lines">{T.steps.show}</button></div>
      ) : <Lines lines={lines} most={step.most} shown={Math.min(3, step.most)} set={set} labelledBy={id} next={next} />}
    </Around>
  );
}

/** One calm answer for each remark, and below them all calm answers I have collected. */
export function AnswersStep({ step, c, value, set }: StepProps<'answers'>) {
  const id = useId(), { update } = useApp(), remarks = c.store.remarks?.list ?? [];
  const given = value === undefined ? answersFor(c.store) : asLines(value);
  const put = (i: number, text: string) => set(remarks.map((_, k) => (k === i ? text : given[k] ?? '')));
  return (
    <Around step={step} c={c} id={id}>
      <ol className="flex flex-col gap-5">
        {remarks.map((r, i) => (
          <li key={i} className="stack !gap-1.5">
            <label htmlFor={`${id}-${i}`}><span className="muted">{fill(T.steps.remark, { n: i + 1 })}</span><span className="quote block">{r.text}</span></label>
            <AutoText id={`${id}-${i}`} value={given[i] ?? ''} onChange={(e) => put(i, e.target.value)} data-testid={`answer-${i}`} />
          </li>
        ))}
      </ol>
      {c.store.calm.length ? (
        <section className="stack" aria-labelledby={`${id}-mine`}>
          <h2 id={`${id}-mine`}>{T.steps.myAnswers}</h2>
          {c.store.calm.map((x, i) => (
            <div key={x.id} className="help-row">
              <AutoText value={x.text} aria-label={fill(T.steps.lineNumber, { n: i + 1 })} onChange={(e) => update((s) => changeCalm(s, x.id, e.target.value))} />
              <button type="button" className="btn btn-text" aria-label={`${T.steps.remove}: ${x.text}`} onClick={() => update((s) => removeCalm(s, x.id))}>{T.steps.remove}</button>
            </div>
          ))}
        </section>
      ) : null}
    </Around>
  );
}

export function ChooseStep({ step, c, value, set, next }: StepProps<'choose'>) {
  const id = useId(), { update } = useApp(), [thrown, setThrown] = useState(false);
  const own = ownOptions(step, c), options = [...own.map((label) => ({ label })), ...step.options] as Of<'choose'>['options'];
  const chosen = options.find((o) => o.label === value);
  const throwAway = (other: string) => { update((s) => (s.open ? { ...s, open: { ...s.open, answers: { ...s.open.answers, [other]: '' } } } : s)); setThrown(true); };
  return (
    <Around step={step} c={c} id={id}>
      <div className="stack" role="radiogroup" aria-labelledby={id} onKeyDown={arrowKeys}>
        {options.map((o, i) => (
          <button key={o.label} type="button" role="radio" aria-checked={chosen === o} tabIndex={chosen === o || (!chosen && i === 0) ? 0 : -1} className="choice" onClick={() => { set(o.label); setThrown(false); }} data-testid={`option-${i}`}>{o.label}</button>
        ))}
      </div>
      <div role="status">
        {chosen?.reply ? (
          <div className="panel-soft" data-testid="reply">
            <p>{thrown ? T.steps.thrownAway : chosen.reply}</p>
            {chosen.throws && !thrown && asText(c.open.answers[chosen.throws] ?? '').trim() ? (
              <div className="row"><button type="button" className="btn btn-line" onClick={() => throwAway(chosen.throws!)} data-testid="joke-throw">{T.steps.throwAway}</button>
                <button type="button" className="btn btn-line" onClick={next} data-testid="joke-keep">{T.steps.keepIt}</button></div>
            ) : null}
          </div>
        ) : null}
      </div>
    </Around>
  );
}

export function PickStep({ step, c, value, set }: StepProps<'pick'>) {
  const id = useId(), chosen = asLines(value);
  const toggle = (o: string) => set(chosen.includes(o) ? chosen.filter((v) => v !== o) : [...chosen, o].slice(-(step.most ?? step.options.length)));
  const long = step.options.some((o) => o.length > 34);
  return (
    <Around step={step} c={c} id={id}>
      <div className={long ? 'stack' : 'row'} role="group" aria-labelledby={id}>
        {step.options.map((o, i) => <button key={o} type="button" className={long ? 'choice' : 'chip'} aria-pressed={chosen.includes(o)} onClick={() => toggle(o)} data-testid={`pick-${i}`}>{o}</button>)}
      </div>
    </Around>
  );
}

export function RateStep({ step, c, value, set }: StepProps<'rate'>) {
  return (
    <>
      <ShownAnswers step={step} c={c} />
      <Scale id={step.id} ask={askOf(step, c)} low={step.low} high={step.high} value={typeof value === 'number' ? value : undefined} onPick={(n) => { if (n !== null) set(n); }} canSkip={false} big />
      <div role="status">{step.reply && typeof value === 'number' && value > 0 ? <p className="panel-soft" data-testid="reply">{step.reply}</p> : null}</div>
    </>
  );
}

/** My sentences as cards, one after the other in large letters. */
export function Cards({ list }: { list: string[] }) {
  const [at, setAt] = useState(0), i = Math.min(at, list.length - 1);
  return (
    <div className="stack">
      {list.length > 1 ? <p className="muted">{fill(T.steps.cardsCount, { n: i + 1, all: list.length })}</p> : null}
      <p className="card-big" aria-live="polite" data-testid="card">{list[i]}</p>
      {list.length > 1 ? <button type="button" className="btn btn-line" onClick={() => setAt((i + 1) % list.length)} data-testid="card-next">{T.steps.cardsNext}</button> : null}
    </div>
  );
}
export function CardsStep({ step, c, value, set, next }: StepProps<'cards'>) {
  const id = useId();
  return (
    <Around step={step} c={c} id={id}>
      {step.write ? <Lines lines={asLines(value)} most={5} shown={3} set={set} labelledBy={id} next={next} /> : <Cards list={c.store.sentences?.list ?? []} />}
    </Around>
  );
}

/** The first version and the new one. On the phone one below the other, on a wide screen side by side. */
export function AgainStep({ step, c, value, set, next }: StepProps<'again'>) {
  const id = useId(), earlier = find(`${c.ex.id}/${step.of}`, c), m = memoryById(c.store, c.open.memory);
  const first = earlier ? asText(earlier.value) : m ? [m.place, m.who, m.said, m.worst].filter((x) => x.trim()).join('\n') : '';
  const now = asString(c.open.answers[step.of]).trim();
  return (
    <>
      <div className="side-by-side" data-testid="side-by-side">
        {first ? <div className="stack !gap-1"><p className="muted">{T.steps.earlier}</p><Covered text={first} /></div> : null}
        <div className="stack !gap-1"><p className="muted">{T.steps.today}</p>{now ? <p className="quote">{now}</p> : <p>{T.steps.againEmpty}</p>}</div>
      </div>
      <label htmlFor={id} className="ask">{askOf(step, c)}</label>
      <AutoText id={id} value={asString(value)} onChange={(e) => set(e.target.value)} onEnter={next} data-testid="write" />
    </>
  );
}

/** Keeps the order of the fields, whichever is filled in first. */
function putPair(labels: string[], pairs: Pair[], label: string, text: string): Pair[] {
  const now = new Map(pairs.map((p) => [p.label, p.text]));
  now.set(label, text);
  return labels.filter((l) => now.has(l)).map((l) => ({ label: l, text: now.get(l)! }));
}
const example = (x: Ask | undefined, round: number) => (x ? askFor(x, round) : undefined);

export function PlanStep({ step, c, value, set }: StepProps<'plan'>) {
  const id = useId(), pairs = asPairs(value), labels = step.fields.map((f) => f.label), mine = calmAnswers(c.store).slice(0, 4);
  return (
    <>
      <ShownAnswers step={step} c={c} />
      {step.fields.map((f, i) => {
        const text = pairs.find((p) => p.label === f.label)?.text ?? '', put = (v: string) => set(putPair(labels, pairs, f.label, v));
        return (
          <div key={f.id} className="stack !gap-1.5">
            <label htmlFor={`${id}-${i}`} className="font-semibold">{f.label}</label>
            <div className="begins">
              {f.begins ? <span id={`${id}-${i}-b`}>{f.begins}</span> : null}
              <AutoText id={`${id}-${i}`} value={text} placeholder={example(f.example, c.open.round)} aria-describedby={f.begins ? `${id}-${i}-b` : undefined} onChange={(e) => put(e.target.value)} data-testid={`plan-${f.id}`} />
            </div>
            {f.answers && mine.length ? (
              <div className="row">{mine.map((a) => { const words = fill(f.answers === 'say' ? T.steps.fillSay : T.steps.fillPlain, { answer: a }); return <button key={a} type="button" className="chip" onClick={() => put(words)} data-testid="fill">{words}</button>; })}</div>
            ) : null}
          </div>
        );
      })}
    </>
  );
}

export function OutsideStep({ step, set, next, later }: StepProps<'outside'>) {
  return (
    <>
      <p className="ask">{step.ask}</p>
      <div className="stack">
        <button type="button" className="btn btn-main" onClick={() => { set(T.steps.outsideAnswer); next(); }} data-testid="outside-did">{T.steps.outsideDid}</button>
        <button type="button" className="btn btn-line" onClick={step.later ? next : later} data-testid="outside-later">{T.steps.outsideLater}</button>
      </div>
    </>
  );
}

/** Their part and the made-up part go back into the envelope. After the tap it has a stamp. */
export function StampStep({ step, c, value, set }: StepProps<'stamp'>) {
  const id = useId(), stamp = step.options.find((o) => o === value);
  const lines = ['theirs', 'made-up'].flatMap((x) => { const f = find(x, c); return f ? [asText(f.value)] : []; });
  return (
    <>
      <p id={id} className="ask">{step.ask}</p>
      <StampedEnvelope stamp={stamp}>{lines.map((l, i) => <p key={i}>{l}</p>)}</StampedEnvelope>
      <div className="row" role="radiogroup" aria-labelledby={id} onKeyDown={arrowKeys}>
        {step.options.map((o, i) => (
          <button key={o} type="button" role="radio" aria-checked={o === stamp} tabIndex={o === stamp || (!stamp && i === 0) ? 0 : -1} className="chip" onClick={() => set(o)} data-testid={`stamp-${i}`}>{o}</button>
        ))}
      </div>
      <div role="status">{stamp ? <p data-testid="reply">{step.reply}</p> : null}</div>
    </>
  );
}
