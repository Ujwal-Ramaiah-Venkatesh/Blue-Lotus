import { useEffect, useState } from 'react';
import { ArrowUpRight, Sparkles, Star, Users, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_INFO, HERO_MEDIA } from '../data/eventData';

interface HeroProps {
  onViewPackages: () => void;
  onOpenBooking: (preset?: string) => void;
}

const ROTATING_WORDS = ['Sacred', 'Royal', 'Bespoke', 'Joyful'];

const MARQUEE_ITEMS = [
  'Kalyana Mantapa Mandaps',
  '3D Lotus Reception Stages',
  'South Indian Banana-Leaf Feasts',
  'Varamahalakshmi Home Poojas',
  'Starry Fairy-Light Tunnels',
  'Live Wedding Orchestras',
  'Haldi Marigold Swings',
  'Theme Birthday Galas',
];

export function Hero({ onViewPackages, onOpenBooking }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <section
        id="home"
        className="hero-viewport relative flex w-full items-center justify-center overflow-hidden bg-brand-deep"
      >
        {/* Desktop 16:9 Art-Directed Background */}
        <img
          src={HERO_MEDIA.desktopImage}
          alt="Blue Lotus sculpted lotus reception stage in Davangere"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Mobile 3:4 / 4:5 Art-Directed Background */}
        <img
          src={HERO_MEDIA.mobileImage}
          alt="Blue Lotus golden fairy-light ceremony walkway"
          className="block md:hidden absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Rich Multi-Layer Gradient Scrim for 100% Text Legibility */}
        <div className="absolute inset-0 bg-brand-deep/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/85 via-brand-deep/45 to-brand-deep/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,33,40,0.45)_0%,rgba(10,33,40,0.82)_100%)]" />

        {/* Centered Editorial Content */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-lg border border-accent-light/35 bg-brand-deep/65 px-3.5 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-light" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light">
              {BRAND_INFO.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3">
              <span>Crafting</span>
              <span className="relative inline-block min-w-[3.6ch] text-accent-light">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="inline-block"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span className="block italic font-normal text-accent-light">
              Timeless Celebrations
            </span>
          </motion.h1>

          {/* 1-Line Specialty Bar */}
          <motion.p
            initial={{ opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-white/90 sm:text-sm"
          >
            Weddings • Temple Mandaps • Catering • Milestone Galas
          </motion.p>

          {/* Concise Desktop Subtitle */}
          <motion.p
            initial={{ opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="hidden md:block mt-3 max-w-xl text-sm leading-relaxed text-white/80 lg:text-base"
          >
            Bespoke Karnataka wedding architecture, Varamahalakshmi pooja sanctuaries, and authentic
            South Indian banquet hospitality across Davangere.
          </motion.p>

          {/* 2 Distinct Architectural Action Buttons */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
          >
            <button
              type="button"
              onClick={onViewPackages}
              className="btn-architectural-primary group w-full sm:w-auto"
            >
              <span>View Packages</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking('Hero Consultation Inquiry')}
              className="btn-architectural-outline group w-full sm:w-auto"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-4 w-4 text-accent-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>

        {/* Desktop/Tablet Bottom Trust Bar — hidden on mobile so it never collides with MobileBottomNav */}
        <div className="hidden md:block absolute bottom-5 left-0 right-0 z-10 px-6">
          <div className="mx-auto flex max-w-3xl items-center justify-center gap-6 rounded-xl border border-white/15 bg-brand-deep/75 px-6 py-3 text-xs text-white/90 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Star className="h-3.5 w-3.5 fill-accent-light text-accent-light" />
              <span className="font-semibold">{BRAND_INFO.rating} Rating</span>
              <span className="text-white/65">({BRAND_INFO.reviewCount} Reviews)</span>
            </div>
            <span className="h-3.5 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <Users className="h-3.5 w-3.5 text-accent-light" />
              <span>{BRAND_INFO.capacityRange}</span>
            </div>
            <span className="h-3.5 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent-light" />
              <span>{BRAND_INFO.city}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Continuous Specialty Marquee Strip (inspired by SOSParty trust ribbon) */}
      <div className="w-full overflow-hidden border-y border-white/10 bg-brand-dark py-3 text-white">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
