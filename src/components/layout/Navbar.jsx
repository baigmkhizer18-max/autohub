import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Car,
  ChevronDown,
  GitCompareArrows,
  Heart,
  LogOut,
  ShieldCheck,
  Store,
  User,
} from 'lucide-react';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function Navbar() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { wishlistIds } = useWishlist();
  const { compareIds } = useCompare();
  const { user, profile, isAdmin, isSeller, role, signOut } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await signOut();
    addToast('Signed out successfully.', 'success');
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#202020]/95 border-b border-[#E6E0D5]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-heading font-extrabold text-lg sm:text-xl text-[#E6E0D5] shrink-0"
        >
          <span className="p-2 rounded-xl bg-[#E6E0D5] text-[#202020]">
            <Car className="w-4 h-4 sm:w-5 sm:h-5" />
          </span>
          <span className="tracking-tight text-white">
            AUTO <span className="text-[#E6E0D5]">HUB</span>
          </span>
        </Link>

        {/* Right Actions (extra right padding reserves space for React Bits StaggeredMenu button) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pr-24">
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            title="Wishlist"
            className="relative p-2 rounded-lg text-[#E6E0D5] hover:bg-[#E6E0D5] hover:text-[#202020] transition-colors"
          >
            <Heart className="w-5 h-5" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E6E0D5] text-[#202020] text-[10px] font-bold flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/compare"
            aria-label="Compare"
            title="Compare Cars"
            className="relative p-2 rounded-lg text-[#E6E0D5] hover:bg-[#E6E0D5] hover:text-[#202020] transition-colors"
          >
            <GitCompareArrows className="w-5 h-5" />
            {compareIds.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E6E0D5] text-[#202020] text-[10px] font-bold flex items-center justify-center">
                {compareIds.length}
              </span>
            )}
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E6E0D5] text-[#202020] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Admin
            </Link>
          )}

          {!user ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-lg border border-[#E6E0D5]/35 text-xs font-semibold text-[#E6E0D5] hover:bg-[#E6E0D5]/15 transition-colors whitespace-nowrap"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 rounded-lg bg-[#E6E0D5] text-[#202020] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap"
              >
                Register
              </Link>
            </div>
          ) : (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E0D5]/30 bg-[#E6E0D5]/10 text-xs font-semibold text-[#E6E0D5] hover:bg-[#E6E0D5] hover:text-[#202020] transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[110px] truncate">
                  {profile?.full_name || user?.email?.split('@')[0] || 'Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {userMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-1.5 w-52 rounded-xl bg-[#202020] border border-[#E6E0D5]/20 shadow-xl py-1.5 z-50"
                  onMouseLeave={() => setUserMenuOpen(false)}
                >
                  <div className="px-3.5 py-2 border-b border-[#E6E0D5]/15">
                    <p className="text-xs font-semibold text-white truncate">
                      {profile?.full_name || 'Auto Hub Member'}
                    </p>
                    <p className="text-[11px] text-[#E6E0D5]/70 capitalize">{role} account</p>
                  </div>

                  <Link
                    to="/dashboard"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#E6E0D5] hover:bg-[#E6E0D5] hover:text-[#202020]"
                  >
                    <User className="w-4 h-4" /> Customer Dashboard
                  </Link>

                  {isSeller && (
                    <Link
                      to="/seller"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#E6E0D5] hover:bg-[#E6E0D5] hover:text-[#202020]"
                    >
                      <Store className="w-4 h-4" /> Seller Dashboard
                    </Link>
                  )}

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3.5 py-2 text-sm text-[#E6E0D5] hover:bg-[#E6E0D5] hover:text-[#202020]"
                    >
                      <ShieldCheck className="w-4 h-4" /> Admin Dashboard
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-red-400 hover:bg-red-500/15 text-left cursor-pointer border-t border-[#E6E0D5]/15 mt-1"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
