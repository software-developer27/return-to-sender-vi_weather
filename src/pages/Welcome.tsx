// The first start: two pages, once. The second one also opens with "Change these words" on the page For bad days.
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { T, fill } from '../content/texts';
import { setHelps, welcome } from '../data/actions';
import { useApp } from '../state/app';
import { AutoText } from '../ui/AutoText';
import { Btn, Page } from '../ui/kit';
import { Envelope } from '../ui/pictures';

/** Up to three lines: what helps me when it gets too much. */
function HelpsForm({ onDone }: { onDone: () => void }) {
  const { store, update } = useApp(), box = useRef<HTMLOListElement>(null);
  const [lines, setLines] = useState<string[]>(() => Array.from({ length: Math.max(3, store.helps.length) }, (_, i) => store.helps[i]?.text ?? ''));
  const W = T.welcome;
  return (
    <>
      <div className="stack">
        <p id="helps-hint">{W.hint}</p>
        <ol ref={box} className="stack" aria-describedby="helps-hint">
          {lines.map((l, i) => (
            <li key={i}><AutoText value={l} aria-label={fill(T.steps.lineNumber, { n: i + 1 })} onChange={(e) => setLines(lines.map((x, k) => (k === i ? e.target.value : x)))}
              onEnter={() => box.current?.querySelectorAll('textarea')[i + 1]?.focus()} data-testid={`help-${i}`} /></li>
          ))}
        </ol>
        <p className="muted">{W.below}</p>
      </div>
      <div className="stack">
        <Btn look="main" onClick={() => { update((s, now) => setHelps(s, lines, now)); onDone(); }} disabled={!store.helps.length && !lines.some((l) => l.trim())} id="helps-save">{W.save}</Btn>
        <Btn look="text" onClick={onDone} id="helps-later">{W.later}</Btn>
      </div>
    </>
  );
}

export function Welcome() {
  const { update } = useApp(), [page, setPage] = useState(1), W = T.welcome;
  const words = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollTo(0, 0); if (page === 1) words.current?.focus({ preventScroll: true }); }, [page]);
  if (page === 2) return <Page title={W.ask} name="welcome-2"><HelpsForm onDone={() => update(welcome)} /></Page>;
  return (
    <main id="main" className="page welcome outline-none" data-page="welcome">
      <h1 className="sr-only-live">{W.title}</h1>
      <Envelope />
      <div ref={words} tabIndex={-1} className="welcome-words outline-none">{W.first.map((l) => <p key={l}>{l}</p>)}</div>
      <Btn look="main" onClick={() => setPage(2)} id="welcome-go">{W.goOn}</Btn>
    </main>
  );
}

export function Helps() {
  const nav = useNavigate();
  return <Page title={T.welcome.ask} back={{ to: '/bad-day', label: T.badDay.title }} name="helps"><HelpsForm onDone={() => nav('/bad-day')} /></Page>;
}
