import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './components/Header';
import { EmergencyFooterSection } from './components/EmergencyFooterSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { EASE_LUXURY } from './components/MotionPrimitives';
import { LuxuryMotionChrome } from './components/LuxuryMotionChrome';
import { useScrollReveal } from './hooks/useScrollReveal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProcessPage } from './pages/ProcessPage';
import { RatesPage } from './pages/RatesPage';
import { ContactPage } from './pages/ContactPage';
import type { ServiceId, VehicleId, ZoneId } from './config/business';
import {
  buildPageHash,
  getPageTitle,
  parsePageFromHash,
  type PageId,
} from './utils/router';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'inicio'
  );
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>('plataforma');
  const [selectedVehicleId, setSelectedVehicleId] = useState<VehicleId>('auto');
  const [selectedZoneId, setSelectedZoneId] = useState<ZoneId>('gye-norte');

  // Layer 2: Lenis smooth scroll + GSAP ScrollTrigger synced per route
  useScrollReveal(activePage);

  // Keep document title & browser history synced with active page
  useEffect(() => {
    document.title = getPageTitle(activePage);
  }, [activePage]);

  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(parsePageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const handleNavigate = useCallback((pageId: PageId) => {
    setActivePage(pageId);
    const nextHash = buildPageHash(pageId);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSelectServiceFromCatalog = useCallback(
    (serviceId: ServiceId) => {
      setSelectedServiceId(serviceId);
      handleNavigate('tarifas');
    },
    [handleNavigate]
  );

  const renderPage = () => {
    switch (activePage) {
      case 'servicios':
        return (
          <ServicesPage
            onNavigate={handleNavigate}
            onSelectService={handleSelectServiceFromCatalog}
          />
        );
      case 'como-funciona':
        return <ProcessPage onNavigate={handleNavigate} />;
      case 'tarifas':
        return (
          <RatesPage
            selectedServiceId={selectedServiceId}
            selectedVehicleId={selectedVehicleId}
            selectedZoneId={selectedZoneId}
            onChangeService={setSelectedServiceId}
            onChangeVehicle={setSelectedVehicleId}
            onChangeZone={setSelectedZoneId}
            onNavigate={handleNavigate}
          />
        );
      case 'contacto':
        return <ContactPage />;
      case 'inicio':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectService={handleSelectServiceFromCatalog}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#040E22] text-[#F7F9FC]">
        <LuxuryMotionChrome routeKey={activePage} />
        <Header activeSection={activePage} onNavigate={handleNavigate} />

        <main className="w-full flex-1 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE_LUXURY }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <EmergencyFooterSection onNavigate={handleNavigate} />
        <MobileBottomBar activeSection={activePage} onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
