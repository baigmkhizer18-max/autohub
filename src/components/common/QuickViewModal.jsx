import { Link } from 'react-router-dom';
import { Fuel, Gauge, MapPin, Settings2, X } from 'lucide-react';
import { formatPKR } from '../../utils/formatters';

const FALLBACK_IMG = '/cars/toyota-corolla-altis-grande.jpg';

export default function QuickViewModal({ car, onClose }) {
  if (!car) return null;
  const img = car.images?.[0] || FALLBACK_IMG;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full rounded-2xl bg-white border border-[#D5CEC0] overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 text-[#202020] border border-[#D5CEC0] hover:bg-[#E6E0D5] transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#E6E0D5] h-64 md:h-auto min-h-[280px] overflow-hidden">
            <img
              src={img}
              alt={car.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMG;
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#202020]">
                <span>{car.brand}</span>
                <span>•</span>
                <span>{car.year}</span>
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-[#202020] mt-1">
                {car.title}
              </h2>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-xl font-heading font-extrabold text-[#202020]">
                  {formatPKR(car.price)}
                </p>
                <span className="text-[11px] text-[#5E5950]">Sample price</span>
              </div>
              <p className="text-sm text-[#5E5950] leading-relaxed line-clamp-3 mt-3">
                {car.description}
              </p>

              <div className="grid grid-cols-2 gap-2.5 mt-5">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#E6E0D5] text-xs text-[#202020]">
                  <Gauge className="w-3.5 h-3.5 text-[#202020]" />
                  <span>{Number(car.mileage || 0).toLocaleString()} km</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#E6E0D5] text-xs text-[#202020]">
                  <Settings2 className="w-3.5 h-3.5 text-[#202020]" />
                  <span>{car.transmission}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#E6E0D5] text-xs text-[#202020]">
                  <Fuel className="w-3.5 h-3.5 text-[#202020]" />
                  <span>{car.fuel_type}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#E6E0D5] text-xs text-[#202020]">
                  <MapPin className="w-3.5 h-3.5 text-[#202020]" />
                  <span>{car.registration_city || 'Lahore'}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2.5">
              <Link
                to={`/cars/${car.slug}`}
                onClick={onClose}
                className="flex-1 text-center py-2.5 px-4 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition"
              >
                View Full Details
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-[#D5CEC0] text-sm font-medium text-[#5E5950] hover:bg-[#E6E0D5] transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
