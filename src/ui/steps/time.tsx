// Steps that take time: breathing with a circle, and a guided time with sentences, read aloud if there is a voice.
import { useEffect, useRef, useState } from 'react';
import { T, count, fill } from '../../content/texts';
import { setSettings } from '../../data/actions';
import { askOf, linesOf, roundOf, secondsOf } from '../../engine/exercise';
import { breathAt, clock } from '../../engine/timer';
import { useApp } from '../../state/app';
import { useGuide, useTimer } from '../useTimer';
import { ShownAnswers, type StepProps } from './writing';

export function BreatheStep({ step, c }: StepProps<'breathe'>) {
  const t = useTimer(step.id, step.minutes);
  const circle = useRef<HTMLDivElement>(null);
  const b = breathAt(t.elapsed, step.in, 0, step.out), words = step.words[roundOf(step, c) % step.words.length];

  // The circle moves smoothly between the timer's steps. With "reduce motion" on the device it stays still, and the words lead.
  useEffect(() => {
    const el = circle.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (elapsed: number) => { el.style.transform = `scale(${still ? 0.75 : 0.45 + 0.55 * breathAt(elapsed, step.in, 0, step.out).size})`; };
    if (!t.running || still) { draw(t.started ? t.elapsed : 0); return; }
    const from = performance.now(), at = t.elapsed;
    let frame = requestAnimationFrame(function move() { draw(at + performance.now() - from); frame = requestAnimationFrame(move); });
    return () => cancelAnimationFrame(frame);
  }, [t.running, t.started, t.elapsed, step]);

  const now = b.part === 'in' ? T.steps.breatheIn : T.steps.breatheOut;
  return (
    <>
      <p className="read">{fill(askOf(step, c), { words })}</p>
      <div className="circle-box">
        <div className="circle">
          <div ref={circle} className="circle-fill" />
          <div className="circle-words" data-testid="breath">{t.running ? <><span>{now}</span>{b.part === 'out' ? <span className="font-normal">{words}</span> : <span>{b.secondsLeft}</span>}</> : null}</div>
        </div>
        {t.started ? <p className="time" data-testid="time-left">{t.over ? T.steps.over : fill(T.steps.left, { time: clock(t.left) })}</p> : null}
        {t.over ? <button type="button" className="btn btn-line" onClick={t.again} data-testid="timer-again">{T.steps.startAgain}</button>
          : t.running ? <button type="button" className="btn btn-line" onClick={t.pause} data-testid="timer-pause">{T.steps.pause}</button>
          : <button type="button" className="btn btn-main" onClick={t.go} data-testid="timer-start">{t.started ? T.steps.goOn : T.steps.start}</button>}
      </div>
      <p className="muted">{step.below}</p>
      <span className="sr-only-live" role="status">{t.running ? now : t.over ? T.steps.over : ''}</span>
    </>
  );
}

/** With closed eyes: one tap anywhere stops the voice at once, also in the middle of a sentence. */
export function TimerStep({ step, c, next, later }: StepProps<'timer'>) {
  const lines = linesOf(step, c), g = useGuide(step.id, lines, { onEnd: next, auto: step.auto, quietEnd: step.asleep });
  const { store, update } = useApp();
  const seconds = secondsOf(lines), rounds = lines.some((l) => l.round !== null);
  // Right after the tap the buttons sleep for a moment, so the same tap cannot press one of them.
  const [awake, setAwake] = useState(!g.running);
  useEffect(() => { if (g.running) { setAwake(false); return; } const t = setTimeout(() => setAwake(true), 350); return () => clearTimeout(t); }, [g.running]);

  if (g.running) return (
    <div className="guide" data-testid="guide">
      <p className="muted guide-round">{rounds && g.round ? fill(T.steps.round, { n: g.round }) : ''}</p>
      <div className="guide-now">
        <ShownAnswers step={step} c={c} />
        <p className="guide-words" role={g.voice ? undefined : 'status'} data-testid="say-now">{g.text}</p>
      </div>
      <button type="button" className="guide-stop" autoFocus onPointerDown={g.stop} onClick={g.stop} data-testid="guide-stop"><span>{g.voice ? T.steps.tapVoice : T.steps.tapQuiet}</span></button>
    </div>
  );
  if (g.stopped) return (
    <div className="stack" data-testid="guide-stopped">
      <p className="ask" role="status">{g.voice ? T.steps.voiceStopped : T.steps.stopped}</p>
      <button type="button" className="btn btn-main" disabled={!awake} onClick={g.go} data-testid="guide-go">{T.steps.goOn}</button>
      {rounds && g.round !== 3 ? <button type="button" className="btn btn-line" disabled={!awake} onClick={() => g.toRound(3)} data-testid="guide-help">{T.steps.straightToHelp}</button> : null}
      <button type="button" className="btn btn-line" disabled={!awake} onClick={later} data-testid="guide-later">{T.play.stop}</button>
    </div>
  );
  return (
    <>
      <ShownAnswers step={step} c={c} />
      <p className="ask">{lines[0]?.text}</p>
      <div className="stack">
        <button type="button" className="btn btn-main" onClick={g.go} data-testid="timer-start">{T.steps.start}</button>
        <p className="muted">{count(T.exercises.minutes, Math.max(1, Math.round(seconds / 60)))}</p>
      </div>
      {g.voices.length ? (
        <button type="button" className="chip self-start" aria-pressed={store.settings.readAloud} onClick={() => update((s) => setSettings(s, { readAloud: !s.settings.readAloud }))} data-testid="read-aloud">{T.steps.readAloud}</button>
      ) : <p className="muted" data-testid="no-voice">{T.steps.noVoice}</p>}
    </>
  );
}
