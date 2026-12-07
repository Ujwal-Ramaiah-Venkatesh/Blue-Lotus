import { useState } from 'react';
import { ChevronDown, Check, CalendarCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CEREMONY_RITUALS } from '../data/eventData';

interface WeddingAccordionProps {
  onBookCeremony: (ceremonyName: string) => void;
}

export function WeddingAccordion({ onBookCeremony }: WeddingAccordionProps) {
  const [openId, setOpenId] = useState<string>(CEREMONY_RITUALS[0].id);
  const activeCeremony =
    CEREMONY_RITUALS.find((c) => c.id === openId) ?? CEREMONY_RITUALS[0];

  return (
    <section className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
            Ceremonies & Rituals
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
            Every Ritual Styled With Cultural Precision
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Expand each ceremony below to preview how we adapt floral palettes, mandap carpentry,
            and acoustic ambience from morning Haldi to Varamahalakshmi home poojas.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {CEREMONY_RITUALS.map((ritual, idx) => {
              const isOpen = ritual.id === openId;
              return (
                <div
                  key={ritual.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-accent/55 bg-white shadow-card'
                      : 'border-brand/12 bg-white/75 hover:border-brand/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(ritual.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isOpen
                            ? 'bg-accent text-white'
                            : 'bg-brand-tint text-brand'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-brand-deep sm:text-xl">
                          {ritual.title}
                        </h3>
                        <p className="truncate text-xs text-muted">{ritual.tagline}</p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-accent-dark' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-brand/10 px-5 pb-5 pt-4 sm:px-6">
                          {/* Mobile inline image preview */}
                          <div className="mb-4 overflow-hidden rounded-xl lg:hidden">
                            <img
                              src={ritual.image}
                              alt={ritual.title}
                              className="aspect-[16/10] w-full object-cover"
                            />
                          </div>

                          <p className="text-sm leading-relaxed text-muted">
                            {ritual.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {ritual.details.map((d) => (
                              <span
                                key={d}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-canvas-warm px-3 py-1.5 text-xs font-medium text-brand-deep"
                              >
                                <Check className="h-3.5 w-3.5 text-accent-dark" />
                                {d}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => onBookCeremony(`Ceremony: ${ritual.title}`)}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-brand-dark"
                          >
                            <CalendarCheck className="h-3.5 w-3.5 text-accent-light" />
                            <span>Enquire for {ritual.title.split('&')[0].trim()}</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Photography Frame */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-brand/15 bg-white p-3 shadow-editorial">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCeremony.id}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.28 }}
                  className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-brand-deep"
                >
                  <img
                    src={activeCeremony.image}
                    alt={activeCeremony.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="inline-block rounded-md bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      Blue Lotus Real Setup
                    </span>
                    <p className="mt-2 font-serif text-xl font-semibold text-white">
                      {activeCeremony.title}
                    </p>
                    <p className="mt-1 text-xs text-white/80">{activeCeremony.tagline}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
