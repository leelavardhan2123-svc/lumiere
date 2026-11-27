/**
 * TIME CAPSULE — four sealed notes, each opened by its own button.
 * Labels and messages are editable; ids and buttonLabel power the UI.
 */
export interface Capsule {
  id: string;
  label: string;
  buttonLabel: string;
  message: string;
}

export const timeCapsules: Capsule[] = [
  {
    id: 'capsule-1',
    label: "Open when you're sad.",
    buttonLabel: 'OPEN',
    message:
      'Even difficult days pass. Never forget that you deserve happiness.',
  },
  {
    id: 'capsule-2',
    label: "Open when you're happy.",
    buttonLabel: 'OPEN',
    message: 'Keep smiling. Your happiness deserves to be celebrated.',
  },
  {
    id: 'capsule-3',
    label: 'Open when you need motivation.',
    buttonLabel: 'OPEN',
    message:
      'Never underestimate yourself. You are capable of beautiful things.',
  },
  {
    id: 'capsule-4',
    label: 'Open whenever you miss this little world.',
    buttonLabel: 'OPEN',
    message:
      "Some people are worth appreciating every single day. I'm glad I met you.",
  },
];
