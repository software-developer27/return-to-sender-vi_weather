// A choice between a few exercises. Each card says first who should take it ("If your body is tense"), and then what it is.
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { exerciseById } from '../content/exercises';
import { QUIET } from '../content/paths';
import { T, count } from '../content/texts';
import type { Exercise, Offer } from '../content/types';

/** "about 1 minute" or "about 4 minutes" */
export const aboutMinutes = (n: number): string => count(T.exercises.minutes, n);

/** "about 8 minutes, goes deep" */
export const aboutExercise = (e: Exercise): string =>
  [e.time ?? aboutMinutes(e.minutes), ...(e.deep ? [T.exercises.deep] : []), ...(e.experiment ? [T.exercises.experiment] : [])].join(', ');

/** The page of an exercise. "path" says that I came from this path, so the exercise counts there. */
export const exerciseLink = (id: string, path?: string | null): string => `/exercise/${id}${path ? `?on=${path}` : ''}`;

export const withExercise = (list: Offer[]) => list.flatMap((o) => { const exercise = exerciseById(o.id); return exercise ? [{ exercise, when: o.when }] : []; });

/** One card. "small" is the last, quiet line. */
export function Card({ to, when, title, line, small, onPick, id }: { to: string; when?: string; title: string; line?: string; small?: string; onPick?: () => void; id: string }) {
  return (
    <li>
      <Link className="offer" to={to} onClick={onPick} data-testid={id}>
        {when ? <span className="offer-when">{when}</span> : null}
        <span className="toc-title">{title}</span>
        {line ? <span>{line}</span> : null}
        {small ? <span className="muted">{small}</span> : null}
      </Link>
    </li>
  );
}

export function Offers({ list, label, onPick, path, children }: { list: { exercise: Exercise; when?: string }[]; label: string; onPick?: () => void; path?: string | null; children?: ReactNode }) {
  return (
    <ul className="offers" aria-label={label}>
      {list.map(({ exercise: e, when }) => <Card key={e.id} to={exerciseLink(e.id, path)} when={when} title={e.title} line={e.line} small={aboutExercise(e)} onPick={onPick} id={`offer-${e.id}`} />)}
      {children}
    </ul>
  );
}

/** "Take something quiet instead" */
export const Quiet = ({ onPick }: { onPick?: () => void }) => <Offers list={withExercise(QUIET)} label={T.notToday.quiet} onPick={onPick} />;

/** A thin bar with one piece for each part. */
export const Progress = ({ parts }: { parts: boolean[] }) => <div className="path flat" aria-hidden="true">{parts.map((done, i) => <span key={i} className={done ? 'done' : ''} />)}</div>;
