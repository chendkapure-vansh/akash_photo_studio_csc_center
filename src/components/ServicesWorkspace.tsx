import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  Camera,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  FileBadge,
  FileText,
  Gift,
  HeartPulse,
  IdCard,
  Landmark,
  MessageCircle,
  Phone,
  Printer,
  Share2,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Truck,
  Video,
  Wallet,
  X,
} from 'lucide-react';
import {
  buildServiceShareLink,
  buildWhatsAppLink,
  IMPORTANT_DOCUMENTS,
  SERVICE_CATEGORIES,
  SHOP_CONTACT,
  STUDIO_ASSETS,
  UI_COPY,
} from '../data/content';
import {
  CscIconKind,
  Language,
  PromiseItem,
  ServiceCategoryId,
} from '../types';
import { DocumentMiniGraphic, ServiceCardVisual } from './ServiceCardVisual';

interface ServicesWorkspaceProps {
  lang: Language;
  activeCategoryId: ServiceCategoryId;
  activeSubItemId: string;
  highlightedServiceId?: string | null;
  mobileDrawerOpen: boolean;
  onSetLanguage: (lang: Language) => void;
  onSelectCategory: (categoryId: ServiceCategoryId, subItemId?: string) => void;
  onSelectSubItem: (subItemId: string) => void;
  onCloseMobileDrawer: () => void;
}

const CATEGORY_ICONS: Record<ServiceCategoryId, typeof Landmark> = {
  csc: Landmark,
  photography: Camera,
  videography: Video,
  gifts: Gift,
  printing: Printer,
  editing: Sparkles,
  pvc: CreditCard,
};

const CSC_CARD_ICONS: Record<CscIconKind, typeof Landmark> = {
  ladki: Landmark,
  id: IdCard,
  card: CreditCard,
  health: HeartPulse,
  farmer: Sprout,
  cert: FileBadge,
  rto: Car,
  bank: Wallet,
};

const PROMISE_ICONS: Record<PromiseItem['icon'], typeof Star> = {
  star: Star,
  shield: ShieldCheck,
  truck: Truck,
  gift: Gift,
  video: Video,
  check: CheckCircle2,
  sparkles: Sparkles,
  clock: Clock,
};

const CSC_INITIAL_LIMIT = 6;

/**
 * 4 brand-derived light pastel tints mapped directly to our core palette:
 * Primary Blue (#1A6FD4), Call Orange (#FF6B1A), WhatsApp Green (#16A34A), and Navy (#1A2B4A).
 * Applied strictly to expanded sub-item rows and repeats cleanly every 4 rows (index % 4).
 */
const FOUR_ROW_TINTS = [
  {
    row: 'bg-[#E8F2FF] border-[#C6DFFF] hover:bg-[#DCEBFF]',
    subActive: 'bg-[#D2E6FF] border-[#1A6FD4] text-[#1A2B4A] ring-1 ring-[#1A6FD4]/25',
    dot: 'bg-[#1A6FD4]',
  },
  {
    row: 'bg-[#FFF3E6] border-[#FDD8B5] hover:bg-[#FFE8D1]',
    subActive: 'bg-[#FFE0C2] border-[#FF6B1A] text-[#1A2B4A] ring-1 ring-[#FF6B1A]/25',
    dot: 'bg-[#FF6B1A]',
  },
  {
    row: 'bg-[#E8F9EF] border-[#BBEBD0] hover:bg-[#D9F4E5]',
    subActive: 'bg-[#CCF0DC] border-[#16A34A] text-[#1A2B4A] ring-1 ring-[#16A34A]/25',
    dot: 'bg-[#16A34A]',
  },
  {
    row: 'bg-[#EEF2F9] border-[#CBD7EA] hover:bg-[#E2E9F5]',
    subActive: 'bg-[#D7E1F2] border-[#1A2B4A] text-[#1A2B4A] ring-1 ring-[#1A2B4A]/25',
    dot: 'bg-[#1A2B4A]',
  },
] as const;

export default function ServicesWorkspace({
  lang,
  activeCategoryId,
  activeSubItemId,
  highlightedServiceId,
  mobileDrawerOpen,
  onSetLanguage,
  onSelectCategory,
  onSelectSubItem,
  onCloseMobileDrawer,
}: ServicesWorkspaceProps) {
  const [expandedDocsMap, setExpandedDocsMap] = useState<Record<string, boolean>>({
    'csc-ladki-bahin': true,
  });
  const [showAllCsc, setShowAllCsc] = useState(false);

  // If a user or owner opens a deep link to a specific card, expand its list & docs and scroll to it
  useEffect(() => {
    if (!highlightedServiceId) return;
    if (activeCategoryId === 'csc') {
      setShowAllCsc(true);
      setExpandedDocsMap((prev) => ({
        ...prev,
        [highlightedServiceId]: true,
      }));
    }
    const timer = window.setTimeout(() => {
      document
        .getElementById(`service-${highlightedServiceId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedServiceId, activeCategoryId, activeSubItemId]);

  const copy = UI_COPY[lang].workspace;
  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    SERVICE_CATEGORIES[0];

  const activeSubItem =
    activeCategory.subItems.find((sub) => sub.id === activeSubItemId) ??
    activeCategory.subItems[0];

  const isDocumentsOnlyView =
    activeCategory.id === 'csc' && activeSubItemId === 'documents-guide';

  const filteredCards =
    activeSubItemId === 'all'
      ? activeCategory.cards
      : activeCategory.cards.filter((card) => card.subItemId === activeSubItemId);

  // For CSC "All" view, show top 6 most-requested schemes first to avoid overwhelming mobile scroll
  const shouldTruncateCsc =
    activeCategory.id === 'csc' &&
    activeSubItemId === 'all' &&
    !showAllCsc &&
    filteredCards.length > CSC_INITIAL_LIMIT;

  const visibleCards = shouldTruncateCsc
    ? filteredCards.slice(0, CSC_INITIAL_LIMIT)
    : filteredCards;

  const toggleCardDocs = (cardId: string) => {
    setExpandedDocsMap((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobileDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen, onCloseMobileDrawer]);

  const docsWaInquiry =
    lang === 'mr'
      ? 'नमस्कार आकाश CSC सेंटर, अमरावती! मला शासकीय योजनेसाठी लागणाऱ्या कागदपत्रांबद्दल चौकशी करायची आहे.'
      : 'Hello Akash CSC Center, Amravati! I would like to confirm the required documents before visiting.';

  const handleMobileDrawerPick = (categoryId: ServiceCategoryId, subItemId = 'all') => {
    onSelectCategory(categoryId, subItemId);
    onCloseMobileDrawer();
    document.getElementById('services-hub')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services-hub"
      className="py-10 sm:py-16 bg-[#F0F6FF] border-b border-[#E8F0FE] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Clean Section Heading */}
        <div className="max-w-2xl mb-6 sm:mb-8">
          <h2 className="text-[1.75rem] sm:text-[2rem] font-extrabold text-[#1A2B4A] leading-tight tracking-tight mb-1.5">
            {copy.sectionTitle}
          </h2>
          <p className="text-[0.95rem] leading-[1.7] text-[#475569]">
            {copy.sectionSubtitle}
          </p>
        </div>

        {/* MOBILE: Horizontal Scrollable 7 Category Tabs + Sub-Filters */}
        <div className="lg:hidden mb-5 space-y-2.5">
          <div
            role="tablist"
            aria-label={copy.sidebarHeading}
            className="flex gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(cat.id, 'all')}
                  className={`inline-flex items-center gap-1.5 shrink-0 min-h-[40px] px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-bold transition-colors border cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#1A6FD4] text-white border-[#1A6FD4] shadow-sm'
                      : 'bg-white border-[#E8F0FE] hover:bg-[#F0F6FF] hover:border-[#C8E0FF] text-[#1A2B4A]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-white' : 'text-[#1A6FD4]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{cat.shortTitle[lang]}</span>
                  {cat.pinnedTop && (
                    <span
                      className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-[6px] ${
                        isSelected
                          ? 'bg-[#FF6B1A] text-white'
                          : 'bg-[#FFF3E8] text-[#FF6B1A] border border-[#FFD6B8]'
                      }`}
                    >
                      ★
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeCategory.subItems.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {activeCategory.subItems.map((sub, subIdx) => {
                const isSubSelected = sub.id === activeSubItem.id;
                const subTint = FOUR_ROW_TINTS[subIdx % 4];
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onSelectSubItem(sub.id)}
                    className={`inline-flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-[8px] text-xs font-bold transition-colors border cursor-pointer whitespace-nowrap ${
                      isSubSelected
                        ? subTint.subActive
                        : `${subTint.row} text-[#1A2B4A]/85`
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${subTint.dot}`}
                      aria-hidden="true"
                    />
                    <span>{sub.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* MAIN WORKSPACE: Clean 7-Category Sticky Sidebar + Right Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR (Desktop Sticky — 7 Focused Categories, Zero Noise) */}
          <aside
            aria-label={copy.sidebarHeading}
            className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 app-card overflow-hidden"
          >
            <div className="bg-[#1A6FD4] px-4 py-3 text-white">
              <span className="text-sm font-extrabold tracking-tight">
                {copy.sidebarHeading}
              </span>
            </div>

            <nav className="p-2.5 space-y-1.5">
              {SERVICE_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isSelected = cat.id === activeCategory.id;
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat.id, 'all')}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] text-left transition-colors border cursor-pointer ${
                        isSelected
                          ? 'bg-[#1A6FD4] text-white border-[#1A6FD4] font-bold shadow-sm'
                          : 'bg-white border-[#E8F0FE] hover:bg-[#F0F6FF] hover:border-[#C8E0FF] text-[#1A2B4A] font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-white' : 'text-[#1A6FD4]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-[0.9rem] leading-snug truncate">
                          {cat.title[lang]}
                        </span>
                      </span>

                      <span className="flex items-center gap-1 shrink-0">
                        {cat.pinnedTop && (
                          <span
                            className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-[6px] ${
                              isSelected
                                ? 'bg-[#FF6B1A] text-white'
                                : 'bg-[#FFF3E8] text-[#FF6B1A] border border-[#FFD6B8]'
                            }`}
                          >
                            {copy.topTag}
                          </span>
                        )}
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isSelected ? 'rotate-90 text-white' : 'text-[#64748B]'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    {isSelected && cat.subItems.length > 1 && (
                      <div className="pl-3 pr-0.5 py-1 space-y-1.5 border-l-2 border-[#C8E0FF] ml-3.5">
                        {cat.subItems.map((sub, subIdx) => {
                          const isSubActive = sub.id === activeSubItem.id;
                          const subTint = FOUR_ROW_TINTS[subIdx % 4];
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => onSelectSubItem(sub.id)}
                              className={`w-full flex items-center gap-2 text-left px-2.5 py-2 rounded-[8px] text-xs font-bold transition-colors border cursor-pointer ${
                                isSubActive
                                  ? subTint.subActive
                                  : `${subTint.row} text-[#1A2B4A]/85 hover:text-[#1A2B4A]`
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${subTint.dot}`}
                                aria-hidden="true"
                              />
                              <span className="truncate">{sub.label[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </aside>

          {/* RIGHT CONTENT PANEL — Straight to Services (No Breadcrumbs, No Inner Banner) */}
          <div className="lg:col-span-9 space-y-5 min-w-0">
            {/* Clean Lightweight Category Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1">
              <div>
                <h3 className="text-xl sm:text-[1.4rem] font-extrabold text-[#1A2B4A] leading-snug">
                  {activeCategory.title[lang]}
                </h3>
                <p className="text-sm text-[#475569] mt-0.5">
                  {activeCategory.tagline[lang]}
                </p>
              </div>

              {activeCategory.id === 'csc' && !isDocumentsOnlyView && (
                <button
                  type="button"
                  onClick={() => onSelectSubItem('documents-guide')}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#1A6FD4] bg-[#E8F4FF] hover:bg-[#D8ECFF] border border-[#C8E0FF] px-3 py-1.5 rounded-[8px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.openDocsTabBtn}</span>
                </button>
              )}
            </div>

            {/* COMPACT CLEAN CSC CARDS (No Cartoon Illustrations — Scannable Icon + Text + Docs) */}
            {!isDocumentsOnlyView && activeCategory.compactTextLayout && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {visibleCards.map((card) => {
                    const CscIcon = CSC_CARD_ICONS[card.cscIcon ?? 'id'];
                    const hasDocs = Boolean(
                      card.documents && card.documents[lang].length > 0
                    );
                    const docsOpen = Boolean(expandedDocsMap[card.id]);
                    const isHighlighted = highlightedServiceId === card.id;

                    return (
                      <article
                        key={card.id}
                        id={`service-${card.id}`}
                        className={`app-card p-5 flex flex-col gap-4 scroll-mt-28 ${
                          isHighlighted
                            ? 'ring-2 ring-[#1A6FD4] bg-[#F8FBFF]'
                            : card.pinnedTop
                              ? 'border-[#FF6B1A]/45 ring-1 ring-[#FF6B1A]/25 bg-white'
                              : ''
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className={`inline-flex items-center justify-center w-10 h-10 rounded-[10px] shrink-0 mt-0.5 ${
                                  card.pinnedTop
                                    ? 'bg-[#FFF3E8] text-[#FF6B1A] border border-[#FFD6B8]'
                                    : 'bg-[#E8F4FF] text-[#1A6FD4] border border-[#C8E0FF]'
                                }`}
                              >
                                <CscIcon className="w-5 h-5" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                {card.badge && (
                                  <span className="inline-block mb-1 px-2 py-0.5 rounded-[6px] bg-[#FF6B1A] text-white text-[10px] font-extrabold tracking-wide">
                                    {card.badge[lang]}
                                  </span>
                                )}
                                <h4 className="text-[1.04rem] font-extrabold text-[#1A2B4A] leading-snug">
                                  {card.title[lang]}
                                </h4>
                              </div>
                            </div>
                          </div>

                          <p className="text-[0.88rem] leading-[1.65] text-[#475569]">
                            {card.description[lang]}
                          </p>

                          {hasDocs && card.documents && (
                            <div className="pt-2 border-t border-[#E8F0FE]">
                              <button
                                type="button"
                                onClick={() => toggleCardDocs(card.id)}
                                aria-expanded={docsOpen}
                                className="w-full flex items-center justify-between gap-2 text-xs font-bold text-[#1A6FD4] hover:text-[#1458AC] cursor-pointer py-1"
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>
                                    {docsOpen ? copy.docsBtnClose : copy.docsBtnOpen}
                                  </span>
                                </span>
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform ${
                                    docsOpen ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>

                              {docsOpen && (
                                <ul className="mt-2 p-3 rounded-[10px] bg-[#F0F6FF] border border-[#DCEBFF] space-y-1.5">
                                  {card.documents[lang].map((docText) => (
                                    <li
                                      key={docText}
                                      className="flex items-start gap-2 text-xs font-medium text-[#1A2B4A] leading-snug"
                                    >
                                      <CheckCircle2
                                        className="w-3.5 h-3.5 text-[#1A6FD4] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      />
                                      <span>{docText}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Single Focused WhatsApp Share / Inquiry Button with Direct Deep Link */}
                        <a
                          href={buildServiceShareLink(card.title[lang], lang, {
                            categoryId: activeCategory.id,
                            subItemId: card.subItemId,
                            cardId: card.id,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-[10px] bg-[#ECFDF5] hover:bg-[#16A34A] text-[#15803D] hover:text-white border border-[#BBF7D0] hover:border-[#16A34A] text-xs font-bold transition-colors whitespace-nowrap"
                        >
                          <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{copy.shareBtn}</span>
                        </a>
                      </article>
                    );
                  })}
                </div>

                {/* Top 6 -> View All CSC Services Toggle */}
                {activeSubItemId === 'all' &&
                  filteredCards.length > CSC_INITIAL_LIMIT && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAllCsc((prev) => !prev)}
                        className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-[10px] bg-white hover:bg-[#E8F4FF] text-[#1A6FD4] border border-[#C8E0FF] text-sm font-bold shadow-[0_2px_8px_rgba(26,111,212,0.06)] transition-colors cursor-pointer"
                      >
                        <span>
                          {showAllCsc
                            ? copy.showLessCscBtn
                            : `${copy.viewAllCscBtn} (+${
                                filteredCards.length - CSC_INITIAL_LIMIT
                              })`}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            showAllCsc ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
              </>
            )}

            {/* VISUAL SERVICE CARDS GRID (Photography, Videography, Gifts, Printing, Editing, PVC) */}
            {!isDocumentsOnlyView && !activeCategory.compactTextLayout && (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  visibleCards.length === 4 ? 'xl:grid-cols-2' : 'xl:grid-cols-3'
                } gap-4 sm:gap-5 items-start`}
              >
                  {visibleCards.map((card) => {
                    const isHighlighted = highlightedServiceId === card.id;
                    const isBookingCategory =
                      activeCategory.id === 'photography' ||
                      activeCategory.id === 'videography' ||
                      activeCategory.id === 'gifts';
                    return (
                      <article
                        key={card.id}
                        id={`service-${card.id}`}
                        className={`group app-card overflow-hidden flex flex-col scroll-mt-28 min-w-0 ${
                          isHighlighted ? 'ring-2 ring-[#1A6FD4]' : ''
                        }`}
                      >
                        <div>
                          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E8F0FE] relative">
                            <ServiceCardVisual card={card} lang={lang} />
                            {card.price && (
                              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-[8px] bg-white/95 border border-[#C8E0FF] text-[#1A6FD4] text-[11px] font-extrabold tabular-nums shadow-sm">
                                {card.price[lang]}
                              </span>
                            )}
                          </div>

                          <div className="p-4 sm:p-[18px] pb-3">
                            <h4 className="text-[1.04rem] font-extrabold text-[#1A2B4A] leading-snug">
                              {card.title[lang]}
                            </h4>
                            <p className="text-[0.88rem] leading-[1.6] text-[#475569] mt-1.5">
                              {card.description[lang]}
                            </p>
                          </div>
                        </div>

                        {/* Single Focused WhatsApp Inquiry / Book Now Button with Direct Deep Link */}
                        <div className="px-4 sm:px-[18px] pb-4 pt-2">
                          <a
                            href={buildServiceShareLink(
                              card.price
                                ? `${card.title[lang]} (${card.price[lang]})`
                                : card.title[lang],
                              lang,
                              {
                                categoryId: activeCategory.id,
                                subItemId: card.subItemId,
                                cardId: card.id,
                              }
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-[10px] bg-[#ECFDF5] hover:bg-[#16A34A] text-[#15803D] hover:text-white border border-[#BBF7D0] hover:border-[#16A34A] text-xs font-bold transition-colors whitespace-nowrap"
                          >
                            {isBookingCategory ? (
                              <CalendarCheck
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <Share2
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              {isBookingCategory ? copy.bookNowBtn : copy.shareBtn}
                            </span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

            {/* DEDICATED IMPORTANT DOCUMENTS TAB VIEW (Clean, Focused, Zero Clutter on Main Tab) */}
            {isDocumentsOnlyView && (
              <div className="app-card p-5 sm:p-6 space-y-5">
                <div className="pb-3 border-b border-[#E8F0FE]">
                  <div className="flex items-center gap-2 text-[#1A6FD4] mb-1">
                    <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h4 className="text-base sm:text-lg font-extrabold text-[#1A2B4A]">
                      {copy.importantDocsTitle}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569]">
                    {copy.importantDocsSub}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {IMPORTANT_DOCUMENTS.map((doc) => (
                    <div
                      key={doc.id}
                      className="rounded-[12px] bg-[#F8FBFF] border border-[#E8F0FE] overflow-hidden flex flex-col text-center shadow-[0_2px_8px_rgba(26,111,212,0.05)]"
                    >
                      <div className="w-full border-b border-[#E8F0FE]">
                        <DocumentMiniGraphic doc={doc} lang={lang} />
                      </div>
                      <div className="px-2 py-2.5 space-y-0.5 flex-1 flex flex-col justify-center">
                        <p className="text-xs font-extrabold text-[#1A2B4A] leading-snug">
                          {doc.title[lang]}
                        </p>
                        <p className="text-[11px] text-[#475569] leading-tight">
                          {doc.subtitle[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-[12px] bg-[#FFFBEB] border border-[#FDE68A] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs sm:text-sm text-[#1A2B4A] leading-relaxed">
                      <strong className="font-extrabold text-[#B45309] mr-1">
                        {copy.docsTipLabel}
                      </strong>
                      {copy.docsTipText}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppLink(docsWaInquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start sm:self-center inline-flex items-center justify-center gap-1.5 shrink-0 min-h-[40px] px-4 py-2 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.docsInquiryBtn}</span>
                  </a>
                </div>
              </div>
            )}

            {/* Calm Category Promise Strip */}
            {activeCategory.promises.length > 0 && (
              <div className="bg-white border border-[#E8F0FE] rounded-[14px] px-4 py-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 shadow-[0_2px_8px_rgba(26,111,212,0.04)]">
                {activeCategory.promises.map((promise) => {
                  const PIcon = PROMISE_ICONS[promise.icon];
                  return (
                    <div
                      key={promise.id}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[0.82rem] font-bold text-[#1A2B4A]"
                    >
                      <PIcon
                        className="w-4 h-4 text-[#1A6FD4] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{promise.label[lang]}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE SLIDE-OVER SIDEBAR DRAWER */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY[lang].header.drawerTitle}
        >
          <div
            className="fixed inset-0 bg-[#1A2B4A]/50 backdrop-blur-[2px]"
            onClick={onCloseMobileDrawer}
          />
          <div className="relative z-10 w-[85%] max-w-[320px] bg-white h-full shadow-2xl flex flex-col">
            <div className="bg-[#1A6FD4] px-4 py-3.5 text-white flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-[8px] overflow-hidden bg-white border border-white/30 shrink-0">
                  <img
                    src={STUDIO_ASSETS.brandMark}
                    alt={UI_COPY[lang].header.brand}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">
                    {UI_COPY[lang].header.drawerTitle}
                  </p>
                  <p className="text-[11px] text-white/85 truncate">
                    {UI_COPY[lang].header.brand}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                aria-label={lang === 'mr' ? 'बंद करा' : 'Close menu'}
                className="w-9 h-9 rounded-[8px] bg-white/15 hover:bg-white/25 flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {SERVICE_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isSelected = cat.id === activeCategory.id;
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => handleMobileDrawerPick(cat.id, 'all')}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] text-left border cursor-pointer ${
                        isSelected
                          ? 'bg-[#1A6FD4] text-white border-[#1A6FD4] font-bold'
                          : 'bg-white border-[#E8F0FE] hover:bg-[#F0F6FF] hover:border-[#C8E0FF] text-[#1A2B4A] font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-white' : 'text-[#1A6FD4]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-sm">{cat.title[lang]}</span>
                      </span>
                      {cat.pinnedTop && (
                        <span
                          className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-[6px] ${
                            isSelected
                              ? 'bg-[#FF6B1A] text-white'
                              : 'bg-[#FFF3E8] text-[#FF6B1A] border border-[#FFD6B8]'
                          }`}
                        >
                          {copy.topTag}
                        </span>
                      )}
                    </button>

                    {isSelected && cat.subItems.length > 1 && (
                      <div className="pl-3 ml-3.5 border-l-2 border-[#C8E0FF] space-y-1.5">
                        {cat.subItems.map((sub, subIdx) => {
                          const subTint = FOUR_ROW_TINTS[subIdx % 4];
                          const isSubActive = sub.id === activeSubItem.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => handleMobileDrawerPick(cat.id, sub.id)}
                              className={`w-full flex items-center gap-2 text-left px-2.5 py-2 rounded-[8px] text-xs font-bold border cursor-pointer ${
                                isSubActive
                                  ? subTint.subActive
                                  : `${subTint.row} text-[#1A2B4A]/85`
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${subTint.dot}`}
                                aria-hidden="true"
                              />
                              <span>{sub.label[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-3 border-t border-[#E8F0FE] bg-[#F8FBFF] space-y-2.5">
              <div
                role="group"
                aria-label={lang === 'mr' ? 'भाषा निवडा' : 'Select language'}
                className="grid grid-cols-2 gap-1 p-1 rounded-[10px] bg-[#E8F4FF] border border-[#C8E0FF]"
              >
                <button
                  type="button"
                  onClick={() => onSetLanguage('mr')}
                  aria-pressed={lang === 'mr'}
                  className={`min-h-[36px] rounded-[7px] text-xs font-extrabold transition-colors cursor-pointer ${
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
                  className={`min-h-[36px] rounded-[7px] text-xs font-extrabold transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#1A6FD4] text-white shadow-xs'
                      : 'text-[#1A6FD4] hover:bg-[#D8ECFF]'
                  }`}
                >
                  English
                </button>
              </div>

              <a
                href={SHOP_CONTACT.callHref}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 rounded-[10px] bg-[#FF6B1A] hover:bg-[#E55A0E] text-white text-xs font-bold tabular-nums transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {UI_COPY[lang].header.callBtn} • {SHOP_CONTACT.primaryPhoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
