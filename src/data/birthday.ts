/**
 * ============================================================
 * BIRTHDAY CONFIGURATION
 * ============================================================
 *
 * SET LIKKITHA'S BIRTHDAY HERE when you know the exact date.
 * The birth date is intentionally NOT invented.
 *
 * Format: 'YYYY-MM-DD'  (e.g. '2026-11-18')
 * Set to `null` until you are ready — the countdown will show
 * a gentle placeholder instead of guessing.
 */
export interface BirthdayConfig {
  /** Her birthday in 'YYYY-MM-DD', or null until you set it */
  date: string | null;
  /** Year label used in celebratory copy (e.g. 2026) */
  year: number;
}

export const birthdayConfig: BirthdayConfig = {
  date: '2026-11-23',
  year: new Date().getFullYear(),
};

export const birthdayHeadline = 'THE UNIVERSE IS A LITTLE BRIGHTER TODAY.';
export const birthdayReveal = 'HAPPY BIRTHDAY, LIKKITHA!';
export const birthdayMessage =
  'May this year bring you happiness, beautiful opportunities, endless smiles, and everything your heart wishes for.';
export const birthdayCandleMessage =
  'A wish has been made for you — may it find its way to the sky.';

/** Late apology — shown because the birthday wish arrived after the day */
export const lateApologyEyebrow = 'A NOTE I OWE YOU';
export const lateApologyHeadline = 'I am sorry for not wishing at time.';
export const lateApologyBody =
  'Your day arrived and I let it pass without saying the one thing I wanted you to hear first. That was my mistake, not yours. The wish was never late in my heart — only in my words. So here it is, a little past due, and meant just as much: happy birthday, Likkitha.';

/** Countdown placeholder shown until a real date is configured */
export const countdownPlaceholder = 'Set the date in src/data/birthday.ts';
