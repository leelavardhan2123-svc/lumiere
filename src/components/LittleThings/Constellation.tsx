import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { constellationStars, type ConstellationStar } from '@/data/constellation';
import { useDiscovery } from '@/context/DiscoveryContext';
import Reveal from '@/components/ui/Reveal';
import StarField from '@/components/ui/StarField';

const NEEDED = 5;

/** A heart-shaped constellation of gratitude — touch five stars. */
export default function Constellation() {
  const { discover, isDiscovered } = useDiscovery();
  const [touched, setTouched] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const completed = isDiscovered('constellation');

  const polyline = useMemo(
    () =>
      [...constellationStars, constellationStars[0]]
        .filter((star): star is ConstellationStar => Boolean(star))
        .map((star) => `${star.x},${star.y}`)
        .join(' '),
    []
  );

  const handleStar = (star: ConstellationStar) => {
    setMessage(star.message);
    if (touched.includes(star.id) || completed) return;
    const next = [...touched, star.id];
    setTouched(next);
    if (next.length >= NEEDED) discover('constellation');
  };

  const count = completed ? NEEDED : Math.min(touched.length, NEEDED);

  return (
    <div className="mx-auto w-full max-w-5xl px-6">
      <header className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="eyebrow">The Constellation</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] tracking-[0.02em]">
            A Heart Made Of Little Lights.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
            Touch five stars to hear what each one is grateful for.
          </p>
        </Reveal>
      </header>

      <Reveal delay={0.1} className="mt-10">
        <div
          data-theme="dark"
          className="relative isolate overflow-hidden rounded-3xl border border-[var(--border-soft)] bg-[#07070b] px-3 py-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:px-8 sm:py-10"
        >
          <StarField count={70} opacity={0.7} />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(500px circle at 50% 45%, rgba(216,189,138,0.08), transparent 62%)',
            }}
          />

          <div className="relative mx-auto aspect-square w-full max-w-[32rem]">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              aria-hidden
              preserveAspectRatio="none"
            >
              <polyline
                points={polyline}
                fill="none"
                stroke="var(--gold)"
                strokeWidth={0.35}
                strokeOpacity={completed ? 0.5 : 0.22}
                strokeDasharray="1.2 1.8"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {constellationStars.map((star) => {
              const lit = completed || touched.includes(star.id);
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => handleStar(star)}
                  aria-label={star.message}
                  aria-pressed={lit}
                  className="group absolute z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                >
                  <span
                    className={`absolute inset-0 rounded-full transition-opacity duration-500 ${
                      lit ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle, rgba(247,241,232,0.65), rgba(216,189,138,0.25) 45%, transparent 70%)',
                      filter: 'blur(4px)',
                    }}
                    aria-hidden
                  />
                  <motion.span
                    className="relative block rounded-full"
                    animate={{
                      width: lit ? 8 : 5,
                      height: lit ? 8 : 5,
                      opacity: lit ? 1 : 0.65,
                      boxShadow: lit
                        ? '0 0 14px rgba(240,223,184,0.9)'
                        : '0 0 6px rgba(240,223,184,0.4)',
                    }}
                    transition={{ duration: 0.5 }}
                    style={{ background: lit ? 'var(--gold-bright)' : 'var(--gold)' }}
                    aria-hidden
                  />
                  <span className="absolute inset-0 rounded-full" aria-hidden />
                </button>
              );
            })}
          </div>

          <div className="relative mt-4 flex min-h-[5rem] flex-col items-center justify-center text-center sm:mt-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={message ?? 'idle'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="max-w-xl px-4 font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg"
              >
                {message ?? 'Some lights are waiting for a gentle touch.'}
              </motion.p>
            </AnimatePresence>

            <div className="mt-4 flex items-center gap-2">
              <Sparkles
                className={`h-3.5 w-3.5 ${completed ? 'text-[var(--gold)]' : 'text-[var(--text-faint)]'}`}
                strokeWidth={1.5}
                aria-hidden
              />
              <span className="font-sans text-[0.58rem] uppercase tracking-[0.3em] text-[var(--text-faint)]">
                {count} / {NEEDED} stars
              </span>
            </div>

            {completed && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 font-hand text-lg text-[var(--gold)]"
              >
                The constellation is yours now.
              </motion.p>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
