import { ArrowUp, Lock } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '@/data/site';
import { useAccess } from '@/context/AccessContext';
import StarField from '@/components/ui/StarField';
import HiddenStar from '@/components/Secrets/HiddenStar';
import SecretRoom from '@/components/Secrets/SecretRoom';

/** The quiet closing page of the little world. */
export default function Footer() {
  const { lock } = useAccess();

  return (
    <footer className="relative isolate overflow-hidden border-t border-[var(--border-soft)] bg-[var(--bg-soft)] px-6 pb-9 pt-16 sm:pt-20">
      <StarField count={48} opacity={0.45} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(600px circle at 50% 110%, rgba(216,189,138,0.09), transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div>
            <p className="font-display text-lg tracking-[0.4em] text-[var(--gold)]">
              {SITE_META.title}
            </p>
            <p className="mt-5 max-w-sm font-serif text-2xl italic leading-snug text-[var(--text-dim)] sm:text-3xl">
              {SITE_META.tagline}
            </p>
            <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-[var(--text-faint)]">
              {SITE_META.subtitle} Built slowly, with care, for {SITE_META.dedicatedTo}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-baseline gap-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[var(--text-dim)] transition-colors hover:text-[var(--gold)]"
              >
                <span className="text-[0.52rem] tracking-[0.18em] text-[var(--text-faint)]">
                  {item.num}
                </span>
                {item.label}
                <span className="h-px flex-1 origin-left scale-x-0 bg-gold/40 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>
        </div>

        <div className="hairline my-12" />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-signature text-2xl text-[var(--gold)]">{SITE_META.authorName}</p>
            <p className="max-w-md font-sans text-[0.62rem] uppercase leading-relaxed tracking-[0.24em] text-[var(--text-faint)]">
              Made with care for {SITE_META.dedicatedTo}. Some places hide a little light.
            </p>
            <div className="flex items-center gap-3">
              <HiddenStar />
              <span className="font-serif text-xs italic text-[var(--text-faint)]">
                a tiny star, if you look closely
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-full border border-[var(--border-soft)] px-4 py-2.5">
              <SecretRoom />
              <span className="font-sans text-[0.56rem] uppercase tracking-[0.26em] text-[var(--text-faint)]">
                The secret room
              </span>
            </div>

            <button
              type="button"
              onClick={lock}
              className="flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 font-sans text-[0.56rem] uppercase tracking-[0.26em] text-[var(--text-dim)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
              Lock the world
            </button>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to the top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-dim)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-6 sm:flex-row">
          <p className="font-sans text-[0.52rem] uppercase tracking-[0.32em] text-[var(--text-faint)]">
            {new Date().getFullYear()} · LUMIÈRE
          </p>
          <p className="font-serif text-xs italic text-[var(--text-faint)]">
            Thank you for being you.
          </p>
          <p className="font-sans text-[0.52rem] uppercase tracking-[0.32em] text-[var(--text-faint)]">
            An invitation, kept forever
          </p>
        </div>
      </div>
    </footer>
  );
}
