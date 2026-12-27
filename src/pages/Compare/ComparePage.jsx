import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, X } from 'lucide-react';
import { useCompare } from '../../contexts/CompareContext';
import { useToast } from '../../contexts/ToastContext';
import { fetchCars } from '../../services/carService';
import { DEMO_CARS } from '../../data/demoCars';
import { formatPKR } from '../../utils/formatters';

export default function ComparePage() {
  const { compareIds, toggleCompare, clearCompare } = useCompare();
  const { addToast } = useToast();
  const [allCars, setAllCars] = useState(DEMO_CARS);

  useEffect(() => {
    fetchCars()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) setAllCars(res.data);
      })
      .catch(() => {});
  }, []);

  const cars = allCars.filter((c) => compareIds.includes(c.id));
  const availableToAdd = allCars.filter((c) => !compareIds.includes(c.id));

  const rows = [
    ['Sample Price', (c) => formatPKR(c.price)],
    ['Model Year', (c) => c.year],
    ['Engine Capacity', (c) => c.engine_capacity],
    ['Horsepower', (c) => c.horsepower || 'N/A'],
    ['Mileage', (c) => `${Number(c.mileage || 0).toLocaleString()} km`],
    ['Transmission', (c) => c.transmission],
    ['Fuel Type', (c) => c.fuel_type],
    ['Body Type', (c) => c.body_type || 'N/A'],
    ['Registration City', (c) => c.registration_city || 'Lahore'],
    ['Condition', (c) => c.condition || 'Used'],
    [
      'Key Features',
      (c) =>
        Array.isArray(c.features) && c.features.length > 0
          ? c.features.slice(0, 6).join(', ')
          : 'Standard package',
    ],
  ];

  const handleAdd = (carId) => {
    if (!carId) return;
    if (compareIds.length >= 3) {
      addToast('You can compare up to 3 vehicles at once.', 'error');
      return;
    }
    toggleCompare(carId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
            Side-by-Side Specs
          </span>
          <h1 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
            Compare Vehicles
          </h1>
          <p className="text-sm text-[#5E5950] mt-1">
            Select up to 3 vehicles to compare specifications, horsepower, and sample prices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {cars.length < 3 && (
            <div className="relative">
              <select
                defaultValue=""
                onChange={(e) => {
                  handleAdd(e.target.value);
                  e.target.value = '';
                }}
                className="input-warm pl-3 pr-8 py-2.5 text-sm bg-white"
              >
                <option value="">+ Add Vehicle to Compare</option>
                {availableToAdd.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {cars.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#D5CEC0] text-sm font-semibold text-[#202020] hover:bg-[#E6E0D5]/50 cursor-pointer"
            >
              <Trash2 className="w-4 h-4 text-[#202020]" /> Clear All
            </button>
          )}
        </div>
      </div>

      {cars.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl bg-white border border-[#D5CEC0]">
          <span className="w-12 h-12 mx-auto rounded-2xl bg-[#E6E0D5] text-[#202020] flex items-center justify-center mb-4">
            <Plus className="w-6 h-6" />
          </span>
          <h2 className="font-heading font-bold text-xl text-[#202020] mb-2">
            No vehicles selected for comparison
          </h2>
          <p className="text-sm text-[#5E5950] mb-6">
            Use the dropdown above or click the compare icon on any vehicle card.
          </p>
          <Link
            to="/browse"
            className="inline-block px-6 py-2.5 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632]"
          >
            Browse Cars
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white border border-[#D5CEC0] shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#D5CEC0] bg-[#F4F1EC]">
                <th className="p-4 text-xs uppercase tracking-wider font-heading font-bold text-[#5E5950] min-w-[160px]">
                  Specification
                </th>
                {cars.map((car) => (
                  <th key={car.id} className="p-4 min-w-[230px] align-top">
                    <div className="relative">
                      <img
                        src={car.images?.[0] || '/cars/toyota-corolla-altis-grande.jpg'}
                        alt={car.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/cars/toyota-corolla-altis-grande.jpg';
                        }}
                        className="w-full h-36 object-cover rounded-xl mb-3 border border-[#D5CEC0]"
                      />
                      <button
                        type="button"
                        onClick={() => toggleCompare(car.id)}
                        aria-label={`Remove ${car.title}`}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-white/95 text-[#202020] border border-[#D5CEC0] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <Link
                      to={`/cars/${car.slug}`}
                      className="font-heading font-bold text-base text-[#202020] hover:text-[#202020]"
                    >
                      {car.title}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, getter], idx) => (
                <tr
                  key={label}
                  className={`border-b border-[#D5CEC0]/70 ${idx % 2 === 1 ? 'bg-[#F4F1EC]/50' : ''}`}
                >
                  <td className="p-4 text-sm font-semibold text-[#5E5950]">{label}</td>
                  {cars.map((car) => (
                    <td key={car.id + label} className="p-4 text-sm font-medium text-[#202020]">
                      {getter(car)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
