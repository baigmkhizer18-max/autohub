import { useState } from 'react';
import { Link } from 'react-router-dom';
import HoloCard from '../../components/common/HoloCard';
import { DEMO_CARS } from '../../data/demoCars';

const PRESETS = ['bursts', 'stars', 'shards', 'cosmos', 'rainbow', 'swirl', 'glitter', 'gold'];

export default function VirtualShowroomPage() {
  const [preset, setPreset] = useState('bursts');
  const showcaseCars = DEMO_CARS.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0B2545] dark:text-white mb-3">
          Interactive Holo Showroom
        </h1>
        <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-6">
          Move your pointer over any collector card to inspect the holographic foil finish, or switch presets below.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPreset(p)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition ${
                preset === p
                  ? 'bg-[#0B2545] text-white dark:bg-[#D9E2EC] dark:text-[#0B2545]'
                  : 'bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/15 text-[#0B2545] dark:text-[#D9E2EC]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
        {showcaseCars.map((car) => (
          <div key={car.id} className="flex flex-col items-center gap-4">
            <HoloCard
              image={car.images?.[0]}
              alt={car.title}
              preset={preset}
              foilColor="#D9E2EC"
              width={300}
              radius={16}
            />
            <div className="text-center">
              <h2 className="font-heading font-bold text-lg text-[#0B2545] dark:text-white">
                {car.title}
              </h2>
              <p className="text-sm font-semibold text-[#486581] dark:text-[#9FB3C8] mb-2">
                PKR {Number(car.price).toLocaleString()}
              </p>
              <Link
                to={`/cars/${car.slug}`}
                className="text-xs font-semibold text-[#0B2545] dark:text-[#D9E2EC] underline"
              >
                View Vehicle Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
