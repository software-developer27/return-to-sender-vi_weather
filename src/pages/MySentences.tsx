// "Read your sentences aloud": my cards, one after the other in large letters. No number, and no "What next?". Only the date is noted.
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { exerciseById } from '../content/exercises';
import { T, count } from '../content/texts';
import { readSentences } from '../data/actions';
import { useApp } from '../state/app';
import { Page } from '../ui/kit';
import { Cards } from '../ui/steps/writing';

export function MySentences() {
  const { store, update } = useApp(), list = store.sentences?.list ?? [];
  useEffect(() => { update(readSentences); }, [update]);
  if (!list.length) return <Navigate to="/" replace />;
  const how = exerciseById('answer-harsh-voice')?.steps.find((s) => s.id === 'read-aloud');
  return (
    <Page title={count(T.today.readSentences, list.length)} back={{ to: '/', label: T.nav.today }} name="my-sentences">
      <p>{how && 'ask' in how && typeof how.ask === 'string' ? how.ask : null}</p>
      <Cards list={list} />
    </Page>
  );
}
