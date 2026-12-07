import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/eventData';

export function DesktopConcierge() {
  return (
    <div className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-2xl border border-brand/15 bg-white/95 p-1.5 shadow-editorial backdrop-blur-md">
      <a
        href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
        className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-brand-deep transition-colors hover:bg-brand-tint/60"
      >
        <Phone className="h-3.5 w-3.5 text-accent-dark" />
        <span>Call Us</span>
      </a>
      <a
        href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Blue Lotus Event Planners! I would like to book an event consultation.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-brand-deep px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand"
      >
        <MessageCircle className="h-3.5 w-3.5 text-accent-light" />
        <span>WhatsApp Concierge</span>
      </a>
    </div>
  );
}
