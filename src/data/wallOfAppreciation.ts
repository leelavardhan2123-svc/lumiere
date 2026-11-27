/**
 * WALL OF APPRECIATION — big editorial type on the wall.
 * `size` controls the typographic scale; the messages are editable.
 */
export interface WallLine {
  text: string;
  size: 'sm' | 'md' | 'lg' | 'xl';
}

export const wallLines: WallLine[] = [
  { text: 'You are appreciated.', size: 'lg' },
  { text: 'You deserve happiness.', size: 'xl' },
  { text: 'Your presence matters.', size: 'md' },
  { text: 'Your smile matters.', size: 'sm' },
  { text: 'You should never doubt your worth.', size: 'lg' },
  { text: "You don't need to be perfect to be special.", size: 'md' },
  { text: 'You deserve people who understand you.', size: 'xl' },
];
