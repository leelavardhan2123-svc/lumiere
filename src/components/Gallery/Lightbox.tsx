import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { photoSrc, type LikkithaPhoto } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import { useFavourites } from '@/hooks/useFavourites';

interface LightboxProps {
  photos: LikkithaPhoto[];
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}

/** Fullscreen cinematic viewer: original aspect, keyboard navigation, favourites. */
export default function Lightbox({ photos, index, onClose, onIndexChange }: LightboxProps) {
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const { isFavourite, toggleFavourite } = useFavourites();

  const count = photos.length;
  const safeIndex = count === 0 ? 0 : Math.min(Math.max(index, 0), count - 1);
  const current: LikkithaPhoto | undefined = count > 0 ? photos[safeIndex] : undefined;

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    timerRef.current = window.setTimeout(() => onClose(), 360);
  }, [onClose]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (count === 0) return;
      onIndexChange((safeIndex + dir + count) % count);
    },
    [count, safeIndex, onIndexChange]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        requestClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [requestClose, go]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  useEffect(() => {
    if (count === 0) return;
    [-1, 1].forEach((offset) => {
      const photo = photos[(safeIndex + offset + count) % count];
      if (!photo) return;
      const img = new Image();
      img.src = photoSrc(photo);
    });
  }, [photos, safeIndex, count]);

  const favourite = current ? isFavourite(current.id) : false;
  const showNav = count > 1;

  return (
    <AnimatePresence>
      {!closing && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.36, ease: [0.22, 0.65, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
        >
          <button
            type="button"
            aria-label="Close photograph viewer"
            onClick={requestClose}
            className="absolute inset-0 cursor-default bg-black/88 backdrop-blur-md"
          />

          <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
            <span
              className="font-sans text-[0.62rem] tracking-[0.35em] text-[var(--text-dim)]"
              aria-live="polite"
            >
              {safeIndex + 1} / {count}
            </span>
            <button
              type="button"
              onClick={requestClose}
              aria-label="Close photograph viewer"
              className="glass rounded-full p-2.5 text-[var(--text-dim)] transition hover:text-[var(--gold)]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-3 pt-3 sm:px-16">
            <div className="relative h-full w-full max-w-[1200px]">
              <AnimatePresence initial={false}>
                {current && (
                  <motion.div
                    key={current.id}
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.015 }}
                    transition={{ duration: 0.5, ease: [0.22, 0.65, 0.3, 1] }}
                  >
                    <PhotoImage
                      photo={current}
                      eager
                      className="h-full w-full [&_img]:object-contain"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {showNav && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photograph"
                className="glass absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full p-3 text-[var(--text-dim)] transition hover:text-[var(--gold)] sm:left-6 sm:p-4"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photograph"
                className="glass absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full p-3 text-[var(--text-dim)] transition hover:text-[var(--gold)] sm:right-6 sm:p-4"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={1.4} />
              </button>
            </>
          )}

          <div className="relative z-10 flex flex-col items-center gap-4 px-6 pb-7 pt-4 sm:pb-9">
            <div className="flex min-h-[1.75rem] max-w-2xl items-center justify-center">
              <AnimatePresence mode="wait">
                {current?.caption && (
                  <motion.p
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="text-center font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg"
                  >
                    {current.caption}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.82 }}
              onClick={() => current && toggleFavourite(current.id)}
              disabled={!current}
              aria-label={favourite ? 'Remove from favourites' : 'Add to favourites'}
              aria-pressed={favourite}
              className="rounded-full p-2.5 text-[var(--text-dim)] transition hover:text-[var(--rose)] disabled:opacity-40"
            >
              <motion.span
                key={favourite ? 'favourite' : 'plain'}
                initial={{ scale: 0.5, opacity: 0.3 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 480, damping: 17 }}
                className="block"
              >
                <Heart
                  className="h-5 w-5"
                  fill={favourite ? 'currentColor' : 'none'}
                  strokeWidth={1.4}
                />
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
