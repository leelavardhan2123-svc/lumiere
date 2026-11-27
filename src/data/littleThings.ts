/**
 * LITTLE THINGS — six small appreciations revealed on hover.
 * Titles are the anchor copy; descriptions are free to reword.
 */
export interface LittleThing {
  id: string;
  num: string;
  title: string;
  description: string;
}

export const littleThings: LittleThing[] = [
  {
    id: 'thing-01',
    num: '01',
    title: 'Your smile.',
    description: 'A smile like that has a way of softening the whole day.',
  },
  {
    id: 'thing-02',
    num: '02',
    title: 'The way you listen.',
    description:
      'You listen with a patience that makes everything feel easier to say.',
  },
  {
    id: 'thing-03',
    num: '03',
    title: 'How you never judge me.',
    description:
      'Never being judged is a rare gift, and you give it so freely.',
  },
  {
    id: 'thing-04',
    num: '04',
    title: 'Being there when things get difficult.',
    description:
      'Showing up when things get hard is the truest form of care.',
  },
  {
    id: 'thing-05',
    num: '05',
    title: 'Sharing happiness.',
    description:
      'Happiness multiplies the moment it is shared with someone like you.',
  },
  {
    id: 'thing-06',
    num: '06',
    title: 'Simply being yourself.',
    description:
      'There is something quietly wonderful about being exactly who you are.',
  },
];
