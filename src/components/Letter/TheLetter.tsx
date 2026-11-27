import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { letterParagraphs, letterSignature } from '@/data/letter';
import { secretMessage } from '@/data/secrets';
import { timeCapsules } from '@/data/timeCapsule';
import { useDiscovery } from '@/context/DiscoveryContext';
import Reveal from '@/components/ui/Reveal';
import Modal from '@/components/ui/Modal';

/** The letter, tucked inside an envelope — plus four sealed notes. */
export default function TheLetter() {
  const [open, setOpen] = useState(false);
  const [openedCapsules, setOpenedCapsules] = useState<string[]>([]);
  const [secretOpen, setSecretOpen] = useState(false);
  const { discover } = useDiscovery();

  const toggleLetter = () => {
    if (!open) discover('letter-opened');
    setOpen((prev) => !prev);
  };

  const openCapsule = (id: string) => {
    setOpenedCapsules((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      discover(id);
      return [...prev, id];
    });
  };

  const openSecret = () => {
    discover('secret-message');
    setSecretOpen(true);
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <header className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow">The Letter</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.7rem)] leading-[1.08] tracking-[0.02em] text-balance">
            Words I Wanted You To Keep.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-5 max-w-xl font-serif text-base italic leading-relaxed text-[var(--text-dim)] sm:text-lg">
            Some things are easier to write than to say.
          </p>
        </Reveal>
      </header>

      <div className="relative mx-auto mt-14 max-w-4xl pb-14">
        {/* the smaller envelope, hiding behind the letter */}
        <motion.button
          type="button"
          data-theme="dark"
          onClick={openSecret}
          aria-label="Open the smaller envelope hiding behind the letter"
          className="group absolute -bottom-2 right-2 z-0 flex h-28 w-44 rotate-6 flex-col items-start justify-between rounded-md border border-gold/40 bg-gradient-to-br from-[#2b1c22] to-[#1b1116] p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:rotate-3 sm:right-8"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Mail className="h-4 w-4 text-[var(--gold)]" strokeWidth={1.4} aria-hidden />
          <span className="font-hand text-base leading-tight text-[var(--text-dim)]">
            a smaller envelope,
            <br />
            hiding here
          </span>
          <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-[var(--rose)] shadow-[0_0_10px_rgba(216,167,173,0.7)]" aria-hidden />
        </motion.button>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.22, 0.65, 0.3, 1] }}
              >
                <button
                  type="button"
                  data-theme="dark"
                  onClick={toggleLetter}
                  aria-label="Open the letter"
                  className="group relative mx-auto block w-full max-w-2xl overflow-hidden rounded-md border border-gold/40 bg-gradient-to-br from-[#2a1a21] via-[#20141a] to-[#140e12] shadow-[0_40px_100px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:-translate-y-1"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-3 rounded-sm border border-gold/20"
                  />
                  <span
                    aria-hidden
                    className="absolute left-0 right-0 top-0 h-1/2"
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(216,189,138,0.12), transparent 60%)',
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    }}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1/2"
                    style={{
                      background:
                        'linear-gradient(35deg, rgba(216,189,138,0.06), transparent 60%)',
                      clipPath: 'polygon(0 100%, 100% 100%, 100% 55%, 50% 78%, 0 55%)',
                    }}
                  />

                  <div className="relative flex min-h-[20rem] flex-col items-center justify-center px-8 py-16 text-center sm:min-h-[24rem]">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-burgundy/60 shadow-[0_0_30px_rgba(216,189,138,0.25)] transition-transform duration-500 group-hover:scale-105">
                      <span className="font-signature text-3xl text-[var(--gold-bright)]">L</span>
                    </span>
                    <p className="eyebrow mt-8">For Likkitha</p>
                    <p className="mt-5 font-display text-2xl leading-snug text-[var(--text)] sm:text-3xl">
                      A letter, sealed with care.
                    </p>
                    <p className="mt-3 font-serif text-sm italic text-[var(--text-faint)]">
                      press gently to unfold
                    </p>
                    <span className="absolute bottom-5 left-5 font-sans text-[0.5rem] uppercase tracking-[0.3em] text-[var(--text-faint)]">
                      {letterSignature}
                    </span>
                    <span className="absolute bottom-5 right-5 font-sans text-[0.5rem] uppercase tracking-[0.3em] text-[var(--text-faint)]">
                      November
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, y: 26, rotateX: -8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.9, ease: [0.22, 0.65, 0.3, 1] }}
                className="paper relative mx-auto w-full max-w-3xl rounded-sm px-6 py-10 text-left sm:px-12 sm:py-14"
                style={{ transformPerspective: 1200 }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-3 border border-[rgba(84,42,57,0.18)]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-7 top-5 font-display text-6xl leading-none text-[var(--gold-deep)] opacity-40 sm:left-9"
                >
                  &ldquo;
                </span>

                <div className="relative mx-auto max-w-xl">
                  <p className="text-center font-sans text-[0.56rem] uppercase tracking-[0.4em] text-[var(--gold-deep)]">
                    For Likkitha · from Leela
                  </p>

                  <div className="mt-8 space-y-5">
                    {letterParagraphs.map((paragraph, index) => {
                      const isFirst = index === 0;
                      const isClosing = index === letterParagraphs.length - 1;
                      const isBirthday = paragraph.startsWith('Happy Birthday');
                      return (
                        <motion.p
                          key={paragraph}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.55, delay: 0.25 + index * 0.055 }}
                          className={
                            isFirst
                              ? 'font-hand text-2xl leading-snug text-[var(--paper-text)] sm:text-3xl'
                              : isBirthday
                                ? 'font-display text-xl italic leading-relaxed text-[var(--burgundy)] sm:text-2xl'
                                : isClosing
                                  ? 'font-serif text-base italic leading-relaxed text-[rgba(38,34,31,0.68)]'
                                  : 'font-serif text-base leading-loose text-[var(--paper-text)] sm:text-lg'
                          }
                        >
                          {paragraph}
                        </motion.p>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-6 border-t border-[rgba(84,42,57,0.14)] pt-6">
                    <div>
                      <p className="font-hand text-lg text-[var(--paper-text)] opacity-70">
                        with lots of appreciation,
                      </p>
                      <p className="font-signature text-3xl text-[var(--burgundy)]">
                        {letterSignature}
                      </p>
                    </div>
                    <Heart
                      className="mb-1 text-[var(--burgundy)] opacity-50"
                      strokeWidth={1.2}
                      aria-hidden
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleLetter}
                  className="relative mt-9 flex items-center gap-2 font-sans text-[0.55rem] uppercase tracking-[0.3em] text-[rgba(84,42,57,0.6)] transition hover:text-[var(--burgundy)]"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.4} />
                  Fold the letter again
                </button>

                <motion.span
                  aria-hidden
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -right-1 top-8 hidden text-[var(--gold-deep)] sm:block"
                >
                  <Sparkles className="h-5 w-5" strokeWidth={1.2} />
                </motion.span>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ---------------- time capsules ---------------- */}
      <div className="mx-auto mt-16 w-full max-w-5xl sm:mt-20">
        <Reveal className="text-center">
          <p className="eyebrow">The Time Capsules</p>
          <h3 className="mt-5 font-display text-[clamp(1.7rem,3.8vw,2.8rem)] leading-tight">
            Notes For The Moments Ahead.
          </h3>
          <p className="mx-auto mt-4 max-w-md font-serif text-base italic text-[var(--text-dim)]">
            Open one only when the moment fits.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {timeCapsules.map((capsule, index) => {
            const isOpen = openedCapsules.includes(capsule.id);
            return (
              <Reveal key={capsule.id} delay={(index % 4) * 0.06}>
                <motion.button
                  type="button"
                  onClick={() => openCapsule(capsule.id)}
                  aria-expanded={isOpen}
                  className={`group relative flex h-full min-h-[13rem] w-full flex-col items-start justify-between overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-500 ${
                    isOpen
                      ? 'border-gold/55 bg-[var(--surface-strong)]'
                      : 'border-[var(--border-soft)] bg-[var(--surface)] hover:border-[var(--border)]'
                  }`}
                >
                  <span className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-500 ${
                        isOpen
                          ? 'border-gold/60 text-[var(--gold)]'
                          : 'border-[var(--border)] text-[var(--text-faint)] group-hover:text-[var(--gold)]'
                      }`}
                    >
                      {isOpen ? (
                        <MailOpen className="h-4 w-4" strokeWidth={1.4} aria-hidden />
                      ) : (
                        <Mail className="h-4 w-4" strokeWidth={1.4} aria-hidden />
                      )}
                    </span>
                    <span className="font-sans text-[0.5rem] uppercase tracking-[0.3em] text-[var(--text-faint)]">
                      No. {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>

                  <span className="mt-5 block font-serif text-lg leading-snug text-[var(--text)]">
                    {capsule.label}
                  </span>

                  <AnimatePresence mode="wait" initial={false}>
                    {isOpen ? (
                      <motion.span
                        key="open"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-4 block font-serif text-sm italic leading-relaxed text-[var(--gold)]"
                      >
                        {capsule.message}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="sealed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 block font-sans text-[0.54rem] uppercase tracking-[0.3em] text-[var(--text-faint)]"
                      >
                        {capsule.buttonLabel}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Modal
        open={secretOpen}
        onClose={() => setSecretOpen(false)}
        label={secretMessage.title}
        maxWidth="max-w-lg"
      >
        <div className="relative">
          <Mail className="mb-5 h-7 w-7 text-[var(--gold)]" strokeWidth={1.2} aria-hidden />
          <p className="eyebrow">{secretMessage.title}</p>
          <div className="hairline my-5" />
          <div className="space-y-4">
            {secretMessage.body.map((line, index) =>
              line ? (
                <p
                  key={`${line}-${index}`}
                  className={
                    index === 0
                      ? 'font-hand text-2xl text-[var(--gold)]'
                      : line.startsWith('—')
                        ? 'pt-2 text-right font-signature text-2xl text-[var(--gold)]'
                        : 'font-serif text-base leading-relaxed text-[var(--text-dim)] sm:text-lg'
                  }
                >
                  {line}
                </p>
              ) : (
                <div key={`space-${index}`} className="h-2" aria-hidden />
              )
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
