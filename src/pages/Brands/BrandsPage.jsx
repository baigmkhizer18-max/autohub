import { Link } from 'react-router-dom';
import { DEMO_CARS } from '../../data/demoCars';

export default function BrandsPage() {
  const brandCounts = DEMO_CARS.reduce((acc, car) => {
    acc[car.brand] = (acc[car.brand] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mb-2">
        Browse by Brand
      </h1>
      <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-8">
        Select a manufacturer to view available inspected vehicles.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {Object.entries(brandCounts).map(([brand, count]) => (
          <Link
            key={brand}
            to={`/browse?brand=${encodeURIComponent(brand)}`}
            className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 hover:border-[#0B2545] dark:hover:border-[#D9E2EC] transition"
          >
            <div className="font-heading font-bold text-xl text-[#0B2545] dark:text-white">{brand}</div>
            <div className="text-sm text-[#486581] dark:text-[#9FB3C8] mt-1">
              {count} {count === 1 ? 'vehicle' : 'vehicles'}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
