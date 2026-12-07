import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/eventData';
import { NAV_ITEMS, NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-brand-deep pb-24 pt-14 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          {/* Logo Badge & Brand */}
          <div className="md:col-span-5">
            <img
              src="/logo-light.png"
              alt={BRAND_INFO.name}
              className="h-auto w-52 object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Davangere’s full-service wedding designers, mandap craftsmen, South Indian banquet
              caterers, and live celebration producers.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-white/80 transition-colors hover:text-accent-light"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3 text-sm text-white/80">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Contact & Studio
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
              <span>
                {BRAND_INFO.addressLine1}, {BRAND_INFO.addressLine2}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent-light" />
              <a
                href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
                className="hover:text-accent-light"
              >
                {BRAND_INFO.phonePrimary}
              </a>
              <span className="text-white/40">/</span>
              <a
                href={`tel:${BRAND_INFO.phoneSecondary.replace(/\s+/g, '')}`}
                className="hover:text-accent-light"
              >
                {BRAND_INFO.phoneSecondary}
              </a>
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium hover:border-accent-light hover:text-accent-light"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-medium hover:border-accent-light hover:text-accent-light"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.</p>
          <p>{BRAND_INFO.city} • {BRAND_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
