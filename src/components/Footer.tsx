import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, SHOP_CONTACT, UI_COPY } from '../data/content';
import { Language, ServiceCategoryId } from '../types';

interface FooterProps {
  lang: Language;
  onJumpToService: (categoryId: ServiceCategoryId, subItemId?: string) => void;
}

export default function Footer({ lang, onJumpToService }: FooterProps) {
  const copy = UI_COPY[lang].footer;
  const waHref = buildWhatsAppLink(UI_COPY[lang].floatingWa.message);

  return (
    <footer className="bg-[#FFFFFF] text-[#1A2B4A] border-t border-[#E8F0FE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-[64px]">
        {/* Simple 3-Column Footer (Wireframe v2 Section 09) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E8F0FE]">
          {/* Col 1: About */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-[1.1rem] font-extrabold text-[#1A6FD4]">
              {copy.brand}
            </p>
            <p className="text-[0.95rem] text-[#475569] leading-[1.7] max-w-sm">
              {copy.about}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SHOP_CONTACT.callHref}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-[10px] bg-[#FF6B1A] hover:bg-[#E55A0E] text-white text-xs font-bold transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.phoneBtn}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.waBtn}</span>
              </a>
              <a
                href={SHOP_CONTACT.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-[10px] bg-[#ECFDF5] hover:bg-[#16A34A] text-[#15803D] hover:text-white border border-[#BBF7D0] hover:border-[#16A34A] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <span>{copy.waGroupBtn}</span>
              </a>
            </div>
          </div>

          {/* Col 2: CSC Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4]">
              {copy.cscHeading}
            </h3>
            <ul className="space-y-2 text-[0.95rem] leading-[1.7] text-[#475569]">
              {copy.cscLinks.map((link) => (
                <li key={link.subItemId}>
                  <button
                    type="button"
                    onClick={() => onJumpToService('csc', link.subItemId)}
                    className="hover:text-[#1A6FD4] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Studio & Gift Links */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4]">
              {copy.studioHeading}
            </h3>
            <ul className="space-y-2 text-[0.95rem] leading-[1.7] text-[#475569]">
              {copy.studioLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToService(link.categoryId ?? 'photography', 'all')
                    }
                    className="hover:text-[#1A6FD4] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#475569]">
          <p>{copy.copyright}</p>
          <p>{copy.madeFor}</p>
        </div>
      </div>
    </footer>
  );
}
