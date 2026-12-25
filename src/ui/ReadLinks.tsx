// Links to texts that go with an exercise. Never a step, and never on a bad day.
import { Link } from 'react-router-dom';
import { readingById } from '../content/reading';
import { T, fill } from '../content/texts';

export function ReadLinks({ ids }: { ids: readonly string[] }) {
  const list = ids.flatMap((id) => readingById(id) ?? []);
  if (!list.length) return null;
  // Several passages by the same author share one link.
  const links = new Map<string, string[]>();
  for (const r of list) { const words = 'quote' in r ? fill(T.reading.fewLines, { name: r.by }) : r.title; links.set(words, [...(links.get(words) ?? []), r.id]); }
  return (
    <section className="stack !gap-1" aria-labelledby="read-h" data-testid="read-links">
      <h2 id="read-h" className="!text-base">{T.reading.ifYouLike}</h2>
      <ul>{[...links].map(([words, some]) => <li key={words}><Link className="link inline-flex min-h-[44px] items-center" to={`/read/${some.join('+')}`}>{words}</Link></li>)}</ul>
    </section>
  );
}
