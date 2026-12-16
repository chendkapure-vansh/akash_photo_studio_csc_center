import { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppLink,
  HERO_SLIDES,
  SHOP_CONTACT,
  UI_COPY,
} from '../data/content';
import { Language } from '../types';
import ResilientImage from './ResilientImage';

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const copy = UI_COPY[lang].hero;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const heroWaText =
    lang === 'mr'
      ? 'नमस्कार आकाश फोटो स्टुडिओ & CSC सेंटर, अमरावती! मला सरकारी योजना किंवा फोटो स्टुडिओ सेवेबद्दल माहिती हवी आहे.'
      : 'Hello Akash Photo Studio & CSC Center, Amravati! I would like information about CSC or Photo Studio services.';

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E8F0FE] bg-[#1A2B4A]"
    >
      {/* Clean 3-slide real-photo crossfade background */}
      <div className="relative min-h-[410px] sm:min-h-[470px] lg:min-h-[510px] flex items-center">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== activeSlide}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              index === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <ResilientImage
              src={slide.src}
              alt={slide.alt[lang]}
              fallbackTitle={UI_COPY[lang].header.brand}
              className="w-full h-full object-cover object-center scale-[1.02]"
            />
          </div>
        ))}

        {/* Calm navy contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A2B4A]/94 via-[#1A2B4A]/76 to-[#1A2B4A]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A2B4A]/84 via-transparent to-[#1A2B4A]/20"
        />

        {/* Left-aligned Hero content — calm, scannable, zero badge overload */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 max-w-full text-[11px] sm:text-xs font-bold tracking-[0.02em] text-white/95 bg-white/12 border border-white/20 rounded-[10px] px-3 py-1 mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#93C5FD] shrink-0" aria-hidden="true" />
              <span className="truncate">{copy.location}</span>
            </p>

            <h1 className="text-[clamp(1.7rem,5.5vw,3.35rem)] font-extrabold leading-[1.18] tracking-tight mb-3.5">
              <span className="block text-white">{copy.titleLine1}</span>
              <span className="block text-[#E8F4FF] mt-1">{copy.titleLine2}</span>
            </h1>

            <p className="text-[0.9rem] sm:text-base text-white/90 leading-[1.7] mb-6 sm:mb-7 max-w-[48ch]">
              {copy.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={SHOP_CONTACT.callHref}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 sm:px-6 py-3 rounded-[10px] bg-[#FF6B1A] hover:bg-[#E55A0E] text-white text-sm sm:text-[0.95rem] font-bold transition-colors whitespace-nowrap shadow-sm"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.callBtn}</span>
                <span className="text-xs font-semibold text-white/90 tabular-nums hidden sm:inline">
                  • {SHOP_CONTACT.primaryPhoneDisplay}
                </span>
              </a>

              <a
                href={buildWhatsAppLink(heroWaText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 sm:px-6 py-3 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm sm:text-[0.95rem] font-bold transition-colors whitespace-nowrap shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.whatsappBtn}</span>
              </a>

              <a
                href={SHOP_CONTACT.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 sm:px-5 py-3 rounded-[10px] bg-white hover:bg-[#ECFDF5] text-[#15803D] border border-[#BBF7D0] text-sm sm:text-[0.95rem] font-bold transition-colors text-center shadow-sm"
              >
                <span>{copy.whatsappGroupBtn}</span>
              </a>
            </div>
          </div>

          {/* 3 Clean Interactive Slide Dots */}
          <div
            role="tablist"
            aria-label={lang === 'mr' ? 'स्लाईड निवडा' : 'Choose slide'}
            className="mt-9 flex items-center gap-2"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isCurrent = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${index + 1} / ${HERO_SLIDES.length}`}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? 'w-8 bg-white'
                      : 'w-2.5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
