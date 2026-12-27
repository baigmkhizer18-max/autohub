import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CarFront,
  ChevronDown,
  GitCompareArrows,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import CarCard from '../../components/common/CarCard';
import QuickViewModal from '../../components/common/QuickViewModal';
import { CountUp, ScrollReveal } from '../../components/animations/ReactBitsText';
import { fetchCars } from '../../services/carService';
import { fetchApprovedReviews } from '../../services/inquiryService';
import { CAR_BRANDS } from '../../config/constants';
import { DEMO_CARS, DEMO_REVIEWS } from '../../data/demoCars';

const WHY_CHOOSE = [
  {
    icon: BadgeCheck,
    title: 'Verified Listings',
    desc: 'Every listed vehicle goes through multi-point verification for documents, mileage, and key condition checks.',
  },
  {
    icon: CarFront,
    title: 'Quality Vehicles',
    desc: 'Carefully curated selection of Pakistan’s most reliable sedans, hatchbacks, hybrids, and family SUVs.',
  },
  {
    icon: GitCompareArrows,
    title: 'Easy Car Comparison',
    desc: 'Compare specs, horsepower, fuel economy, mileage, and sample pricing side by side before deciding.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Information',
    desc: 'Clear vehicle specifications, honest descriptions, and instant installment estimates with zero guesswork.',
  },
  {
    icon: Wallet,
    title: 'Simple Buying Experience',
    desc: 'Filter quickly, save favorites to your wishlist, and connect directly with sellers via inquiry or WhatsApp.',
  },
];

const FAQS = [
  {
    q: 'Are the prices shown on Auto Hub live market quotes?',
    a: 'No. Displayed prices are realistic sample estimates in PKR for demonstration purposes. Please contact the seller directly to confirm current pricing and availability.',
  },
  {
    q: 'Can I calculate monthly installments before visiting?',
    a: 'Yes! Use our interactive EMI Calculator on any vehicle details page or the dedicated Financing page to estimate your monthly payment instantly.',
  },
  {
    q: 'How do I sell my car on Auto Hub?',
    a: 'Visit the Sell Your Car page, submit your vehicle details and multiple photos, and our team reviews it for approval before publishing.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [cars, setCars] = useState(DEMO_CARS);
  const [reviews, setReviews] = useState(DEMO_REVIEWS);
  const [quickCar, setQuickCar] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Hero search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBrand, setSearchBrand] = useState('');
  const [searchMaxPrice, setSearchMaxPrice] = useState('');

  useEffect(() => {
    let active = true;
    fetchCars()
      .then((res) => {
        if (active && Array.isArray(res?.data) && res.data.length > 0) {
          setCars(res.data);
        }
      })
      .catch(() => {});
    fetchApprovedReviews()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setReviews(data.slice(0, 3));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const featured = useMemo(() => {
    const picked = cars.filter((c) => c.is_featured);
    return (picked.length >= 3 ? picked : cars).slice(0, 6);
  }, [cars]);

  const brandCounts = useMemo(() => {
    const map = {};
    cars.forEach((c) => {
      if (c.brand) map[c.brand] = (map[c.brand] || 0) + 1;
    });
    return map;
  }, [cars]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchBrand) params.set('brand', searchBrand);
    if (searchMaxPrice) params.set('maxPrice', searchMaxPrice);
    navigate(`/browse${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="bg-[#E6E0D5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-[#D5CEC0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-22 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6E0D5] border border-[#D5CEC0] text-xs font-semibold text-[#202020]">
              <Sparkles className="w-3.5 h-3.5" /> Pakistan’s Modern Automotive Marketplace
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#202020]">
              Find Your <span className="text-[#202020]">Perfect Drive.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5E5950] max-w-xl leading-relaxed">
              Discover quality cars, compare your options, and find the right vehicle with Auto Hub.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/browse"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition-colors shadow-sm"
              >
                Explore Inventory <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/sell-your-car"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E6E0D5] border border-[#D5CEC0] text-[#202020] text-sm font-semibold hover:bg-[#E6E0D5] transition-colors"
              >
                Sell Your Car
              </Link>
            </div>

            {/* Animated Counters */}
            <div className="grid grid-cols-3 gap-5 pt-6 border-t border-[#D5CEC0] max-w-md">
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#202020]">
                  <CountUp to={cars.length} suffix="+" />
                </div>
                <div className="text-xs text-[#5E5950] mt-0.5">Popular Cars</div>
              </div>
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#202020]">
                  <CountUp to={CAR_BRANDS.length} />
                </div>
                <div className="text-xs text-[#5E5950] mt-0.5">Trusted Brands</div>
              </div>
              <div>
                <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#202020]">
                  <CountUp to={9} />
                </div>
                <div className="text-xs text-[#5E5950] mt-0.5">Major Cities</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#D5CEC0] bg-[#E6E0D5]/40 shadow-[0_18px_48px_rgba(41,39,34,0.1)] aspect-[16/11]">
              <img
                src="/cars/toyota-corolla-altis-grande-2022.jpg"
                alt="Auto Hub featured vehicle"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/75 via-[#202020]/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#E6E0D5] text-[#202020] text-[11px] font-semibold mb-2">
                    Featured Choice
                  </span>
                  <h2 className="font-heading font-bold text-xl text-white">
                    Toyota Corolla Altis Grande
                  </h2>
                  <p className="text-xs text-[#E6E0D5]">
                    Automatic CVT • 1800 cc • Lahore
                  </p>
                </div>
                <Link
                  to="/cars/toyota-corolla-altis-grande-2022"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#202020] text-xs font-semibold hover:bg-[#E6E0D5] transition-colors shrink-0"
                >
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Search Interface Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <form
            onSubmit={handleHeroSearch}
            className="p-4 sm:p-5 rounded-2xl bg-[#E6E0D5] border border-[#D5CEC0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center shadow-sm"
          >
            <div className="relative lg:col-span-4">
              <Search className="w-4 h-4 text-[#5E5950] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Corolla, Civic, Alto, Sportage..."
                className="input-warm pl-10 pr-3 py-3 text-sm bg-white"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={searchBrand}
                onChange={(e) => setSearchBrand(e.target.value)}
                className="input-warm px-3.5 py-3 text-sm bg-white"
              >
                <option value="">All Brands</option>
                {CAR_BRANDS.map((b) => (
                  <option key={b.name} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={searchMaxPrice}
                onChange={(e) => setSearchMaxPrice(e.target.value)}
                className="input-warm px-3.5 py-3 text-sm bg-white"
              >
                <option value="">Any Budget</option>
                <option value="3500000">Up to PKR 35 Lac</option>
                <option value="5000000">Up to PKR 50 Lac</option>
                <option value="7000000">Up to PKR 70 Lac</option>
                <option value="10000000">Up to PKR 1 Crore</option>
                <option value="15000000">Up to PKR 1.5 Crore</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" /> Search Cars
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
                Handpicked Selection
              </span>
              <h2 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
                Featured Cars
              </h2>
              <p className="text-sm text-[#5E5950] mt-1">
                Popular, dependable vehicles ready to explore. Prices shown are sample PKR estimates.
              </p>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202020] hover:text-[#202020] transition-colors"
            >
              View All Vehicles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} onQuickView={setQuickCar} />
          ))}
        </div>
      </section>

      {/* Popular Brands */}
      <section className="bg-white border-y border-[#D5CEC0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
                  Trusted Manufacturers
                </span>
                <h2 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
                  Popular Brands
                </h2>
              </div>
              <Link
                to="/brands"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202020] hover:text-[#202020]"
              >
                All Brands <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CAR_BRANDS.map((b) => (
              <Link
                key={b.name}
                to={`/browse?brand=${encodeURIComponent(b.name)}`}
                className="group p-5 rounded-2xl bg-[#E6E0D5]/60 border border-[#D5CEC0] hover:bg-white hover:border-[#202020] hover:shadow-md transition-all flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E6E0D5] text-[#202020] group-hover:bg-[#202020] group-hover:text-white transition-colors font-heading font-extrabold text-lg flex items-center justify-center shrink-0">
                  {b.short}
                </div>
                <div className="min-w-0">
                  <div className="font-heading font-bold text-base text-[#202020] truncate">
                    {b.name}
                  </div>
                  <div className="text-xs text-[#5E5950]">
                    {brandCounts[b.name] || 0}{' '}
                    {(brandCounts[b.name] || 0) === 1 ? 'listing' : 'listings'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Auto Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
              Built for Confidence
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
              Why Choose Auto Hub?
            </h2>
            <p className="text-sm text-[#5E5950] mt-2">
              Everything you need to discover, compare, finance, and inquire about your next car in one calm, transparent space.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_CHOOSE.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white border border-[#D5CEC0] hover:border-[#202020]/70 transition-all shadow-[0_2px_10px_rgba(41,39,34,0.03)]"
            >
              <span className="w-11 h-11 rounded-xl bg-[#E6E0D5] text-[#202020] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="font-heading font-bold text-base text-[#202020] mb-2">
                {title}
              </h3>
              <p className="text-xs text-[#5E5950] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-white border-y border-[#D5CEC0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
                Driver Stories
              </span>
              <h2 className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
                What Our Customers Say
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-[#E6E0D5] border border-[#D5CEC0] flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-[#202020] mb-3">
                    {Array.from({ length: Number(rev.rating) || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#202020] mb-2">
                    {rev.review_title}
                  </h3>
                  <p className="text-sm text-[#5E5950] leading-relaxed mb-4">
                    “{rev.review_text}”
                  </p>
                </div>
                <div className="text-xs font-semibold text-[#202020]">
                  — {rev.customer_name}
                  {rev.city ? <span className="text-[#5E5950] font-normal"> · {rev.city}</span> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-heading font-extrabold text-3xl text-[#202020] mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div
              key={item.q}
              className="rounded-2xl bg-white border border-[#D5CEC0] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left font-heading font-bold text-sm sm:text-base text-[#202020] cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#202020] shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-sm text-[#5E5950] leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-[#202020] text-white px-6 py-14 sm:px-12 text-center space-y-5">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
            Ready to Find Your Next Car?
          </h2>
          <p className="text-sm sm:text-base text-[#E6E0D5]/80 max-w-xl mx-auto">
            Browse our curated collection of reliable Toyota, Honda, Suzuki, Hyundai, Kia, Changan, MG, and Proton vehicles today.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E6E0D5] text-[#202020] text-sm font-semibold hover:bg-white transition-colors"
            >
              Explore Cars <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Compare Models
            </Link>
          </div>
        </div>
      </section>

      <QuickViewModal car={quickCar} onClose={() => setQuickCar(null)} />
    </div>
  );
}
