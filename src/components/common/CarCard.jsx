import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Fuel, Gauge, GitCompareArrows, Heart, Settings2 } from 'lucide-react';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useToast } from '../../contexts/ToastContext';

export default function CarCard({ car, onQuickView, viewMode = 'grid' }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare, compareIds } = useCompare();
  const { addToast } = useToast();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const wishlisted = isInWishlist(car.id);
  const compared = isInCompare(car.id);
  const img = car.images?.[0] || '/cars/toyota-corolla-altis-grande.jpg';

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    setTilt({ x, y });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(car.id);
    addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', 'success');
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!compared && compareIds.length >= 3) {
      addToast('You can compare up to 3 cars at a time.', 'error');
      return;
    }
    toggleCompare(car.id);
    addToast(compared ? 'Removed from compare' : 'Added to compare', 'success');
  };

  const isList = viewMode === 'list';

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className={`group rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
        isList ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden bg-[#0B2545]/5 ${isList ? 'sm:w-72 shrink-0 h-52 sm:h-auto' : 'h-52'}`}>
        <img
          src={img}
          alt={car.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${
            car.status === 'Sold'
              ? 'bg-red-600 text-white'
              : 'bg-[#0B2545]/90 text-[#D9E2EC]'
          }`}
        >
          {car.status || 'Available'}
        </span>

        <div className="absolute top-3 right-3 flex gap-1.5">
          <button
            type="button"
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
            className={`p-2 rounded-full backdrop-blur-md transition ${
              wishlisted
                ? 'bg-red-500 text-white'
                : 'bg-white/85 dark:bg-[#07111F]/80 text-[#0B2545] dark:text-[#D9E2EC] hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={handleCompare}
            aria-label="Toggle compare"
            className={`p-2 rounded-full backdrop-blur-md transition ${
              compared
                ? 'bg-[#0B2545] text-white'
                : 'bg-white/85 dark:bg-[#07111F]/80 text-[#0B2545] dark:text-[#D9E2EC] hover:bg-white'
            }`}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#486581] dark:text-[#9FB3C8] mb-1">
            <span>{car.brand} • {car.year}</span>
            <span>{car.registration_city || 'Lahore'}</span>
          </div>
          <h3 className="font-heading font-bold text-lg text-[#0B2545] dark:text-white line-clamp-1 mb-2">
            {car.title}
          </h3>
          <div className="text-xl font-heading font-extrabold text-[#0B2545] dark:text-[#D9E2EC] mb-3">
            PKR {Number(car.price || 0).toLocaleString()}
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs text-[#486581] dark:text-[#9FB3C8] border-t border-[#D9E2EC]/60 dark:border-white/10 pt-3 mb-4">
            <div className="flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{Number(car.mileage || 0).toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-1">
              <Settings2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{car.fuel_type}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/cars/${car.slug}`}
            className="flex-1 text-center py-2.5 px-4 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] text-sm font-semibold hover:opacity-90 transition"
          >
            View Details
          </Link>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(car)}
              aria-label="Quick view"
              className="p-2.5 rounded-xl border border-[#D9E2EC] dark:border-white/15 text-[#0B2545] dark:text-[#D9E2EC] hover:bg-[#F4F7FA] dark:hover:bg-white/10 transition"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
