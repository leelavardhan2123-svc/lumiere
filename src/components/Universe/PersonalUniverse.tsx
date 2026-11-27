import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { X } from 'lucide-react';
import { featuredPhotos, likkithaPhotos, type LikkithaPhoto } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import StarField from '@/components/ui/StarField';
import Reveal from '@/components/ui/Reveal';

const ORBIT_ANGLES: number[] = [-90, -30, 30, 90, 150, 210];
const FRAME_ROTATIONS: number[] = [-3, 2.5, -1.5, 3.5, -2.5, 1.5];

const orbitPoint = (deg: number): { x: number; y: number } => {
  const rad = (deg * Math.PI) / 180;
  return { x: 50 + 38 * Math.cos(rad), y: 50 + 30 * Math.sin(rad) };
};

const DOT_PATH: { x: number; y: number }[] = Array.from({ length: 9 }, (_, i) =>
  orbitPoint(i * 45)
);

interface PlanetDot {
  size: number;
  duration: number;
  delay: number;
  color: string;
  glow: string;
}

const PLANET_DOTS: PlanetDot[] = [
  {
    size: 7,
    duration: 26,
    delay: 0,
    color: 'var(--gold)',
    glow: 'rgba(216,189,138,0.85)',
  },
  {
    size: 5,
    duration: 38,
    delay: 7,
    color: 'var(--lavender)',
    glow: 'rgba(185,172,212,0.85)',
  },
  {
    size: 6,
    duration: 50,
    delay: 14,
    color: 'var(--gold-bright)',
    glow: 'rgba(240,223,184,0.85)',
  },
];

/** Six little planets: featured frames first, then portraits. */
function pickPhotos(): LikkithaPhoto[] {
  const mixed: LikkithaPhoto[] = [
    ...featuredPhotos,
    ...likkithaPhotos.filter((p) => p.category === 'portraits').slice(0, 4),
  ];
  if (mixed.length >= 6) return mixed.slice(0, 6);
  const seen = new Set(mixed.map((p) => p.id));
  const rest = likkithaPhotos.filter((p) => !seen.has(p.id));
  return [...mixed, ...rest].slice(0, 6);
}

/**
 * HER PERSONAL UNIVERSE — an oversized name at the centre of a
 * slowly tilting cosmos, ringed by six orbiting photographs.
 */
export default function PersonalUniverse() {
  const photos = useMemo(() => pickPhotos(), []);
  const [selected, setSelected] = useState<number | null>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 90, damping: 18, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 90, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(-py * 12);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      data-theme="dark"
      className="relative isolate flex min-h-[90vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a10] via-[#0d0b14] to-[#140f1e] px-6 py-24"
    >
      <StarField count={90} opacity={0.85} />

      {/* heading */}
      <div className="relative z-10 mb-14 flex flex-col items-center text-center">
        <Reveal>
          <p className="eyebrow mb-6">Her universe</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2 className="max-w-3xl text-balance font-display text-[clamp(1.7rem,4.4vw,3.2rem)] font-medium leading-[1.14] tracking-[0.04em] text-[var(--text)]">
            IN A WORLD FULL OF PEOPLE, THIS LITTLE UNIVERSE IS YOURS.
          </h2>
        </Reveal>
      </div>

      {/* orbital stage */}
      <div className="relative z-10 h-[26rem] w-full max-w-5xl sm:h-[30rem] lg:h-[34rem]">
        <motion.div
          className="absolute inset-0"
          style={{ rotateX: springX, rotateY: springY, transformPerspective: 1400 }}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          {/* dashed orbit */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <ellipse
              cx="50"
              cy="50"
              rx="38"
              ry="30"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="1"
              strokeDasharray="1.4 2.4"
              opacity="0.25"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* planet dots on the ellipse */}
          {PLANET_DOTS.map((dot, i) => (
            <motion.span
              key={i}
              className="pointer-events-none absolute rounded-full"
              style={{
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                background: dot.color,
                boxShadow: `0 0 10px ${dot.glow}`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ left: `${DOT_PATH[0].x}%`, top: `${DOT_PATH[0].y}%`, opacity: 0.7 }}
              animate={{
                left: DOT_PATH.map((p) => `${p.x}%`),
                top: DOT_PATH.map((p) => `${p.y}%`),
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                left: { duration: dot.duration, repeat: Infinity, ease: 'linear', delay: dot.delay },
                top: { duration: dot.duration, repeat: Infinity, ease: 'linear', delay: dot.delay },
                opacity: { duration: dot.duration / 3, repeat: Infinity, ease: 'easeInOut' },
              }}
              aria-hidden
            />
          ))}

          {/* glowing orb + name */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              className="absolute h-56 w-56 animate-pulse-soft rounded-full sm:h-64 sm:w-64"
              style={{
                background:
                  'radial-gradient(circle, rgba(216,189,138,0.32), rgba(216,189,138,0.08) 45%, transparent 72%)',
                filter: 'blur(26px)',
              }}
              aria-hidden
            />
            <span
              className="gold-text relative font-display font-medium tracking-[0.14em]"
              style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', lineHeight: 1.05 }}
            >
              LIKKITHA
            </span>
          </div>

          {/* orbiting photograph frames */}
          {photos.map((photo, i) => {
            const point = orbitPoint(ORBIT_ANGLES[i] ?? 0);
            const rotation = FRAME_ROTATIONS[i] ?? 0;
            const dimmed = selected !== null && selected !== i;
            return (
              <motion.div
                key={photo.id}
                className="absolute"
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  x: '-50%',
                  y: '-50%',
                  rotate: rotation,
                }}
                animate={{ scale: dimmed ? 0.94 : 1, opacity: dimmed ? 0.4 : 1 }}
                transition={{ duration: 0.55, ease: [0.22, 0.65, 0.3, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(i)}
                  aria-label={photo.caption ?? 'Open this little planet'}
                  className="block rounded-sm border border-gold/60 bg-soft/85 p-1.5 backdrop-blur-sm transition-colors duration-500 hover:border-[var(--gold)]"
                  style={{
                    width: 'clamp(6rem, 22vw, 9rem)',
                    animation: `floatY ${6.5 + i * 0.8}s ease-in-out ${i * 0.6}s infinite`,
                  }}
                >
                  <span className="block aspect-[3/4] w-full overflow-hidden">
                    <PhotoImage photo={photo} className="h-full w-full" />
                  </span>
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* detail overlay, inside the block */}
        <AnimatePresence>
          {selected !== null && photos[selected] && (
            <motion.div
              className="absolute inset-0 z-30 flex items-center justify-center px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              role="dialog"
              aria-modal="true"
              aria-label="A little planet, up close"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photograph"
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              />
              <motion.div
                className="glass-strong relative z-10 w-full max-w-md rounded-xl p-3 shadow-[0_40px_120px_rgba(0,0,0,0.5)]"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.5, ease: [0.22, 0.65, 0.3, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-3 top-3 z-10 rounded-full bg-black/45 p-2 text-[var(--text-dim)] transition duration-300 hover:text-[var(--gold)]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <PhotoImage
                  photo={photos[selected]}
                  className="aspect-[4/5] w-full overflow-hidden rounded-lg"
                  eager
                />
                <p className="mt-4 text-center font-hand text-lg text-[var(--text-dim)]">
                  {photos[selected].caption ?? 'A little planet, up close.'}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* muted line below the name */}
      <Reveal delay={0.2} className="relative z-10 mt-12">
        <p className="mx-auto max-w-md text-center font-serif text-lg italic text-[var(--text-dim)] sm:text-xl">
          Every photograph is a little planet in your sky.
        </p>
      </Reveal>
    </div>
  );
}
