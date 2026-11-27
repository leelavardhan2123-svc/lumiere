import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ambientEngine, type SoundTheme } from '../audio/ambientEngine';

const PREFS_KEY = 'lumiere_music_prefs';

interface MusicPrefs {
  volume: number;
  muted: boolean;
  theme: SoundTheme;
}

interface MusicContextValue {
  playing: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  volume: number;
  setVolume: (v: number) => void;
  muted: boolean;
  setMuted: (m: boolean) => void;
  theme: SoundTheme;
  setTheme: (t: SoundTheme) => void;
  elapsed: number;
  loopLength: number;
}

const MusicContext = createContext<MusicContextValue | null>(null);

function readPrefs(): MusicPrefs {
  try {
    const raw = sessionStorage.getItem(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<MusicPrefs>;
      return {
        volume: typeof p.volume === 'number' ? p.volume : 0.55,
        muted: Boolean(p.muted),
        theme: p.theme === 'rain' || p.theme === 'piano' || p.theme === 'ambient' ? p.theme : 'ambient',
      };
    }
  } catch {
    /* ignore */
  }
  return { volume: 0.55, muted: false, theme: 'ambient' };
}

function writePrefs(p: MusicPrefs) {
  try {
    sessionStorage.setItem(PREFS_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<MusicPrefs>(readPrefs);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const rafRef = useRef<number | null>(null);
  const prefsRef = useRef(prefs);
  prefsRef.current = prefs;

  // keep engine in sync with preferences
  useEffect(() => {
    ambientEngine.setVolume(prefs.volume);
    ambientEngine.setMuted(prefs.muted);
    ambientEngine.setTheme(prefs.theme);
    writePrefs(prefs);
  }, [prefs]);

  // elapsed clock while playing
  useEffect(() => {
    if (!playing) return;
    const update = () => {
      setElapsed(ambientEngine.elapsed);
      rafRef.current = window.setTimeout(update, 500);
    };
    update();
    return () => {
      if (rafRef.current !== null) clearTimeout(rafRef.current);
    };
  }, [playing]);

  // never autoplay: stop engine if page hidden for long? keep simple — pause on unmount
  useEffect(() => {
    return () => {
      ambientEngine.stop();
    };
  }, []);

  const play = useCallback(async () => {
    try {
      await ambientEngine.start();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, []);

  const pause = useCallback(() => {
    ambientEngine.stop();
    setElapsed(0);
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (ambientEngine.isPlaying) pause();
    else void play();
  }, [play, pause]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setPrefs((p) => ({ ...p, volume: clamped }));
  }, []);

  const setMuted = useCallback((m: boolean) => {
    setPrefs((p) => ({ ...p, muted: m }));
  }, []);

  const setTheme = useCallback((t: SoundTheme) => {
    setPrefs((p) => ({ ...p, theme: t }));
  }, []);

  const value = useMemo<MusicContextValue>(
    () => ({
      playing,
      play,
      pause,
      toggle,
      volume: prefs.volume,
      setVolume,
      muted: prefs.muted,
      setMuted,
      theme: prefs.theme,
      setTheme,
      elapsed,
      loopLength: ambientEngine.loopLength,
    }),
    [playing, play, pause, toggle, prefs.volume, prefs.muted, prefs.theme, setVolume, setMuted, setTheme, elapsed]
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
}
