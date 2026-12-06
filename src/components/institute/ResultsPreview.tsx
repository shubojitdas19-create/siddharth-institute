"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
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

  const currentTestimonial =
    TESTIMONIALS[testimonialIdx] ?? TESTIMONIALS[0];

  const remainingCount = CERTIFICATES.length - FEATURED_CERTIFICATES.length;

  return (
    <section
      id="results"
      className="bg-white py-14 sm:py-18 lg:py-22 border-b border-slate-200 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Top Split Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Achievements &amp; Verified Credentials</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold leading-[1.12] text-slate-950">
              Official Recognitions &amp;{" "}
              <span className="italic text-primary">Student Achievers</span>
            </h2>
          </div>

          <Link
            href="/results"
            className="self-start sm:self-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-all whitespace-nowrap"
          >
            <span>All {CERTIFICATES.length} Certificates &amp; Results</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* PART 1: Curated 4 Real Extracted Certificate Previews (Connects to /results for all 9) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              <ShieldCheck className="h-4 w-4 text-gold-deep" />
              Official Govt. MSME Udyam ({INSTITUTE.udyamNumber}) &amp; CIET-NCERT / Google for Education
            </span>
            <span className="text-slate-500">
              Tap any certificate to inspect full view
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_CERTIFICATES.map((cert) => (
              <article
                key={cert.id}
                className="group card-scholarly overflow-hidden rounded-xl border border-slate-200 bg-white flex flex-col justify-between"
              >
                {/* Real Extracted Certificate Image Preview */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Preview certificate: ${cert.title}`}
                  className="relative block w-full overflow-hidden bg-surface-subtle aspect-[4/3] border-b border-slate-200/80 p-2.5 cursor-pointer text-left"
                >
                  <img
                    src={cert.previewImageUrl}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain drop-shadow-xs transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle Hover Zoom Indicator */}
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-primary/90 px-2 py-1 text-[10.5px] font-semibold text-white shadow-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-3 w-3 text-gold" />
                    <span>Inspect</span>
                  </span>
                </button>

                {/* Crisp Metadata Footer */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold text-gold-deep truncate">
                      {cert.credentialCode ?? cert.category}
                    </p>
                    <h3 className="font-sans text-sm sm:text-[15px] font-bold text-slate-950 leading-snug line-clamp-2">
                      {cert.shortTitle}
                    </h3>
                    <p className="text-[11.5px] text-slate-500 line-clamp-1">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="font-semibold text-primary hover:underline cursor-pointer"
                    >
                      View Certificate
                    </button>
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-primary transition-colors"
                    >
                      <span>PDF</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated Link Strip to Separate Full Certificates Page */}
          <div className="rounded-xl border border-slate-200 bg-surface-subtle px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs sm:text-[13px] text-slate-700">
              Showing{" "}
              <strong className="text-slate-950">
                {FEATURED_CERTIFICATES.length} featured credentials
              </strong>{" "}
              here. Explore{" "}
              <strong className="text-primary">
                +{remainingCount} more official CIET-NCERT &amp; DIKSHA certificates
              </strong>{" "}
              on our dedicated Results &amp; Achievements page.
            </p>
            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:text-cobalt whitespace-nowrap shrink-0"
            >
              <span>View All {CERTIFICATES.length} Certificates</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* PART 2: Real Award Ceremony Stage Moments + Interactive Parent/Student Voices */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Left (7 cols): 3-Photo Real Award Stage Collage */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            {/* Large Primary Stage Photo */}
            <div className="sm:col-span-7 relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-[16/10] sm:aspect-auto sm:min-h-[290px] group">
              <img
                src={AWARD_CEREMONY_HIGHLIGHTS[0].imageUrl}
                alt={AWARD_CEREMONY_HIGHLIGHTS[0].title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[11px] font-semibold text-gold">
                  Annual Achievement Award Ceremony
                </p>
                <p className="mt-0.5 font-heading text-base sm:text-lg font-semibold text-white leading-snug">
                  {AWARD_CEREMONY_HIGHLIGHTS[0].title}
                </p>
              </div>
            </div>

            {/* Stacked 2 Supporting Award Photos */}
            <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3.5">
              {[AWARD_CEREMONY_HIGHLIGHTS[1], AWARD_CEREMONY_HIGHLIGHTS[3]].map(
                (item) => (
                  <div
                    key={item.id}
                    className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-[4/3] sm:aspect-auto sm:min-h-[138px] group"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_22%] transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 p-3 font-sans text-xs sm:text-[13px] font-bold text-white leading-snug line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Right (5 cols): Interactive Parent & Student Voices Switcher */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-surface-subtle p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              {/* Google Rating Strip */}
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-200/90">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-gold">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-bold text-slate-950 leading-none">
                      5.0 Google Rating
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {INSTITUTE.googleReviewCount} · Falakata
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-gold">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>

              {/* Active Testimonial with Smooth Enter Motion */}
              <div
                key={currentTestimonial.id}
                className="space-y-3.5 animate-panel-enter"
              >
                <Quote className="h-6 w-6 text-gold/80" />
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </p>
                <div className="rounded-lg border border-primary/15 bg-white px-3.5 py-2 text-xs font-semibold text-primary">
                  Outcome: {currentTestimonial.outcome}
                </div>
                <div className="pt-1">
                  <p className="font-sans text-sm font-bold text-slate-950">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {currentTestimonial.role} · {currentTestimonial.batchContext}
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Switcher Controls */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200/80">
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Read review ${idx + 1}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={cn(
                      "h-2 rounded-full transition-all cursor-pointer",
                      idx === testimonialIdx
                        ? "w-6 bg-primary"
                        : "w-2 bg-slate-300 hover:bg-primary/50",
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Full-Resolution Certificate Image Preview Modal */}
      <Dialog
        open={Boolean(selectedCert)}
        onOpenChange={(open) => {
          if (!open) setSelectedCert(null);
        }}
      >
        <DialogContent className="w-[94vw] max-w-3xl rounded-xl border border-slate-200 bg-white p-0 overflow-hidden">
          {selectedCert && (
            <>
              <DialogHeader className="border-b border-slate-200 bg-surface-subtle px-5 py-4 text-left">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                  {selectedCert.credentialCode ?? selectedCert.category}
                </p>
                <DialogTitle className="font-heading text-lg sm:text-xl font-semibold normal-case tracking-normal text-slate-950 pr-8">
                  {selectedCert.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600">
                  {selectedCert.issuer} · {selectedCert.date}
                </DialogDescription>
              </DialogHeader>

              <div className="p-4 sm:p-5 bg-slate-100/80 flex items-center justify-center">
                <img
                  src={selectedCert.previewImageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto object-contain rounded-lg border border-slate-200 bg-white shadow-sm"
                />
              </div>

              <div className="px-5 py-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-slate-600 line-clamp-2">
                  {selectedCert.summary}
                </p>
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                >
                  <span>Open Official PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
