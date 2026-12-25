// My changes: first the signs in real life, because they count more than any number. Then the three experiments, then what each exercise did for you.
// No titles of memories here.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { exerciseById } from '../content/exercises';
import { T, count, fill } from '../content/texts';
import { ENOUGH_TIMES, MAIN, MEASURES } from '../content/measures';
import { LOOK_BACK_READ } from '../content/reading';
import { SIGNS, SMALL_SIGNS } from '../content/signs';
import type { Sign } from '../content/types';
import { addLookBack, decide, newId, setSigns, takeOut } from '../data/actions';
import { fmtDate } from '../data/dates';
import { askAbout, beforeAfter, effects, noticedOn, nothingFitted, oneDecimal, openedLessOften, type BeforeAfter, type Effect } from '../data/stats';
import { EXPERIMENTS, howItWent, timesThatCount, toDecide } from '../engine/experiments';
import { useApp } from '../state/app';
import { AutoText } from '../ui/AutoText';
import { Btn, Choice, Page, Section } from '../ui/kit';
import { Icon } from '../ui/icons';
import { ReadLinks } from '../ui/ReadLinks';

function SignList({ signs }: { signs: { id: string; text: string }[] }) {
  const { store } = useApp();
  return (
    <ul>{signs.map((x) => {
      const days = noticedOn(store, x.id);
      return (
        <li key={x.id} className="sign" data-testid="sign">
          <span className={days.length ? 'font-semibold' : ''}>{x.text}</span>
          {days.length ? <span className="sign-steps">{days.slice(-12).map((_, i) => <span key={i} className="sign-dot" aria-hidden="true" />)}<span className="muted pl-1">{count(T.changes.noticed, days.length, { date: fmtDate(days[days.length - 1]) })}</span></span> : null}
        </li>
      );
    })}</ul>
  );
}

function Signs() {
  const { store } = useApp();
  return (
    <Section id="signs-h" title={T.changes.signsHeading}>
      <p>{T.changes.signsText}</p>
      <SignList signs={store.signs ?? SIGNS} />
      <h3>{T.lookBack.small}</h3>
      <SignList signs={SMALL_SIGNS} />
      {store.lookBacks.length === 0 ? <p className="muted">{T.changes.signsNone}</p> : null}
      <div className="row">
        <Link className="btn btn-main" to="/look-back" data-testid="look-back">{T.changes.signsGo}</Link>
        <Link className="btn btn-text" to="/signs" data-testid="signs-edit">{T.changes.signsEdit}</Link>
      </div>
    </Section>
  );
}

// ---- the three experiments

/** After three times: how it went, and "Keep it or take it out?" */
export function Decide({ id }: { id: string }) {
  const { store, update } = useApp(), ex = exerciseById(id), E = T.experiments;
  if (!ex) return null;
  const { lines, speaksFor } = howItWent(store, ex), say = (keep: boolean) => update((s, now) => decide(s, id, keep, now));
  return (
    <section className="panel-soft" aria-labelledby={`decide-${id}`} data-testid={`decide-${id}`}>
      <h2 id={`decide-${id}`}>{E.ask}</h2>
      <p className="font-semibold">{ex.title}</p>
      <p>{lines[0]} {lines[1]}</p>
      <div className="row">
        <Btn look={speaksFor === 'keep' ? 'main' : 'line'} onClick={() => say(true)} id="decide-keep">{E.keep}</Btn>
        <Btn look={speaksFor === 'out' ? 'main' : 'line'} onClick={() => say(false)} id="decide-out">{E.takeOut}</Btn>
      </div>
    </section>
  );
}

function Experiments() {
  const { store, update } = useApp(), E = T.experiments;
  return (
    <Section id="exp-h" title={E.heading}>
      <p>{E.text}</p>
      <ul>{EXPERIMENTS.map((ex) => {
        const n = timesThatCount(store, ex).length, out = store.off[ex.id]?.off;
        return (
          <li key={ex.id} className="sign" data-testid={`experiment-${ex.id}`}>
            <span className="split"><span className="font-semibold">{ex.title}</span><span className="muted">{n < 3 ? E.tried[n] : count(T.changes.doneTimes, n)}</span></span>
            {toDecide(store, ex.id) ? <Decide id={ex.id} /> : null}
            {out ? <><p>{E.out}</p><Btn look="text" onClick={() => update((s, now) => takeOut(s, ex.id, false, now))} id={`back-${ex.id}`}>{T.exercises.bringBack}</Btn></> : null}
          </li>
        );
      })}</ul>
    </Section>
  );
}

// ---- before and after

/** The real width of a chart, so that its words stay the same size on a phone and on a computer. */
function useWidth(): [RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null), [width, setWidth] = useState(340);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new ResizeObserver(() => setWidth(Math.max(240, Math.round(el.clientWidth))));
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, width];
}

/** "Afterwards: better 4 times, worse once." Nothing if there are no numbers yet. */
function effectLine(x: Effect | undefined): string {
  if (!x) return '';
  const words = { better: T.changes.better, same: T.changes.same, worse: T.changes.worse, tooMuch: T.changes.tooMuch };
  const list = (['better', 'same', 'worse', 'tooMuch'] as const).filter((k) => x[k] > 0).map((k) => count(words[k], x[k]));
  return list.length ? fill(T.changes.effect, { list: list.join(', ') }) : '';
}

function Pair({ r, W, effect, ask }: { r: BeforeAfter; W: number; effect?: Effect; ask: boolean }) {
  const { store, update } = useApp(), out = store.off[r.exerciseId]?.off, line = effectLine(effect), C = T.changes;
  const take = (x: boolean) => update((s, now) => takeOut(s, r.exerciseId, x, now)), y = 14, x = (n: number) => 12 + (n / 10) * (W - 24);
  return (
    <li className="sign" data-testid={`pair-${r.exerciseId}`}>
      <span className="split"><span className="font-semibold">{r.title}</span>{r.times ? <span className="muted">{count(C.doneTimes, r.times)}</span> : null}</span>
      {r.pairs >= ENOUGH_TIMES ? (
        <>
          <svg className="chart w-full h-auto" viewBox={`0 0 ${W} 28`} aria-hidden="true">
            <line className="axis" x1={x(0)} x2={x(10)} y1={y} y2={y} />
            <line className="bridge" x1={x(r.before)} x2={x(r.after)} y1={y} y2={y} />
            <circle className="dot-open" cx={x(r.before)} cy={y} r={8} /><circle className="dot" cx={x(r.after)} cy={y} r={9} />
          </svg>
          <span className="muted">{fill(C.helpsAverage, { before: oneDecimal(r.before), after: oneDecimal(r.after), n: r.pairs })}{r.later !== null ? ` ${fill(C.helpsLater, { n: oneDecimal(r.later) })}` : ''}</span>
        </>
      ) : null}
      {line ? <span className="muted" data-testid={`effect-${r.exerciseId}`}>{line}</span> : null}
      {out ? <span>{T.exercise.isOut} <button type="button" className="link min-h-[44px]" onClick={() => take(false)}>{T.exercises.bringBack}</button></span>
        : ask ? (
          <div className="panel-soft !py-3" data-testid={`ask-${r.exerciseId}`}>
            <p>{exerciseById(r.exerciseId)?.deep ? C.askDeep : C.ask}</p>
            <div className="row"><Btn onClick={() => take(false)} id={`keep-${r.exerciseId}`}>{C.keepIt}</Btn><Btn onClick={() => take(true)} id={`stop-${r.exerciseId}`}>{C.takeOut}</Btn></div>
          </div>
        ) : null}
    </li>
  );
}

function Helps() {
  const { store } = useApp(), [id, setId] = useState(MAIN.id), [box, W] = useWidth(), C = T.changes;
  const inside = MEASURES.filter((m) => m.id === MAIN.id || beforeAfter(store, m.id).length > 0), m = inside.find((x) => x.id === id) ?? MAIN;
  const rows = beforeAfter(store, m.id), effect = effects(store), ask = askAbout(store);
  return (
    <Section id="helps-h" title={C.helpsHeading}>
      <div ref={box} />
      {rows.length === 0 ? <p className="muted">{C.helpsNone}</p> : (
        <>
          {inside.length > 1 ? <Choice id="which" label={C.helpsWhich} value={m.id} options={inside.map((x) => [x.id, x.name] as [string, string])} onPick={setId} chips /> : null}
          <p className="font-semibold">{m.ask}</p>
          {rows.some((r) => r.pairs >= ENOUGH_TIMES) ? <><p>{C.helpsText}</p><div className="scale-ends"><span>0 = {m.low}</span><span>10 = {m.high}</span></div></> : null}
          <ul>{rows.map((r) => <Pair key={r.exerciseId} r={r} W={W} effect={m === MAIN ? effect.get(r.exerciseId) : undefined} ask={m === MAIN && ask.has(r.exerciseId)} />)}</ul>
        </>
      )}
    </Section>
  );
}

export const Changes = () => <Page title={T.changes.title} name="changes"><Signs /><Experiments /><Helps /></Page>;

// ---- looking back

export function LookBack() {
  const { store, update } = useApp(), nav = useNavigate(), L = T.lookBack;
  const [ticked, setTicked] = useState<string[]>([]), [after, setAfter] = useState<'nothing' | 'less often' | null>(null);
  const big: Sign[] = (store.signs ?? SIGNS).map((s) => ({ ...s, below: SIGNS.find((x) => x.id === s.id)?.below })), all = [...big, ...SMALL_SIGNS];
  const tick = (id: string) => setTicked(ticked.includes(id) ? ticked.filter((x) => x !== id) : [...ticked, id]);
  const save = () => {
    const s = update((x, now) => addLookBack(x, all.filter((y) => ticked.includes(y.id)).map(({ id, text }) => ({ id, text })), now));
    if (nothingFitted(s)) setAfter('nothing'); else if (openedLessOften(s, new Date())) setAfter('less often'); else nav('/changes');
  };
  const back = { to: '/changes', label: L.back };
  if (after === 'nothing') return (
    <Page title={L.title} back={back} name="look-back">
      <p className="read" role="status" data-testid="nothing-fitted">{L.nothing}</p>
      <div className="row"><Link className="btn btn-main" to="/app-notes?new=1" data-testid="look-note">{L.writeNote}</Link><Btn onClick={() => nav('/changes')} id="look-later">{L.later}</Btn></div>
    </Page>
  );
  if (after) return <Page title={L.title} back={back} name="look-back"><p className="read" role="status" data-testid="less-often">{L.lessOften}</p><Btn look="main" onClick={() => nav('/changes')}>{T.questions.allRight}</Btn></Page>;
  const tickBox = (s: Sign) => (
    <button key={s.id} type="button" role="checkbox" aria-checked={ticked.includes(s.id)} className="tick" onClick={() => tick(s.id)} data-testid={`sign-${s.id}`}>
      <span className="tick-box" aria-hidden="true">{ticked.includes(s.id) ? <Icon name="check" size={20} /> : null}</span>
      <span>{s.text}{s.below ? <span className="muted block">{s.below}</span> : null}</span>
    </button>
  );
  return (
    <Page title={L.title} back={back} name="look-back">
      <div className="stack"><p className="ask">{L.ask}</p><p>{L.below}</p></div>
      <div className="stack">{big.map(tickBox)}</div>
      <Section id="small-h" title={L.small}>{SMALL_SIGNS.map(tickBox)}</Section>
      <Btn look="main" onClick={save} id="look-save">{L.save}</Btn>
      <ReadLinks ids={LOOK_BACK_READ} />
    </Page>
  );
}

export function EditSigns() {
  const { store, update } = useApp(), nav = useNavigate();
  const [list, setList] = useState(() => (store.signs ?? SIGNS).map(({ id, text }) => ({ id, text })));
  return (
    <Page title={T.signs.title} back={{ to: '/changes', label: T.signs.back }} name="signs">
      <p>{T.signs.text}</p>
      <div className="stack">
        {list.map((s, i) => <AutoText key={s.id} most={5} value={s.text} aria-label={fill(T.signs.one, { n: i + 1 })} onChange={(e) => setList(list.map((x) => (x === s ? { ...x, text: e.target.value } : x)))} data-testid={`sign-text-${i}`} />)}
        <button type="button" className="btn btn-text self-start" onClick={() => setList([...list, { id: `own-${newId(new Date())}`, text: '' }])} data-testid="sign-add"><Icon name="plus" size={20} />{T.signs.add}</button>
      </div>
      <Btn look="main" onClick={() => { nav('/changes'); update((s) => setSigns(s, list)); }} id="signs-save">{T.signs.save}</Btn>
    </Page>
  );
}
