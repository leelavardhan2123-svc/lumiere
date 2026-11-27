import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
}

/** Scroll-triggered fade/rise reveal used across the experience. */
export default function Reveal({
  children,
  delay = 0,
  y = 34,
  duration = 0.85,
  once = true,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration, delay, ease: [0.22, 0.65, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
