// Writes docs/APP_TEXTS.md: every text a person can see in the app, page by page, each with its place in the code.
// The language review (step 07B) reads this file. It is made again by every "npm run check", so it is never out of date.
import { mkdirSync, writeFileSync } from 'node:fs';
import app from '../app.config.json';
import pkg from '../package.json';
import { ABOUT } from '../src/content/about';
import { EXERCISES, exerciseById } from '../src/content/exercises';
import { MAIN, MEASURES } from '../src/content/measures';
import { BAD_DAY, PATHS, QUIET, STAGE_ORDER } from '../src/content/paths';
import { READING } from '../src/content/reading';
import { SIGNS, SMALL_SIGNS } from '../src/content/signs';
import { T, WHERE, count, fill } from '../src/content/texts';
import type { Ask, Offer, Step } from '../src/content/types';
import versions from '../src/content/versions.json';
import list from '../src/content/word-list.json';

/** The first line of the project files keeps the old short name, so that the helper program finds them. It stands nowhere in the app. */
const PROJECT = 'slander-immunisation';
const version = pkg.version.replace(/^(\d+\.\d+)\.0$/, '$1');
const out: string[] = [];
let n = 0;
const cell = (s: string) => s.replaceAll('|', '/').replace(/\s*\n\s*/g, ' ');
const row = (id: string, text: string, filled = '') => { n++; out.push(`| \`${id}\` | ${cell(text)} | ${cell(filled)} |`); };
const head = (title: string) => out.push('', `## ${title}`, '', '| Where in the code | On screen | With real values |', '|---|---|---|');

// Real values for the {brackets}, so a reviewer reads finished sentences.
const REAL: Record<string, string | number> = {
  n: 5, all: 8, version: '1.1', date: '8 January', part: 3, parts: 5, app: app.name, done: 2, before: 7, after: 4, measure: MAIN.name, path: PATHS[0].title,
  title: 'The summer party', third: 'third', name: 'Seneca', answer: 'I see it differently.', when: 'they ask me about it', i: 'say "I see it differently"',
  list: `${count(T.changes.better, 4)}, ${count(T.changes.worse, 1)}`,
};
const real = (path: string) => ({
  ...REAL,
  time: path.startsWith('T.steps.left') ? '4:05' : path.startsWith('T.today') ? '18:40' : count(T.exercises.minutes, 30),
  day: path === 'T.questions.onceMore' ? 'Yesterday' : path === 'T.days.on' ? 'Monday' : 'on Monday',
  ...(path.startsWith('T.notices') || path.startsWith('T.settings') ? { date: 'Saturday 12 December' } : {}),
});

head('The name of the app, and what stands under it when you install it');
row('app.config.json name', app.name); row('app.config.json shortName', app.shortName); row('app.config.json description', app.description);

const walk = (path: string, v: unknown): void => {
  if (typeof v === 'string') { const f = fill(v, real(path)); row(path, v, f === v ? '' : f); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(`${path}[${i}]`, x)); return; }
  for (const [k, x] of Object.entries(v as object)) walk(`${path}.${k}`, x);
};
for (const key of Object.keys(T) as (keyof typeof T)[]) { head(WHERE[key]); walk(`T.${key}`, T[key]); }

head('Questions with numbers');
for (const m of MEASURES) {
  row(`measures.${m.id}.ask`, m.ask); row(`measures.${m.id}.low`, `0 = ${m.low}`); row(`measures.${m.id}.high`, `10 = ${m.high}`);
  row(`measures.${m.id}.name`, m.name, fill(m.when === 'exercise' ? T.rating.beforeAfter : T.rating.line, { measure: m.name, before: 7, after: 4, n: 6 }));
}

head('Signs of change');
for (const s of [...SIGNS, ...SMALL_SIGNS]) { row(`signs.${s.id}`, s.text); if (s.below) row(`signs.${s.id}.below`, s.below); }

/** An exercise that is offered: "If your body is tense: Slow breathing" */
const offers = (id: string, some: Offer[]) => some.forEach((o, i) => row(`${id}[${i}].when`, o.when, `${o.later ? `${T.next.later} ` : ''}${o.when}: ${exerciseById(o.id)?.title ?? o.id}`));
head('For bad days: the eight quiet exercises');
offers('BAD_DAY.always', BAD_DAY.always); offers('BAD_DAY.moments', BAD_DAY.moments); offers('QUIET', QUIET);

for (const p of PATHS) {
  const id = `paths.${p.id}`;
  head(`Path: ${p.title}`);
  row(`${id}.title`, p.title); row(`${id}.line`, p.line); row(`${id}.top`, p.top);
  p.parts.forEach((x, i) => { row(`${id}.parts[${i}].title`, x.title); row(`${id}.parts[${i}].why`, x.why); offers(`${id}.parts[${i}].choose`, x.choose); if (x.after) row(`${id}.parts[${i}].after`, x.after.text); });
}

const asks = (id: string, ask: Ask) => (typeof ask === 'string' ? row(id, ask) : ask.forEach((a, i) => row(`${id}[${i}]`, typeof a === 'string' ? a : a.text, i === 0 ? '(the app shows a different one each time)' : typeof a === 'string' ? '' : '(only with an old memory)')));
const stepTexts = (id: string, s: Step) => {
  if (s.above) row(`${id}.above`, s.above);
  s.shows?.forEach((x, i) => { if (x.label) row(`${id}.shows[${i}].label`, x.label); });
  if ('ask' in s) asks(`${id}.ask`, s.ask);
  if ('hint' in s && s.hint) row(`${id}.hint`, typeof s.hint === 'string' ? s.hint : s.hint.one);
  if ('begins' in s && s.begins) row(`${id}.begins`, `${s.begins} ...`, '(already in the field)');
  switch (s.do) {
    case 'choose': s.options.forEach((o, i) => { row(`${id}.options[${i}]`, o.label); if (o.reply) row(`${id}.options[${i}].reply`, o.reply); }); break;
    case 'pick': case 'stamp': s.options.forEach((o, i) => row(`${id}.options[${i}]`, o)); if (s.do === 'stamp') row(`${id}.reply`, s.reply); break;
    case 'rate': row(`${id}.low`, `0 = ${s.low}`); row(`${id}.high`, `10 = ${s.high}`); if (s.reply) row(`${id}.reply`, s.reply); break;
    case 'breathe': s.words.forEach((w, i) => row(`${id}.words[${i}]`, w, i === 0 ? '(the app shows a different one each time)' : '')); break;
    case 'timer': { let at = 0; s.say.forEach((x, i) => { if (x.round) row(`${id}.say[${i}].round`, fill(T.steps.round, { n: x.round })); if (typeof x.text === 'string') row(`${id}.say[${i}]`, x.text, `after ${at} seconds, for ${x.s}`); else asks(`${id}.say[${i}]`, x.text); at += x.s; }); break; }
    case 'plan': s.fields.forEach((f) => { row(`${id}.${f.id}.label`, f.label); if (f.begins) row(`${id}.${f.id}.begins`, `${f.begins} ...`, '(in front of the field)'); if (f.example) asks(`${id}.${f.id}.example`, f.example); }); break;
    case 'outside': if (s.question) row(`${id}.question`, s.question, '(on another day)'); break;
    default: break;
  }
  if (s.below) row(`${id}.below`, s.below);
  if (s.button) row(`${id}.button`, s.button);
  if (s.end) row(`${id}.end`, s.end, '(at the end, above the number)');
};
for (const stage of STAGE_ORDER) for (const e of EXERCISES.filter((x) => x.stage === stage)) {
  const id = `exercises.${e.id}`;
  head(`Exercise: ${e.title} (${e.time ?? `about ${e.minutes} minutes`}${e.deep ? `, ${T.exercises.deep}` : ''}${e.experiment ? `, ${T.exercises.experiment}` : ''})`);
  row(`${id}.title`, e.title); row(`${id}.line`, e.line); if (e.time) row(`${id}.time`, e.time); row(`${id}.aim`, e.aim);
  if (e.before) row(`${id}.before`, e.before);
  if (e.ifHard) row(`${id}.ifHard`, e.ifHard, '(shown before you start, and when you stop because it is too much)');
  e.why.forEach((w, i) => row(`${id}.why[${i}]`, w));
  e.steps.forEach((s) => stepTexts(`${id}.${s.id}`, s));
  if (e.nextMemory) offers(`${id}.nextMemory`, e.nextMemory);
  offers(`${id}.next`, e.next);
}

head('Texts to read');
for (const r of READING) {
  const id = `reading.${r.id}`;
  if ('quote' in r) { row(`${id}.quote`, r.quote); if (r.words) row(`${id}.words`, r.words); row(`${id}.from`, r.from); row(`${id}.by`, r.by, fill(T.reading.fewLines, { name: r.by })); }
  else { row(`${id}.title`, r.title); r.text.forEach((p, i) => row(`${id}.text[${i}]`, typeof p === 'string' ? p : `${p.name} ${p.text}`)); }
}

head('About this app');
ABOUT.forEach((a, i) => { row(`about[${i}].heading`, a.heading); a.text?.forEach((t, k) => row(`about[${i}].text[${k}]`, t)); a.list?.forEach((t, k) => row(`about[${i}].list[${k}]`, t)); });

head("What's new");
versions.forEach((v, i) => { row(`versions[${i}].title`, `${v.version}: ${v.title}`); v.points.forEach((p, k) => row(`versions[${i}].points[${k}]`, p)); });

out.push('', '## Words that were already decided', '', 'These are the owner\'s choices (src/content/word-list.json). A test stops the words in the last column from coming back. The others in "Not" have their place somewhere, for example in the texts to read.', '', '| Use | Not | Why | Stopped by the test |', '|---|---|---|---|');
for (const w of list) out.push(`| ${cell(w.use)} | ${cell(w.not)} | ${cell(w.why)} | ${cell(w.stop.join(', '))} |`);

const top = [
  `Project: ${PROJECT} | Step: 05 | App version: ${version} | Made by: npm run texts`, '',
  `# Every text in ${app.name}, version ${version}`, '',
  `${n} texts, in the order people meet them. The first column says where the text is in the code (T = src/content/texts.ts; the others are files with the same name in src/content/). {Words in brackets} are filled in by the app; the third column shows the finished sentence.`,
];
mkdirSync(new URL('../docs/', import.meta.url), { recursive: true }); // an app can come without this folder
writeFileSync(new URL('../docs/APP_TEXTS.md', import.meta.url), [...top, ...out, ''].join('\n'));
console.log(`docs/APP_TEXTS.md: ${n} texts, version ${version}.`);
