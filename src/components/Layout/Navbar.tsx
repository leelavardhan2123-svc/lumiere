import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '@/data/site';
import { useTheme } from '@/context/ThemeContext';
import SoundMenu from '@/components/Layout/SoundMenu';

/** Fixed chapter rail with reading progress, sound and light controls. */
export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(NAV_ITEMS[0]?.id ?? 'home');

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (scrollY / max) * 100) : 0);

      let current = NAV_ITEMS[0]?.id ?? 'home';
      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= window.innerHeight * 0.38) {
          current = item.id;
        }
      }
      setActive(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-[var(--border-soft)] bg-base/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-7">
          <a href="#home" className="group flex shrink-0 items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] font-signature text-lg text-[var(--gold)] transition-colors duration-300 group-hover:border-[var(--gold)]">
              L
            </span>
            <span className="font-display text-[0.82rem] tracking-[0.4em] text-[var(--text)]">
              {SITE_META.title}
            </span>
          </a>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Chapters">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative py-2 font-sans text-[0.58rem] uppercase tracking-[0.24em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[var(--gold)]'
                      : 'text-[var(--text-dim)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="mr-1.5 text-[0.5rem] tracking-[0.18em] text-[var(--text-faint)]">
                    {item.num}
                  </span>
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-center bg-[var(--gold)] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                    }`}
                    aria-hidden
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <SoundMenu />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-dim)] transition duration-300 hover:border-gold/60 hover:text-[var(--gold)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open chapter menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-dim)] transition duration-300 hover:border-gold/60 hover:text-[var(--gold)] lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-[var(--border-soft)]" aria-hidden>
          <span
            className="block h-full bg-gradient-to-r from-[var(--gold-deep)] via-[var(--gold-bright)] to-[var(--gold)] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[65] flex flex-col bg-deep/95 px-6 py-6 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label="Chapter menu"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm tracking-[0.4em] text-[var(--text-dim)]">
                {SITE_META.title}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close chapter menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-dim)]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1" aria-label="Chapters">
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.05, duration: 0.4 }}
                  className={`flex items-baseline gap-4 border-b border-[var(--border-soft)] py-3.5 font-display text-[clamp(1.35rem,5vw,1.9rem)] tracking-[0.06em] transition-colors ${
                    active === item.id ? 'text-[var(--gold)]' : 'text-[var(--text)]'
                  }`}
                >
                  <span className="font-sans text-[0.58rem] tracking-[0.3em] text-[var(--text-faint)]">
                    {item.num}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <p className="font-serif text-sm italic text-[var(--text-faint)]">
              A world made for Likkitha.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
