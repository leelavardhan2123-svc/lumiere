import { motion } from 'framer-motion';
import { wallLines, type WallLine } from '@/data/wallOfAppreciation';
import Reveal from '@/components/ui/Reveal';

const SIZE_CLASS: Record<WallLine['size'], string> = {
  sm: 'text-[clamp(1.1rem,2vw,1.5rem)] tracking-[0.22em] text-[var(--text-faint)]',
  md: 'text-[clamp(1.5rem,3.4vw,2.5rem)] tracking-[0.06em] text-[var(--text-dim)]',
  lg: 'text-[clamp(2rem,5vw,3.8rem)] tracking-[0.02em] text-[var(--text)]',
  xl: 'text-[clamp(2.4rem,7vw,5.6rem)] leading-[1.05] tracking-[0.01em]',
};

/** A wall of the things she should never have to doubt. */
export default function WallOfAppreciation() {
  return (
    <div className="relative isolate overflow-hidden border-y border-[var(--border-soft)] bg-[var(--bg-deep)] px-6 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px circle at 12% 20%, rgba(216,189,138,0.08), transparent 60%), radial-gradient(640px circle at 88% 78%, rgba(216,167,173,0.07), transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-10 text-center sm:gap-12">
        <Reveal>
          <p className="eyebrow">The Wall Of Appreciation</p>
        </Reveal>

        {wallLines.map((line, index) => (
          <motion.p
            key={line.text}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.8, delay: (index % 3) * 0.05, ease: [0.22, 0.65, 0.3, 1] }}
            className={`max-w-4xl text-balance font-display leading-[1.12] ${SIZE_CLASS[line.size]} ${
              line.size === 'xl' ? 'gold-text' : ''
            } ${index % 2 === 1 ? 'sm:self-end sm:text-right' : 'sm:self-start sm:text-left'}`}
          >
            {line.text}
          </motion.p>
        ))}

        <Reveal delay={0.1} className="mt-4">
          <p className="font-hand text-xl text-[var(--gold)] sm:text-2xl">
            And so much more than words can hold.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
