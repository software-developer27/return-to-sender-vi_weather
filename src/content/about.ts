// THE ABOUT PAGE.
export const ABOUT: { heading: string; text?: string[]; list?: string[] }[] = [
  {
    heading: 'Return to Sender',
    text: ['Harsh words are like a letter. A letter that was sent has not yet been accepted. This app helps you to look at what was said, to keep what is yours, to send back what is not, and to go on with your own life. A short sting is allowed.'],
  },
  {
    heading: 'What it does not do',
    list: [
      'It never says that you only imagine it, or that you are too sensitive.',
      'It never says what something means. It asks, and a question may stay open.',
      'It never says what kind of person someone is. It keeps no list of people and does not count what they did.',
      'No exercise needs the others to understand you, to say sorry, or to stop.',
      'It sends nothing to anyone. What you write stays on this device.',
      'It does not remind you, and it does not count days.',
    ],
  },
  {
    heading: 'Where the exercises come from',
    list: [
      'Psychoanalysis: Sigmund Freud, Sándor Ferenczi and Jay Frankel, Melanie Klein, Karen Horney',
      'Social psychology: Nicole Hess and Edward Hagen; Tim Hallett, Brent Harger and Donna Eder; David Chester and others',
      'Cognitive behavioural therapy: Jennifer Wild and David Clark; Edward Watkins and others; Christine Padesky',
      'The body: Marc Berman and others; Sophie Kjærvik and Brad Bushman',
      'Kindness to yourself, sleep, writing, philosophy: Allison Kelly and others; Michael Scullin and others; David Sbarra and others; Seneca',
      'Some exercises are new. They were made for this app out of these texts.',
    ],
  },
];

/** A text to read on the About page. */
export const ABOUT_READ = ['two-ways-to-be-immune'];
