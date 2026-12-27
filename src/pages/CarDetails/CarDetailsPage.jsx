import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Heart,
  Mail,
  Maximize2,
  MessageCircle,
  Phone,
  Share2,
  User,
  X,
} from 'lucide-react';
import { fetchCarBySlugOrId, fetchCars } from '../../services/carService';
import { submitInquiry } from '../../services/inquiryService';
import { DEMO_CARS } from '../../data/demoCars';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useToast } from '../../contexts/ToastContext';
import { useRecentlyViewed } from '../../contexts/RecentlyViewedContext';
import { buildWhatsAppUrl, calculateEMI, formatPKR } from '../../utils/formatters';
import { DEFAULT_EMAIL, DEFAULT_PHONE, DEFAULT_WHATSAPP } from '../../config/constants';
import CarCard from '../../components/common/CarCard';

const FALLBACK_IMG = '/cars/toyota-corolla-altis-grande.jpg';

export default function CarDetailsPage() {
  const { slug } = useParams();
  const [car, setCar] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [imgState, setImgState] = useState({ slug: '', index: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // EMI state
  const [downPct, setDownPct] = useState(25);
  const [months, setMonths] = useState(36);
  const [rate, setRate] = useState(14);

  // Inquiry form
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isInCompare, toggleCompare, compareIds } = useCompare();
  const { addToast } = useToast();
  const { addRecentlyViewed } = useRecentlyViewed();

  useEffect(() => {
    let active = true;
    fetchCarBySlugOrId(slug)
      .then((found) => {
        if (!active) return;
        const target = found || DEMO_CARS.find((c) => c.slug === slug) || null;
        setCar(target);
        if (target?.id) addRecentlyViewed?.(target.id);
        return fetchCars().then((res) => {
          if (!active || !target) return;
          const all = Array.isArray(res?.data) ? res.data : DEMO_CARS;
          const sameBrand = all.filter((c) => c.id !== target.id && c.brand === target.brand);
          const sameBody = all.filter(
            (c) => c.id !== target.id && c.brand !== target.brand && c.body_type === target.body_type
          );
          setSimilar([...sameBrand, ...sameBody].slice(0, 3));
        });
      })
      .catch(() => {
        if (!active) return;
        const target = DEMO_CARS.find((c) => c.slug === slug) || null;
        setCar(target);
      });
    return () => {
      active = false;
    };
  }, [slug, addRecentlyViewed]);

  if (!car) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="h-10 w-10 mx-auto rounded-full border-4 border-[#D5CEC0] border-t-[#202020] animate-spin" />
        <p className="text-sm text-[#5E5950]">Loading vehicle details...</p>
      </div>
    );
  }

  const images = car.images?.length ? car.images : [FALLBACK_IMG];
  const activeImg = imgState.slug === slug ? imgState.index % images.length : 0;
  const setActiveImg = (idx) => setImgState({ slug, index: (idx + images.length) % images.length });

  const price = Number(car.price || 0);
  const downPayment = Math.round((price * downPct) / 100);
  const emiResult = calculateEMI({ price, downPayment, annualRate: rate, months });

  const wishlisted = isInWishlist(car.id);
  const compared = isInCompare(car.id);

  const sellerName = car.seller_name || 'Auto Hub Certified';
  const sellerPhone = car.seller_phone || DEFAULT_PHONE;
  const sellerEmail = car.seller_email || DEFAULT_EMAIL;

  const waUrl = buildWhatsAppUrl(
    sellerPhone || DEFAULT_WHATSAPP,
    `Hello ${sellerName}, I am interested in the ${car.title} listed on Auto Hub (${formatPKR(price)}).`
  );

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: car.title, text: `Check out ${car.title} on Auto Hub`, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        addToast('Listing link copied to clipboard!', 'success');
      }
    } catch {
      addToast('Could not copy link.', 'error');
    }
  };

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      addToast('Please enter your name and phone number.', 'error');
      return;
    }
    setSending(true);
    try {
      await submitInquiry({
        car_id: car.id,
        car_title: car.title,
        customer_name: form.name,
        email: form.email,
        phone: form.phone,
        inquiry_type: 'Car Inquiry',
        message: form.message || `Interested in ${car.title}`,
      });
      addToast('Inquiry sent! The seller will contact you shortly.', 'success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      addToast(err?.message || 'Could not submit inquiry.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-[#5E5950]">
        <Link to="/" className="hover:text-[#202020]">Home</Link>
        <span>/</span>
        <Link to="/browse" className="hover:text-[#202020]">Browse Cars</Link>
        <span>/</span>
        <span className="text-[#202020] font-medium truncate">{car.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Gallery + Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="relative rounded-3xl overflow-hidden bg-[#E6E0D5]/40 border border-[#D5CEC0] h-72 sm:h-[430px] group">
              <img
                src={images[activeImg]}
                alt={car.title}
                onClick={() => setLightboxOpen(true)}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full gallery"
                className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#202020] text-xs font-semibold border border-[#D5CEC0] hover:bg-[#E6E0D5] cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" /> View Fullscreen
              </button>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveImg(activeImg - 1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/92 text-[#202020] border border-[#D5CEC0] hover:bg-[#E6E0D5] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImg(activeImg + 1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/92 text-[#202020] border border-[#D5CEC0] hover:bg-[#E6E0D5] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      activeImg === idx
                        ? 'border-[#202020] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overview & Specifications */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] space-y-6">
            <div>
              <h2 className="font-heading font-bold text-xl text-[#202020] mb-2">
                Vehicle Description
              </h2>
              <p className="text-sm text-[#5E5950] leading-relaxed">{car.description}</p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-xl text-[#202020] mb-4">
                Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                {[
                  ['Brand', car.brand],
                  ['Model', car.model],
                  ['Model Year', car.year],
                  ['Mileage', `${Number(car.mileage || 0).toLocaleString()} km`],
                  ['Engine Capacity', car.engine_capacity],
                  ['Horsepower', car.horsepower || 'N/A'],
                  ['Transmission', car.transmission],
                  ['Fuel Type', car.fuel_type],
                  ['Exterior Color', car.exterior_color || 'N/A'],
                  ['Registration City', car.registration_city || 'Lahore'],
                  ['Condition', car.condition || 'Used'],
                  ['Body Type', car.body_type || 'Sedan'],
                ].map(([label, val]) => (
                  <div key={label} className="p-3.5 rounded-xl bg-[#E6E0D5] border border-[#D5CEC0]/70">
                    <div className="text-[11px] uppercase tracking-wider text-[#5E5950]">{label}</div>
                    <div className="font-semibold text-[#202020] mt-0.5">{val}</div>
                  </div>
                ))}
              </div>
            </div>

            {Array.isArray(car.features) && car.features.length > 0 && (
              <div>
                <h2 className="font-heading font-bold text-xl text-[#202020] mb-3">
                  Key Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {car.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-sm text-[#202020]">
                      <span className="p-1 rounded-full bg-[#E6E0D5] text-[#202020]">
                        <Check className="w-3 h-3" />
                      </span>
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          {/* Price & Actions Card */}
          <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#202020]">
                  {car.brand} • {car.year} • {car.condition || 'Used'}
                </span>
                <h1 className="font-heading font-extrabold text-2xl text-[#202020] mt-1">
                  {car.title}
                </h1>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E6E0D5] border border-[#D5CEC0] text-[#202020] shrink-0">
                {car.status || 'Available'}
              </span>
            </div>

            <div>
              <div className="text-3xl font-heading font-extrabold text-[#202020]">
                {formatPKR(price)}
              </div>
              <p className="text-xs text-[#5E5950] mt-0.5">
                Sample price estimate — confirm final price with seller.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleWishlist(car.id);
                  addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', 'success');
                }}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#202020] border-[#202020] text-white'
                    : 'bg-[#F4F1EC] border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                {wishlisted ? 'Saved' : 'Save'}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!compared && compareIds.length >= 3) {
                    addToast('You can compare up to 3 vehicles.', 'error');
                    return;
                  }
                  toggleCompare(car.id);
                  addToast(compared ? 'Removed from comparison' : 'Added to comparison', 'success');
                }}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  compared
                    ? 'bg-[#202020] border-[#202020] text-white'
                    : 'bg-[#F4F1EC] border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]'
                }`}
              >
                <GitCompareArrows className="w-4 h-4" />
                {compared ? 'Added' : 'Compare'}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-[#D5CEC0] bg-[#F4F1EC] text-[#202020] text-xs font-semibold hover:bg-[#E6E0D5] cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>

            {/* Seller Information */}
            <div className="p-4 rounded-xl bg-[#E6E0D5] border border-[#D5CEC0] space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#202020] text-[#E6E0D5] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs text-[#5E5950]">Listed by</div>
                  <div className="font-heading font-bold text-sm text-[#202020]">{sellerName}</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#202020] text-white text-xs font-semibold hover:bg-[#383632]"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Seller
                </a>
                <a
                  href={`tel:${sellerPhone}`}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-[#D5CEC0] text-[#202020] text-xs font-semibold hover:bg-[#E6E0D5]/50"
                >
                  <Phone className="w-4 h-4 text-[#202020]" /> Call Seller
                </a>
              </div>
              <a
                href={`mailto:${sellerEmail}?subject=${encodeURIComponent(`Inquiry: ${car.title}`)}`}
                className="flex items-center justify-center gap-1.5 text-xs text-[#5E5950] hover:text-[#202020]"
              >
                <Mail className="w-3.5 h-3.5" /> {sellerEmail}
              </a>
            </div>
          </div>

          {/* Inline EMI Calculator */}
          <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-lg text-[#202020]">
                Installment Estimate
              </h2>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E6E0D5] text-[#202020]">
                Estimate
              </span>
            </div>
            <div>
              <label className="text-xs flex justify-between mb-1 text-[#5E5950]">
                <span>Down Payment ({downPct}%)</span>
                <span className="font-semibold text-[#202020]">{formatPKR(downPayment)}</span>
              </label>
              <input
                type="range"
                min="10"
                max="70"
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs flex justify-between mb-1 text-[#5E5950]">
                <span>Duration</span>
                <span className="font-semibold text-[#202020]">{months} months</span>
              </label>
              <input
                type="range"
                min="12"
                max="60"
                step="12"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs flex justify-between mb-1 text-[#5E5950]">
                <span>Annual Interest Rate</span>
                <span className="font-semibold text-[#202020]">{rate}%</span>
              </label>
              <input
                type="range"
                min="6"
                max="24"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="p-4 rounded-xl bg-[#202020] text-white flex items-center justify-between">
              <span className="text-xs text-[#E6E0D5]">Est. Monthly EMI</span>
              <span className="font-heading font-extrabold text-xl">
                {formatPKR(emiResult.monthlyInstallment)}
              </span>
            </div>
            <Link to="/financing" className="block text-center text-xs font-semibold text-[#202020] hover:underline">
              Open Full EMI Calculator →
            </Link>
          </div>

          {/* Inquiry Form */}
          <form
            onSubmit={handleInquiry}
            className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-3"
          >
            <h2 className="font-heading font-bold text-lg text-[#202020]">
              Contact Seller
            </h2>
            <input
              type="text"
              required
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-warm px-3.5 py-2.5 text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-warm px-3.5 py-2.5 text-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-warm px-3.5 py-2.5 text-sm"
            />
            <textarea
              rows={3}
              placeholder="I am interested in inspecting this vehicle..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-warm px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={sending}
              className="w-full py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {sending ? 'Sending...' : 'Send Inquiry'}
            </button>
          </form>
        </div>
      </div>

      {/* Similar Cars */}
      {similar.length > 0 && (
        <section className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading font-bold text-2xl text-[#202020]">
              Similar Vehicles
            </h2>
            <Link to="/browse" className="text-sm font-semibold text-[#202020] hover:underline">
              Browse All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similar.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImg(activeImg - 1);
              }}
              aria-label="Previous image"
              className="absolute left-4 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <img
            src={images[activeImg]}
            alt={car.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImg(activeImg + 1);
              }}
              aria-label="Next image"
              className="absolute right-4 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
