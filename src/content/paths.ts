// THE PATHS: which exercise comes after which, and the choice at every point. And the page "For bad days".
import type { Offer, Path, StageId } from './types';

/** From "something happened" to "something is different". */
export const STAGE_ORDER: StageId[] = ['calm', 'look', 'understand', 'change', 'do', 'keep'];

/** What usually follows each stage, the best first. Used when neither a path nor the exercise itself says what comes next. */
export const USUAL_NEXT: Record<StageId, StageId[]> = {
  calm: ['look', 'understand', 'change'],
  look: ['change', 'understand', 'calm'],
  understand: ['change', 'calm', 'keep'],
  change: ['do', 'keep', 'calm'],
  do: ['keep', 'look', 'calm'],
  keep: ['calm', 'do', 'look'],
};

export const PATHS: Path[] = [
  {
    id: 'old-memory', memory: 'main',
    title: 'I want to work on an old memory',
    line: 'For something from back then that still hurts. One memory, and a mild one first.',
    top: 'Two evenings are better than one. After part 2 is a good place to stop.',
    parts: [
      { title: 'Start gently', why: 'You see more when you are calm and a little kind to yourself.', choose: [
        { id: 'slow-breathing', when: 'If your body is tense' },
        { id: 'kind-person', when: 'If you feel small or ashamed' },
        { id: 'put-aside', when: 'If it already hurts a lot today' },
      ] },
      { title: 'Sort what was said', why: 'First you look at the words. When you go into the memory later, you will know what to say there.', choose: [
        { id: 'my-part', when: 'If you are not sure how much of it is true' },
        { id: 'harsh-voice-fair', when: 'If you blame yourself' },
        { id: 'why-they-said-it', when: 'If you keep asking yourself why they said it' },
      ], after: { kind: 'stop', text: 'This is a good place to stop. A short walk would be good now.' } },
      { title: 'Change how it feels', why: 'Knowing better is not enough. The feeling has to change, too.', choose: [
        { id: 'another-ending', when: 'If your head knows better, but it still hurts' },
        { id: 'across-the-street', when: 'If the memory feels too close today' },
        { id: 'answer-harsh-voice', when: 'If a voice in you still says that they were right' },
      ] },
      { title: 'Go out, or use your hands', why: 'Moving brings you back to today.', choose: [
        { id: 'easy-walk', when: 'If you can go out now' },
        { id: 'work-with-hands', when: 'If it is late, or you have to stay in' },
      ] },
      { title: 'Keep one thing from today', why: 'Put it into a few words, and then leave it alone.', choose: [
        { id: 'three-sentences', when: 'If it hurts less now' },
        { id: 'what-i-managed', when: 'If you are angry with yourself because it still hurts' },
        { id: 'good-moment', when: 'If it hurts as much as before' },
      ] },
    ],
  },
  {
    id: 'memory-came-back', memory: 'loose', fresh: true,
    title: 'An old memory came back',
    line: 'For a memory that came by itself and feels as it did then.',
    top: 'You do not go through the memory again here. You look at what brought it back.',
    parts: [
      { title: 'Start with what came just before', why: 'What happened then was real. But often something from now has brought it back.', choose: [
        { id: 'what-brought-it-back', when: 'If you do not know why it came' },
        { id: 'slow-breathing', when: 'If it feels as if it were happening right now' },
      ], after: { kind: 'more about today', text: 'Then this path can wait. "I keep thinking about what was said" fits better now.' } },
      { title: 'Look at what it does to you', why: 'The feeling shows you where to look next.', lines: true, choose: [
        { id: 'whose-eyes', when: 'If you feel ashamed' },
        { id: 'harsh-voice-fair', when: 'If you blame yourself' },
        { id: 'what-they-owe', when: 'If you are angry' },
      ] },
      { title: 'Come back to today', why: 'You have looked inside. Now you need something from here and now.', choose: [
        { id: 'easy-walk', when: 'If you can go out now' },
        { id: 'good-moment', when: 'If you are tired' },
      ], after: { kind: 'enough', text: 'That is enough for now. Part 4 comes in about three weeks, if you want it.' } },
      { title: 'Look again, weeks later', why: 'Some things you only see when you come back to them.', waits: 'three weeks', choose: [
        { id: 'weeks-later', when: 'If it still bothers you' },
        { id: 'three-sentences', when: 'If it has become a little boring' },
      ] },
      { title: 'Do one small thing', why: 'What you have understood lasts longer when you do something real afterwards.', choose: [
        { id: 'work-with-hands', when: 'If it was hard to look at it again' },
        { id: 'meet-someone', when: 'If you have been alone with it' },
        { id: 'note-bad-day', when: 'If something has changed for the better' },
      ] },
    ],
  },
  {
    id: 'just-heard', fresh: true,
    title: 'I just heard something about me',
    line: 'For the first hours and days, whether you heard it yourself or someone told you.',
    top: 'You can go to part 4 at any time.',
    parts: [
      { title: 'Do nothing yet', why: 'In the first hour you want to ask, explain or hit back. All of that can wait.', choose: [
        { id: 'wait-an-hour', when: 'If you want to call or ask someone at once' },
        { id: 'slow-breathing', when: 'If your heart is beating fast' },
        { id: 'easy-walk', when: 'If you cannot sit still' },
      ] },
      { title: 'See what you really know', why: 'After the first hour you see more clearly what was said, and what you added yourself.', choose: [
        { id: 'who-really-knows', when: 'If someone else told you' },
        { id: 'what-exactly', when: 'If you heard it yourself' },
      ] },
      { title: 'Answer it, only for yourself', why: 'Now you know which sentence it is about. You can answer it without sending anything.', choose: [
        { id: 'my-part', when: 'If the sentence hurts' },
        { id: 'make-a-joke', when: 'If it is so silly that it is almost funny' },
      ], after: { kind: 'long ago', text: 'Does this remind you of something from long ago?' } },
      { title: 'Go back to your own day', why: 'What they say belongs to them. The rest of the day belongs to you.', choose: [
        { id: 'meet-someone', when: 'If you have been alone with it' },
        { id: 'work-with-hands', when: 'If your head is still full' },
        { id: 'list-for-tomorrow', when: 'If it is late' },
      ] },
    ],
  },
  {
    id: 'ready-next-time',
    title: 'I want to be ready for next time',
    line: 'For a harsh remark to your face, a room that goes quiet, or the question "Is it true that ...?"',
    top: 'Leaving soon? Take only parts 1 and 3. That is about ten minutes.',
    parts: [
      { title: 'Prepare your words', why: 'With a sentence ready, you do not have to look for one.', choose: [
        { id: 'short-answer', when: 'If you never know what to say' },
        { id: 'make-a-joke', when: 'If you can laugh about it a little' },
      ] },
      { title: 'Practise at home', why: 'What you have said aloud before comes more easily when you need it.', waits: 'four or lower', choose: [
        { id: 'small-doses', when: 'If harsh words worry you most' },
        { id: 'everyone-goes-quiet', when: 'If silence is worse for you than words' },
      ], after: { kind: 'long ago', text: 'Does this remind you of something from long ago?' } },
      { title: 'Plan one real moment', why: 'Now take it outside: one place, one moment.', choose: [
        { id: 'when-i-see-them', when: 'If you know when you will see them' },
        { id: 'place-i-avoid', when: 'If there is a place you stay away from' },
      ], after: { kind: 'been there', text: 'Part 4 waits until you have been there.' } },
      { title: 'When you are back', why: 'After a good step, a bad day may follow. It helps to know that.', waits: 'been there', choose: [
        { id: 'note-bad-day', when: 'If it went well' },
        { id: 'easy-walk', when: 'If you are still tense' },
        { id: 'what-exactly', when: 'If something was said' },
      ] },
    ],
  },
  {
    id: 'keep-thinking', fresh: true,
    title: 'I keep thinking about what was said',
    line: 'For the days after, when it goes round and round in your head, and for the nights.',
    top: 'Already in bed? Go straight to part 5.',
    parts: [
      { title: 'Give your head a rest', why: 'As long as your body is tense, the thoughts go round in circles.', choose: [
        { id: 'relax-muscles', when: 'If your body is tense' },
        { id: 'easy-walk', when: 'If you are restless' },
      ] },
      { title: 'Look at one moment', why: 'You can look at one moment. You cannot look at everything.', choose: [
        { id: 'what-exactly', when: 'If the same moment comes back again and again' },
        { id: 'harsh-voice-fair', when: 'If you blame yourself' },
      ] },
      { title: 'Say what you could not say', why: 'Something is not finished, with them or with yourself.', choose: [
        { id: 'too-late-answer', when: 'If you think of what you should have said' },
        { id: 'answer-harsh-voice', when: 'If the harshest voice is your own' },
      ], after: { kind: 'long ago', text: 'Does this remind you of something from long ago?' } },
      { title: 'Do one small thing', why: 'Now you have a sentence. Take it with you into the next days.', choose: [
        { id: 'when-i-see-them', when: 'If you will see them again soon' },
        { id: 'meet-someone', when: 'If you have hardly talked to anyone this week' },
      ], after: { kind: 'night', text: 'Part 5 is for the night. It waits for you.' } },
      { title: 'Get ready for the night', why: 'At night, unfinished things get loud.', waits: 'evening', choose: [
        { id: 'list-for-tomorrow', when: 'If you are not in bed yet' },
        { id: 'walk-in-my-mind', when: 'If you are lying awake' },
      ] },
    ],
  },
];

export const pathById = (id: string | null | undefined): Path | undefined => PATHS.find((p) => p.id === id);
/** The path for old memories: only one is open at a time. */
export const MAIN_PATH = PATHS[0].id;
/** The loose path, for a memory that came by itself. */
export const LOOSE_PATH = PATHS[1].id;
/** Two lines on Today, on the day after an old memory. */
export const SOMETHING_FROM_NOW = { exercise: 'what-exactly', path: 'ready-next-time' };
/** Where the app sends you when it is more about today than about back then. */
export const ABOUT_TODAY_PATH = 'keep-thinking';

/** For bad days. The first six always stand there, the last two stand below a line, only for two moments. */
export const BAD_DAY: { always: Offer[]; moments: Offer[] } = {
  always: [
    { id: 'easy-walk', when: 'If you can go out' },
    { id: 'work-with-hands', when: 'If you have to stay in' },
    { id: 'slow-breathing', when: 'If your heart is beating fast' },
    { id: 'relax-muscles', when: 'If you are lying down' },
    { id: 'put-aside', when: 'If an old memory comes up' },
    { id: 'good-moment', when: 'If you want something good, however small' },
  ],
  moments: [
    { id: 'wait-an-hour', when: 'If you have just heard something' },
    { id: 'walk-in-my-mind', when: 'If you are lying awake' },
  ],
};
/** "Take something quiet instead", and after a number that went up by 3 or more. */
export const QUIET: Offer[] = [
  { id: 'easy-walk', when: 'If you can go out' },
  { id: 'work-with-hands', when: 'If you have to stay in' },
  { id: 'slow-breathing', when: 'If your heart is beating fast' },
];
/** Something for the body: always among the choices after an exercise that goes deep. */
export const FOR_THE_BODY: Offer[] = [
  { id: 'easy-walk', when: 'If you can go out now' },
  { id: 'work-with-hands', when: 'If you have to stay in' },
];
