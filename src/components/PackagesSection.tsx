import { useState } from 'react';
import { Check, SlidersHorizontal, Sparkles, ArrowUpRight, Users } from 'lucide-react';
import { PACKAGE_CATEGORIES } from '../data/eventData';

interface PackagesSectionProps {
  activeTab: string;
  onChangeTab: (tabId: string) => void;
  onSelectPackage: (packageLabel: string) => void;
}

const GUEST_TIERS = ['50 – 150 Guests', '150 – 400 Guests', '400 – 1,000 Guests', '1,000 – 2,500+ Guests'];

const MODULAR_SERVICES = [
  'Mandap & Stage Decor',
  'Banana-Leaf / Buffet Catering',
  'Live Orchestra & Couple Entry',
  'Fairy-Light Tunnel & Sound',
];

export function PackagesSection({
  activeTab,
  onChangeTab,
  onSelectPackage,
}: PackagesSectionProps) {
  const [guestTier, setGuestTier] = useState(GUEST_TIERS[1]);
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Mandap & Stage Decor',
    'Banana-Leaf / Buffet Catering',
  ]);

  const currentCategory =
    PACKAGE_CATEGORIES.find((cat) => cat.id === activeTab) ?? PACKAGE_CATEGORIES[0];

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? (prev.length > 1 ? prev.filter((m) => m !== mod) : prev) : [...prev, mod]
    );
  };

  return (
    <section id="packages" className="bg-canvas-warm py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-md border border-brand/20 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Curated Packages
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
            Tailored Tiers For Every Celebration
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Select your celebration category below. Every tier is customizable to your venue in
            Davangere, guest count, and preferred cuisine.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {PACKAGE_CATEGORIES.map((cat) => {
            const isSelected = cat.id === currentCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeTab(cat.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-all sm:px-5 ${
                  isSelected
                    ? 'bg-brand-deep text-white shadow-card'
                    : 'border border-brand/15 bg-white text-brand hover:border-accent/60 hover:text-brand-deep'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3 Clean Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {currentCategory.tiers.map((tier) => {
            const isRecommended = Boolean(tier.recommended);
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all ${
                  isRecommended
                    ? 'border-accent bg-brand-deep text-white shadow-editorial lg:-translate-y-1.5'
                    : 'border-brand/15 bg-white text-ink shadow-card'
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-md bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    {tier.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-serif text-2xl font-semibold ${
                        isRecommended ? 'text-white' : 'text-brand-deep'
                      }`}
                    >
                      {tier.tierName}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium ${
                        isRecommended
                          ? 'bg-white/10 text-accent-light'
                          : 'bg-brand-tint text-brand'
                      }`}
                    >
                      <Users className="h-3 w-3" />
                      {tier.guestRange}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                      isRecommended ? 'text-accent-light' : 'text-accent-dark'
                    }`}
                  >
                    {tier.priceHint}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isRecommended ? 'text-white/80' : 'text-muted'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-current/10 pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isRecommended ? 'text-accent-light' : 'text-accent-dark'
                          }`}
                        />
                        <span className={isRecommended ? 'text-white/90' : 'text-ink'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectPackage(`${currentCategory.label} — ${tier.tierName} (${tier.guestRange})`)
                  }
                  className={`mt-8 w-full group ${
                    isRecommended ? 'btn-architectural-primary' : 'btn-architectural-teal'
                  }`}
                >
                  <span>Request Custom Quote</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Modular Custom Bundle Builder (inspired by SOSParty's modular pricing approach) */}
        <div className="mt-12 rounded-2xl border border-brand/15 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-tint px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                <SlidersHorizontal className="h-3 w-3" />
                Modular Event Builder
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-brand-deep">
                Build Your Own Custom Bundle
              </h3>
              <p className="mt-1 text-sm text-muted">
                Pick your expected guest count and toggle only the services you need for an instant
                tailored quote.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectPackage(
                  `Custom Bundle (${currentCategory.label} | ${guestTier} | ${selectedModules.join(' + ')})`
                )
              }
              className="btn-architectural-primary shrink-0 group"
            >
              <span>Get Custom Bundle Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-brand/10 pt-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep">
                1. Expected Guest Count
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {GUEST_TIERS.map((gt) => {
                  const active = gt === guestTier;
                  return (
                    <button
                      key={gt}
                      type="button"
                      onClick={() => setGuestTier(gt)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                        active
                          ? 'border-accent bg-accent/10 text-brand-deep'
                          : 'border-brand/15 bg-canvas text-muted hover:border-brand/35'
                      }`}
                    >
                      {gt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep">
                2. Select Services Included ({selectedModules.length} selected)
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MODULAR_SERVICES.map((mod) => {
                  const checked = selectedModules.includes(mod);
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => toggleModule(mod)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        checked
                          ? 'border-brand bg-brand-deep text-white'
                          : 'border-brand/15 bg-canvas text-ink hover:border-accent/50'
                      }`}
                    >
                      <span>{mod}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                          checked ? 'bg-accent text-white' : 'bg-white text-transparent border border-brand/20'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
