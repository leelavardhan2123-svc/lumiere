import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { slideshowPhotos, type LikkithaPhoto } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import GoldButton from '@/components/ui/GoldButton';
import { useDiscovery } from '@/context/DiscoveryContext';

const SLIDE_MS = 6500;

/** THE LIKKITHA COLLECTION — launcher card + fullscreen exhibition. */
export default function PhotoSlideshow() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const { discover } = useDiscovery();

  const count = slideshowPhotos.length;
  const safeIndex = count === 0 ? 0 : Math.min(index, count - 1);
  const current: LikkithaPhoto | undefined = count > 0 ? slideshowPhotos[safeIndex] : undefined;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (count === 0) return;
      setIndex((prev) => {
        const base = Math.min(prev, count - 1);
        return (base + dir + count) % count;
      });
    },
    [count]
  );

  const close = useCallback(() => {
    setOpen(false);
    setAutoplay(false);
  }, []);

  useEffect(() => {
    if (open) discover('slideshow');
  }, [open, discover]);

  useEffect(() => {
    if (!open || !autoplay || count === 0) return;
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % count);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [open, autoplay, safeIndex, count]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, step]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="w-full">
      {!open && (
        <div className="mx-auto w-full max-w-7xl px-6">
          <Reveal className="flex justify-center">
            <div className="glass-strong w-full max-w-xl rounded-2xl px-7 py-12 text-center shadow-[0_0_40px_rgba(216,189,138,0.22)] sm:px-14 sm:py-16">
              <p className="eyebrow">The Likkitha Collection</p>
              <p className="mx-auto mt-6 max-w-sm font-serif text-lg italic leading-relaxed text-[var(--text-dim)] sm:text-xl">
                A private exhibition, one photograph at a time.
              </p>
              <div className="mt-9 flex justify-center">
                <GoldButton onClick={() => setOpen(true)}>Take A Little Look</GoldButton>
              </div>
            </div>
          </Reveal>
        </div>
      )}

      <AnimatePresence>
        {open && current && (
          <motion.div
            className="fixed inset-0 z-[80]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 0.65, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="The Likkitha Collection slideshow"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, #16161c 0%, #0a0a0d 68%, #050507 100%)',
            }}
          >
            {autoplay && (
              <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-white/5">
                <motion.div
                  key={safeIndex}
                  className="h-full w-full origin-left bg-[var(--gold)]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                />
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center px-4 pb-24 pt-16 sm:px-20">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.id}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                >
                  <PhotoImage
                    photo={current}
                    eager
                    className="h-full w-full [&_img]:object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute left-5 top-5 z-20 sm:left-8 sm:top-7">
              <span
                className="font-sans text-[0.62rem] tracking-[0.35em] text-[var(--text-dim)]"
                aria-live="polite"
              >
                {safeIndex + 1} / {count}
              </span>
            </div>

            <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-8 sm:top-6">
              <button
                type="button"
                onClick={() => setAutoplay((prev) => !prev)}
                aria-label={autoplay ? 'Pause slideshow' : 'Play slideshow'}
                aria-pressed={autoplay}
                className="glass rounded-full p-2.5 text-[var(--text-dim)] transition hover:text-[var(--gold)]"
              >
                {autoplay ? (
                  <Pause className="h-4 w-4" strokeWidth={1.5} fill="currentColor" />
                ) : (
                  <Play className="h-4 w-4" strokeWidth={1.5} fill="currentColor" />
                )}
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close slideshow"
                className="glass rounded-full p-2.5 text-[var(--text-dim)] transition hover:text-[var(--gold)]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photograph"
                  className="glass absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full p-3 text-[var(--text-dim)] transition hover:text-[var(--gold)] sm:left-7 sm:p-4"
                >
                  <ChevronLeft className="h-6 w-6" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photograph"
                  className="glass absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full p-3 text-[var(--text-dim)] transition hover:text-[var(--gold)] sm:right-7 sm:p-4"
                >
                  <ChevronRight className="h-6 w-6" strokeWidth={1.4} />
                </button>
              </>
            )}

            <div className="absolute bottom-6 left-5 z-20 max-w-md sm:bottom-9 sm:left-10">
              <AnimatePresence mode="wait">
                {current.caption && (
                  <motion.p
                    key={current.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.5, ease: [0.22, 0.65, 0.3, 1] }}
                    className="font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg"
                  >
                    {current.caption}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
