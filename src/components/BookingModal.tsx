import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { BRAND_INFO } from '../data/eventData';

interface BookingModalProps {
  isOpen: boolean;
  presetNote: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, presetNote, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding & Mandapam');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNotes(presetNote || '');
      setSent(false);
    }
  }, [isOpen, presetNote]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello Blue Lotus Event Planners!`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate || 'Flexible'}`,
      notes ? `Selected Setup / Package: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-brand-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Consultation Booking"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-brand-deep px-6 py-4 text-white">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-light">
              {BRAND_INFO.name}
            </p>
            <h3 className="font-serif text-xl font-semibold">Quick Consultation Booking</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
            aria-label="Close booking modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {presetNote && (
            <div className="rounded-xl border border-accent/35 bg-accent/10 px-4 py-2.5 text-xs font-medium text-brand-deep">
              Enquiring about: <span className="font-semibold">{presetNote}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="modal-name"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep"
            >
              Your Name *
            </label>
            <input
              id="modal-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter full name"
              className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>

            <div>
              <label
                htmlFor="modal-date"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep"
              >
                Event Date
              </label>
              <input
                id="modal-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-2.5 text-sm outline-none focus:border-accent"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-type"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep"
            >
              Event Category
            </label>
            <select
              id="modal-type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-2.5 text-sm outline-none focus:border-accent"
            >
              <option value="Wedding & Mandapam">Wedding & Mandapam</option>
              <option value="Grand Reception">Grand Reception</option>
              <option value="Home Pooja / Naming">Home Pooja / Naming</option>
              <option value="Birthday / Milestone">Birthday / Milestone</option>
              <option value="Catering & Banquet">Catering & Banquet</option>
              <option value="Corporate Gala">Corporate Gala</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="modal-notes"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-brand-deep"
            >
              Venue / Notes (Optional)
            </label>
            <input
              id="modal-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Venue name, guest count, or setup request"
              className="mt-1.5 w-full rounded-xl border border-brand/20 bg-canvas px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
          </div>

          <button type="submit" className="btn-architectural-primary w-full">
            <Send className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </button>

          {sent && (
            <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-brand">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              WhatsApp chat opened with your event summary!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
