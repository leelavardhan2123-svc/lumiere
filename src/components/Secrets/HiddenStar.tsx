import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { finalSecret } from '@/data/secrets';
import Modal from '@/components/ui/Modal';
import { useDiscovery } from '@/context/DiscoveryContext';

const BURST_COUNT = 8;

/**
 * A tiny glowing star tucked somewhere on the page. Clicking it
 * bursts gold particles and opens the final secret.
 */
export default function HiddenStar({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(false);
  const timerRef = useRef<number | null>(null);
  const { discover } = useDiscovery();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    discover('hidden-star');
    setBurst(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBurst(false), 800);
    setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="A tiny star…"
        title="A tiny star…"
        className={`group relative inline-flex h-5 w-5 items-center justify-center ${className}`}
      >
        {/* gold particle burst */}
        <AnimatePresence>
          {burst && (
            <span className="pointer-events-none absolute inset-0 z-10" aria-hidden>
              {Array.from({ length: BURST_COUNT }, (_, i) => {
                const angle = (i * Math.PI * 2) / BURST_COUNT;
                return (
                  <motion.span
                    key={i}
                    className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[var(--gold-bright)]"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(angle) * 30,
                      y: Math.sin(angle) * 30,
                      opacity: 0,
                      scale: 0.3,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                  />
                );
              })}
            </span>
          )}
        </AnimatePresence>

        {/* the star itself */}
        <span className="relative flex h-full w-full items-center justify-center opacity-[0.35] transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span
            className="absolute inset-0 rounded-full bg-[var(--gold)] opacity-40 blur-[6px] transition-opacity duration-500 group-hover:opacity-90"
            aria-hidden
          />
          <Star
            className="relative h-4 w-4 animate-pulse-soft text-[var(--gold)] transition-transform duration-500 group-hover:scale-125"
            fill="currentColor"
            strokeWidth={1.2}
            aria-hidden
          />
        </span>
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label={finalSecret.prompt}
        maxWidth="max-w-md"
      >
        <div className="flex flex-col items-center gap-6 py-4 text-center">
          <motion.span
            className="flex h-20 w-20 items-center justify-center"
            initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 0.65, 0.3, 1] }}
            aria-hidden
          >
            <Star
              className="h-16 w-16 animate-pulse-soft text-[var(--gold)] drop-shadow-[0_0_24px_rgba(216,189,138,0.65)]"
              fill="currentColor"
              strokeWidth={1}
            />
          </motion.span>

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {finalSecret.prompt}
          </motion.p>

          <motion.p
            className="font-display text-lg italic leading-relaxed text-[var(--text)] sm:text-xl"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            {finalSecret.message}
          </motion.p>

          <motion.p
            className="font-signature text-2xl text-[var(--gold)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.75 }}
          >
            {finalSecret.signature}
          </motion.p>
        </div>
      </Modal>
    </>
  );
}
