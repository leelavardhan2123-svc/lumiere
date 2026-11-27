/**
 * CONSTELLATION — 20 stars on a heart-shaped map (x/y in percent).
 * Coordinates shape the heart; messages are the gratitude lines. Both editable.
 */
export interface ConstellationStar {
  id: string;
  x: number;
  y: number;
  message: string;
}

export const constellationStars: ConstellationStar[] = [
  {
    id: 'star-1',
    x: 50,
    y: 38.3,
    message: 'Thank you for never judging me.',
  },
  {
    id: 'star-2',
    x: 51.2,
    y: 33.9,
    message: 'Thank you for staying during difficult situations.',
  },
  {
    id: 'star-3',
    x: 58.3,
    y: 25.6,
    message: 'Thank you for sharing my happiness.',
  },
  {
    id: 'star-4',
    x: 71.6,
    y: 22,
    message: 'Thank you for being yourself.',
  },
  {
    id: 'star-5',
    x: 85.1,
    y: 28,
    message: 'Thank you for listening without ever rushing me.',
  },
  {
    id: 'star-6',
    x: 90.8,
    y: 40.6,
    message: 'Thank you for your honesty and your kindness.',
  },
  {
    id: 'star-7',
    x: 85.1,
    y: 54.5,
    message: 'Thank you for the light you bring to ordinary days.',
  },
  {
    id: 'star-8',
    x: 71.6,
    y: 66.9,
    message: 'Thank you for believing in me, even quietly.',
  },
  {
    id: 'star-9',
    x: 58.3,
    y: 77.9,
    message: 'Thank you for making space for the real me.',
  },
  {
    id: 'star-10',
    x: 51.2,
    y: 86.5,
    message: 'Thank you for your patience and your warmth.',
  },
  {
    id: 'star-11',
    x: 50,
    y: 90,
    message: 'Thank you for celebrating the small victories with me.',
  },
  {
    id: 'star-12',
    x: 48.8,
    y: 86.5,
    message: 'Thank you for your gentle and honest words.',
  },
  {
    id: 'star-13',
    x: 41.7,
    y: 77.9,
    message: 'Thank you for staying kind in a hurried world.',
  },
  {
    id: 'star-14',
    x: 28.4,
    y: 66.9,
    message: 'Thank you for the comfort of your presence.',
  },
  {
    id: 'star-15',
    x: 14.9,
    y: 54.5,
    message: 'Thank you for being a safe place to be honest.',
  },
  {
    id: 'star-16',
    x: 9.2,
    y: 40.6,
    message: 'Thank you for your generous heart.',
  },
  {
    id: 'star-17',
    x: 14.9,
    y: 28,
    message: 'Thank you for reminding me to be myself.',
  },
  {
    id: 'star-18',
    x: 28.4,
    y: 22,
    message: 'Thank you for caring so quietly and so deeply.',
  },
  {
    id: 'star-19',
    x: 41.7,
    y: 25.6,
    message: 'Thank you for trusting me with your thoughts.',
  },
  {
    id: 'star-20',
    x: 48.8,
    y: 33.9,
    message: 'Thank you for being a rare kind of friend.',
  },
];
