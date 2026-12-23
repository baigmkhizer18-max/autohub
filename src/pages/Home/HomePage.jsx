import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ShieldCheck, Sparkles, Star } from 'lucide-react';
import HoloCard from '../../components/common/HoloCard';
import CarCard from '../../components/common/CarCard';
import QuickViewModal from '../../components/common/QuickViewModal';
import { BlurText, CountUp, GradientText, ScrollReveal, SplitText } from '../../components/animations/ReactBitsText';
import { fetchCars } from '../../services/carService';
import { DEMO_CARS, DEMO_REVIEWS } from '../../data/demoCars';

const FAQS = [
  {
    q: 'Are all vehicles on Auto Hub inspected?',
    a: 'Yes, every vehicle undergoes a multi-point mechanical, body, and documentation inspection before being listed.',
  },
  {
    q: 'Can I calculate monthly installments before visiting?',
    a: 'Yes! Use our interactive EMI Calculator on any car details page or on the Financing page.',
  },
  {
    q: 'How do I book a test drive or inquire?',
    a: 'Click View Details on any vehicle to submit an inquiry form or message us directly on WhatsApp.',
  },
];

export default function HomePage() {
  const [cars, setCars] = useState(DEMO_CARS);
  const [quickCar, setQuickCar] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    fetchCars()
      .then((res) => {
        if (res?.cars?.length) setCars(res.cars);
      })
      .catch(() => {});
  }, []);

  const featured = cars.filter((c) => c.is_featured).slice(0, 6);
  const heroCar = featured[0] || cars[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white py-16 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,226,236,0.16),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#D9E2EC]">
              <Sparkles className="w-4 h-4" /> Inspected Automotive Marketplace
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
              <SplitText text="Drive Excellence with" />{' '}
              <GradientText>Auto Hub</GradientText>
            </h1>

            <p className="text-base sm:text-lg text-[#D9E2EC]/85 max-w-2xl">
              <BlurText
                text="Explore verified sedans, executive imports, and family SUVs with transparent pricing, side-by-side comparison, and instant EMI estimates."
                delay={0.2}
              />
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/browse"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D9E2EC] text-[#0B2545] font-semibold hover:bg-white transition"
              >
                Explore Inventory <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/showroom"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 text-white font-semibold hover:bg-white/10 transition"
              >
                Holo Showroom
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15 max-w-lg">
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  <CountUp to={cars.length} suffix="+" />
                </div>
                <div className="text-xs text-[#D9E2EC]/75">Verified Cars</div>
              </div>
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  <CountUp to={12} suffix="+" />
                </div>
                <div className="text-xs text-[#D9E2EC]/75">Trusted Brands</div>
              </div>
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  <CountUp to={1450} suffix="+" />
                </div>
                <div className="text-xs text-[#D9E2EC]/75">Happy Drivers</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <HoloCard
              image={heroCar?.images?.[0] || '/cars/toyota-corolla-altis-grande.jpg'}
              alt={heroCar?.title || 'Featured Vehicle'}
              preset="bursts"
              foilColor="#D9E2EC"
              width={340}
              radius={18}
            />
            <p className="mt-4 text-xs text-[#D9E2EC]/75 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Interactive 3D Holo Showcase • Hover to tilt
            </p>
          </div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white">
                Featured Vehicles
              </h2>
              <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mt-1">
                Handpicked sedans and SUVs ready for immediate delivery.
              </p>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] dark:text-[#D9E2EC] hover:underline"
            >
              View All Inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} onQuickView={setQuickCar} />
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-white dark:bg-[#10243A]/60 border-y border-[#D9E2EC] dark:border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mb-8 text-center">
              What Our Customers Say
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10"
              >
                <div className="flex gap-1 text-amber-500 mb-3">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h3 className="font-heading font-bold text-[#0B2545] dark:text-white mb-2">
                  {rev.review_title}
                </h3>
                <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-4">
                  {rev.review_text}
                </p>
                <div className="text-xs font-semibold text-[#0B2545] dark:text-[#D9E2EC]">
                  — {rev.customer_name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div
              key={item.q}
              className="rounded-xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left font-heading font-bold text-[#0B2545] dark:text-white"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-sm text-[#486581] dark:text-[#9FB3C8]">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <QuickViewModal car={quickCar} onClose={() => setQuickCar(null)} />
    </div>
  );
}
