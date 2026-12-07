import { ArrowRight, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { CELEBRATIONS_GRID } from '../data/eventData';

interface CelebrationsGridProps {
  onSelectCategoryTab: (tabId: string) => void;
}

export function CelebrationsGrid({ onSelectCategoryTab }: CelebrationsGridProps) {
  return (
    <section className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
              What We Curate
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Celebrations Crafted Around Tradition
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every gathering — from sacred home poojas to 2,500-guest Kalyana Mantapa weddings — is
            styled with fresh floristry, custom stagecraft, and warm hospitality.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CELEBRATIONS_GRID.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-editorial"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-deep">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-light backdrop-blur-sm">
                  {item.tag}
                </span>
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1.5 text-[11px] font-medium text-white/95">
                  <Users className="h-3.5 w-3.5 text-accent-light" />
                  <span>{item.capacity}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategoryTab(item.packageTab)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand transition-colors group-hover:text-accent-dark"
                >
                  <span>Explore Packages</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
