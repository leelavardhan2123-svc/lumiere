import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Compass, Sparkles } from 'lucide-react';
import { adventureCompleteMessage, adventureTasks } from '@/data/secrets';
import { useDiscovery } from '@/context/DiscoveryContext';
import Reveal from '@/components/ui/Reveal';
import Heart from '@/components/Secrets/Heart';

/** The optional five-step treasure trail through the little world. */
export default function Adventure() {
  const { isDiscovered, discover } = useDiscovery();
  const completedRef = useRef(false);

  const completedCount = adventureTasks.filter((task) => isDiscovered(task.completesOn)).length;
  const total = adventureTasks.length;
  const allDone = completedCount === total;

  useEffect(() => {
    if (allDone && !completedRef.current) {
      completedRef.current = true;
      discover('adventure');
    }
  }, [allDone, discover]);

  return (
    <div className="mx-auto w-full max-w-4xl px-6">
      <header className="text-center">
        <Reveal>
          <p className="eyebrow flex items-center justify-center gap-2">
            <Compass className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden />
            The Little Adventure
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] tracking-[0.02em]">
            Five Small Things To Find.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-4 flex items-center justify-center gap-2">
            <p className="max-w-lg font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
              Nothing is required. But if you like hidden things, this trail is yours.
            </p>
            <Heart id="heart-1" hint="at the start of the adventure" />
          </div>
        </Reveal>
      </header>

      <div className="mt-9 flex items-center justify-center gap-3">
        <div className="h-1 w-40 overflow-hidden rounded-full bg-[var(--surface-strong)] sm:w-56">
          <motion.span
            className="block h-full rounded-full bg-gradient-to-r from-[var(--gold-deep)] to-[var(--gold-bright)]"
            animate={{ width: `${(completedCount / total) * 100}%` }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
          />
        </div>
        <span className="font-sans text-[0.56rem] uppercase tracking-[0.28em] text-[var(--text-faint)]">
          {completedCount} / {total}
        </span>
      </div>

      <ol className="mt-10 space-y-3">
        {adventureTasks.map((task, index) => {
          const done = isDiscovered(task.completesOn);
          return (
            <Reveal key={task.id} delay={(index % 3) * 0.05}>
              <li
                className={`relative flex items-start gap-4 rounded-2xl border p-5 transition-colors duration-500 sm:gap-5 sm:p-6 ${
                  done
                    ? 'border-gold/40 bg-[var(--surface-strong)]'
                    : 'border-[var(--border-soft)] bg-[var(--surface)]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-sans text-[0.6rem] tracking-[0.12em] transition-colors duration-500 ${
                    done
                      ? 'border-[var(--gold)] bg-gold/15 text-[var(--gold)]'
                      : 'border-[var(--border)] text-[var(--text-faint)]'
                  }`}
                  aria-hidden
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={2.2} /> : task.num}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p
                      className={`font-serif text-lg leading-snug transition-colors duration-500 ${
                        done ? 'text-[var(--gold)]' : 'text-[var(--text)]'
                      }`}
                    >
                      {task.title}
                    </p>
                    {done && (
                      <span className="font-sans text-[0.5rem] uppercase tracking-[0.26em] text-gold/80">
                        found
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-serif text-sm italic leading-relaxed text-[var(--text-dim)]">
                    {task.hint}
                  </p>
                  {done && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 font-hand text-base text-[var(--gold)]"
                    >
                      {task.reward}
                    </motion.p>
                  )}
                </div>
              </li>
            </Reveal>
          );
        })}
      </ol>

      {allDone && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-8 rounded-2xl border border-gold/40 bg-gold/5 px-6 py-7 text-center"
        >
          <Sparkles className="mx-auto h-5 w-5 text-[var(--gold)]" strokeWidth={1.3} aria-hidden />
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-[var(--text)] sm:text-xl">
            {adventureCompleteMessage}
          </p>
        </motion.div>
      )}
    </div>
  );
}
