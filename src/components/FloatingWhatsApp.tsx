import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, UI_COPY } from '../data/content';
import { Language } from '../types';

interface FloatingWhatsAppProps {
  lang: Language;
}

export default function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const copy = UI_COPY[lang].floatingWa;

  return (
    <a
      href={buildWhatsAppLink(copy.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.label}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 min-h-[46px] sm:min-h-[48px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm shadow-[0_6px_18px_rgba(22,163,74,0.34)] transition-transform duration-150 hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
