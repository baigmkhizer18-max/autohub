import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Store, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { CITIES } from '../../config/constants';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [role, setRole] = useState('customer');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { signUp } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      addToast('Password must be at least 6 characters.', 'error');
      return;
    }
    if (password !== confirmPassword) {
      addToast('Passwords do not match.', 'error');
      return;
    }
    setLoading(true);
    try {
      await signUp({ email, password, fullName, phone, role, city });
      addToast('Account created successfully! Welcome to Auto Hub.', 'success');
      navigate(role === 'seller' ? '/seller' : '/dashboard');
    } catch (err) {
      addToast(err?.message || 'Registration failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <form
        onSubmit={handleSubmit}
        className="p-7 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] shadow-sm space-y-4"
      >
        <div className="text-center space-y-1.5 mb-2">
          <span className="w-12 h-12 mx-auto rounded-2xl bg-[#202020] text-[#E6E0D5] flex items-center justify-center mb-3">
            <Car className="w-6 h-6" />
          </span>
          <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Create Account</h1>
          <p className="text-xs text-[#5E5950]">Join Auto Hub as a buyer or seller</p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              role === 'customer'
                ? 'bg-[#202020] border-[#202020] text-white'
                : 'bg-[#F4F1EC] border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]'
            }`}
          >
            <User className="w-4 h-4" /> Customer
          </button>
          <button
            type="button"
            onClick={() => setRole('seller')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              role === 'seller'
                ? 'bg-[#202020] border-[#202020] text-white'
                : 'bg-[#F4F1EC] border-[#D5CEC0] text-[#202020] hover:bg-[#E6E0D5]'
            }`}
          >
            <Store className="w-4 h-4" /> Seller
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202020] mb-1">Full Name *</label>
          <input
            type="text"
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="input-warm px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202020] mb-1">Email Address *</label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-warm px-4 py-2.5 text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-1">Phone</label>
            <input
              type="tel"
              placeholder="+92 300..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-warm px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-1">City</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="input-warm px-3 py-2.5 text-sm"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202020] mb-1">Password *</label>
          <input
            type="password"
            required
            minLength={6}
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-warm px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202020] mb-1">Confirm Password *</label>
          <input
            type="password"
            required
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="input-warm px-4 py-2.5 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </button>

        <div className="text-xs text-center text-[#5E5950]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#202020] font-semibold hover:text-[#202020]">
            Sign In
          </Link>
        </div>
      </form>
    </div>
  );
}
