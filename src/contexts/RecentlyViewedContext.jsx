import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RecentlyViewedContext = createContext(null);
const RECENT_KEY = 'dealership_recently_viewed';
const MAX_RECENT = 6;

export function RecentlyViewedProvider({ children }) {
  const [recentCars, setRecentCars] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentCars));
    } catch {}
  }, [recentCars]);

  const trackViewedCar = useCallback((car) => {
    if (!car?.id) return;
    setRecentCars((prev) => {
      const filtered = prev.filter((item) => item.id !== car.id);
      return [car, ...filtered].slice(0, MAX_RECENT);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setRecentCars([]);
    localStorage.removeItem(RECENT_KEY);
  }, []);

  return (
    <RecentlyViewedContext.Provider
      value={{ recentCars, trackViewedCar, clearHistory }}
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
