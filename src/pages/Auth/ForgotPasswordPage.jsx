import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const { resetPassword } = useAuth();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await resetPassword(email);
      addToast('Password reset link sent to your email.', 'success');
    } catch (err) {
      addToast(err?.message || 'Could not send reset link.', 'error');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-4">
        <h1 className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white">Reset Password</h1>
        <input
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <button type="submit" className="w-full py-3 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold">
          Send Reset Link
        </button>
        <div className="text-xs text-center">
          <Link to="/login" className="underline">Back to Sign In</Link>
        </div>
      </form>
    </div>
  );
}
