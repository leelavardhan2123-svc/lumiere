/**
 * SCRAPBOOK — polaroid pages with tape colours and photo references.
 * `photoId` must match an existing photo id; captions and messages are editable.
 */
export interface ScrapbookPage {
  id: string;
  caption: string;
  message: string;
  photoId: string;
  tape: 'gold' | 'rose' | 'lavender';
}

export const scrapbookPages: ScrapbookPage[] = [
  {
    id: 'page-01',
    caption: 'the smile that stays',
    message: 'Your smile has a way of making everything feel lighter.',
    photoId: 's-01',
    tape: 'gold',
  },
  {
    id: 'page-02',
    caption: 'soft light, quiet grace',
    message: 'There is a quiet grace in the way you carry yourself.',
    photoId: 'p-01',
    tape: 'rose',
  },
  {
    id: 'page-03',
    caption: 'simply being herself',
    message: 'Being yourself is one of the loveliest things about you.',
    photoId: 'p-02',
    tape: 'lavender',
  },
  {
    id: 'page-04',
    caption: 'a moment worth keeping',
    message: "Ordinary moments become something worth keeping when you're in them.",
    photoId: 'c-01',
    tape: 'gold',
  },
  {
    id: 'page-05',
    caption: 'little details, unposed',
    message: 'You notice the beauty in the small, unnoticed things.',
    photoId: 'c-02',
    tape: 'rose',
  },
  {
    id: 'page-06',
    caption: 'kept close, always',
    message: 'You are appreciated more than any single page could hold.',
    photoId: 'f-01',
    tape: 'lavender',
  },
  {
    id: 'page-07',
    caption: 'some light worth framing',
    message: 'Some people simply deserve their own little corner of the world.',
    photoId: 'ft-01',
    tape: 'gold',
  },
];
