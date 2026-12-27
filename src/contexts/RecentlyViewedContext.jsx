import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RecentlyViewedContext = createContext(null);
const RECENT_KEY = 'autohub_recently_viewed_v2';
const MAX_RECENT = 6;

function normalizeIds(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => (typeof item === 'string' ? item : item?.id))
    .filter(Boolean)
    .slice(0, MAX_RECENT);
}

export function RecentlyViewedProvider({ children }) {
  const [recentIds, setRecentIds] = useState(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY) || localStorage.getItem('dealership_recently_viewed');
      return saved ? normalizeIds(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // ignore storage errors
    }
  }, [recentIds]);

  const addRecentlyViewed = useCallback((carOrId) => {
    const id = typeof carOrId === 'string' ? carOrId : carOrId?.id;
    if (!id) return;
    setRecentIds((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, MAX_RECENT));
  }, []);

  const clearHistory = useCallback(() => {
    setRecentIds([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentIds,
        recentCars: recentIds,
        addRecentlyViewed,
        trackViewedCar: addRecentlyViewed,
        clearHistory,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) {
    throw new Error('useRecentlyViewed must be used within RecentlyViewedProvider');
  }
  return ctx;
}
