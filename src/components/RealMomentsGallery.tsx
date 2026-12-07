import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/eventData';

type FilterCategory = 'All' | GalleryPhoto['category'];

const FILTER_CATEGORIES: FilterCategory[] = [
  'All',
  'Weddings',
  'Receptions',
  'Home & Pooja',
  'Entries & Birthdays',
];

export function RealMomentsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  const displayedPhotos = showAll ? filteredPhotos : filteredPhotos.slice(0, 12);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-dark">
              Real Portfolio
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Real Moments From Our Events
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every photograph below is an authentic Blue Lotus Event Planners installation across
            Davangere halls, lawns, and residences.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTER_CATEGORIES.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-all ${
                  active
                    ? 'bg-brand-deep text-white shadow-sm'
                    : 'border border-brand/15 bg-white text-brand hover:border-accent/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Feel Grid */}
        <div className="mt-8 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {displayedPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-brand/10 bg-brand-deep text-left shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-editorial"
            >
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-deep/75 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <span className="inline-block rounded bg-accent/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  {photo.category}
                </span>
                <p className="mt-1.5 font-serif text-base font-semibold leading-snug text-white">
                  {photo.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/75">
                  <MapPin className="h-3 w-3 text-accent-light" />
                  {photo.venue}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filteredPhotos.length > 12 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-architectural-ghost"
            >
              {showAll
                ? 'Show Featured Selection'
                : `View All ${filteredPhotos.length} Event Photos`}
            </button>
          </div>
        )}
      </div>

      {/* Interactive Full-Screen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-brand-deep/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
              );
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-brand-deep/80 text-white hover:bg-accent sm:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[88vh] max-w-4xl flex-col items-center overflow-hidden rounded-2xl border border-white/15 bg-brand-dark shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="max-h-[70vh] w-auto object-contain"
            />
            <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-white">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
                  {activePhoto.category} • {activePhoto.venue}
                </p>
                <p className="mt-0.5 font-serif text-lg font-semibold">{activePhoto.title}</p>
              </div>
              <span className="shrink-0 text-xs font-medium text-white/70">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-brand-deep/80 text-white hover:bg-accent sm:right-6"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
