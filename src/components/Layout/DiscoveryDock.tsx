import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Heart, Sparkles, X } from 'lucide-react';
import { DISCOVERY_IDS, DISCOVERY_LABELS, HEART_IDS } from '@/data/secrets';
import { useDiscovery } from '@/context/DiscoveryContext';

/** A small compass that remembers every hidden thing she has found. */
export default function DiscoveryDock() {
  const [open, setOpen] = useState(false);
  const { discovered, foundCount, total, percent, heartsFound } = useDiscovery();

  const circumference = 2 * Math.PI * 20;

  return (
    <div className="fixed bottom-4 right-4 z-[75] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 0.65, 0.3, 1] }}
            className="glass-strong absolute bottom-full right-0 mb-3 flex max-h-[min(70vh,32rem)] w-[min(88vw,21rem)] flex-col overflow-hidden rounded-2xl shadow-[0_28px_80px_rgba(0,0,0,0.5)]"
            role="dialog"
            aria-label="Your little discoveries"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-soft)] px-5 py-4">
              <div>
                <p className="eyebrow">The Little Compass</p>
                <p className="mt-2 font-serif text-sm italic text-[var(--text-dim)]">
                  {foundCount} of {total} little things found.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close discoveries"
                className="rounded-full p-1.5 text-[var(--text-faint)] transition hover:text-[var(--gold)]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex items-center gap-3 border-b border-[var(--border-soft)] px-5 py-3">
              <div className="flex items-center gap-1.5">
                {HEART_IDS.map((id) => (
                  <Heart
                    key={id}
                    className={`h-3.5 w-3.5 transition-colors ${
                      discovered[id] ? 'text-[var(--rose)]' : 'text-[var(--text-faint)] opacity-40'
                    }`}
                    fill={discovered[id] ? 'currentColor' : 'none'}
                    strokeWidth={1.6}
                    aria-hidden
                  />
                ))}
              </div>
              <span className="font-sans text-[0.55rem] uppercase tracking-[0.26em] text-[var(--text-faint)]">
                {heartsFound} / 5 hidden hearts
              </span>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
              <ul className="space-y-0.5">
                {DISCOVERY_IDS.map((id) => {
                  const found = Boolean(discovered[id]);
                  return (
                    <li
                      key={id}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 ${
                        found ? 'text-[var(--text-dim)]' : 'text-[var(--text-faint)]'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          found
                            ? 'border-gold/60 bg-gold/15 text-[var(--gold)]'
                            : 'border-[var(--border-soft)] text-transparent'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                      </span>
                      <span className="font-sans text-[0.65rem] tracking-wide">
                        {DISCOVERY_LABELS[id] ?? id}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-[var(--border-soft)] px-5 py-3">
              <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--surface-strong)]">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-[var(--gold-deep)] to-[var(--gold-bright)]"
                  animate={{ width: `${percent}%` }}
                  transition={{ type: 'spring', stiffness: 80, damping: 20 }}
                />
              </div>
              <p className="mt-2 font-serif text-[0.72rem] italic text-[var(--text-faint)]">
                Every hidden thing leads to another.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open your discovery compass"
        className="group flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-soft/95 py-1.5 pl-1.5 pr-4 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:border-[var(--gold)]"
      >
        <span className="relative flex h-10 w-10 items-center justify-center">
          <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 44 44" aria-hidden>
            <circle cx="22" cy="22" r="20" fill="none" stroke="var(--border-soft)" strokeWidth="2" />
            <circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (percent / 100) * circumference}
              style={{ transition: 'stroke-dashoffset 0.7s ease' }}
            />
          </svg>
          <span className="flex flex-col items-center leading-none">
            <span className="font-display text-[0.72rem] tabular-nums text-[var(--gold)]">
              {percent}%
            </span>
          </span>
        </span>
        <span className="flex flex-col items-start leading-tight">
          <span className="font-sans text-[0.52rem] uppercase tracking-[0.26em] text-[var(--text-faint)]">
            Discoveries
          </span>
          <span className="flex items-center gap-1 font-serif text-xs italic text-[var(--text-dim)]">
            {foundCount} / {total}
            <Sparkles className="h-3 w-3 text-[var(--gold)]" strokeWidth={1.5} aria-hidden />
          </span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--text-faint)] transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={1.6}
          aria-hidden
        />
      </button>
    </div>
  );
}
