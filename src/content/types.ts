// What an exercise is made of, and how exercises follow each other.
// An exercise is a list of steps; each step is one screen. To make a new one, write a new entry in exercises.ts. No other code is needed.
// A path is a list of parts; in each part you choose one of a few exercises. Paths are in paths.ts.

export type KindId = 'body' | 'attention' | 'writing' | 'pictures' | 'thinking' | 'voices' | 'depth' | 'people' | 'life' | 'light' | 'back';

/** Where an exercise belongs, from "something happened" to "something is different". Used when nothing else says what comes next. */
export type StageId = 'calm' | 'look' | 'understand' | 'change' | 'do' | 'keep';

/** An exercise that is offered next. "when" stands in front of the title and says who should take it: "If your body is tense". */
export interface Offer {
  id: string;
  when: string;
  /** Not now: it stands below the others, under "For another day". */
  later?: true;
  /** Only when I have been there: after the part that comes later ("How did it go?"). */
  after?: true;
}

/** One version of a question. "memory": this version is only for an old memory, not for something new. */
export type AskVersion = string | { text: string; only: 'memory' };
/** One question, or several versions of it. With several, the app shows the next one each time you do the exercise. */
export type Ask = string | AskVersion[];

/**
 * Where an earlier answer comes from:
 *   'sentence'            a step of this exercise
 *   'my-part/sentence'    a step of another exercise, about the same old memory, or done just before in the same row
 *   'memory/said'         a line of the old memory
 */
export type From = string;

/** An earlier answer that stands above a question. If there is none, nothing is shown. */
export interface Shown {
  /** the first one of these that has something in it */
  from: From[];
  /** words above it; without them "You wrote earlier:", and nothing if it comes from this exercise */
  label?: string;
  /** "label answer" on one line */
  inline?: true;
  /** in large letters, for reading aloud */
  large?: true;
  /** covered until I tap, although I wrote it in this exercise */
  tap?: true;
}

/** When a step comes. All conditions of a step have to be true. */
export type Cond =
  /** after this answer to an earlier step */
  | { step: string; is: string }
  /** after any answer to an earlier step */
  | { step: string; filled: true }
  /** Is the harsh voice fair?: are there sentences of my own that can answer it? */
  | 'my sentences' | 'no sentences yet'
  /** the first time, and when I want to write a new letter */
  | 'new letter'
  /** from the seventh day after the last letter on */
  | 'a week after the letter'
  /** the first time, and after "Change my remarks" */
  | 'new remarks' | 'there are remarks'
  | 'fewer than three jobs'
  | 'the app does not know which memory'
  /** their part or the made-up part is not "Nothing" */
  | 'something goes back';

/** Marks that every step can have. */
export interface Marks {
  /** Letters, digits and hyphens. Never change it once you use the app: your answers belong to it. */
  id: string;
  if?: Cond[];
  /** Left out on a bad day. */
  notOnBadDay?: true;
  /**
   * The exercise ends before this step. It opens with a question on another day, or with "How did it go?".
   * "or now": it can also be done at once.
   */
  later?: true | 'or now';
  /** Small words above the question, and below the answer. */
  above?: string;
  below?: string;
  /** Earlier answers above the question. */
  shows?: Shown[];
  /** Words on the button, instead of "Next". */
  button?: string;
  /** Said when the exercise is over, above the number. Only if this step has an answer (or none can be given). */
  end?: string;
}

/** Marks for steps in which you write. */
interface Writing {
  /** "one" is a hint that comes only with the first version of the question. */
  hint?: string | { one: string };
  /** Harsh words: from the next exercise on they are covered, and one tap shows them. */
  covered?: true;
  /** Lines from an earlier answer already stand in the field. */
  fill?: From[];
}

/** One sentence of a guided time, and how many seconds it stays. */
export interface Say {
  s: number;
  text: Ask;
  /** a new round begins here */
  round?: 1 | 2 | 3;
}

export interface Option {
  label: string;
  /** a short answer of the app after the tap */
  reply?: string;
  /** an exercise that starts right after this one */
  start?: string;
  /** what goes into the next field, if it is not the label itself */
  fills?: string;
  /** offers to delete the answer to this step */
  throws?: string;
  /** after this answer another path fits better, see "after" in paths.ts */
  elsewhere?: true;
  /** after this answer the exercise begins again from its first step */
  fromStart?: true;
}

export interface Field {
  id: string;
  label: string;
  /** a word that stands in front of the field */
  begins?: string;
  /** an example in the empty field */
  example?: Ask;
  /** my calm answers as buttons that fill the field; "say" puts the word in front of them */
  answers?: 'say' | 'plain';
}

export type Step = Marks & (
  /** Text to read. */
  | { do: 'read'; ask: Ask; picture?: 'drawer' }
  /** One line (it grows to three), up to three lines, or a large field. "begins": these words already stand in the field. */
  | ({ do: 'write'; ask: Ask; size: 'line' | 'lines' | 'large'; begins?: string; nothing?: true; open?: true } & Writing)
  /** A few short lines, one thought per line. "box": they are kept for the next times. */
  | ({ do: 'list'; ask: Ask; most: number; box?: 'jobs' | 'remarks' } & Writing)
  /** One calm answer for each remark. */
  | { do: 'answers'; ask: Ask; hint?: string }
  /** One answer out of several. "own": my own lines come first. */
  | { do: 'choose'; ask: Ask; hint?: string; options: Option[]; own?: From }
  /** Several answers. */
  | { do: 'pick'; ask: Ask; options: string[]; most?: number }
  /** A number from 0 to 10, with words for both ends. */
  | { do: 'rate'; ask: Ask; low: string; high: string; name: string; reply?: string }
  /** Breathing with a circle, with words on the breath out. */
  | { do: 'breathe'; ask: string; in: number; out: number; minutes: number; words: string[] }
  /** Sentences one after the other, read aloud if there is a voice. "auto": it starts by itself. "asleep": you may fall asleep over it. */
  | { do: 'timer'; say: Say[]; auto?: true; asleep?: true; again?: string }
  /** Up to five short sentences of my own become cards ("write"), or I go through them. */
  | { do: 'cards'; ask: Ask; hint?: string; write?: true }
  /** Shows the first version and the new one, and asks what has changed. */
  | { do: 'again'; ask: Ask; of: string }
  /** A few short fields. */
  | { do: 'plan'; fields: Field[] }
  /** Something to do away from the app. "question": the words on another day, if they are different. */
  | { do: 'outside'; ask: string; question?: string }
  /** Harsh words in small doses: the phone says a remark, I answer. */
  | { do: 'practise'; ask: string; silent: number; same: number }
  /** An envelope and three stamps. */
  | { do: 'stamp'; ask: string; options: string[]; reply: string }
  /** One hour in which I do nothing about it. */
  | { do: 'wait'; ask: string; minutes: number }
);
export type StepKind = Step['do'];

export interface Exercise {
  /** Letters, digits and hyphens. Never change it once you use the app: your entries point to it. */
  id: string;
  title: string;
  /** One line under the title in the list. */
  line: string;
  kind: KindId;
  stage: StageId;
  minutes: number;
  /** If one number is not enough: "about 20 to 50 minutes". */
  time?: string;
  /** What this exercise is for, in one sentence. */
  aim: string;
  /** "Before you start", on its first page. */
  before?: string;
  why: string[];
  /** The signs of change it helps with (ids from signs.ts). Every exercise needs at least one. */
  signs: string[];
  /**
   * Does it work with an old memory?
   *   lines   it needs the four short lines
   *   title   the title is enough
   *   ask     an old memory or something new: the path knows, otherwise the app asks
   *   known   it never asks; if I am working with a memory this evening, it belongs to it
   */
  memory?: 'lines' | 'title' | 'ask' | 'known';
  /** It goes deep and can stir things up. There is a way out on every screen, and something for the body afterwards. */
  deep?: true;
  /** What to do if it gets too much, in one or two sentences. Every deep exercise needs this. */
  ifHard?: string;
  /** For bad days. "moment": only for one moment, so it stands below the line. */
  badDay?: true | 'moment';
  /** Offered only from 18:00 to 4:00. */
  evening?: true;
  /** After three times I decide whether it stays. */
  experiment?: true;
  /** It may be offered when nothing else is left: it fits at any time and needs nothing. */
  anytime?: true;
  /** Which questions with numbers to ask before and after (ids from measures.ts). Leave out = all of them. [] = none. */
  measures?: string[];
  /** No number afterwards. */
  noAfter?: true;
  /** What follows well: two or three. */
  next: Offer[];
  /** What follows well when it was about an old memory. Leave out = the same. */
  nextMemory?: Offer[];
  /** Texts to read afterwards (ids from reading.ts). A link, never a step. */
  read?: string[];
  steps: Step[];
}

/** One part of a path: what it is for, why it comes now, and one to three exercises to choose from. */
export interface PathPart {
  /** A short heading that works alone: "Start gently". */
  title: string;
  /** Why this comes now, in one sentence. */
  why: string;
  choose: Offer[];
  /** The four lines come before this part, whichever exercise I choose. */
  lines?: true;
  /** This part opens later. */
  waits?: 'three weeks' | 'been there' | 'evening' | 'four or lower';
  /** Words after this part. */
  after?: { kind: 'stop' | 'enough' | 'long ago' | 'more about today' | 'been there' | 'night'; text: string };
}

/** Exercises that build on each other. You can do a path in one go, or stop anywhere and carry on later. */
export interface Path {
  /** Letters, digits and hyphens. Never change it once you use the app. */
  id: string;
  title: string;
  /** One line under the title: for which moment it is. */
  line: string;
  /** At the top of the path. */
  top: string;
  /** main: one old memory at a time, the open one. loose: any old memory. */
  memory?: 'main' | 'loose';
  /** On another day this path begins again from part 1, because something new has brought me here. */
  fresh?: true;
  parts: PathPart[];
}

export interface Measure {
  id: string;
  /** The question on screen. */
  ask: string;
  /** Words at 0 and at 10. They must answer this exact question. */
  low: string;
  high: string;
  /** Used in sentences about the past, such as "How much worse you felt: 7 out of 10 before, 4 after." */
  name: string;
  /** Which direction is good. */
  better: 'lower' | 'higher';
  /** "exercise" = before and after an exercise. "inside" = a step of some exercises (true-before and true-after). */
  when: 'exercise' | 'inside';
}

export interface Sign { id: string; text: string; below?: string }

/** A short text (one idea, one minute), or a passage (a few lines by an author). */
export type Reading =
  | { id: string; title: string; text: ReadingPart[] }
  | { id: string; quote: string; words?: string; from: string; by: string };
/** A paragraph, or a paragraph that begins with a name in bold. */
export type ReadingPart = string | { name: string; text: string };

export interface Version { version: string; date: string; title: string; points: string[] }
