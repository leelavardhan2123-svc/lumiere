import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import {
  favouritePhotos,
  getPhotosByCategory,
  likkithaPhotos,
  type LikkithaPhoto,
  type PhotoAspect,
  type PhotoCategory,
} from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import Lightbox from '@/components/Gallery/Lightbox';
import { useFavourites } from '@/hooks/useFavourites';

type WallFilter = 'all' | PhotoCategory;

interface FilterChip {
  key: WallFilter;
  label: string;
}

const FILTERS: FilterChip[] = [
  { key: 'all', label: 'All' },
  { key: 'portraits', label: 'Portraits' },
  { key: 'smiles', label: 'Smiles' },
  { key: 'candid', label: 'Candid' },
  { key: 'favourites', label: 'Favourites' },
];

/** Asymmetric editorial spans — never an equal-card grid. */
function tileSpan(index: number, aspect?: PhotoAspect): string {
  if (index % 7 === 0) return 'col-span-2 row-span-2';
  if (aspect === 'tall' || aspect === 'portrait') return 'row-span-2';
  if (aspect === 'landscape') return 'col-span-2';
  return '';
}

interface LightboxState {
  photos: LikkithaPhoto[];
  index: number;
}

/** THE PORTRAIT WALL — filtered masonry-style grid + my favourites. */
export default function HerWorld() {
  const [filter, setFilter] = useState<WallFilter>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const { favouriteIds } = useFavourites();

  const filtered = useMemo<LikkithaPhoto[]>(
    () => (filter === 'all' ? likkithaPhotos : getPhotosByCategory(filter)),
    [filter]
  );

  const favourites = useMemo<LikkithaPhoto[]>(() => {
    const seen = new Map<string, LikkithaPhoto>();
    favouritePhotos.forEach((p) => seen.set(p.id, p));
    likkithaPhotos
      .filter((p) => favouriteIds.includes(p.id))
      .forEach((p) => seen.set(p.id, p));
    return Array.from(seen.values());
  }, [favouriteIds]);

  const openAt = (photos: LikkithaPhoto[], i: number) => setLightbox({ photos, index: i });
  const handleIndexChange = (i: number) =>
    setLightbox((prev) => (prev ? { ...prev, index: i } : prev));

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl px-6">
        <header className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">The Portrait Wall</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.08] tracking-[0.02em] text-balance">
              Her, In Every Frame.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-xl font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
              Some people don&apos;t need a special occasion to be beautiful.
            </p>
          </Reveal>
        </header>

        <Reveal delay={0.1} className="mt-10">
          <div
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
            role="group"
            aria-label="Filter photographs"
          >
            {FILTERS.map((chip) => {
              const active = filter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setFilter(chip.key)}
                  aria-pressed={active}
                  className={`relative pb-2 font-sans text-[0.62rem] uppercase tracking-[0.35em] transition-colors duration-300 ${
                    active
                      ? 'text-[var(--gold)]'
                      : 'text-[var(--text-faint)] hover:text-[var(--text-dim)]'
                  }`}
                >
                  {chip.label}
                  {active && (
                    <motion.span
                      layoutId="herworld-filter-underline"
                      className="absolute inset-x-0 bottom-0 h-px bg-[var(--gold)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-14">
          {filtered.length === 0 ? (
            <p className="py-20 text-center font-serif text-lg italic text-[var(--text-faint)]">
              Nothing here yet.
            </p>
          ) : (
            <div className="grid auto-rows-[112px] grid-flow-row-dense grid-cols-2 gap-4 sm:auto-rows-[140px] sm:grid-cols-3 sm:gap-5 lg:auto-rows-[168px] lg:grid-cols-4 lg:gap-6">
              {filtered.map((photo, i) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => openAt(filtered, i)}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 0.65, 0.3, 1] }}
                  className={`group relative block h-full w-full overflow-hidden rounded-sm ring-1 ring-inset ring-transparent transition-[box-shadow] duration-500 hover:ring-[var(--gold)] ${tileSpan(
                    i,
                    photo.aspect
                  )}`}
                  aria-label={`Open photograph${photo.caption ? `: ${photo.caption}` : ''}`}
                >
                  <PhotoImage
                    photo={photo}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  {photo.caption && (
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-4 pt-10 text-left font-serif text-sm italic leading-snug text-white/90 transition-transform duration-500 ease-out group-hover:translate-y-0 sm:text-[0.95rem]">
                      {photo.caption}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-7xl px-6 sm:mt-24">
        <div className="hairline" />
        <div className="mt-14 text-center sm:mt-16">
          <Reveal>
            <h3 className="font-display text-[clamp(1.5rem,3vw,2.4rem)] tracking-[0.14em]">
              MY FAVOURITES.
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-md font-sans text-[0.68rem] uppercase tracking-[0.28em] text-[var(--text-faint)]">
              Kept close, always
            </p>
          </Reveal>
        </div>

        {favourites.length === 0 ? (
          <p className="py-14 text-center font-serif text-lg italic text-[var(--text-faint)]">
            No favourites yet — tap a heart on any photograph.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {favourites.map((photo, i) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => openAt(favourites, i)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.05 }}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-sm ring-1 ring-inset ring-transparent transition-[box-shadow] duration-500 hover:ring-[var(--gold)]"
                aria-label={`Open favourite photograph${photo.caption ? `: ${photo.caption}` : ''}`}
              >
                <PhotoImage
                  photo={photo}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/45 p-1.5 backdrop-blur-sm">
                  <Heart
                    className="h-3.5 w-3.5 text-[var(--rose)]"
                    fill="currentColor"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </span>
                {photo.caption && (
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pb-3 pt-8 text-left font-serif text-sm italic text-white/90 transition-transform duration-500 ease-out group-hover:translate-y-0">
                    {photo.caption}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <Lightbox
          photos={lightbox.photos}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={handleIndexChange}
        />
      )}
    </div>
  );
}
