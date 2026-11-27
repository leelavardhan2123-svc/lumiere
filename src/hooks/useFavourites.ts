import { useCallback, useSyncExternalStore } from 'react';

const KEY = 'lumiere_favourites';

function read(): string[] {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? (arr as string[]) : [];
  } catch {
    return [];
  }
}

let favouriteIds: string[] = read();
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): string[] {
  return favouriteIds;
}

function update(next: string[]) {
  favouriteIds = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener());
}

/** Session-persistent personal favourites, shared across every gallery view. */
export function useFavourites() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const toggleFavourite = useCallback((id: string) => {
    update(favouriteIds.includes(id) ? favouriteIds.filter((x) => x !== id) : [...favouriteIds, id]);
  }, []);

  const isFavourite = useCallback((id: string) => ids.includes(id), [ids]);

  return { favouriteIds: ids, toggleFavourite, isFavourite };
}
