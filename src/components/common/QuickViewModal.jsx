import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export default function QuickViewModal({ car, onClose }) {
  if (!car) return null;
  const img = car.images?.[0] || '/cars/toyota-corolla-altis-grande.jpg';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 dark:bg-[#07111F]/80 text-[#0B2545] dark:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <img src={img} alt={car.title} className="w-full h-64 md:h-full object-cover" />
          <div className="p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#486581] dark:text-[#9FB3C8]">
                {car.brand} • {car.year}
              </span>
              <h2 className="font-heading font-bold text-2xl text-[#0B2545] dark:text-white mt-1 mb-2">
                {car.title}
              </h2>
              <p className="text-xl font-heading font-extrabold text-[#0B2545] dark:text-[#D9E2EC] mb-4">
                PKR {Number(car.price || 0).toLocaleString()}
              </p>
              <p className="text-sm text-[#486581] dark:text-[#9FB3C8] line-clamp-3 mb-4">
                {car.description}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#172B40] dark:text-[#D9E2EC] mb-6">
                <div><strong>Engine:</strong> {car.engine_capacity}</div>
                <div><strong>Mileage:</strong> {Number(car.mileage || 0).toLocaleString()} km</div>
                <div><strong>Transmission:</strong> {car.transmission}</div>
                <div><strong>Fuel:</strong> {car.fuel_type}</div>
              </div>
            </div>

            <Link
              to={`/cars/${car.slug}`}
              onClick={onClose}
              className="w-full text-center py-2.5 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold hover:opacity-90 transition"
            >
              Open Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
