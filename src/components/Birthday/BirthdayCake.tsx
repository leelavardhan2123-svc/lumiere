import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayCandleMessage, birthdayMessage } from '@/data/birthday';
import { useDiscovery } from '@/context/DiscoveryContext';

interface CandleSpec {
  color: string;
  glow: string;
}

const CANDLES: CandleSpec[] = [
  { color: '#D8A7AD', glow: 'rgba(216,167,173,0.55)' },
  { color: '#B9ACD4', glow: 'rgba(185,172,212,0.55)' },
  { color: '#D8BD8A', glow: 'rgba(216,189,138,0.55)' },
];

interface BurstSpec {
  x: number;
  y: number;
  color: string;
  rotate: number;
  delay: number;
  duration: number;
  width: number;
  height: number;
}

const BURST_COLORS = ['#D8BD8A', '#D8A7AD', '#F7F1E8', '#B9ACD4'];

function makeRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Scalloped frosting drip that hangs over a cake tier. */
function FrostingDrip({ color = '#D8A7AD' }: { color?: string }) {
  const width = 200;
  const bumps = 6;
  const step = width / bumps;
  let path = `M0 0 H${width} V8`;
  for (let i = bumps; i > 0; i -= 1) {
    const x = i * step;
    path += ` Q${x - step / 2} 26 ${x - step} 8`;
  }
  path += ' Z';
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-8 w-full"
      viewBox={`0 0 ${width} 30`}
      preserveAspectRatio="none"
      fill="none"
    >
      <path d={path} fill={color} fillOpacity="0.95" />
    </svg>
  );
}

/**
 * The interactive birthday cake — three candles you can blow out,
 * a golden micro-burst and a wish card when the last flame goes dark.
 */
export default function BirthdayCake() {
  const { discover } = useDiscovery();
  const [lit, setLit] = useState<boolean[]>([true, true, true]);
  const discoveredRef = useRef(false);
  const allOut = lit.every((isLit) => !isLit);
  const anyOut = lit.some((isLit) => !isLit);

  const burst = useMemo<BurstSpec[]>(() => {
    const rand = makeRand(2024);
    return Array.from({ length: 20 }, () => {
      const angle = rand() * Math.PI * 2;
      const distance = 70 + rand() * 110;
      const dot = rand() > 0.55;
      return {
        x: Math.round(Math.cos(angle) * distance),
        y: Math.round(Math.sin(angle) * distance * 0.85 + 40),
        color: BURST_COLORS[Math.floor(rand() * BURST_COLORS.length)],
        rotate: Math.round(rand() * 540 - 270),
        delay: rand() * 0.35,
        duration: 1.1 + rand() * 0.9,
        width: dot ? 5 : 4 + Math.round(rand() * 4),
        height: dot ? 5 : 7 + Math.round(rand() * 7),
      };
    });
  }, []);

  useEffect(() => {
    if (allOut && !discoveredRef.current) {
      discoveredRef.current = true;
      discover('candle');
    }
  }, [allOut, discover]);

  const blowOut = (index: number) => {
    setLit((prev) => prev.map((isLit, i) => (i === index ? false : isLit)));
  };

  const relight = () => setLit([true, true, true]);

  return (
    <div className="relative flex flex-col items-center px-6 py-16">
      <p className="eyebrow mb-3 text-center">BLOW OUT THE CANDLES</p>
      <p className="mb-10 text-center font-sans text-[0.66rem] tracking-[0.24em] text-[var(--text-faint)]">
        ONE FLAME AT A TIME
      </p>

      <div className="relative flex w-full max-w-md flex-col items-center">
        {/* golden under-glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-8 left-1/2 h-28 w-[125%] -translate-x-1/2"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(216,189,138,0.30), rgba(216,189,138,0) 70%)',
            filter: 'blur(8px)',
          }}
        />

        {/* micro-burst when every candle is out */}
        {allOut && (
          <div aria-hidden className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
            {burst.map((p, i) => (
              <motion.span
                key={`burst-${i}`}
                className="absolute left-1/2 top-1/3"
                style={{
                  width: p.width,
                  height: p.height,
                  background: p.color,
                  borderRadius: p.width === p.height ? '999px' : '1px',
                }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.5, rotate: 0 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: [0, 1, 0],
                  scale: 1,
                  rotate: p.rotate,
                }}
                transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
              />
            ))}
          </div>
        )}

        {/* candles */}
        <div className="relative z-20 flex items-end gap-12 sm:gap-16">
          {CANDLES.map((candle, i) => (
            <button
              key={`candle-${i}`}
              type="button"
              aria-label={`Blow out candle ${i + 1}`}
              onClick={() => blowOut(i)}
              disabled={!lit[i]}
              className="group relative flex flex-col items-center outline-none disabled:cursor-default"
            >
              {/* flame + smoke stack */}
              <span className="relative block h-8 w-6">
                <AnimatePresence>
                  {lit[i] && (
                    <motion.span
                      key="flame"
                      className="absolute inset-x-0 bottom-0 flex justify-center"
                      initial={{ opacity: 1, scaleY: 1 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      exit={{ opacity: 0, scaleY: 0.05, y: 5 }}
                      transition={{ duration: 0.45, ease: 'easeIn' }}
                      style={{ transformOrigin: 'bottom center' }}
                    >
                      <svg
                        aria-hidden
                        className="h-7 w-5 animate-flicker"
                        viewBox="0 0 24 36"
                        fill="none"
                        style={{ filter: 'drop-shadow(0 0 10px rgba(255,180,90,0.85))' }}
                      >
                        <path
                          d="M12 1 C 18.5 10, 22.5 16.5, 20.4 23.5 C 18.4 30.2, 14.2 34.5, 12 34.5 C 9.8 34.5, 5.6 30.2, 3.6 23.5 C 1.5 16.5, 5.5 10, 12 1 Z"
                          fill="#F2A24E"
                        />
                        <path
                          d="M12 10 C 15.6 15, 17.6 19, 16.4 23.4 C 15.2 27.6, 13 30, 12 30 C 11 30, 8.8 27.6, 7.6 23.4 C 6.4 19, 8.4 15, 12 10 Z"
                          fill="#FFEFC0"
                        />
                      </svg>
                    </motion.span>
                  )}
                </AnimatePresence>

                {!lit[i] && (
                  <motion.span
                    key={`smoke-${i}`}
                    aria-hidden
                    className="absolute inset-x-0 top-1 flex justify-center"
                    initial={{ opacity: 0.65, y: 0, scale: 0.7 }}
                    animate={{ opacity: 0, y: -28, scale: 1.35 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  >
                    <span className="h-3 w-3 rounded-full bg-[rgba(247,241,232,0.55)] blur-[2px]" />
                  </motion.span>
                )}
              </span>

              {/* candle body */}
              <span
                className="relative block w-4 rounded-t-[3px] transition-opacity duration-500"
                style={{
                  height: 56,
                  opacity: lit[i] ? 1 : 0.6,
                  background: `linear-gradient(90deg, rgba(0,0,0,0.16), rgba(255,255,255,0.38) 45%, rgba(0,0,0,0.18)), ${candle.color}`,
                  boxShadow: lit[i] ? `0 0 22px ${candle.glow}` : 'none',
                }}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 mx-auto h-2 w-0.5 rounded-full"
                  style={{ background: '#2A2A2E' }}
                />
              </span>
            </button>
          ))}
        </div>

        {/* cake tiers */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative w-36 sm:w-40">
            <FrostingDrip />
            <div
              className="h-16 rounded-t-md"
              style={{
                background: 'linear-gradient(180deg, #F7F1E8 0%, #EFE4CF 58%, #E7D8BC 100%)',
                boxShadow: 'inset 0 -8px 16px rgba(84,42,57,0.08)',
              }}
            />
          </div>
          <div className="relative -mt-1 w-48 sm:w-56">
            <FrostingDrip />
            <div
              className="h-16"
              style={{
                background: 'linear-gradient(180deg, #F2E7D4 0%, #EAD9BB 60%, #E2D0AE 100%)',
                boxShadow: 'inset 0 -8px 16px rgba(84,42,57,0.10)',
              }}
            />
          </div>
          <div className="relative -mt-1 w-60 sm:w-64">
            <FrostingDrip />
            <div
              className="h-20 rounded-b-md"
              style={{
                background: 'linear-gradient(180deg, #EFE3CC 0%, #E6D5B4 60%, #DCC9A2 100%)',
                boxShadow: 'inset 0 -10px 18px rgba(84,42,57,0.12)',
              }}
            />
          </div>
        </div>

        {/* plate */}
        <div
          aria-hidden
          className="relative -mt-2 h-5 w-72 rounded-[50%] sm:w-80"
          style={{
            background: 'linear-gradient(180deg, rgba(216,189,138,0.95), rgba(184,154,94,0.75))',
            boxShadow: '0 22px 44px rgba(0,0,0,0.45)',
          }}
        />
      </div>

      {/* wish card */}
      <AnimatePresence>
        {allOut && (
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.97 }}
            transition={{ duration: 0.8, ease: [0.22, 0.65, 0.3, 1] }}
            className="glass-strong mt-14 w-full max-w-lg rounded-3xl border border-[rgba(216,189,138,0.5)] px-8 py-9 text-center sm:px-10"
          >
            <p className="font-serif text-lg italic leading-relaxed text-[var(--text-dim)] sm:text-xl">
              {birthdayCandleMessage}
            </p>
            <div className="hairline mx-auto my-6 max-w-[10rem]" />
            <p className="font-display text-lg italic leading-relaxed text-[var(--gold)] sm:text-xl">
              {birthdayMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {anyOut && (
        <button
          type="button"
          onClick={relight}
          aria-label="Relight all candles"
          className="mt-8 text-[0.62rem] uppercase tracking-[0.35em] text-[var(--text-faint)] transition-colors duration-300 hover:text-[var(--gold)]"
        >
          Relight the candles
        </button>
      )}
    </div>
  );
}
