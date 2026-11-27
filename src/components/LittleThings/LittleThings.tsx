import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { littleThings } from '@/data/littleThings';
import Reveal from '@/components/ui/Reveal';
import Heart from '@/components/Secrets/Heart';

/** Six small things, each one worth naming. */
export default function LittleThings() {
  const [openId, setOpenId] = useState<string | null>(littleThings[0]?.id ?? null);

  return (
    <div className="mx-auto w-full max-w-7xl px-6">
      <header className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow">The Little Things</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.7rem)] leading-[1.08] tracking-[0.02em] text-balance">
            The Little Things That Matter.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-5 flex items-center justify-center gap-2">
            <p className="max-w-lg font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
              Little things, collected quietly, become the whole picture.
            </p>
            <Heart id="heart-5" hint="among the little things" />
          </div>
        </Reveal>
      </header>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {littleThings.map((thing, index) => {
          const open = openId === thing.id;
          return (
            <Reveal key={thing.id} delay={(index % 3) * 0.07}>
              <motion.button
                type="button"
                onClick={() => setOpenId(open ? null : thing.id)}
                aria-expanded={open}
                className={`group relative flex h-full w-full flex-col items-start overflow-hidden rounded-2xl border p-6 text-left transition-colors duration-500 sm:p-7 ${
                  open
                    ? 'border-gold/60 bg-[var(--surface-strong)]'
                    : 'border-[var(--border-soft)] bg-[var(--surface)] hover:border-[var(--border)]'
                }`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-6 font-display text-[5.5rem] leading-none text-[var(--gold)] opacity-[0.07]"
                >
                  {thing.num}
                </span>
                <span className="flex w-full items-start justify-between gap-4">
                  <span className="font-sans text-[0.55rem] uppercase tracking-[0.34em] text-[var(--gold)]">
                    Little thing {thing.num}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                      open
                        ? 'rotate-45 border-[var(--gold)] text-[var(--gold)]'
                        : 'border-[var(--border)] text-[var(--text-faint)] group-hover:border-gold/60 group-hover:text-[var(--gold)]'
                    }`}
                    aria-hidden
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </span>

                <span className="mt-5 block font-serif text-xl leading-snug text-[var(--text)] sm:text-[1.4rem]">
                  {thing.title}
                </span>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.span
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 0.65, 0.3, 1] }}
                      className="block overflow-hidden"
                    >
                      <span className="mt-3 block font-serif text-sm leading-relaxed text-[var(--text-dim)]">
                        {thing.description}
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>

                <span
                  aria-hidden
                  className={`mt-5 block h-px w-10 bg-[var(--gold)] transition-all duration-500 ${
                    open ? 'w-16 opacity-80' : 'opacity-30'
                  }`}
                />
              </motion.button>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
