import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  /** Render without the centered max-width (full-bleed sections) */
  full?: boolean;
}

/**
 * Standard section shell: anchored id, eyebrow, oversized title,
 * optional subtitle, then children.
 */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
  headerClassName = '',
  full = false,
}: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-24 ${className}`}>
      {(eyebrow || title || subtitle) && (
        <header
          className={`mx-auto w-full px-6 text-center ${
            full ? 'max-w-none' : 'max-w-4xl'
          } ${headerClassName}`}
        >
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="eyebrow mb-5"
            >
              {eyebrow}
            </motion.p>
          )}
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.08 }}
              className="font-display text-[clamp(2.1rem,5.2vw,4.4rem)] leading-[1.06] tracking-[0.04em] text-balance"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="mx-auto mt-6 max-w-2xl font-sans text-[0.95rem] leading-relaxed tracking-wide text-[var(--text-dim)]"
            >
              {subtitle}
            </motion.p>
          )}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.25 }}
            className="hairline mx-auto mt-9 max-w-xs origin-center"
          />
        </header>
      )}
      <div className={full ? '' : 'mx-auto w-full max-w-7xl px-6'}>{children}</div>
    </section>
  );
}
