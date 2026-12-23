import { useState } from 'react';
import { useToast } from '../../contexts/ToastContext';

export default function ContactPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      addToast('Please fill in your name and phone number.', 'error');
      return;
    }
    addToast('Message sent! Our dealership team will contact you soon.', 'success');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mb-2">
        Contact Auto Hub
      </h1>
      <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-8">
        Have a question about a vehicle or financing? Send us a message.
      </p>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10 space-y-4">
        <input
          type="text"
          placeholder="Full Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <input
          type="tel"
          placeholder="Phone Number *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <textarea
          rows={4}
          placeholder="How can we help?"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[#F4F7FA] dark:bg-[#07111F] border border-[#D9E2EC] dark:border-white/10 text-sm"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] font-semibold"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
