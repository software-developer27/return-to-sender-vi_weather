// Doing an exercise: one thing on the screen at a time. Every answer is saved as you go, so you can stop and carry on later.
// First the number, then (in Start.tsx) which memory and what the app has to say, then the steps, then the number again.
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { T, fill } from '../content/texts';
import { exerciseById } from '../content/exercises';
import { MAIN } from '../content/measures';
import type { Step } from '../content/types';
import { closeOpen, contextOf, dropOpen, goBack, goOn, setAnswer, setRating, startExercise } from '../data/actions';
import type { Value } from '../data/schema';
import { badDayNow } from '../engine/badDay';
import { backKey, endWords, nextKey, screensOf, type Ctx } from '../engine/exercise';
import { memoryById } from '../engine/memories';
import { gateOf } from '../engine/start';
import { useApp } from '../state/app';
import { useNow } from '../ui/hooks';
import { Scale, ThemeButton } from '../ui/kit';
import { Icon } from '../ui/icons';
import { FourLines } from '../ui/Memories';
import { StartGate } from '../ui/Start';
import { PractiseStep } from '../ui/steps/practise';
import { AgainStep, AnswersStep, CardsStep, ChooseStep, ListStep, OutsideStep, PickStep, PlanStep, RateStep, ReadStep, StampStep, WriteStep, type StepProps } from '../ui/steps/writing';
import { BreatheStep, TimerStep } from '../ui/steps/time';

function StepScreen({ step, ...rest }: { step: Step } & Omit<StepProps<Step['do']>, 'step'>) {
  switch (step.do) {
    case 'read': return <ReadStep step={step} {...rest} />;
    case 'write': return <WriteStep step={step} {...rest} />;
    case 'list': return <ListStep step={step} {...rest} />;
    case 'answers': return <AnswersStep step={step} {...rest} />;
    case 'choose': return <ChooseStep step={step} {...rest} />;
    case 'pick': return <PickStep step={step} {...rest} />;
    case 'rate': return <RateStep step={step} {...rest} />;
    case 'breathe': return <BreatheStep step={step} {...rest} />;
    case 'timer': return <TimerStep step={step} {...rest} />;
    case 'cards': return <CardsStep step={step} {...rest} />;
    case 'again': return <AgainStep step={step} {...rest} />;
    case 'plan': return <PlanStep step={step} {...rest} />;
    case 'outside': return <OutsideStep step={step} {...rest} />;
    case 'practise': return <PractiseStep step={step} {...rest} />;
    case 'stamp': return <StampStep step={step} {...rest} />;
    case 'wait': return null; // the hour has its own page
  }
}

/** The number, before or after. */
const Number = ({ c, when }: { c: Ctx; when: 'before' | 'after' }) => {
  const { update } = useApp();
  const skip = () => update((s, now) => goOn(setRating(s, when, MAIN.id, null, now), now));
  return <Scale id={MAIN.id} ask={MAIN.ask} low={MAIN.low} high={MAIN.high} value={c.open[when][MAIN.id]} big
    onPick={(n) => { if (n === null) skip(); else update((s, now) => setRating(s, when, MAIN.id, n, now)); }} />;
};

export function Play() {
  const { store, update } = useApp();
  const nav = useNavigate(), now = useNow();
  const body = useRef<HTMLDivElement>(null);
  const open = store.open, c = contextOf(store, now);
  const at = open?.at ?? '', id = open?.exerciseId ?? '', began = open?.startedAt;

  const seen = useRef<string | null>(began ?? null); // the exercise that was on the screen until now

  useEffect(() => { scrollTo(0, 0); body.current?.focus({ preventScroll: true }); }, [id, at, began]);
  // Nothing is open, and no page is on its way: go to Today.
  useEffect(() => { if (open) return; const t = setTimeout(() => nav('/', { replace: true }), 250); return () => clearTimeout(t); }, [open, nav]);

  // The exercise is over, by a tap or because a timer ended. Then comes the hour, the page for bad days, the exercise I have just chosen, or "What next?".
  useEffect(() => {
    const was = seen.current;
    seen.current = began ?? null;
    if (was === null || was === began) return;
    if (store.hour?.open.startedAt === was) { nav('/hour', { replace: true }); return; }
    const entry = store.entries.findLast((e) => e.exerciseId && e.startedAt === was), ex = exerciseById(entry?.exerciseId);
    const start = entry?.finished && !ex?.steps.some((s) => s.do === 'wait')
      ? exerciseById(ex?.steps.flatMap((s) => (s.do === 'choose' ? s.options.filter((o) => entry.answers.some((a) => a.step === s.id && a.value === o.label)) : [])).find((o) => o.start)?.start) : undefined;
    if (start) { update((s, n) => startExercise(s, start, n)); return; }
    if (badDayNow(store, new Date())) nav('/bad-day', { replace: true });
    else if (entry?.finished) nav('/next', { replace: true });
  });

  if (!open) return null;
  const later = () => { nav(badDayNow(store, new Date()) ? '/bad-day' : '/'); if (at === 'before' || at === 'start') update(dropOpen); };
  if (!c) return (
    <main id="main" className="play"><div className="play-body justify-center">
      <p className="ask">{T.play.gone}</p>
      <button type="button" className="btn btn-main" onClick={() => { nav('/', { replace: true }); update((s, n) => closeOpen(s, false, n)); }}>{T.play.toToday}</button>
    </div></main>
  );

  const { ex } = c, screens = screensOf(c), place = screens.findIndex((x) => x.key === at), screen = screens[place];
  const gate = at === 'start' ? gateOf(c) : null, step = screen?.kind === 'step' ? screen.step : null;
  const next = () => update(goOn), set = (v: Value) => { if (step) update((s, n) => setAnswer(s, step.id, v, n)); };
  const tooMuch = () => { nav('/bad-day?from=exercise', { replace: true }); seen.current = null; update((s, n) => closeOpen(s, false, n, { tooMuch: true })); };
  const guided = step?.do === 'timer' && open.timer?.step === step.id && open.timer.endsAt !== null;
  const own = guided || step?.do === 'practise' || !!gate; // these screens have their own buttons
  const memory = ex.memory && ex.memory !== 'known' && step ? memoryById(store, open.memory) : undefined;
  const last = nextKey(c) === null, back = backKey(c) !== null, words = at === 'after' ? endWords(c) : null;
  const progress = fill(T.play.progress, { part: Math.max(1, place + 1), parts: screens.length });

  return (
    <main id="main" tabIndex={-1} className={`play outline-none${guided ? ' guided' : ''}`} data-page="play" data-at={at}>
      {guided ? null : (
        <>
          <div className="play-top">
            <button type="button" className="icon-btn -ml-3" onClick={later} aria-label={T.play.stop} title={T.play.stop} data-testid="stop"><Icon name="close" /></button>
            <h1>{ex.title}</h1>
            <ThemeButton />
          </div>
          <div className="path" aria-hidden="true">{screens.map((x, i) => <span key={x.key} className={i <= place ? 'done' : ''} />)}</div>
          {memory ? <div className="play-memory" data-testid="play-memory"><p>{memory.title}</p>{ex.memory === 'title' ? null : <FourLines key={at} memory={memory} />}</div> : null}
        </>
      )}
      <div ref={body} tabIndex={-1} role="group" aria-label={progress} className="play-body" data-testid="play-body">
        {gate ? <StartGate key={gate.kind} gate={gate} c={c} />
          : at === 'before' ? <Number key="before" c={c} when="before" />
          : at === 'after' ? <>{words ? <p className="read">{words}</p> : null}<h2 className="muted !text-base">{T.play.after}</h2><Number key="after" c={c} when="after" /></>
          : step ? <StepScreen key={`${began}/${step.id}`} step={step} c={c} value={open.answers[step.id]} set={set} next={next} later={later} />
          : null}
      </div>
      {ex.deep && !guided && at !== 'after' ? <button type="button" className="btn btn-text self-center" onClick={tooMuch} data-testid="too-much">{T.play.tooMuch}</button> : null}
      {own ? null : (
        <div className="play-foot">
          {back ? <button type="button" className="btn btn-line" onClick={() => update(goBack)} data-testid="back">{T.play.back}</button> : <span className="flex-1" />}
          <button type="button" className="btn btn-main" onClick={next} data-testid="next">{step?.button ?? (last && at !== 'before' ? T.play.finish : T.play.next)}</button>
        </div>
      )}
    </main>
  );
}
