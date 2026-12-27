import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Fuel, Gauge, GitCompareArrows, Heart, MapPin, Settings2 } from 'lucide-react';
import HoloCard from './HoloCard';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useToast } from '../../contexts/ToastContext';
import { formatPKR } from '../../utils/formatters';

const FALLBACK_IMG = '/cars/toyota-corolla-altis-grande-2022.jpg';

export default function CarCard({ car, onQuickView, viewMode = 'grid' }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare, compareIds } = useCompare();
  const { addToast } = useToast();
  const [heartAnimating, setHeartAnimating] = useState(false);

  const primarySrc = car.images?.[0] || FALLBACK_IMG;
  const [imgSrc, setImgSrc] = useState(primarySrc);

  useEffect(() => {
    setImgSrc(primarySrc);
  }, [primarySrc]);

  const wishlisted = isInWishlist(car.id);
  const compared = isInCompare(car.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setHeartAnimating(true);
    setTimeout(() => setHeartAnimating(false), 380);
    toggleWishlist(car.id);
    addToast(
      wishlisted ? 'Removed from wishlist' : `${car.title} added to wishlist`,
      'success'
    );
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!compared && compareIds.length >= 3) {
      addToast('You can compare up to 3 vehicles at a time.', 'error');
      return;
    }
    toggleCompare(car.id);
    addToast(
      compared ? 'Removed from comparison' : `${car.title} added to comparison`,
      'success'
    );
  };

  const isList = viewMode === 'list';

  return (
    <article
      className={`group rounded-2xl bg-white border border-[#D5CEC0] overflow-hidden shadow-[0_2px_12px_rgba(32,32,32,0.06)] hover:shadow-[0_14px_30px_rgba(32,32,32,0.12)] hover:border-[#202020]/40 transition-all duration-300 ${
        isList ? 'flex flex-col sm:flex-row' : 'flex flex-col h-full'
      }`}
    >
      {/* Hidden image preloader to gracefully fallback if a remote/local image fails */}
      {imgSrc !== FALLBACK_IMG && (
        <img
          src={imgSrc}
          alt=""
          aria-hidden="true"
          className="hidden"
          onError={() => setImgSrc(FALLBACK_IMG)}
        />
      )}

      {/* Unobstructed, Crystal-Clear Full-Bleed HoloCard Photo */}
      <div
        className={`relative p-3 pb-0 ${
          isList ? 'sm:w-80 sm:pb-3 shrink-0' : 'w-full'
        }`}
      >
        <div
          className={`relative w-full rounded-xl bg-[#E6E0D5] ${
            isList ? 'h-56 sm:h-full sm:min-h-[220px]' : 'h-60'
          }`}
        >
          <Link
            to={`/cars/${car.slug}`}
            className="block w-full h-full focus:outline-none"
            aria-label={`View details for ${car.title}`}
          >
            <HoloCard
              image={imgSrc}
              alt={`${car.title} car`}
              preset="rainbow"
              foilColor="#E6E0D5"
              intensity={0}
              edgeSparkle={0}
              frame={0}
              glare={0.2}
              tiltMax={8}
              hoverScale={1.02}
              idle={false}
              shadow={false}
              radius={12}
              className="block w-full h-full"
              style={{
                width: '100%',
                height: '100%',
                aspectRatio: 'auto',
              }}
            />
          </Link>
        </div>
      </div>

      {/* Car Info & Controls (all badges and buttons live below the photo so nothing covers the car) */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#5E5950] mb-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-semibold text-[#202020] truncate">
                {car.brand} • {car.year}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide shrink-0 ${
                  car.status === 'Sold'
                    ? 'bg-[#202020] text-[#E6E0D5]'
                    : car.status === 'Pending'
                    ? 'bg-[#E6E0D5] text-[#202020] border border-[#202020]/20'
                    : 'bg-[#E6E0D5] text-[#202020]'
                }`}
              >
                {car.status || 'Available'}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 shrink-0">
              <MapPin className="w-3 h-3 text-[#202020]" />
              {car.registration_city || 'Lahore'}
            </span>
          </div>

          <Link to={`/cars/${car.slug}`}>
            <h3 className="font-heading font-bold text-lg text-[#202020] group-hover:underline underline-offset-2 decoration-[#202020]/40 transition-colors line-clamp-1">
              {car.title}
            </h3>
          </Link>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-xl font-heading font-extrabold text-[#202020]">
              {formatPKR(car.price)}
            </span>
            {car.previous_price && Number(car.previous_price) > Number(car.price) && (
              <span className="text-xs text-[#5E5950] line-through">
                {formatPKR(car.previous_price)}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs text-[#5E5950] border-t border-[#E6E0D5] pt-3 mt-4">
            <div className="flex items-center gap-1.5 min-w-0">
              <Gauge className="w-3.5 h-3.5 text-[#202020] shrink-0" />
              <span className="truncate">{Number(car.mileage || 0).toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <Settings2 className="w-3.5 h-3.5 text-[#202020] shrink-0" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <Fuel className="w-3.5 h-3.5 text-[#202020] shrink-0" />
              <span className="truncate">{car.fuel_type}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/cars/${car.slug}`}
            className="flex-1 text-center py-2.5 px-4 rounded-xl bg-[#202020] text-[#E6E0D5] text-sm font-semibold hover:bg-[#383632] transition-colors"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              wishlisted
                ? 'bg-[#202020] border-[#202020] text-[#E6E0D5]'
                : 'border-[#D5CEC0] bg-[#E6E0D5] text-[#202020] hover:bg-[#202020] hover:text-[#E6E0D5]'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-transform ${
                wishlisted ? 'fill-current' : ''
              } ${heartAnimating ? 'animate-heart-pop' : ''}`}
            />
          </button>
          <button
            type="button"
            onClick={handleCompare}
            aria-label={compared ? 'Remove from compare' : 'Add to compare'}
            title={compared ? 'Remove from compare' : 'Compare vehicle'}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              compared
                ? 'bg-[#202020] border-[#202020] text-[#E6E0D5]'
                : 'border-[#D5CEC0] bg-[#E6E0D5] text-[#202020] hover:bg-[#202020] hover:text-[#E6E0D5]'
            }`}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(car)}
              aria-label="Quick view"
              title="Quick view"
              className="p-2.5 rounded-xl border border-[#D5CEC0] bg-[#E6E0D5] text-[#202020] hover:bg-[#202020] hover:text-[#E6E0D5] transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
