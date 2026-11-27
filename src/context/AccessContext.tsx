import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const ACCESS_KEY = 'lumiere_access_granted';

interface AccessContextValue {
  /** True once the correct password has been entered this browser session */
  unlocked: boolean;
  unlock: () => void;
  lock: () => void;
}

const AccessContext = createContext<AccessContextValue | null>(null);

export function AccessProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ACCESS_KEY) === '1';
    } catch {
      return false;
    }
  });

  const unlock = useCallback(() => {
    try {
      sessionStorage.setItem(ACCESS_KEY, '1');
    } catch {
      /* private mode — still unlock for this render tree */
    }
    setUnlocked(true);
  }, []);

  const lock = useCallback(() => {
    try {
      sessionStorage.removeItem(ACCESS_KEY);
    } catch {
      /* ignore */
    }
    setUnlocked(false);
  }, []);

  const value = useMemo(() => ({ unlocked, unlock, lock }), [unlocked, unlock, lock]);

  return <AccessContext.Provider value={value}>{children}</AccessContext.Provider>;
}

export function useAccess(): AccessContextValue {
  const ctx = useContext(AccessContext);
  if (!ctx) throw new Error('useAccess must be used within AccessProvider');
  return ctx;
}
