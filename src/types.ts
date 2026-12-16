export type Language = 'mr' | 'en';

export type ServiceCategoryId =
  | 'csc'
  | 'photography'
  | 'videography'
  | 'gifts'
  | 'printing'
  | 'editing'
  | 'pvc';

export interface BilingualText {
  mr: string;
  en: string;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: BilingualText;
}

export interface TrustMetric {
  id: string;
  value: BilingualText;
  label: BilingualText;
}

export interface ServiceSubItem {
  id: string;
  label: BilingualText;
}

export type ServiceVisualKind =
  | 'photo-wedding'
  | 'photo-studio'
  | 'photo-frame'
  | 'gift-mug'
  | 'gift-lamp'
  | 'gift-crystal'
  | 'gift-cushion'
  | 'gift-keychain'
  | 'gift-frame'
  | 'gift-cube'
  | 'gift-wood'
  | 'gift-calendar'
  | 'gift-tshirt'
  | 'gift-sticker'
  | 'video-4k'
  | 'video-drone'
  | 'print-color'
  | 'print-photo'
  | 'print-lamination'
  | 'edit-restore'
  | 'edit-album'
  | 'edit-banner'
  | 'pvc-aadhaar'
  | 'pvc-pan'
  | 'pvc-voter'
  | 'pvc-health'
  | 'pvc-rto';

export type CscIconKind =
  | 'ladki'
  | 'id'
  | 'card'
  | 'health'
  | 'farmer'
  | 'cert'
  | 'rto'
  | 'bank';

export interface ServiceCardItem {
  id: string;
  subItemId: string;
  title: BilingualText;
  description: BilingualText;
  badge?: BilingualText;
  price?: BilingualText;
  pinnedTop?: boolean;
  is4K?: boolean;
  imageSrc?: string;
  imageClassName?: string;
  visualKind?: ServiceVisualKind;
  cscIcon?: CscIconKind;
  documents?: {
    mr: string[];
    en: string[];
  };
}

export interface PromiseItem {
  id: string;
  icon: 'star' | 'shield' | 'truck' | 'gift' | 'video' | 'check' | 'sparkles' | 'clock';
  label: BilingualText;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  pinnedTop?: boolean;
  compactTextLayout?: boolean;
  title: BilingualText;
  shortTitle: BilingualText;
  tagline: BilingualText;
  subItems: ServiceSubItem[];
  cards: ServiceCardItem[];
  promises: PromiseItem[];
}

export interface DocumentGuideItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  accent: 'blue' | 'orange' | 'emerald' | 'indigo' | 'amber' | 'rose';
  shortCode: string;
  imageSrc?: string;
  imageClassName?: string;
  privacyMaskClassName?: string;
}

export interface TestimonialItem {
  id: string;
  rating: number;
  review: BilingualText;
  name: BilingualText;
  serviceTag: BilingualText;
  area: BilingualText;
}
