import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { GATE_COPY, isCorrectPassword } from '@/data/access';
import { SITE_META } from '@/data/site';
import { useAccess } from '@/context/AccessContext';
import InvitationCard from '@/components/Gate/InvitationCard';
import StarField from '@/components/ui/StarField';
import GoldButton from '@/components/ui/GoldButton';

type Step = 'invitation' | 'key' | 'welcome';

/** The private entrance: invitation, key, and a warm welcome. */
export default function Gate() {
  const { unlock } = useAccess();
  const [step, setStep] = useState<Step>('invitation');
  const [password, setPassword] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (step !== 'welcome') return;
    const id = window.setTimeout(unlock, 2400);
    return () => window.clearTimeout(id);
  }, [step, unlock]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password.trim()) {
      setError(GATE_COPY.emptyKey);
      return;
    }
    if (!isCorrectPassword(password)) {
      setError(GATE_COPY.wrongKey);
      return;
    }
    setError(null);
    setStep('welcome');
  };

  return (
    <div
      data-theme="dark"
      className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[var(--bg-deep)] px-5 py-8 sm:px-8"
    >
      <StarField count={120} opacity={0.9} />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px circle at 50% 22%, rgba(216,189,138,0.13), transparent 62%), radial-gradient(560px circle at 82% 82%, rgba(216,167,173,0.09), transparent 60%)',
        }}
      />

      <header className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-signature text-xl text-[var(--gold)]">
            L
          </span>
          <span className="font-display text-sm tracking-[0.42em] text-[var(--text-dim)]">
            {SITE_META.title}
          </span>
        </div>
        <span className="hidden font-sans text-[0.58rem] uppercase tracking-[0.34em] text-[var(--text-faint)] sm:block">
          A private world
        </span>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center py-12">
        <AnimatePresence mode="wait">
          {step === 'invitation' && (
            <div key="invitation" className="w-full max-w-xl">
              <InvitationCard onAccept={() => setStep('key')} />
            </div>
          )}

          {step === 'key' && (
            <motion.form
              key="key"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 34, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.22, 0.65, 0.3, 1] }}
              className="glass relative w-full max-w-lg rounded-3xl px-7 py-11 text-center shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:px-12 sm:py-14"
            >
              <span
                className="pointer-events-none absolute left-4 top-4 h-7 w-7 border-l border-t border-[var(--border)]"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b border-r border-[var(--border)]"
                aria-hidden
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.8, ease: 'backOut' }}
                className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)]"
              >
                <KeyRound className="h-5 w-5 text-[var(--gold)]" strokeWidth={1.4} />
              </motion.div>

              <p className="eyebrow">{GATE_COPY.preface1}</p>
              <h1 className="mt-5 font-display text-[clamp(2rem,5vw,2.9rem)] leading-tight text-[var(--text)]">
                {GATE_COPY.welcomeLine}
              </h1>
              <p className="mt-3 font-serif text-lg italic text-[var(--text-dim)]">
                {GATE_COPY.waitingLine}
              </p>

              <div className="relative mt-9">
                <KeyRound
                  className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-faint)]"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <label htmlFor="gate-password" className="sr-only">
                  Secret password
                </label>
                <input
                  id="gate-password"
                  type={showKey ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={GATE_COPY.placeholder}
                  autoComplete="off"
                  autoFocus
                  className="w-full rounded-full border border-[var(--border)] bg-deep/70 py-4 pl-12 pr-12 font-sans text-sm text-[var(--text)] outline-none transition focus:border-[var(--gold)] focus:ring-1 focus:ring-gold/40 placeholder:text-[var(--text-faint)]"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((prev) => !prev)}
                  aria-label={showKey ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[var(--text-faint)] transition hover:text-[var(--gold)]"
                >
                  {showKey ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
              </div>

              <div className="min-h-[2.5rem] pt-3" aria-live="polite">
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.p
                      key={error}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="font-serif text-sm italic text-[var(--rose)]"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <GoldButton type="submit" className="w-full">
                {GATE_COPY.unlockButton}
              </GoldButton>

              <p className="mt-8 font-serif text-sm italic text-[var(--text-faint)]">
                {GATE_COPY.doorLine}
              </p>

              <button
                type="button"
                onClick={() => {
                  setStep('invitation');
                  setError(null);
                }}
                className="mt-5 text-[0.6rem] uppercase tracking-[0.32em] text-[var(--text-faint)] transition hover:text-[var(--gold)]"
              >
                Back to the invitation
              </button>
            </motion.form>
          )}

          {step === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 0.65, 0.3, 1] }}
              className="glass-strong relative w-full max-w-lg overflow-hidden rounded-3xl px-7 py-14 text-center shadow-[0_40px_140px_rgba(216,189,138,0.16)] sm:px-12"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full blur-3xl"
                style={{ background: 'rgba(216,189,138,0.28)' }}
              />

              <p className="relative z-10 eyebrow">{GATE_COPY.accessGranted}</p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8 }}
                className="gold-text relative z-10 mt-6 font-display text-[clamp(2.2rem,6vw,3.8rem)] leading-none"
              >
                {GATE_COPY.madeIt}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="relative z-10 mt-6 font-serif text-lg italic leading-relaxed text-[var(--text-dim)]"
              >
                {GATE_COPY.madeItSub}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05, duration: 0.8 }}
                className="relative z-10 mt-8 font-hand text-2xl text-[var(--gold)]"
              >
                {GATE_COPY.madeItComeIn}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="relative z-10 mt-9"
              >
                <GoldButton type="button" onClick={unlock}>
                  Come in
                </GoldButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 flex flex-col items-center gap-2 text-center">
        <p className="font-sans text-[0.56rem] uppercase tracking-[0.38em] text-[var(--text-faint)]">
          Made by {SITE_META.author}
        </p>
        <p className="font-serif text-xs italic text-[var(--text-faint)] opacity-70">
          for {SITE_META.dedicatedTo}
        </p>
      </footer>
    </div>
  );
}
