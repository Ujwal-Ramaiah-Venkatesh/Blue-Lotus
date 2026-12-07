import { useCallback, useEffect, useState } from 'react';
import { SplashLoader } from './components/SplashLoader';
import { Navbar, NavSectionId } from './components/Navbar';
import { Hero } from './components/Hero';
import { CelebrationsGrid } from './components/CelebrationsGrid';
import { EventFinderAndCarousel } from './components/EventFinderAndCarousel';
import { SignatureShowcase } from './components/SignatureShowcase';
import { ExperienceProcessSection } from './components/ExperienceProcessSection';
import { WeddingAccordion } from './components/WeddingAccordion';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { EntertainmentShowcase } from './components/EntertainmentShowcase';
import { BrochuresSection } from './components/BrochuresSection';
import { RealMomentsGallery } from './components/RealMomentsGallery';
import { ConsultationSection } from './components/ConsultationSection';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DesktopConcierge } from './components/DesktopConcierge';

const TRACKED_SECTIONS: NavSectionId[] = [
  'home',
  'services',
  'brochures',
  'gallery',
  'contact',
];

export function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activePackageTab, setActivePackageTab] = useState('weddings');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState('');

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenBooking = useCallback((preset = '') => {
    setBookingPreset(preset);
    setBookingModalOpen(true);
  }, []);

  const handleSelectCelebrationTab = useCallback((tabId: string) => {
    setActivePackageTab(tabId);
    const el = document.getElementById('packages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection('home');
        return;
      }
      const marker = window.scrollY + 180;
      let current: NavSectionId = 'home';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-canvas text-ink">
      {!splashDone && <SplashLoader onComplete={() => setSplashDone(true)} />}

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      <main>
        <Hero
          onViewPackages={() => {
            const el = document.getElementById('packages');
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          onOpenBooking={handleOpenBooking}
        />

        <CelebrationsGrid onSelectCategoryTab={handleSelectCelebrationTab} />

        <EventFinderAndCarousel onSelectTheme={(theme) => handleOpenBooking(theme)} />

        <SignatureShowcase
          onBookSetup={(title) => handleOpenBooking(title)}
          onExploreGallery={() => handleNavigate('gallery')}
        />

        <ExperienceProcessSection />

        <WeddingAccordion onBookCeremony={(ceremony) => handleOpenBooking(ceremony)} />

        <PackagesSection
          activeTab={activePackageTab}
          onChangeTab={setActivePackageTab}
          onSelectPackage={(pkg) => handleOpenBooking(pkg)}
        />

        <ServicesSection onEnquireService={(svc) => handleOpenBooking(svc)} />

        <EntertainmentShowcase onBookEntertainment={(ent) => handleOpenBooking(ent)} />

        <BrochuresSection />

        <RealMomentsGallery />

        <ConsultationSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <MobileBottomNav activeSection={activeSection} onNavigate={handleNavigate} />

      <DesktopConcierge />

      <BookingModal
        isOpen={bookingModalOpen}
        presetNote={bookingPreset}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}

export default App;
