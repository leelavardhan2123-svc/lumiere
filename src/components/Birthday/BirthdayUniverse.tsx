import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { birthdayHeadline, birthdayMessage, birthdayReveal } from '@/data/birthday';
import { featuredPhotos, likkithaPhotos } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import StarField from '@/components/ui/StarField';

const BALLOON_COLORS = ['#D8BD8A', '#D8A7AD', '#B9ACD4', '#542A39'];

interface BalloonSpec {
  left: string;
  top: string;
  width: number;
  height: number;
  rotate: number;
  delay: string;
  slow: boolean;
}

const BALLOONS: BalloonSpec[] = [
  { left: '3%', top: '7%', width: 58, height: 80, rotate: -9, delay: '0s', slow: false },
  { left: '86%', top: '5%', width: 46, height: 64, rotate: 11, delay: '1.6s', slow: true },
  { left: '11%', top: '56%', width: 42, height: 60, rotate: 7, delay: '2.4s', slow: true },
  { left: '88%', top: '50%', width: 66, height: 92, rotate: -13, delay: '0.9s', slow: false },
  { left: '46%', top: '1%', width: 38, height: 54, rotate: 5, delay: '3.1s', slow: true },
  { left: '70%', top: '76%', width: 50, height: 72, rotate: -6, delay: '2s', slow: false },
  { left: '4%', top: '32%', width: 34, height: 50, rotate: 13, delay: '2.8s', slow: true },
  { left: '62%', top: '24%', width: 40, height: 58, rotate: -4, delay: '1.2s', slow: true },
];

const CONFETTI_COLORS = ['#D8BD8A', '#D8A7AD', '#F7F1E8', '#B9ACD4'];

interface ConfettiSpec {
  left: number;
  delay: number;
  duration: number;
  color: string;
  rotate: number;
  width: number;
  height: number;
  dot: boolean;
}

function makeRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const REVEAL_WORDS = birthdayReveal.split(' ');

/**
 * The birthday celebration hero — starfield, balloons, one-shot confetti,
 * a cinematic spotlight photograph and the reveal message.
 */
export default function BirthdayUniverse() {
  const spotlight = featuredPhotos[0] ?? likkithaPhotos[0];

  const confetti = useMemo<ConfettiSpec[]>(() => {
    const rand = makeRand(1337);
    return Array.from({ length: 30 }, () => {
      const dot = rand() > 0.62;
      return {
        left: rand() * 100,
        delay: rand() * 0.9,
        duration: 2.6 + rand() * 1.8,
        color: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
        rotate: Math.round(rand() * 540 - 270),
        width: dot ? 5 : 4 + Math.round(rand() * 5),
        height: dot ? 5 : 7 + Math.round(rand() * 8),
        dot,
      };
    });
  }, []);

  return (
    <div className="relative overflow-hidden px-6 py-24 sm:py-32">
      <StarField count={90} />

      {/* soft radial glows — champagne + rose */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px circle at 18% 16%, rgba(216,189,138,0.10), transparent 62%), radial-gradient(720px circle at 84% 72%, rgba(216,167,173,0.10), transparent 64%)',
        }}
      />

      {/* floating balloons */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {BALLOONS.map((b, i) => (
          <span
            key={`balloon-${i}`}
            className="absolute block"
            style={{ left: b.left, top: b.top, transform: `rotate(${b.rotate}deg)` }}
          >
            <span
              className={`relative block ${b.slow ? 'animate-float-slower' : 'animate-float-slow'}`}
              style={{ width: b.width, height: b.height, animationDelay: b.delay }}
            >
              <span
                className="absolute inset-0 rounded-[50%_50%_48%_48%]"
                style={{
                  background: `radial-gradient(circle at 30% 24%, rgba(255,255,255,0.42), rgba(255,255,255,0) 46%), ${BALLOON_COLORS[i % BALLOON_COLORS.length]}`,
                  boxShadow: `0 10px 34px ${BALLOON_COLORS[i % BALLOON_COLORS.length]}55`,
                }}
              />
              <span
                className="absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45"
                style={{ background: BALLOON_COLORS[i % BALLOON_COLORS.length] }}
              />
              <svg
                className="absolute left-1/2 top-full -translate-x-1/2"
                width="26"
                height="60"
                viewBox="0 0 26 60"
                fill="none"
              >
                <path
                  d="M13 2 C 5 16, 21 32, 11 58"
                  stroke="rgba(216,189,138,0.45)"
                  strokeWidth="1"
                />
              </svg>
            </span>
          </span>
        ))}
      </div>

      {/* one-shot confetti burst */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {confetti.map((c, i) => (
          <motion.span
            key={`confetti-${i}`}
            className="absolute top-0"
            style={{
              left: `${c.left}%`,
              width: c.width,
              height: c.height,
              background: c.color,
              borderRadius: c.dot ? '999px' : '1px',
            }}
            initial={{ y: '-12vh', opacity: 0, rotate: 0 }}
            whileInView={{ y: '116vh', opacity: [0, 0.95, 0.9, 0], rotate: c.rotate }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: c.duration, delay: c.delay, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* headline block */}
        <Reveal className="w-full">
          <p className="eyebrow">BIRTHDAY MAGIC</p>
          <p className="mt-6 font-display text-[clamp(1.05rem,2.6vw,1.7rem)] leading-snug tracking-[0.16em] text-[var(--text-dim)]">
            {birthdayHeadline}
          </p>
          <h2
            aria-label={birthdayReveal}
            className="mt-8 flex flex-wrap items-baseline justify-center gap-x-[0.14em] font-display text-[clamp(2.5rem,8vw,6rem)] leading-[1.06] tracking-[0.02em]"
          >
            {REVEAL_WORDS.map((word, wi) => {
              const offset = REVEAL_WORDS.slice(0, wi).reduce((n, w) => n + w.length, 0);
              return (
                <span key={`word-${wi}`} className="inline-flex">
                  {word.split('').map((ch, ci) => {
                    const order = offset + ci;
                    return (
                      <motion.span
                        key={`ch-${order}`}
                        aria-hidden
                        className="gold-text inline-block"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          delay: 0.25 + order * 0.045,
                          duration: 0.75,
                          ease: [0.22, 0.65, 0.3, 1],
                        }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </h2>
        </Reveal>

        {/* photograph spotlight */}
        <Reveal delay={0.1} className="mt-16 w-full">
          <figure className="mx-auto max-w-3xl">
            <div className="border border-[var(--gold)] p-2">
              <div className="border border-[rgba(216,189,138,0.35)] p-1">
                <PhotoImage photo={spotlight} className="aspect-[4/3] w-full" eager />
              </div>
            </div>
            <figcaption className="mt-5 font-display text-lg italic text-[var(--text-dim)] sm:text-xl">
              A spotlight, saved for today.
            </figcaption>
          </figure>
        </Reveal>

        {/* birthday message */}
        <Reveal delay={0.15} className="mt-14 w-full">
          <figure className="glass relative mx-auto max-w-2xl rounded-3xl px-8 py-10 sm:px-12">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-5 left-7 font-display text-6xl leading-none text-[var(--gold)] opacity-80"
            >
              &ldquo;
            </span>
            <blockquote className="text-center font-serif text-xl italic leading-relaxed text-[var(--text-dim)] sm:text-2xl">
              {birthdayMessage}
            </blockquote>
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-4 right-8 font-display text-6xl leading-none text-[var(--gold)] opacity-80"
            >
              &rdquo;
            </span>
          </figure>
        </Reveal>
      </div>
    </div>
  );
}
