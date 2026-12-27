import { Link } from 'react-router-dom';
import { ArrowRight, Award, BadgeCheck, Car, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
            About Auto Hub
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202020] leading-tight">
            A Smarter, Calmer Way to Buy &amp; Sell Cars in Pakistan.
          </h1>
          <p className="text-base text-[#5E5950] leading-relaxed">
            Auto Hub was built around everyday drivers and families seeking dependable vehicles without inflated listings or confusing processes. From Suzuki Alto hatchbacks to Toyota Corolla sedans, Honda Civics, hybrids, and family SUVs, every listing focuses on clarity and real-world practicality.
          </p>
          <p className="text-sm text-[#5E5950] leading-relaxed">
            Please note that vehicle prices shown across our demonstration catalog are realistic sample estimates in PKR and should be verified directly with the seller or dealership team.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632]"
            >
              Explore Cars <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#D5CEC0] text-[#202020] text-sm font-semibold hover:bg-[#E6E0D5]/50"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-3xl overflow-hidden border border-[#D5CEC0] bg-white shadow-sm aspect-[4/3]">
            <img
              src="/cars/honda-civic-oriel.jpg"
              alt="Auto Hub showroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: ShieldCheck, title: 'Verified Information', desc: 'Detailed specifications, mileage, city, and condition notes.' },
          { icon: BadgeCheck, title: 'Practical Inventory', desc: 'Focused exclusively on popular Pakistani-market cars.' },
          { icon: HeartHandshake, title: 'Buyer & Seller Tools', desc: 'Side-by-side comparison, EMI estimator, and direct inquiry.' },
          { icon: Award, title: 'Modern Experience', desc: 'Fast, responsive interface designed for clarity on any device.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="p-6 rounded-2xl bg-white border border-[#D5CEC0]">
            <span className="w-11 h-11 rounded-xl bg-[#E6E0D5] text-[#202020] flex items-center justify-center mb-4">
              <Icon className="w-5 h-5" />
            </span>
            <h2 className="font-heading font-bold text-base text-[#202020] mb-1.5">{title}</h2>
            <p className="text-xs text-[#5E5950] leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-[#202020] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="p-3.5 rounded-2xl bg-[#202020] text-white shrink-0">
            <Car className="w-7 h-7" />
          </span>
          <div>
            <h2 className="font-heading font-bold text-2xl text-white">Have a car to sell?</h2>
            <p className="text-sm text-[#E6E0D5]/80">
              Submit your listing in minutes and reach genuine buyers.
            </p>
          </div>
        </div>
        <Link
          to="/sell-your-car"
          className="px-6 py-3 rounded-xl bg-white text-[#202020] text-sm font-semibold hover:bg-[#E6E0D5] shrink-0"
        >
          Sell Your Car
        </Link>
      </div>
    </div>
  );
}
