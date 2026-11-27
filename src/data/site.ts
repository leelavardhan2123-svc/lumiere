export interface NavItem {
  id: string;
  num: string;
  label: string;
}

/** Primary navigation — seven chapters of the little world. */
export const NAV_ITEMS: NavItem[] = [
  { id: 'home', num: '01', label: 'HOME' },
  { id: 'her-world', num: '02', label: 'HER WORLD' },
  { id: 'the-story', num: '03', label: 'THE STORY' },
  { id: 'little-things', num: '04', label: 'LITTLE THINGS' },
  { id: 'the-letter', num: '05', label: 'THE LETTER' },
  { id: 'birthday-magic', num: '06', label: 'BIRTHDAY MAGIC' },
  { id: 'secret-surprise', num: '07', label: 'SECRET SURPRISE' },
];

export const SITE_META = {
  title: 'LUMIÈRE',
  tagline: 'A WORLD MADE FOR LIKKITHA.',
  subtitle: 'A little universe, created especially for you.',
  author: 'LEELA VARDHAN',
  authorName: 'Leela Vardhan',
  dedicatedTo: 'Likkitha',
} as const;
