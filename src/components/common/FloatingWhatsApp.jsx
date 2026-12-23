import { MessageCircle } from 'lucide-react';
import { useSettings } from '../../contexts/SettingsContext';

export default function FloatingWhatsApp() {
  const { settings } = useSettings();
  const phone = (settings?.whatsapp_number || '923001234567').replace(/\D/g, '');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(
    'Hello Auto Hub! I would like to inquire about your vehicles.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#0B2545] dark:bg-[#D9E2EC] text-white dark:text-[#0B2545] px-4 py-3 shadow-lg hover:scale-105 transition-transform border border-[#D9E2EC]/30"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
    </a>
  );
}
