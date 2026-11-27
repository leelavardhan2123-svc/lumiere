import { motion } from 'framer-motion';
import { timelineChapters } from '@/data/timeline';
import { quotes } from '@/data/quotes';
import Reveal from '@/components/ui/Reveal';
import Heart from '@/components/Secrets/Heart';

/** The story of an unexpected beginning, told in six chapters. */
export default function TheStory() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <header className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow">The Story</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.7rem)] leading-[1.08] tracking-[0.02em] text-balance">
            The Chapter That Started In November.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-6 flex items-center justify-center gap-3">
            <p className="font-serif text-base italic text-[var(--text-dim)] sm:text-lg">
              Some stories begin quietly, and become everything.
            </p>
            <Heart id="heart-4" hint="in the story" />
          </div>
        </Reveal>
      </header>

      <div className="relative mt-16 sm:mt-20">
        <span
          aria-hidden
          className="absolute bottom-3 left-[0.62rem] top-3 w-px bg-gradient-to-b from-transparent via-[var(--border)] to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-10 sm:space-y-12">
          {timelineChapters.map((chapter, index) => {
            const left = index % 2 === 0;
            return (
              <motion.li
                key={chapter.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 0.65, 0.3, 1] }}
                className="relative md:grid md:grid-cols-2 md:gap-14"
              >
                <span
                  aria-hidden
                  className="absolute left-[0.62rem] top-8 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[var(--gold)] bg-[var(--bg)] shadow-[0_0_14px_rgba(216,189,138,0.55)] md:left-1/2"
                />
                <div
                  className={`relative pl-10 sm:pl-12 md:pl-0 ${
                    left
                      ? 'md:col-start-1 md:pr-14 md:text-right'
                      : 'md:col-start-2 md:pl-14'
                  }`}
                >
                  <div className="group relative overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 transition-colors duration-500 hover:border-[var(--border)] sm:p-8">
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -top-5 font-display text-[5.5rem] leading-none text-[var(--gold)] opacity-[0.08] ${
                        left ? 'right-4' : 'left-4'
                      }`}
                    >
                      {chapter.chapter.replace('CHAPTER ', '')}
                    </span>
                    <p className="font-sans text-[0.56rem] uppercase tracking-[0.36em] text-[var(--gold)]">
                      {chapter.chapter}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.3rem,2.4vw,1.8rem)] tracking-[0.08em] text-[var(--text)]">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 font-serif text-base leading-relaxed text-[var(--text-dim)] sm:text-[1.05rem]">
                      {chapter.text}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>

      <Reveal delay={0.1} className="mt-20 sm:mt-24">
        <div className="hairline" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((quote, index) => (
            <motion.blockquote
              key={quote}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: (index % 3) * 0.08 }}
              className={`relative rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] px-6 py-7 ${
                index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <span
                aria-hidden
                className="absolute left-5 top-2 font-display text-5xl leading-none text-[var(--gold)] opacity-30"
              >
                &ldquo;
              </span>
              <p className="relative mt-4 font-serif text-base italic leading-relaxed text-[var(--text-dim)]">
                {quote}
              </p>
            </motion.blockquote>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
