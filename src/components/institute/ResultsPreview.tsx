"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Quote,
  ShieldCheck,
  Star,
  ZoomIn,
} from "lucide-react";
import {
  AWARD_CEREMONY_HIGHLIGHTS,
  CERTIFICATES,
  FEATURED_CERTIFICATES,
  TESTIMONIALS,
  type CertificateRecord,
} from "@/data/achievements";
import { INSTITUTE } from "@/data/institute";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function ResultsPreview() {
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(
    null,
  );
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const currentTestimonial = TESTIMONIALS[testimonialIdx] ?? TESTIMONIALS[0];
  const remainingCount = CERTIFICATES.length - FEATURED_CERTIFICATES.length;
  const ceremonyPhoto = AWARD_CEREMONY_HIGHLIGHTS[0];
  const supportingPhotos = [
    AWARD_CEREMONY_HIGHLIGHTS[1],
    AWARD_CEREMONY_HIGHLIGHTS[3],
  ];

  return (
    <section
      id="results"
      className="overflow-x-clip border-b border-slate-200 bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1380px] space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 shrink-0 rounded-full bg-gold" />
              <span>Achievements &amp; Credentials</span>
            </div>
            <h2 className="font-heading text-2xl font-semibold leading-[1.15] text-balance text-slate-950 sm:text-3xl lg:text-[2.25rem]">
              Official Recognitions &amp;{" "}
              <span className="italic text-primary">Student Achievers</span>
            </h2>
            <p className="hidden text-base leading-relaxed text-slate-600 sm:block">
              Verified government and national credentials, plus moments from
              our annual award ceremony.
            </p>
          </div>

          <Link
            href="/results"
            className="hidden h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] transition-colors hover:bg-navy-deep sm:inline-flex"
          >
            <span>All {CERTIFICATES.length} certificates &amp; results</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <div className="space-y-3">
          <p className="hidden items-start gap-2 text-sm leading-relaxed text-slate-600 sm:flex">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
              aria-hidden="true"
            />
            <span>
              <span className="font-semibold text-primary">
                Govt. MSME Udyam
              </span>{" "}
              <span className="hidden sm:inline">
                ({INSTITUTE.udyamNumber}){" "}
              </span>
              &amp; CIET-NCERT / Google certified
            </span>
          </p>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_CERTIFICATES.map((cert) => (
              <li key={cert.id} className="flex">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Preview certificate: ${cert.title}`}
                  className="group flex w-full cursor-pointer items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-primary/40 lg:flex-col"
                >
                  <span className="relative block min-h-[76px] w-20 shrink-0 self-stretch border-r border-slate-200/80 bg-surface-subtle lg:aspect-[4/3] lg:min-h-0 lg:w-full lg:border-b lg:border-r-0">
                    <img
                      src={cert.previewImageUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.04] lg:p-3"
                    />
                    <span className="absolute bottom-2 right-2 hidden items-center gap-1 rounded-md bg-primary/90 px-2 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 lg:inline-flex">
                      <ZoomIn className="h-3 w-3 text-gold" aria-hidden="true" />
                      Inspect
                    </span>
                  </span>

                  <span className="flex min-w-0 flex-1 items-center gap-2 p-3 lg:flex-col lg:items-stretch lg:gap-1 lg:p-4">
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate text-xs font-semibold text-gold-deep">
                        {cert.category}
                      </span>
                      <span className="line-clamp-2 text-sm font-bold leading-snug text-slate-950">
                        {cert.shortTitle}
                      </span>
                      <span className="hidden truncate text-xs text-slate-500 sm:block">
                        {cert.issuer}
                      </span>
                    </span>
                    <ChevronRight
                      className="h-5 w-5 shrink-0 text-slate-400 lg:hidden"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <Link
            href="/results"
            className="flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-primary/20 bg-surface-subtle px-4 text-sm font-semibold text-primary transition-colors hover:border-primary/50 sm:hidden"
          >
            <span>
              View all {CERTIFICATES.length} certificates{" "}
              <span className="font-normal text-slate-500">
                (+{remainingCount} more)
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 lg:col-span-7">
            <figure className="group relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:col-span-7 sm:aspect-auto sm:min-h-[260px]">
              <img
                src={ceremonyPhoto.imageUrl}
                alt={ceremonyPhoto.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-xs font-semibold text-gold">
                  Annual Achievement Award Ceremony
                </p>
                <p className="mt-0.5 font-heading text-base font-semibold leading-snug text-white sm:text-lg">
                  {ceremonyPhoto.title}
                </p>
              </figcaption>
            </figure>

            <div className="hidden gap-3 sm:col-span-5 sm:grid sm:grid-cols-1">
              {supportingPhotos.map((item) => (
                <figure
                  key={item.id}
                  className="group relative min-h-[124px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_22%] transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 line-clamp-2 p-3 text-[13px] font-bold leading-snug text-white">
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-surface-subtle p-4 sm:p-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <p className="text-sm font-bold leading-none text-slate-950">
                    5.0 Google Rating
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {INSTITUTE.googleReviewCount} · Falakata
                  </p>
                </div>
                <div
                  className="flex items-center gap-0.5 text-gold"
                  aria-hidden="true"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>

              <div
                key={currentTestimonial.id}
                className="animate-panel-enter space-y-3"
              >
                <Quote className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="line-clamp-5 text-sm leading-relaxed text-slate-700 sm:line-clamp-none sm:text-[15px]">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </p>
                <p className="rounded-lg border border-primary/15 bg-white px-3 py-2 text-xs font-semibold leading-snug text-primary">
                  Outcome: {currentTestimonial.outcome}
                </p>
                <div>
                  <p className="text-sm font-bold text-slate-950">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {currentTestimonial.role} · {currentTestimonial.batchContext}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {TESTIMONIALS.map((t, idx) => (
                  <span
                    key={t.id}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      idx === testimonialIdx
                        ? "w-6 bg-primary"
                        : "w-2 bg-slate-300",
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
                    )
                  }
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-primary hover:text-primary"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
                    )
                  }
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-primary hover:text-primary"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={Boolean(selectedCert)}
        onOpenChange={(open) => {
          if (!open) setSelectedCert(null);
        }}
      >
        <DialogContent className="w-[94vw] max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white p-0">
          {selectedCert && (
            <>
              <DialogHeader className="border-b border-slate-200 bg-surface-subtle px-5 py-4 text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  {selectedCert.credentialCode ?? selectedCert.category}
                </p>
                <DialogTitle className="pr-8 font-heading text-lg font-semibold normal-case tracking-normal text-slate-950 sm:text-xl">
                  {selectedCert.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600">
                  {selectedCert.issuer} · {selectedCert.date}
                </DialogDescription>
              </DialogHeader>

              <div className="flex items-center justify-center bg-slate-100/80 p-4 sm:p-5">
                <img
                  src={selectedCert.previewImageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto rounded-lg border border-slate-200 bg-white object-contain shadow-sm"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="line-clamp-2 text-xs text-slate-600">
                  {selectedCert.summary}
                </p>
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <span>Open Official PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
