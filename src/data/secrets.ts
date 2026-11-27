/**
 * ============================================================
 * SECRET CONTENT, DISCOVERY REGISTRY & THE LITTLE ADVENTURE
 * ============================================================
 *
 * Everything here is editable. Replace the messages with your own
 * words any time — no other file needs to change.
 */

/* ------------------------------------------------------------
 * Discovery tracker — every hidden thing she can find.
 * Progress % = discovered / total.
 * ------------------------------------------------------------ */
export const DISCOVERY_IDS: string[] = [
  'heart-1',
  'heart-2',
  'heart-3',
  'heart-4',
  'heart-5',
  'letter-opened',
  'secret-photo',
  'secret-message',
  'hidden-star',
  'treasure',
  'memory-jar',
  'capsule-1',
  'capsule-2',
  'capsule-3',
  'capsule-4',
  'constellation',
  'compliment',
  'wish',
  'candle',
  'scrapbook',
  'slideshow',
  'random-moment',
  'adventure',
  'secret-room',
];

export const HEART_IDS: string[] = ['heart-1', 'heart-2', 'heart-3', 'heart-4', 'heart-5'];

export const DISCOVERY_LABELS: Record<string, string> = {
  'heart-1': 'A hidden heart',
  'heart-2': 'A hidden heart',
  'heart-3': 'A hidden heart',
  'heart-4': 'A hidden heart',
  'heart-5': 'A hidden heart',
  'letter-opened': 'The letter, opened',
  'secret-photo': 'The secret photograph',
  'secret-message': 'A secret message',
  'hidden-star': 'The hidden star',
  treasure: 'The final treasure',
  'memory-jar': 'A note from the jar',
  'capsule-1': 'Time capsule I',
  'capsule-2': 'Time capsule II',
  'capsule-3': 'Time capsule III',
  'capsule-4': 'Time capsule IV',
  constellation: 'The constellation',
  compliment: 'A little compliment',
  wish: 'A wish made',
  candle: 'A birthday candle',
  scrapbook: 'The scrapbook',
  slideshow: 'The Likkitha Collection',
  'random-moment': 'A random moment',
  adventure: 'The little adventure',
  'secret-room': 'The secret room',
};

/* ------------------------------------------------------------
 * A. THE SECRET PHOTOGRAPH (locked frame)
 * ------------------------------------------------------------ */
export const secretPhoto = {
  id: 'secret-photo',
  prompt: "There's a picture waiting for you.",
  lockedLabel: 'A photograph, kept for later.',
  /** Replace with the real file once selected, e.g. 'secret.jpg' */
  filename: null as string | null,
  category: 'featured' as const,
  caption: 'A little moment, kept as a surprise.',
};

/* ------------------------------------------------------------
 * B. THE SECRET MESSAGE (locked envelope)
 * ------------------------------------------------------------ */
export const secretMessage = {
  id: 'secret-message',
  prompt: 'Some words are better kept as surprises.',
  title: 'A note, quietly kept',
  body: [
    'Hey Likkitha,',
    'If you are reading this, you went looking for hidden things — and that suits you perfectly.',
    'Not everything I wanted to say needed a big section of its own. Some things are better kept as small surprises, discovered slowly.',
    'So here is the short version: I am genuinely glad our paths crossed, I am grateful you stayed through the difficult days, and I hope this little world makes you smile at least once.',
    'Thank you for being someone I never have to pretend around.',
    '',
    '— Leela Vardhan',
  ],
};

/* ------------------------------------------------------------
 * C. THE FINAL SECRET (hidden star)
 * ------------------------------------------------------------ */
export const finalSecret = {
  id: 'hidden-star',
  prompt: 'A tiny star has been hiding here all along.',
  message: 'You found the star that was waiting for you. Some lights only show up for the right person.',
  signature: '— Leela Vardhan',
};

/* ------------------------------------------------------------
 * THE FINAL LOCKED TREASURE
 * ------------------------------------------------------------ */
export const treasure = {
  id: 'treasure',
  heading: 'ONE LAST THING...',
  prompt: 'A golden box is waiting at the end of everything.',
  message: [
    'Likkitha,',
    'You may forget some little things about this website someday.',
    'But I hope you never forget that someone genuinely appreciates having you in their life.',
    'Thank you for being part of my BTech journey.',
    'Keep smiling.',
  ],
  signature: '— Leela Vardhan',
};

/* ------------------------------------------------------------
 * A LITTLE ADVENTURE — five optional interactions
 * ------------------------------------------------------------ */
export interface AdventureTask {
  id: string;
  num: string;
  title: string;
  hint: string;
  /** discovery id that marks this task complete */
  completesOn: string;
  reward: string;
}

export const adventureTasks: AdventureTask[] = [
  {
    id: 'task-heart',
    num: '01',
    title: 'Find the hidden heart',
    hint: 'Five tiny hearts are hiding across this little world. One of them is waiting very near this page.',
    completesOn: 'heart-1',
    reward: 'You have a careful eye — and a kind one.',
  },
  {
    id: 'task-message',
    num: '02',
    title: 'Discover the secret message',
    hint: 'Somewhere in THE LETTER, a smaller envelope is hiding behind the big one.',
    completesOn: 'secret-message',
    reward: 'Some words really are better kept as surprises.',
  },
  {
    id: 'task-photo',
    num: '03',
    title: 'Reveal a mystery photograph',
    hint: 'A locked picture frame is waiting in SECRET SURPRISE. Give it a gentle click.',
    completesOn: 'secret-photo',
    reward: 'Mystery unlocked — one more moment to keep.',
  },
  {
    id: 'task-envelope',
    num: '04',
    title: 'Open a surprise envelope',
    hint: 'The time capsules live inside THE LETTER. Open any one of them.',
    completesOn: 'capsule-1',
    reward: 'A little message, saved exactly for a day like this.',
  },
  {
    id: 'task-stars',
    num: '05',
    title: 'Collect five glowing stars',
    hint: 'In LITTLE THINGS, a constellation is quietly glowing. Touch five of its stars.',
    completesOn: 'constellation',
    reward: 'Five little lights — a constellation of kindness.',
  },
];

export const adventureCompleteMessage =
  'You finished the little adventure. Every single detail of this place was created with you in mind.';

/* ------------------------------------------------------------
 * Secret room copy
 * ------------------------------------------------------------ */
export const secretRoom = {
  title: 'THE SECRET ROOM',
  line1: 'Not everything special needs a big explanation.',
  line2: "I'm genuinely glad that I met you.",
  signature: '— Leela Vardhan',
  entryHint: 'A soft glow has been waiting for you…',
};
