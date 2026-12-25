// The content: enough exercises, enough different kinds, paths with a real choice, care with deep exercises, the version number, and all words in src/content.
// These tests protect what the owner asked for. If one fails, change the content, not the test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import app from '../app.config.json';
import pkg from '../package.json';
import { ABOUT, ABOUT_READ } from '../src/content/about';
import { EXERCISES, exerciseById } from '../src/content/exercises';
import { MEASURES } from '../src/content/measures';
import { BAD_DAY, FOR_THE_BODY, PATHS, QUIET, SOMETHING_FROM_NOW, ABOUT_TODAY_PATH, STAGE_ORDER, pathById } from '../src/content/paths';
import { LOOK_BACK_READ, READING, readingById } from '../src/content/reading';
import { SIGNS, SMALL_SIGNS } from '../src/content/signs';
import { T } from '../src/content/texts';
import type { Ask, Exercise, Step } from '../src/content/types';
import versions from '../src/content/versions.json';
import list from '../src/content/word-list.json';
import { isNewer, shortVersion } from '../src/config';
import { measuresFor } from '../src/engine/exercise';
import { isForBody } from '../src/engine/next';

const root = fileURLToPath(new URL('..', import.meta.url));
const versionsOf = (a: Ask): string[] => (typeof a === 'string' ? [a] : a.map((v) => (typeof v === 'string' ? v : v.text)));
const seconds = (e: Exercise, id: string): number => { const s = e.steps.find((x) => x.id === id); return s?.do === 'timer' ? s.say.reduce((n, x) => n + x.s, 0) : 0; };

test('enough exercises, and enough different kinds (app.config.json, "atLeast")', () => {
  const kinds = new Set(EXERCISES.map((e) => e.kind));
  assert.ok(EXERCISES.length >= app.atLeast.exercises, `${EXERCISES.length} exercises, the plan wants at least ${app.atLeast.exercises}`);
  assert.ok(kinds.size >= app.atLeast.kinds, `${kinds.size} kinds, the plan wants at least ${app.atLeast.kinds}`);
  for (const k of kinds) {
    const share = EXERCISES.filter((e) => e.kind === k).length / EXERCISES.length;
    assert.ok(share <= 0.4, `too many exercises of the kind "${k}" (${Math.round(share * 100)} percent)`);
  }
});

test('no example is left from the starter app', () => {
  const all = JSON.stringify([EXERCISES, PATHS, SIGNS, ABOUT]);
  for (const x of ['fact-guess-feeling', 'inner-critic', 'after-a-bad-moment', 'I think about it less often.', 'This is my own place to try exercises']) assert.ok(!all.includes(x), x);
});

test('the same name everywhere: app.config.json, wrangler.jsonc and package.json', () => {
  assert.match(app.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.equal(readFileSync(join(root, 'wrangler.jsonc'), 'utf8').match(/"name":\s*"([^"]+)"/)?.[1], app.slug, 'wrangler.jsonc');
  assert.equal(pkg.name, `${app.slug}-app`, 'package.json');
  assert.ok(app.address.startsWith(`https://${app.slug}.`), 'the address belongs to the slug');
});

test('the version number is the same in package.json and in What\'s new, and every version says what changed', () => {
  assert.equal(versions[0].version, shortVersion(pkg.version), 'use: npm run new-version -- "Title" "What changed"');
  versions.forEach((v, i) => {
    assert.match(v.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(v.title && v.points.length > 0, `version ${v.version} does not say what changed`);
    if (i > 0) assert.ok(isNewer(versions[i - 1].version, v.version), 'newest first');
  });
});

test('every exercise is complete and its parts fit together', () => {
  const ids = EXERCISES.map((e) => e.id), signs = new Set(SIGNS.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length, 'two exercises have the same id');
  for (const e of EXERCISES) {
    const where = `exercise ${e.id}`;
    assert.match(e.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, where);
    assert.ok(e.title && e.line && e.aim && e.why.length && e.steps.length, `${where}: something is empty`);
    assert.ok(e.minutes > 0 && e.minutes <= 60, `${where}: minutes`);
    assert.ok(e.signs.length > 0 && e.signs.every((s) => signs.has(s)), `${where}: every exercise helps with at least one sign`);
    for (const m of e.measures ?? []) assert.ok(MEASURES.some((x) => x.id === m), `${where}: question "${m}" does not exist`);
    for (const r of e.read ?? []) assert.ok(readingById(r), `${where}: there is no text "${r}"`);
    const seen = new Map<string, Step>();
    for (const s of e.steps) {
      const twin = seen.get(s.id);
      // The same step can stand there several times, each after another answer to the same question.
      const only = (x: Step) => x.if?.find((c) => typeof c === 'object' && 'is' in c) as { step: string; is: string } | undefined;
      assert.ok(!twin || (only(twin)?.step === only(s)?.step && only(twin)?.is !== only(s)?.is), `${where}: two steps are called "${s.id}"`);
      for (const c of s.if ?? []) if (typeof c === 'object') {
        const from = seen.get(c.step.split('/')[0]);
        assert.ok(from, `${where}: "${c.step}" has to come before the step that needs it`);
        if ('is' in c && from?.do === 'choose') assert.ok(e.steps.some((x) => x.id === c.step && x.do === 'choose' && x.options.some((o) => o.label === c.is)), `${where}: "${c.is}" is not an answer to "${c.step}"`);
      }
      for (const f of [...(s.shows ?? []).flatMap((x) => x.from), ...('fill' in s ? s.fill ?? [] : [])]) {
        const [a, b] = f.split('/');
        if (a === 'memory' || a === 'my-sentences') continue;
        if (!b || a === 'plan') assert.ok(seen.has(a), `${where}: "${f}" has to come before the step that shows it`);
        else assert.ok(exerciseById(a)?.steps.some((x) => x.id === b), `${where}: there is no answer "${f}"`);
      }
      if (s.do === 'timer') { assert.ok(s.say.length > 0 && s.say.every((x) => x.s >= 5), `${where}: every sentence needs some seconds`); if (s.again) assert.ok(seen.has(s.again)); }
      if (s.do === 'choose') { assert.ok(s.options.length >= 2 || s.own, `${where}: a choice needs two options`); for (const o of s.options) if (o.start) assert.ok(exerciseById(o.start), `${where}: "${o.start}"`); }
      if (s.do === 'again') assert.ok(seen.has(s.of), `${where}: there is no step "${s.of}"`);
      if ('ask' in s && Array.isArray(s.ask)) assert.ok(s.ask.length >= 2, `${where}: one version of a question needs no list`);
      seen.set(s.id, s);
    }
    assert.ok(measuresFor(e).length <= 1, `${where}: one question before and after is enough`);
  }
  assert.equal(new Set(MEASURES.map((m) => m.id)).size, MEASURES.length);
  assert.equal(SIGNS.length + SMALL_SIGNS.length, 8);
  // The numbers from the plan
  assert.equal(EXERCISES.length, 33);
  assert.deepEqual(EXERCISES.filter((e) => e.deep).map((e) => e.id), ['whose-eyes', 'what-they-owe', 'another-ending', 'weeks-later', 'place-i-avoid']);
  assert.deepEqual(EXERCISES.filter((e) => e.experiment).map((e) => e.id), ['what-they-owe', 'short-answer', 'everyone-goes-quiet']);
  assert.ok(EXERCISES.filter((e) => e.steps.some((s) => versionsOf('ask' in s ? s.ask : '').length > 2 || (s.do === 'timer' && s.say.some((x) => Array.isArray(x.text))))).length >= 25, 'most exercises ask something else each time');
  assert.deepEqual(EXERCISES.filter((e) => e.steps.some((s) => s.do === 'write' && s.size === 'large')).map((e) => e.id), ['answer-harsh-voice'], 'only one exercise has a large field');
});

test('words that the app reads again: they count what happened, so the content and the app have to say the same', () => {
  const carried = exerciseById('short-answer')!.steps.find((s) => s.id === 'carried-on')!;
  assert.ok(carried.do === 'choose' && carried.options[0].label === T.questions.yes, '"Did you carry on?": the first answer is the Yes of the app');
  assert.ok(exerciseById('what-brought-it-back')!.steps.some((s) => s.do === 'choose' && s.options.some((o) => o.elsewhere)));
});

test('the guided times are as long as the plan says', () => {
  const long = (id: string, step: string) => seconds(exerciseById(id)!, step);
  assert.equal(long('another-ending', 'rounds') + 2 * 15, 18 * 60, 'three rounds with three sentences of my own');
  assert.deepEqual([long('across-the-street', 'street'), long('list-for-tomorrow', 'writing'), long('good-moment', 'inside'), long('everyone-goes-quiet', 'quiet'), long('everyone-goes-quiet', 'again')], [300, 300, 125, 40, 80]);
  assert.ok(Math.abs(long('relax-muscles', 'muscles') - 600) <= 45, `about ten minutes, not ${long('relax-muscles', 'muscles')} seconds`);
  for (const id of ['whose-eyes', 'what-they-owe', 'another-ending', 'weeks-later']) assert.equal(long(id, 'back'), 60, `${id} ends with "Back to today"`);
});

// ---- what follows what, and much more good than harm

test('paths: enough of them, everything on them exists, and most parts leave a real choice', () => {
  assert.ok(PATHS.length >= app.atLeast.paths, `${PATHS.length} paths, the plan wants at least ${app.atLeast.paths}`);
  assert.equal(new Set(PATHS.map((p) => p.id)).size, PATHS.length, 'two paths have the same id');
  for (const p of PATHS) {
    const where = `path ${p.id}`, ids = p.parts.flatMap((x) => x.choose.map((o) => o.id));
    assert.match(p.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, where);
    assert.ok(p.title && p.line && p.top, `${where}: something is empty`);
    assert.ok(p.parts.length >= 3 && p.parts.length <= 7, `${where}: three to seven parts are easy to follow, not ${p.parts.length}`);
    assert.equal(new Set(ids).size, ids.length, `${where}: an exercise is in two parts`);
    p.parts.forEach((x, i) => {
      assert.ok(x.title && x.why, `${where}, part ${i + 1}: something is empty`);
      assert.ok(x.choose.length >= 1 && x.choose.length <= 3, `${where}, part ${i + 1}: one to three exercises to choose from`);
      for (const o of x.choose) { assert.ok(exerciseById(o.id), `${where}, part ${i + 1}: there is no exercise "${o.id}"`); assert.ok(o.when, `${where}, part ${i + 1}: say who should take "${o.id}"`); }
    });
    assert.ok(p.parts.filter((x) => x.choose.length > 1).length * 2 >= p.parts.length, `${where}: at least half of the parts need two or three exercises to choose from`);
  }
  const on = new Set(PATHS.flatMap((p) => p.parts.flatMap((x) => x.choose.map((o) => o.id))));
  assert.deepEqual(EXERCISES.filter((e) => !on.has(e.id)).map((e) => e.id), [], 'every exercise stands on a path, so it is in the list');
  assert.ok(exerciseById(SOMETHING_FROM_NOW.exercise) && pathById(SOMETHING_FROM_NOW.path) && pathById(ABOUT_TODAY_PATH));
});

test('deep exercises: a way out is written down, they have their place, and nobody ends or begins with one', () => {
  const chosen = new Set([...PATHS.flatMap((p) => p.parts.flatMap((x) => x.choose)), ...EXERCISES.flatMap((e) => [...e.next, ...(e.nextMemory ?? [])])].map((o) => o.id));
  for (const e of EXERCISES.filter((x) => x.deep)) {
    assert.ok(e.ifHard, `exercise ${e.id}: "ifHard" has to say what to do if it gets too much`);
    assert.ok(!e.badDay, `exercise ${e.id}: a deep exercise is not for bad days`);
    assert.ok(!e.anytime, `exercise ${e.id}: a deep exercise is never offered by chance`);
    assert.ok(chosen.has(e.id), `exercise ${e.id}: put it on a path, or into "next" of another exercise`);
  }
  for (const p of PATHS) {
    const deep = p.parts.map((x) => x.choose.map((o) => !!exerciseById(o.id)?.deep)), where = `path ${p.id}`;
    assert.ok(!deep[0].every(Boolean), `${where}: the first part needs something that is not deep`);
    assert.ok(!deep[deep.length - 1].some(Boolean), `${where}: the last part must not go deep. End with something calm, kind or practical`);
    deep.forEach((d, i) => {
      if (!d.some(Boolean)) return;
      assert.ok(!deep[i + 1].every(Boolean), `${where}: after part ${i + 1} there has to be something that is not deep`);
      assert.ok(p.parts[i + 1].choose.some((o) => isForBody(exerciseById(o.id)!)), `${where}: after part ${i + 1}, which goes deep, the next part needs something for the body`);
    });
  }
});

test('bad days: eight quiet exercises without old memories and harsh words; and something for every stage', () => {
  const eight = [...BAD_DAY.always, ...BAD_DAY.moments].map((o) => o.id);
  assert.deepEqual(EXERCISES.filter((e) => e.badDay).map((e) => e.id).sort(), [...eight].sort());
  assert.deepEqual([BAD_DAY.always.length, BAD_DAY.moments.length], [6, 2]);
  for (const o of [...QUIET, ...FOR_THE_BODY]) assert.ok(exerciseById(o.id)?.badDay);
  for (const id of eight) {
    const e = exerciseById(id)!;
    assert.ok(e.memory === undefined || e.memory === 'known', `${id} must never ask for an old memory`);
    assert.ok(!e.steps.some((s) => s.do === 'practise' || s.shows?.some((x) => x.from.some((f) => f.includes('/')))), `${id} must not show anything I wrote elsewhere`);
  }
  for (const s of STAGE_ORDER) assert.ok(EXERCISES.some((e) => e.stage === s && e.anytime), `no exercise that fits at any time for the stage "${s}"`);
  for (const e of EXERCISES) for (const o of [...e.next, ...(e.nextMemory ?? [])]) {
    assert.ok(exerciseById(o.id) && o.id !== e.id, `exercise ${e.id}: "next" names "${o.id}"`);
    assert.ok(o.when, `exercise ${e.id}: say who should take "${o.id}" next`);
  }
  for (const e of EXERCISES) assert.ok(e.next.length >= 2 && e.next.length <= 3, `exercise ${e.id}: two or three in "next"`);
});

test('texts to read: 12 short texts and 21 passages, each one has its place, and none is a step', () => {
  const passages = READING.filter((r) => 'quote' in r);
  assert.deepEqual([READING.length - passages.length, passages.length], [12, 21]);
  assert.equal(new Set(READING.map((r) => r.id)).size, READING.length);
  const linked = new Set([...EXERCISES.flatMap((e) => e.read ?? []), ...ABOUT_READ, ...LOOK_BACK_READ]);
  assert.deepEqual(READING.filter((r) => !linked.has(r.id)).map((r) => r.id), [], 'every text goes with something');
  for (const r of passages) if (/Horney|Klein/.test(r.by)) assert.ok(r.quote.split(' ').length <= 40, `${r.id}: passages under copyright stay short`);
});

// ---- all words are in src/content

function files(dir: string, end: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name), end) : e.name.endsWith(end) ? [join(dir, e.name)] : []));
}
const tsxFiles = (dir: string) => files(dir, '.tsx');

test('no visible text is written directly in the code of a page', () => {
  const found: string[] = [];
  const SEEN = new Set(['aria-label', 'title', 'placeholder', 'alt', 'label']);
  const hasWords = (s: string) => /\p{L}{2,}/u.test(s);
  for (const file of tsxFiles(join(root, 'src'))) {
    const src = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const report = (n: ts.Node, text: string) => found.push(`${file.slice(root.length)}:${src.getLineAndCharacterOfPosition(n.getStart()).line + 1}: ${text.trim()}`);
    const visit = (n: ts.Node): void => {
      if (ts.isJsxText(n) && hasWords(n.text)) report(n, n.text);
      if (ts.isJsxAttribute(n) && SEEN.has(n.name.getText()) && n.initializer && ts.isStringLiteral(n.initializer) && hasWords(n.initializer.text)) report(n, n.initializer.text);
      // a plain string as a child: <p>{'Hello there'}</p> or <p>{ok ? 'Yes' : 'No'}</p>
      if (ts.isJsxExpression(n) && n.expression && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent))) {
        const inside = (x: ts.Expression): void => {
          if (ts.isStringLiteral(x) && hasWords(x.text)) report(x, x.text);
          else if (ts.isConditionalExpression(x)) { inside(x.whenTrue); inside(x.whenFalse); }
          else if (ts.isBinaryExpression(x)) { inside(x.left); inside(x.right); }
          else if (ts.isParenthesizedExpression(x)) inside(x.expression);
        };
        inside(n.expression);
      }
      ts.forEachChild(n, visit);
    };
    visit(src);
  }
  assert.deepEqual(found, [], 'move these words to src/content/texts.ts');
});

test('words the owner has rejected do not come back (src/content/word-list.json)', () => {
  const all: string[] = [];
  const collect = (v: unknown): void => { if (typeof v === 'string') all.push(v); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!['id', 'from', 'step', 'if', 'do', 'kind', 'stage', 'read', 'signs'].includes(k)) collect(x); };
  // The texts to read may use the words of the approaches; everything else may not.
  collect(T); collect(EXERCISES); collect(PATHS); collect(BAD_DAY); collect(MEASURES); collect(SIGNS); collect(SMALL_SIGNS); collect(ABOUT); collect([app.name, app.description, versions]);
  for (const w of list) for (const word of w.stop) {
    assert.ok(w.not.includes(word), `"${word}" is not in the list of the owner`);
    const no = new RegExp(`(^|[^\\p{L}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}])`, 'iu');
    assert.deepEqual(all.filter((t) => no.test(t)), [], `use "${w.use}" instead of "${word}"`);
  }
});

test('the old short name and labels for people stand nowhere in the app', () => {
  const code = [...files(join(root, 'src'), '.ts'), ...tsxFiles(join(root, 'src')), ...files(join(root, 'src'), '.css')].filter((f) => !f.endsWith('word-list.json')).map((f) => readFileSync(f, 'utf8')).join('\n')
    + ['index.html', 'app.config.json', 'vite.config.ts', 'wrangler.jsonc', 'package.json'].map((f) => readFileSync(join(root, f), 'utf8')).join('\n');
  for (const no of ['slander', 'psychopath', 'narcissis']) assert.ok(!code.toLowerCase().includes(no), `"${no}" must not stand in the app`);
  assert.ok(!code.includes("import list from './word-list.json'"), 'the word list stays out of the app');
});

test('no text is left that nobody sees', () => {
  const code = [...tsxFiles(join(root, 'src')), ...files(join(root, 'src'), '.ts')].filter((f) => !f.endsWith('content/texts.ts')).map((f) => readFileSync(f, 'utf8')).join('\n');
  const unused: string[] = [];
  // Some pages give a group a short name: const M = T.memories
  const short = new Map<string, Set<string>>();
  for (const m of code.matchAll(/\b([A-Z]) = T\.(\w+)/g)) short.set(m[2], (short.get(m[2]) ?? new Set()).add(m[1]));
  for (const [group, texts] of Object.entries(T)) {
    if (group === 'stages') continue; // used as a whole
    const names = [`T\\.${group}`, ...(short.get(group) ?? [])].join('|');
    for (const key of Object.keys(texts)) if (!new RegExp(`(^|[^\\w.])(${names})\\.${key}\\b`).test(code)) unused.push(`T.${group}.${key}`);
  }
  assert.deepEqual(unused, [], 'delete these texts, or use them');
});

test('every {word in brackets} in the texts is filled in somewhere in the code', () => {
  const code = [...tsxFiles(join(root, 'src')), ...files(join(root, 'src'), '.ts')].filter((f) => !f.includes('/content/')).map((f) => readFileSync(f, 'utf8')).join('\n');
  const names = new Set([...JSON.stringify(T).matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
  for (const n of names) assert.ok(n === 'n' || new RegExp(`\\b${n}\\b\\s*[:,}]`).test(code), `{${n}} is never filled in`);
});
