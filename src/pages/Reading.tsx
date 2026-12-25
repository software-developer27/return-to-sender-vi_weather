// Texts to read: 12 short texts, and a few lines by others. And one of them on its own page.
import { Link, Navigate, useParams } from 'react-router-dom';
import { READING, readingById } from '../content/reading';
import { T, fill } from '../content/texts';
import type { Reading as Text } from '../content/types';
import { Page, Section } from '../ui/kit';

const Passage = ({ r }: { r: Extract<Text, { quote: string }> }) => (
  <figure className="stack !gap-1.5"><blockquote className="quote read">{r.quote}</blockquote>
    <figcaption className="muted">{r.from}{r.words ? <span className="block">({r.words})</span> : null}</figcaption></figure>
);

export function ReadingList() {
  return (
    <Page title={T.reading.title} back={{ to: '/exercises', label: T.exercises.title }} name="reading">
      <Section id="short-h" title={T.reading.short}>
        <ul>{READING.map((r) => ('quote' in r ? null : <li key={r.id}><Link className="link inline-flex min-h-[44px] items-center" to={`/read/${r.id}`} data-testid={`text-${r.id}`}>{r.title}</Link></li>))}</ul>
      </Section>
      <Section id="others-h" title={T.reading.others}><div className="flex flex-col gap-7">{READING.map((r) => ('quote' in r ? <Passage key={r.id} r={r} /> : null))}</div></Section>
    </Page>
  );
}

export function ReadingPage() {
  const list = (useParams().id ?? '').split('+').flatMap((id) => readingById(id) ?? []), first = list[0];
  if (!first) return <Navigate to="/read" replace />;
  return (
    <Page title={'quote' in first ? fill(T.reading.fewLines, { name: first.by }) : first.title} back={{ to: '/read', label: T.reading.back }} name="text">
      {list.map((r) => ('quote' in r ? <Passage key={r.id} r={r} /> : (
        <div key={r.id} className="stack">{r.text.map((p, i) => (typeof p === 'string' ? <p key={i}>{p}</p> : <p key={i}><strong>{p.name}</strong> {p.text}</p>))}</div>
      )))}
    </Page>
  );
}
