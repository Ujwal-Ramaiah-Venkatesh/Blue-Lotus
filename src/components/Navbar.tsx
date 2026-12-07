import { CalendarCheck, Phone } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { BRAND_INFO } from '../data/eventData';

export type NavSectionId = 'home' | 'services' | 'gallery' | 'brochures' | 'contact';

export const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'brochures', label: 'Brochures' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onOpenBooking: (preset?: string) => void;
}

export function Navbar({ activeSection, onNavigate, onOpenBooking }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 h-16 md:h-[4.75rem] w-full border-b border-brand/10 bg-canvas/95 backdrop-blur-md">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute left-0 right-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-brand via-accent to-accent-light"
      />

      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Client Emblem + Brand Name + City */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex min-w-0 items-center gap-2.5 text-left focus:outline-none"
          aria-label="Go to top of Blue Lotus Event Planners"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/15 bg-white p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo-mark.png"
              alt="Blue Lotus emblem"
              className="h-full w-full object-contain"
            />
          </span>
          <div className="min-w-0">
            <span className="block whitespace-nowrap font-serif text-base font-semibold tracking-tight text-brand-deep sm:text-lg">
              Blue Lotus
            </span>
            <span className="block md:hidden lg:block truncate text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              Davangere • Event Planners
            </span>
          </div>
        </button>

        {/* Center (md+): Exact same 5 primary links as Mobile */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-2" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-[11px] lg:text-xs font-semibold uppercase tracking-[0.09em] lg:tracking-[0.11em] transition-colors ${
                  isActive
                    ? 'text-brand-deep bg-brand-tint/80'
                    : 'text-muted hover:text-brand-deep hover:bg-brand-tint/40'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-accent" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Subtle Call on lg+ + Single Crisp Booking CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-xl border border-brand/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-brand transition-colors hover:border-accent/60 hover:text-brand-deep"
          >
            <Phone className="h-3.5 w-3.5 text-accent" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-white shadow-sm transition-all duration-200 hover:bg-accent-dark active:scale-[0.98] sm:px-4 md:text-xs"
          >
            <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="md:hidden">Book Now</span>
            <span className="hidden md:inline lg:hidden">Book</span>
            <span className="hidden lg:inline">Book Consultation</span>
          </button>
        </div>
      </div>
    </header>
  );
}
