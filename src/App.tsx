// The frame around every page: messages, the page, the menu and the notes button.
import { Component, useEffect, type ReactNode } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { APP } from './config';
import { T, count, fill } from './content/texts';
import { VERSION } from './config';
import { useApp } from './state/app';
import { useUpdates } from './state/updates';
import { Menu } from './ui/Menu';
import { AppNotesPage, NotesButton } from './ui/AppNotes';
import { saveFile } from './ui/kit';
import { useNow } from './ui/hooks';
import { badDayNow } from './engine/badDay';
import { lookAfter } from './data/actions';
import { Today } from './pages/Today';
import { Helps, Welcome } from './pages/Welcome';
import { Exercises } from './pages/Exercises';
import { ExercisePage } from './pages/ExercisePage';
import { PathPage } from './pages/PathPage';
import { Play } from './pages/Play';
import { HourPage } from './pages/HourPage';
import { Enough, Next } from './pages/Next';
import { BadDay, BadDayGuard } from './pages/BadDay';
import { ReadingList, ReadingPage } from './pages/Reading';
import { MySentences } from './pages/MySentences';
import { Entries, EntryPage } from './pages/Entries';
import { MemoryPage, WhichMemory } from './pages/MemoryPage';
import { Changes, EditSigns, LookBack } from './pages/Changes';
import { Settings } from './pages/Settings';
import { About, News, NotFound, Recover } from './pages/Small';

function Notice({ children, ok, alert, id }: { children: ReactNode; ok?: () => void; alert?: boolean; id: string }) {
  return (
    <div role={alert ? 'alert' : 'status'} className="panel-soft !py-3 !flex-row flex-wrap items-center justify-between" data-testid={id}>
      <div className="flex-1 min-w-[60%]">{children}</div>
      {ok ? <button type="button" className="btn btn-text" onClick={ok}>{T.notices.ok}</button> : null}
    </div>
  );
}

function Notices() {
  const a = useApp();
  const { ready, updateNow } = useUpdates();
  const list = [
    a.saveFailed ? <Notice key="s" id="not-saving" alert>{T.notices.notSaving}</Notice> : null,
    a.leftOut ? (
      <Notice key="l" id="left-out" ok={a.dismissLeftOut}>{count(T.notices.leftOut, a.leftOut)} <button type="button" className="link min-h-[44px]" onClick={() => saveFile(`${APP.slug}-old-data.txt`, a.oldCopy, 'text/plain')}>{T.notices.saveOldCopy}</button></Notice>
    ) : null,
    a.wasUpdated ? <Notice key="u" id="was-updated" ok={a.dismissUpdated}>{fill(T.notices.updated, { version: VERSION })} <Link className="link" to="/news" onClick={a.dismissUpdated}>{T.notices.seeNew}</Link></Notice> : null,
    ready ? <Notice key="r" id="update-ready">{T.notices.newVersion} <button type="button" className="link min-h-[44px]" onClick={updateNow}>{T.notices.updateNow}</button></Notice> : null,
    a.updatedElsewhere ? <Notice key="e" id="other-window" ok={a.dismissElsewhere}>{T.notices.otherCopy}</Notice> : null,
  ].filter(Boolean);
  return list.length ? <div className="notices">{list}</div> : null;
}

/** If a page breaks, you see a calm message instead of an empty screen. Your data is not touched. */
class Boundary extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main id="main" tabIndex={-1} className="page">
        <h1>{T.broken.title}</h1>
        <p>{T.broken.text}</p>
        <a className="btn btn-main" href="#/" onClick={() => this.setState({ broken: false })}>{T.broken.today}</a>
        <button type="button" className="btn btn-line" onClick={() => location.reload()}>{T.broken.reload}</button>
      </main>
    );
  }
}

function Frame() {
  const { unreadable, store, update } = useApp(), { pathname } = useLocation(), now = useNow();
  // What the clock changes by itself while the app is open.
  useEffect(() => { update(lookAfter); }, [now, update]);
  if (unreadable !== null) return <div className="shell"><div className="content"><Recover /></div></div>;
  if (!store.welcomed) return <div className="content"><Welcome /></div>;
  const playing = pathname === '/do'; // nothing around an exercise: no menu
  return (
    <div className={playing ? '' : 'shell'}>
      <button type="button" className="skip-link" onClick={() => document.getElementById('main')?.focus()}>{T.top.skip}</button>
      <div className="content">
        <Notices />
        <Boundary key={pathname}>
          <BadDayGuard>
            <Routes>
              <Route path="/" element={<Today />} />
              <Route path="/exercises" element={<Exercises />} />
              <Route path="/exercise/:id" element={<ExercisePage />} />
              <Route path="/path/:id" element={<PathPage />} />
              <Route path="/do" element={<Play />} />
              <Route path="/hour" element={<HourPage />} />
              <Route path="/next" element={<Next />} />
              <Route path="/enough" element={<Enough />} />
              <Route path="/bad-day" element={<BadDay />} />
              <Route path="/helps" element={<Helps />} />
              <Route path="/my-sentences" element={<MySentences />} />
              <Route path="/read" element={<ReadingList />} />
              <Route path="/read/:id" element={<ReadingPage />} />
              <Route path="/entries" element={<Entries />} />
              <Route path="/entry/:id" element={<EntryPage />} />
              <Route path="/memory/:id" element={<MemoryPage />} />
              <Route path="/which-memory" element={<WhichMemory />} />
              <Route path="/changes" element={<Changes />} />
              <Route path="/look-back" element={<LookBack />} />
              <Route path="/signs" element={<EditSigns />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/news" element={<News />} />
              <Route path="/about" element={<About />} />
              <Route path="/app-notes" element={<AppNotesPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BadDayGuard>
        </Boundary>
      </div>
      {playing ? null : <Menu badDay={!!badDayNow(store, now)} />}
      <NotesButton />
    </div>
  );
}

export default function App() {
  return <HashRouter><Frame /></HashRouter>;
}
