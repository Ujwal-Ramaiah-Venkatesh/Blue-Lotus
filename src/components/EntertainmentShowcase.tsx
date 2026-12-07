import { ArrowUpRight, Music, Sparkles } from 'lucide-react';

interface ArtistHighlight {
  id: string;
  role: string;
  title: string;
  subtitle: string;
  image: string;
}

const ENTERTAINMENT_HIGHLIGHTS: ArtistHighlight[] = [
  {
    id: 'ent-lotus-dancers',
    role: 'Stage Performers',
    title: 'Lotus-Petal Dance Troupe',
    subtitle: 'Synchronised floral-costume welcome performances amidst cool dry-ice mist.',
    image: '/images/service-entertainment.jpg',
  },
  {
    id: 'ent-winged-moon',
    role: 'Couple Reveal',
    title: 'Winged & Crescent Entry',
    subtitle: 'White-wing angelic performers escorting the couple onto an illuminated moon stage.',
    image: '/images/spotlight-couple-entry.jpg',
  },
  {
    id: 'ent-peacock-royal',
    role: 'Royal Escort',
    title: 'Peacock-Feather Procession',
    subtitle: 'Grand traditional entry framed by towering peacock plumes and ceremonial music.',
    image: '/images/gallery-02.jpg',
  },
  {
    id: 'ent-orchestra',
    role: 'Live Music & Sound',
    title: 'Orchestra, Nadaswaram & MC',
    subtitle: 'Curated live singers, classical Nadaswaram ensembles, DJs, and multilingual emcees.',
    image: '/images/service-production.jpg',
  },
];

interface EntertainmentShowcaseProps {
  onBookEntertainment: (preset: string) => void;
}

export function EntertainmentShowcase({ onBookEntertainment }: EntertainmentShowcaseProps) {
  return (
    <section className="bg-canvas py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
              <Music className="h-3 w-3" />
              Live Talent & Entries
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Entertainment & Grand Entry Curations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Elevate your reception and sangeet with Blue Lotus’s curated roster of dancers, live
            orchestras, Nadaswaram players, and visual stage entries.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ENTERTAINMENT_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-brand/12 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-editorial"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-deep">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-accent-light backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" />
                    {item.role}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-brand-deep">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.subtitle}</p>
                </div>
              </div>

              <div className="border-t border-brand/10 px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => onBookEntertainment(`Entertainment: ${item.title}`)}
                  className="inline-flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.11em] text-brand transition-colors group-hover:text-accent-dark"
                >
                  <span>Check Availability</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
