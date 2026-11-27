import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  featuredPhotos,
  getPhotosByCategory,
  likkithaPhotos,
  type LikkithaPhoto,
} from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import Lightbox from '@/components/Gallery/Lightbox';

const SMILE_HEIGHTS = [
  'h-72 sm:h-80',
  'h-80 sm:h-96',
  'h-64 sm:h-72',
];

const SMILE_WIDTHS = 'w-[74vw] sm:w-[46vw] lg:w-[32vw] max-w-[420px]';

interface LightboxState {
  photos: LikkithaPhoto[];
  index: number;
}

/**
 * Three stacked gallery treatments:
 * A — HER SMILE (horizontal editorial scroll)
 * B — JUST HER (full-bleed cinematic statement)
 * C — LITTLE DETAILS (polaroid-tilt masonry columns)
 */
export default function GalleryCollections() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const smiles = getPhotosByCategory('smiles');
  const candid = getPhotosByCategory('candid');
  const portraits = getPhotosByCategory('portraits');
  const justHerList =
    portraits.length > 0 ? portraits : featuredPhotos.length > 0 ? featuredPhotos : likkithaPhotos;
  const justHer: LikkithaPhoto | undefined = justHerList[0];

  const openAt = (photos: LikkithaPhoto[], i: number) => setLightbox({ photos, index: i });
  const handleIndexChange = (i: number) =>
    setLightbox((prev) => (prev ? { ...prev, index: i } : prev));

  return (
    <>
      {/* ---------- A · HER SMILE ---------- */}
      <div className="mx-auto w-full max-w-7xl px-6">
        <header className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">Her Smile</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.1] tracking-[0.02em] text-balance">
              One Smile, A Thousand Little Reasons.
            </h2>
          </Reveal>
        </header>

        <Reveal delay={0.12} className="mt-9">
          <div
            className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-3 sm:gap-6"
            aria-label="Smile photographs"
          >
            {smiles.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openAt(smiles, i)}
                aria-label={`Open smile photograph${photo.caption ? `: ${photo.caption}` : ''}`}
                className={`group relative shrink-0 snap-start overflow-hidden rounded-sm ring-1 ring-inset ring-transparent transition-[box-shadow] duration-500 hover:ring-[var(--gold)] ${SMILE_WIDTHS} ${
                  SMILE_HEIGHTS[i % SMILE_HEIGHTS.length]
                }`}
              >
                <PhotoImage
                  photo={photo}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {photo.caption && (
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full px-4 pb-4 font-serif text-sm italic text-white/90 transition-transform duration-500 ease-out group-hover:translate-y-0 sm:text-[0.95rem]">
                    {photo.caption}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="my-16 sm:my-24">
        <div className="hairline" />
      </div>

      {/* ---------- B · JUST HER ---------- */}
      {justHer && (
        <button
          type="button"
          onClick={() => openAt(justHerList, 0)}
          aria-label="Open the full-bleed portrait"
          className="group relative block h-[85vh] min-h-[480px] w-full overflow-hidden text-left"
        >
          <motion.div
            initial={{ scale: 1.14, y: 28 }}
            whileInView={{ scale: 1, y: -18 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 1.6, ease: [0.22, 0.65, 0.3, 1] }}
            className="absolute inset-0"
          >
            <PhotoImage photo={justHer} eager className="h-full w-full" />
          </motion.div>

          <span className="pointer-events-none absolute inset-0 bg-base/50" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-transparent to-[var(--bg)] opacity-80" />

          <span className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
            <motion.span
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 0.65, 0.3, 1] }}
              className="block max-w-4xl text-center font-display text-[clamp(2rem,6.5vw,5rem)] leading-[1.05] tracking-[0.02em] text-balance"
            >
              No Filters Needed. Just You.
            </motion.span>
          </span>
        </button>
      )}

      <div className="my-16 sm:my-24">
        <div className="hairline" />
      </div>

      {/* ---------- C · LITTLE DETAILS ---------- */}
      <div className="mx-auto w-full max-w-7xl px-6">
        <header className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">The Small Things</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.1] tracking-[0.02em]">
              Little Details.
            </h2>
          </Reveal>
        </header>

        <div className="mt-9 columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3">
          {candid.map((photo, i) => (
            <Reveal key={photo.id} delay={(i % 3) * 0.07} className="mb-5 break-inside-avoid sm:mb-6">
              <button
                type="button"
                onClick={() => openAt(candid, i)}
                aria-label={`Open candid photograph${photo.caption ? `: ${photo.caption}` : ''}`}
                className={`group block w-full rounded-sm border border-[var(--border-soft)] bg-[var(--surface)] p-2 pb-3 text-left transition-transform duration-500 ease-out hover:-translate-y-1 hover:rotate-0 ${
                  i % 2 === 0 ? 'rotate-[-1deg]' : 'rotate-[1deg]'
                }`}
              >
                <span className="block overflow-hidden rounded-sm">
                  <PhotoImage
                    photo={photo}
                    className="aspect-[4/5] w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </span>
                {photo.caption && (
                  <span className="mt-3 block px-1 font-serif text-sm italic leading-snug text-[var(--text-dim)]">
                    {photo.caption}
                  </span>
                )}
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          photos={lightbox.photos}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={handleIndexChange}
        />
      )}
    </>
  );
}
