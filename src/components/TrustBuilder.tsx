import { Calendar, FileCheck2, Landmark, ShieldCheck, Smartphone, Users } from 'lucide-react';
import { TRUST_METRICS, UI_COPY } from '../data/content';
import { Language } from '../types';

interface TrustBuilderProps {
  lang: Language;
}

const METRIC_ICONS = {
  beneficiaries: Users,
  verified: ShieldCheck,
  since: Calendar,
  schemes: FileCheck2,
} as const;

export default function TrustBuilder({ lang }: TrustBuilderProps) {
  const badges = UI_COPY[lang].trust.badges;
  const badgeIcons = [Landmark, Smartphone];

  return (
    <section
      aria-label={lang === 'mr' ? 'विश्वास व अधिकृत ओळख' : 'Trust & Verification'}
      className="bg-[#FFFFFF] border-b border-[#E8F0FE] py-6 sm:py-7"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center pb-4 border-b border-[#E8F0FE]">
          {TRUST_METRICS.map((metric) => {
            const Icon = METRIC_ICONS[metric.id as keyof typeof METRIC_ICONS] ?? ShieldCheck;
            return (
              <div
                key={metric.id}
                className="bg-[#F8FBFF] border border-[#E8F0FE] rounded-xl px-3 py-3.5 flex flex-col items-center justify-center gap-1"
              >
                <Icon className="w-4 h-4 text-[#1A6FD4]/70 mb-0.5" aria-hidden="true" />
                <p className="text-2xl sm:text-[1.75rem] font-extrabold text-[#1A6FD4] leading-tight tracking-tight tabular-nums">
                  {metric.value[lang]}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#475569]">
                  {metric.label[lang]}
                </p>
              </div>
            );
          })}
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {badges.map((badge, idx) => {
            const Icon = badgeIcons[idx] ?? Landmark;
            return (
              <div
                key={badge}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#E8F4FF] border border-[#C8E0FF] text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4]"
              >
                <Icon className="w-3.5 h-3.5 text-[#1A6FD4] shrink-0" aria-hidden="true" />
                <span>{badge}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
