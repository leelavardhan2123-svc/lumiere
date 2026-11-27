import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { SOUND_THEMES } from '@/audio/ambientEngine';
import { useMusic } from '@/context/MusicContext';

/** The optional ambient soundtrack — always user-initiated. */
export default function SoundMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { playing, toggle, volume, setVolume, muted, setMuted, theme, setTheme } = useMusic();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const chooseTheme = (key: (typeof SOUND_THEMES)[number]['key']) => {
    setTheme(key);
    if (!playing) void toggle();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Sound settings"
        className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition duration-300 ${
          playing
            ? 'border-gold/60 bg-gold/10 text-[var(--gold)]'
            : 'border-[var(--border)] text-[var(--text-dim)] hover:border-gold/60 hover:text-[var(--gold)]'
        }`}
      >
        <Music2 className="h-4 w-4" strokeWidth={1.5} />
        {playing && (
          <motion.span
            className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            aria-hidden
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 0.65, 0.3, 1] }}
            className="glass-strong absolute right-0 top-full z-[78] mt-3 w-[19rem] rounded-2xl p-5 shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">The Soundtrack</p>
                <p className="mt-2 font-serif text-sm italic text-[var(--text-dim)]">
                  A gentle ambience, if you like.
                </p>
              </div>
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? 'Pause ambience' : 'Play ambience'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-[var(--gold)] transition hover:bg-gold/10"
              >
                {playing ? (
                  <Pause className="h-4 w-4" strokeWidth={1.5} fill="currentColor" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" strokeWidth={1.5} fill="currentColor" />
                )}
              </button>
            </div>

            <div className="mt-5 space-y-1.5" role="group" aria-label="Sound theme">
              {SOUND_THEMES.map((option) => {
                const active = theme === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => chooseTheme(option.key)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition duration-300 ${
                      active
                        ? 'border-gold/50 bg-gold/10'
                        : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <span>
                      <span
                        className={`block font-sans text-[0.62rem] uppercase tracking-[0.26em] ${
                          active ? 'text-[var(--gold)]' : 'text-[var(--text-dim)]'
                        }`}
                      >
                        {option.label}
                      </span>
                      <span className="mt-1 block font-serif text-xs italic text-[var(--text-faint)]">
                        {option.hint}
                      </span>
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-[var(--gold)]" strokeWidth={2} />}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-[var(--border-soft)] pt-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMuted(!muted)}
                  aria-label={muted ? 'Unmute ambience' : 'Mute ambience'}
                  aria-pressed={muted}
                  className="text-[var(--text-dim)] transition hover:text-[var(--gold)]"
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Volume2 className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(event) => setVolume(Number(event.target.value) / 100)}
                  aria-label="Ambience volume"
                  className="h-1 w-full flex-1 cursor-pointer appearance-none rounded-full bg-[var(--surface-strong)] accent-[var(--gold)]"
                />
                <span className="w-8 text-right font-sans text-[0.6rem] tabular-nums tracking-[0.12em] text-[var(--text-faint)]">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
