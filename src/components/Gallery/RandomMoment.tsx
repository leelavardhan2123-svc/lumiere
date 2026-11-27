import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { slideshowPhotos, type LikkithaPhoto, type PhotoAspect } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import GoldButton from '@/components/ui/GoldButton';
import { useDiscovery } from '@/context/DiscoveryContext';

function frameSizing(aspect?: PhotoAspect): { width: string; ratio: string } {
  if (aspect === 'landscape') return { width: 'w-[min(90vw,640px)]', ratio: 'aspect-[3/2]' };
  if (aspect === 'square') return { width: 'w-[min(80vw,520px)]', ratio: 'aspect-square' };
  if (aspect === 'tall') return { width: 'w-[min(72vw,380px)]', ratio: 'aspect-[2/3]' };
  return { width: 'w-[min(78vw,440px)]', ratio: 'aspect-[3/4]' };
}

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

/** THE PHOTO OF THE MOMENT — shuffle-bag surprise draw. */
export default function RandomMoment() {
  const [current, setCurrent] = useState<LikkithaPhoto | null>(null);
  const bagRef = useRef<LikkithaPhoto[]>([]);
  const lastIdRef = useRef<string | null>(null);
  const { discover } = useDiscovery();

  const draw = useCallback(() => {
    if (bagRef.current.length === 0) {
      const pool =
        slideshowPhotos.length > 1
          ? slideshowPhotos.filter((p) => p.id !== lastIdRef.current)
          : [...slideshowPhotos];
      bagRef.current = shuffle(pool.length > 0 ? pool : [...slideshowPhotos]);
    }
    const next = bagRef.current[0];
    if (!next) return;
    bagRef.current = bagRef.current.slice(1);
    lastIdRef.current = next.id;
    setCurrent(next);
    discover('random-moment');
  }, [discover]);

  const sizing = current ? frameSizing(current.aspect) : null;

  return (
    <div className="mx-auto w-full max-w-7xl px-6">
      <div className="flex flex-col items-center py-4 text-center">
        <Reveal>
          <p className="eyebrow">A Little Surprise</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-xl font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.1] tracking-[0.02em] text-balance">
            One moment, chosen just for you.
          </h2>
        </Reveal>

        <div className="mt-9 flex min-h-[3rem] items-start justify-center">
          {!current && (
            <Reveal delay={0.16}>
              <GoldButton variant="outline" onClick={draw}>
                Show me a random Likkitha moment
              </GoldButton>
            </Reveal>
          )}
        </div>

        <AnimatePresence mode="wait">
          {current && sizing && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 0.65, 0.3, 1] }}
              className="mt-2 flex flex-col items-center"
            >
              <div
                className={`border border-gold/45 p-2 shadow-[0_0_40px_rgba(216,189,138,0.22)] ${sizing.width}`}
              >
                <div className="border border-gold/25 p-1">
                  <div className={`relative w-full overflow-hidden ${sizing.ratio}`}>
                    <PhotoImage photo={current} eager className="h-full w-full" />
                  </div>
                </div>
              </div>

              {current.caption && (
                <p className="mt-5 max-w-md font-serif text-base italic leading-relaxed text-[var(--text-dim)]">
                  {current.caption}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <GoldButton variant="outline" size="sm" onClick={draw}>
                  Another Moment
                </GoldButton>
                <button
                  type="button"
                  onClick={() => setCurrent(null)}
                  className="rounded-full border border-[var(--border)] px-7 py-3 font-sans text-[0.64rem] uppercase tracking-[0.28em] text-[var(--text-dim)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
