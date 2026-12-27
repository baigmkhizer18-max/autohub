import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, GitCompareArrows, X } from 'lucide-react';
import { useCompare } from '../../contexts/CompareContext';
import { fetchCars } from '../../services/carService';
import { DEMO_CARS } from '../../data/demoCars';

export default function FloatingCompareBar() {
  const { compareIds, removeCompare, clearCompare } = useCompare();
  const { pathname } = useLocation();
  const [cars, setCars] = useState(DEMO_CARS);

  useEffect(() => {
    if (!compareIds.length) return;
    fetchCars()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) setCars(res.data);
      })
      .catch(() => {});
  }, [compareIds.length]);

  const selected = compareIds
    .map((id) => cars.find((c) => c.id === id))
    .filter(Boolean);

  const visible = selected.length > 0 && pathname !== '/compare';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 80 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-[#202020] text-[#E6E0D5] border border-[#E6E0D5]/20 shadow-[0_18px_48px_rgba(32,32,32,0.35)] px-4 py-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-[#E6E0D5] shrink-0">
                <GitCompareArrows className="w-4 h-4" />
                <span>{selected.length}/3</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto">
                {selected.map((car) => (
                  <div
                    key={car.id}
                    className="relative flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl bg-white/10 border border-[#E6E0D5]/15 shrink-0"
                  >
                    <img
                      src={car.images?.[0] || '/cars/toyota-corolla-altis-grande-2022.jpg'}
                      alt={car.title}
                      className="w-9 h-7 rounded-lg object-cover"
                    />
                    <span className="text-[11px] font-medium text-white max-w-[96px] truncate">
                      {car.model || car.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCompare(car.id)}
                      aria-label={`Remove ${car.title} from comparison`}
                      className="p-0.5 rounded-full text-[#E6E0D5]/80 hover:bg-[#E6E0D5] hover:text-[#202020] transition-colors cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-medium text-[#E6E0D5]/75 hover:text-white px-2 py-1.5 cursor-pointer"
              >
                Clear
              </button>
              <Link
                to="/compare"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E6E0D5] text-[#202020] text-xs font-bold hover:bg-white transition-colors"
              >
                Compare Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
