import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { secretRoom } from '@/data/secrets';
import { featuredPhotos, likkithaPhotos, type LikkithaPhoto } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import StarField from '@/components/ui/StarField';
import { useDiscovery } from '@/context/DiscoveryContext';

const heroPhoto: LikkithaPhoto = featuredPhotos[0] ?? likkithaPhotos[0];

interface DustMote {
  x: number;
  y: number;
  size: number;
  drift: number;
  duration: number;
  delay: number;
}

function makeDust(): DustMote[] {
  let seed = 424242;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  return Array.from({ length: 12 }, () => ({
    x: rand() * 100,
    y: rand() * 100,
    size: 2 + rand() * 3,
    drift: -24 - rand() * 40,
    duration: 9 + rand() * 8,
    delay: rand() * 6,
  }));
}

interface SecretRoomProps {
  className?: string;
}

/**
 * A self-contained hidden room: a soft glowing trigger opens a
 * fullscreen, slow-paced cinematic vignette.
 */
export default function SecretRoom({ className = '' }: SecretRoomProps) {
  const [open, setOpen] = useState(false);
  const { discover } = useDiscovery();
  const dust = useMemo(() => makeDust(), []);

  const handleOpen = () => {
    discover('secret-room');
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      {/* ---------------- trigger ---------------- */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="A soft glow is waiting…"
        title={secretRoom.entryHint}
        className={`group relative inline-flex h-12 w-12 items-center justify-center rounded-full ${className}`}
      >
        <span
          className="absolute inset-0 rounded-full bg-[var(--gold)] opacity-25 blur-lg transition-opacity duration-500 group-hover:opacity-60 animate-pulse-soft"
          aria-hidden
        />
        <span
          className="absolute inset-0 rounded-full border border-gold/50 shadow-[0_0_18px_rgba(216,189,138,0.35)] transition-shadow duration-500 group-hover:shadow-[0_0_28px_rgba(216,189,138,0.6)]"
          aria-hidden
        />
        <Sparkles
          className="relative h-4 w-4 text-[var(--gold)] transition-transform duration-500 group-hover:scale-110"
          strokeWidth={1.5}
          aria-hidden
        />
      </button>

      {/* ---------------- fullscreen room ---------------- */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-theme="dark"
            className="fixed inset-0 z-[85] overflow-y-auto bg-[#07070a]"
            role="dialog"
            aria-modal="true"
            aria-label={secretRoom.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeIn' } }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <StarField count={120} />

            {/* drifting gold dust */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
              {dust.map((m, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full bg-[var(--gold)]"
                  style={{
                    left: `${m.x}%`,
                    top: `${m.y}%`,
                    width: `${m.size}px`,
                    height: `${m.size}px`,
                    boxShadow: '0 0 8px rgba(216,189,138,0.7)',
                  }}
                  initial={{ opacity: 0.15, y: 0 }}
                  animate={{ opacity: [0.15, 0.55, 0.15], y: [0, m.drift, 0] }}
                  transition={{
                    duration: m.duration,
                    repeat: Infinity,
                    delay: m.delay,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>

            {/* close */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close the secret room"
              className="absolute right-5 top-5 z-20 rounded-full border border-[var(--border)] bg-black/30 p-2.5 text-[var(--text-dim)] backdrop-blur-sm transition duration-300 hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {/* staged content */}
            <div className="relative z-10 flex min-h-full flex-col items-center justify-center gap-10 px-6 py-24 text-center">
              <motion.p
                className="eyebrow"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.35, ease: [0.22, 0.65, 0.3, 1] }}
              >
                {secretRoom.title}
              </motion.p>

              {/* photograph in a tall cinematic frame */}
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 0.65, 0.3, 1] }}
              >
                <motion.div
                  className="w-[min(78vw,24rem)] border border-gold/70 bg-[var(--bg-soft)] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 9, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <PhotoImage
                    photo={heroPhoto}
                    className="aspect-[3/4] w-full overflow-hidden"
                    eager
                  />
                </motion.div>
              </motion.div>

              <motion.p
                className="max-w-2xl font-display text-2xl italic leading-snug text-[var(--text)] sm:text-3xl lg:text-4xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.7, ease: [0.22, 0.65, 0.3, 1] }}
              >
                {secretRoom.line1}
              </motion.p>

              <motion.p
                className="gold-text max-w-2xl font-display text-3xl leading-tight tracking-[0.04em] sm:text-4xl lg:text-5xl"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.3, delay: 2.9, ease: [0.22, 0.65, 0.3, 1] }}
              >
                {secretRoom.line2}
              </motion.p>

              <motion.p
                className="font-signature text-2xl text-[var(--gold)] sm:text-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 4.1 }}
              >
                {secretRoom.signature}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
