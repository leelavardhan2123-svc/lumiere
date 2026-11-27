import { motion } from 'framer-motion';

interface InvitationCardProps {
  onAccept: () => void;
}

/**
 * The animated invitation that precedes the password.
 * "AN INVITATION FOR SOMEONE SPECIAL"
 */
export default function InvitationCard({ onAccept }: InvitationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.97 }}
      transition={{ duration: 1, ease: [0.22, 0.65, 0.3, 1] }}
      className="glass relative w-full max-w-xl rounded-3xl px-8 py-12 text-center shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:px-14"
    >
      {/* ornamental corner flourishes */}
      <span className="pointer-events-none absolute left-4 top-4 h-8 w-8 border-l border-t border-[var(--border)]" aria-hidden />
      <span className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r border-t border-[var(--border)]" aria-hidden />
      <span className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b border-l border-[var(--border)]" aria-hidden />
      <span className="pointer-events-none absolute bottom-4 right-4 h-8 w-8 border-b border-r border-[var(--border)]" aria-hidden />

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.9, ease: 'backOut' }}
        className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)]"
      >
        <span className="font-signature text-3xl text-[var(--gold)]">L</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="eyebrow mb-8"
      >
        AN INVITATION FOR SOMEONE SPECIAL
      </motion.p>

      <div className="space-y-4">
        {[
          'Dear Likkitha,',
          'You have a little world waiting for you.',
          'It contains photographs, words, memories, and a few surprises.',
          'Are you ready to enter?',
        ].map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.22, duration: 0.75 }}
            className={
              i === 0
                ? 'font-hand text-2xl text-[var(--gold)]'
                : 'font-serif text-lg leading-relaxed text-[var(--text-dim)]'
            }
          >
            {line}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        className="mt-10"
      >
        <button type="button" className="btn-gold" onClick={onAccept}>
          YES, LET ME IN
        </button>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.2, duration: 1.2 }}
        className="hairline absolute inset-x-10 bottom-0 origin-center"
        aria-hidden
      />
    </motion.div>
  );
}
