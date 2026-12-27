import { useEffect, useState } from 'react';
import CarCard from '../../components/common/CarCard';
import QuickViewModal from '../../components/common/QuickViewModal';
import { fetchCars } from '../../services/carService';
import { DEMO_CARS } from '../../data/demoCars';

export default function VirtualShowroomPage() {
  const [cars, setCars] = useState(DEMO_CARS);
  const [bodyFilter, setBodyFilter] = useState('All');
  const [quickCar, setQuickCar] = useState(null);

  useEffect(() => {
    fetchCars().then((res) => {
      if (Array.isArray(res?.data) && res.data.length > 0) setCars(res.data);
    });
  }, []);

  const bodyTypes = ['All', ...new Set(cars.map((c) => c.body_type).filter(Boolean))];
  const shown = bodyFilter === 'All' ? cars : cars.filter((c) => c.body_type === bodyFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-[#5E5950]">
          Curated Gallery
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
          Auto Hub Showroom
        </h1>
        <p className="text-sm text-[#5E5950] mt-1">
          Explore our Pakistani-market lineup organized by body style.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {bodyTypes.map((bt) => (
          <button
            key={bt}
            type="button"
            onClick={() => setBodyFilter(bt)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              bodyFilter === bt
                ? 'bg-[#202020] text-[#E6E0D5]'
                : 'bg-white border border-[#D5CEC0] text-[#202020] hover:bg-[#202020] hover:text-[#E6E0D5]'
            }`}
          >
            {bt}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((car) => (
          <CarCard key={car.id} car={car} onQuickView={setQuickCar} />
        ))}
      </div>

      <QuickViewModal car={quickCar} onClose={() => setQuickCar(null)} />
    </div>
  );
}
