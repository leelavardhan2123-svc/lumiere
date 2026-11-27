import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { SITE_META } from '@/data/site';
import { quotes } from '@/data/quotes';
import StarField from '@/components/ui/StarField';
import Heart from '@/components/Secrets/Heart';

/** The first page of the little world. */
export default function Hero() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center">
      <StarField count={130} opacity={0.9} />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(760px circle at 50% 38%, rgba(216,189,138,0.14), transparent 62%), radial-gradient(540px circle at 16% 82%, rgba(216,167,173,0.08), transparent 60%), radial-gradient(620px circle at 86% 16%, rgba(185,172,212,0.08), transparent 60%)',
        }}
      />

      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 0.65, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-[42%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(216,189,138,0.16) 0%, rgba(216,189,138,0.05) 38%, transparent 68%)',
          filter: 'blur(22px)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="eyebrow flex items-center gap-3"
        >
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden />
          An invitation, kept in gold
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1.2, ease: [0.22, 0.65, 0.3, 1] }}
          className="gold-text mt-7 font-display text-[clamp(3.4rem,12vw,9rem)] font-medium leading-none tracking-[0.14em] sm:tracking-[0.18em]"
        >
          {SITE_META.title}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 1.4, ease: [0.22, 0.65, 0.3, 1] }}
          className="hairline mt-7 max-w-md origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-7 font-display text-[clamp(0.9rem,2.2vw,1.35rem)] tracking-[0.34em] text-[var(--text-dim)]"
        >
          {SITE_META.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="relative mt-10 min-h-[5.5rem] w-full max-w-xl"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: [0.22, 0.65, 0.3, 1] }}
              className="font-serif text-lg italic leading-relaxed text-[var(--text-dim)] sm:text-xl"
            >
              &ldquo;{quotes[quoteIndex]}&rdquo;
            </motion.p>
          </AnimatePresence>
          <Heart
            id="heart-2"
            hint="near the opening words"
            className="absolute -right-2 top-1 sm:-right-8"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.9 }}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a href="#her-world" className="btn-gold">
            Enter her world
          </a>
          <a href="#the-letter" className="btn-outline">
            Read the letter
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-12 font-hand text-lg text-[var(--text-faint)]"
        >
          {SITE_META.subtitle}
        </motion.p>
      </div>

      <motion.a
        href="#her-world"
        aria-label="Scroll to her world"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[var(--text-faint)] transition-colors hover:text-[var(--gold)]"
      >
        <span className="font-sans text-[0.54rem] uppercase tracking-[0.36em]">Scroll gently</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.4} />
        </motion.span>
      </motion.a>

      <p className="absolute bottom-7 left-6 hidden font-sans text-[0.52rem] uppercase tracking-[0.3em] text-[var(--text-faint)] sm:block">
        By {SITE_META.author}
      </p>
      <p className="absolute bottom-7 right-6 hidden font-sans text-[0.52rem] uppercase tracking-[0.3em] text-[var(--text-faint)] sm:block">
        For {SITE_META.dedicatedTo}
      </p>
    </div>
  );
}
