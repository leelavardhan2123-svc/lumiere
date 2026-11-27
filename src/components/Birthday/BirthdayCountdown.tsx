import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  birthdayConfig,
  countdownPlaceholder,
  lateApologyBody,
  lateApologyEyebrow,
  lateApologyHeadline,
} from '@/data/birthday';
import Modal from '@/components/ui/Modal';
import GrandLineScene from '@/components/Birthday/GrandLineScene';

interface Parts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface ParsedDate {
  month: number;
  day: number;
}

const CELLS: { key: keyof Parts; label: string }[] = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
];

function readDate(raw: string | null): ParsedDate | null {
  if (!raw) return null;
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!parts) return null;
  const month = Number(parts[2]);
  const day = Number(parts[3]);
  if (!Number.isInteger(month) || !Number.isInteger(day)) return null;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { month, day };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function cellBorder(index: number): string {
  if (index === 1) return 'border-l border-[var(--border)] px-4 py-7 text-center';
  if (index === 2)
    return 'border-t border-[var(--border)] px-4 py-7 text-center sm:border-t-0 sm:border-l';
  if (index === 3)
    return 'border-l border-t border-[var(--border)] px-4 py-7 text-center sm:border-t-0';
  return 'px-4 py-7 text-center';
}

/**
 * The configurable birthday countdown — placeholder until a real date is set,
 * a celebration when the day arrives, otherwise a ticking glass card.
 */
export default function BirthdayCountdown() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parsed = useMemo(() => readDate(birthdayConfig.date), []);

  let body: ReactNode;

  if (!parsed) {
    body = (
      <div className="space-y-8">
        <GrandLineScene />
        <div className="glass rounded-3xl px-6 py-10 text-center sm:px-12">
          <p className="eyebrow">COUNTING DOWN</p>
          <p className="mt-7 font-serif text-xl italic text-[var(--text-faint)] sm:text-2xl">
            {countdownPlaceholder}
          </p>
          <div className="hairline mx-auto my-8 max-w-xs" />
          <p className="mx-auto max-w-md font-sans text-sm leading-relaxed text-[var(--text-dim)]">
            The countdown wakes up the moment a date is set.
          </p>
          <button type="button" className="btn-outline mt-8" onClick={() => setHelpOpen(true)}>
            HOW TO SET THE DATE
          </button>
        </div>
      </div>
    );
  } else {
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisYear = new Date(now.getFullYear(), parsed.month - 1, parsed.day);
    const isToday =
      now.getMonth() + 1 === parsed.month && now.getDate() === parsed.day;
    const passedThisYear = thisYear.getTime() < todayStart.getTime();
    const target = passedThisYear
      ? new Date(now.getFullYear() + 1, parsed.month - 1, parsed.day)
      : thisYear;
    const diff = Math.max(0, target.getTime() - now.getTime());
    const totalSeconds = Math.floor(diff / 1000);
    const parts: Parts = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };

    if (isToday) {
      body = (
        <div className="space-y-8">
          <GrandLineScene />
          <div className="glass rounded-3xl px-6 py-14 text-center sm:px-12">
            <p className="eyebrow">COUNTING DOWN</p>
            <motion.p
              aria-live="polite"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="gold-text mt-9 font-display text-[clamp(1.8rem,5vw,3.4rem)] leading-tight"
            >
              IT&apos;S YOUR SPECIAL DAY!
            </motion.p>
            <p className="mt-7 font-hand text-xl text-[var(--gold)] sm:text-2xl">
              The balloons are out — enjoy every moment.
            </p>
          </div>
        </div>
      );
    } else {
      const valueOf = (key: keyof Parts): string =>
        key === 'days' ? String(parts.days) : pad(parts[key]);

      body = (
        <div className="space-y-8">
          <GrandLineScene />
          <div className="glass rounded-3xl px-4 py-10 sm:px-10 sm:py-12">
            <div className="text-center">
              <p className="eyebrow">COUNTING DOWN</p>
              {passedThisYear && (
                <p className="mt-4 font-serif text-base italic text-[var(--text-dim)] sm:text-lg">
                  Every day deserves a little celebration.
                </p>
              )}
            </div>

            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4">
              {CELLS.map((cell, i) => (
                <div key={cell.key} className={cellBorder(i)}>
                  <div className="gold-text font-display text-[clamp(2rem,5.5vw,3.6rem)] leading-none tabular-nums">
                    {cell.key === 'seconds' ? (
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={parts.seconds}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.22 }}
                          className="inline-block"
                        >
                          {valueOf(cell.key)}
                        </motion.span>
                      </AnimatePresence>
                    ) : (
                      valueOf(cell.key)
                    )}
                  </div>
                  <p className="mt-3 text-[0.62rem] uppercase tracking-[0.35em] text-[var(--text-faint)]">
                    {cell.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {passedThisYear && (
            <figure className="glass relative mx-auto max-w-2xl rounded-3xl px-7 py-10 text-center sm:px-12">
              <p className="eyebrow">{lateApologyEyebrow}</p>
              <h3 className="mt-5 font-display text-[clamp(1.4rem,3.5vw,2rem)] italic leading-snug text-[var(--text)]">
                {lateApologyHeadline}
              </h3>
              <div className="hairline mx-auto my-6 max-w-[10rem]" />
              <blockquote className="font-serif text-lg leading-relaxed text-[var(--text-dim)] sm:text-xl">
                {lateApologyBody}
              </blockquote>
            </figure>
          )}
        </div>
      );
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-6">
      {body}

      <Modal open={helpOpen} onClose={() => setHelpOpen(false)} label="How to set the date" maxWidth="max-w-lg">
        <p className="eyebrow mb-5">HOW TO SET THE DATE</p>
        <h3 className="font-display text-2xl leading-snug sm:text-3xl">
          A date, when you are ready.
        </h3>
        <div className="hairline my-6" />
        <ol className="space-y-5 font-sans text-sm leading-relaxed text-[var(--text-dim)]">
          <li>
            <span className="mb-2 block text-[0.62rem] uppercase tracking-[0.35em] text-[var(--gold)]">
              Step one
            </span>
            Open <code className="rounded bg-[var(--surface-strong)] px-1.5 py-0.5 text-[var(--gold)]">src/data/birthday.ts</code>
          </li>
          <li>
            <span className="mb-2 block text-[0.62rem] uppercase tracking-[0.35em] text-[var(--gold)]">
              Step two
            </span>
            Set the date field to{' '}
            <code className="rounded bg-[var(--surface-strong)] px-1.5 py-0.5 text-[var(--gold)]">
              date: &apos;YYYY-MM-DD&apos;
            </code>
          </li>
          <li>
            <span className="mb-2 block text-[0.62rem] uppercase tracking-[0.35em] text-[var(--gold)]">
              Step three
            </span>
            Save the file — the countdown takes it from there.
          </li>
        </ol>
        <button type="button" className="btn-outline mt-8" onClick={() => setHelpOpen(false)}>
          GOT IT
        </button>
      </Modal>
    </div>
  );
}
