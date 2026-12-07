import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { SERVICE_PILLARS } from '../data/eventData';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
              Core Capabilities
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Full-Spectrum Event & Catering Production
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every pillar — mandap design, South Indian banana-leaf catering, live music, and lighting
            — is coordinated seamlessly by one Davangere team.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICE_PILLARS.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-brand/12 bg-white shadow-card transition-all duration-300 hover:border-accent/45 hover:shadow-editorial sm:grid-cols-12"
            >
              <div className="relative aspect-[16/10] sm:aspect-auto sm:col-span-5 overflow-hidden bg-brand-deep">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-accent-light backdrop-blur-sm">
                  {service.tag}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-deep">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs font-medium text-ink">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireService(`Service: ${service.title}`)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:text-accent-dark"
                >
                  <span>Book This Service</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
