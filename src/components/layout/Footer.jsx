import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Car, Mail, MapPin, Phone } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [email, setEmail] = useState('');
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return;
    }
    addToast('Subscribed to Auto Hub inventory alerts!', 'success');
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#202020] text-[#E6E0D5] border-t border-[#E6E0D5]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2.5 font-heading font-extrabold text-xl text-white mb-3">
            <span className="p-2 rounded-xl bg-[#E6E0D5] text-[#202020]">
              <Car className="w-5 h-5" />
            </span>
            AUTO HUB
          </Link>
          <p className="text-sm text-[#E6E0D5]/75 leading-relaxed">
            Your trusted destination for popular Pakistani-market sedans, hatchbacks, hybrids, and family SUVs with transparent sample pricing and easy comparison tools.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm text-[#E6E0D5]/75">
            <li><Link to="/browse" className="hover:text-white transition-colors">Browse Cars</Link></li>
            <li><Link to="/brands" className="hover:text-white transition-colors">Popular Brands</Link></li>
            <li><Link to="/compare" className="hover:text-white transition-colors">Compare Cars</Link></li>
            <li><Link to="/financing" className="hover:text-white transition-colors">EMI Calculator</Link></li>
            <li><Link to="/sell-your-car" className="hover:text-white transition-colors">Sell Your Car</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">
            Contact Us
          </h3>
          <ul className="space-y-2.5 text-sm text-[#E6E0D5]/75">
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#E6E0D5] shrink-0" /> Main Boulevard, Gulberg III, Lahore
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#E6E0D5] shrink-0" /> +92 300 1234567
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#E6E0D5] shrink-0" /> sales@autohub.pk
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wider">
            Inventory Alerts
          </h3>
          <p className="text-xs text-[#E6E0D5]/70 mb-3">
            Receive updates when newly inspected vehicles arrive.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-white/10 border border-[#E6E0D5]/20 text-sm text-white placeholder:text-[#E6E0D5]/50 focus:outline-none focus:border-[#E6E0D5]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#E6E0D5] text-[#202020] text-sm font-semibold hover:bg-white transition-colors cursor-pointer shrink-0"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-[#E6E0D5]/15 py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E6E0D5]/70">
        <span>© {CURRENT_YEAR} Auto Hub. All rights reserved. Sample prices shown for demonstration.</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E6E0D5]/15 hover:bg-[#E6E0D5] hover:text-[#202020] text-[#E6E0D5] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" /> Back to Top
        </button>
      </div>
    </footer>
  );
}
