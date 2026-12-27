import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchCars } from '../../services/carService';
import { CAR_BRANDS } from '../../config/constants';
import { DEMO_CARS } from '../../data/demoCars';

export default function BrandsPage() {
  const [cars, setCars] = useState(DEMO_CARS);

  useEffect(() => {
    fetchCars()
      .then((res) => {
        if (res?.data?.length) setCars(res.data);
      })
      .catch(() => {});
  }, []);

  const counts = cars.reduce((acc, car) => {
    acc[car.brand] = (acc[car.brand] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
          Explore Manufacturers
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
          Popular Brands
        </h1>
        <p className="text-sm text-[#5E5950] mt-2">
          Select a manufacturer to browse popular Pakistani-market models.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CAR_BRANDS.map((brand) => {
          const count = counts[brand.name] || 0;
          return (
            <Link
              key={brand.name}
              to={`/browse?brand=${encodeURIComponent(brand.name)}`}
              className="group p-6 rounded-2xl bg-white border border-[#D5CEC0] hover:border-[#202020] hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-12 h-12 rounded-xl bg-[#E6E0D5] text-[#202020] group-hover:bg-[#202020] group-hover:text-white transition-colors font-heading font-extrabold text-lg flex items-center justify-center">
                    {brand.short}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#E6E0D5]/60 text-[#202020]">
                    {count} {count === 1 ? 'car' : 'cars'}
                  </span>
                </div>
                <h2 className="font-heading font-bold text-xl text-[#202020]">
                  {brand.name}
                </h2>
                <p className="text-xs text-[#5E5950] mt-1">{brand.tagline}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202020] group-hover:translate-x-0.5 transition-transform">
                Browse {brand.name} <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
