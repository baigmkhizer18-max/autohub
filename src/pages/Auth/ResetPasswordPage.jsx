import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const { updatePassword } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePassword(password);
      addToast('Password updated successfully!', 'success');
      navigate('/login');
    } catch (err) {
      addToast(err?.message || 'Failed to update password.', 'error');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-4">
        <h1 className="font-heading font-extrabold text-2xl text-[#0B2545] dark:text-white">Set New Password</h1>
        <input
          type="password"
          required
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <button type="submit" className="w-full py-3 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold">
          Update Password
        </button>
      </form>
    </div>
  );
}
