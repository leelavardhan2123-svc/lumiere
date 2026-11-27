/**
 * Private entrance key for the little world.
 *
 * SECURITY NOTE (important, honest disclosure):
 * This is a *personal surprise lock*, not real security. The check runs
 * in the browser, so anyone who can view the site source can find the key.
 * For genuine access protection, move verification server-side (e.g. an
 * API route that checks the password and sets an httpOnly signed session
 * cookie) and keep only a session *flag* in the frontend.
 *
 * The expected value below is stored as character codes — not as an
 * obvious plain-text string — purely so it does not appear as a single
 * readable word in the shipped bundle.
 */
const EXPECTED_CODES: number[] = [104, 111, 114, 115, 101, 32, 116, 97, 105, 108];

const expectedPassword = (): string => String.fromCharCode(...EXPECTED_CODES);

/** Exact, case-sensitive password check. */
export const isCorrectPassword = (input: string): boolean => {
  const normalized = input.replace(/\s+$/, '');
  return normalized === expectedPassword();
};

export const GATE_COPY = {
  invitationTitle: 'AN INVITATION FOR SOMEONE SPECIAL',
  invitationBody: [
    'Dear Likkitha,',
    'You have a little world waiting for you.',
    'It contains photographs, words, memories, and a few surprises.',
    'Are you ready to enter?',
  ],
  invitationButton: 'YES, LET ME IN',
  preface1: 'THIS LITTLE WORLD IS NOT FOR EVERYONE.',
  preface2: 'But someone special has been invited.',
  welcomeLine: 'Welcome, Likkitha.',
  waitingLine: 'A little world is waiting for you.',
  placeholder: 'Enter your secret password...',
  unlockButton: 'UNLOCK YOUR WORLD',
  wrongKey: "Hmm... that's not the right key.",
  emptyKey: 'The door needs a little key first.',
  accessGranted: 'ACCESS GRANTED',
  unlockSuccess: 'THE LOCK IS OPEN',
  madeIt: 'YOU MADE IT!',
  madeItSub: 'Well, obviously... this place was made for you.',
  madeItComeIn: 'Come in, Likkitha. Your little world is ready.',
  lockPanelTitle: 'This is your little world.',
  lockPanelBody: 'Lock it again whenever you like — nothing will be lost.',
  lockButton: 'LOCK AGAIN',
  doorLine: 'Every special person deserves a special entrance.',
  doorButton: 'OPEN YOUR LITTLE WORLD',
} as const;
