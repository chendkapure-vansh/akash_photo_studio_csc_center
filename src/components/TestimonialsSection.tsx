import { Star } from 'lucide-react';
import { TESTIMONIALS, UI_COPY } from '../data/content';
import { Language } from '../types';

interface TestimonialsSectionProps {
  lang: Language;
}

export default function TestimonialsSection({
  lang,
}: TestimonialsSectionProps) {
  const copy = UI_COPY[lang].testimonials;

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-[72px] bg-[#F0F6FF] border-b border-[#E8F0FE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-7 sm:mb-10">
          <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold text-[#1A2B4A] leading-tight tracking-tight mb-2">
            {copy.heading}
          </h2>
          <p className="text-[0.95rem] leading-[1.7] text-[#475569]">
            {copy.subheading}
          </p>
        </div>

        {/* 3 Customer Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="app-card p-[22px] flex flex-col justify-between gap-6"
            >
              <div>
                {/* 5 Warm Amber Stars */}
                <div
                  className="flex items-center gap-1 mb-4"
                  aria-label={`${item.rating} / 5`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-[0.95rem] leading-[1.7] text-[#475569]">
                  “{item.review[lang]}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#E8F0FE] flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#E8F4FF] border border-[#C8E0FF] text-[#1A6FD4] font-bold text-sm flex items-center justify-center shrink-0"
                >
                  {item.name[lang].charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-[1.1rem] font-bold text-[#1A2B4A] truncate leading-snug">
                    {item.name[lang]}
                  </p>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4] truncate mt-0.5">
                    {item.serviceTag[lang]} • {item.area[lang]}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
