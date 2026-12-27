import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  GitCompareArrows,
  Heart,
  LogOut,
  MessageSquare,
  Settings,
  ShieldCheck,
  Store,
  User,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useCompare } from '../../contexts/CompareContext';
import { useRecentlyViewed } from '../../contexts/RecentlyViewedContext';
import { useToast } from '../../contexts/ToastContext';
import { fetchCars } from '../../services/carService';
import { fetchUserInquiries } from '../../services/inquiryService';
import { CITIES } from '../../config/constants';
import CarCard from '../../components/common/CarCard';
import Button from '../../components/common/Button';

const TABS = [
  { id: 'overview', label: 'Profile', icon: User },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'recent', label: 'Recently Viewed', icon: Clock },
  { id: 'compare', label: 'Comparison', icon: GitCompareArrows },
  { id: 'inquiries', label: 'Contact History', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function CustomerDashboardPage() {
  const { user, profile, role, isAdmin, isSeller, updateProfile, updatePassword, signOut } = useAuth();
  const { wishlistIds } = useWishlist();
  const { compareIds } = useCompare();
  const { recentIds } = useRecentlyViewed();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [cars, setCars] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [profileForm, setProfileForm] = useState({
    full_name: profile?.full_name || '',
    phone: profile?.phone || '',
    city: profile?.city || 'Lahore',
  });
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCars()
      .then((res) => setCars(Array.isArray(res?.data) ? res.data : []))
      .catch(() => {});
    if (user?.email) {
      fetchUserInquiries(user.email)
        .then((data) => setInquiries(data))
        .catch(() => {});
    }
  }, [user?.email]);

  const wishlistCars = cars.filter((c) => wishlistIds.includes(c.id));
  const recentCars = (recentIds || [])
    .map((id) => cars.find((c) => c.id === id))
    .filter(Boolean);
  const compareCars = cars.filter((c) => compareIds.includes(c.id));

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(profileForm);
      addToast('Profile updated successfully!', 'success');
    } catch (err) {
      addToast(err?.message || 'Could not update profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      addToast('Password must be at least 6 characters.', 'error');
      return;
    }
    try {
      await updatePassword(newPassword);
      setNewPassword('');
      addToast('Password updated successfully!', 'success');
    } catch (err) {
      addToast(err?.message || 'Could not update password.', 'error');
    }
  };

  const handleLogout = async () => {
    await signOut();
    addToast('Signed out successfully.', 'success');
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#D5CEC0]">
        <div className="flex items-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-[#202020] text-[#E6E0D5] font-heading font-extrabold text-xl flex items-center justify-center shrink-0">
            {(profile?.full_name || user?.email || 'U').charAt(0).toUpperCase()}
          </span>
          <div>
            <h1 className="font-heading font-extrabold text-2xl text-[#202020]">
              {profile?.full_name || 'Customer Dashboard'}
            </h1>
            <p className="text-sm text-[#5E5950]">
              {user?.email} · <span className="capitalize font-medium text-[#202020]">{role}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isSeller && (
            <Link to="/seller" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E6E0D5] text-[#202020] text-xs font-semibold hover:bg-[#DDD0BC]">
              <Store className="w-4 h-4" /> Seller Dashboard
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#202020] text-white text-xs font-semibold hover:bg-[#383632]">
              <ShieldCheck className="w-4 h-4" /> Admin Panel
            </Link>
          )}
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Saved Wishlist', value: wishlistCars.length },
          { label: 'Recently Viewed', value: recentCars.length },
          { label: 'In Comparison', value: compareCars.length },
          { label: 'Inquiries Sent', value: inquiries.length },
        ].map((stat) => (
          <div key={stat.label} className="p-5 rounded-2xl bg-white border border-[#D5CEC0]">
            <div className="text-xs text-[#5E5950]">{stat.label}</div>
            <div className="font-heading font-extrabold text-3xl text-[#202020] mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === id
                ? 'bg-[#202020] text-white'
                : 'bg-white border border-[#D5CEC0] text-[#5E5950] hover:text-[#202020] hover:bg-[#E6E0D5]/50'
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <form onSubmit={handleSaveProfile} className="max-w-2xl p-6 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] space-y-5">
          <h2 className="font-heading font-bold text-xl text-[#202020]">Profile Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Full Name</label>
              <input
                type="text"
                value={profileForm.full_name}
                onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                className="input-warm px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Phone</label>
              <input
                type="tel"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                className="input-warm px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Email (read-only)</label>
              <input type="email" disabled value={user?.email || ''} className="input-warm px-3.5 py-2.5 text-sm opacity-70" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">City</label>
              <select
                value={profileForm.city}
                onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                className="input-warm px-3.5 py-2.5 text-sm"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <Button type="submit" variant="accent" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      )}

      {activeTab === 'wishlist' && (
        wishlistCars.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white border border-[#D5CEC0]">
            <p className="text-sm text-[#5E5950] mb-4">Your wishlist is currently empty.</p>
            <Link to="/browse" className="inline-block px-5 py-2.5 rounded-xl bg-[#202020] text-white text-sm font-semibold">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )
      )}

      {activeTab === 'recent' && (
        recentCars.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white border border-[#D5CEC0]">
            <p className="text-sm text-[#5E5950]">Vehicles you view will appear here automatically.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )
      )}

      {activeTab === 'compare' && (
        <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-[#202020]">
              Comparison List ({compareCars.length}/3)
            </h2>
            <Link to="/compare" className="text-sm font-semibold text-[#202020] hover:underline">
              Open Comparison Table →
            </Link>
          </div>
          {compareCars.length === 0 ? (
            <p className="text-sm text-[#5E5950]">No vehicles added for comparison yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {compareCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
          <h2 className="font-heading font-bold text-lg text-[#202020]">Contact History</h2>
          {inquiries.length === 0 ? (
            <p className="text-sm text-[#5E5950]">
              No inquiries submitted under {user?.email} yet.
            </p>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div key={inq.id} className="p-4 rounded-xl bg-[#E6E0D5] border border-[#D5CEC0]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-[#202020]">{inq.car_title || inq.inquiry_type}</span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#D5CEC0] text-[#202020]">
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E5950]">{inq.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'settings' && (
        <form onSubmit={handlePasswordChange} className="max-w-lg p-6 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] space-y-4">
          <h2 className="font-heading font-bold text-xl text-[#202020]">Account Settings</h2>
          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-1.5">New Password</label>
            <input
              type="password"
              minLength={6}
              required
              placeholder="Minimum 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="input-warm px-3.5 py-2.5 text-sm"
            />
          </div>
          <Button type="submit" variant="primary">
            Update Password
          </Button>
        </form>
      )}
    </div>
  );
}
