import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useToast } from './ToastContext';

const CompareContext = createContext(null);
const COMPARE_KEY = 'autohub_compare_ids_v2';
const MAX_COMPARE = 3;

function normalizeIds(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => (typeof item === 'string' ? item : item?.id))
    .filter(Boolean)
    .slice(0, MAX_COMPARE);
}

export function CompareProvider({ children }) {
  const toast = useToast();
  const [compareIds, setCompareIds] = useState(() => {
    try {
      const saved = localStorage.getItem(COMPARE_KEY) || localStorage.getItem('dealership_compare_cars');
      return saved ? normalizeIds(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore storage errors
    }
  }, [compareIds]);

  const isInCompare = useCallback(
    (carOrId) => {
      const id = typeof carOrId === 'string' ? carOrId : carOrId?.id;
      return Boolean(id && compareIds.includes(id));
    },
    [compareIds]
  );

  const toggleCompare = useCallback(
    (carOrId) => {
      const id = typeof carOrId === 'string' ? carOrId : carOrId?.id;
      if (!id) return;
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= MAX_COMPARE) {
          toast.error(`You can compare up to ${MAX_COMPARE} vehicles at a time.`);
          return prev;
        }
        return [...prev, id];
      });
    },
    [toast]
  );

  const removeCompare = useCallback((carOrId) => {
    const id = typeof carOrId === 'string' ? carOrId : carOrId?.id;
    setCompareIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    toast.info('Comparison list cleared');
  }, [toast]);

  return (
    <CompareContext.Provider
      value={{
        compareIds,
        compareCars: compareIds,
        isInCompare,
        isCompared: isInCompare,
        toggleCompare,
        removeCompare,
        clearCompare,
        maxCompare: MAX_COMPARE,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
