// TEXTS TO READ: 12 short texts (one idea, one minute) and 21 passages (a few lines by an author).
// They are links at the end of an exercise and on their own page. Never a step, and never on a bad day.
// The quotations are exact. Seneca is quoted from the translation by Aubrey Stewart (free), Freud in our own translation.
// Horney and Klein are still under copyright, so their passages are short. If the app is ever made public, they have to go.
import type { Reading } from './types';

export const READING: Reading[] = [
  {
    id: 'two-ways-to-be-immune', title: 'Two ways to be immune',
    text: [
      'There are two ways to be immune. One is to feel nothing. Karen Horney describes people who are proud that nobody can hurt them. Often these are people who hurt others. And for Melanie Klein, hardening your feelings is a step back, not a strength.',
      'The other way is to be hit, to feel it, and to come back to yourself. For Klein this coming back is the sign of a strong person.',
      'Seneca wrote: "The invulnerable is not that which is never struck, but that which is never wounded." This app asks for a little less: struck, stung, and soon back on your way.',
    ],
  },
  {
    id: 'hurt-twice', title: 'Hurt twice',
    text: [
      'Harsh words can hurt twice. First come the words. Then comes the shame that they could hurt you at all: "It should not have touched me."',
      'Karen Horney calls such sentences the tyranny of the should. They are orders that nobody can follow, because they never ask what was possible at the time.',
      'You do not have to win against the first hurt. But you can leave out the second one.',
    ],
  },
  {
    id: 'why-it-gets-in', title: 'Why some words get in',
    text: [
      'Some words are gone by the evening. Others stay for years. That depends less on how harsh they are than on what they meet in you.',
      'Karen Horney writes: if people already look down on themselves, one remark is enough, and they believe that others look down on them, too. Melanie Klein says that we take in something of the people around us, even of those we hate. And Jay Frankel, after Sándor Ferenczi, writes that people who feel helpless begin to see themselves through the eyes of the one who attacks them.',
      'So a new harsh word is often an old letter in a new envelope. That is why there are exercises for the letter, and others for the voice in you that accepts it.',
    ],
  },
  {
    id: 'where-the-voice-comes-from', title: 'Where does the harsh voice come from? Five answers',
    text: [
      'Psychoanalysts do not agree about this.',
      { name: 'Karen Horney:', text: 'It is not your conscience. It is your own pride, and it gives you orders that nobody can follow. You can learn to tell the two apart.' },
      { name: 'Melanie Klein:', text: 'It is a harsh figure inside you, made of a part of yourself and of your parents, as you took them in when you were small. It loses power when your trust in something good grows.' },
      { name: 'Sándor Ferenczi and Jay Frankel:', text: 'It is the view of someone who attacked you. You took it over so that you would not be left alone.' },
      { name: 'Sigmund Freud, in 1927:', text: 'The same strict voice can also comfort you. It does that in humour. Not everyone has this gift, he says.' },
      { name: 'Edna O\'Shaughnessy:', text: 'In some people it is a voice that only destroys. Then it does not help to work on it. It helps to turn away.' },
      'The app does not decide who is right. The exercises start from different answers, and you will notice which one fits you.',
    ],
  },
  {
    id: 'envy-and-projection', title: 'Envy, jealousy and projection',
    text: [
      'Envy needs two people. One has something, and the other cannot bear it, and wants to take it away or to spoil it. Jealousy needs three: someone could take away the love that is mine. Melanie Klein makes this difference. And what you have made small, you do not have to envy any more.',
      'Projection means that I see in someone else what I do not want to see in myself. Freud adds that it does not land just anywhere. It lands where there is something a little like it, and makes it very big.',
      'So both can be true at once: something small in the sentence is yours, and most of it comes from somewhere else. From outside, nobody can know for sure. That is why the app always says "perhaps".',
    ],
  },
  {
    id: 'how-talk-spreads', title: 'How talk spreads, and what turns it',
    text: [
      'Most of this talk is about someone who is not there. One person says something harsh, a second one agrees, and then it becomes hard for the others to object.',
      'But listeners do not believe everything. In experiments they believed a story much more when several people knew it on their own, and hardly more when they only had it from each other. Talk that came from a rival counted for less.',
      'In school meetings that were filmed, three things turned the talk. Someone said something good before anyone had said something bad. Someone began to talk about another person. Or someone changed the subject. Then the talk mostly moved on. It did not stop.',
      'None of these studies asks what the person they talk about can do. What they show is how much of it happens without you.',
    ],
  },
  {
    id: 'repeating', title: 'Remembering, repeating, working through',
    text: [
      'In 1914 Freud wrote: what has not been worked through does not come back as a memory. It comes back as something that is happening now.',
      'To remember means: it was then. To repeat means: it is happening again, and I do not notice that it is old.',
      'Working through is not the same as going over it again and again. You come back to the same point, but each time from another side, and something changes. It is slow. For Freud it is the part of the work that changes people most. Melanie Klein, too, comes back to the same point "over and over again", with other people and other moments, from today and from back then.',
    ],
  },
  {
    id: 'why-me', title: '"Why me?" and "What exactly?"',
    text: [
      '"Why me?" sounds like a question. But it usually ends in a rule: "I am like that", or "People are like that". Such rules keep a low mood going.',
      '"What exactly happened?" leads to one moment. A moment has a beginning and an end, and after it there is a next step.',
      'In a study with 121 people who were depressed, some were asked to practise this for at least six weeks, 15 to 30 minutes a day, with a trainer on the phone. After eight weeks they were less depressed than people with the usual care, and their thoughts went round in circles less than in people who had learned to relax. It helped more than relaxing only when it had become a habit.',
    ],
  },
  {
    id: 'changing-a-memory', title: 'How an old memory can change',
    text: [
      'You do not have to forget an old memory, and what happened stays as it was. What can change is what it means.',
      'The memory has kept the meaning it had then. What you have learned since has never got in. That is why people in this treatment first think it through, and then go back into the memory as the person they are today, and help.',
      'In two small studies with people who were very afraid of being judged, old memories hurt less a week after one such session with a therapist. Done alone with a long booklet, it helped people who were depressed. With a short booklet there was no clear difference.',
    ],
  },
  {
    id: 'day-after', title: 'The bad day after a good step',
    text: [
      'After a real step forward the old feeling often comes back, sometimes the very next day. It can feel as if everything had only been an illusion.',
      'Karen Horney told her patients about such days beforehand, and called them growing pains. When people understand what is happening, she writes, they come out of it stronger, and each time it gets a little shorter and weaker.',
      'So a bad day after a good one does not mean that you were wrong.',
    ],
  },
  {
    id: 'what-calms-anger', title: 'What calms anger, and what does not',
    text: [
      'Hitting a pillow, shouting, running it off: on average, letting anger out does not make it smaller. Jogging even made it bigger. That is the result of 154 studies with more than 10,000 people. What helped was calming the body.',
      'An easy walk is not the same as a run. In another study, 19 people with depression thought about something painful, and then walked for about 50 minutes. Their mood got better, in the town and even more in a park, although most of them still thought about it on the way.',
    ],
  },
  {
    id: 'first-sting', title: 'Do harsh words get weaker?',
    text: [
      'Not the first sting. In a laboratory, 79 women read the same insults again and again. The first answer of the brain did not get weaker.',
      'But the answer that you give can change. The therapist Christine Padesky practises harsh criticism with people, mild at first, until they can answer calmly for several minutes. She sees that shame often turns into annoyance.',
      'So this practice does not make you numb. It trains your answer.',
    ],
  },

  // ---- passages. "by" is the name in the link "A few lines by ...", "from" stands below the quotation, "words" explains an old word.
  { id: 'thrown-back', by: 'Seneca', quote: 'So injuries of all kinds may by certain circumstances be thrown back and intercepted in mid-course, so that they may be done and yet not received.', from: 'Seneca, On the Firmness of the Wise Person, chapter 7' },
  { id: 'deservedly', by: 'Seneca', quote: 'Do these things befall me deservedly or undeservedly? If deservedly, it is not an insult, but a judicial sentence; if undeservedly, then he who does injustice ought to blush, not I.', words: 'befall: happen to', from: 'Seneca, On the Firmness of the Wise Person, chapter 16' },
  { id: 'envious', by: 'George Crabb', quote: 'The envious man sickens at the sight of enjoyment. He is easy only in the misery of others. All endeavours therefore to satisfy an envious man are fruitless.', from: 'Crabb\'s English Synonyms, quoted by Melanie Klein, Envy and Gratitude, page 182' },
  { id: 'backbiter', by: 'Geoffrey Chaucer', quote: 'for he always put “but” at the end, and follows it with another of greater blame than is the worth of the person.', from: 'Chaucer on people who praise in order to hurt, quoted by Melanie Klein, Envy and Gratitude, page 203' },
  { id: 'verdict', by: 'Karen Horney', quote: 'Self-accusations, by contrast, issue a condemnatory verdict by declaring the whole personality to be no good. And with this verdict they stop.', from: 'Karen Horney, Neurosis and Human Growth, page 131' },
  { id: 'longer-than-the-hurt', by: 'Seneca', quote: 'We all retain our anger longer than we feel our hurt.', from: 'Seneca, On Anger, book 3, chapter 27' },
  { id: 'self-esteem', by: 'Karen Horney', quote: 'It is a long and hard lesson for anybody to learn that others can neither hurt nor establish self-esteem.', from: 'Karen Horney, Neurosis and Human Growth, page 136' },
  { id: 'progress', by: 'Karen Horney', quote: 'It is a sign of progress when the same patient at a later period reverses his position and rather gives himself credit for not having been entirely crushed by the early circumstances.', from: 'Karen Horney, Neurosis and Human Growth, page 69' },
  { id: 'not-to-know', by: 'Seneca', quote: 'he thought that the kindest way to pardon each of them was not to know what his offence had been.', from: 'Seneca about Caesar, who burned the letters, On Anger, book 2, chapter 23' },
  { id: 'goodness', by: 'Melanie Klein', quote: 'Hope and trust in the existence of goodness, as can be observed in everyday life, helps people through great adversity, and effectively counteracts persecution.', from: 'Melanie Klein, Envy and Gratitude, page 194' },
  { id: 'delay', by: 'Seneca', quote: 'The greatest remedy for anger is delay.', from: 'Seneca, On Anger, book 2, chapter 29' },
  { id: 'spiteful-tales', by: 'Seneca', quote: 'He who seeks to know what is said about him, who digs up spiteful tales even if they were told in secret, is himself the destroyer of his own peace of mind.', from: 'Seneca, On Anger, book 3, chapter 11' },
  { id: 'in-secret', by: 'Seneca', quote: 'The man who will tell you nothing save in secret hardly tells you anything at all.', words: 'save: except', from: 'Seneca, On Anger, book 2, chapter 29' },
  { id: 'laugh-first', by: 'Seneca', quote: 'no one is laughed at who begins by laughing at himself.', from: 'Seneca, On the Firmness of the Wise Person, chapter 17' },
  { id: 'childs-play', by: 'Sigmund Freud', quote: 'Look, this is the world that seems so dangerous. Child\'s play, just right for making a joke about it!', from: 'Sigmund Freud, Der Humor, 1927: this is what humour says to us' },
  { id: 'spoil-the-fun', by: 'Seneca', quote: 'it is a sort of revenge to spoil a man\'s enjoyment of the insult he has offered to us.', from: 'Seneca, On the Firmness of the Wise Person, chapter 17' },
  { id: 'calm-face', by: 'Seneca', quote: 'let us make our countenance more composed than usual, our voice milder, our step slower.', words: 'countenance: face', from: 'Seneca, On Anger, book 3, chapter 13' },
  { id: 'prepared', by: 'Seneca', quote: 'The mind is strong enough to bear those evils for which it is prepared.', from: 'Seneca, On Anger, book 3, chapter 37' },
  { id: 'first-step', by: 'Karen Horney', quote: 'To have observed this squarely is not only actually all to his credit but could be a first step toward a gradual recognition of the forces compelling him to appease rather than to assert himself.', from: 'Karen Horney about someone who gave in when he wanted to speak up, Neurosis and Human Growth, page 124' },
  { id: 'shorter-each-time', by: 'Karen Horney', quote: 'Each time the meaning of a repercussion is understood by the patient he comes out of it stronger than before. The repercussions gradually become shorter and less intense.', words: 'repercussion: here, the bad days after a step forward', from: 'Karen Horney, Neurosis and Human Growth, page 362' },
  { id: 'inner-security', by: 'Melanie Klein', quote: 'However, the capacity to emerge from such depressive states, and to regain one\'s feeling of inner security, is in my view the criterion of a well developed personality.', from: 'Melanie Klein, Envy and Gratitude, page 196' },
];

/** Goes with the look back. */
export const LOOK_BACK_READ = ['inner-security'];

const BY_ID = new Map(READING.map((r) => [r.id, r]));
export const readingById = (id: string): Reading | undefined => BY_ID.get(id);
