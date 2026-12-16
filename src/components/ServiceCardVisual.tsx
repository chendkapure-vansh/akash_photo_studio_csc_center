import { STUDIO_ASSETS } from '../data/content';
import { DocumentGuideItem, Language, ServiceCardItem, ServiceVisualKind } from '../types';
import ResilientImage from './ResilientImage';

interface ServiceCardVisualProps {
  card: ServiceCardItem;
  lang: Language;
}

/**
 * Uniform Aadhaar-style frosted per-value privacy blur pills mapped to each real
 * Indian document card asset. Field labels stay crisp and legible while ONLY the
 * corresponding personal values are smoothly blurred out.
 */
const DOCUMENT_BLUR_ZONES: Record<string, { tint: string; boxes: string[] }> = {
  [STUDIO_ASSETS.pvcAadhaar]: {
    tint: 'bg-[#FAFBF8]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[30%] left-[40.5%] w-[31%] h-[8%]',
      'top-[41.5%] left-[38.5%] w-[31.5%] h-[8%]',
      'top-[50.5%] left-[42.5%] w-[20.5%] h-[8%]',
      'top-[74.5%] left-[28.5%] w-[42.5%] h-[9.5%]',
    ],
  },
  [STUDIO_ASSETS.pvcPan]: {
    tint: 'bg-[#D6F1FF]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[32%] left-[37%] w-[30%] h-[8.5%]',
      'top-[47%] left-[29%] w-[41%] h-[8%]',
      'top-[62.5%] left-[29%] w-[45%] h-[8%]',
      'top-[71.5%] left-[53%] w-[21%] h-[8%]',
      'top-[81%] left-[10%] w-[80%] h-[6.5%] !bg-[#0A2A66]/55',
      'top-[90%] left-[27.5%] w-[32%] h-[8%]',
    ],
  },
  [STUDIO_ASSETS.pvcVoter]: {
    tint: 'bg-white/45 backdrop-blur-[6px]',
    boxes: [
      'top-[34.5%] left-[48%] w-[25.5%] h-[8%]',
      'top-[50%] left-[43.5%] w-[28%] h-[8%]',
      'top-[63.5%] left-[58%] w-[28%] h-[8%]',
      'top-[76.5%] left-[46%] w-[15%] h-[7.5%]',
      'top-[87.5%] left-[54.5%] w-[21%] h-[8%]',
    ],
  },
  [STUDIO_ASSETS.docRation]: {
    tint: 'bg-[#FFF8EB]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[26%] left-[60.5%] w-[29%] h-[6%]',
      'top-[35%] left-[62.5%] w-[24%] h-[6%]',
      'top-[44.5%] left-[57.5%] w-[37%] h-[9.5%]',
      'top-[53.5%] left-[57.5%] w-[18%] h-[6%]',
      'top-[62.5%] left-[57.5%] w-[10%] h-[5.5%]',
      'top-[72%] left-[14%] w-[13.5%] h-[6%]',
      'top-[72%] left-[57.5%] w-[13.5%] h-[6%]',
      'top-[81%] left-[57.5%] w-[10.5%] h-[6%]',
    ],
  },
  [STUDIO_ASSETS.docEshram]: {
    tint: 'bg-white/45 backdrop-blur-[6px]',
    boxes: [
      'top-[60%] left-[28.5%] w-[33%] h-[6.5%]',
      'top-[67%] left-[28.5%] w-[29%] h-[6.5%]',
      'top-[74%] left-[28.5%] w-[32%] h-[6.5%]',
      'top-[81%] left-[28.5%] w-[18%] h-[6.5%]',
      'top-[81%] left-[79.5%] w-[18%] h-[6.5%]',
    ],
  },
  [STUDIO_ASSETS.pvcHealth]: {
    tint: 'bg-white/45 backdrop-blur-[6px]',
    boxes: [
      'top-[33%] left-[43.5%] w-[36%] h-[8.5%]',
      'top-[44.5%] left-[55%] w-[11%] h-[8%]',
      'top-[55.5%] left-[46%] w-[15%] h-[8%]',
      'top-[74%] left-[25.5%] w-[33%] h-[8.5%]',
      'top-[84.5%] left-[23.5%] w-[37.5%] h-[8.5%]',
    ],
  },
  [STUDIO_ASSETS.docAbha]: {
    tint: 'bg-[#F5FBFF]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[36%] left-[29%] w-[26%] h-[7%]',
      'top-[49%] left-[29%] w-[41%] h-[12%]',
      'top-[70%] left-[29%] w-[33%] h-[7.5%]',
      'top-[84.5%] left-[29%] w-[10%] h-[7%]',
    ],
  },
  [STUDIO_ASSETS.docUdid]: {
    tint: 'bg-[#EAF6FF]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[23.5%] left-[42%] w-[26%] h-[6.5%]',
      'top-[29.5%] left-[53.5%] w-[25%] h-[6%]',
      'top-[35.5%] left-[52%] w-[17%] h-[6%]',
      'top-[41%] left-[44.5%] w-[12%] h-[6%]',
      'top-[47%] left-[59%] w-[24%] h-[6%]',
      'top-[52.5%] left-[68%] w-[8.5%] h-[6%]',
      'top-[58%] left-[46%] w-[49.5%] h-[6.5%]',
      'top-[61%] left-[7.5%] w-[24%] h-[7.5%]',
      'top-[74%] left-[14.5%] w-[14.5%] h-[5.5%]',
    ],
  },
  [STUDIO_ASSETS.docPmKisan]: {
    tint: 'bg-[#F4FAED]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[36.5%] left-[48.5%] w-[26.5%] h-[6.5%]',
      'top-[45%] left-[66.5%] w-[22.5%] h-[6.5%]',
      'top-[53.5%] left-[70.5%] w-[22.5%] h-[6.5%]',
      'top-[62%] left-[49.5%] w-[14%] h-[6.5%]',
      'top-[70%] left-[50.5%] w-[25%] h-[6.5%]',
      'top-[77.5%] left-[31.5%] w-[44.5%] h-[6.5%]',
    ],
  },
  [STUDIO_ASSETS.docPassbook]: {
    tint: 'bg-[#F7F9FC]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[41.5%] left-[67%] w-[22%] h-[11%]',
      'top-[54.5%] left-[64%] w-[18%] h-[4.5%]',
      'top-[59.5%] left-[68%] w-[16%] h-[4.5%]',
      'top-[63.5%] left-[64.5%] w-[13%] h-[4.5%]',
      'top-[68%] left-[64.5%] w-[13%] h-[4.5%]',
      'top-[72.5%] left-[64%] w-[14%] h-[4.5%]',
      'top-[77%] left-[64%] w-[24%] h-[8.5%]',
      'top-[86.5%] left-[65%] w-[13%] h-[4.5%]',
    ],
  },
  [STUDIO_ASSETS.pvcRto]: {
    tint: 'bg-[#EBF6FF]/45 backdrop-blur-[6px]',
    boxes: [
      'top-[24.5%] left-[50.5%] w-[21%] h-[7%]',
      'top-[33%] left-[39.5%] w-[33%] h-[11%]',
      'top-[45%] left-[44%] w-[31%] h-[7%]',
      'top-[53.5%] left-[44%] w-[19%] h-[7%]',
      'top-[61%] left-[44%] w-[19.5%] h-[7%]',
      'top-[69.5%] left-[28%] w-[5%] h-[7%]',
      'top-[86%] left-[33%] w-[33%] h-[7.5%]',
    ],
  },
};

export function DocumentValueBlurOverlay({ src }: { src: string }) {
  const config = DOCUMENT_BLUR_ZONES[src];
  if (!config) return null;

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
      {config.boxes.map((boxClass, idx) => (
        <span
          key={idx}
          className={`absolute rounded-[4px] ${config.tint} ${boxClass}`}
        />
      ))}
    </div>
  );
}

export function ServiceCardVisual({ card, lang }: ServiceCardVisualProps) {
  if (card.imageSrc) {
    const isDocumentCard = Boolean(DOCUMENT_BLUR_ZONES[card.imageSrc]);
    const hasCustomScale = card.imageClassName?.includes('scale-') ?? false;
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#E8F4FF]">
        <div
          className={`relative w-full h-full transition-transform duration-300 ${
            hasCustomScale ? '' : 'group-hover:scale-105'
          } ${isDocumentCard ? (card.imageClassName ?? '') : ''}`}
        >
          <ResilientImage
            src={card.imageSrc}
            alt={card.title[lang]}
            fallbackTitle={card.title[lang]}
            className={`w-full h-full ${
              isDocumentCard
                ? 'object-fill'
                : `object-cover ${card.imageClassName ?? 'object-center'}`
            }`}
          />
          {isDocumentCard && <DocumentValueBlurOverlay src={card.imageSrc} />}
        </div>
        {card.is4K && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[6px] bg-[#1A2B4A]/90 border border-white/30 text-[10px] font-extrabold tracking-wider text-[#FFD54F]">
            4K ULTRA HD
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#F4F8FF] via-[#EBF3FF] to-[#DCEBFF] flex items-center justify-center p-4 overflow-hidden">
      {card.is4K && (
        <span className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 rounded-[6px] bg-[#1A2B4A]/90 border border-white/30 text-[10px] font-extrabold tracking-wider text-[#FFD54F]">
          4K ULTRA HD
        </span>
      )}
      <IllustrationByKind kind={card.visualKind ?? 'gift-mug'} />
    </div>
  );
}

function IllustrationByKind({ kind }: { kind: ServiceVisualKind }) {
  switch (kind) {
    case 'gift-mug':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <path d="M120 44 C142 44 144 84 120 86" stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round" />
          <rect x="46" y="28" width="76" height="72" rx="12" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2.5" />
          <ellipse cx="84" cy="31" rx="38" ry="7" fill="#5A3320" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="58" y="46" width="52" height="40" rx="6" fill="#1A6FD4" />
          <circle cx="84" cy="60" r="8" fill="#FF6B1A" />
          <path d="M68 80 C71 71 97 71 100 80" fill="#FFFFFF" />
        </svg>
      );
    case 'gift-lamp':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <circle cx="90" cy="52" r="42" fill="#FF6B1A" opacity="0.14" />
          <path
            d="M90 84 C62 68 50 52 50 38 C50 26 60 18 71 18 C80 18 86 23 90 30 C94 23 100 18 109 18 C120 18 130 26 130 38 C130 52 118 68 90 84 Z"
            fill="#FFF7ED"
            stroke="#FF6B1A"
            strokeWidth="3"
          />
          <circle cx="82" cy="44" r="6" fill="#1A2B4A" opacity="0.8" />
          <circle cx="98" cy="44" r="6" fill="#1A6FD4" opacity="0.85" />
          <path d="M72 62 C76 53 104 53 108 62" fill="#1A6FD4" opacity="0.7" />
          <rect x="64" y="86" width="52" height="16" rx="6" fill="#1A2B4A" />
          <rect x="74" y="89" width="32" height="3" rx="1.5" fill="#FF6B1A" />
        </svg>
      );
    case 'gift-crystal':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <polygon points="56,18 124,18 134,30 134,94 46,94 46,30" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2.5" />
          <polygon points="58,24 122,24 128,32 128,88 52,88 52,32" fill="#E8F4FF" />
          <circle cx="82" cy="50" r="8" fill="#1A6FD4" opacity="0.75" />
          <circle cx="99" cy="52" r="7" fill="#1A2B4A" opacity="0.7" />
          <path d="M68 74 C72 62 108 62 112 74" fill="#1A6FD4" opacity="0.45" />
          <rect x="40" y="94" width="100" height="10" rx="4" fill="#1A2B4A" />
        </svg>
      );
    case 'gift-cushion':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <path d="M44 24 Q90 16 136 24 Q144 60 136 96 Q90 104 44 96 Q36 60 44 24 Z" fill="#FF6B1A" opacity="0.9" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="60" y="34" width="60" height="52" rx="8" fill="#FFFFFF" />
          <circle cx="90" cy="52" r="9" fill="#1A6FD4" />
          <path d="M72 76 C75 65 105 65 108 76" fill="#1A2B4A" />
        </svg>
      );
    case 'gift-keychain':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <circle cx="90" cy="24" r="13" fill="none" stroke="#1A6FD4" strokeWidth="4.5" />
          <rect x="87" y="36" width="6" height="12" rx="3" fill="#1A6FD4" />
          <rect x="60" y="46" width="60" height="60" rx="12" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2.5" />
          <rect x="68" y="54" width="44" height="38" rx="6" fill="#1A2B4A" />
          <circle cx="90" cy="68" r="7" fill="#FF6B1A" />
          <path d="M76 88 C79 79 101 79 104 88" fill="#E8F4FF" />
        </svg>
      );
    case 'gift-cube':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <polygon points="90,16 134,38 90,60 46,38" fill="#E8F4FF" stroke="#1A6FD4" strokeWidth="2" />
          <polygon points="46,38 90,60 90,104 46,82" fill="#1A6FD4" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="134,38 90,60 90,104 134,82" fill="#1A2B4A" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="68" cy="66" r="7" fill="#FF6B1A" />
          <circle cx="112" cy="66" r="7" fill="#E8F4FF" />
          <circle cx="90" cy="38" r="6" fill="#1A6FD4" />
        </svg>
      );
    case 'gift-wood':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <rect x="36" y="22" width="108" height="76" rx="12" fill="#FDE6C4" stroke="#C27834" strokeWidth="3" />
          <rect x="44" y="30" width="92" height="60" rx="7" fill="none" stroke="#C27834" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="72" cy="52" r="8" fill="#7C4A1D" />
          <path d="M56 76 C59 64 85 64 88 76" fill="#7C4A1D" />
          <rect x="96" y="46" width="30" height="5" rx="2.5" fill="#7C4A1D" />
          <rect x="96" y="56" width="24" height="4" rx="2" fill="#9A602B" />
          <rect x="96" y="65" width="18" height="4" rx="2" fill="#9A602B" />
        </svg>
      );
    case 'gift-calendar':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <rect x="42" y="26" width="96" height="74" rx="8" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2.5" />
          <rect x="42" y="26" width="96" height="18" rx="8" fill="#1A6FD4" />
          <circle cx="62" cy="24" r="4" fill="#1A2B4A" />
          <circle cx="90" cy="24" r="4" fill="#1A2B4A" />
          <circle cx="118" cy="24" r="4" fill="#1A2B4A" />
          <rect x="50" y="50" width="34" height="40" rx="5" fill="#E8F4FF" stroke="#C8E0FF" />
          <circle cx="67" cy="64" r="6" fill="#FF6B1A" />
          <path d="M56 84 C58 76 76 76 78 84" fill="#1A6FD4" />
          <g fill="#C8E0FF">
            <rect x="92" y="52" width="10" height="8" rx="2" />
            <rect x="106" y="52" width="10" height="8" rx="2" />
            <rect x="120" y="52" width="10" height="8" rx="2" />
            <rect x="92" y="64" width="10" height="8" rx="2" />
            <rect x="106" y="64" width="10" height="8" rx="2" fill="#FF6B1A" />
            <rect x="120" y="64" width="10" height="8" rx="2" />
            <rect x="92" y="76" width="10" height="8" rx="2" />
            <rect x="106" y="76" width="10" height="8" rx="2" />
            <rect x="120" y="76" width="10" height="8" rx="2" />
          </g>
        </svg>
      );
    case 'gift-tshirt':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <path d="M62 22 L76 22 Q90 32 104 22 L118 22 L140 40 L126 56 L116 48 L116 98 L64 98 L64 48 L54 56 L40 40 Z" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2.5" />
          <rect x="74" y="46" width="32" height="30" rx="5" fill="#1A6FD4" />
          <circle cx="90" cy="57" r="6" fill="#FF6B1A" />
          <path d="M80 72 C82 65 98 65 100 72" fill="#FFFFFF" />
        </svg>
      );
    case 'gift-sticker':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <g transform="rotate(-8 90 60)">
            <rect x="44" y="26" width="76" height="68" rx="16" fill="#FF6B1A" stroke="#FFFFFF" strokeWidth="4" />
          </g>
          <g transform="rotate(6 92 62)">
            <rect x="58" y="28" width="76" height="68" rx="16" fill="#1A6FD4" stroke="#FFFFFF" strokeWidth="4" />
            <polygon points="96,42 101,56 116,56 104,65 108,79 96,70 84,79 88,65 76,56 91,56" fill="#FFFFFF" />
          </g>
        </svg>
      );
    case 'video-drone':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <line x1="46" y1="42" x2="134" y2="78" stroke="#1A2B4A" strokeWidth="4" strokeLinecap="round" />
          <line x1="134" y1="42" x2="46" y2="78" stroke="#1A2B4A" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="46" cy="40" rx="18" ry="5" fill="#1A6FD4" opacity="0.65" />
          <ellipse cx="134" cy="40" rx="18" ry="5" fill="#1A6FD4" opacity="0.65" />
          <ellipse cx="46" cy="80" rx="18" ry="5" fill="#1A6FD4" opacity="0.65" />
          <ellipse cx="134" cy="80" rx="18" ry="5" fill="#1A6FD4" opacity="0.65" />
          <rect x="68" y="46" width="44" height="28" rx="10" fill="#FFFFFF" stroke="#1A6FD4" strokeWidth="2.5" />
          <circle cx="90" cy="62" r="8" fill="#1A2B4A" />
          <circle cx="90" cy="62" r="3.5" fill="#FF6B1A" />
        </svg>
      );
    case 'pvc-aadhaar':
    case 'pvc-pan':
    case 'pvc-voter':
    case 'pvc-health':
    case 'pvc-rto': {
      const headerFill =
        kind === 'pvc-aadhaar'
          ? '#FF6B1A'
          : kind === 'pvc-pan'
            ? '#1A6FD4'
            : kind === 'pvc-voter'
              ? '#1A2B4A'
              : kind === 'pvc-health'
                ? '#16A34A'
                : '#1A6FD4';
      const labelText =
        kind === 'pvc-aadhaar'
          ? 'AADHAAR PVC'
          : kind === 'pvc-pan'
            ? 'PAN CARD'
            : kind === 'pvc-voter'
              ? 'VOTER ID'
              : kind === 'pvc-health'
                ? 'ABHA / PM-JAY'
                : 'RC / DL SMART';
      return (
        <svg viewBox="0 0 180 120" className="w-44 h-28 drop-shadow-sm" aria-hidden="true">
          <rect x="24" y="18" width="132" height="84" rx="10" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2.5" />
          <rect x="24" y="18" width="132" height="22" rx="10" fill={headerFill} />
          <rect x="24" y="30" width="132" height="10" fill={headerFill} />
          <text x="90" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Noto Sans, sans-serif">
            {labelText}
          </text>
          <rect x="34" y="48" width="28" height="34" rx="5" fill="#E8F4FF" stroke="#C8E0FF" />
          <circle cx="48" cy="60" r="6" fill="#1A6FD4" />
          <path d="M39 76 C41 69 55 69 57 76" fill="#1A2B4A" />
          <rect x="70" y="51" width="54" height="6" rx="3" fill="#1A2B4A" opacity="0.8" />
          <rect x="70" y="62" width="44" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="70" y="72" width="36" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="130" y="58" width="18" height="18" rx="3" fill="#1A2B4A" opacity="0.85" />
          <rect x="134" y="62" width="4" height="4" fill="#FFFFFF" />
          <rect x="140" y="68" width="4" height="4" fill="#FFFFFF" />
        </svg>
      );
    }
    case 'print-color':
    case 'print-photo':
    case 'print-lamination':
      return (
        <svg viewBox="0 0 180 120" className="w-40 h-28 drop-shadow-sm" aria-hidden="true">
          <rect x="52" y="18" width="76" height="24" rx="4" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2" />
          <rect x="34" y="38" width="112" height="44" rx="10" fill="#1A2B4A" />
          <circle cx="128" cy="52" r="4" fill="#22C55E" />
          <circle cx="116" cy="52" r="4" fill="#FF6B1A" />
          <rect x="52" y="64" width="76" height="38" rx="4" fill="#FFFFFF" stroke="#C8E0FF" strokeWidth="2" />
          <rect x="62" y="72" width="56" height="22" rx="3" fill="#1A6FD4" opacity="0.85" />
          <circle cx="80" cy="81" r="4" fill="#FF6B1A" />
          <path d="M68 92 L84 82 L98 88 L112 78 L116 92 Z" fill="#E8F4FF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 120" className="w-44 h-28 drop-shadow-sm" aria-hidden="true">
          <rect x="30" y="20" width="120" height="72" rx="8" fill="#1A2B4A" />
          <rect x="38" y="28" width="50" height="56" rx="4" fill="#CBD5E1" />
          <rect x="92" y="28" width="50" height="56" rx="4" fill="#1A6FD4" />
          <circle cx="63" cy="50" r="8" fill="#64748B" />
          <path d="M48 74 C51 64 75 64 78 74" fill="#64748B" />
          <circle cx="117" cy="50" r="8" fill="#FF6B1A" />
          <path d="M102 74 C105 64 129 64 132 74" fill="#FFFFFF" />
          <rect x="22" y="92" width="136" height="8" rx="4" fill="#94A3B8" />
        </svg>
      );
  }
}

export function DocumentMiniGraphic({
  doc,
  lang = 'mr',
}: {
  doc: DocumentGuideItem;
  lang?: Language;
}) {
  if (doc.imageSrc) {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#E8F4FF] overflow-hidden select-none">
        <div className={`relative w-full h-full ${doc.imageClassName ?? ''}`}>
          <ResilientImage
            src={doc.imageSrc}
            alt={doc.title[lang]}
            fallbackTitle={doc.title[lang]}
            className="w-full h-full object-fill"
          />
          <DocumentValueBlurOverlay src={doc.imageSrc} />
        </div>
        {doc.privacyMaskClassName && (
          <div
            aria-hidden="true"
            className={`absolute pointer-events-none ${doc.privacyMaskClassName}`}
          />
        )}
      </div>
    );
  }

  // Authentic full-bleed Maharashtra Saffron-Orange Ration Card with sharp labels & blurred values (matching Divyang Card)
  if (doc.id === 'doc-ration') {
    return (
      <div
        aria-hidden="true"
        className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#FFFDF9] via-[#FFF4E6] to-[#FFEDD5] overflow-hidden flex flex-col select-none"
      >
        <div className="bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#F97316] px-2 py-1 flex items-center justify-between text-white">
          <div className="min-w-0 leading-tight">
            <p className="text-[6.5px] font-bold tracking-wide text-white/95 truncate">
              महाराष्ट्र शासन · अन्न व नागरी पुरवठा
            </p>
            <p className="text-[8.5px] font-extrabold tracking-wide truncate">
              शिधापत्रिका · RATION CARD
            </p>
          </div>
          <span className="w-4 h-4 rounded-full bg-white/15 border border-white/40 flex items-center justify-center shrink-0 text-[7px] font-extrabold">
            MH
          </span>
        </div>
        <div className="h-[2.5px] w-full flex">
          <span className="flex-1 bg-[#FF6B1A]" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-[#16A34A]" />
        </div>
        <div className="flex-1 px-2 py-1.5 flex items-center gap-1.5 relative">
          {/* Privacy-blurred portrait photo box */}
          <div className="w-9 h-10 rounded-[2px] bg-gradient-to-b from-[#DDE3EA] to-[#BCC6D2] border border-[#1A2B4A]/40 overflow-hidden shrink-0 flex flex-col items-center justify-end p-0.5">
            <div className="w-4 h-4 rounded-full bg-[#6B4B3A]/75 blur-[2px]" />
            <div className="w-7 h-3.5 rounded-t-full bg-[#334155]/75 blur-[2px] mt-0.5" />
          </div>
          {/* Sharp printed field labels + natively blurred values */}
          <div className="flex-1 min-w-0 space-y-0.5 text-left leading-tight">
            <p className="text-[6.5px] font-extrabold text-[#1A2B4A] truncate">
              Name:{' '}
              <span className="font-bold text-[#334155] blur-[2.3px] inline-block">
                Rajesh Deshmukh
              </span>
            </p>
            <p className="text-[6.5px] font-extrabold text-[#1A2B4A] truncate">
              RC No:{' '}
              <span className="font-bold text-[#334155] blur-[2.3px] inline-block">
                271400589214
              </span>
            </p>
            <p className="text-[6.5px] font-extrabold text-[#1A2B4A] truncate">
              Card:{' '}
              <span className="font-bold text-[#334155] blur-[2.1px] inline-block">
                Orange PHH
              </span>
            </p>
            <p className="text-[6.5px] font-extrabold text-[#1A2B4A] truncate">
              Address:{' '}
              <span className="font-bold text-[#334155] blur-[2.3px] inline-block">
                Amravati MH
              </span>
            </p>
          </div>
          {/* Crisp mini QR code */}
          <div className="w-7 h-7 rounded-[2px] bg-white p-0.5 border border-[#FDBA74] shrink-0 grid grid-cols-3 gap-[1.5px] self-end">
            <span className="bg-[#1A2B4A]" />
            <span className="bg-transparent" />
            <span className="bg-[#1A2B4A]" />
            <span className="bg-transparent" />
            <span className="bg-[#1A2B4A]" />
            <span className="bg-[#1A2B4A]" />
            <span className="bg-[#1A2B4A]" />
            <span className="bg-[#1A2B4A]" />
            <span className="bg-transparent" />
          </div>
        </div>
        <div className="h-2.5 bg-[#9A3412] px-2 flex items-center justify-between text-[5.5px] font-bold text-[#FFEDD5] tracking-wider">
          <span>केशरी / पिवळी शिधापत्रिका</span>
          <span>e-KYC</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#F0F6FF] to-[#DCEBFF] flex items-center justify-center p-3">
      <span className="text-xs font-extrabold text-[#1A6FD4] tracking-wider">
        {doc.shortCode}
      </span>
    </div>
  );
}
