// SIGNS OF CHANGE: what would be different in real life. They are more important than any number in the app.
// They come from the brief. You can also change the first five in the app, under My changes.
import type { Sign } from './types';

export const SIGNS: Sign[] = [
  { id: 'not-worse', text: 'I did not feel worse because of what was said.', below: 'A short sting is allowed.' },
  { id: 'carry-on', text: 'I met someone or passed a place from back then, and carried on with what I was doing.' },
  { id: 'tell-it-short', text: 'I told an old memory in two or three sentences, and then talked about something else.' },
  { id: 'sleep-as-usual', text: 'I heard something new about me, and slept as usual that night.' },
  { id: 'calm-answer', text: 'I answered a harsh remark with one calm sentence, or with none, and carried on.' },
];

/** Small signs that come earlier. */
export const SMALL_SIGNS: Sign[] = [
  { id: 'over-sooner', text: 'The sting was over sooner.' },
  { id: 'annoyed', text: 'I was annoyed instead of ashamed.' },
  { id: 'what-before-why', text: 'I asked "What exactly happened?" before I asked "Why me?"' },
];

/** The app suggests looking back after this many days. */
export const LOOK_BACK_DAYS = 14;
