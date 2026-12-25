// Settings: colours, text size, data, notes for the next version, and the version of the app.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { APP, VERSION } from '../config';
import { T, count, fill } from '../content/texts';
import versions from '../content/versions.json';
import { markBackup, setSettings } from '../data/actions';
import { backupName, makeBackup, readBackup } from '../data/backup';
import { dayHere, fmtLong } from '../data/dates';
import { forget, mergeStores } from '../data/merge';
import type { Store, TextSize, Theme } from '../data/schema';
import { makeTable, tableName } from '../data/table';
import { badDayNow } from '../engine/badDay';
import { useApp } from '../state/app';
import { useUpdates } from '../state/updates';
import { Btn, Choice, Page, Section, arrowKeys, saveFile } from '../ui/kit';
import { Icon } from '../ui/icons';
import { speak, useVoice } from '../ui/voice';

/** "19 December 2026" */
export const versionDate = (d: string) => `${fmtLong(d).split(' ').slice(1).join(' ')} ${d.slice(0, 4)}`;

function Data() {
  const { store, update } = useApp();
  const file = useRef<HTMLInputElement>(null);
  const [incoming, setIncoming] = useState<Store | null>(null);
  const [message, setMessage] = useState('');
  const [kept, setKept] = useState<boolean | null>(null);
  useEffect(() => { void navigator.storage?.persisted?.().then((k) => { if (k) setKept(true); }); }, []);
  const read = async (f: File | undefined) => {
    if (!f) return;
    const r = readBackup(await f.text(), new Date());
    setIncoming(r.ok ? r.store : null);
    setMessage(r.ok ? '' : r.why === 'newer' ? T.load.newer : fill(T.load.notBackup, { app: APP.name }));
    if (file.current) file.current.value = '';
  };
  const apply = (how: 'add' | 'replace') => {
    if (!incoming) return;
    // What I threw away here does not come back with an older backup.
    update((s) => (how === 'replace' ? forget(incoming, s.thrown) : mergeStores(s, incoming)));
    setIncoming(null);
    setMessage(how === 'replace' ? T.load.replaced : T.load.added);
  };
  return (
    <Section id="data-h" title={T.settings.dataHeading}>
      <p>{T.settings.dataText}</p>
      <div className="row">
        <Btn id="backup" onClick={() => update((s, now) => { const x = markBackup(s, now); saveFile(backupName(now), makeBackup(x, now), 'application/json'); return x; })}><Icon name="save" size={20} />{T.settings.backup}</Btn>
        <label className="btn btn-line cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-ring">
          <Icon name="load" size={20} />{T.settings.load}
          <input ref={file} type="file" accept="application/json,.json" className="sr-only" onChange={(e) => void read(e.target.files?.[0])} data-testid="load" />
        </label>
      </div>
      <p className="muted" data-testid="last-backup">{store.lastBackupAt ? fill(T.settings.lastBackup, { date: fmtLong(dayHere(store.lastBackupAt)) }) : T.settings.noBackup}</p>
      {incoming ? (
        <div className="panel-soft" role="alert" data-testid="load-choice">
          <p>{count(T.load.ask, incoming.entries.length)}</p>
          <Btn look="main" onClick={() => apply('add')} id="load-add">{T.load.add}</Btn>
          <Btn onClick={() => apply('replace')} id="load-replace">{T.load.replace}</Btn>
          <Btn look="text" onClick={() => setIncoming(null)}>{T.settings.cancel}</Btn>
        </div>
      ) : null}
      {message ? <p role="status" data-testid="load-message">{message}</p> : null}
      {kept === true ? <p className="muted" role="status">{T.settings.kept}</p> : (
        <>
          <Btn look="text" id="keep" onClick={async () => setKept((await navigator.storage?.persist?.()) ?? false)}>{T.settings.keep}</Btn>
          {kept === false ? <p className="muted" role="status">{T.settings.notKept}</p> : null}
        </>
      )}
    </Section>
  );
}

/** The table for LibreOffice, or for an AI. Covered texts stay out, unless I switch it on. */
function Table() {
  const { store, update } = useApp(), S = T.settings;
  return (
    <Section id="table-h" title={S.tableHeading}>
      <Btn id="table" onClick={() => { const now = new Date(); saveFile(tableName(now), makeTable(store), 'text/csv'); }}>{S.table}</Btn>
      <p className="muted">{S.tableHint}</p>
      <Choice id="covered" label={S.tableCovered} value={store.settings.coveredInTable ? 'on' : 'off'} onPick={(v) => update((s) => setSettings(s, { coveredInTable: v === 'on' }))} options={[['on', S.on], ['off', S.off]]} />
      <p className="muted">{S.tableBelow}</p>
    </Section>
  );
}

const NONE = 'none';
/** Only voices of this device. The last choice is no voice at all. */
function VoicePart() {
  const { update } = useApp(), { voice, voices } = useVoice(), S = T.settings;
  return (
    <Section id="voice-h" title={S.voiceHeading}>
      {voices.length ? (
        <>
          <p>{S.voiceText}</p>
          <div className="stack" role="radiogroup" aria-labelledby="voice-h" onKeyDown={arrowKeys}>
            {[...voices.map((v): [string, string] => [v.voiceURI, `${v.name} (${v.lang.replace('_', '-')})`]), [NONE, S.noVoice] as [string, string]].map(([uri, name]) => {
              const on = uri === (voice?.voiceURI ?? NONE);
              return <button key={uri} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className="choice" data-testid="voice"
                onClick={() => update((s) => setSettings(s, uri === NONE ? { readAloud: false } : { voice: uri, readAloud: true }))}>{name}</button>;
            })}
          </div>
          {voice ? <Btn onClick={() => speak(voice, S.trySays)} id="voice-try">{S.tryVoice}</Btn> : null}
        </>
      ) : <p data-testid="voice-none">{S.voiceNone}</p>}
    </Section>
  );
}

function VersionPart() {
  const { look, result, ready, updateNow } = useUpdates();
  const now = versions.find((v) => v.version === VERSION) ?? versions[0];
  const message = result === 'looking' ? T.settings.looking : result === 'newest' ? T.settings.newest : result === 'cannot' ? T.settings.cannotLook
    : result ? fill(T.settings.found, { version: result.found }) : '';
  return (
    <Section id="version-h" title={T.settings.versionHeading}>
      <p className="font-semibold" data-testid="version">{fill(T.settings.version, { version: VERSION, date: versionDate(now.date) })}</p>
      <div className="row">
        <Link className="btn btn-line" to="/news" data-testid="news">{T.settings.whatsNew}</Link>
        <Btn onClick={look} id="look-version">{T.settings.look}</Btn>
      </div>
      <p role="status" data-testid="look-result">{message}</p>
      {ready || (result && typeof result === 'object') ? <Btn look="main" onClick={updateNow} id="update-now">{T.notices.updateNow}</Btn> : null}
      <Link className="btn btn-text self-start" to="/about">{T.settings.about}</Link>
    </Section>
  );
}

export function Settings() {
  const { store, update, deleteAll, notes } = useApp();
  const [sure, setSure] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const s = store.settings, bad = badDayNow(store, new Date());
  const set = (change: Partial<typeof s>) => update((x) => setSettings(x, change));
  return (
    <Page title={T.settings.title} name="settings">
      <Choice<Theme> id="theme" label={T.settings.colours} value={s.theme} onPick={(theme) => set({ theme })} options={[['system', T.settings.asDevice], ['light', T.settings.day], ['dark', T.settings.night]]} />
      <Choice<TextSize> id="text" label={T.settings.textSize} value={s.textSize} onPick={(textSize) => set({ textSize })} options={[['normal', T.settings.normal], ['large', T.settings.large], ['larger', T.settings.larger]]} />
      <Choice id="sound" label={T.settings.sound} value={s.sound ? 'on' : 'off'} onPick={(v) => set({ sound: v === 'on' })} options={[['on', T.settings.on], ['off', T.settings.off]]} />
      <VoicePart />
      <Data />
      <Table />
      <Section id="notes-h" title={T.settings.noteHeading}>
        <p>{T.settings.noteText}</p>
        <Choice id="note-button" label={T.settings.noteButton} value={s.noteButton ? 'on' : 'off'} onPick={(v) => set({ noteButton: v === 'on' })} options={[['on', T.settings.on], ['off', T.settings.off]]} />
        {notes.length && !bad ? <Link className="btn btn-line self-start" to="/app-notes" data-testid="app-notes">{count(T.settings.noteList, notes.length)}</Link> : null}
      </Section>
      <VersionPart />
      <Section id="delete-h" title={T.settings.deleteHeading}>
        {sure ? (
          <div className="panel-soft" role="alert">
            <p>{T.settings.deleteAsk}</p>
            <div className="row"><Btn look="main" onClick={() => { deleteAll(); setSure(false); setDeleted(true); }} id="delete-yes">{T.settings.deleteYes}</Btn><Btn look="text" onClick={() => setSure(false)}>{T.settings.cancel}</Btn></div>
          </div>
        ) : <Btn onClick={() => { setSure(true); setDeleted(false); }} id="delete">{T.settings.delete}</Btn>}
        {deleted ? <p role="status" data-testid="deleted">{T.settings.deleted}</p> : null}
      </Section>
    </Page>
  );
}
