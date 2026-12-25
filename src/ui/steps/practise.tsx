// Harsh words in small doses: the phone says a remark that I have written down, and I answer aloud.
// Always only one step harsher, three times in a row at most, ten minutes at most, and at the end the mildest one once more.
import { useCallback, useEffect, useRef, useState } from 'react';
import { T, fill } from '../../content/texts';
import type { Pair } from '../../data/schema';
import { answersFor } from '../../engine/exercise';
import { useAwake } from '../hooks';
import { hush, speak, useVoice } from '../voice';
import type { StepProps } from './writing';

const IN_A_ROW = 3, MINUTES = 10, SHOWN_MS = 4000;
type Phase = 'near' | 'remark' | 'turn' | 'choose' | 'ten' | 'stop';

export function PractiseStep({ step, c, set, next }: StepProps<'practise'>) {
  const remarks = c.store.remarks?.list ?? [], answers = answersFor(c.store), day = c.open.round % 4;
  const { voice, voices } = useVoice(), speaker = voice ?? voices[0] ?? null;
  const [phase, setPhase] = useState<Phase>(voices.length ? 'near' : 'remark');
  const [aloud, setAloud] = useState(false);
  const [at, setAt] = useState(0), [row, setRow] = useState(1), [last, setLast] = useState(false);
  const [turn, setTurn] = useState(0); // counts every remark, so that the same one can come again
  const done = useRef(0), highest = useRef(0), began = useRef(Date.now());
  useAwake(phase === 'remark' || phase === 'turn');

  const remark = remarks[at]?.text ?? '';
  useEffect(() => {
    if (phase !== 'remark') return;
    let over = false;
    const yourTurn = () => { if (!over) { over = true; setPhase('turn'); } };
    // If the voice says nothing, it is my turn all the same.
    const wait = window.setTimeout(yourTurn, aloud ? 20_000 : SHOWN_MS);
    if (aloud && speaker) speak(speaker, remark, yourTurn);
    return () => { over = true; clearTimeout(wait); hush(); };
  }, [phase, turn, aloud, remark, speaker]);

  const play = useCallback((i: number, again: boolean) => { setAt(i); setRow((n) => (again ? n + 1 : 1)); setTurn((n) => n + 1); setPhase('remark'); }, []);
  const end = () => {
    const pairs: Pair[] = [{ label: T.practise.done, text: String(done.current) }, { label: T.practise.highest, text: fill(T.practise.of, { n: highest.current, all: remarks.length }) }];
    if (done.current) set(pairs);
    next();
  };
  /** The mildest one once more. If it has just come three times in a row, that was enough. */
  const finish = () => { if (at === 0 && row >= IN_A_ROW && phase !== 'remark') { end(); return; } setLast(true); play(0, at === 0); };
  const answered = () => {
    done.current++; highest.current = Math.max(highest.current, at + 1);
    if (last) { end(); return; }
    setPhase(Date.now() - began.current > MINUTES * 60_000 ? 'ten' : 'choose');
  };

  const mine = day === step.silent ? '' : day === step.same ? answers[0] : answers[at];
  const harsher = at + 1 < remarks.length;
  if (phase === 'near') return (
    <>
      <p className="ask">{T.practise.near}</p>
      <div className="stack">
        <button type="button" className="btn btn-line" onClick={() => { setAloud(true); play(0, false); }} data-testid="practise-say">{T.practise.say}</button>
        <button type="button" className="btn btn-line" onClick={() => { setAloud(false); play(0, false); }} data-testid="practise-show">{T.practise.show}</button>
      </div>
    </>
  );
  if (phase === 'stop') return (
    <>
      <p className="ask">{T.practise.stopAsk}</p>
      <div className="stack">
        <button type="button" className="btn btn-line" onClick={finish} data-testid="practise-mild">{T.practise.stopYes}</button>
        <button type="button" className="btn btn-line" onClick={end} data-testid="practise-end">{T.practise.stopNo}</button>
      </div>
    </>
  );
  return (
    <div className="practise" data-testid={`practise-${phase}`}>
      <div className="flex flex-1 flex-col justify-center gap-6">
        {phase === 'remark' ? (
          <p className="guide-words" role="status" data-testid="remark">{aloud ? T.practise.listen : remark}</p>
        ) : phase === 'turn' ? (
          <>
            <p className="ask" role="status">{day === step.silent ? T.practise.yourTurnQuiet : T.practise.yourTurn}</p>
            {mine ? <p className="quote" data-testid="my-answer">{mine}</p> : null}
            <button type="button" className="btn btn-main" onClick={answered} data-testid="practise-answered">{T.practise.answered}</button>
            <p className="muted">{T.practise.notHear}</p>
          </>
        ) : phase === 'ten' ? (
          <>
            <p className="ask">{T.practise.ten}</p>
            <button type="button" className="btn btn-main" onClick={finish} data-testid="practise-finish">{T.play.next}</button>
          </>
        ) : (
          <div className="stack">
            {row >= IN_A_ROW ? <p className="ask">{T.practise.three}</p> : <button type="button" className="btn btn-line" onClick={() => play(at, true)} data-testid="practise-same">{T.practise.same}</button>}
            {harsher ? <button type="button" className="btn btn-line" onClick={() => play(at + 1, false)} data-testid="practise-next">{T.practise.next}</button> : null}
            <button type="button" className="btn btn-line" onClick={finish} data-testid="practise-finish">{T.practise.finish}</button>
          </div>
        )}
      </div>
      <button type="button" className="btn btn-text self-center" onClick={() => { if (last) end(); else setPhase('stop'); }} data-testid="practise-stop">{T.practise.stop}</button>
    </div>
  );
}
