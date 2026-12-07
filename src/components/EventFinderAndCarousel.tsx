import { useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search, Sparkles, X } from 'lucide-react';

interface ThemeCard {
  id: string;
  title: string;
  category: string;
  tag: string;
  keywords: string;
  image: string;
  summary: string;
}

const FEATURED_THEMES: ThemeCard[] = [
  {
    id: 'theme-lotus',
    title: '3D Lotus Reception Stage',
    category: 'Receptions',
    tag: 'Signature',
    keywords: 'lotus reception stage floral chandelier wedding evening',
    image: '/images/spotlight-lotus-stage.jpg',
    summary: 'Layered sculpted lotus petals with suspended blooms and warm uplighting.',
  },
  {
    id: 'theme-temple',
    title: 'Golden Gopuram Mandapam',
    category: 'Weddings',
    tag: 'Muhurtham',
    keywords: 'temple gopuram mandap wedding muhurtham pillars jasmine',
    image: '/images/celebration-weddings.jpg',
    summary: 'Carved temple pillars dressed with fresh jasmine and maroon velvet drapes.',
  },
  {
    id: 'theme-pooja',
    title: 'Varamahalakshmi Lotus Altar',
    category: 'Home & Pooja',
    tag: 'Traditional',
    keywords: 'varamahalakshmi pooja home altar lotus brass lamp naming seemantham',
    image: '/images/celebration-traditional.jpg',
    summary: 'Handcrafted golden lotus relief backdrop with banana leaves and brass diyas.',
  },
  {
    id: 'theme-tunnel',
    title: 'Starry Fairy-Light Tunnel',
    category: 'Venue Entry',
    tag: 'Evening FX',
    keywords: 'fairy light tunnel entry outdoor lawn reception walkway',
    image: '/images/spotlight-light-tunnel.jpg',
    summary: 'Warm-white micro-LED arched promenade for magical guest arrivals.',
  },
  {
    id: 'theme-haldi',
    title: 'Marigold Haldi Jhula Swing',
    category: 'Pre-Wedding',
    tag: 'Haldi',
    keywords: 'haldi marigold jhula swing yellow floral prewedding',
    image: '/images/ritual-haldi.jpg',
    summary: 'Vibrant marigold floral swing and brass uruli setup for turmeric mornings.',
  },
  {
    id: 'theme-moon',
    title: 'Crescent Moon Couple Entry',
    category: 'Entertainment',
    tag: 'Grand Entry',
    keywords: 'couple entry moon winged dancers music dry ice fog reception',
    image: '/images/spotlight-couple-entry.jpg',
    summary: 'Illuminated crescent reveal with choreographed wing dancers and low fog.',
  },
  {
    id: 'theme-birthday',
    title: 'Glowing Butterfly Birthday',
    category: 'Birthdays',
    tag: 'Kids & Milestones',
    keywords: 'birthday butterfly wings balloon arch kids milestone celebration',
    image: '/images/gallery-20.jpg',
    summary: 'Illuminated butterfly wings with pastel balloons and cake plinth styling.',
  },
  {
    id: 'theme-catering',
    title: 'Banana-Leaf Banquet Hall',
    category: 'Catering',
    tag: 'Culinary',
    keywords: 'catering food banquet dining south indian banana leaf feast lunch dinner',
    image: '/images/service-catering.jpg',
    summary: 'Traditional Karnataka banana-leaf feasts & multi-cuisine live counters.',
  },
];

const QUICK_INTENTS = [
  'All',
  'Weddings',
  'Receptions',
  'Home & Pooja',
  'Birthdays',
  'Catering',
  'Entertainment',
];

interface EventFinderAndCarouselProps {
  onSelectTheme: (themeTitle: string) => void;
}

export function EventFinderAndCarousel({ onSelectTheme }: EventFinderAndCarouselProps) {
  const [query, setQuery] = useState('');
  const [activeChip, setActiveChip] = useState('All');
  const railRef = useRef<HTMLDivElement | null>(null);

  const filteredThemes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FEATURED_THEMES.filter((item) => {
      const matchesChip =
        activeChip === 'All' ||
        item.category.toLowerCase().includes(activeChip.toLowerCase()) ||
        item.keywords.toLowerCase().includes(activeChip.toLowerCase());
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesChip && matchesQuery;
    });
  }, [query, activeChip]);

  const scrollRail = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const step = Math.min(360, railRef.current.clientWidth * 0.85);
    railRef.current.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-canvas py-14 md:py-20 border-b border-brand/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SOSParty-inspired "What Are You Planning?" Discovery Header + Search */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
              <Sparkles className="h-3 w-3" />
              Instant Discovery
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              What Are You Planning?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Search or tap a celebration style to explore signature Blue Lotus themes crafted in
              Davangere.
            </p>
          </div>

          {/* Search Input + Carousel Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mandap, haldi, pooja..."
                aria-label="Search celebration themes"
                className="w-full rounded-xl border border-brand/20 bg-white py-2.5 pl-10 pr-9 text-sm text-ink shadow-sm outline-none transition-colors focus:border-accent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-brand-deep"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail('left')}
                aria-label="Scroll themes left"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-white text-brand-deep shadow-sm transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('right')}
                aria-label="Scroll themes right"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-white text-brand-deep shadow-sm transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Intention Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {QUICK_INTENTS.map((chip) => {
            const active = activeChip === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setActiveChip(chip)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-brand-deep text-white shadow-sm'
                    : 'border border-brand/15 bg-white text-brand hover:border-accent/60'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap-Scroll Theme Carousel */}
        {filteredThemes.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-brand/15 bg-white p-8 text-center">
            <p className="font-serif text-lg font-semibold text-brand-deep">
              No exact theme match for “{query}”
            </p>
            <p className="mt-1 text-sm text-muted">
              We craft custom themes for any occasion — clear your search or request a custom
              concept.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveChip('All');
              }}
              className="btn-architectural-teal mt-4"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            ref={railRef}
            className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {filteredThemes.map((item) => (
              <article
                key={item.id}
                className="group relative w-[270px] shrink-0 snap-start overflow-hidden rounded-2xl border border-brand/12 bg-brand-deep shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial sm:w-[300px]"
              >
                <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/35 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-light backdrop-blur-sm">
                    {item.tag}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                      {item.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectTheme(`Theme: ${item.title}`)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-light transition-colors hover:text-white"
                    >
                      <span>Enquire This Theme</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
