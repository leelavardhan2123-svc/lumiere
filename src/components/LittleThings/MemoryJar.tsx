import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { memoryJarMessages } from '@/data/messages';
import { useDiscovery } from '@/context/DiscoveryContext';
import Reveal from '@/components/ui/Reveal';
import GoldButton from '@/components/ui/GoldButton';

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = out[i];
    const b = out[j];
    if (a !== undefined && b !== undefined) {
      out[i] = b;
      out[j] = a;
    }
  }
  return out;
}

/** A jar full of small notes, each one waiting for the right moment. */
export default function MemoryJar() {
  const [note, setNote] = useState<string | null>(null);
  const [noteKey, setNoteKey] = useState(0);
  const bagRef = useRef<string[]>([]);
  const { discover } = useDiscovery();

  const draw = useCallback(() => {
    if (bagRef.current.length === 0) {
      bagRef.current = shuffle(memoryJarMessages);
    }
    const next = bagRef.current[0];
    if (!next) return;
    bagRef.current = bagRef.current.slice(1);
    setNote(next);
    setNoteKey((prev) => prev + 1);
    discover('memory-jar');
  }, [discover]);

  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto flex w-full max-w-sm flex-col items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-6 bottom-2 top-10 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 40%, rgba(216,189,138,0.4), transparent 65%)',
              }}
            />

            {/* jar lid */}
            <div className="relative z-10 h-5 w-36 rounded-t-md border border-gold/60 bg-gradient-to-b from-[var(--gold-deep)] to-[var(--burgundy)] shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
              <span
                aria-hidden
                className="absolute inset-x-3 top-1 h-px bg-gold-bright/70"
              />
            </div>

            {/* jar body */}
            <div className="relative z-10 h-64 w-48 overflow-hidden rounded-b-[2.5rem] border border-gold/35 bg-[var(--surface)] shadow-[inset_0_0_50px_rgba(216,189,138,0.08),0_30px_60px_rgba(0,0,0,0.3)] backdrop-blur-sm sm:w-56">
              <span
                aria-hidden
                className="absolute inset-y-0 left-3 w-4 rounded-full bg-gradient-to-b from-white/20 to-transparent opacity-40 blur-sm"
              />

              {/* folded notes */}
              <div aria-hidden className="absolute inset-x-6 bottom-12 top-12">
                {[
                  { left: '3%', top: '58%', rotate: -14, color: 'var(--gold)' },
                  { left: '48%', top: '62%', rotate: 12, color: 'var(--rose)' },
                  { left: '22%', top: '38%', rotate: 7, color: 'var(--lavender)' },
                  { left: '57%', top: '34%', rotate: -8, color: 'var(--gold-bright)' },
                  { left: '32%', top: '76%', rotate: -4, color: 'var(--rose)' },
                  { left: '10%', top: '20%', rotate: 18, color: 'var(--lavender)' },
                ].map((slip, index) => (
                  <motion.span
                    key={index}
                    className="absolute h-10 w-8 rounded-[2px] shadow-md"
                    style={{
                      left: slip.left,
                      top: slip.top,
                      rotate: slip.rotate,
                      background: `linear-gradient(160deg, rgba(255,255,255,0.55), transparent 55%), ${slip.color}`,
                    }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 5 + index * 0.7,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.4,
                    }}
                  />
                ))}
              </div>

              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-deep/40 to-transparent"
              />
            </div>

            <span
              aria-hidden
              className="absolute -bottom-4 h-4 w-56 rounded-[50%] bg-black/25 blur-md"
            />
          </div>
        </Reveal>

        <div className="text-center lg:text-left">
          <Reveal>
            <p className="eyebrow">The Memory Jar</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] tracking-[0.02em]">
              A Note, Whenever You Need One.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-5 max-w-md font-serif text-base italic leading-relaxed text-[var(--text-dim)] lg:mx-0 sm:text-lg">
              Some words are worth keeping folded up, waiting to be found on a day that needs
              them.
            </p>
          </Reveal>

          <div className="mt-8 flex min-h-[13rem] items-center justify-center lg:justify-start">
            <AnimatePresence mode="wait">
              {note ? (
                <motion.blockquote
                  key={noteKey}
                  initial={{ opacity: 0, y: 24, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: -0.6 }}
                  exit={{ opacity: 0, y: -18, rotate: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 0.65, 0.3, 1] }}
                  className="paper relative w-full max-w-md rounded-sm px-7 py-7 text-left"
                >
                  <span
                    aria-hidden
                    className="absolute left-5 top-2 font-display text-4xl leading-none text-[var(--gold-deep)] opacity-60"
                  >
                    &ldquo;
                  </span>
                  <p className="relative font-hand text-xl leading-relaxed text-[var(--paper-text)] sm:text-2xl">
                    {note}
                  </p>
                  <p className="mt-4 text-right font-signature text-xl text-[var(--gold-deep)]">
                    Leela
                  </p>
                </motion.blockquote>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-[11rem] w-full max-w-md items-center justify-center rounded-2xl border border-dashed border-[var(--border)] px-6 text-center"
                >
                  <p className="font-serif text-sm italic leading-relaxed text-[var(--text-faint)]">
                    The jar is full of small notes.
                    <br />
                    Pull one out below.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <GoldButton variant="outline" onClick={draw}>
              {note ? 'Pull another note' : 'Pull a note'}
            </GoldButton>
            {note && (
              <button
                type="button"
                onClick={() => setNote(null)}
                className="flex items-center gap-2 font-sans text-[0.58rem] uppercase tracking-[0.28em] text-[var(--text-faint)] transition hover:text-[var(--gold)]"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                Put it back
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
