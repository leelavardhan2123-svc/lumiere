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
import { DISCOVERY_IDS, HEART_IDS } from '../data/secrets';

const DISCOVERY_KEY = 'lumiere_discoveries';

interface DiscoveryContextValue {
  discovered: Record<string, boolean>;
  isDiscovered: (id: string) => boolean;
  /** Marks an item as found. Returns true only when newly discovered. */
  discover: (id: string) => boolean;
  hearts: string[];
  collectHeart: (id: string) => boolean;
  heartsFound: number;
  foundCount: number;
  total: number;
  percent: number;
  celebration: boolean;
  dismissCelebration: () => void;
}

const DiscoveryContext = createContext<DiscoveryContextValue | null>(null);

function readStore(): Record<string, boolean> {
  try {
    const raw = sessionStorage.getItem(DISCOVERY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function writeStore(data: Record<string, boolean>) {
  try {
    sessionStorage.setItem(DISCOVERY_KEY, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}

export function DiscoveryProvider({ children }: { children: ReactNode }) {
  const [discovered, setDiscovered] = useState<Record<string, boolean>>(readStore);
  const celebratedRef = useRef(false);

  const total = DISCOVERY_IDS.length;
  const foundCount = useMemo(
    () => DISCOVERY_IDS.filter((id) => discovered[id]).length,
    [discovered]
  );
  const hearts = useMemo(() => HEART_IDS.filter((id) => discovered[id]), [discovered]);
  const percent = total === 0 ? 0 : Math.round((foundCount / total) * 100);

  const [celebration, setCelebration] = useState(false);

  const discover = useCallback((id: string) => {
    let added = false;
    setDiscovered((prev) => {
      if (prev[id]) return prev;
      added = true;
      const next = { ...prev, [id]: true };
      writeStore(next);
      return next;
    });
    return added;
  }, []);

  const collectHeart = useCallback((id: string) => discover(id), [discover]);

  const dismissCelebration = useCallback(() => setCelebration(false), []);

  // 100% exploration celebration (once per session)
  useEffect(() => {
    if (percent >= 100 && !celebratedRef.current) {
      celebratedRef.current = true;
      setCelebration(true);
    }
  }, [percent]);

  const value = useMemo(
    () => ({
      discovered,
      isDiscovered: (id: string) => Boolean(discovered[id]),
      discover,
      hearts,
      collectHeart,
      heartsFound: hearts.length,
      foundCount,
      total,
      percent,
      celebration,
      dismissCelebration,
    }),
    [discovered, discover, hearts, collectHeart, foundCount, total, percent, celebration, dismissCelebration]
  );

  return <DiscoveryContext.Provider value={value}>{children}</DiscoveryContext.Provider>;
}

export function useDiscovery(): DiscoveryContextValue {
  const ctx = useContext(DiscoveryContext);
  if (!ctx) throw new Error('useDiscovery must be used within DiscoveryProvider');
  return ctx;
}
