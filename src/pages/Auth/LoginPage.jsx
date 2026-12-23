import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signIn(email, password);
      addToast('Signed in successfully!', 'success');
      navigate('/dashboard');
    } catch (err) {
      addToast(err?.message || 'Sign in failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-4">
        <h1 className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white">Sign In</h1>
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <input
          type="password"
          required
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <div className="flex justify-between text-xs text-[#486581] dark:text-[#9FB3C8]">
          <Link to="/register" className="hover:underline">Create account</Link>
          <Link to="/forgot-password" className="hover:underline">Forgot password?</Link>
        </div>
      </form>
    </div>
  );
}
