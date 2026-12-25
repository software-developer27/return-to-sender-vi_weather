// Browser checks on the finished app. First: npm run build. Then: CHROME_PATH=/usr/bin/google-chrome npm run e2e
// They go through the app like a person does: on a phone, a tablet and a computer, in day and night colours, on several days.
// The numbers in the names ("check 4") are those of the list "How we know it is done" in the build plan.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { EXERCISES, exerciseById } from '../src/content/exercises';
import { MAIN } from '../src/content/measures';
import { BAD_DAY, PATHS, QUIET } from '../src/content/paths';
import { READING } from '../src/content/reading';
import { SIGNS } from '../src/content/signs';
import { T, fill } from '../src/content/texts';

const json = (p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const app = json('../app.config.json') as { slug: string; name: string };
const version = (json('../package.json') as { version: string }).version.replace(/^(\d+\.\d+)\.0$/, '$1');
const KEY = `${app.slug}/data`, HOME = 'http://localhost:4173/';
type Data = { entries: { exerciseId: string | null; at: string; startedAt: string; finished: boolean; tooMuch: boolean; note: string; memory: string | null; before: Record<string, number | null>; after: Record<string, number | null>; answers: { step: string; value: unknown }[] }[]; memories: { id: string; title: string; state: string; restUntil: string | null }[] } & Record<string, any>;
/** Made-up data, see stores.ts */
const STORES = JSON.parse(execFileSync(process.execPath, ['--import', 'tsx', fileURLToPath(new URL('./stores.ts', import.meta.url))], { encoding: 'utf8', env: { ...process.env, TZ: 'Europe/Ljubljana' } })) as Record<'empty' | 'monday' | 'tuesday' | 'everything' | 'twice' | 'used', Data>;
/** My own words in "everything" that must never be seen where they do not belong. */
const MY_WORDS = ['The summer party', 'The bus stop', 'In the garden', 'M and two others', 'My covered line', 'in the way', 'I came late', 'they were tired', 'My harsh voice line', 'My letter line', 'My mild remark', 'My harsher remark', 'Someone said something', 'My moment line'];

/** Opens the app with this data, at this time. Without a time the clock of the computer counts. */
async function open(page: Page, store: Data | null = STORES.empty, when?: string, to = '#/') {
  if (when) await page.clock.install({ time: new Date(`${when.replace(' ', 'T')}:00+01:00`) });
  if (store) await page.addInitScript(([k, v]) => { if (localStorage.getItem(k) === null) localStorage.setItem(k, v); }, [KEY, JSON.stringify(store)] as const);
  await page.goto('./' + to);
}
/** The phone goes into my pocket, and I take it out again at this time. */
const jump = async (page: Page, when: string) => {
  const look = (state: string) => page.evaluate((v) => { Object.defineProperty(document, 'visibilityState', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); }, state);
  await look('hidden');
  await page.clock.setSystemTime(new Date(`${when.replace(' ', 'T')}:00+01:00`));
  await look('visible');
  await page.waitForTimeout(80);
};
const saved = async (page: Page): Promise<Data> => { await page.waitForTimeout(650); return JSON.parse((await page.evaluate((k) => localStorage.getItem(k), KEY)) ?? 'null'); };
const on = (page: Page, what: 'page' | 'at') => page.locator('main').getAttribute(`data-${what}`);
const isPage = (page: Page, name: string, why?: string) => expect(page.locator('main'), why).toHaveAttribute('data-page', name);
const isAt = (page: Page, step: string) => expect(page.locator('main')).toHaveAttribute('data-at', step);
const start = async (page: Page, id: string) => { await page.goto(`./#/exercise/${id}`); await page.getByTestId('start').click(); await isPage(page, 'play'); };
const number = async (page: Page, n: number) => { await page.getByTestId(`${MAIN.id}-${n}`).click(); await page.getByTestId('next').click(); };
const noSideways = async (page: Page, what: string) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), what).toBeLessThanOrEqual(0);

interface How {
  before?: number; after?: number;
  /** what I write or choose at a step: a text, several lines, or the number of a choice */
  say?: Record<string, string | string[] | number>;
  /** the title of a new memory */
  memory?: string;
  /** stop before this step */
  until?: string;
  /** called on every screen */
  look?: (at: string) => Promise<void>;
}
/** Goes through the open exercise, screen by screen. What I do not name is left empty. Gives back what came up. */
async function through(page: Page, how: How = {}): Promise<string[]> {
  const seen: string[] = [], $ = (id: string) => page.getByTestId(id), see = (id: string) => $(id).first().isVisible();
  const screen = () => page.evaluate(() => { const m = document.querySelector('main'); return `${m?.dataset.page} ${m?.dataset.at} ${m?.querySelector<HTMLElement>('.play-body')?.innerText}`; });
  await isPage(page, 'play');
  for (let i = 0; i < 60; i++) {
    if ((await on(page, 'page')) !== 'play') break;
    const at = (await on(page, 'at'))!;
    if (at === how.until) break;
    seen.push(at);
    await how.look?.(at);
    const was = await screen();
    const words = how.say?.[at];
    if (at === 'before' || at === 'after') {
      const n = how[at];
      if (n === undefined) await $(`${MAIN.id}-skip`).click(); else await number(page, n);
    } else if (at === 'start') {
      if (await see('gate-which')) { if (how.memory && await see('memory-new')) await $('memory-new').click(); else await $('memory').first().click(); }
      else if (await see('m-save-title')) { await $('m-title').fill(how.memory ?? 'A title'); await $('m-save-title').click(); }
      else if (await see('m-save')) {
        if (await see('m-title')) await $('m-title').fill(how.memory ?? 'A title');
        await $('m-place').fill('In the garden'); await $('m-who').fill('M'); await $('m-said').fill('My covered line one'); await $('m-worst').fill('My covered line two'); await $('m-save').click();
      } else {
        const way = ['saved-go', 'good-day-yes', 'about-new', 'start-anyway', 'without', 'sort-again', 'go-on-with', 'remarks-start'];
        for (const w of way) if (await see(w)) { await $(w).click(); break; }
      }
    } else {
      if (await see('guide-stop')) { await $('guide-stop').click(); await expect($('guide-go')).toBeEnabled(); }
      if (typeof words === 'string') { const field = $('write'); await field.focus(); await field.fill(words); }
      if (Array.isArray(words)) for (const [k, w] of words.entries()) { if (!(await see(`line-${k}`))) await $('add-line').click(); await $(`line-${k}`).fill(w); }
      if (typeof words === 'number') for (const x of ['option', 'stamp', 'pick', at]) if (await see(`${x}-${words}`)) { await $(`${x}-${words}`).click(); break; }
      if (await see('practise-stop')) { await $('practise-stop').click(); await $('practise-end').click(); }
      else if (await see('practise-say')) { await $('practise-show').click(); await $('practise-stop').click(); await $('practise-end').click(); }
      else await $('next').click();
    }
    // the next screen, or the end
    await expect.poll(screen, { message: `after "${at}"`, timeout: 4000 }).not.toBe(was);
    await page.waitForTimeout(30);
  }
  return seen;
}
const doIt = async (page: Page, id: string, how?: How) => { await start(page, id); return through(page, how); };

// ---------------------------------------------------------------- what has to be true (the list in the build plan)

test('the first start: two pages, once, and what helps me goes to the page for bad days', async ({ page }) => {
  await open(page, null);
  await isPage(page, 'welcome');
  await expect(page.locator('main svg').first()).toBeVisible();
  await page.getByTestId('welcome-go').click();
  await page.getByTestId('help-0').fill('Go to the river');
  await page.getByTestId('helps-save').click();
  await isPage(page, 'today');
  await saved(page);
  await page.reload();
  await isPage(page, 'today', 'only once');
  await page.getByTestId('bad-day').click();
  await expect(page.getByTestId('help')).toHaveText(['Go to the river']);
});

test('check 1: Today shows the question, five names and "Today is a bad day", and nothing of what I have written', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 08:00');
  await expect(page.getByTestId('five').getByRole('link')).toHaveText(PATHS.map((p) => p.title));
  for (const id of ['bad-day', 'question']) await expect(page.getByTestId(id)).toBeInViewport();
  const words = await page.locator('main').innerText();
  for (const w of MY_WORDS) expect(words, w).not.toContain(w);
  await page.mouse.wheel(0, 600);
  await expect(page.getByTestId('bad-day'), 'it does not move when I scroll').toBeInViewport();
});

test('check 2: two taps lead from Today to the start page of an exercise', async ({ page }) => {
  await open(page);
  for (const p of PATHS) {
    await page.goto('./#/');
    await page.getByTestId(`path-${p.id}`).click();
    await isPage(page, 'path');
    await page.getByTestId(`offer-${p.parts[0].choose[0].id}`).click();
    await isPage(page, 'exercise');
    await expect(page.locator('h1')).toHaveText(exerciseById(p.parts[0].choose[0].id)!.title);
  }
});

test('check 3: I close the app in the middle, carry on later, and my words are still there', async ({ page }) => {
  await open(page);
  await start(page, 'what-exactly');
  await through(page, { before: 4, say: { moment: 'At the shop' }, until: 'exactly' });
  await page.getByTestId('write').fill('Two people stopped talking.');
  await saved(page);
  await page.goto('about:blank');
  await page.goto('./#/');
  await expect(page.getByTestId('carry-on')).toContainText(exerciseById('what-exactly')!.title);
  await page.getByTestId('carry-on').click();
  await expect(page.getByTestId('write')).toHaveValue('Two people stopped talking.');
  await page.getByTestId('back').click();
  await expect(page.getByTestId('write')).toHaveValue('At the shop');
  await through(page, { after: 3 });
  await page.getByTestId('done-read').click();
  await expect(page.locator('main')).toContainText('Two people stopped talking.');
  await page.getByTestId('entry-note').fill('It was one evening.');
  expect((await saved(page)).entries[0].note).toBe('It was one evening.');
  await page.getByTestId('entry-delete').click();
  await page.getByTestId('entry-delete-yes').click();
  await expect(page.getByTestId('entries-none')).toBeVisible();
});

test('checks 4 and 7: path 1 from part 1 to part 5 with a new memory. I write the four lines once, and nothing asks for the same thing again', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 18:00');
  const path = PATHS[0], offer = (id: string) => page.getByTestId(`offer-${id}`);
  const all: string[] = [];
  const go = async (id: string, how: How) => { await offer(id).click(); await page.getByTestId('start').click(); await isPage(page, 'play'); all.push(...await through(page, how)); await isPage(page, 'done', id); };
  await page.getByTestId(`path-${path.id}`).click();
  await go('slow-breathing', { before: 6, after: 5 });
  await go('my-part', { after: 4, memory: 'The summer party', say: { sentence: 'It says that I am in the way', mine: 'I came late', theirs: 'Perhaps they were tired', 'made-up': 'That everyone waited', 'still-to-do': 0, stamp: 0, stays: 'What stays with me is a good evening' }, look: async (at) => {
    if (at === 'sentence') { await expect(page.getByTestId('covered')).toBeVisible(); await page.getByTestId('covered').getByRole('button').click(); await expect(page.getByTestId('shown')).toContainText('My covered line one'); }
    if (at === 'stamp') await expect(page.getByTestId('envelope')).toContainText('they were tired');
    if (at === 'stays') await expect(page.getByTestId('stamped')).toHaveCount(0);
  } });
  await expect(page.getByTestId('good-place'), 'after part 2 the app suggests to stop').toBeVisible();
  await page.getByTestId('go-on-part').click();
  await go('another-ending', { after: 4, say: { 'know-now': ['I am not alone now.'], calm: 0 }, look: async (at) => {
    if (at === 'sentence') { await page.getByTestId('covered-field').getByRole('button').click(); await expect(page.getByTestId('write')).toHaveValue('It says that I am in the way'); }
    if (at === 'know-now') for (const x of ['I came late', 'Perhaps they were tired', 'That everyone waited', 'What stays with me is a good evening']) await expect(page.getByTestId('shown')).toContainText(x);
  } });
  await expect(page.getByTestId('offer-easy-walk')).toBeVisible();
  await go('work-with-hands', { after: 3, say: { 'which-job': 0 } });
  await go('three-sentences', { after: 2, say: { 'what-happened': 'A party.', 'how-it-was': 'Hard.', 'went-on': 'I moved on.' } });
  await expect(page.getByTestId('path-over')).toBeVisible();
  expect(all.filter((x) => x === 'before'), 'the number was asked once').toHaveLength(1);
  await page.getByTestId('enough').click();
  for (const id of ['slow-breathing', 'my-part', 'another-ending', 'work-with-hands', 'three-sentences']) await expect(page.locator('main')).toContainText(exerciseById(id)!.title);
  await expect(page.getByTestId('whole'), 'the first and the last number').toHaveText(fill(T.enough.whole, { measure: MAIN.name, before: 6, after: 2 }));
  await page.getByTestId('keep').fill('It was one evening.');
  await page.getByTestId('keep-bad-days').click();
  await page.getByTestId('enough-finish').click();
  await isPage(page, 'today');
  const s = await saved(page);
  expect(s.memories).toHaveLength(1);
  expect(s.memories[0]).toMatchObject({ title: 'The summer party', state: 'told', said: 'My covered line one' });
  expect(s.helps.map((h: { text: string }) => h.text)).toEqual(['It was one evening.']);
});

test('check 5: the number after one exercise counts before the next, for ten minutes', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 18:00');
  await doIt(page, 'slow-breathing', { before: 6, after: 4 });
  await jump(page, '2027-01-04 18:09');
  await start(page, 'what-exactly');
  await isAt(page, 'moment');
  await page.getByTestId('stop').click();
  await jump(page, '2027-01-04 18:12');
  await start(page, 'who-really-knows');
  await isAt(page, 'before');
});

test('check 6: on path 3 the sentence goes along, on path 4 my answer is offered twice', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 18:00');
  await page.goto('./#/path/just-heard');
  await page.getByTestId('way-who-really-knows').click();
  await page.getByTestId('start').click();
  await through(page, { before: 4, after: 4, say: { what: 'They say that I left early' } });
  await page.getByTestId('offer-my-part').click();
  await page.getByTestId('start').click();
  await isAt(page, 'sentence');
  await page.getByTestId('covered').getByRole('button').click();
  await expect(page.getByTestId('shown')).toContainText('They say that I left early');
  await page.getByTestId('stop').click();

  await page.goto('./#/path/ready-next-time');
  await page.getByTestId('offer-short-answer').click();
  await page.getByTestId('start').click();
  await through(page, { before: 4, after: 4, say: { 'for-what': 1, which: 1 }, look: async (at) => { if (at === 'answer') await expect(page.getByTestId('write')).not.toHaveValue(''); } });
  const answer = (await saved(page)).entries.at(-1)!.answers.find((a) => a.step === 'answer')!.value as string;
  await page.getByTestId('offer-small-doses').click();
  await page.getByTestId('start').click();
  await through(page, { after: 4, say: { remarks: ['My mild remark', 'My harsher remark', 'My harshest remark'] }, look: async (at) => { if (at === 'answers') await expect(page.getByTestId('answer-0')).toHaveValue(answer); } });
  await page.getByTestId('offer-when-i-see-them').click();
  await page.getByTestId('start').click();
  await page.getByTestId('fill').first().click();
  await expect(page.getByTestId('fill').first()).toContainText(answer);
});

test('check 8: after an exercise that goes deep, something for the body comes first', async ({ page }) => {
  await open(page, { ...STORES.monday, pathNow: null }, '2027-01-05 18:00');
  await start(page, 'another-ending');
  expect(await through(page, { before: 4, after: 4 })).toContain('back');
  for (const o of ['easy-walk', 'work-with-hands']) await expect(page.getByTestId('for-the-body').getByTestId(`offer-${o}`)).toBeVisible();
  await expect(page.getByTestId('for-another-day')).toContainText(exerciseById('three-sentences')!.title);
});

test('checks 9 and 10: an 8 opens the page for bad days. My words cannot be reached there, and they all come back', async ({ page }) => {
  test.setTimeout(120_000);
  await open(page, STORES.everything, '2027-01-07 18:00');
  await start(page, 'my-part');
  await number(page, 8);
  await isPage(page, 'bad-day', 'the exercise does not start');
  await expect(page.getByTestId('why')).toHaveText(T.badDay.fromNumber);
  await expect(page.locator('.menu a')).toHaveCount(3);
  await expect(page.getByTestId('last-note'), 'my last note may stand here').toContainText('It passes, as always');
  const s = await saved(page), nothing = async (where: string) => { const words = await page.locator('body').innerText(); for (const w of MY_WORDS) expect(words, `${where}: ${w}`).not.toContain(w); };
  await nothing('For bad days');
  const pages = ['#/', '#/entries', '#/changes', '#/exercises', '#/do', '#/next', '#/enough', '#/my-sentences', '#/which-memory', '#/look-back', '#/signs', '#/read', '#/app-notes', '#/helps', `#/path/${PATHS[0].id}`, '#/exercise/my-part', '#/exercise/slow-breathing', ...s.memories.map((m) => `#/memory/${m.id}`), ...s.entries.map((e) => `#/entry/${(e as unknown as { id: string }).id}`), '#/settings', '#/about'];
  for (const p of pages) { await page.goto('./' + p); await page.waitForTimeout(40); await nothing(p); }
  await page.goto('./#/entries');
  await isPage(page, 'closed');
  await expect(page.getByTestId('to-quiet')).toBeVisible();
  for (let i = 0; i < 4; i++) { await page.goBack(); await page.waitForTimeout(40); await nothing('the back button'); }
  // a quiet exercise is possible, and does not lose what I was in the middle of
  await page.goto('./#/bad-day');
  await page.getByTestId('offer-slow-breathing').click();
  await isPage(page, 'exercise');
  await page.getByTestId('start').click();
  expect(await through(page, {}), 'the 8 still counts as the number before').toEqual(['breathe', 'after']);
  await isPage(page, 'bad-day', 'after every exercise I come back to this page');
  await page.getByTestId('better').click();
  await isPage(page, 'today');
  await expect(page.locator('.menu a')).toHaveCount(5);
  await page.getByTestId('carry-on').click();
  await isAt(page, 'said');
  await page.getByTestId('back').click(); await page.getByTestId('back').click();
  await expect(page.getByTestId('write')).toHaveValue('My moment line');
});

test('checks 9 and 10: an 8 before slow breathing lets me finish it; at four in the morning everything is back by itself', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 23:30');
  await start(page, 'slow-breathing');
  await number(page, 8);
  await isAt(page, 'breathe');
  await page.getByTestId('next').click();
  await number(page, 5);
  await isPage(page, 'bad-day');
  await jump(page, '2027-01-05 03:59');
  await page.goto('./#/');
  await isPage(page, 'bad-day', 'opening the app leads to the quiet things');
  await page.goto('./#/changes');
  await isPage(page, 'closed');
  await jump(page, '2027-01-05 04:01');
  await isPage(page, 'changes');
  await expect(page.locator('.menu a')).toHaveCount(5);
});

test('check 11: the number once more on the next day; if it is higher, the memory rests, and its own page still opens it', async ({ page }) => {
  await open(page, STORES.tuesday, '2027-01-06 08:00');
  await expect(page.getByTestId('question')).toHaveAttribute('data-kind', 'once more');
  await page.getByTestId(`${MAIN.id}-6`).click();
  await expect(page.getByTestId('told')).toContainText('20 January');
  await page.getByTestId('told-ok').click();
  const m = (await saved(page)).memories[0];
  expect([m.state, m.restUntil]).toEqual(['resting', '2027-01-20']);
  await page.goto('./#/exercise/across-the-street');
  await page.getByTestId('start').click();
  await page.getByTestId('memory').click();
  await expect(page.getByTestId('gate-not-today')).toContainText('20 January');
  await page.getByTestId('take-quiet').click();
  for (const o of QUIET) await expect(page.getByTestId(`offer-${o.id}`)).toBeVisible();
  await page.goto(`./#/memory/${m.id}`);
  await expect(page.getByTestId('stands')).toContainText('20 January');
  await page.getByTestId('work').click();
  await isPage(page, 'path');
  await expect(page.getByTestId('path-memory')).toContainText('The summer party');
});

test('check 12: on the evening after an old memory, something from now comes first', async ({ page }) => {
  await open(page, STORES.tuesday, '2027-01-06 18:00');
  await page.getByTestId('q-skip').click();
  const box = page.getByTestId('from-now');
  await expect(box.getByRole('link')).toHaveCount(3);
  await expect(box.getByRole('link').nth(0)).toContainText(exerciseById('what-exactly')!.title);
  await expect(box.getByRole('link').nth(1)).toContainText(PATHS[3].title);
  await expect(box.getByRole('link').nth(2)).toContainText(T.today.carryOnMemory);
  await box.getByRole('link').nth(2).click();
  await isPage(page, 'path');
  await expect(page.getByTestId('part-3')).toHaveClass(/now/);
  await doIt(page, 'slow-breathing', { before: 3, after: 3 });
  await page.goto('./#/');
  await expect(box, 'as soon as I have done one exercise, the lines are gone').toBeHidden();
});

test('check 13: harsh words only with a 4 or lower, three times in a row at most, and the mildest one at the end', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 18:00');
  await page.goto('./#/exercise/small-doses');
  await page.getByTestId('start').click();
  await number(page, 5);
  await expect(page.getByTestId('gate-above-four')).toBeVisible();
  await page.getByTestId('change-number').click();
  await number(page, 4);
  await page.getByTestId('remarks-start').click();
  await page.getByTestId('next').click();
  const said: string[] = [], hear = async () => { said.push(await page.getByTestId('remark').innerText()); await page.clock.runFor(4100); await page.getByTestId('practise-answered').click(); };
  await hear(); await page.getByTestId('practise-same').click();
  await hear(); await page.getByTestId('practise-same').click();
  await hear();
  await expect(page.getByTestId('practise-same'), 'three times are enough').toHaveCount(0);
  await page.getByTestId('practise-next').click();
  await hear();
  await page.getByTestId('practise-finish').click();
  await hear();
  expect(said).toEqual(['My mild remark', 'My mild remark', 'My mild remark', 'My harsher remark', 'My mild remark']);
  await through(page, { after: 3 });
  const e = (await saved(page)).entries.at(-1)!;
  expect(JSON.stringify(e)).not.toContain('remark"');
  expect(e.answers.map((a) => a.value)).toEqual([[{ label: T.practise.done, text: '5' }, { label: T.practise.highest, text: fill(T.practise.of, { n: 2, all: 3 }) }]]);
});

/** A device with voices: one that works on the device, and one that would send my words away. */
const withVoices = (page: Page, voices = [{ name: 'Here', lang: 'en-GB', localService: true }, { name: 'Far away', lang: 'en-GB', localService: false }]) => page.addInitScript((list) => {
  const w = window as unknown as { said: { text: string; voice: string; rate: number }[]; hushed: number };
  w.said = []; w.hushed = 0;
  const all = list.map((v) => ({ ...v, voiceURI: v.name, default: false }));
  class Words { voice: { name: string } | null = null; lang = ''; rate = 1; onend: (() => void) | null = null; onerror = null; constructor(public text: string) {} }
  const speech = Object.assign(new EventTarget(), { speaking: false, pending: false, paused: false, getVoices: () => all, cancel: () => { w.hushed = Date.now(); }, speak: (u: Words) => { w.said.push({ text: u.text, voice: u.voice!.name, rate: u.rate }); }, pause() {}, resume() {} });
  Object.defineProperty(window, 'speechSynthesis', { value: speech, configurable: true });
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: Words, configurable: true });
}, voices);

test('checks 14 and 15: the voice of the device reads my own sentences; one tap anywhere stops it at once; the screen stays on', async ({ page }) => {
  await withVoices(page);
  await page.addInitScript(() => { (window as unknown as { awake: number }).awake = 0; Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { (window as unknown as { awake: number }).awake++; return { release: async () => { (window as unknown as { awake: number }).awake--; }, addEventListener() {} }; } }, configurable: true }); });
  await open(page, STORES.monday, '2027-01-05 18:00');
  await start(page, 'another-ending');
  await through(page, { before: 4, say: { 'know-now': ['I am not alone now.', 'I know who said it.'] }, until: 'rounds' });
  await expect(page.getByTestId('no-voice')).toBeHidden();
  await page.getByTestId('timer-start').click();
  await page.clock.runFor(9.5 * 60_000);
  const said = () => page.evaluate(() => (window as unknown as { said: { text: string; voice: string; rate: number }[] }).said);
  const heard = await said();
  expect(heard.map((x) => x.text)).toEqual(expect.arrayContaining(['I am not alone now.', 'I know who said it.']));
  expect(new Set(heard.map((x) => `${x.voice} ${x.rate}`)), 'never the voice that sends my words away').toEqual(new Set(['Here 0.9']));
  expect(await page.evaluate(() => (window as unknown as { awake: number }).awake), 'the screen stays on').toBe(1);
  await expect(page.getByTestId('guide')).toContainText(fill(T.steps.round, { n: 3 }));
  const before = await page.evaluate(() => Date.now());
  await page.mouse.click(300, 90); // anywhere, not on a button
  await expect(page.getByTestId('guide-stopped')).toBeVisible();
  expect((await page.evaluate(() => (window as unknown as { hushed: number }).hushed)) - before).toBeLessThan(500);
  expect(await page.evaluate(() => (window as unknown as { awake: number }).awake)).toBe(0);
  const n = (await said()).length;
  await page.clock.runFor(60_000);
  expect(await said(), 'it stays quiet').toHaveLength(n);
  await page.getByTestId('guide-go').click();
  expect((await said()).at(-1)!.text, 'it goes on with the same sentence').toBe(heard.at(-1)!.text);
});

test('check 14: without a voice of the device the words stand in large letters, and nothing leaves the device', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => asked.push(r.url()));
  await withVoices(page, [{ name: 'Far away', lang: 'en-GB', localService: false }, { name: 'Tukaj', lang: 'sl-SI', localService: true }]);
  await open(page, STORES.monday, '2027-01-05 18:00');
  await start(page, 'across-the-street');
  await through(page, { before: 4, until: 'street' });
  await expect(page.getByTestId('no-voice')).toBeVisible();
  await page.getByTestId('timer-start').click();
  await page.clock.runFor(16_000);
  await expect(page.getByTestId('say-now')).toBeVisible();
  expect(await page.getByTestId('say-now').evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThanOrEqual(24);
  expect(await page.evaluate(() => (window as unknown as { said: unknown[] }).said)).toEqual([]);
  await page.goto('./#/settings');
  await expect(page.getByTestId('voice-none')).toBeVisible();
  for (const id of ['menu-today', 'menu-entries', 'menu-changes', 'menu-exercises']) await page.getByTestId(id).click();
  expect(asked.filter((u) => !u.startsWith(HOME) && !u.startsWith('data:') && !u.startsWith('blob:')), 'only the app itself').toEqual([]);
});

test('check 15: from the first two rounds I can go straight to the part where help comes', async ({ page }) => {
  await open(page, STORES.monday, '2027-01-05 18:00');
  await start(page, 'another-ending');
  await through(page, { before: 4, until: 'rounds' });
  await page.getByTestId('timer-start').click();
  await expect(page.getByTestId('guide')).toContainText(fill(T.steps.round, { n: 1 }));
  await page.getByTestId('guide-stop').click();
  await page.getByTestId('guide-help').click();
  await expect(page.getByTestId('guide')).toContainText(fill(T.steps.round, { n: 3 }));
  await page.getByTestId('guide-stop').click();
  await expect(page.getByTestId('guide-go')).toBeEnabled();
  await expect(page.getByTestId('guide-help')).toHaveCount(0);
});

test('check 16: a memory that I throw away is gone, from the search, from a new backup, and an older backup does not bring it back', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 18:00', '#/settings');
  const save = async () => { await page.goto('./#/settings'); const [f] = await Promise.all([page.waitForEvent('download'), page.getByTestId('backup').click()]); return (await f.path())!; };
  const old = await save(), words = ['The summer party', 'In the garden', 'My covered line', 'in the way', 'I came late', 'Someone said something'];
  for (const w of words) expect(readFileSync(old, 'utf8'), w).toContain(w);
  await page.goto('./#/entries');
  await page.getByTestId('memory-row').filter({ hasText: 'The summer party' }).click();
  await page.getByTestId('throw').click();
  await page.getByTestId('throw-yes').click();
  await expect(page.getByTestId('gone')).toBeVisible();
  const fresh = await save();
  for (const w of words) expect(readFileSync(fresh, 'utf8'), w).not.toContain(w);
  await page.getByTestId('load').setInputFiles(old);
  await page.getByTestId('load-add').click();
  const s = await saved(page);
  for (const w of words) expect(JSON.stringify(s), w).not.toContain(w);
  await page.goto('./#/entries');
  for (const w of ['garden', 'came late', 'in the way']) { await page.getByTestId('search').fill(w); await expect(page.getByTestId('entry-row'), w).toHaveCount(0); }
  await page.getByTestId('search').fill('');
  const mine = s.entries.find((e) => e.exerciseId === 'my-part')!;
  expect([mine.before[MAIN.id], mine.after[MAIN.id], mine.at.slice(0, 10)], 'the date and the numbers are still there').toEqual([5, 4, '2027-01-04']);
  await expect(page.getByTestId('entry-row').filter({ hasText: exerciseById('my-part')!.title })).toContainText(T.memories.thrown);
});

test('check 17: the hour. It is over after 60 minutes, without a sound, also if the app was closed', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 18:00');
  await page.goto('./#/path/just-heard');
  await page.getByTestId('offer-wait-an-hour').click();
  await page.getByTestId('start').click();
  await through(page, { before: 5, say: { want: 'Call A.', hour: 0 } });
  await isPage(page, 'hour');
  await expect(page.getByTestId('hour-ends')).toContainText('19:0');
  await page.goto('./#/');
  await expect(page.getByTestId('hour-runs')).toBeVisible();
  await expect(page.getByTestId('carry-on'), 'it is not where I stopped').toBeHidden();
  await page.getByTestId('bad-day').click();
  await expect(page.getByTestId('hour-runs'), 'the box stands on the page for bad days, too').toBeVisible();
  await page.getByTestId('better').click();
  await saved(page);
  await page.goto('about:blank');
  await page.clock.setSystemTime(new Date('2027-01-04T19:05:00+01:00'));
  await page.goto('./#/');
  await expect(page.getByTestId('hour-over')).toBeVisible();
  await page.getByTestId('hour-over').getByRole('link').or(page.getByTestId('hour-over').getByRole('button')).first().click();
  await expect(page.getByTestId('play-body')).toContainText('Call A.');
  await through(page, { after: 2, say: { still: 0 } });
  expect((await saved(page)).entries.at(-1)).toMatchObject({ exerciseId: 'wait-an-hour', finished: true });
});

test('check 18: "Read your sentences aloud" stays for 14 days, not on a bad day; with one sentence it says so', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 18:00');
  await expect(page.getByTestId('read-sentences')).toHaveText(T.today.readSentences.other);
  await page.getByTestId('read-sentences').click();
  await expect(page.getByTestId('card')).toHaveText('You have no proof.');
  expect((await saved(page)).sentences.read).toEqual(['2027-01-07']);
  await jump(page, '2027-01-18 20:00');
  await page.goto('./#/');
  await expect(page.getByTestId('read-sentences')).toBeVisible();
  await jump(page, '2027-01-19 08:00');
  await expect(page.getByTestId('read-sentences')).toBeHidden();
  await doIt(page, 'answer-harsh-voice', { before: 3, after: 3, say: { keep: 1, letter: 'x', sentences: ['Only one.'] } });
  await page.goto('./#/');
  await expect(page.getByTestId('read-sentences')).toHaveText(T.today.readSentences.one);
  await page.getByTestId('bad-day').click();
  await isPage(page, 'bad-day');
  await expect(page.getByTestId('read-sentences')).toHaveCount(0);
});

test('check 19: an experiment after three times. Taken out, it is gone from the paths, and it can come back', async ({ page }) => {
  await open(page, STORES.twice, '2027-01-06 17:00');
  const id = 'everyone-goes-quiet';
  await doIt(page, id, { before: 3, after: 3 });
  await expect(page.getByTestId(`decide-${id}`)).toContainText(T.experiments.worse[2]);
  await page.getByTestId('decide-out').click();
  await page.goto('./#/path/ready-next-time');
  await expect(page.locator('main')).not.toContainText(exerciseById(id)!.title);
  await page.goto('./#/exercises');
  await page.getByTestId('fold-ready-next-time').click();
  await expect(page.getByTestId(`exercise-ready-next-time-${id}`)).toHaveCount(0);
  await page.getByTestId(`bring-back-${id}`).click();
  await page.goto('./#/path/ready-next-time');
  await expect(page.locator('main')).toContainText(exerciseById(id)!.title);
});

test('check 19: "Prepare one short answer" is judged after three real occasions', async ({ page }) => {
  await open(page, STORES.used, '2027-01-19 10:00');
  await expect(page.getByTestId('question')).toHaveAttribute('data-kind', 'used');
  await page.getByTestId('q-yes').click();
  await through(page, { say: { 'carried-on': 1 } });
  await page.goto('./#/');
  await expect(page.getByTestId('decide-short-answer')).toContainText(T.experiments.carriedOn[2]);
  await page.getByTestId('decide-keep').click();
  await expect(page.getByTestId('decide-short-answer')).toBeHidden();
});

// ---------------------------------------------------------------- the rest of the app

test('every exercise can be done from start to end, also without answering anything, and nothing sticks out', async ({ page }) => {
  test.setTimeout(240_000);
  await open(page, STORES.monday, '2027-01-25 18:00');
  await page.getByTestId('q-skip').click().catch(() => undefined);
  for (const [i, e] of EXERCISES.entries()) {
    // Every fourth day another one, so that no rule stands in the way.
    await jump(page, `${new Date(Date.UTC(2027, 1, 1 + i * 4)).toISOString().slice(0, 10)} 18:00`);
    const seen = await doIt(page, e.id, { memory: undefined, look: async (at) => { await expect(page.getByTestId('play-body'), `${e.id}, ${at}`).not.toBeEmpty(); await noSideways(page, `${e.id}, ${at}`); } });
    expect(seen.length, e.id).toBeGreaterThan(0);
    await isPage(page, e.id === 'wait-an-hour' ? 'hour' : 'done', e.id);
    await noSideways(page, `${e.id}, the end`);
  }
  expect(new Set((await saved(page)).entries.map((e) => e.exerciseId)).size).toBeGreaterThanOrEqual(EXERCISES.length - 1);
});

test('a deep exercise: a way out on every screen, then only quiet things, and the app remembers that it was too much', async ({ page }) => {
  await open(page, STORES.monday, '2027-01-05 18:00');
  const e = exerciseById('whose-eyes')!;
  await start(page, e.id);
  await through(page, { before: 4, until: 'back', look: async (at) => { await expect(page.getByTestId('too-much'), at).toBeVisible(); } });
  await page.goto('./#/');
  await page.getByTestId('carry-on-memory').click();
  await expect(page.getByTestId('timer-start'), 'after an exercise in silence the voice does not start by itself').toBeVisible();
  await page.getByTestId('too-much').click();
  await isPage(page, 'bad-day');
  await expect(page.getByTestId('stopped')).toContainText(e.ifHard!);
  for (const o of [...BAD_DAY.always, ...BAD_DAY.moments]) await expect(page.getByTestId(`offer-${o.id}`)).toBeVisible();
  const s = await saved(page);
  expect(s.open).toBeNull();
  expect(s.entries.at(-1)).toMatchObject({ exerciseId: e.id, finished: false, tooMuch: true });
});

test('put aside: the exercise that I choose there starts at once', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 18:00');
  await doIt(page, 'put-aside', { before: 5, say: { title: 'The stairs', instead: 2 }, until: 'breathe' });
  await isAt(page, 'breathe');
  await expect(page.locator('.play-top h1')).toHaveText(exerciseById('slow-breathing')!.title);
  expect((await saved(page)).memories).toMatchObject([{ title: 'The stairs', state: 'aside' }]);
});

test('a joke that makes me feel smaller can be thrown away', async ({ page }) => {
  await open(page);
  await doIt(page, 'make-a-joke', { before: 3, say: { remark: 'A silly question', joke: 'My joke' }, until: 'bigger-or-smaller' });
  const last = page.getByTestId('option-2');
  await last.click();
  await page.getByTestId('joke-throw').click();
  await through(page, { after: 3 });
  expect(JSON.stringify((await saved(page)).entries)).not.toContain('My joke');
});

test('a real occasion: "Not yet", and "How did it go?" on the page of the exercise', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 15:00');
  await start(page, 'place-i-avoid');
  await through(page, { before: 3, after: 3, say: { 'given-up': ['The library'], expect: 'They will look at me' }, until: 'go' });
  await page.getByTestId('outside-later').click();
  await number(page, 3);
  await isPage(page, 'done');
  await jump(page, '2027-01-05 10:00');
  await page.goto('./#/');
  await expect(page.getByTestId('question')).toHaveAttribute('data-kind', 'occasion');
  await page.getByTestId('q-not-yet').click();
  await expect(page.getByTestId('question')).toBeHidden();
  await page.goto('./#/exercise/place-i-avoid');
  await page.getByTestId('how-did-it-go').click();
  await expect(page.getByTestId('play-body')).toContainText('They will look at me');
  await through(page, { say: { happened: 'Nobody looked' } });
  await expect(page.getByTestId('for-the-body')).toBeVisible();
});

test('an old memory that came back: three weeks later the app asks, and part 4 opens with it', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 18:00');
  await page.goto('./#/path/memory-came-back');
  await page.getByTestId('way-harsh-voice-fair').click();
  await page.getByTestId('start').click();
  await through(page, { before: 4, after: 4, memory: 'The bus stop' });
  await jump(page, '2027-01-24 10:00');
  await page.goto('./#/path/memory-came-back');
  await jump(page, '2027-01-25 10:00');
  await page.goto('./#/');
  await expect(page.getByTestId('question')).toHaveAttribute('data-kind', 'again');
  await page.getByTestId('q-yes').click();
  await expect(page.getByTestId('part-3')).toHaveClass(/now/);
  await page.getByTestId('offer-weeks-later').click();
  await page.getByTestId('start').click();
  await number(page, 3);
  await expect(page.getByTestId('play-memory')).toContainText('The bus stop');
});

test('covered texts: covered in My entries and in the search; one tap shows one, and it is covered again when I leave', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 18:00', '#/entries');
  await page.getByTestId('search').fill('in the way');
  await expect(page.getByTestId('entry-row')).toHaveCount(1);
  await expect(page.locator('main')).not.toContainText('It says that I am in the way');
  await page.getByTestId('entry-row').click();
  await expect(page.locator('main')).not.toContainText('It says that I am in the way');
  await page.getByTestId('covered').first().getByRole('button').click();
  await expect(page.locator('main')).toContainText('It says that I am in the way');
  await page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); });
  await expect(page.locator('main'), 'I switched to another app').not.toContainText('It says that I am in the way');
});

test('the menu: every entry opens its page and is marked; on a computer it is on the left', async ({ page }) => {
  await open(page);
  for (const id of ['exercises', 'entries', 'changes', 'settings', 'today']) {
    await page.getByTestId(`menu-${id}`).click();
    await isPage(page, id);
    await expect(page.locator('.menu [aria-current="page"]')).toHaveCount(1);
    expect((await page.getByTestId(`menu-${id}`).boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  const low = (await page.locator('.menu').boundingBox())!;
  expect(Math.round(low.y + low.height)).toBe(780);
  await page.setViewportSize({ width: 1280, height: 800 });
  const left = (await page.locator('.menu').boundingBox())!;
  expect(left.x).toBe(0);
  expect(left.height).toBe(800);
});

const PAGES = ['#/', '#/exercises', ...PATHS.slice(0, 2).map((p) => `#/path/${p.id}`), '#/bad-day', '#/exercise/another-ending', '#/exercise/another-ending?tab=why', '#/exercise/another-ending?tab=notes', '#/read', `#/read/${READING[0].id}`, `#/read/${READING[READING.length - 1].id}`, '#/entries', '#/changes', '#/look-back', '#/signs', '#/settings', '#/news', '#/about', '#/app-notes', '#/my-sentences', '#/which-memory', '#/helps', '#/nowhere'];

test('day and night: one button on every page; back at the device colours it follows the device again; no flash', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 18:00');
  for (const p of PAGES) { await page.goto('./' + p); await expect(page.getByTestId('theme-button'), p).toBeVisible(); }
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.goto('./#/');
  const day = await background();
  await page.getByTestId('theme-button').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const night = await background();
  expect(night).not.toBe(day);
  await saved(page);
  await page.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { (window as unknown as { early: string | null }).early = document.documentElement.getAttribute('data-theme'); }); });
  await page.reload();
  expect(await page.evaluate(() => (window as unknown as { early: string | null }).early)).toBe('dark');
  await page.getByTestId('theme-button').click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /./);
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await background()).toBe(night);
  await page.goto('./#/settings');
  await page.getByTestId('theme-light').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('"Skip this question" goes on, and is remembered as skipped', async ({ page }) => {
  await open(page);
  await start(page, 'what-exactly');
  await page.getByTestId(`${MAIN.id}-skip`).click();
  await isAt(page, 'moment');
  expect((await saved(page)).open.before).toEqual({ [MAIN.id]: null });
});

test('the breathing timer keeps the right time after the page is loaded again', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 10:00');
  await start(page, 'slow-breathing');
  await through(page, { before: 4, until: 'breathe' });
  await page.getByTestId('timer-start').click();
  await page.clock.runFor(61_000);
  const seconds = async () => { const [m, s] = (await page.getByTestId('time-left').innerText()).split(' ')[0].split(':').map(Number); return m * 60 + s; };
  const left = await seconds();
  await page.reload();
  await page.clock.runFor(400);
  const after = await seconds();
  expect(after).toBeLessThanOrEqual(left);
  expect(after, 'the timer did not start again from the beginning, and did not jump').toBeGreaterThan(left - 20);
  await page.clock.fastForward(600_000);
  await expect(page.getByTestId('timer-again')).toBeVisible();
});

test('my changes: look back, change the signs, and see both', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 10:00', '#/signs');
  await page.getByTestId('sign-add').click();
  const n = await page.locator('[data-testid^="sign-text-"]').count();
  await page.getByTestId(`sign-text-${n - 1}`).fill('I sing in the kitchen again.');
  await page.getByTestId('signs-save').click();
  await page.getByTestId('look-back').click();
  await page.getByRole('checkbox', { name: 'I sing in the kitchen again.' }).click();
  await page.getByTestId(`sign-${SIGNS[1].id}`).click();
  await page.getByTestId('look-save').click();
  await isPage(page, 'changes');
  await expect(page.getByTestId('sign').filter({ hasText: 'I sing in the kitchen again.' })).toContainText('4 January');
  await expect(page.locator('.sign-dot')).toHaveCount(2);
});

test('an exercise that leaves me worse: something calm first; after a second time the app asks whether I still want it', async ({ page }) => {
  await open(page, STORES.empty, '2027-01-04 10:00');
  await doIt(page, 'what-exactly', { before: 3, after: 4 });
  await expect(page.getByTestId('calm')).toBeVisible();
  await jump(page, '2027-01-05 10:00');
  await doIt(page, 'what-exactly', { before: 3, after: 6 });
  await expect(page.getByTestId('lot')).toBeVisible();
  for (const o of QUIET) await expect(page.getByTestId(`offer-${o.id}`)).toBeVisible();
  await expect(page.locator('main a[data-testid^="offer-"]')).toHaveCount(3);
  await page.goto('./#/changes');
  await page.getByTestId('stop-what-exactly').click();
  expect((await saved(page)).off['what-exactly'].off).toBe(true);
  await page.goto('./#/path/just-heard');
  await expect(page.locator('main')).not.toContainText(exerciseById('what-exactly')!.title);
});

test('the version is in Settings and in About, with what is new', async ({ page }) => {
  await open(page, STORES.empty, undefined, '#/settings');
  await expect(page.getByTestId('version')).toContainText(fill(T.settings.version, { version, date: '' }).trim());
  await page.getByTestId('news').click();
  await expect(page.getByTestId(`news-${version}`)).toBeVisible();
  await page.goto('./#/about');
  await expect(page.getByTestId('about-version')).toContainText(fill(T.settings.version, { version, date: '' }).trim());
});

test('after an update the app says so once; "Look for a new version" tells the truth', async ({ page }) => {
  await open(page, { ...STORES.empty, seenVersion: '0.9' });
  await expect(page.getByTestId('was-updated')).toContainText(version);
  await page.getByTestId('was-updated').getByRole('button').click();
  expect((await saved(page)).seenVersion).toBe(version);
  await page.reload();
  await expect(page.getByTestId('was-updated')).toBeHidden();
  await page.goto('./#/settings');
  await page.getByTestId('look-version').click();
  await expect(page.getByTestId('look-result')).toHaveText(T.settings.newest);
  await page.evaluate(() => { const real = fetch; window.fetch = (u, o) => (String(u).includes('version.json') ? Promise.resolve(new Response('{"version":"99.1.0"}')) : real(u, o)); });
  await page.getByTestId('look-version').click();
  await expect(page.getByTestId('look-result')).toContainText('99.1');
  await expect(page.getByTestId('update-now')).toBeVisible();
});

test('notes for the next version: mark a text while using the app, write an idea, save the file', async ({ page }) => {
  await open(page, STORES.empty, undefined, '#/settings');
  const p = PATHS[0];
  await page.getByTestId('note-button-on').click();
  await page.goto('./#/exercises');
  await page.getByTestId('note-button').click();
  await page.getByTestId('note-text').click();
  await page.getByTestId(`fold-${p.id}`).locator('.toc-title').click();
  await isPage(page, 'exercises', 'marking a text does not open it');
  await expect(page.getByTestId('note-marked')).toHaveText(p.title);
  await page.getByRole('radio', { name: T.appNotes.r2 }).click();
  await page.getByTestId('note-better').fill('A better title');
  await page.getByTestId('app-note-save').click();
  await page.getByTestId('note-button').click();
  await page.getByTestId('note-idea').click();
  await page.getByTestId('note-comment').fill('I miss a walk outside.');
  await page.getByTestId('app-note-save').click();
  await page.goto('./#/app-notes');
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByTestId('notes-file').click()]);
  expect(file.suggestedFilename()).toMatch(new RegExp(`^07A_MY_NOTES_ON_THE_APP__v${version}__\\d{4}-\\d\\d-\\d\\d\\.md$`));
  const text = readFileSync((await file.path())!, 'utf8');
  expect(text).toContain(`Project: ${app.slug} | Step: 07A | App version: ${version}`);
  expect(text).toContain(`| ${p.title} | ${T.appNotes.r2} | A better title |`);
  expect(text).toContain('I miss a walk outside.');
});

test('backup: save, delete everything, load it again; a wrong file changes nothing; the table opens and hides what is covered', async ({ page }) => {
  await open(page, STORES.everything, '2027-01-07 18:00', '#/entries');
  await page.getByTestId('note-new').click();
  await page.getByTestId('new-note').fill('Keep this');
  await page.getByTestId('note-save').click();
  await page.goto('./#/settings');
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByTestId('backup').click()]);
  expect(file.suggestedFilename()).toBe(`${app.slug}-backup_2027-01-07.json`);
  const table = async () => { const [f] = await Promise.all([page.waitForEvent('download'), page.getByTestId('table').click()]); expect(f.suggestedFilename()).toBe(`${app.slug}-data_2027-01-07.csv`); return readFileSync((await f.path())!, 'utf8'); };
  const some = await table();
  expect(some).toContain('Keep this');
  expect(some).toContain('memory 1');
  for (const w of ['The summer party', 'in the way', 'My harsh voice line', 'My mild remark']) expect(some, w).not.toContain(w);
  await page.getByTestId('covered-on').click();
  expect(await table()).toContain('It says that I am in the way');
  await page.getByTestId('delete').click();
  await page.getByTestId('delete-yes').click();
  await expect(page.getByTestId('deleted').or(page.getByTestId('welcome-go')).first()).toBeVisible();
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(STORES.empty)]);
  await page.goto('about:blank');
  await page.goto('./#/settings');
  await page.getByTestId('load').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"hello":1}') });
  await expect(page.getByTestId('load-message')).toHaveText(fill(T.load.notBackup, { app: app.name }));
  await page.getByTestId('load').setInputFiles((await file.path())!);
  await page.getByTestId('load-add').click();
  const s = await saved(page);
  expect(s.entries.at(-1)!.note).toBe('Keep this');
  expect(s.memories.map((m) => m.title)).toEqual(['The summer party', 'The bus stop']);
});

test('open in two windows: what you write in one shows in the other', async ({ context }) => {
  await context.addInitScript(([k, v]) => { if (localStorage.getItem(k) === null) localStorage.setItem(k, v); }, [KEY, JSON.stringify(STORES.empty)] as const);
  const a = await context.newPage(), b = await context.newPage();
  const address = `./#/exercise/${EXERCISES[0].id}?tab=notes`;
  await a.goto(address); await b.goto(address);
  await a.getByTestId('exercise-note').fill('From the first window');
  await expect(b.getByTestId('exercise-note')).toHaveValue('From the first window', { timeout: 4000 });
  await expect(b.getByTestId('other-window')).toBeVisible();
});

test('if the browser does not save, every page says so', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 780 } });
  await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } }); });
  const p = await ctx.newPage();
  await p.goto(HOME);
  await p.getByTestId('welcome-go').click();
  await p.getByTestId('helps-later').click();
  await expect(p.getByTestId('not-saving')).toBeVisible();
  await p.getByTestId('menu-entries').click();
  await expect(p.getByTestId('not-saving')).toBeVisible();
  await ctx.close();
});

test('data that cannot be read is kept until you decide; one bad entry does not lock you out', async ({ page }) => {
  await open(page);
  await saved(page);
  await page.evaluate((k) => localStorage.setItem(k, '{not json'), KEY);
  await page.reload();
  await isPage(page, 'recover');
  await page.waitForTimeout(700);
  expect(await page.evaluate((k) => localStorage.getItem(k), KEY)).toBe('{not json');
  await page.evaluate((k) => localStorage.setItem(k, '{"schemaVersion":1,"entries":[{"broken":1}]}'), KEY);
  await page.reload();
  await expect(page.getByTestId('left-out')).toBeVisible();
  await isPage(page, 'today');
});

test('works without internet after the first visit', async ({ page, context }) => {
  await open(page);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await page.waitForTimeout(500);
  await context.setOffline(true);
  await page.reload();
  await isPage(page, 'today');
  await page.getByTestId('menu-settings').click();
  await page.getByTestId('look-version').click();
  await expect(page.getByTestId('look-result')).toHaveText(T.settings.cannotLook);
  expect(await page.evaluate(() => document.fonts.check('16px "Atkinson Hyperlegible Next Variable"'))).toBe(true);
  await context.setOffline(false);
});

test('nothing sticks out sideways: small phone, tablet, computer, and very large text', async ({ page }) => {
  test.setTimeout(120_000);
  await open(page, STORES.everything, '2027-01-07 18:00');
  for (const [w, h, size] of [[320, 640, ''], [390, 780, '200%'], [820, 1180, ''], [820, 1180, '200%'], [1366, 850, ''], [1366, 850, '200%']] as const) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('./#/');
    await page.reload();
    if (size) await page.addStyleTag({ content: `html{font-size:${size} !important}` });
    for (const r of PAGES) {
      await page.goto('./' + r);
      await page.waitForTimeout(60);
      await noSideways(page, `${w} px ${size} ${r}`);
    }
  }
});

test('readable for everyone: no WCAG A or AA problem on any page or screen, in day and night colours', async ({ browser }) => {
  test.setTimeout(400_000);
  for (const colorScheme of ['light', 'dark'] as const) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, colorScheme, baseURL: HOME, timezoneId: 'Europe/Ljubljana' });
    const p = await ctx.newPage();
    const look = async (what: string) => {
      // The window becomes as tall as the page. Otherwise the menu at the bottom covers a part of it, and a button there counts as too small.
      await p.setViewportSize({ width: 390, height: 780 });
      await p.setViewportSize({ width: 390, height: Math.max(780, await p.evaluate(() => document.documentElement.scrollHeight)) });
      const r = await new AxeBuilder({ page: p as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`), `${colorScheme} ${what}`).toEqual([]);
    };
    await open(p, STORES.everything, '2027-01-27 18:00');
    const ids = await saved(p);
    for (const r of [...PAGES, `#/memory/${ids.memories[0].id}`, `#/entry/${(ids.entries[1] as unknown as { id: string }).id}`]) { await p.goto('./' + r); await p.waitForTimeout(120); await look(r); }
    // one screen of every kind of step, and the pages of the app before the first step
    const seen = new Set<string>();
    for (const [i, e] of EXERCISES.entries()) {
      if (e.steps.every((s) => seen.has(s.do))) continue;
      await jump(p, `2027-02-${String(i + 1).padStart(2, '0').slice(-2)} 18:00`.replace(/-(29|3\d) /, '-28 '));
      await doIt(p, e.id, { before: 4, after: 4, memory: e.memory === 'lines' ? 'The stairs' : undefined, look: async (at) => {
        const kind = e.steps.find((s) => s.id === at)?.do ?? at;
        if (seen.has(kind) && kind !== 'start') return;
        seen.add(kind); await p.waitForTimeout(80); await look(`${e.id}, ${at}`); await p.setViewportSize({ width: 390, height: 780 });
      } });
      if (!seen.has('done') && (await on(p, 'page')) === 'done') { seen.add('done'); await p.waitForTimeout(120); await look('what next'); await p.getByTestId('enough').click(); await p.getByTestId('keep').fill('x'); await p.waitForTimeout(80); await look('enough for now'); }
    }
    await p.goto('./#/bad-day');
    await p.getByTestId('bad-day').click();
    await p.waitForTimeout(80);
    await look('a bad day');
    await ctx.close();
  }
});
