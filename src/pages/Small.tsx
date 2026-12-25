// The short pages: What's new, About, saved data that cannot be read, and an address that does not exist.
import { Link } from 'react-router-dom';
import { APP, VERSION } from '../config';
import { ABOUT, ABOUT_READ } from '../content/about';
import { T, fill } from '../content/texts';
import versions from '../content/versions.json';
import { badDayNow } from '../engine/badDay';
import { useApp } from '../state/app';
import { Btn, Page, saveFile } from '../ui/kit';
import { ReadLinks } from '../ui/ReadLinks';
import { versionDate } from './Settings';

export function News() {
  return (
    <Page title={T.news.title} back={{ to: '/settings', label: T.settings.back }} name="news">
      {versions.map((v) => (
        <section key={v.version} className="stack" data-testid={`news-${v.version}`}>
          <h2>{fill(T.news.version, { version: v.version })}: {v.title}</h2>
          <p className="muted">{versionDate(v.date)}{v.version === VERSION ? `. ${T.news.now}` : ''}</p>
          <ul className="list-disc pl-6 stack !gap-1">{v.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      ))}
    </Page>
  );
}

export function About() {
  const now = versions.find((v) => v.version === VERSION) ?? versions[0], { store } = useApp();
  return (
    <Page title={T.about.title} back={{ to: '/settings', label: T.settings.back }} name="about">
      {ABOUT.map((a) => (
        <section key={a.heading} className="stack"><h2>{a.heading}</h2>{a.text?.map((p) => <p key={p}>{p}</p>)}
          {a.list ? <ul className="list-disc pl-6 stack !gap-2">{a.list.map((p) => <li key={p}>{p}</li>)}</ul> : null}</section>
      ))}
      {badDayNow(store, new Date()) ? null : <ReadLinks ids={ABOUT_READ} />}
      <p className="muted" data-testid="about-version">{fill(T.settings.version, { version: VERSION, date: versionDate(now.date) })}. <Link className="link" to="/news">{T.settings.whatsNew}</Link></p>
    </Page>
  );
}

export function Recover() {
  const { unreadable, startFresh } = useApp();
  return (
    <Page title={T.recover.title} name="recover">
      <p>{T.recover.text}</p>
      <Btn look="main" onClick={() => saveFile(`${APP.slug}-old-data.txt`, unreadable ?? '', 'text/plain')} id="recover-copy">{T.recover.copy}</Btn>
      <Btn onClick={startFresh} id="recover-fresh">{T.recover.fresh}</Btn>
    </Page>
  );
}

export function NotFound() {
  return <Page title={T.notFound.title} name="not-found"><Link to="/" className="btn btn-main self-start">{T.notFound.go}</Link></Page>;
}
