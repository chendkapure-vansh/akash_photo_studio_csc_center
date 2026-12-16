import { BadgeCheck, Menu, Phone } from 'lucide-react';
import { SHOP_CONTACT, STUDIO_ASSETS, UI_COPY } from '../data/content';
import { Language, ServiceCategoryId } from '../types';

interface HeaderProps {
  lang: Language;
  onSetLanguage: (lang: Language) => void;
  onOpenMobileDrawer: () => void;
  onJumpToService: (categoryId: ServiceCategoryId) => void;
}

export default function Header({
  lang,
  onSetLanguage,
  onOpenMobileDrawer,
  onJumpToService,
}: HeaderProps) {
  const copy = UI_COPY[lang].header;
  const mobileSubtitle =
    lang === 'mr' ? 'कॉमन सर्व्हिस सेंटर • अमरावती' : 'CSC Center • Amravati';

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E8F0FE] shadow-[0_2px_12px_rgba(26,111,212,0.06)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Shop Logo + Brand Name + Subtitle + Verified CSC Badge */}
        <a href="#top" className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 lg:flex-initial group">
          <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-[10px] overflow-hidden border border-[#DCEBFF] bg-white shadow-[0_1px_4px_rgba(26,43,74,0.1)] shrink-0">
            <img
              src={STUDIO_ASSETS.brandMark}
              alt={copy.brand}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[0.75rem] min-[390px]:text-[0.86rem] sm:text-[1.04rem] xl:text-[1.1rem] font-extrabold tracking-tight text-[#1A2B4A] group-hover:text-[#1A6FD4] transition-colors leading-tight whitespace-nowrap truncate">
                {copy.brand}
              </span>
              <span className="hidden xl:inline-flex items-center gap-1 text-[0.68rem] font-bold uppercase tracking-[0.04em] text-[#1A6FD4] bg-[#E8F4FF] border border-[#C8E0FF] rounded-[8px] px-2 py-0.5 whitespace-nowrap shrink-0">
                <BadgeCheck className="w-3.5 h-3.5 text-[#1A6FD4] shrink-0" aria-hidden="true" />
                {copy.verifiedBadge}
              </span>
            </div>
            <p className="text-[10.5px] min-[390px]:text-[11px] sm:text-xs text-[#475569] leading-tight truncate mt-0.5">
              <span className="sm:hidden">{mobileSubtitle}</span>
              <span className="hidden sm:inline">{copy.subtitle}</span>
            </p>
          </div>
        </a>

        {/* Center: Direct shortcuts into the Services Workspace + Location */}
        <nav
          aria-label={lang === 'mr' ? 'मुख्य नेव्हिगेशन' : 'Primary navigation'}
          className="hidden lg:flex items-center lg:gap-4 xl:gap-6 text-sm font-bold text-[#1A2B4A] shrink-0"
        >
          <button
            type="button"
            onClick={() => onJumpToService('csc')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A6FD4] transition-colors cursor-pointer"
          >
            {copy.nav.csc}
          </button>
          <button
            type="button"
            onClick={() => onJumpToService('photography')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A6FD4] transition-colors cursor-pointer"
          >
            {copy.nav.photo}
          </button>
          <button
            type="button"
            onClick={() => onJumpToService('gifts')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A6FD4] transition-colors cursor-pointer"
          >
            {copy.nav.gifts}
          </button>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 py-1 hover:text-[#1A6FD4] transition-colors"
          >
            {copy.nav.location}
          </a>
        </nav>

        {/* Right: Segmented Marathi / English Toggle + Call CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="group"
            aria-label={lang === 'mr' ? 'भाषा निवडा' : 'Select language'}
            className="inline-flex items-center p-0.5 rounded-[10px] bg-[#E8F4FF] border border-[#C8E0FF] shrink-0"
          >
            <button
              type="button"
              onClick={() => onSetLanguage('mr')}
              aria-pressed={lang === 'mr'}
              className={`min-h-[32px] sm:min-h-[34px] px-2 sm:px-2.5 py-1 rounded-[7px] text-[11px] sm:text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'mr'
                  ? 'bg-[#1A6FD4] text-white shadow-xs'
                  : 'text-[#1A6FD4] hover:bg-[#D8ECFF]'
              }`}
            >
              मराठी
            </button>
            <button
              type="button"
              onClick={() => onSetLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] sm:min-h-[34px] px-2 sm:px-2.5 py-1 rounded-[7px] text-[11px] sm:text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#1A6FD4] text-white shadow-xs'
                  : 'text-[#1A6FD4] hover:bg-[#D8ECFF]'
              }`}
            >
              <span className="sm:hidden">EN</span>
              <span className="hidden sm:inline">English</span>
            </button>
          </div>

          <a
            href={SHOP_CONTACT.callHref}
            aria-label={copy.callBtn}
            className="inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap w-9 h-9 sm:w-auto sm:min-h-[38px] sm:px-3.5 rounded-[10px] bg-[#FF6B1A] hover:bg-[#E55A0E] text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <Phone className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.callBtn}</span>
          </a>

          <button
            type="button"
            onClick={onOpenMobileDrawer}
            aria-label={copy.menuAria}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-[#F0F6FF] hover:bg-[#E8F4FF] text-[#1A2B4A] border border-[#C8E0FF] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
