import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import CarCard from '../../components/common/CarCard';
import QuickViewModal from '../../components/common/QuickViewModal';
import { fetchCars } from '../../services/carService';
import { DEMO_CARS } from '../../data/demoCars';

export default function BrowseCarsPage() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState(DEMO_CARS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'All');
  const [transmission, setTransmission] = useState('All');
  const [fuel, setFuel] = useState(searchParams.get('fuel') || 'All');
  const [maxPrice, setMaxPrice] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [quickCar, setQuickCar] = useState(null);

  useEffect(() => {
    fetchCars()
      .then((res) => {
        if (res?.cars?.length) setCars(res.cars);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const brands = useMemo(() => ['All', ...new Set(cars.map((c) => c.brand).filter(Boolean))], [cars]);
  const transmissions = useMemo(
    () => ['All', ...new Set(cars.map((c) => c.transmission).filter(Boolean))],
    [cars]
  );
  const fuels = useMemo(() => ['All', ...new Set(cars.map((c) => c.fuel_type).filter(Boolean))], [cars]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cars
      .filter((car) => {
        if (q) {
          const hay = `${car.title} ${car.brand} ${car.model} ${car.year}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (brand !== 'All' && car.brand !== brand) return false;
        if (transmission !== 'All' && car.transmission !== transmission) return false;
        if (fuel !== 'All' && car.fuel_type !== fuel) return false;
        if (maxPrice !== 'All' && Number(car.price) > Number(maxPrice)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
        if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      });
  }, [cars, search, brand, transmission, fuel, maxPrice, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setBrand('All');
    setTransmission('All');
    setFuel('All');
    setMaxPrice('All');
    setSortBy('newest');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white">
            All Vehicles
          </h1>
          <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mt-1">
            Showing {filtered.length} of {cars.length} verified vehicles
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`p-2.5 rounded-xl border ${
              viewMode === 'grid'
                ? 'bg-[#0B2545] text-white border-[#0B2545]'
                : 'border-[#D9E2EC] dark:border-white/15 text-[#0B2545] dark:text-[#D9E2EC]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="List view"
            className={`p-2.5 rounded-xl border ${
              viewMode === 'list'
                ? 'bg-[#0B2545] text-white border-[#0B2545]'
                : 'border-[#D9E2EC] dark:border-white/15 text-[#0B2545] dark:text-[#D9E2EC]'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#486581]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search car, brand, model, year..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm focus:outline-none"
          />
        </div>

        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        >
          {brands.map((b) => (
            <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
          ))}
        </select>

        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        >
          {transmissions.map((t) => (
            <option key={t} value={t}>{t === 'All' ? 'All Transmissions' : t}</option>
          ))}
        </select>

        <select
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        >
          {fuels.map((f) => (
            <option key={f} value={f}>{f === 'All' ? 'All Fuel Types' : f}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        >
          <option value="newest">Newest Arrivals</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-80 rounded-2xl bg-[#D9E2EC]/40 dark:bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <h2 className="font-heading font-bold text-xl text-[#0B2545] dark:text-white mb-2">
            No matching vehicles found
          </h2>
          <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-5">
            Try adjusting your search or clearing active filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-sm font-semibold"
          >
            <RotateCcw className="w-4 h-4" /> Clear All Filters
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} viewMode={viewMode} onQuickView={setQuickCar} />
          ))}
        </div>
      )}

      <QuickViewModal car={quickCar} onClose={() => setQuickCar(null)} />
    </div>
  );
}
