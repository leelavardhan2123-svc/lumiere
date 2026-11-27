import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { treasure } from '@/data/secrets';
import { featuredPhotos, likkithaPhotos, type LikkithaPhoto } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import GoldButton from '@/components/ui/GoldButton';
import { useDiscovery } from '@/context/DiscoveryContext';

const heroPhoto: LikkithaPhoto = featuredPhotos[0] ?? likkithaPhotos[0];

/**
 * The final locked treasure. Opening the chest plays a slow,
 * cinematic sequence: pulse, lid, light, photograph, message.
 */
export default function Treasure() {
  const [opened, setOpened] = useState(false);
  const { discover } = useDiscovery();

  const handleChestClick = () => {
    if (!opened) discover('treasure');
    setOpened((prev) => !prev);
  };

  const messageBaseDelay = 1.7;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center">
      <motion.p
        className="eyebrow mb-5"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
      >
        The final surprise
      </motion.p>

      <motion.h2
        className="font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.08] tracking-[0.06em]"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, delay: 0.1 }}
      >
        {treasure.heading}
      </motion.h2>

      <motion.p
        className="mt-5 max-w-md font-sans text-sm leading-relaxed tracking-wide text-[var(--text-dim)] sm:text-base"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {treasure.prompt}
      </motion.p>

      {/* ---------------- the chest ---------------- */}
      <div className="relative mt-14 w-52 sm:w-60" style={{ perspective: 1000 }}>
        {/* golden light column */}
        <motion.div
          className="pointer-events-none absolute bottom-8 left-1/2 h-72 w-40 rounded-full"
          style={{
            x: '-50%',
            transformOrigin: 'bottom center',
            background:
              'linear-gradient(to top, rgba(240,223,184,0.6), rgba(216,189,138,0.22) 45%, rgba(216,189,138,0) 100%)',
            filter: 'blur(8px)',
          }}
          initial={false}
          animate={{
            opacity: opened ? 1 : 0,
            scaleY: opened ? 1 : 0.15,
          }}
          transition={
            opened
              ? { duration: 1, delay: 0.75, ease: 'easeOut' }
              : { duration: 0.45, ease: 'easeIn' }
          }
          aria-hidden
        />

        {/* idle float layer */}
        <div className="animate-float-slow">
          {/* pulse + shake layer */}
          <motion.div
            className="relative"
            initial={false}
            animate={
              opened
                ? { scale: [1, 1.07, 0.97, 1.01, 1] }
                : { scale: 1 }
            }
            transition={
              opened
                ? { duration: 0.75, times: [0, 0.25, 0.5, 0.75, 1], ease: 'easeInOut' }
                : { duration: 0.4 }
            }
          >
            {/* ambient glow */}
            <div
              className={`pointer-events-none absolute -inset-5 rounded-3xl blur-xl transition-opacity duration-1000 ${
                opened ? 'opacity-100' : 'opacity-40'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(216,189,138,0.35), rgba(84,42,57,0.25) 60%, transparent 75%)',
              }}
              aria-hidden
            />

            <button
              type="button"
              onClick={handleChestClick}
              aria-label="Open the treasure"
              className="relative block w-full focus-visible:outline-none"
            >
              {/* lid */}
              <motion.div
                className="relative z-10 h-16 w-full rounded-t-[999px] border border-gold/70 border-b-2 border-b-[var(--gold)] shadow-[0_-6px_24px_rgba(216,189,138,0.25)] sm:h-20"
                style={{
                  transformOrigin: 'bottom center',
                  transformStyle: 'preserve-3d',
                  background:
                    'linear-gradient(180deg, #6b3648 0%, var(--burgundy) 55%, #3f1f2b 100%)',
                }}
                initial={false}
                animate={{ rotateX: opened ? -110 : 0 }}
                transition={
                  opened
                    ? { duration: 0.9, delay: 0.25, ease: [0.22, 0.65, 0.3, 1] }
                    : { duration: 0.5, ease: [0.22, 0.65, 0.3, 1] }
                }
                aria-hidden
              >
                <span className="absolute inset-x-6 top-3 h-1 rounded-full bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-80" />
              </motion.div>

              {/* body */}
              <div
                className="relative h-28 w-full rounded-b-lg border border-t-0 border-gold/70 shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-32"
                style={{
                  background:
                    'linear-gradient(180deg, #5a2e3d 0%, var(--burgundy) 50%, #341a25 100%)',
                }}
                aria-hidden
              >
                {/* gold bands */}
                <span className="absolute inset-x-0 top-6 h-1.5 bg-gradient-to-r from-[var(--gold-deep)] via-[var(--gold-bright)] to-[var(--gold-deep)] opacity-90" />
                <span className="absolute inset-x-0 bottom-6 h-1 bg-gradient-to-r from-[var(--gold-deep)] via-[var(--gold)] to-[var(--gold-deep)] opacity-70" />

                {/* keyhole */}
                <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <span className="h-5 w-5 rounded-full border border-[var(--gold)] bg-black/60 shadow-[0_0_10px_rgba(216,189,138,0.5)]" />
                  <span
                    className="-mt-0.5 h-3.5 w-2 bg-[var(--gold)]"
                    style={{ clipPath: 'polygon(18% 0, 82% 0, 100% 100%, 0 100%)' }}
                  />
                </span>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* ---------------- the reveal ---------------- */}
      <AnimatePresence>
        {opened && (
          <motion.div
            key="treasure-reveal"
            className="mt-12 flex w-full flex-col items-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            {/* photograph lifted from the chest */}
            <motion.div
              className="w-full max-w-md border border-gold/70 bg-[var(--bg-soft)] p-1.5 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease: [0.22, 0.65, 0.3, 1] }}
            >
              <PhotoImage
                photo={heroPhoto}
                className="aspect-[4/3] w-full overflow-hidden"
                eager
              />
            </motion.div>

            {/* message */}
            <div className="mt-10 flex max-w-xl flex-col items-center gap-5">
              {treasure.message.map((line, i) => (
                <motion.p
                  key={`${line}-${i}`}
                  className="font-serif text-lg leading-relaxed text-[var(--text)] sm:text-xl"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: messageBaseDelay + i * 0.2,
                    ease: [0.22, 0.65, 0.3, 1],
                  }}
                >
                  {line}
                </motion.p>
              ))}

              <motion.p
                className="mt-2 font-signature text-2xl text-[var(--gold)] sm:text-3xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: messageBaseDelay + treasure.message.length * 0.2 + 0.25,
                }}
              >
                {treasure.signature}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: messageBaseDelay + treasure.message.length * 0.2 + 0.7,
              }}
              className="mt-10"
            >
              <GoldButton variant="outline" size="sm" onClick={() => setOpened(false)}>
                Close the box
              </GoldButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
