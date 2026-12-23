import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCompare } from '../../contexts/CompareContext';
import { DEMO_CARS } from '../../data/demoCars';

export default function ComparePage() {
  const { compareIds, toggleCompare, clearCompare } = useCompare();
  const cars = DEMO_CARS.filter((c) => compareIds.includes(c.id));

  const rows = [
    ['Price', (c) => `PKR ${Number(c.price || 0).toLocaleString()}`],
    ['Year', (c) => c.year],
    ['Engine', (c) => c.engine_capacity],
    ['Transmission', (c) => c.transmission],
    ['Fuel Type', (c) => c.fuel_type],
    ['Mileage', (c) => `${Number(c.mileage || 0).toLocaleString()} km`],
    ['City', (c) => c.registration_city || 'Lahore'],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white">
            Compare Vehicles
          </h1>
          <p className="text-sm text-[#486581] dark:text-[#9FB3C8]">
            Select up to 3 vehicles side by side.
          </p>
        </div>
        {cars.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D9E2EC] dark:border-white/15 text-sm font-semibold"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        )}
      </div>

      {cars.length === 0 ? (
        <div className="text-center py-16 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <h2 className="font-heading font-bold text-xl text-[#0B2545] dark:text-white mb-2">
            No vehicles selected for comparison
          </h2>
          <Link
            to="/browse"
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-sm font-semibold"
          >
            Browse Cars
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#D9E2EC] dark:border-white/10">
                <th className="p-4 text-sm font-heading font-bold text-[#486581]">Specification</th>
                {cars.map((car) => (
                  <th key={car.id} className="p-4 min-w-[220px]">
                    <img src={car.images?.[0]} alt={car.title} className="w-full h-32 object-cover rounded-xl mb-2" />
                    <div className="font-heading font-bold text-[#0B2545] dark:text-white">{car.title}</div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(car.id)}
                      className="text-xs text-red-500 hover:underline mt-1"
                    >
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, getter]) => (
                <tr key={label} className="border-b border-[#D9E2EC]/60 dark:border-white/10">
                  <td className="p-4 text-sm font-semibold text-[#486581] dark:text-[#9FB3C8]">{label}</td>
                  {cars.map((car) => (
                    <td key={car.id + label} className="p-4 text-sm font-medium text-[#0B2545] dark:text-white">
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
