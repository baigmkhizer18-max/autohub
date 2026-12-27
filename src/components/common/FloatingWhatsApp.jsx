import { MessageCircle } from 'lucide-react';
import { useSettings } from '../../contexts/SettingsContext';
import { DEFAULT_WHATSAPP } from '../../config/constants';

export default function FloatingWhatsApp() {
  const { settings } = useSettings();
  const phone = (settings?.whatsapp_number || DEFAULT_WHATSAPP).replace(/\D/g, '');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(
    'Hello Auto Hub! I would like to inquire about your vehicles.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#202020] text-[#E6E0D5] px-4 py-3 shadow-lg hover:bg-[#E6E0D5] hover:text-[#202020] hover:-translate-y-0.5 transition-all duration-200 border border-[#E6E0D5]/25"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
    </a>
  );
}
