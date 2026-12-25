// Small helpers for pages that depend on the clock or on what the phone does.
import { useEffect, useRef, useState } from 'react';

/** The time now, a few times a minute and whenever I come back to the app. For everything that changes by itself: the hour, the evening, four in the morning. */
export function useNow(seconds = 20): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const look = () => setNow(new Date()), i = window.setInterval(look, seconds * 1000);
    const back = () => { if (document.visibilityState === 'visible') look(); };
    document.addEventListener('visibilitychange', back);
    return () => { clearInterval(i); document.removeEventListener('visibilitychange', back); };
  }, [seconds]);
  return now;
}

/** Calls f when I switch to another app or lock the phone. */
export function useWhenHidden(f: () => void) {
  const latest = useRef(f);
  latest.current = f;
  useEffect(() => {
    const on = () => { if (document.visibilityState === 'hidden') latest.current(); };
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
}

/** The screen stays on (Android and most computers). */
export function useAwake(on: boolean) {
  useEffect(() => {
    if (!on) return;
    let lock: WakeLockSentinel | undefined, stopped = false;
    const ask = () => navigator.wakeLock?.request('screen').then((l) => { if (stopped) void l.release(); else lock = l; }).catch(() => undefined);
    void ask();
    const again = () => { if (document.visibilityState === 'visible') void ask(); };
    document.addEventListener('visibilitychange', again);
    return () => { stopped = true; document.removeEventListener('visibilitychange', again); void lock?.release().catch(() => undefined); };
  }, [on]);
}
