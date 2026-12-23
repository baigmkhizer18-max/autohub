import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Car, Mail, MapPin, Phone } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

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
    <footer className="bg-[#0B2545] text-[#D9E2EC] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 font-heading font-extrabold text-xl text-white mb-3">
            <Car className="w-6 h-6 text-[#D9E2EC]" />
            AUTO HUB
          </div>
          <p className="text-sm text-[#D9E2EC]/80 leading-relaxed">
            Premium inspected sedans, SUVs, and executive imports with transparent pricing and instant financing tools.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-3">Explore</h3>
          <ul className="space-y-2 text-sm text-[#D9E2EC]/80">
            <li><Link to="/browse" className="hover:text-white">All Vehicles</Link></li>
            <li><Link to="/showroom" className="hover:text-white">Holo Showroom</Link></li>
            <li><Link to="/brands" className="hover:text-white">Brands</Link></li>
            <li><Link to="/financing" className="hover:text-white">EMI Calculator</Link></li>
            <li><Link to="/compare" className="hover:text-white">Compare Cars</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm text-[#D9E2EC]/80">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Main Boulevard, Lahore</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +92 300 1234567</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> sales@autohub.pk</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-3">Inventory Alerts</h3>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-[#D9E2EC]/60 focus:outline-none focus:border-[#D9E2EC]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#D9E2EC] text-[#0B2545] text-sm font-semibold hover:bg-white transition"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between text-xs text-[#D9E2EC]/70">
        <span>© {new Date().getFullYear()} Auto Hub. All rights reserved.</span>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
        >
          <ArrowUp className="w-3.5 h-3.5" /> Back to Top
        </button>
      </div>
    </footer>
  );
}
