import { Clock, MapPin, Phone } from 'lucide-react';
import { SHOP_CONTACT, UI_COPY } from '../data/content';
import { Language } from '../types';

interface LocationSectionProps {
  lang: Language;
}

export default function LocationSection({ lang }: LocationSectionProps) {
  const copy = UI_COPY[lang].location;

  return (
    <section
      id="location"
      className="py-14 sm:py-[68px] bg-[#FFFFFF] border-b border-[#E8F0FE] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-[1.75rem] sm:text-[2rem] font-extrabold text-[#1A2B4A] leading-tight tracking-tight mb-7">
          {copy.heading}
        </h2>

        {/* 2-Column Split: Left Address, Single Timing & Real Phones | Right Blank Map Slot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Info Card */}
          <div className="lg:col-span-5 app-card p-[22px] flex flex-col justify-center">
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#E8F4FF] border border-[#C8E0FF] text-[#1A6FD4] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4] mb-1">
                    {copy.addressLabel}
                  </p>
                  <p className="text-[0.95rem] font-semibold text-[#1A2B4A] leading-[1.65]">
                    {copy.addressText}
                  </p>
                </div>
              </div>

              {/* Single Timing */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#E8F0FE]">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#E8F4FF] border border-[#C8E0FF] text-[#1A6FD4] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4]">
                    {copy.timingLabel}
                  </p>
                  <p className="text-[0.95rem] font-semibold text-[#1A2B4A] leading-[1.6] tabular-nums">
                    {copy.timingText}
                  </p>
                </div>
              </div>

              {/* Both Real Phone Numbers */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-[#E8F0FE]">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-[#E8F4FF] border border-[#C8E0FF] text-[#1A6FD4] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.05em] text-[#1A6FD4] mb-1">
                    {copy.phoneLabel}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] font-bold text-[#1A2B4A] tabular-nums">
                    <a
                      href={SHOP_CONTACT.callHref}
                      className="hover:text-[#1A6FD4] transition-colors"
                    >
                      {SHOP_CONTACT.primaryPhoneDisplay}
                    </a>
                    <span className="text-[#CBD5E1]">/</span>
                    <a
                      href={SHOP_CONTACT.secondaryCallHref}
                      className="hover:text-[#1A6FD4] transition-colors"
                    >
                      {SHOP_CONTACT.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Google Maps Embed Card */}
          <div className="lg:col-span-7 app-card overflow-hidden !p-0 border-[#C8E0FF] bg-[#F8FBFF] flex flex-col min-h-[300px] sm:min-h-[360px]">
            <iframe
              title={
                lang === 'mr'
                  ? 'आकाश डिजिटल फोटो स्टुडिओ, अमरावती नकाशा'
                  : 'Akash Digital Photo Studio, Amravati Map'
              }
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7453.667374561022!2d77.76999139357912!3d20.9190098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd6a5ffc97cab77%3A0x4686186e24c0c32b!2sAkash%20Photo%20Studio%20%26%20Comen%20Service%20Center%20(CSC)!5e0!3m2!1sen!2sus!4v1797448085433!5m2!1sen!2sus"
              className="w-full flex-1 min-h-[250px] sm:min-h-[310px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="px-4 py-3 bg-[#F8FBFF] border-t border-[#C8E0FF] flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-semibold text-[#1A2B4A] truncate">
                {lang === 'mr'
                  ? 'आकाश डिजिटल फोटो स्टुडिओ, अमरावती'
                  : 'Akash Digital Photo Studio, Amravati'}
              </p>
              <a
                href="https://maps.app.goo.gl/xo9Ftt1UxgZDJA738"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] bg-[#1A6FD4] hover:bg-[#155BB0] text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'mr' ? 'Google Maps वर पहा' : 'Open in Google Maps'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
