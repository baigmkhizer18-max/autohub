import { createContext, useContext, useEffect, useState } from 'react';
import { useToast } from './ToastContext';

const CompareContext = createContext(null);
const COMPARE_KEY = 'dealership_compare_cars';
const MAX_COMPARE = 3;

export function CompareProvider({ children }) {
  const toast = useToast();
  const [compareCars, setCompareCars] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(compareCars));
    } catch {}
  }, [compareCars]);

  const isCompared = (carId) => compareCars.some((c) => c.id === carId);

  const toggleCompare = (car) => {
    if (isCompared(car.id)) {
      setCompareCars((prev) => prev.filter((c) => c.id !== car.id));
      toast.info(`Removed ${car.title} from comparison`);
      return;
    }
    if (compareCars.length >= MAX_COMPARE) {
      toast.error(`You can compare up to ${MAX_COMPARE} vehicles at a time.`);
      return;
    }
    setCompareCars((prev) => [...prev, car]);
    toast.success(`Added ${car.title} to comparison`);
  };

  const removeCompare = (carId) => {
    setCompareCars((prev) => prev.filter((c) => c.id !== carId));
  };

  const clearCompare = () => {
    setCompareCars([]);
    toast.info('Comparison list cleared');
  };

  return (
    <CompareContext.Provider
      value={{
        compareCars,
        isCompared,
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
