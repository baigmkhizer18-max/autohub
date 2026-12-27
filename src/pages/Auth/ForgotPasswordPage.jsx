import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { resetPasswordForEmail } = useAuth();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPasswordForEmail(email);
      setSent(true);
      addToast('Password reset instructions prepared.', 'success');
    } catch (err) {
      addToast(err?.message || 'Could not process request.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white border border-[#D5CEC0] shadow-sm space-y-4">
        <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Reset Password</h1>
        <p className="text-xs text-[#5E5950]">
          Enter your email address and we will send password reset instructions.
        </p>
        {sent ? (
          <div className="p-4 rounded-xl bg-[#E6E0D5] border border-[#D5CEC0] text-sm text-[#202020]">
            If an account exists for <strong>{email}</strong>, reset instructions have been sent.
          </div>
        ) : (
          <>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-warm px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] cursor-pointer"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </>
        )}
        <div className="text-xs text-center text-[#5E5950]">
          <Link to="/login" className="hover:text-[#202020]">← Back to Sign In</Link>
        </div>
      </form>
    </div>
  );
}
