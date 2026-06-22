import { MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function FloatingWhatsApp() {
  const whatsappLink = `https://wa.me/${siteContent.contact.whatsapp}?text=${encodeURIComponent(siteContent.contact.whatsappMessage)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 lg:bottom-8 lg:left-8 lg:right-auto z-40 flex items-center justify-center w-14 h-14 bg-accent text-white rounded-full shadow-2xl hover:bg-accent-dark hover:scale-110 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="group-hover:scale-110 transition-transform" />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-dark rounded-full animate-ping"></span>
    </a>
  );
}
