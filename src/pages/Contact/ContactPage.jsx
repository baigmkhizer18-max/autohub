import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import { submitInquiry } from '../../services/inquiryService';
import { buildWhatsAppUrl } from '../../utils/formatters';
import { DEFAULT_EMAIL, DEFAULT_PHONE, DEFAULT_WHATSAPP } from '../../config/constants';

export default function ContactPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      addToast('Please fill in your name, phone number, and message.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await submitInquiry({
        customer_name: form.name,
        email: form.email,
        phone: form.phone,
        inquiry_type: form.subject,
        message: form.message,
      });
      addToast('Message sent successfully! Our team will contact you shortly.', 'success');
      setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    } catch (err) {
      addToast(err?.message || 'Could not send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const waUrl = buildWhatsAppUrl(
    DEFAULT_WHATSAPP,
    'Hello Auto Hub! I have a question regarding your vehicles.'
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
          Get in Touch
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#202020] mt-1">
          Contact Auto Hub
        </h1>
        <p className="text-sm sm:text-base text-[#5E5950] mt-2">
          Questions about a vehicle, installment estimate, or selling your car? Reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-white border border-[#D5CEC0] space-y-5">
            <h2 className="font-heading font-bold text-lg text-[#202020]">
              Dealership Information
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-xl bg-[#E6E0D5] text-[#202020]">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-semibold text-[#202020]">Showroom Address</div>
                  <div className="text-[#5E5950]">Main Boulevard, Gulberg III, Lahore, Pakistan</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-xl bg-[#E6E0D5] text-[#202020]">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-semibold text-[#202020]">Phone</div>
                  <a href={`tel:${DEFAULT_PHONE}`} className="text-[#5E5950] hover:text-[#202020]">
                    {DEFAULT_PHONE}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-xl bg-[#E6E0D5] text-[#202020]">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-semibold text-[#202020]">Email</div>
                  <a href={`mailto:${DEFAULT_EMAIL}`} className="text-[#5E5950] hover:text-[#202020]">
                    {DEFAULT_EMAIL}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-xl bg-[#E6E0D5] text-[#202020]">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-semibold text-[#202020]">Hours</div>
                  <div className="text-[#5E5950]">Monday – Saturday, 10:00 AM – 8:00 PM</div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#D5CEC0] flex flex-col sm:flex-row gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632]"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
              <a
                href={`mailto:${DEFAULT_EMAIL}`}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#D5CEC0] text-[#202020] text-sm font-semibold hover:bg-[#E6E0D5]"
              >
                <Mail className="w-4 h-4" /> Send Email
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-[#D5CEC0] space-y-4"
        >
          <h2 className="font-heading font-bold text-lg text-[#202020]">
            Send a Message
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-warm px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="+92 300 0000000"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-warm px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-warm px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#202020] mb-1.5">Topic</label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="input-warm px-4 py-3 text-sm"
              >
                <option>General Inquiry</option>
                <option>Buying a Vehicle</option>
                <option>Selling a Vehicle</option>
                <option>Financing &amp; EMI</option>
                <option>Test Drive Request</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#202020] mb-1.5">Message *</label>
            <textarea
              rows={5}
              required
              placeholder="How can we help you?"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-warm px-4 py-3 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632] transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
