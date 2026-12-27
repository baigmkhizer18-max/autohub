import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { updatePassword } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      addToast('Password must be at least 6 characters.', 'error');
      return;
    }
    setLoading(true);
    try {
      await updatePassword(password);
      addToast('Password updated! You can now sign in.', 'success');
      navigate('/login');
    } catch (err) {
      addToast(err?.message || 'Could not update password.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white border border-[#D5CEC0] shadow-sm space-y-4">
        <h1 className="font-heading font-extrabold text-2xl text-[#202020]">Set New Password</h1>
        <input
          type="password"
          required
          minLength={6}
          placeholder="New password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-warm px-4 py-3 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] cursor-pointer"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}
