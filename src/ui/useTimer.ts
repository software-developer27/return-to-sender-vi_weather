// Timers for one step. useTimer: time left, start, pause (for breathing). useGuide: sentences one after the other, read aloud if there is a voice.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Timer } from '../data/schema';
import { changeOpen } from '../data/actions';
import { secondsOf, type Line } from '../engine/exercise';
import { goOn, isRunning, leftMs, newTimer, pause } from '../engine/timer';
import { useApp } from '../state/app';
import { useAwake, useWhenHidden } from './hooks';
import { hush, useVoice } from './voice';

let audio: AudioContext | null = null;
/** Browsers allow sound only after a tap, so this is called when you press Start. */
const wakeSound = () => { try { audio ??= new AudioContext(); void audio.resume(); } catch { /* no sound here */ } };

function softBell() {
  if (!audio) return;
  const t = audio.currentTime;
  for (const [hz, loud] of [[440, 0.16], [880, 0.05]] as const) {
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(loud, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 3);
  }
}

/** The clock behind both timers. The end is saved as a moment in time, so it stays right when the page is loaded again. */
function useClock(key: string, total: number) {
  const { store, update } = useApp();
  const saved = store.open?.timer, begun = saved?.step === key && saved.total === total;
  const timer: Timer = begun ? saved : newTimer(key, total);
  const running = isRunning(timer);
  const [now, setNow] = useState(() => Date.now());
  const left = leftMs(timer, now), over = timer.endsAt !== null && left === 0;
  useEffect(() => {
    if (!running || over) return;
    setNow(Date.now());
    const i = window.setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(i);
  }, [running, over]);
  useAwake(running && !over);
  const set = useCallback((t: Timer) => { setNow(Date.now()); update((s, n) => changeOpen(s, { timer: t }, n)); }, [update]);
  return { timer, begun, running: running && !over, over, left, elapsed: total - left, set, sound: store.settings.sound };
}

export function useTimer(key: string, minutes: number) {
  const total = minutes * 60_000, t = useClock(key, total);
  const rang = useRef(t.over); // do not ring again when the page is opened after the end
  useEffect(() => {
    if (!t.over) { rang.current = false; return; }
    if (rang.current) return;
    rang.current = true;
    if (t.sound) softBell();
    navigator.vibrate?.([200, 120, 200]);
  }, [t.over, t.sound]);
  return {
    left: t.left, running: t.running, over: t.over, started: t.begun, elapsed: t.elapsed,
    go: () => { wakeSound(); t.set(goOn(t.timer, Date.now())); },
    pause: () => t.set(pause(t.timer, Date.now())),
    again: () => { wakeSound(); t.set(goOn(newTimer(key, total), Date.now())); },
  };
}

export type Guide = ReturnType<typeof useGuide>;
/**
 * A guided time. With a voice each sentence is read aloud when its time comes; without one the phone vibrates shortly, so that I can keep my eyes closed.
 * If I stop it, or the phone locks, it waits at the same sentence. onEnd: the next screen.
 */
export function useGuide(key: string, lines: Line[], { onEnd, auto = false, quietEnd = false }: { onEnd: () => void; auto?: boolean; quietEnd?: boolean }) {
  const total = secondsOf(lines) * 1000, t = useClock(key, total), { voice, voices, say } = useVoice();
  const index = Math.max(0, lines.findLastIndex((l) => l.at * 1000 <= t.elapsed)), text = lines[index]?.text ?? '';
  const at = (i: number): Timer => ({ step: key, total, endsAt: null, left: total - lines[i].at * 1000 });
  const run = (i: number) => { wakeSound(); t.set(goOn(at(i), Date.now())); };
  const stop = () => { hush(); if (t.running) t.set(at(index)); };
  useWhenHidden(stop);

  const begin = useRef(auto && !t.begun);
  useEffect(() => { if (begin.current) { begin.current = false; run(0); } });

  // Each sentence once, when its time comes.
  const { running, over, sound } = t;
  useEffect(() => {
    if (!running) return;
    if (voice) say(text); else if (index > 0) navigator.vibrate?.(50);
    return hush;
  }, [running, index, text, voice, say]);

  const end = useRef(onEnd), ended = useRef(false);
  end.current = onEnd;
  useEffect(() => {
    if (!over || ended.current) return;
    ended.current = true;
    if (!quietEnd && !voice) { if (sound) softBell(); navigator.vibrate?.([200, 120, 200]); }
    end.current();
  }, [over, quietEnd, sound, voice]);

  return {
    text, round: lines[index]?.round ?? null, running, over, left: t.left, stopped: t.begun && !running && !over, voice, voices,
    go: () => run(index), stop, toRound: (n: number) => run(Math.max(0, lines.findIndex((l) => l.round === n))),
  };
}
