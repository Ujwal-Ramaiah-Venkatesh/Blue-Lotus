import { useState } from 'react';
import { Download, Eye, FileText, X, CheckCircle2, Printer } from 'lucide-react';
import { BROCHURES, BRAND_INFO, BrochureItem } from '../data/eventData';

export function BrochuresSection() {
  const [previewDoc, setPreviewDoc] = useState<BrochureItem | null>(null);

  return (
    <section id="brochures" className="bg-canvas-warm py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-md border border-brand/20 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Lookbooks & Menus
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Brochures & Curated Menus
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Preview our mandap lookbooks, Karnataka banana-leaf catering menus, and home ceremony
            guides online or download a clean PDF copy to share with family.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BROCHURES.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-editorial"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-deep">
                  <img
                    src={doc.coverImage}
                    alt={doc.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/20 to-transparent" />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-accent-light backdrop-blur-sm">
                      <FileText className="h-3 w-3" />
                      {doc.updated}
                    </span>
                  </div>
                  <p className="absolute bottom-3 left-4 text-[11px] font-medium text-white/90">
                    {doc.pages}
                  </p>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-brand-deep">{doc.title}</h3>
                  <p className="mt-2 text-sm text-muted">{doc.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-brand/10 p-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="btn-architectural-ghost flex-1 py-2.5"
                >
                  <Eye className="h-4 w-4 text-brand" />
                  <span>View PDF</span>
                </button>
                <a
                  href={doc.pdfUrl}
                  download
                  className="btn-architectural-teal flex-1 py-2.5 text-center"
                >
                  <Download className="h-4 w-4 text-accent-light" />
                  <span>Download PDF</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lookbook / PDF Modal Preview */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-deep/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={previewDoc.title}
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-brand/10 bg-brand-deep px-5 py-4 text-white sm:px-6">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-light">
                  {BRAND_INFO.name} • {previewDoc.updated}
                </p>
                <h3 className="truncate font-serif text-lg font-semibold sm:text-xl">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Close brochure preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
              <div className="overflow-hidden rounded-xl border border-brand/10">
                <img
                  src={previewDoc.coverImage}
                  alt={previewDoc.title}
                  className="aspect-[16/8] w-full object-cover"
                />
              </div>

              <div className="space-y-5">
                {previewDoc.highlights.map((sec) => (
                  <div
                    key={sec.heading}
                    className="rounded-xl border border-brand/12 bg-canvas p-5"
                  >
                    <h4 className="font-serif text-lg font-semibold text-brand-deep">
                      {sec.heading}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {sec.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-brand/10 bg-brand-tint/40 p-4 text-xs text-brand-deep">
                <p className="font-semibold">
                  {BRAND_INFO.addressLine1}, {BRAND_INFO.addressLine2}
                </p>
                <p className="mt-1 text-muted">
                  Call or WhatsApp {BRAND_INFO.phonePrimary} / {BRAND_INFO.phoneSecondary} for
                  custom venue pricing.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-brand/10 bg-canvas px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => window.open(previewDoc.pdfUrl, '_blank', 'noopener,noreferrer')}
                className="btn-architectural-ghost py-2.5"
              >
                <Printer className="h-4 w-4 text-brand" />
                <span>Open Raw PDF</span>
              </button>
              <a
                href={previewDoc.pdfUrl}
                download
                className="btn-architectural-primary py-2.5"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
