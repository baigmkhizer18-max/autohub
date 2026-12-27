import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Car, ShieldCheck, Store, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, isSupabaseConfigured } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await signIn({ email, password });
      const userRole = res?.user?.role || res?.user?.user_metadata?.role || 'customer';
      addToast('Signed in successfully!', 'success');
      const from = location.state?.from?.pathname;
      if (from) {
        navigate(from, { replace: true });
      } else if (userRole === 'admin') {
        navigate('/admin');
      } else if (userRole === 'seller') {
        navigate('/seller');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      addToast(err?.message || 'Sign in failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 space-y-6">
      <form
        onSubmit={handleLogin}
        className="p-7 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] shadow-sm space-y-5"
      >
        <div className="text-center space-y-1.5">
          <span className="w-12 h-12 mx-auto rounded-2xl bg-[#202020] text-[#E6E0D5] flex items-center justify-center mb-3">
            <Car className="w-6 h-6" />
          </span>
          <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Sign In</h1>
          <p className="text-xs text-[#5E5950]">Access your Auto Hub account dashboard</p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202020] mb-1.5">Email Address</label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-warm px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202020] mb-1.5">Password</label>
          <input
            type="password"
            required
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-warm px-4 py-3 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className="flex justify-between text-xs text-[#5E5950] pt-1">
          <Link to="/register" className="hover:text-[#202020] font-medium">
            Create an account
          </Link>
          <Link to="/forgot-password" className="hover:text-[#202020]">
            Forgot password?
          </Link>
        </div>
      </form>

      {!isSupabaseConfigured && (
        <div className="p-5 rounded-2xl bg-[#E6E0D5]/50 border border-[#D5CEC0] space-y-3">
          <p className="text-xs font-semibold text-[#202020] uppercase tracking-wider">
            Quick Demo Accounts
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => fillDemo('admin@autohub.pk', 'Admin@123')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-white border border-[#D5CEC0] hover:border-[#202020] text-[11px] font-semibold text-[#202020] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#202020]" />
              Admin
            </button>
            <button
              type="button"
              onClick={() => fillDemo('seller@autohub.pk', 'Seller@123')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-white border border-[#D5CEC0] hover:border-[#202020] text-[11px] font-semibold text-[#202020] cursor-pointer"
            >
              <Store className="w-4 h-4 text-[#202020]" />
              Seller
            </button>
            <button
              type="button"
              onClick={() => fillDemo('customer@autohub.pk', 'Customer@123')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-xl bg-white border border-[#D5CEC0] hover:border-[#202020] text-[11px] font-semibold text-[#202020] cursor-pointer"
            >
              <User className="w-4 h-4 text-[#202020]" />
              Customer
            </button>
          </div>
          <p className="text-[11px] text-[#5E5950]">
            Click a role above to autofill demo credentials, then press Sign In.
          </p>
        </div>
      )}
    </div>
  );
}
