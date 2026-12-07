import { motion } from 'framer-motion';
import { EXPERIENCE_STATS, PROCESS_STEPS } from '../data/eventData';

export function ExperienceProcessSection() {
  return (
    <section className="bg-brand-deep py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Story + Stats Strip */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-md border border-accent-light/35 bg-accent/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-light">
              The Blue Lotus Promise
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              We Create. You Celebrate.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Based in MCC A Block, Davangere, Blue Lotus Event Planners unites in-house floral
              artistry, temple mandap fabrication, culinary catering coordination, and live stage
              entertainment under one accountable roof — so families stay fully present in every
              ritual.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
            {EXPERIENCE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm"
              >
                <p className="font-serif text-2xl font-semibold text-accent-light sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Stress-Free Planning Process */}
        <div className="mt-14 border-t border-white/15 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light">
                4-Step Planning Timeline
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white sm:text-3xl">
                From First Call to Final Curtain
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="relative rounded-2xl border border-white/15 bg-brand-dark/70 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white shadow-sm">
                  {item.step}
                </span>
                <h4 className="mt-4 font-serif text-lg font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
