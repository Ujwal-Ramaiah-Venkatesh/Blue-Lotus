import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Images, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SPOTLIGHT_SETUPS } from '../data/eventData';

interface SignatureShowcaseProps {
  onBookSetup: (setupTitle: string) => void;
  onExploreGallery: () => void;
}

export function SignatureShowcase({ onBookSetup, onExploreGallery }: SignatureShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const spotlightCardRef = useRef<HTMLDivElement | null>(null);
  const activeSetup = SPOTLIGHT_SETUPS[activeIndex];

  const handleSelectSetup = (index: number) => {
    setActiveIndex(index);

    // Smoothly scroll back up to the top of the Spotlight card whenever off-screen
    if (spotlightCardRef.current) {
      const rect = spotlightCardRef.current.getBoundingClientRect();
      const headerOffset = window.innerWidth >= 768 ? 92 : 76;
      if (rect.top < headerOffset || rect.top > window.innerHeight * 0.55) {
        const targetY = window.scrollY + rect.top - headerOffset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="bg-canvas-warm py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-md border border-brand/20 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Signature Spotlight
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Five Real Setups, Crafted In Davangere
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Select any setup below to inspect its architecture, floral detailing, and lighting
            composition.
          </p>
        </div>

        {/* Main Spotlight Card */}
        <div
          ref={spotlightCardRef}
          className="mt-8 overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-editorial"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSetup.id}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.4, y: -6 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Photo */}
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[430px] lg:col-span-7 overflow-hidden bg-brand-deep">
                <img
                  src={activeSetup.image}
                  alt={activeSetup.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-brand-deep/20" />
                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-sm">
                    {activeSetup.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <MapPin className="h-3 w-3 text-accent-light" />
                    {activeSetup.location}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 rounded-md bg-brand-deep/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  0{activeIndex + 1} / 0{SPOTLIGHT_SETUPS.length}
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
                    Featured Production
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-brand-deep sm:text-3xl">
                    {activeSetup.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{activeSetup.summary}</p>

                  {/* 3 Highlight Chips */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeSetup.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-brand/15 bg-canvas px-3 py-1.5 text-xs font-medium text-brand-deep"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onBookSetup(`Setup: ${activeSetup.title}`)}
                    className="btn-architectural-primary group flex-1"
                  >
                    <span>Book This Exact Setup</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onExploreGallery}
                    className="btn-architectural-ghost"
                  >
                    <Images className="h-4 w-4 text-brand" />
                    <span>Full Gallery</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 5 Clickable Thumbnail Selector Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SPOTLIGHT_SETUPS.map((setup, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={setup.id}
                type="button"
                onClick={() => handleSelectSetup(index)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 ${
                  isActive
                    ? 'border-accent bg-white ring-2 ring-accent/35 shadow-card'
                    : 'border-brand/15 bg-white/80 hover:border-accent/50 hover:bg-white'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-deep">
                  <img
                    src={setup.image}
                    alt={setup.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? 'bg-accent text-white' : 'bg-brand-deep/80 text-white/90'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-dark">
                    {setup.category}
                  </p>
                  <p className="mt-0.5 line-clamp-2 font-serif text-xs font-semibold text-brand-deep sm:text-sm">
                    {setup.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
