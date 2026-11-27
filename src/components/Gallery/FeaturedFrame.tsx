import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  featuredPhotos,
  likkithaPhotos,
  type LikkithaPhoto,
  type PhotoAspect,
} from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import Lightbox from '@/components/Gallery/Lightbox';

interface LightboxState {
  photos: LikkithaPhoto[];
  index: number;
}

function frameSizing(aspect?: PhotoAspect): string {
  if (aspect === 'landscape') return 'aspect-video w-full';
  if (aspect === 'square') return 'aspect-square mx-auto w-full max-w-[min(100%,70vh)]';
  return 'aspect-[4/5] mx-auto w-full max-w-[min(100%,52vh)]';
}

/** THE FEATURED FRAME — one enormous cinematic frame with a double gold border. */
export default function FeaturedFrame() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const pool: LikkithaPhoto[] = featuredPhotos.length > 0 ? featuredPhotos : likkithaPhotos;
  const photo: LikkithaPhoto | undefined = pool[0];

  if (!photo) return null;

  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <div className="text-center">
        <Reveal>
          <p className="eyebrow">The Featured Frame</p>
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 48, clipPath: 'inset(7% 7% 7% 7%)' }}
        whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 1, ease: [0.22, 0.65, 0.3, 1] }}
        className="mt-8 rounded-sm border border-gold/45 p-2 shadow-[0_0_40px_rgba(216,189,138,0.22)] sm:mt-10 sm:p-3"
      >
        <div className="rounded-sm border border-gold/25 p-1 sm:p-1.5">
          <button
            type="button"
            onClick={() => setLightbox({ photos: pool, index: 0 })}
            aria-label="Open the featured photograph"
            className="group relative block w-full overflow-hidden rounded-sm"
          >
            <span className={`relative block overflow-hidden ${frameSizing(photo.aspect)}`}>
              <PhotoImage
                photo={photo}
                eager
                className="h-full w-full"
                imgClassName="transition-all duration-700 group-hover:brightness-110"
              />
            </span>
          </button>
        </div>
      </motion.div>

      <Reveal delay={0.15}>
        <p className="mt-7 text-center font-display text-lg italic text-[var(--text-dim)] sm:text-xl">
          Some pictures deserve their own moment.
        </p>
      </Reveal>

      {lightbox && (
        <Lightbox
          photos={lightbox.photos}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(i) => setLightbox((prev) => (prev ? { ...prev, index: i } : prev))}
        />
      )}
    </div>
  );
}
