import { FormEvent, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
} from 'lucide-react';
import { BRAND_INFO, TESTIMONIALS } from '../data/eventData';

export function ConsultationSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding & Mandapam');
  const [eventDate, setEventDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello Blue Lotus Event Planners!`,
      `Name: ${name || 'Guest'}`,
      `Phone: ${phone || 'Not provided'}`,
      `Event Type: ${eventType}`,
      `Tentative Date: ${eventDate || 'Flexible / To be discussed'}`,
      `Please share availability and package details.`,
    ].join('\n');

    const waUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-canvas-warm py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3-Card Bento Trust Strip (inspired by SOSParty proof bento) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-14">
          <div className="flex flex-col justify-between rounded-2xl border border-brand/12 bg-white p-6 shadow-card">
            <div className="flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <div className="mt-6">
              <p className="font-serif text-2xl font-semibold text-brand-deep">
                {BRAND_INFO.rating}★ Verified Rating
              </p>
              <p className="mt-1 text-xs text-muted">
                Rated across {BRAND_INFO.reviewCount} client reviews in Davangere
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-brand-deep p-6 text-white shadow-editorial">
            <span className="inline-block w-fit rounded-md bg-accent/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
              360° Event Command
            </span>
            <div className="mt-6">
              <p className="font-serif text-2xl font-semibold">
                Decor • Catering • Music
              </p>
              <p className="mt-1 text-xs text-white/75">
                Single accountable planning desk from Muhurtham to Reception
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-brand/12 bg-white p-6 shadow-card">
            <span className="inline-block w-fit rounded-md bg-brand-tint px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
              Flexible Scale
            </span>
            <div className="mt-6">
              <p className="font-serif text-2xl font-semibold text-brand-deep">
                {BRAND_INFO.capacityRange}
              </p>
              <p className="mt-1 text-xs text-muted">
                Residences, Kalyana Mantapas & Grand Convention Centres
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Row */}
        <div className="text-center">
          <span className="inline-block rounded-md border border-brand/20 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Client Voices • {BRAND_INFO.rating}★ ({BRAND_INFO.reviewCount} Reviews)
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
            Trusted By Davangere Families
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-brand/12 bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">“{t.quote}”</p>
              </div>
              <footer className="mt-6 border-t border-brand/10 pt-4">
                <p className="font-serif text-base font-semibold text-brand-deep">{t.client}</p>
                <p className="text-xs text-muted">
                  {t.event} • {t.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Contact Details + 4-Field Consultation Form */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Studio & Contact Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-brand-deep p-7 text-white shadow-editorial sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-block rounded-md border border-accent-light/35 bg-accent/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-light">
                Visit Our Studio
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                Plan With Us In Davangere
              </h3>
              <p className="mt-2 text-sm text-white/75">
                Walk in for mandap fabric samples, floral colour palettes, and custom banquet menus.
              </p>

              <div className="mt-7 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">{BRAND_INFO.addressLine1}</p>
                    <p className="text-white/75">{BRAND_INFO.addressLine2}</p>
                    <a
                      href={BRAND_INFO.googleMapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent-light hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
                  <div>
                    <a
                      href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
                      className="block font-semibold text-white hover:text-accent-light"
                    >
                      {BRAND_INFO.phonePrimary}
                    </a>
                    <a
                      href={`tel:${BRAND_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                      className="block text-white/80 hover:text-accent-light"
                    >
                      {BRAND_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">Consultation Hours</p>
                    <p className="text-white/75">{BRAND_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
                  <div>
                    <a
                      href={BRAND_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white hover:text-accent-light"
                    >
                      {BRAND_INFO.instagramHandle}
                    </a>
                    <p className="text-xs text-white/70">Latest reels & Davangere event setups</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6">
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Blue Lotus Event Planners! I would like to discuss an upcoming event in Davangere.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-architectural-primary flex-1"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* 4-Field Instant Consultation Inquiry Form */}
          <div className="rounded-2xl border border-brand/15 bg-white p-7 shadow-card sm:p-9 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-block rounded-md bg-brand-tint px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                Instant WhatsApp Summary
              </span>
              <img
                src="/logo-transparent.png"
                alt={BRAND_INFO.name}
                className="h-9 w-auto object-contain opacity-90"
              />
            </div>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-brand-deep sm:text-3xl">
              Book Your Free Event Consultation
            </h3>
            <p className="mt-2 text-sm text-muted">
              Fill in 4 quick details below to generate a pre-formatted WhatsApp inquiry directly to
              our planning desk.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep"
                >
                  Your Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajeshwari Kulkarni"
                  className="mt-2 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-2 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-type"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep"
                >
                  Event Type *
                </label>
                <select
                  id="consult-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                >
                  <option value="Wedding & Mandapam">Wedding & Mandapam</option>
                  <option value="Grand Reception Stage">Grand Reception Stage</option>
                  <option value="Varamahalakshmi / Home Pooja">Varamahalakshmi / Home Pooja</option>
                  <option value="Naming / Seemantham Ceremony">Naming / Seemantham Ceremony</option>
                  <option value="Birthday / Milestone Gala">Birthday / Milestone Gala</option>
                  <option value="Catering & Banquet Service">Catering & Banquet Service</option>
                  <option value="Corporate / Cultural Event">Corporate / Cultural Event</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-date"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-brand-deep"
                >
                  Event Date
                </label>
                <input
                  id="consult-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button type="submit" className="btn-architectural-primary w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
                {submitted && (
                  <p className="mt-3 text-xs font-medium text-brand">
                    WhatsApp inquiry opened! You can also call us directly at{' '}
                    <span className="font-semibold">{BRAND_INFO.phonePrimary}</span>.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
