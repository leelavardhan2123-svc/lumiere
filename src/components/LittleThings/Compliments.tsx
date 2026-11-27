import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Feather } from 'lucide-react';
import { compliments } from '@/data/compliments';
import { useDiscovery } from '@/context/DiscoveryContext';
import Reveal from '@/components/ui/Reveal';
import GoldButton from '@/components/ui/GoldButton';

/** A small book of compliments, turned one page at a time. */
export default function Compliments() {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [direction, setDirection] = useState(1);
  const { discover } = useDiscovery();

  const current = compliments[index] ?? compliments[0] ?? '';

  const begin = () => {
    setStarted(true);
    discover('compliment');
  };

  const turn = (step: 1 | -1) => {
    setDirection(step);
    setIndex((prev) => (prev + step + compliments.length) % compliments.length);
    if (!started) begin();
    else discover('compliment');
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow">A Little Book Of Compliments</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] tracking-[0.02em]">
              A Page For The Days You Forget.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-md font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
              {compliments.length} small truths, kept here in case you ever need reminding.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <GoldButton variant="outline" onClick={() => turn(1)}>
                {started ? 'Turn the page' : 'Open the little book'}
              </GoldButton>
              {started && (
                <span className="font-sans text-[0.58rem] uppercase tracking-[0.28em] text-[var(--text-faint)]">
                  {String(index + 1).padStart(2, '0')} / {compliments.length}
                </span>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="relative mx-auto w-full max-w-md" style={{ perspective: 1200 }}>
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)]"
            />
            <div className="glass-strong relative min-h-[19rem] overflow-hidden rounded-2xl px-7 py-9 sm:px-9">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-sans text-[0.54rem] uppercase tracking-[0.32em] text-[var(--gold)]">
                  <Feather className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden />
                  gently said
                </span>
                <span className="font-display text-xs tabular-nums tracking-[0.2em] text-[var(--text-faint)]">
                  {started ? `${String(index + 1).padStart(2, '0')} / ${compliments.length}` : '—'}
                </span>
              </div>

              <div className="relative mt-7 flex min-h-[9rem] items-center justify-center">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.blockquote
                    key={started ? index : 'closed'}
                    custom={direction}
                    initial={{ opacity: 0, rotateY: direction * 55, x: direction * 18 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={{ opacity: 0, rotateY: direction * -55, x: direction * -18 }}
                    transition={{ duration: 0.55, ease: [0.22, 0.65, 0.3, 1] }}
                    className="text-center font-serif text-xl italic leading-relaxed text-[var(--text)] sm:text-2xl"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {started ? (
                      <>
                        <span aria-hidden className="mr-1 text-[var(--gold)]">
                          &ldquo;
                        </span>
                        {current}
                        <span aria-hidden className="ml-1 text-[var(--gold)]">
                          &rdquo;
                        </span>
                      </>
                    ) : (
                      <span className="text-[var(--text-faint)]">
                        A little book, closed for now.
                        <br />
                        Open it when you are ready.
                      </span>
                    )}
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-soft)] pt-4">
                <button
                  type="button"
                  onClick={() => turn(-1)}
                  aria-label="Previous compliment"
                  className="flex items-center gap-1.5 font-sans text-[0.54rem] uppercase tracking-[0.24em] text-[var(--text-faint)] transition hover:text-[var(--gold)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                  Back
                </button>
                <span aria-hidden className="h-1 w-1 rounded-full bg-[var(--gold)]" />
                <button
                  type="button"
                  onClick={() => turn(1)}
                  aria-label="Next compliment"
                  className="flex items-center gap-1.5 font-sans text-[0.54rem] uppercase tracking-[0.24em] text-[var(--text-faint)] transition hover:text-[var(--gold)]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
