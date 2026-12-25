// Harsh words that I wrote down: covered until I tap, and covered again when I leave the page or switch to another app.
import { useState } from 'react';
import { T } from '../content/texts';
import { useWhenHidden } from './hooks';

export function Covered({ text, id }: { text: string; id?: string }) {
  const [shown, setShown] = useState(false);
  useWhenHidden(() => setShown(false));
  return (
    <div className="covered" data-testid={id ?? 'covered'}>
      {shown ? <p className="pre">{text}</p> : <p className="covered-word">{T.steps.covered}</p>}
      <button type="button" className="btn btn-text" aria-expanded={shown} onClick={() => setShown(!shown)}>{shown ? T.steps.cover : T.steps.show}</button>
    </div>
  );
}
