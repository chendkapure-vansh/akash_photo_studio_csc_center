import { useEffect, useState } from 'react';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import LocationSection from './components/LocationSection';
import ServicesWorkspace from './components/ServicesWorkspace';
import TestimonialsSection from './components/TestimonialsSection';
import TrustBuilder from './components/TrustBuilder';
import VoterIdToast from './components/VoterIdToast';
import { SERVICE_CATEGORIES } from './data/content';
import { Language, ServiceCategoryId } from './types';

function readInitialServiceRoute(): {
  categoryId: ServiceCategoryId;
  subItemId: string;
  serviceId: string | null;
} {
  if (typeof window === 'undefined') {
    return { categoryId: 'csc', subItemId: 'all', serviceId: null };
  }
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('cat');
  const subParam = params.get('sub');
  const serviceParam = params.get('service');

  const matchedCat = SERVICE_CATEGORIES.find((c) => c.id === catParam);
  if (!matchedCat) {
    return { categoryId: 'csc', subItemId: 'all', serviceId: null };
  }

  const validSub =
    subParam && matchedCat.subItems.some((s) => s.id === subParam)
      ? subParam
      : 'all';

  return {
    categoryId: matchedCat.id,
    subItemId: validSub,
    serviceId: serviceParam,
  };
}

export default function App() {
  const initialRoute = readInitialServiceRoute();
  const [lang, setLang] = useState<Language>('mr');
  const [activeCategoryId, setActiveCategoryId] = useState<ServiceCategoryId>(
    initialRoute.categoryId
  );
  const [activeSubItemId, setActiveSubItemId] = useState<string>(
    initialRoute.subItemId
  );
  const [highlightedServiceId, setHighlightedServiceId] = useState<
    string | null
  >(initialRoute.serviceId);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
    document.title =
      lang === 'mr'
        ? 'आकाश फोटो स्टुडिओ & कॉमन सर्व्हिस सेंटर, अमरावती | Akash Photo Studio & CSC Center'
        : 'Akash Digital Photo Studio & CSC Center, Amravati';
  }, [lang]);

  // Clear temporary highlight ring after user settles on the deep-linked card
  useEffect(() => {
    if (!highlightedServiceId) return;
    const timer = window.setTimeout(() => {
      setHighlightedServiceId(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [highlightedServiceId]);

  const handleSetLanguage = (nextLang: Language) => {
    setLang(nextLang);
  };

  const handleSelectCategory = (
    categoryId: ServiceCategoryId,
    subItemId = 'all'
  ) => {
    setActiveCategoryId(categoryId);
    setActiveSubItemId(subItemId);
    setHighlightedServiceId(null);
  };

  const handleJumpToService = (
    categoryId: ServiceCategoryId,
    subItemId = 'all'
  ) => {
    setActiveCategoryId(categoryId);
    setActiveSubItemId(subItemId);
    setHighlightedServiceId(null);
    document.getElementById('services-hub')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-[#F0F6FF] text-[#1A2B4A] flex flex-col overflow-x-clip">
      {/* 01. Sticky Minimal Header */}
      <Header
        lang={lang}
        onSetLanguage={handleSetLanguage}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
        onJumpToService={(catId) => handleJumpToService(catId, 'all')}
      />

      <main className="flex-1">
        {/* 02. Clean 3-Slide Hero */}
        <Hero lang={lang} />

        {/* 03. Unified 7-Category Services Workspace */}
        <ServicesWorkspace
          lang={lang}
          activeCategoryId={activeCategoryId}
          activeSubItemId={activeSubItemId}
          highlightedServiceId={highlightedServiceId}
          mobileDrawerOpen={mobileDrawerOpen}
          onSetLanguage={handleSetLanguage}
          onSelectCategory={handleSelectCategory}
          onSelectSubItem={(sub) => {
            setActiveSubItemId(sub);
            setHighlightedServiceId(null);
          }}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
        />

        {/* 04. Compact Trust Builder Strip */}
        <TrustBuilder lang={lang} />

        {/* 05. Customer Testimonials */}
        <TestimonialsSection lang={lang} />

        {/* 06. Visit Us — Address, Timings, Real Numbers & Live Embedded Google Map */}
        <LocationSection lang={lang} />
      </main>

      {/* 07. 3-Column Footer */}
      <Footer lang={lang} onJumpToService={handleJumpToService} />

      {/* Centered Lost Voter ID Popup (10s on initial load, then every 60s after close) */}
      <VoterIdToast lang={lang} />

      {/* Sticky Bottom-Right WhatsApp Action */}
      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
