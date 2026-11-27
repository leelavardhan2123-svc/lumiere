import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { wishes } from '@/data/wishes';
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

/** A little wishing well of words, one wish at a time. */
export default function Wishes() {
  const [wish, setWish] = useState<string | null>(null);
  const [wishKey, setWishKey] = useState(0);
  const bagRef = useRef<string[]>([]);
  const { discover } = useDiscovery();

  const draw = useCallback(() => {
    if (bagRef.current.length === 0) {
      bagRef.current = shuffle(wishes);
    }
    const next = bagRef.current[0];
    if (!next) return;
    bagRef.current = bagRef.current.slice(1);
    setWish(next);
    setWishKey((prev) => prev + 1);
    discover('wish');
  }, [discover]);

  return (
    <div className="mx-auto w-full max-w-4xl px-6 text-center">
      <Reveal>
        <p className="eyebrow flex items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden />
          Make A Wish
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] tracking-[0.02em]">
          A Wish, Chosen For You.
        </h2>
      </Reveal>
      <Reveal delay={0.14}>
        <p className="mx-auto mt-4 max-w-md font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
          Some wishes are too good to keep to yourself.
        </p>
      </Reveal>

      <div className="relative mx-auto mt-10 flex min-h-[15rem] max-w-2xl items-center justify-center">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-1/2 h-40 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(216,189,138,0.22), rgba(216,167,173,0.08) 55%, transparent 75%)',
          }}
        />

        <AnimatePresence mode="wait">
          {wish ? (
            <motion.div
              key={wishKey}
              initial={{ opacity: 0, y: 30, rotate: 1.5, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, rotate: -0.5, scale: 1 }}
              exit={{ opacity: 0, y: -22, rotate: 1, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.22, 0.65, 0.3, 1] }}
              className="glass-strong relative w-full rounded-2xl border border-gold/30 px-8 py-10 shadow-[0_24px_70px_rgba(0,0,0,0.3)] sm:px-12 sm:py-12"
            >
              <Star
                aria-hidden
                className="mx-auto h-5 w-5 animate-pulse-soft text-[var(--gold)]"
                fill="currentColor"
                strokeWidth={1}
              />
              <p className="mt-6 font-display text-xl italic leading-relaxed text-[var(--text)] sm:text-2xl">
                {wish}
              </p>
              <div className="hairline mx-auto mt-6 max-w-[8rem]" />
              <p className="mt-4 font-hand text-lg text-[var(--gold)]">
                And so many more, quietly waiting.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[12rem] w-full items-center justify-center rounded-2xl border border-dashed border-[var(--border)] px-8"
            >
              <p className="font-serif text-base italic leading-relaxed text-[var(--text-faint)] sm:text-lg">
                There is a whole sky of wishes here.
                <br />
                Draw one whenever you are ready.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex justify-center">
        <GoldButton onClick={draw} variant={wish ? 'outline' : 'solid'}>
          {wish ? 'Draw another wish' : 'Draw a wish'}
        </GoldButton>
      </div>
    </div>
  );
}
