import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Unlock } from 'lucide-react';
import { secretPhoto } from '@/data/secrets';
import { featuredPhotos, likkithaPhotos, type LikkithaPhoto } from '@/data/likkithaPhotos';
import PhotoImage from '@/components/ui/PhotoImage';
import { useDiscovery } from '@/context/DiscoveryContext';

const heroPhoto: LikkithaPhoto = featuredPhotos[0] ?? likkithaPhotos[0];

const cornerClass = 'pointer-events-none absolute h-5 w-5 border-[var(--gold)]';

/**
 * A locked photograph frame. Clicking the ornate frame plays the
 * unlock choreography, reveals the photograph, and registers the
 * discovery. "Lock it again" resets the frame for a replay.
 */
export default function SecretPhoto() {
  const [unlocked, setUnlocked] = useState(false);
  const { discover } = useDiscovery();

  const handleFrameClick = () => {
    if (!unlocked) discover('secret-photo');
    setUnlocked((prev) => !prev);
  };

  return (
    <div className="mx-auto w-full max-w-lg px-6">
      <motion.div
        animate={{
          filter: unlocked
            ? 'drop-shadow(0 0 38px rgba(216,189,138,0.4))'
            : 'drop-shadow(0 0 0px rgba(216,189,138,0))',
        }}
        transition={{ duration: 1.1, ease: [0.22, 0.65, 0.3, 1] }}
      >
        <button
          type="button"
          onClick={handleFrameClick}
          aria-label="Reveal the secret photograph"
          className="group block w-full rounded-[3px] border border-gold/70 bg-[var(--bg-soft)] p-1.5 transition-colors duration-500 hover:border-[var(--gold)]"
        >
          <div className="relative overflow-hidden rounded-[2px] border-2 border-[var(--burgundy)]">
            {/* ornate corner accents */}
            <span className={`${cornerClass} left-1 top-1 border-l border-t`} aria-hidden />
            <span className={`${cornerClass} right-1 top-1 border-r border-t`} aria-hidden />
            <span className={`${cornerClass} bottom-1 left-1 border-b border-l`} aria-hidden />
            <span className={`${cornerClass} bottom-1 right-1 border-b border-r`} aria-hidden />

            <div className="relative aspect-[4/5] w-full bg-[var(--bg-deep)]">
              {/* the photograph, revealed once unlocked */}
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{
                  opacity: unlocked ? 1 : 0,
                  scale: unlocked ? 1 : 1.06,
                }}
                transition={{
                  duration: 1,
                  delay: unlocked ? 0.6 : 0,
                  ease: [0.22, 0.65, 0.3, 1],
                }}
                aria-hidden={!unlocked}
              >
                <PhotoImage photo={heroPhoto} className="h-full w-full" eager />
              </motion.div>

              {/* locked panel — fades away as the photograph appears */}
              <AnimatePresence>
                {!unlocked && (
                  <motion.div
                    key="locked-panel"
                    data-theme="dark"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[#0b0b10] px-8 text-center"
                    initial={false}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.8, delay: 0.5, ease: [0.22, 0.65, 0.3, 1] },
                    }}
                  >
                    {/* lock ⇄ unlock flip */}
                    <div style={{ perspective: 600 }} aria-hidden>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={unlocked ? 'unlock' : 'lock'}
                          className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-black/40"
                          initial={{ rotateY: unlocked ? -90 : 90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: unlocked ? 90 : -90, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.22, 0.65, 0.3, 1] }}
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                          {unlocked ? (
                            <Unlock className="h-5 w-5 text-[var(--gold)]" strokeWidth={1.4} />
                          ) : (
                            <Lock className="h-5 w-5 text-[var(--gold)]" strokeWidth={1.4} />
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <p className="font-display text-lg italic leading-relaxed text-[var(--text)] sm:text-xl">
                      {secretPhoto.prompt}
                    </p>

                    <p className="text-[0.62rem] uppercase tracking-[0.35em] text-[var(--text-faint)]">
                      Something is waiting
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </button>
      </motion.div>

      {/* caption */}
      <AnimatePresence>
        {unlocked && (
          <motion.p
            key="caption"
            className="mt-5 text-center font-hand text-lg text-[var(--text-dim)] sm:text-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: 1.2 } }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.4 } }}
          >
            {secretPhoto.caption}
          </motion.p>
        )}
      </AnimatePresence>

      {/* replay */}
      <div className="mt-4 flex min-h-[2.5rem] items-center justify-center">
        <AnimatePresence>
          {unlocked && (
            <motion.button
              type="button"
              onClick={() => setUnlocked(false)}
              aria-label="Lock the secret photograph again"
              className="text-[0.62rem] uppercase tracking-[0.35em] text-[var(--text-faint)] underline-offset-8 transition-colors duration-300 hover:text-[var(--gold)] hover:underline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.7, delay: 1.4 } }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
            >
              Lock it again
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
