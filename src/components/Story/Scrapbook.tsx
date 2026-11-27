import { useState } from 'react';
import { motion } from 'framer-motion';
import { scrapbookPages, type ScrapbookPage } from '@/data/scrapbook';
import { likkithaPhotos, type LikkithaPhoto } from '@/data/likkithaPhotos';
import { useDiscovery } from '@/context/DiscoveryContext';
import PhotoImage from '@/components/ui/PhotoImage';
import Reveal from '@/components/ui/Reveal';
import Modal from '@/components/ui/Modal';

const TAPE_CLASS: Record<ScrapbookPage['tape'], string> = {
  gold: 'bg-gold/50',
  rose: 'bg-rose/50',
  lavender: 'bg-lavender/50',
};

const photoById = new Map<string, LikkithaPhoto>(likkithaPhotos.map((photo) => [photo.id, photo]));

/** A scrapbook of little pages, opened one at a time. */
export default function Scrapbook() {
  const [selected, setSelected] = useState<number | null>(null);
  const { discover } = useDiscovery();

  const openPage = (index: number) => {
    setSelected(index);
    discover('scrapbook');
  };

  const close = () => setSelected(null);
  const page = selected === null ? null : scrapbookPages[selected];
  const photo = page ? photoById.get(page.photoId) : undefined;

  return (
    <div className="mx-auto w-full max-w-7xl px-6">
      <header className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <Reveal>
            <p className="eyebrow">The Scrapbook</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.08] tracking-[0.02em]">
              Pages Worth Keeping.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.16}>
          <p className="max-w-xs font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-right">
            Little moments, taped into place.
          </p>
        </Reveal>
      </header>

      <div className="mt-12 columns-1 gap-6 sm:columns-2 sm:gap-7 lg:columns-3">
        {scrapbookPages.map((entry, index) => {
          const entryPhoto = photoById.get(entry.photoId);
          return (
            <Reveal
              key={entry.id}
              delay={(index % 3) * 0.06}
              className="mb-6 break-inside-avoid sm:mb-7"
            >
              <motion.button
                type="button"
                onClick={() => openPage(index)}
                whileHover={{ y: -6, rotate: 0 }}
                transition={{ duration: 0.35 }}
                className={`group relative block w-full rounded-sm border border-black/10 bg-[var(--paper)] p-3 pb-4 text-left shadow-[0_18px_40px_rgba(0,0,0,0.22)] ${
                  index % 3 === 0
                    ? 'rotate-[-1.4deg]'
                    : index % 3 === 1
                      ? 'rotate-[1.1deg]'
                      : 'rotate-[-0.5deg]'
                }`}
                aria-label={`Open scrapbook page: ${entry.caption}`}
              >
                <span
                  aria-hidden
                  className={`absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 shadow-sm ${TAPE_CLASS[entry.tape]}`}
                />
                <span className="block overflow-hidden bg-[var(--bg-deep)]">
                  {entryPhoto ? (
                    <PhotoImage
                      photo={entryPhoto}
                      className="aspect-[4/5] w-full"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="flex aspect-[4/5] items-center justify-center font-serif text-[var(--paper-text)]">
                      A little page
                    </span>
                  )}
                </span>
                <span className="mt-4 block px-1 font-hand text-lg leading-snug text-[var(--paper-text)]">
                  {entry.caption}
                </span>
                <span className="mt-2 block px-1 font-serif text-sm italic leading-relaxed text-[rgba(38,34,31,0.6)]">
                  tap to read the note
                </span>
              </motion.button>
            </Reveal>
          );
        })}
      </div>

      <Modal
        open={selected !== null}
        onClose={close}
        label={page ? `Scrapbook page: ${page.caption}` : 'Scrapbook page'}
        maxWidth="max-w-2xl"
      >
        {page && photo && (
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="w-full shrink-0 sm:w-[46%]">
              <div className="rounded-sm border border-[var(--border-soft)] bg-[var(--paper)] p-2 pb-3 shadow-lg">
                <PhotoImage photo={photo} className="aspect-[4/5] w-full" eager />
                <p className="mt-3 px-1 text-center font-hand text-lg text-[var(--paper-text)]">
                  {page.caption}
                </p>
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <p className="eyebrow">A page from the scrapbook</p>
              <p className="mt-5 font-serif text-xl italic leading-relaxed text-[var(--text)] sm:text-2xl">
                {page.message}
              </p>
              <div className="hairline mt-6" />
              <p className="mt-4 font-signature text-2xl text-[var(--gold)]">Leela Vardhan</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
