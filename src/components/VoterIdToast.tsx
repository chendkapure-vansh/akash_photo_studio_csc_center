import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink, STUDIO_ASSETS } from '../data/content';
import { Language } from '../types';
import ResilientImage from './ResilientImage';
import { DocumentValueBlurOverlay } from './ServiceCardVisual';

interface VoterIdToastProps {
  lang: Language;
}

const INITIAL_DELAY_MS = 10_000;
const REPEAT_DELAY_MS = 60_000;

export default function VoterIdToast({ lang }: VoterIdToastProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hasShownOnceRef = useRef(false);

  // Show popup once 10s after page load; do not re-open after user dismisses it
  useEffect(() => {
    if (isOpen || hasShownOnceRef.current) return;

    const timer = window.setTimeout(() => {
      hasShownOnceRef.current = true;
      setIsOpen(true);
    }, INITIAL_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Allow dismissing with Escape key while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setIsOpen(false);
  };

  const voterWaMessage =
    lang === 'mr'
      ? 'नमस्कार सर,\n\nमाझे मतदान ओळखपत्र (Voter ID Card) हरवले आहे. मला नवीन मतदान कार्ड काढून पाहिजे आहे. कृपया मला मतदान कार्ड पुन्हा मिळवण्यासाठी आवश्यक प्रक्रिया व कागदपत्रांबाबत मार्गदर्शन करावे.\n\nधन्यवाद! 🙏'
      : 'Hello Sir,\n\nI have lost my Voter ID Card and would like to get a new one issued. Please guide me on the required process and documents to retrieve my Voter ID card.\n\nThank you! 🙏';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voter-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Calm Navy Backdrop */}
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="fixed inset-0 bg-[#1A2B4A]/55 backdrop-blur-[2px]"
      />

      {/* Centered Popup Card — Soft Cohesive Light Sky Surface */}
      <div className="relative z-10 w-full max-w-[380px] max-h-[90vh] overflow-y-auto bg-gradient-to-b from-[#F7FBFF] to-[#EAF3FF] border border-[#BFD9FF] rounded-[18px] shadow-[0_18px_48px_rgba(26,43,74,0.26)]">
        {/* Top-right Close (X) Bar */}
        <div className="flex justify-end px-3 pt-2.5 pb-1.5 bg-[#EAF3FF] border-b border-[#CFE2FF]">
          <button
            type="button"
            onClick={handleClose}
            aria-label={lang === 'mr' ? 'बंद करा' : 'Close'}
            className="w-8 h-8 rounded-[8px] bg-white hover:bg-[#F8FAFC] border border-[#C8E0FF] text-[#475569] hover:text-[#1A2B4A] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Realistic Full-Bleed Blurred PVC Voter ID Card */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#CFE2FF] bg-[#E4F0FF] select-none">
          <ResilientImage
            src={STUDIO_ASSETS.popupVoterPvc}
            alt={lang === 'mr' ? 'मतदान PVC स्मार्ट कार्ड' : 'Voter ID PVC Smart Card'}
            fallbackTitle={lang === 'mr' ? 'मतदान कार्ड' : 'Voter ID Card'}
            className="w-full h-full object-fill"
          />
          <DocumentValueBlurOverlay src={STUDIO_ASSETS.popupVoterPvc} />
        </div>

        {/* Simple Message & Single Focused WhatsApp Action */}
        <div className="px-6 py-5 text-center space-y-4">
          <h3
            id="voter-popup-title"
            className="text-[1.12rem] sm:text-[1.2rem] font-extrabold text-[#1A2B4A] leading-snug"
          >
            {lang === 'mr'
              ? 'हरवलेले मतदान कार्ड काढण्यासाठी इथे क्लिक करा'
              : 'Click here to get your lost Voter ID card'}
          </h3>

          <a
            href={buildWhatsAppLink(voterWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClose}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-white text-[0.95rem] font-bold transition-colors cursor-pointer whitespace-nowrap shadow-[0_6px_16px_rgba(22,163,74,0.28)]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'mr' ? 'इथे क्लिक करा' : 'Click Here'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
