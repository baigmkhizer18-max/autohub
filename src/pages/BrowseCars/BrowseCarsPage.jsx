import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import CarCard from '../../components/common/CarCard';
import QuickViewModal from '../../components/common/QuickViewModal';
import { fetchCars } from '../../services/carService';
import { BODY_TYPES, CITIES } from '../../config/constants';

const PAGE_SIZE = 9;

export default function BrowseCarsPage() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'All');
  const [model, setModel] = useState('All');
  const [bodyType, setBodyType] = useState(searchParams.get('body') || 'All');
  const [transmission, setTransmission] = useState('All');
  const [fuel, setFuel] = useState(searchParams.get('fuel') || 'All');
  const [city, setCity] = useState('All');
  const [year, setYear] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [maxMileage, setMaxMileage] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [quickCar, setQuickCar] = useState(null);

  useEffect(() => {
    let active = true;
    fetchCars()
      .then((res) => {
        if (active) setCars(Array.isArray(res?.data) ? res.data : []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const brands = useMemo(() => ['All', ...new Set(cars.map((c) => c.brand).filter(Boolean))], [cars]);
  const models = useMemo(() => {
    const scope = brand === 'All' ? cars : cars.filter((c) => c.brand === brand);
    return ['All', ...new Set(scope.map((c) => c.model).filter(Boolean))];
  }, [cars, brand]);
  const transmissions = useMemo(
    () => ['All', ...new Set(cars.map((c) => c.transmission).filter(Boolean))],
    [cars]
  );
  const fuels = useMemo(
    () => ['All', ...new Set(cars.map((c) => c.fuel_type).filter(Boolean))],
    [cars]
  );
  const years = useMemo(
    () => ['All', ...[...new Set(cars.map((c) => c.year).filter(Boolean))].sort((a, b) => b - a)],
    [cars]
  );

  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return cars
      .filter((c) => `${c.title} ${c.brand} ${c.model}`.toLowerCase().includes(q))
      .slice(0, 6);
  }, [cars, search]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cars
      .filter((car) => {
        if (q) {
          const hay = `${car.title} ${car.brand} ${car.model} ${car.year} ${car.registration_city}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (brand !== 'All' && car.brand !== brand) return false;
        if (model !== 'All' && car.model !== model) return false;
        if (bodyType !== 'All' && car.body_type !== bodyType) return false;
        if (transmission !== 'All' && car.transmission !== transmission) return false;
        if (fuel !== 'All' && car.fuel_type !== fuel) return false;
        if (city !== 'All' && car.registration_city !== city) return false;
        if (year !== 'All' && String(car.year) !== String(year)) return false;
        if (minPrice && Number(car.price) < Number(minPrice)) return false;
        if (maxPrice && Number(car.price) > Number(maxPrice)) return false;
        if (maxMileage && Number(car.mileage) > Number(maxMileage)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return Number(a.price) - Number(b.price);
        if (sortBy === 'price-desc') return Number(b.price) - Number(a.price);
        if (sortBy === 'mileage-asc') return Number(a.mileage) - Number(b.mileage);
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      });
  }, [cars, search, brand, model, bodyType, transmission, fuel, city, year, minPrice, maxPrice, maxMileage, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const hasActiveFilters =
    search ||
    brand !== 'All' ||
    model !== 'All' ||
    bodyType !== 'All' ||
    transmission !== 'All' ||
    fuel !== 'All' ||
    city !== 'All' ||
    year !== 'All' ||
    minPrice ||
    maxPrice ||
    maxMileage;

  const clearFilters = () => {
    setSearch('');
    setBrand('All');
    setModel('All');
    setBodyType('All');
    setTransmission('All');
    setFuel('All');
    setCity('All');
    setYear('All');
    setMinPrice('');
    setMaxPrice('');
    setMaxMileage('');
    setSortBy('newest');
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
            Auto Hub Inventory
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
            Browse Cars
          </h1>
          <p className="text-sm text-[#5E5950] mt-1">
            Showing {filtered.length} of {cars.length} vehicles · Sample prices in PKR
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowMobileFilters((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#D5CEC0] text-sm font-medium text-[#202020]"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#202020]" /> Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPage(1);
            }}
            aria-label="Sort vehicles"
            className="px-3.5 py-2.5 rounded-xl bg-white border border-[#D5CEC0] text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
          >
            <option value="newest">Sort: Newest Listings</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="mileage-asc">Mileage: Lowest First</option>
          </select>

          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#202020] text-white border-[#202020]'
                : 'bg-white border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]/50'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="List view"
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              viewMode === 'list'
                ? 'bg-[#202020] text-white border-[#202020]'
                : 'bg-white border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]/50'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <div className={`p-5 rounded-2xl bg-white border border-[#D5CEC0] mb-8 space-y-4 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search with suggestions */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-[#5E5950] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search brand, model, year, or city..."
              className="input-warm pl-10 pr-3 py-2.5 text-sm"
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 rounded-xl bg-white border border-[#D5CEC0] shadow-xl py-1 z-30">
                {suggestions.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onMouseDown={() => {
                      setSearch(s.model);
                      setShowSuggestions(false);
                      setPage(1);
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-[#E6E0D5] flex items-center justify-between cursor-pointer"
                  >
                    <span className="font-medium text-[#202020]">{s.title}</span>
                    <span className="text-xs text-[#202020]">PKR {Number(s.price).toLocaleString()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setModel('All');
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            {brands.map((b) => (
              <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
            ))}
          </select>

          <select
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            {models.map((m) => (
              <option key={m} value={m}>{m === 'All' ? 'All Models' : m}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <select
            value={bodyType}
            onChange={(e) => {
              setBodyType(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            <option value="All">All Body Types</option>
            {BODY_TYPES.map((bt) => (
              <option key={bt} value={bt}>{bt}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            {years.map((y) => (
              <option key={y} value={y}>{y === 'All' ? 'All Years' : y}</option>
            ))}
          </select>

          <select
            value={transmission}
            onChange={(e) => {
              setTransmission(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            {transmissions.map((t) => (
              <option key={t} value={t}>{t === 'All' ? 'All Gearboxes' : t}</option>
            ))}
          </select>

          <select
            value={fuel}
            onChange={(e) => {
              setFuel(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            {fuels.map((f) => (
              <option key={f} value={f}>{f === 'All' ? 'All Fuel Types' : f}</option>
            ))}
          </select>

          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            <option value="All">All Cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={maxMileage}
            onChange={(e) => {
              setMaxMileage(e.target.value);
              setPage(1);
            }}
            className="input-warm px-3 py-2.5 text-sm"
          >
            <option value="">Any Mileage</option>
            <option value="20000">Under 20,000 km</option>
            <option value="40000">Under 40,000 km</option>
            <option value="60000">Under 60,000 km</option>
            <option value="100000">Under 100,000 km</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#D5CEC0]">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="number"
              min="0"
              step="100000"
              placeholder="Min Price (PKR)"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setPage(1);
              }}
              className="input-warm w-40 px-3 py-2 text-xs"
            />
            <span className="text-xs text-[#5E5950]">to</span>
            <input
              type="number"
              min="0"
              step="100000"
              placeholder="Max Price (PKR)"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
              className="input-warm w-40 px-3 py-2 text-xs"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202020] hover:text-[#202020] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl bg-white border border-[#D5CEC0] overflow-hidden animate-pulse">
              <div className="h-52 bg-[#E6E0D5]/60" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-24 rounded bg-[#E6E0D5]" />
                <div className="h-5 w-3/4 rounded bg-[#E6E0D5]" />
                <div className="h-6 w-1/2 rounded bg-[#E6E0D5]" />
                <div className="h-10 w-full rounded-xl bg-[#E6E0D5]" />
              </div>
            </div>
          ))}
        </div>
      ) : paginated.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl bg-white border border-[#D5CEC0]">
          <h2 className="font-heading font-bold text-xl text-[#202020] mb-2">
            No matching vehicles found
          </h2>
          <p className="text-sm text-[#5E5950] mb-6 max-w-md mx-auto">
            Try adjusting your brand, price range, or mileage filters to discover more options.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }
          >
            {paginated.map((car) => (
              <CarCard key={car.id} car={car} viewMode={viewMode} onQuickView={setQuickCar} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white border border-[#D5CEC0] text-sm font-medium text-[#202020] disabled:opacity-40 hover:bg-[#E6E0D5]/50 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const n = idx + 1;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setPage(n);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      safePage === n
                        ? 'bg-[#202020] text-white'
                        : 'bg-white border border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]/50'
                    }`}
                  >
                    {n}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white border border-[#D5CEC0] text-sm font-medium text-[#202020] disabled:opacity-40 hover:bg-[#E6E0D5]/50 cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}

      <QuickViewModal car={quickCar} onClose={() => setQuickCar(null)} />
    </div>
  );
}
