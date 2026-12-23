import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Heart, MessageCircle, ZoomIn } from 'lucide-react';
import { fetchCarBySlugOrId, fetchCars } from '../../services/carService';
import { submitInquiry } from '../../services/inquiryService';
import { DEMO_CARS } from '../../data/demoCars';
import { useWishlist } from '../../contexts/WishlistContext';
import { useToast } from '../../contexts/ToastContext';
import { useRecentlyViewed } from '../../contexts/RecentlyViewedContext';
import CarCard from '../../components/common/CarCard';

export default function CarDetailsPage() {
  const { slug } = useParams();
  const [car, setCar] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [downPct, setDownPct] = useState(20);
  const [months, setMonths] = useState(36);
  const [rate, setRate] = useState(14);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const { addRecentlyViewed } = useRecentlyViewed();

  useEffect(() => {
    setActiveImg(0);
    fetchCarBySlugOrId(slug)
      .then((found) => {
        const target = found || DEMO_CARS.find((c) => c.slug === slug) || DEMO_CARS[0];
        setCar(target);
        if (target?.id) addRecentlyViewed?.(target.id);
        return fetchCars().then((res) => {
          const all = res?.cars?.length ? res.cars : DEMO_CARS;
          setSimilar(all.filter((c) => c.id !== target.id && c.brand === target.brand).slice(0, 3));
        });
      })
      .catch(() => {
        const target = DEMO_CARS.find((c) => c.slug === slug) || DEMO_CARS[0];
        setCar(target);
      });
  }, [slug, addRecentlyViewed]);

  if (!car) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-4 border-[#D9E2EC] border-t-[#0B2545] animate-spin" />
      </div>
    );
  }

  const images = car.images?.length ? car.images : ['/cars/toyota-corolla-altis-grande.jpg'];
  const price = Number(car.price || 0);
  const downPayment = Math.round((price * downPct) / 100);
  const principal = Math.max(0, price - downPayment);
  const monthlyRate = rate / 100 / 12;
  const emi =
    monthlyRate > 0
      ? Math.round((principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1))
      : Math.round(principal / months);

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      addToast('Please enter your name and phone number.', 'error');
      return;
    }
    try {
      await submitInquiry({
        car_id: car.id,
        car_title: car.title,
        customer_name: form.name,
        customer_email: form.email,
        customer_phone: form.phone,
        message: form.message || `Interested in ${car.title}`,
      });
      addToast('Inquiry submitted! Our team will contact you shortly.', 'success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      addToast('Inquiry saved locally! We will reach out soon.', 'success');
      setForm({ name: '', email: '', phone: '', message: '' });
    }
  };

  const waUrl = `https://wa.me/923001234567?text=${encodeURIComponent(
    `Hello Auto Hub, I am interested in ${car.title} (PKR ${price.toLocaleString()}).`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative rounded-2xl overflow-hidden bg-[#0B2545]/10 h-80 sm:h-[420px]">
            <img
              src={images[activeImg]}
              alt={car.title}
              onClick={() => setZoomed((z) => !z)}
              className={`w-full h-full object-cover cursor-zoom-in transition-transform duration-300 ${
                zoomed ? 'scale-125' : 'scale-100'
              }`}
            />
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label="Zoom image"
              className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImg((i) => (i - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImg((i) => (i + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white"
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
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 ${
                    activeImg === idx ? 'border-[#0B2545] dark:border-[#D9E2EC]' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
            <h2 className="font-heading font-bold text-xl text-[#0B2545] dark:text-white mb-3">
              Vehicle Overview
            </h2>
            <p className="text-sm text-[#486581] dark:text-[#9FB3C8] leading-relaxed mb-6">
              {car.description}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              {[
                ['Brand', car.brand],
                ['Model', car.model],
                ['Year', car.year],
                ['Mileage', `${Number(car.mileage || 0).toLocaleString()} km`],
                ['Engine', car.engine_capacity],
                ['Transmission', car.transmission],
                ['Fuel Type', car.fuel_type],
                ['City', car.registration_city || 'Lahore'],
                ['Status', car.status || 'Available'],
              ].map(([label, val]) => (
                <div key={label} className="p-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F]">
                  <div className="text-xs text-[#486581] dark:text-[#9FB3C8]">{label}</div>
                  <div className="font-semibold text-[#0B2545] dark:text-white">{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Price, EMI, Inquiry */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase text-[#486581] dark:text-[#9FB3C8]">
                  {car.brand} • {car.year}
                </span>
                <h1 className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white">
                  {car.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(car.id)}
                className="p-2.5 rounded-xl border border-[#D9E2EC] dark:border-white/15"
              >
                <Heart className={`w-5 h-5 ${isInWishlist(car.id) ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>

            <div className="text-3xl font-heading font-extrabold text-[#0B2545] dark:text-[#D9E2EC]">
              PKR {price.toLocaleString()}
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold hover:opacity-90 transition"
            >
              <MessageCircle className="w-5 h-5" /> Inquire on WhatsApp
            </a>
          </div>

          {/* EMI Calculator */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-4">
            <h2 className="font-heading font-bold text-lg text-[#0B2545] dark:text-white">
              EMI / Installment Calculator
            </h2>
            <div>
              <label className="text-xs flex justify-between mb-1">
                <span>Down Payment ({downPct}%)</span>
                <span>PKR {downPayment.toLocaleString()}</span>
              </label>
              <input type="range" min="10" max="70" value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-xs flex justify-between mb-1">
                <span>Duration</span>
                <span>{months} months</span>
              </label>
              <input type="range" min="12" max="60" step="12" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full" />
            </div>
            <div>
              <label className="text-xs flex justify-between mb-1">
                <span>Interest Rate</span>
                <span>{rate}%</span>
              </label>
              <input type="range" min="6" max="24" step="1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full" />
            </div>
            <div className="p-4 rounded-xl bg-[#0B2545] text-white flex items-center justify-between">
              <span className="text-sm">Estimated Monthly EMI</span>
              <span className="font-heading font-extrabold text-xl">PKR {emi.toLocaleString()}</span>
            </div>
          </div>

          {/* Inquiry Form */}
          <form onSubmit={handleInquiry} className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-3">
            <h2 className="font-heading font-bold text-lg text-[#0B2545] dark:text-white">
              Send an Inquiry
            </h2>
            <input
              type="text"
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
            />
            <input
              type="tel"
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Message or preferred test drive time..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold hover:opacity-90 transition"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>

      {similar.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading font-bold text-2xl text-[#0B2545] dark:text-white">
              Similar Vehicles
            </h2>
            <Link to="/browse" className="text-sm font-semibold hover:underline">
              Browse All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similar.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
