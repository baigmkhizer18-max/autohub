import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Car,
  ChevronDown,
  GitCompareArrows,
  Heart,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useAuth } from '../../contexts/AuthContext';

const CATEGORIES = [
  { label: 'All Vehicles', to: '/browse' },
  { label: 'Everyday Sedans', to: '/browse?category=Everyday' },
  { label: 'Family SUVs', to: '/browse?category=SUV' },
  { label: 'Luxury & Executive', to: '/browse?category=Luxury' },
  { label: 'Hybrid & Electric', to: '/browse?fuel=Hybrid' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();
  const { wishlistIds } = useWishlist();
  const { compareIds } = useCompare();
  const { user, isAdmin } = useAuth();

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#0B2545] text-white dark:bg-[#D9E2EC] dark:text-[#0B2545]'
        : 'text-[#172B40] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/40 dark:hover:bg-white/10'
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-[#07111F]/90 border-b border-[#D9E2EC]/70 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-heading font-extrabold text-xl text-[#0B2545] dark:text-white">
          <span className="p-2 rounded-xl bg-[#0B2545] text-[#D9E2EC] dark:bg-[#D9E2EC] dark:text-[#0B2545]">
            <Car className="w-5 h-5" />
          </span>
          <span>AUTO HUB</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <div
            className="relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-[#172B40] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/40 dark:hover:bg-white/10 transition-colors"
            >
              Inventory <ChevronDown className="w-4 h-4" />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full pt-1 w-56">
                <div className="rounded-xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 shadow-xl py-1.5">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.label}
                      to={c.to}
                      onClick={() => setCatOpen(false)}
                      className="block px-4 py-2 text-sm text-[#172B40] dark:text-[#D9E2EC] hover:bg-[#F4F7FA] dark:hover:bg-white/10"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <NavLink to="/showroom" className={linkClass}>
            Holo Showroom
          </NavLink>
          <NavLink to="/brands" className={linkClass}>
            Brands
          </NavLink>
          <NavLink to="/financing" className={linkClass}>
            Financing
          </NavLink>
          <NavLink to="/sell-your-car" className={linkClass}>
            Sell Car
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 rounded-lg text-[#0B2545] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/40 dark:hover:bg-white/10"
          >
            <Heart className="w-5 h-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] text-[10px] font-bold flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/compare"
            aria-label="Compare"
            className="relative p-2 rounded-lg text-[#0B2545] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/40 dark:hover:bg-white/10"
          >
            <GitCompareArrows className="w-5 h-5" />
            {compareIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] text-[10px] font-bold flex items-center justify-center">
                {compareIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-[#0B2545] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/40 dark:hover:bg-white/10"
          >
            {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {isAdmin && (
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2545] text-white dark:bg-[#D9E2EC] dark:text-[#0B2545] text-xs font-semibold"
            >
              <ShieldCheck className="w-4 h-4" /> Admin
            </Link>
          )}

          <Link
            to={user ? '/dashboard' : '/login'}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D9E2EC] dark:border-white/15 text-xs font-semibold text-[#0B2545] dark:text-[#D9E2EC] hover:bg-[#D9E2EC]/30"
          >
            <User className="w-4 h-4" /> {user ? 'Account' : 'Sign In'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg text-[#0B2545] dark:text-[#D9E2EC]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D9E2EC] dark:border-white/10 bg-white dark:bg-[#07111F] px-4 py-4 space-y-1">
          {[
            { label: 'Home', to: '/' },
            { label: 'Browse Cars', to: '/browse' },
            { label: 'Holo Showroom', to: '/showroom' },
            { label: 'Brands', to: '/brands' },
            { label: 'Financing & EMI', to: '/financing' },
            { label: 'Sell Your Car', to: '/sell-your-car' },
            { label: 'About', to: '/about' },
            { label: 'Contact', to: '/contact' },
            { label: user ? 'Dashboard' : 'Sign In', to: user ? '/dashboard' : '/login' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#172B40] dark:text-[#D9E2EC] hover:bg-[#F4F7FA] dark:hover:bg-white/10"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
