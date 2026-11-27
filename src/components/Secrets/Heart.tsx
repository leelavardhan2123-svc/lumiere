import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart as HeartIcon } from 'lucide-react';
import { useDiscovery } from '@/context/DiscoveryContext';

interface HeartProps {
  id: string;
  className?: string;
  /** Accessible positional hint, e.g. "near the title" */
  hint?: string;
}

/** One of five tiny hearts hiding across the little world. */
export default function Heart({ id, className = '', hint = 'somewhere near' }: HeartProps) {
  const { isDiscovered, collectHeart } = useDiscovery();
  const found = isDiscovered(id);
  const [burst, setBurst] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  const handleClick = () => {
    if (!found) {
      collectHeart(id);
      setBurst(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setBurst(false), 900);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={found ? 'A hidden heart you found' : `A hidden heart, ${hint}`}
      title={found ? 'A little heart you found' : 'Something small is hiding here…'}
      className={`group relative inline-flex h-7 w-7 items-center justify-center rounded-full ${className}`}
    >
      <AnimatePresence>
        {burst && (
          <span className="pointer-events-none absolute inset-0 z-10" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => {
              const angle = (i * Math.PI * 2) / 6;
              return (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[var(--rose)]"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos(angle) * 22,
                    y: Math.sin(angle) * 22,
                    opacity: 0,
                    scale: 0.3,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              );
            })}
          </span>
        )}
      </AnimatePresence>

      <span
        className={`relative flex h-full w-full items-center justify-center transition-opacity duration-500 ${
          found ? 'opacity-90' : 'opacity-25 group-hover:opacity-90 group-focus-visible:opacity-100'
        }`}
      >
        {!found && (
          <span
            className="absolute inset-1 rounded-full bg-rose/30 blur-[6px] transition-opacity duration-500 group-hover:opacity-80"
            aria-hidden
          />
        )}
        <HeartIcon
          className={`relative h-3.5 w-3.5 transition-transform duration-500 group-hover:scale-125 ${
            found ? 'animate-pulse-soft text-[var(--rose)]' : 'text-[var(--rose)]'
          }`}
          fill={found ? 'currentColor' : 'none'}
          strokeWidth={1.6}
          aria-hidden
        />
      </span>
    </button>
  );
}
