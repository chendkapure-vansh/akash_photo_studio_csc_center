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
  // Duplicate the 6 testimonials so the track loops seamlessly in a circle (1 -> 6 -> 1)
  const loopItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-[72px] bg-[#F0F6FF] border-b border-[#E8F0FE] overflow-hidden"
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
      </div>

      {/* Continuous Circular Marquee (pauses on hover/focus) */}
      <div
        className="testimonials-marquee relative max-w-7xl mx-auto"
        aria-label={copy.heading}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F0F6FF] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F0F6FF] to-transparent z-10"
        />

        <div className="overflow-hidden px-4 sm:px-6 py-2">
          <div className="testimonials-track gap-5">
            {loopItems.map((item, index) => {
              const isDuplicate = index >= TESTIMONIALS.length;
              return (
                <figure
                  key={`${item.id}-${index}`}
                  aria-hidden={isDuplicate ? 'true' : undefined}
                  className="app-card p-[22px] w-[300px] sm:w-[360px] shrink-0 flex flex-col justify-between gap-6"
                >
                  <div>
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
